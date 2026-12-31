/*! For license information please see emduab.worldgenWorker.57f8d28a.chunk.js.LICENSE.txt */
(() => {
  var UU = {
      2302: UU => {
        const pU = "object" === typeof performance && performance && "function" === typeof performance.now ? performance : Date,
          aU = () => pU.now(),
          EU = UU => UU && UU === Math.floor(UU) && UU > 0 && isFinite(UU),
          cU = UU => UU === 1 / 0 || EU(UU);
        class XU {
          constructor() {
            let {
              max: UU = 1 / 0,
              ttl: pU,
              updateAgeOnGet: aU = !1,
              checkAgeOnGet: EU = !1,
              noUpdateTTL: XU = !1,
              dispose: dU,
              noDisposeOnSet: HU = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== pU && !cU(pU)) throw new TypeError("ttl must be positive integer or Infinity if set");
            if (!cU(UU)) throw new TypeError("max must be positive integer or Infinity");
            if (this.ttl = pU, this.max = UU, this.updateAgeOnGet = !!aU, this.checkAgeOnGet = !!EU, this.noUpdateTTL = !!XU, this.noDisposeOnSet = !!HU, void 0 !== dU) {
              if ("function" !== typeof dU) throw new TypeError("dispose must be function if set");
              this.dispose = dU
            }
            this.timer = void 0, this.timerExpiration = void 0
          }
          setTimer(UU, pU) {
            if (this.timerExpiration < UU) return;
            this.timer && clearTimeout(this.timer);
            const EU = setTimeout((() => {
              this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
              for (const UU in this.expirations) {
                this.setTimer(UU, Math.max(0, UU - aU()));
                break
              }
            }), pU);
            EU.unref && EU.unref(), this.timerExpiration = UU, this.timer = EU
          }
          cancelTimer() {
            this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
          }
          cancelTimers() {
            return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
          }
          clear() {
            const UU = this.dispose !== XU.prototype.dispose ? [...this] : [];
            this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
            for (const [pU, aU] of UU) this.dispose(aU, pU, "delete")
          }
          setTTL(UU) {
            let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
            const EU = this.expirationMap.get(UU);
            if (void 0 !== EU) {
              const pU = this.expirations[EU];
              !pU || pU.length <= 1 ? delete this.expirations[EU] : this.expirations[EU] = pU.filter((pU => pU !== UU))
            }
            if (pU !== 1 / 0) {
              const EU = Math.floor(aU() + pU);
              this.expirationMap.set(UU, EU), this.expirations[EU] || (this.expirations[EU] = [], this.setTimer(EU, pU)), this.expirations[EU].push(UU)
            } else this.expirationMap.set(UU, 1 / 0)
          }
          set(UU, pU) {
            let {
              ttl: aU = this.ttl,
              noUpdateTTL: EU = this.noUpdateTTL,
              noDisposeOnSet: XU = this.noDisposeOnSet
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (!cU(aU)) throw new TypeError("ttl must be positive integer or Infinity");
            if (this.expirationMap.has(UU)) {
              EU || this.setTTL(UU, aU);
              const cU = this.data.get(UU);
              cU !== pU && (this.data.set(UU, pU), XU || this.dispose(cU, UU, "set"))
            } else this.setTTL(UU, aU), this.data.set(UU, pU);
            for (; this.size > this.max;) this.purgeToCapacity();
            return this
          }
          has(UU) {
            return this.data.has(UU)
          }
          getRemainingTTL(UU) {
            const pU = this.expirationMap.get(UU);
            return pU === 1 / 0 ? pU : void 0 !== pU ? Math.max(0, Math.ceil(pU - aU())) : 0
          }
          get(UU) {
            let {
              updateAgeOnGet: pU = this.updateAgeOnGet,
              ttl: aU = this.ttl,
              checkAgeOnGet: EU = this.checkAgeOnGet
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const cU = this.data.get(UU);
            if (!EU || 0 !== this.getRemainingTTL(UU)) return pU && this.setTTL(UU, aU), cU;
            this.delete(UU)
          }
          dispose(UU, pU) {}
          delete(UU) {
            const pU = this.expirationMap.get(UU);
            if (void 0 !== pU) {
              const aU = this.data.get(UU);
              this.data.delete(UU), this.expirationMap.delete(UU);
              const EU = this.expirations[pU];
              return EU && (EU.length <= 1 ? delete this.expirations[pU] : this.expirations[pU] = EU.filter((pU => pU !== UU))), this.dispose(aU, UU, "delete"), 0 === this.size && this.cancelTimer(), !0
            }
            return !1
          }
          purgeToCapacity() {
            for (const UU in this.expirations) {
              const pU = this.expirations[UU];
              if (!(this.size - pU.length >= this.max)) {
                const UU = this.size - this.max,
                  aU = [];
                for (const EU of pU.splice(0, UU)) aU.push([EU, this.data.get(EU)]), this.data.delete(EU), this.expirationMap.delete(EU);
                for (const [pU, EU] of aU) this.dispose(EU, pU, "evict");
                return
              } {
                delete this.expirations[UU];
                const aU = [];
                for (const UU of pU) aU.push([UU, this.data.get(UU)]), this.data.delete(UU), this.expirationMap.delete(UU);
                for (const [UU, pU] of aU) this.dispose(pU, UU, "evict")
              }
            }
          }
          get size() {
            return this.data.size
          }
          purgeStale() {
            const UU = Math.ceil(aU());
            for (const pU in this.expirations) {
              if ("Infinity" === pU || pU > UU) return;
              const aU = [...this.expirations[pU] || []],
                EU = [];
              delete this.expirations[pU];
              for (const UU of aU) EU.push([UU, this.data.get(UU)]), this.data.delete(UU), this.expirationMap.delete(UU);
              for (const [UU, pU] of EU) this.dispose(pU, UU, "stale")
            }
            0 === this.size && this.cancelTimer()
          }* entries() {
            for (const UU in this.expirations)
              for (const pU of this.expirations[UU]) yield [pU, this.data.get(pU)]
          }* keys() {
            for (const UU in this.expirations)
              for (const pU of this.expirations[UU]) yield pU
          }* values() {
            for (const UU in this.expirations)
              for (const pU of this.expirations[UU]) yield this.data.get(pU)
          } [Symbol.iterator]() {
            return this.entries()
          }
        }
        UU.exports = XU
      },
      67464: UU => {
        UU.exports = function(UU) {
          for (var pU = new Array(UU), aU = 0; aU < UU; ++aU) pU[aU] = aU;
          return pU
        }
      },
      67466: UU => {
        function pU(UU) {
          return !!UU.constructor && "function" === typeof UU.constructor.isBuffer && UU.constructor.isBuffer(UU)
        }

        function aU(UU) {
          return "function" === typeof UU.readFloatLE && "function" === typeof UU.slice && pU(UU.slice(0, 0))
        }
        UU.exports = function(UU) {
          return null != UU && (pU(UU) || aU(UU) || !!UU._isBuffer)
        }
      },
      67552: UU => {
        UU.exports = function(UU, pU) {
          pU = pU || 2;
          for (var aU = 2 * (UU = UU || 1) + 1, EU = Math.pow(aU, pU) - 1, cU = new Array(EU), XU = 0; XU < EU; XU++)
            for (var dU = cU[XU] = new Array(pU), HU = XU < EU / 2 ? XU : XU + 1, sU = 1; sU <= pU; sU++) {
              var hU = HU % Math.pow(aU, sU);
              dU[sU - 1] = hU / Math.pow(aU, sU - 1) - UU, HU -= hU
            }
          return cU
        }
      },
      67459: (UU, pU, aU) => {
        var EU = aU(67464),
          cU = aU(67466),
          XU = "undefined" !== typeof Float64Array;

        function dU(UU, pU) {
          return UU[0] - pU[0]
        }

        function HU() {
          var UU, pU = this.stride,
            aU = new Array(pU.length);
          for (UU = 0; UU < aU.length; ++UU) aU[UU] = [Math.abs(pU[UU]), UU];
          aU.sort(dU);
          var EU = new Array(aU.length);
          for (UU = 0; UU < EU.length; ++UU) EU[UU] = aU[UU][1];
          return EU
        }

        function sU(UU, pU) {
          var aU = ["View", pU, "d", UU].join("");
          pU < 0 && (aU = "View_Nil" + UU);
          var cU = "generic" === UU;
          if (-1 === pU) {
            var XU = "function " + aU + "(a){this.data=a;};var proto=" + aU + ".prototype;proto.dtype='" + UU + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + aU + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + aU + "(a){return new " + aU + "(a);}";
            return new Function(XU)()
          }
          if (0 === pU) {
            XU = "function " + aU + "(a,d) {this.data = a;this.offset = d};var proto=" + aU + ".prototype;proto.dtype='" + UU + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + aU + "_copy() {return new " + aU + "(this.data,this.offset)};proto.pick=function " + aU + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + aU + "_get(){return " + (cU ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + aU + "_set(v){return " + (cU ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + aU + "(a,b,c,d){return new " + aU + "(a,d)}";
            return new Function("TrivialArray", XU)(DU[UU][0])
          }
          XU = ["'use strict'"];
          var dU = EU(pU),
            sU = dU.map((function(UU) {
              return "i" + UU
            })),
            hU = "this.offset+" + dU.map((function(UU) {
              return "this.stride[" + UU + "]*i" + UU
            })).join("+"),
            vU = dU.map((function(UU) {
              return "b" + UU
            })).join(","),
            AU = dU.map((function(UU) {
              return "c" + UU
            })).join(",");
          XU.push("function " + aU + "(a," + vU + "," + AU + ",d){this.data=a", "this.shape=[" + vU + "]", "this.stride=[" + AU + "]", "this.offset=d|0}", "var proto=" + aU + ".prototype", "proto.dtype='" + UU + "'", "proto.dimension=" + pU), XU.push("Object.defineProperty(proto,'size',{get:function " + aU + "_size(){return " + dU.map((function(UU) {
            return "this.shape[" + UU + "]"
          })).join("*"), "}})"), 1 === pU ? XU.push("proto.order=[0]") : (XU.push("Object.defineProperty(proto,'order',{get:"), pU < 4 ? (XU.push("function " + aU + "_order(){"), 2 === pU ? XU.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === pU && XU.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : XU.push("ORDER})")), XU.push("proto.set=function " + aU + "_set(" + sU.join(",") + ",v){"), cU ? XU.push("return this.data.set(" + hU + ",v)}") : XU.push("return this.data[" + hU + "]=v}"), XU.push("proto.get=function " + aU + "_get(" + sU.join(",") + "){"), cU ? XU.push("return this.data.get(" + hU + ")}") : XU.push("return this.data[" + hU + "]}"), XU.push("proto.index=function " + aU + "_index(", sU.join(), "){return " + hU + "}"), XU.push("proto.hi=function " + aU + "_hi(" + sU.join(",") + "){return new " + aU + "(this.data," + dU.map((function(UU) {
            return ["(typeof i", UU, "!=='number'||i", UU, "<0)?this.shape[", UU, "]:i", UU, "|0"].join("")
          })).join(",") + "," + dU.map((function(UU) {
            return "this.stride[" + UU + "]"
          })).join(",") + ",this.offset)}");
          var nU = dU.map((function(UU) {
              return "a" + UU + "=this.shape[" + UU + "]"
            })),
            MU = dU.map((function(UU) {
              return "c" + UU + "=this.stride[" + UU + "]"
            }));
          XU.push("proto.lo=function " + aU + "_lo(" + sU.join(",") + "){var b=this.offset,d=0," + nU.join(",") + "," + MU.join(","));
          for (var KU = 0; KU < pU; ++KU) XU.push("if(typeof i" + KU + "==='number'&&i" + KU + ">=0){d=i" + KU + "|0;b+=c" + KU + "*d;a" + KU + "-=d}");
          XU.push("return new " + aU + "(this.data," + dU.map((function(UU) {
            return "a" + UU
          })).join(",") + "," + dU.map((function(UU) {
            return "c" + UU
          })).join(",") + ",b)}"), XU.push("proto.step=function " + aU + "_step(" + sU.join(",") + "){var " + dU.map((function(UU) {
            return "a" + UU + "=this.shape[" + UU + "]"
          })).join(",") + "," + dU.map((function(UU) {
            return "b" + UU + "=this.stride[" + UU + "]"
          })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
          for (KU = 0; KU < pU; ++KU) XU.push("if(typeof i" + KU + "==='number'){d=i" + KU + "|0;if(d<0){c+=b" + KU + "*(a" + KU + "-1);a" + KU + "=ceil(-a" + KU + "/d)}else{a" + KU + "=ceil(a" + KU + "/d)}b" + KU + "*=d}");
          XU.push("return new " + aU + "(this.data," + dU.map((function(UU) {
            return "a" + UU
          })).join(",") + "," + dU.map((function(UU) {
            return "b" + UU
          })).join(",") + ",c)}");
          var VU = new Array(pU),
            bU = new Array(pU);
          for (KU = 0; KU < pU; ++KU) VU[KU] = "a[i" + KU + "]", bU[KU] = "b[i" + KU + "]";
          XU.push("proto.transpose=function " + aU + "_transpose(" + sU + "){" + sU.map((function(UU, pU) {
            return UU + "=(" + UU + "===undefined?" + pU + ":" + UU + "|0)"
          })).join(";"), "var a=this.shape,b=this.stride;return new " + aU + "(this.data," + VU.join(",") + "," + bU.join(",") + ",this.offset)}"), XU.push("proto.pick=function " + aU + "_pick(" + sU + "){var a=[],b=[],c=this.offset");
          for (KU = 0; KU < pU; ++KU) XU.push("if(typeof i" + KU + "==='number'&&i" + KU + ">=0){c=(c+this.stride[" + KU + "]*i" + KU + ")|0}else{a.push(this.shape[" + KU + "]);b.push(this.stride[" + KU + "])}");
          return XU.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), XU.push("return function construct_" + aU + "(data,shape,stride,offset){return new " + aU + "(data," + dU.map((function(UU) {
            return "shape[" + UU + "]"
          })).join(",") + "," + dU.map((function(UU) {
            return "stride[" + UU + "]"
          })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", XU.join("\n"))(DU[UU], HU)
        }

        function hU(UU) {
          if (cU(UU)) return "buffer";
          if (XU) switch (Object.prototype.toString.call(UU)) {
            case "[object Float64Array]":
              return "float64";
            case "[object Float32Array]":
              return "float32";
            case "[object Int8Array]":
              return "int8";
            case "[object Int16Array]":
              return "int16";
            case "[object Int32Array]":
              return "int32";
            case "[object Uint8Array]":
              return "uint8";
            case "[object Uint16Array]":
              return "uint16";
            case "[object Uint32Array]":
              return "uint32";
            case "[object Uint8ClampedArray]":
              return "uint8_clamped";
            case "[object BigInt64Array]":
              return "bigint64";
            case "[object BigUint64Array]":
              return "biguint64"
          }
          return Array.isArray(UU) ? "array" : "generic"
        }
        var DU = {
          float32: [],
          float64: [],
          int8: [],
          int16: [],
          int32: [],
          uint8: [],
          uint16: [],
          uint32: [],
          array: [],
          uint8_clamped: [],
          bigint64: [],
          biguint64: [],
          buffer: [],
          generic: []
        };
        UU.exports = function(UU, pU, aU, EU) {
          if (void 0 === UU) return (0, DU.array[0])([]);
          "number" === typeof UU && (UU = [UU]), void 0 === pU && (pU = [UU.length]);
          var cU = pU.length;
          if (void 0 === aU) {
            aU = new Array(cU);
            for (var XU = cU - 1, dU = 1; XU >= 0; --XU) aU[XU] = dU, dU *= pU[XU]
          }
          if (void 0 === EU) {
            EU = 0;
            for (XU = 0; XU < cU; ++XU) aU[XU] < 0 && (EU -= (pU[XU] - 1) * aU[XU])
          }
          for (var HU = hU(UU), vU = DU[HU]; vU.length <= cU + 1;) vU.push(sU(HU, vU.length - 1));
          return (0, vU[cU + 1])(UU, pU, aU, EU)
        }
      },
      67526: (UU, pU, aU) => {
        var EU = aU(67530).integer,
          cU = aU(67535),
          XU = aU(67543);

        function dU(UU, pU) {
          for (var aU = 0, EU = 0; EU < UU.length; EU++) aU += Math.pow(UU[EU] - pU[EU], 2);
          return aU
        }

        function HU(UU, pU) {
          if ("function" === typeof UU.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
          this.shape = UU.shape, this.minDistance = UU.minDistance, this.maxDistance = UU.maxDistance || 2 * UU.minDistance, this.maxTries = Math.ceil(Math.max(1, UU.tries || 30)), this.rng = pU || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.minDistance * this.minDistance, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.minDistance / Math.sqrt(this.dimension), this.neighbourhood = XU(this.dimension), this.currentPoint = null, this.processList = [], this.samplePoints = [], this.gridShape = [];
          for (var aU = 0; aU < this.dimension; aU++) this.gridShape.push(Math.ceil(this.shape[aU] / this.cellSize));
          this.grid = EU(this.gridShape)
        }
        HU.prototype.shape = null, HU.prototype.dimension = null, HU.prototype.minDistance = null, HU.prototype.maxDistance = null, HU.prototype.minDistancePlusEpsilon = null, HU.prototype.squaredMinDistance = null, HU.prototype.deltaDistance = null, HU.prototype.cellSize = null, HU.prototype.maxTries = null, HU.prototype.rng = null, HU.prototype.neighbourhood = null, HU.prototype.currentPoint = null, HU.prototype.processList = null, HU.prototype.samplePoints = null, HU.prototype.gridShape = null, HU.prototype.grid = null, HU.prototype.addRandomPoint = function() {
          for (var UU = new Array(this.dimension), pU = 0; pU < this.dimension; pU++) UU[pU] = this.rng() * this.shape[pU];
          return this.directAddPoint(UU)
        }, HU.prototype.addPoint = function(UU) {
          var pU, aU = !0;
          if (UU.length === this.dimension)
            for (pU = 0; pU < this.dimension && aU; pU++) aU = UU[pU] >= 0 && UU[pU] <= this.shape[pU];
          else aU = !1;
          return aU ? this.directAddPoint(UU) : null
        }, HU.prototype.directAddPoint = function(UU) {
          var pU, aU = 0,
            EU = this.grid.stride;
          for (this.processList.push(UU), this.samplePoints.push(UU), pU = 0; pU < this.dimension; pU++) aU += (UU[pU] / this.cellSize | 0) * EU[pU];
          return this.grid.data[aU] = this.samplePoints.length, UU
        }, HU.prototype.inNeighbourhood = function(UU) {
          var pU, aU, EU, cU, XU = this.dimension,
            HU = this.grid.stride;
          for (pU = 0; pU < this.neighbourhood.length; pU++) {
            for (aU = 0, EU = 0; EU < XU; EU++) {
              if ((cU = (UU[EU] / this.cellSize | 0) + this.neighbourhood[pU][EU]) < 0 || cU >= this.gridShape[EU]) {
                aU = -1;
                break
              }
              aU += cU * HU[EU]
            }
            if (-1 !== aU && 0 !== this.grid.data[aU] && dU(UU, this.samplePoints[this.grid.data[aU] - 1]) < this.squaredMinDistance) return !0
          }
          return !1
        }, HU.prototype.next = function() {
          for (var UU, pU, aU, EU, XU, dU, HU; this.processList.length > 0;) {
            for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), EU = this.currentPoint, UU = 0; UU < this.maxTries; UU++) {
              for (dU = !0, aU = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (pU = this.rng() * Math.PI * 2, XU = [Math.cos(pU), Math.sin(pU)]) : XU = cU(this.dimension, this.rng), HU = 0; dU && HU < this.dimension; HU++) XU[HU] = EU[HU] + XU[HU] * aU, dU = XU[HU] >= 0 && XU[HU] < this.shape[HU];
              if (dU && !this.inNeighbourhood(XU)) return this.directAddPoint(XU)
            }
            UU === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, HU.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, HU.prototype.getAllPoints = function() {
          return this.samplePoints
        }, HU.prototype.getAllPointsWithDistance = function() {
          throw new Error("PoissonDiskSampling: getAllPointsWithDistance() is not available in fixed-density implementation")
        }, HU.prototype.reset = function() {
          var UU = this.grid.data,
            pU = 0;
          for (pU = 0; pU < UU.length; pU++) UU[pU] = 0;
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, UU.exports = HU
      },
      67554: (UU, pU, aU) => {
        var EU = aU(67530).array,
          cU = aU(67535),
          XU = aU(67543);

        function dU(UU, pU) {
          for (var aU = 0, EU = 0; EU < UU.length; EU++) aU += Math.pow(UU[EU] - pU[EU], 2);
          return Math.sqrt(aU)
        }

        function HU(UU, pU) {
          if ("function" !== typeof UU.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
          this.shape = UU.shape, this.minDistance = UU.minDistance, this.maxDistance = UU.maxDistance || 2 * UU.minDistance, this.maxTries = Math.ceil(Math.max(1, UU.tries || 30)), this.distanceFunction = UU.distanceFunction, this.bias = Math.max(0, Math.min(1, UU.bias || 0)), this.rng = pU || Math.random, this.dimension = this.shape.length, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.maxDistance / Math.sqrt(this.dimension), this.neighbourhood = XU(this.dimension), this.currentPoint = null, this.currentDistance = 0, this.processList = [], this.samplePoints = [], this.sampleDistance = [], this.gridShape = [];
          for (var aU = 0; aU < this.dimension; aU++) this.gridShape.push(Math.ceil(this.shape[aU] / this.cellSize));
          this.grid = EU(this.gridShape)
        }
        HU.prototype.shape = null, HU.prototype.dimension = null, HU.prototype.minDistance = null, HU.prototype.maxDistance = null, HU.prototype.minDistancePlusEpsilon = null, HU.prototype.deltaDistance = null, HU.prototype.cellSize = null, HU.prototype.maxTries = null, HU.prototype.distanceFunction = null, HU.prototype.bias = null, HU.prototype.rng = null, HU.prototype.neighbourhood = null, HU.prototype.currentPoint = null, HU.prototype.currentDistance = null, HU.prototype.processList = null, HU.prototype.samplePoints = null, HU.prototype.sampleDistance = null, HU.prototype.gridShape = null, HU.prototype.grid = null, HU.prototype.addRandomPoint = function() {
          for (var UU = new Array(this.dimension), pU = 0; pU < this.dimension; pU++) UU[pU] = this.rng() * this.shape[pU];
          return this.directAddPoint(UU)
        }, HU.prototype.addPoint = function(UU) {
          var pU, aU = !0;
          if (UU.length === this.dimension)
            for (pU = 0; pU < this.dimension && aU; pU++) aU = UU[pU] >= 0 && UU[pU] <= this.shape[pU];
          else aU = !1;
          return aU ? this.directAddPoint(UU) : null
        }, HU.prototype.directAddPoint = function(UU) {
          var pU, aU = 0,
            EU = this.grid.stride,
            cU = this.samplePoints.length;
          for (this.processList.push(cU), this.samplePoints.push(UU), this.sampleDistance.push(this.distanceFunction(UU)), pU = 0; pU < this.dimension; pU++) aU += (UU[pU] / this.cellSize | 0) * EU[pU];
          return this.grid.data[aU].push(cU), UU
        }, HU.prototype.inNeighbourhood = function(UU) {
          var pU, aU, EU, cU, XU, HU, sU = this.dimension,
            hU = this.grid.stride,
            DU = this.distanceFunction(UU);
          for (pU = 0; pU < this.neighbourhood.length; pU++) {
            for (aU = 0, EU = 0; EU < sU; EU++) {
              if ((cU = (UU[EU] / this.cellSize | 0) + this.neighbourhood[pU][EU]) < 0 || cU >= this.gridShape[EU]) {
                aU = -1;
                break
              }
              aU += cU * hU[EU]
            }
            if (-1 !== aU && this.grid.data[aU].length > 0)
              for (var vU = 0; vU < this.grid.data[aU].length; vU++) {
                XU = this.samplePoints[this.grid.data[aU][vU]], HU = this.sampleDistance[this.grid.data[aU][vU]];
                var AU = Math.min(HU, DU),
                  nU = AU + (Math.max(HU, DU) - AU) * this.bias;
                if (dU(UU, XU) < this.minDistance + this.deltaDistance * nU) return !0
              }
          }
          return !1
        }, HU.prototype.next = function() {
          for (var UU, pU, aU, EU, XU, dU, HU, sU; this.processList.length > 0;) {
            if (null === this.currentPoint) {
              var hU = this.processList.shift();
              this.currentPoint = this.samplePoints[hU], this.currentDistance = this.sampleDistance[hU]
            }
            for (EU = this.currentPoint, XU = this.currentDistance, UU = 0; UU < this.maxTries; UU++) {
              for (HU = !0, aU = this.minDistancePlusEpsilon + this.deltaDistance * (XU + (1 - XU) * this.bias), 2 === this.dimension ? (pU = this.rng() * Math.PI * 2, dU = [Math.cos(pU), Math.sin(pU)]) : dU = cU(this.dimension, this.rng), sU = 0; HU && sU < this.dimension; sU++) dU[sU] = EU[sU] + dU[sU] * aU, HU = dU[sU] >= 0 && dU[sU] < this.shape[sU];
              if (HU && !this.inNeighbourhood(dU)) return this.directAddPoint(dU)
            }
            UU === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, HU.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, HU.prototype.getAllPoints = function() {
          return this.samplePoints
        }, HU.prototype.getAllPointsWithDistance = function() {
          var UU, pU = new Array(this.samplePoints.length),
            aU = 0,
            EU = 0;
          for (aU = 0; aU < this.samplePoints.length; aU++) {
            for (UU = new Array(this.dimension + 1), EU = 0; EU < this.dimension; EU++) UU[EU] = this.samplePoints[aU][EU];
            UU[this.dimension] = this.sampleDistance[aU], pU[aU] = UU
          }
          return pU
        }, HU.prototype.reset = function() {
          var UU = this.grid.data,
            pU = 0;
          for (pU = 0; pU < UU.length; pU++) UU[pU] = [];
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, UU.exports = HU
      },
      67543: (UU, pU, aU) => {
        var EU = aU(67552);

        function cU(UU) {
          var pU, aU = EU(2, UU),
            cU = [];
          for (aU = aU.filter((function(pU) {
              for (var aU = 0, EU = 0; EU < UU; EU++) aU += Math.pow(Math.max(0, Math.abs(pU[EU]) - 1), 2);
              return aU < UU
            })), pU = 0; pU < UU; pU++) cU.push(0);
          return aU.push(cU), aU.sort((function(pU, aU) {
            var EU, cU = 0,
              XU = 0;
            for (EU = 0; EU < UU; EU++) cU += Math.pow(pU[EU], 2), XU += Math.pow(aU[EU], 2);
            return cU < XU ? -1 : cU > XU ? 1 : 0
          })), aU
        }
        var XU = {};
        UU.exports = function(UU) {
          return XU[UU] || (XU[UU] = cU(UU)), XU[UU]
        }
      },
      67517: (UU, pU, aU) => {
        var EU = aU(67526),
          cU = aU(67554);

        function XU(UU, pU) {
          this.shape = UU.shape, "function" === typeof UU.distanceFunction ? this.implementation = new cU(UU, pU) : this.implementation = new EU(UU, pU)
        }
        XU.prototype.implementation = null, XU.prototype.addRandomPoint = function() {
          return this.implementation.addRandomPoint()
        }, XU.prototype.addPoint = function(UU) {
          return this.implementation.addPoint(UU)
        }, XU.prototype.next = function() {
          return this.implementation.next()
        }, XU.prototype.fill = function() {
          return this.implementation.fill()
        }, XU.prototype.getAllPoints = function() {
          return this.implementation.getAllPoints()
        }, XU.prototype.getAllPointsWithDistance = function() {
          return this.implementation.getAllPointsWithDistance()
        }, XU.prototype.reset = function() {
          this.implementation.reset()
        }, UU.exports = XU
      },
      67535: UU => {
        UU.exports = function(UU, pU) {
          var aU, EU, cU, XU, dU, HU = new Array(UU),
            sU = Math.floor(UU / 2) << 1,
            hU = 0;
          for (dU = 0; dU < sU; dU += 2) aU = -2 * Math.log(pU()), EU = Math.sqrt(aU), cU = 2 * Math.PI * pU(), hU += aU, HU[dU] = EU * Math.cos(cU), HU[dU + 1] = EU * Math.sin(cU);
          if (UU % 2) {
            var DU = Math.sqrt(-2 * Math.log(pU())) * Math.cos(2 * Math.PI * pU());
            HU[UU - 1] = DU, hU += Math.pow(DU, 2)
          }
          for (XU = 1 / Math.sqrt(hU), dU = 0; dU < UU; ++dU) HU[dU] *= XU;
          return HU
        }
      },
      67530: UU => {
        UU.exports = {
          integer: function(UU) {
            var pU, aU = UU.length,
              EU = 1,
              cU = new Array(aU);
            for (pU = aU; pU > 0; pU--) cU[pU - 1] = EU, EU *= UU[pU - 1];
            return {
              stride: cU,
              data: new Uint32Array(EU)
            }
          },
          array: function(UU) {
            var pU, aU, EU = UU.length,
              cU = 1,
              XU = new Array(EU),
              dU = [];
            for (pU = EU; pU > 0; pU--) XU[pU - 1] = cU, cU *= UU[pU - 1];
            for (aU = 0; aU < cU; aU++) dU.push([]);
            return {
              stride: XU,
              data: dU
            }
          }
        }
      },
      44266: (UU, pU, aU) => {
        var EU = aU(44272);

        function cU(UU) {
          for (var pU, aU, cU = 0, XU = UU.length, dU = 0; dU < UU.length;) {
            for (pU = UU[dU], aU = 0; dU < XU && UU[dU] === pU;) ++dU, ++aU;
            cU += EU.log2(aU) / 7 | 0, cU += EU.log2(pU >>> 0) / 7 | 0, cU += 2
          }
          return cU
        }
        pU.size = cU, pU.encode = function(UU, pU) {
          pU || (pU = new Uint8Array(cU(UU)));
          for (var aU, EU, XU = 0, dU = pU.length, HU = 0; HU < UU.length;) {
            for (aU = UU[HU], EU = 0; HU < UU.length && UU[HU] === aU;) ++HU, ++EU;
            for (; XU < dU && EU >= 128;) pU[XU++] = 128 + (127 & EU), EU >>>= 7;
            if (XU >= dU) throw new Error("RLE buffer overflow");
            for (pU[XU++] = EU, aU >>>= 0; XU < dU && aU >= 128;) pU[XU++] = 128 + (127 & aU), aU >>>= 7;
            if (XU >= dU) throw new Error("RLE buffer overflow");
            pU[XU++] = aU
          }
          return pU
        }, pU.decode = function(UU, pU) {
          for (var aU, EU, cU, XU, dU = pU.length, HU = UU.length, sU = 0, hU = 0; hU < HU;) {
            for (aU = 0, EU = 0; hU < HU && UU[hU] >= 128;) aU += (127 & UU[hU++]) << EU, EU += 7;
            if (aU += UU[hU++] << EU, hU >= HU) throw new Error("RLE buffer underrun");
            if (sU + aU > dU) throw new Error("Chunk buffer overflow");
            for (cU = 0, EU = 0; hU < HU && UU[hU] >= 128;) cU += (127 & UU[hU++]) << EU, EU += 7;
            if (hU >= HU) throw new Error("RLE buffer underrun");
            for (cU += UU[hU++] << EU, XU = 0; XU < aU; ++XU) pU[sU++] = cU
          }
          return pU
        }
      },
      44272: (UU, pU) => {
        function aU(UU) {
          var pU = 32;
          return (UU &= -UU) && pU--, 65535 & UU && (pU -= 16), 16711935 & UU && (pU -= 8), 252645135 & UU && (pU -= 4), 858993459 & UU && (pU -= 2), 1431655765 & UU && (pU -= 1), pU
        }
        pU.INT_BITS = 32, pU.INT_MAX = 2147483647, pU.INT_MIN = -1 << 31, pU.sign = function(UU) {
          return (UU > 0) - (UU < 0)
        }, pU.abs = function(UU) {
          var pU = UU >> 31;
          return (UU ^ pU) - pU
        }, pU.min = function(UU, pU) {
          return pU ^ (UU ^ pU) & -(UU < pU)
        }, pU.max = function(UU, pU) {
          return UU ^ (UU ^ pU) & -(UU < pU)
        }, pU.isPow2 = function(UU) {
          return !(UU & UU - 1) && !!UU
        }, pU.log2 = function(UU) {
          var pU, aU;
          return pU = (UU > 65535) << 4, pU |= aU = ((UU >>>= pU) > 255) << 3, pU |= aU = ((UU >>>= aU) > 15) << 2, (pU |= aU = ((UU >>>= aU) > 3) << 1) | (UU >>>= aU) >> 1
        }, pU.log10 = function(UU) {
          return UU >= 1e9 ? 9 : UU >= 1e8 ? 8 : UU >= 1e7 ? 7 : UU >= 1e6 ? 6 : UU >= 1e5 ? 5 : UU >= 1e4 ? 4 : UU >= 1e3 ? 3 : UU >= 100 ? 2 : UU >= 10 ? 1 : 0
        }, pU.popCount = function(UU) {
          return 16843009 * ((UU = (858993459 & (UU -= UU >>> 1 & 1431655765)) + (UU >>> 2 & 858993459)) + (UU >>> 4) & 252645135) >>> 24
        }, pU.countTrailingZeros = aU, pU.nextPow2 = function(UU) {
          return UU += 0 === UU, --UU, UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) + 1
        }, pU.prevPow2 = function(UU) {
          return UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) - (UU >>> 1)
        }, pU.parity = function(UU) {
          return UU ^= UU >>> 16, UU ^= UU >>> 8, UU ^= UU >>> 4, 27030 >>> (UU &= 15) & 1
        };
        var EU = new Array(256);
        ! function(UU) {
          for (var pU = 0; pU < 256; ++pU) {
            var aU = pU,
              EU = pU,
              cU = 7;
            for (aU >>>= 1; aU; aU >>>= 1) EU <<= 1, EU |= 1 & aU, --cU;
            UU[pU] = EU << cU & 255
          }
        }(EU), pU.reverse = function(UU) {
          return EU[255 & UU] << 24 | EU[UU >>> 8 & 255] << 16 | EU[UU >>> 16 & 255] << 8 | EU[UU >>> 24 & 255]
        }, pU.interleave2 = function(UU, pU) {
          return (UU = 1431655765 & ((UU = 858993459 & ((UU = 252645135 & ((UU = 16711935 & ((UU &= 65535) | UU << 8)) | UU << 4)) | UU << 2)) | UU << 1)) | (pU = 1431655765 & ((pU = 858993459 & ((pU = 252645135 & ((pU = 16711935 & ((pU &= 65535) | pU << 8)) | pU << 4)) | pU << 2)) | pU << 1)) << 1
        }, pU.deinterleave2 = function(UU, pU) {
          return (UU = 65535 & ((UU = 16711935 & ((UU = 252645135 & ((UU = 858993459 & ((UU = UU >>> pU & 1431655765) | UU >>> 1)) | UU >>> 2)) | UU >>> 4)) | UU >>> 16)) << 16 >> 16
        }, pU.interleave3 = function(UU, pU, aU) {
          return UU = 1227133513 & ((UU = 3272356035 & ((UU = 251719695 & ((UU = 4278190335 & ((UU &= 1023) | UU << 16)) | UU << 8)) | UU << 4)) | UU << 2), (UU |= (pU = 1227133513 & ((pU = 3272356035 & ((pU = 251719695 & ((pU = 4278190335 & ((pU &= 1023) | pU << 16)) | pU << 8)) | pU << 4)) | pU << 2)) << 1) | (aU = 1227133513 & ((aU = 3272356035 & ((aU = 251719695 & ((aU = 4278190335 & ((aU &= 1023) | aU << 16)) | aU << 8)) | aU << 4)) | aU << 2)) << 2
        }, pU.deinterleave3 = function(UU, pU) {
          return (UU = 1023 & ((UU = 4278190335 & ((UU = 251719695 & ((UU = 3272356035 & ((UU = UU >>> pU & 1227133513) | UU >>> 2)) | UU >>> 4)) | UU >>> 8)) | UU >>> 16)) << 22 >> 22
        }, pU.nextCombination = function(UU) {
          var pU = UU | UU - 1;
          return pU + 1 | (~pU & -~pU) - 1 >>> aU(UU) + 1
        }
      },
      67470: (UU, pU, aU) => {
        aU.d(pU, {
          b: () => Kp
        });
        var EU = aU(67571),
          cU = aU(67507),
          XU = aU(67605);

        function dU(UU) {
          let pU = 2166136261;
          for (let aU = 0; aU < UU.length; aU++) pU = Math.imul(pU ^ UU.charCodeAt(aU), 16777619);
          return pU
        }

        function HU(UU) {
          return dU(`${UU}Wasteland`)
        }

        function sU(UU, pU, aU) {
          let EU = Math.imul(UU, 668265261) ^ Math.imul(pU, 374761393) ^ aU;
          return EU = Math.imul(EU ^ EU >>> 15, 2246822507), EU = Math.imul(EU ^ EU >>> 13, 3266489909), EU ^= EU >>> 16, (EU >>> 0) / 4294967296
        }

        function hU(UU, pU, aU, EU) {
          return sU(UU, aU, EU ^ Math.imul(pU, 1540483477))
        }
        const DU = {
          dustFlats: 30,
          scorchedMesa: 18,
          shatteredHighlands: 14,
          ruinFields: 12,
          saltFlats: 7,
          survivorGrove: 5
        };
        const vU = .3,
          AU = 528734635,
          nU = {
            dustFlats: .75,
            scorchedMesa: vU,
            shatteredHighlands: vU,
            ruinFields: vU,
            saltFlats: vU,
            survivorGrove: 0
          };

        function MU(UU, pU, aU) {
          return sU(UU, pU, aU ^ AU)
        }

        function KU(UU, pU, aU, EU) {
          return 36 * (1 === EU ? UU : pU) + 2 + Math.floor(32 * sU(UU, pU, aU ^ AU ^ EU))
        }

        function VU(UU, pU, aU, EU) {
          const cU = Math.floor(UU / 36),
            XU = Math.floor(pU / 36);
          return MU(cU, XU, aU) >= EU ? 1 / 0 : Math.abs(UU - KU(cU, XU, aU, 1)) + Math.abs(pU - KU(cU, XU, aU, 2))
        }

        function bU(UU, pU, aU, EU) {
          return hU(UU, pU, aU, EU ^ AU) < .85
        }

        function CU(UU, pU, aU, EU) {
          return 0 === EU || 1 === EU && sU(UU, pU, aU ^ AU ^ 3) < .5 ? 2 - EU : 0
        }

        function rU(UU, pU, aU, EU, cU) {
          const XU = 1013904242 ^ EU;
          if ((7 & pU) !== (7 & XU) || hU(UU >> 3, pU, aU >> 3, XU) >= .5) return !1;
          const dU = cU(UU, aU);
          return dU > .05 && dU < .95 && hU(UU, pU, aU, XU) < .75
        }

        function TU(UU, pU, aU, EU, cU, XU, dU) {
          const HU = 1541459225 ^ EU;
          return cU > .15 && pU >= dU - 16 && sU(XU, 1, HU) < .25 && hU(UU, pU, aU, HU) < .06
        }

        function fU(UU, pU, aU, EU) {
          if (pU <= 40 || pU % 3 !== 0) return null;
          const cU = 2600822924 ^ EU,
            XU = sU(pU, 0, cU),
            dU = XU < .4 ? "Coal Ore" : XU < .7 ? "Iron Ore" : null;
          return null === dU || hU(UU >> 2, pU, aU >> 2, cU) >= .25 ? null : hU(UU, pU, aU, cU) < .65 ? dU : null
        }
        var WU = aU(67477);
        const qU = 160,
          lU = 10,
          RU = 3 * (Math.ceil(50 / 6) + 1) + 2 + lU,
          FU = .9238795325112867,
          PU = .7071067811865476,
          IU = .3826834323650898,
          ZU = [
            [1, 0],
            [FU, IU],
            [PU, PU],
            [IU, FU]
          ].flatMap((UU => {
            let [pU, aU] = UU;
            return [
              [pU, aU],
              [-aU, pU],
              [-pU, -aU],
              [aU, -pU]
            ]
          }));

        function xU(UU, pU, aU) {
          let {
            salt: EU,
            globalHeight: cU
          } = UU;
          const XU = 625341585 ^ EU,
            dU = qU - 2 * RU,
            HU = pU * qU + RU + Math.floor(sU(pU, aU, 1 ^ XU) * dU),
            hU = aU * qU + RU + Math.floor(sU(pU, aU, 2 ^ XU) * dU),
            DU = Math.round(-8 + cU.getOctaves(HU, hU)),
            vU = -46 + Math.floor(7 * sU(pU, aU, 3 ^ XU)),
            AU = DU - vU;
          if (AU < 20 || AU > 50) return null;
          const nU = Math.ceil(AU / 6);
          return {
            x: HU,
            z: hU,
            topY: DU,
            floorY: vU,
            turns: nU,
            pitch: AU / nU,
            radius: 3 * (nU + 1) + 2
          }
        }

        function zU(UU, pU, aU, EU) {
          const cU = xU(UU, pU, aU);
          if (!cU || "saltFlats" !== EU(cU.x, cU.z)) return null;
          const XU = cU.radius + lU + 2;
          for (const [dU, HU] of ZU)
            for (const UU of [XU, XU / 2])
              if ("saltFlats" !== EU(Math.round(cU.x + dU * UU), Math.round(cU.z + HU * UU))) return null;
          return cU
        }

        function BU(UU, pU) {
          const aU = Math.abs(UU),
            EU = Math.abs(pU);
          if (0 === aU && 0 === EU) return 0;
          const cU = Math.min(aU, EU) / Math.max(aU, EU);
          let XU = cU * (Math.PI / 4 + .273 * (1 - cU)) / (2 * Math.PI);
          return EU > aU && (XU = .25 - XU), UU < 0 && (XU = .5 - XU), pU < 0 ? 1 - XU : XU
        }

        function uU(UU, pU, aU, EU) {
          const cU = pU - UU.x,
            XU = aU - UU.z,
            dU = Math.sqrt(cU * cU + XU * XU);
          if (dU >= UU.radius + lU) return null;
          if (dU >= UU.radius) {
            const pU = dU - UU.radius,
              aU = Math.floor(pU),
              cU = Math.min(Math.max(EU, UU.topY - aU), UU.topY + aU);
            return cU + Math.round((EU - cU) * pU / lU)
          }
          const HU = BU(cU, XU),
            sU = (UU.radius - dU) / 3 - HU,
            hU = Math.floor(sU);
          if (hU < 0) return UU.topY;
          if (hU >= UU.turns) return UU.floorY;
          const DU = 3 * (sU - hU) >= 2 ? 1 : 0;
          return Math.round(UU.topY - UU.pitch * (hU + HU)) + DU
        }

        function YU(UU, pU, aU) {
          const EU = UU.radius + lU,
            cU = pU - UU.x,
            XU = aU - UU.z;
          return cU * cU + XU * XU < EU * EU
        }
        const NU = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
          LU = ["Chalk", "Sand", "Clay"],
          GU = -40,
          SU = -20,
          iU = .05;
        class jU {
          constructor(UU, pU, aU, EU) {
            this.source = UU, this.fine = aU, this.lookAt = EU, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0;
            const cU = UU => pU[UU].id;
            this.upperBandIds = LU.map(cU), this.bandIds = NU.map(cU), this.copperId = cU("Copper Ore"), this.clayId = cU("Clay"), this.gravelId = cU("Gravel")
          }
          carveGround(UU, pU, aU) {
            const EU = this.cellHole(UU, pU);
            return EU ? uU(EU, UU, pU, aU) : null
          }
          taking(UU, pU) {
            const aU = this.cellHole(UU, pU);
            return aU && YU(aU, UU, pU) ? aU : null
          }
          clearsPrefab(UU, pU, aU, EU, cU) {
            const XU = aU + RU;
            for (let dU = Math.floor((UU - XU) / qU); dU <= Math.floor((UU + XU) / qU); dU++)
              for (let HU = Math.floor((pU - XU) / qU); HU <= Math.floor((pU + XU) / qU); HU++) {
                const XU = this.holeIn(dU, HU);
                if (XU && cU >= XU.floorY - WU.h && EU <= XU.topY + lU) {
                  const EU = XU.radius + lU + aU;
                  if ((XU.x - UU) ** 2 + (XU.z - pU) ** 2 < EU * EU) return !1
                }
              }
            return !0
          }
          wallBlock(UU, pU, aU, EU) {
            const cU = this.taking(UU, aU);
            if (!cU || EU >= cU.topY) return 0;
            if (pU === EU && pU <= cU.floorY) return this.fine(UU, aU) > .2 ? this.clayId : this.gravelId;
            if (pU >= GU && pU <= SU && hU(UU, pU, aU, 1779033703 ^ this.source.salt) < iU) return this.copperId;
            const XU = Math.floor((-10 - pU - Math.round(this.fine(UU, aU))) / 3);
            return XU < 0 ? this.upperBandIds[-XU % this.upperBandIds.length] : this.bandIds[Math.min(XU, this.bandIds.length - 1)]
          }
          cellHole(UU, pU) {
            return this.holeIn(Math.floor(UU / qU), Math.floor(pU / qU))
          }
          holeIn(UU, pU) {
            if (UU === this.lastCellX && pU === this.lastCellZ) return this.lastHole;
            const aU = 65536 * UU + pU;
            let EU = this.cells.get(aU);
            return void 0 === EU && (this.cells.size >= 4096 && this.cells.clear(), EU = zU(this.source, UU, pU, this.lookAt), this.cells.set(aU, EU)), this.lastCellX = UU, this.lastCellZ = pU, this.lastHole = EU, EU
          }
        }
        var eU = aU(67561),
          QU = aU(67485);
        const tU = new Set(["rock", "rubble", "dryCactus", "bone"]);
        class JU {
          constructor(UU, pU, aU, EU, cU, XU) {
            this.vA = pU, this.chances = cU, this.mound = XU, this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = aU.salt ^ dU(EU), this.sinkholes = aU.sinkholes;
            const HU = pU => UU[pU].id;
            this.ids = {
              deadBush: HU("Dead Bush"),
              rock1: HU("Andesite"),
              rock2: HU("Stone"),
              rock3: HU("Messy Stone"),
              rubble1: HU("Mossy Messy Stone"),
              rubble2: HU("Cracked Stone Bricks"),
              rubble3: HU("Messy Stone"),
              dryCactus: HU("Dry Fat Cactus"),
              bone: HU("Bone Block"),
              grass: HU("Grass"),
              tallGrass: HU("Tall Grass"),
              tallGrassTop: HU("Tall Grass|Top")
            }
          }
          addBiomeFloraToColumn(UU, pU, aU, EU, cU, XU, dU) {
            const HU = this.mound(EU, XU);
            if (HU) {
              const sU = dU + 1 - cU;
              for (let cU = 0; cU < HU.height && sU + cU < this.vA; cU++) sU + cU >= 0 && UU.set(EU - pU, sU + cU, XU - aU, HU.block);
              return
            }
            const hU = sU(EU, XU, this.salt);
            let DU = 0;
            for (const AU of QU.c) {
              var vU;
              if (DU += null !== (vU = this.chances[AU]) && void 0 !== vU ? vU : 0, hU < DU) return void(tU.has(AU) && this.sinkholes.taking(EU, XU) || this.place(UU, EU - pU, dU + 1 - cU, XU - aU, AU, sU(EU, XU, 1540483477 ^ this.salt)))
            }
          }
          place(UU, pU, aU, EU, cU, XU) {
            const dU = (cU, XU) => {
                aU + cU >= 0 && aU + cU < this.vA && UU.set(pU, aU + cU, EU, XU)
              },
              HU = this.ids;
            if ("rock" === cU) {
              const UU = XU < .5 ? HU.rock1 : XU < .8 ? HU.rock2 : HU.rock3;
              dU(0, UU), XU < .3 && dU(1, UU)
            } else "rubble" === cU ? dU(0, XU < .55 ? HU.rubble1 : XU < .75 ? HU.rubble2 : HU.rubble3) : "dryCactus" === cU ? (dU(0, HU.dryCactus), XU < .5 && dU(1, HU.dryCactus)) : "tallGrass" === cU ? (dU(0, HU.tallGrass), dU(1, HU.tallGrassTop)) : dU(0, HU[cU])
          }
        }
        class yU extends eU.i {
          constructor(UU, pU, aU, EU, cU, XU) {
            super(UU, pU, aU, EU, cU, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = XU, this.key = void 0, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = null, this.maxFloraHeight = 3, this.waterKept = .25, this.maxSurfacePrefabRelief = 6, this.floraChances = void 0, this.canyonStrength = 1, this.canyonDepth = 26, this.outcropChance = void 0, this.ids = void 0, this.floraSalt = 0;
            const dU = {};
            for (const HU of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore"]) dU[HU] = pU[HU].id;
            this.ids = dU, this.lowsoilBlockType = dU.Dirt
          }
          init() {
            super.init();
            const UU = new JU(this.blockMetadata, this.vA, this.noise, this.seed, this.floraChances, ((UU, pU) => this.mound(UU, pU)));
            this.floraGenerator = UU, this.floraSalt = UU.salt
          }
          wastelandTables() {
            return {
              shared: this.noise.shared,
              look: this.key,
              heights: this.heightNoises(),
              canyonCut: this.canyonStrength * this.canyonDepth,
              outcropChance: this.outcropChance,
              floraSalt: this.floraSalt,
              floraChances: this.floraChances
            }
          }
          getHeightmapVal(UU, pU) {
            const aU = this.getGroundHeight(UU, pU);
            return this.canyonStrength > 0 ? aU - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(UU, pU) : aU
          }
          carveGround(UU, pU, aU) {
            return this.noise.sinkholes.carveGround(UU, pU, aU)
          }
          allowsPrefab(UU, pU, aU, EU, cU) {
            return this.noise.sinkholes.clearsPrefab(UU, pU, aU, EU, cU)
          }
          getTopsoilBlock(UU, pU, aU) {
            const EU = this.noise.sinkholes.wallBlock(UU, pU, aU, pU);
            return EU || (this.outcropDistance(UU, aU) <= 2 ? bU(UU, pU, aU, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(UU, pU, aU))
          }
          soilTop(UU, pU, aU) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(UU, pU, aU, EU) {
            const cU = this.noise.sinkholes.wallBlock(UU, pU, aU, EU);
            return cU || (pU >= EU - 2 && this.outcropDistance(UU, aU) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(UU, pU, aU, EU))
          }
          soilBelow(UU, pU, aU, EU) {
            return this.copperSeam(UU, pU, aU) || this.lowsoilBlockType
          }
          outcropDistance(UU, pU) {
            const aU = VU(UU, pU, this.noise.salt, this.outcropChance);
            return aU <= 2 && this.noise.sinkholes.taking(UU, pU) ? 1 / 0 : aU
          }
          mound(UU, pU) {
            const aU = CU(UU, pU, this.noise.salt, this.outcropDistance(UU, pU));
            return aU > 0 ? {
              block: this.ids["Copper Ore"],
              height: aU
            } : null
          }
          copperSeam(UU, pU, aU) {
            return rU(UU, pU, aU, this.noise.salt, ((UU, pU) => this.noise.canyonDepth(UU, pU))) ? this.ids["Copper Ore"] : 0
          }
          getDryBedBlock(UU, pU, aU) {
            const EU = this.noise.patch(UU + 900, aU);
            return EU > .45 ? this.ids.Sand : EU < -.6 ? this.ids.Clay : this.ids.Gravel
          }
        }
        var kU = aU(67590);

        function oU(UU) {
          return UU < 0 ? 0 : UU > 1 ? 1 : UU
        }
        class gU {
          constructor(UU, pU, aU) {
            this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.shared = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = HU(UU);
            const EU = (0, kU.g)(UU);
            this.sinkholes = new jU({
              salt: this.salt,
              globalHeight: EU
            }, pU, ((UU, pU) => this.fine(UU, pU)), ((UU, pU) => {
              return EU = aU(UU, pU), Object.hasOwn(DU, EU.key) ? EU.key : null;
              var EU
            })), this.canyon = new cU.j([{
              amplitude: 1,
              frequency: 1 / 260
            }], `${UU}WastelandCanyon`), this.canyonWarp = new cU.j([{
              amplitude: 28,
              frequency: 1 / 90
            }], `${UU}WastelandCanyonWarp`), this.canyonMask = new cU.j([{
              amplitude: 1,
              frequency: 1 / 650
            }], `${UU}WastelandCanyonMask`), this.patchNoise = new cU.j([{
              amplitude: 1,
              frequency: 1 / 48
            }, {
              amplitude: .4,
              frequency: 1 / 14
            }], `${UU}WastelandPatch`), this.fineNoise = new cU.j([{
              amplitude: .75,
              frequency: 1 / 16
            }, {
              amplitude: .25,
              frequency: .2
            }], `${UU}WastelandFine`), this.shared = {
              salt: this.salt,
              globalHeight: EU,
              canyon: this.canyon,
              canyonWarp: this.canyonWarp,
              canyonMask: this.canyonMask,
              patch: this.patchNoise,
              fine: this.fineNoise
            }
          }
          canyonDepth(UU, pU) {
            if (UU === this.canyonAtX && pU === this.canyonAtZ) return this.canyonAt;
            let aU = 0;
            const EU = oU(2.5 * (this.canyonMask.getOctaves(UU, pU) + .15));
            if (EU > 0) {
              const cU = Math.abs(this.canyon.getOctaves(UU + this.canyonWarp.getOctaves(UU, pU), pU + this.canyonWarp.getOctaves(UU + 311, pU - 173))),
                XU = .09 * EU;
              if (cU < XU) {
                const UU = oU((XU - cU) / (.45 * XU));
                aU = UU * UU * (3 - 2 * UU)
              }
            }
            return this.canyonAtX = UU, this.canyonAtZ = pU, this.canyonAt = aU, aU
          }
          patch(UU, pU) {
            return this.patchNoise.getOctaves(UU, pU)
          }
          fine(UU, pU) {
            return this.fineNoise.getOctaves(UU, pU)
          }
        }
        var mU = aU(4822),
          wU = aU(455),
          OU = aU(67577),
          Up = aU(67575);
        const pp = "oldWorks";

        function ap(UU) {
          return Uint8Array.from(atob(UU), (UU => UU.charCodeAt(0)))
        }

        function Ep() {
          const UU = new OU.d;
          return UU.set(0, 0, 0, ap("5BMAAh0CiAEBHQGIAQEdA4gBBB0BiAECHQ8AAoEBAYgBAYEBBIgBAYEBBYgBA4EBDwAFgQEBiAEFfwOBAQOIAQ8AAYIBBYABBX8BgAEBggEBgAEBggEBgAEBggEPAAGCAQWAAQV/AYIBBIABAYIBDwABggEFgAEFfwGAAQEAA4ABAYIBDwABggEFgAEFfwWAAQGCAQ8AAYIBAYABAQAMgAECggEPAAGCAQWAAQKCAQiAAQGCAQ8AEYIBDwABggEBgAEBggEKgAEBggEBgAECggERAAGCAQmAAQEAAoABFQACgAEBAAGAAQEAAYABAgABgAG7AQAGHwGIAQEfGAAHgQEBiAEYAAGBAQGIAQKBAQGIAQOBARgAAogBBoEBGAABgQEBiAEDgQEBiAECgQEYAAGIAQGBAQGIAQSBAQGIARgAAogBAoEBA4gBAYEBGQABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEWAAMdAogBAR0DiAEBgQECiAEDHQKIAQ8AAYEBAx8BiAECHwEHAh8CiAECBwIfAYgBDwABiAEGfwFQCH8BgQEPAAGAAQZ/AQcIfwGAAQ8AAYABD38BgAEPAAGAAQ9/AYABDwABgAEPfwGAAQ8AAYABD38BgAEPAAGAAQ9/AYABDwABggEPfwGCAQ8AAYABDwABgAH3AQABiAEEHwGIAQEfAYgBGAABgQEB4AEEfwFYAYEBGAABgQEB4AEFfwGIARgAAYEBAeABBX8BiAEYAAGIAQHgAQV/AYEBGAABgQEB4AEFfwGBARgAAYEBAeABBoEBGAABgQEB4AEBgQEdAAGBAQHgAQGBAR0AAYEBAeABAYEBHQABgQEB4AEBgQEdAAGBAQHgAQGBAR0AAYEBAeABAYEBHQABgQEB4AEBgQEVAAIdAogBAR0DiAEBgQEB4AEBgQEBHQGIAQIdAogBDwABiAEEHwGIAQEfAYgBAR8B4AECHwKIAQIfAYgBDwABiAEBfwFFAX8DVgl/AYgBDwABgAECfwVWCH8BgAEPAAN/BVYJfw8AA38FVgl/DwAEfwNWCn8PABF/DwABgAEPfwGAAQ8AAYIBD38BggEPAAGAAQ8AAYAB9wEAAR8BiAEDHwGIAQIfGAABgQEGfwGBARgAAYEBBn8BgQEYAAGBAQZ/AYEBGAABiAEGfwGIARgAAYEBBn8BiAEYAAGIAQOBAQGIAQOBARkAAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBFgAJHQGBAQUdAogBDwABgQEEHwEHAYgBCR8BgQEPAAGBAQFQAX8BBwNUAYgBCH8BgQEPAAGAAQEHAX8BWAFUAlgBVAh/AYABDwADfwRUAVgJfw8AA38CWANUCX8PAAR/A1QKfw8AEX8PAAGAAQ9/EAABggEPfwGCAQ8AAYABDwABgAH3AQAGHwGIAQEfGAABgQEGfwGBARgAAYEBBn8BgQEYAAGBAQZ/AYgBGAABgQEGfwGBARgAAYgBBn8BgQEYAAWBAQGIAQKBAfABAAOIAQEdAYgBAh0BiAEEHQGIAQEdA4gBDwABgQECHwGIAQIHBB8BiAECHwGIAQIfAYgBDwABiAEDfwNUA38BiAEFfwGBAQ8AAYIBAn8BVAFYA1QCfwEHBX8BggEPAAGCAQJ/AVQBWAJUAVgIfwGCAQ8AAYIBAn8DWAJUCH8BggEPAAGCAQN/AlQBWAl/AYIBDwABggEEfwFWCn8BggEPAAGCAQR/AVYKfwGCAQ8AAYIBBH8BWAp/AYIBDwABggEEAAFWCgABggEUAAFWHwABWB8AAVaiAQACHwGIAQUfGAABgQEFfwHMAQGIARgAAYEBBn8BiAEYAAGBAQZ/AYEBGAABgQEGfwGBARgAAYgBBn8BiAEYAAKIAQKBAQGIAQOBAfABAAGIAQEdA4gBAh0CiAEBHQKIAQIdA4gBDwABgQEBBwUfAogBAR8BBwMfAQcBHwGBAQ8AAYgBAX8CBwFUAVgBVAZ/AVQBBwF/AYEBDwABgAECfwRUAVgFfwG/CQEHAX8BgAEPAAGAAQJ/AVQBWAJUAVgIfwGAAQ8AAYABAn8BVANYAVQIfwGAAQ8AAYIBA38BVAFYAVQJfwGAAQ8AAYABD38BgAEPAAGAAQ9/EAABggEPfxAAAYABhwIAAogBAh8BiAEDHxgAAYEBBn8BgQEYAAGIAQZ/AYgBGAABgQEGfwGIARgAAYEBBn8BgQEYAAGBAQZ/AYEBGAAGgQEBiAEBgQHwAQABHQGIAQIdAYgBAh0CiAEBHQKIAQEdA4gBAR0PAAGBAQgfAQcCHwGIAQEfAYgBAQcBgQEPAAGBAQEHAn8DVgd/AQcBfwGBAQ8AAYIBAn8FVgV/Ab8JAQcBfwGCAQ8AA38FVgl/DwADfwVWCX8PAAR/A1YKfw8AEX8PAAGAAQ9/AYABDwABggEPfwGCAQ8AAYABAVgBVAJYAVQBWAFUBVgDAAGCAREAAlgBVAMAAVQDAAFUFwACWAIAAVQCAAJYGQACWAFUAlgdAAFYfwABHwGIAQMfAYgBAh8YAAGBAQV/AVQBgQEYAAGIAQZ/AYEBGAABgQEGfwGBARgAAYEBBn8BgQEYAAGBAQZ/AYgBGAADgQEBiAEEgQHwAQACHQGIAQEdAYgBAR0BiAEBHQKIAQEdAogBAh0BiAEBHQ8AAYEBAgcBiAEFHwKIAQUfAYEBDwABiAEBRQJ/A1QJfwGBAQ8AAYABAQcBfwJUAVgCVAV/Ab8JAn8BgAEPAAN/AVQBWAJUAVgJfw8AA38FVAl/DwAEfwFYAlQKfw8AEX8PAAGAAQ9/AYIBDwABggEPfwGCAQ8AAYABDwABgAH3AQAIHxgAAYEBAVQBVQF/AdEMAX8BWAGBARgAAYEBAVQEfwFUAYEBGAABgQEBVAV/AYEBGAABgQEGfwGBARgAAYEBBn8BgQEYAAeBAQGIAfABAAIdA4gBBB0BiAECHQKIAQEdAogBDwABgQEBHwGIAQIfAYgBAR8CiAEFHwIHAYEBDwABgQEDfwNUAn8BiAEDfwFUAn8BgQEPAAGCAQJ/A1QBWAFUBX8BvwkCfwGCAQ8AAYIBAn8CVAJYAVQIfwGCARAAAn8EVAFYCH8BggEPAAGCAQN/AlQBWAl/AYIBDwABggEPfwGCAQ8AAYIBD38BggEPAAGCAQ9/AYIBDwABggEPAAGCAfcBAAGIAQQfAYgBAh8YAAGIAQGBAQGIAQSBAQGIARgAAYEBAogBAoEBAYgBAoEBGAABiAEHgQEYAAGBAQOIAQGBAQGIAQGBAQGIARgAAogBBoEBGAACiAECgQEBiAEDgQHwAQABHQGIAQEdBIgBAx0BiAEBHQOIAQIdDwABiAEDHwGIAQQfAYgBAR8BiAEEHwGIAQ8AAYgBA38DVAJ/AYgBAVADfwEHAX8BgQEPAAGAAQJ/AVQBWANUBX8BvwkCfwGAAQ8AAYIBAn8CVAFYAVQBWAh/AYABDwABgAECfwVUCH8BgAEPAAGAAQN/AVQBWAFUCX8BgAEPAAGAAQ9/AYIBDwABgAEPfwGAAQ8AAYIBD38BggEPAAGAAQ8AAYABrwUAAYgBAR0BiAEBHQSIAQMdAYgBBR0PAAGBAQMfAYgBCB8BiAECBwGBAQ8AAYEBA38DVgJ/AUUGfwGBAQEHDgABgAECfwVWAX8BBwN/Ab8JAn8BgAEPAAN/BVYJfw8AA38FVgl/DwAEfwNWCn8PABF/EAAPfxEAD3/QBQACiAEBHQaIAQEdAogBAR0EiAEPAAGIAQEfAYgBAh8CiAECHwEHAYgBAh8BiAEBBwEfAYEBDwABiAEDfwFFAYgBAUUEfwFQAX8BVAFFAQcBiAEPAAGAAQx/Ab8JAYABAX8BgAEPAAV/AVUKfxAAEH8QABB/EAAQfxEAD38RAA9/0AUAA4gBAh0CiAEBHQOIAQEdAogBAx0PAAGBAQUfAYgBBh8BiAECHwGBAQ8AAYgBBH8BRQGIAQZ/AQcBWAF/AYEBAQABgAEBggEMAAGCAQR/AQcGfwFYAb8JAn8QAAGCAQl/AlgEfxAAAYIBBH8BVQN/AVQGfxAAAYIBBn8CWAd/EAABggEEfwJYCX8QAAGCAQJ/AVgBVAt/EAABggEBfwFYDX/QBQABHQKIAQIdAogBBB0BiAECHQGIAQIdDwABgQEKHwEHAR8BiAECHwGBAQ8AAYgBA38DVgF/AgcBRQJ/AUUCfwGIAQEAAYIBDQABggECfwFWAX8BVAF/AVYCBwN/Ab8JAn8BgAEPAAGCAQF/AVYCfwFUAn8BVgd/EQABfwFWAlQBVQJUAVYHfxEAAX8BVgJ/AVQCfwFWB38RAAJ/AVYBfwFUAX8BVgh/EQADfwNWCX8RAA9/0AUABIgBAR0DiAEBHQGIAQYdAYgBDwABiAEBBwIfAQcBHwEHAYgBCB8BgQEPAAGBAQV/AVAFfwEHAX8BBwFFAYEBAYABAQABggEMAAGAAQV/AQcIfwKAARAAD38RAA9/EQAPfxEAD38RAA9/EQAPf9AFAASIAQEdBYgBAx0DiAEBHQ8AAYgBAR8BBwMfAYgBBR8BBwMfAYEBDwABiAEDfwFFA38BBwF/A4EBA38BiAEBBwEAAYIBDAABgAEKfwFUBH8BgAEQAAp/AVQEfxEACn8BVAR/EQAKfwFUBH8RAAp/AVQEfxEACn8BVAR/EQAKfwFWBH/QBQABHQGIAQMdBIgBAh0CiAEBHQGIAQIdDwABgQEDHwIHAx8BBwOIAQMfAYEBDwABgQEBRQR/AUUDfwOBAQN/AYEBDwABggEFfwEHCX8RAA9/EQAPfxEACX8CVQFYA38RAAl/A1UDfxEAD38RAAp/AVYEf9AFAAEdAogBAR0EiAEBHQKIAQMdA4gBDwABiAEDHwEHAR8BBwQfAQcCHwGIAQEfAYgBDwABgQEGfwFQAX8BiAEDgQEDfwGIAQEHDgABgAEIfwEHBn8QAAGAAQ9/EAABgAEPfxAAAYABCX8DVQN/EAABgAEJfwJVAVgDfxAAAYABD38QAAGCAQp/AVYEf9AFAAGIAQEdAogBAR0CiAEBHQKIAQEdAYgBAR0BiAEBHQGIAQEdDwABgQEEHwEHAh8BBwEfAYgBBR8BiAEPAAGBAQR/AUUCfwGIAQFQA4EBAUUBfwFQAYgBDwABggEEfwEHCn8BgAEPABF/DwAQfxAACn8DVQN/EAAKfwFYAlUDfxEAD38RAAp/AVYEfxAAAYABAVgBVAJYAVQFWAFUAVgBVAJYEgACWAFUAwABVAMAAVQCWBMAAVABRQJYAgABVAIAAlgXAAJFAlgBVAJYGwACRQFYtwQAAR0BiAEFHQGIAQEdA4gBAR0EiAEPAAGBAQEfAYgBAR8CiAEBBwMfAQcBiAEEHwGBAQ8AAYgBCX8DgQECfwEHAYEBDwABggEKfwFUBH8QAAt/AVgEfxAAC38BVAR/EAALfwFUBH8QAAt/AVgEfxAAAYABCn8BWAR/EAABggEKfwFWBH8QAAGCASAAAVABWAsAAVgTAAJQAQABWAUAAVgYAAJQIAABUAEAAVi3BAACiAEFHQKIAQMdAYgBAh0CiAEPAAGIAQMfAYgBAR8BiAEDHwGIAQEfAYgBAR8BBwEfAYEBDwABgQEBBwN/AYgBB38BUAGAAQF/AYEBDwABggENfwGAAQF/EAABggEPfxAAAYIBD38QAAGCAQ9/EAABggEPfxAAAYIBD38QAAGCAQ9/MgABWAsAAVgUAAFFAQABWAUAAVgYAAFQIQABRQEAAVi3BAACHQGIAQIdBYgBAh0BiAEEHQ8AAYEBAYgBCh8BBwGIAQIfAYgBDwABgQEBfwFFCn8CRQF/AYgBAQABgAENAAGCAQF/AQcKfwGAAQJ/EAABgAEPfxAAAYABD38QAAGAAQ9/EAABgAEPfxAAAYABD38QAAGCAQ9/MQABRQFYCwABWBMAAVACAAFYBQABWBgAAVABRSAAAVABAAFYtwQAAYgBAx0BiAEBHQKIAQIdAYgBAR0EiAEBHQ8AAYgBAoEBA4gBAYEBAogBAYEBAYgBBIEBAogBAwABRQsAAYgBBIEBAogBAoEBAYgBBYEBAYgBAYEBAQcCAAFYCwACgAEBggEGgAEBggEHgAEDAAFYCwAJgAEBggEHgAEDAAFFCwABgAEBggEBgAEBggEKgAEBggECgAEDAAFFCwAOgAEBAAKAAQ8AA4ABAYIBC4ABAYIBAYABAwABWAsADoABAYIBAoABDwAGggEBAAaCAQEAA4IBDwAEgAEBAAOAAQF/CIABEQABgAEBggEDgAEDfwWAARUABIABAX8BAAGAAQKCARkABYABHQABgAG9BAAEgQEcAASBAQkAA1gQAASBAQkAA1gQAASBAQkAAUUBWAFFEAAEgQEJAAJFAVgQAASBAQkAAVgCRRAAA4ABHQADgAEKAAFFEgADgAEdAAOCAR0AA4ABHQADgAEdAAOAAR0AA4ABHQADgAEdAAOCAR0AA4AB/QMAAYEBAgABgQEcAAGBAQJ/AYEBCAABWAFFAlgBRQ8AAYEBAn8BgQEIAANFAVgBRQ8AAYEBAn8BgQEIAANYAUUBWA8AAYEBAn8BgQEIAAJFA1gPAAGBAQJ/AYEBCAADRQJYDwABgAEBfwGAAQkAAUUCAAFFAVgPAAGAAQF/AYABDAABRRAAAYABAX8BgAEdAAGCAQF/AYIBHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGCAQF/AYIBHQABgAEBfwGAAf0DAAGBAQIAAYEBHAABgQECfwGBAQkAAlgBRRAAAYEBAn8BgQEJAANFEAABgQECfwGBAQkAAVgCRRAAAYEBAn8BgQEJAAJFAVgQAAGBAQJ/AYEBCQABRQJYEAADgAEKAAFYAQABRRAAA4ABCwABRQFYEAADgAEdAAOCAR0AA4ABHQADgAEdAAOAAR0AA4ABHQADgAEdAAOCAR0AA4AB/QMABIEBHAAEgQEKAAFYEQAEgQEKAAFYEQAEgQEKAAFYEQAEgQEKAAFFEQAEgQEKAAFYPwABRacaAA==")), UU.set(0, 1, 0, ap("isgBAAOAAR0AA4ABHQADgAEdAAOAAR0AAYABAlYdAAJWAYABHQADVh4AAYABngYAAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AVYdAAFWAX8BgAEdAAFWAX8eAAFWAX8BVp0GAAOAAR0AA4ABHQADgAEdAAOAAR0AA1YdAAGAAQJWHQADgAEeAAFWlCYA")), new Up.d(pp, {
            x: 0,
            y: 0,
            z: 0
          }, {
            x: 29,
            y: 40,
            z: 29
          }, UU)
        }
        let cp = null;
        const Xp = 3,
          dp = 6,
          Hp = {
            name: pp,
            get schematic() {
              return cp ??= Ep(), cp
            },
            groundingPoints: [{
              localX: 5,
              localZ: 5
            }, {
              localX: 5,
              localZ: 23
            }, {
              localX: 23,
              localZ: 5
            }, {
              localX: 23,
              localZ: 23
            }],
            groundingRadius: 4,
            clearingRadiusSquared: 324,
            undergroundYInterval: null,
            yOffset: -16,
            transformationsEnabled: !0,
            chestLocations: [{
              localX: 7,
              localY: 2,
              localZ: 18,
              qualityDistribution: new mU.g([{
                value: wU.e.UNCOMMON,
                weight: 1
              }, {
                value: wU.e.RARE,
                weight: 2
              }, {
                value: wU.e.EPIC,
                weight: 1
              }])
            }],
            spawnerBlockLocations: [{
              localX: 10,
              localY: 2,
              localZ: 16,
              mobTypeDistribution: new mU.g([{
                value: "Draugr Zombie",
                weight: 1
              }])
            }]
          };

        function sp(UU, pU, aU) {
          return (0, eU.hb)(UU, [{
            prefab: Hp,
            frequency: aU
          }, ...eU.f.map((UU => ({
            prefab: UU,
            frequency: pU
          })))])
        }
        class hp extends yU {
          constructor(UU, pU, aU, XU, dU, HU) {
            super(UU, pU, aU, `${XU}DustFlats`, dU, HU, sp(EU.l.MEDIUM, 1.25, Xp)), this.key = "dustFlats", this.floraChances = {
              deadBush: .012,
              rock: .0015,
              bone: 2e-4
            }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = nU.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new cU.j([{
              amplitude: 5,
              frequency: 1 / 90
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${XU}DustFlatsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(UU, pU) {
            return -2 + this.height.getOctaves(UU, pU)
          }
          soilTop(UU, pU, aU) {
            const EU = this.noise.patch(UU, aU);
            if (EU > .45) return this.ids.Gravel;
            if (EU < -.55) return this.ids.Sand;
            const cU = this.noise.fine(UU, aU);
            return cU > .3 ? this.ids["Messy Dirt"] : cU < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
        }
        class Dp extends yU {
          constructor(UU, pU, aU, EU, XU, dU) {
            super(UU, pU, aU, `${EU}ScorchedMesa`, XU, dU), this.key = "scorchedMesa", this.floraChances = {
              deadBush: .015,
              dryCactus: .0012,
              rock: 8e-4
            }, this.outcropChance = nU.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids["Orange Baked Clay"], this.height = new cU.j([{
              amplitude: 40,
              frequency: 1 / 300
            }, {
              amplitude: 12,
              frequency: 1 / 80
            }], `${EU}ScorchedMesaHeight`);
            const HU = this.ids;
            this.bandPalette = [HU["Orange Baked Clay"], HU["Baked Clay"], HU["Orange Baked Clay"], HU["Brown Baked Clay"], HU["Red Baked Clay"], HU["Orange Baked Clay"], HU["Yellow Baked Clay"], HU["Baked Clay"], HU["Light Gray Baked Clay"], HU["Red Baked Clay"], HU["White Baked Clay"], HU["Brown Baked Clay"]]
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(UU, pU) {
            const aU = this.height.getOctaves(UU, pU) + 8;
            if (aU <= 6) return .6 * aU;
            const EU = (aU - 6) / 9,
              cU = Math.floor(EU);
            return 3.6 + 9 * (cU + oU((EU - cU - .7) / .3)) * 1.5
          }
          soilTop(UU, pU, aU) {
            return pU >= 12 ? this.ids["Red Sand"] : this.noise.fine(UU, aU) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
          }
          soilBelow(UU, pU, aU, EU) {
            return pU >= EU - 1 ? this.ids["Red Sand"] : this.getStrataBlock(UU, pU, aU, EU) || this.lowsoilBlockType
          }
          getStrataBlock(UU, pU, aU, EU) {
            if (pU < -8) return 0;
            const cU = this.noise.patch(.25 * UU, .25 * aU),
              XU = Math.floor((pU + 4 * cU) / 3);
            return TU(UU, pU, aU, this.noise.salt, cU, XU, EU) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(sU(XU, 0, this.noise.salt) * this.bandPalette.length)]
          }
          getDryBedBlock(UU, pU, aU) {
            return this.ids["Red Sand"]
          }
        }
        class vp extends yU {
          constructor(UU, pU, aU, EU, XU, dU) {
            super(UU, pU, aU, `${EU}ShatteredHighlands`, XU, dU), this.key = "shatteredHighlands", this.floraChances = {
              deadBush: .006,
              rock: .004
            }, this.outcropChance = nU.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids["Rocky Dirt"], this.ridge1 = new cU.j([{
              amplitude: 60,
              frequency: 1 / 240
            }], `${EU}HighlandsRidge1`), this.ridge2 = new cU.j([{
              amplitude: 25,
              frequency: 1 / 110
            }], `${EU}HighlandsRidge2`), this.bumps = new cU.j([{
              amplitude: 6,
              frequency: .02
            }], `${EU}HighlandsBumps`)
          }
          heightNoises() {
            return [this.ridge1, this.ridge2, this.bumps]
          }
          getGroundHeight(UU, pU) {
            return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(UU, pU)) - Math.abs(this.ridge2.getOctaves(UU, pU))) - 25 + this.bumps.getOctaves(UU, pU)
          }
          soilTop(UU, pU, aU) {
            const EU = this.noise.fine(UU, aU);
            return pU > 58 ? EU > .35 ? this.ids.Gravel : EU < -.4 ? this.ids.Andesite : this.ids.Stone : pU > 36 ? EU > .25 ? this.ids.Gravel : EU < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : EU > .3 ? this.ids["Messy Dirt"] : EU < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
          soilBelow(UU, pU, aU, EU) {
            const cU = this.peakSeam(UU, pU, aU);
            return 0 !== cU ? cU : pU > 50 ? this.ids.Stone : pU > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
          }
          getStrataBlock(UU, pU, aU, EU) {
            return this.peakSeam(UU, pU, aU)
          }
          peakSeam(UU, pU, aU) {
            const EU = fU(UU, pU, aU, this.noise.salt);
            return EU ? this.ids[EU] : 0
          }
        }
        class Ap extends yU {
          constructor(UU, pU, aU, XU, dU, HU) {
            super(UU, pU, aU, `${XU}RuinFields`, dU, HU, sp(EU.l.HIGH, 2.25, dp)), this.key = "ruinFields", this.floraChances = {
              deadBush: .02,
              rubble: .008,
              rock: .001,
              bone: 3e-4
            }, this.outcropChance = nU.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new cU.j([{
              amplitude: 3,
              frequency: 1 / 80
            }, {
              amplitude: 1.5,
              frequency: .04
            }], `${XU}RuinFieldsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(UU, pU) {
            return -3 + this.height.getOctaves(UU, pU)
          }
          soilTop(UU, pU, aU) {
            const EU = sU(UU, aU, 461845907 ^ this.noise.salt);
            return EU < .05 ? this.ids["Mossy Messy Stone"] : EU < .08 ? this.ids["Messy Stone"] : EU < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(UU, aU) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
          }
        }
        class np extends yU {
          constructor(UU, pU, aU, EU, XU, dU) {
            super(UU, pU, aU, `${EU}SaltFlats`, XU, dU), this.key = "saltFlats", this.floraChances = {
              deadBush: .002,
              bone: 6e-4
            }, this.outcropChance = nU.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new cU.j([{
              amplitude: 1.5,
              frequency: 1 / 120
            }, {
              amplitude: .6,
              frequency: .05
            }], `${EU}SaltFlatsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(UU, pU) {
            return -8 + this.height.getOctaves(UU, pU)
          }
          soilTop(UU, pU, aU) {
            const EU = this.noise.patch(UU, aU);
            return EU > .5 ? this.ids.Sand : EU < -.55 ? this.ids.Clay : this.ids.Chalk
          }
          soilBelow(UU, pU, aU, EU) {
            return pU >= EU - 2 ? this.ids.Sand : this.ids.Clay
          }
          getStrataBlock(UU, pU, aU, EU) {
            return this.noise.sinkholes.wallBlock(UU, pU, aU, EU)
          }
        }
        class Mp extends yU {
          constructor(UU, pU, aU, EU, XU, dU) {
            super(UU, pU, aU, `${EU}SurvivorGrove`, XU, dU), this.key = "survivorGrove", this.floraChances = {
              grass: .12,
              tallGrass: .015,
              deadBush: .004
            }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = nU.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new cU.j([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${EU}SurvivorGroveHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(UU, pU) {
            return -3 + this.height.getOctaves(UU, pU)
          }
          soilTop(UU, pU, aU) {
            return this.noise.fine(UU, aU) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
          }
          getDryBedBlock(UU, pU, aU) {
            return this.ids.Dirt
          }
        }
        const Kp = {
          buildBiomes: function(UU) {
            let {
              vA: pU,
              blockMetadata: aU,
              worldGenerator: EU,
              seed: cU,
              biomeOpts: dU,
              biomeAt: HU
            } = UU;
            const sU = [pU, aU, EU, cU, dU, new gU(cU, aU, HU)],
              hU = {
                dustFlats: new hp(...sU),
                scorchedMesa: new Dp(...sU),
                shatteredHighlands: new vp(...sU),
                ruinFields: new Ap(...sU),
                saltFlats: new np(...sU),
                survivorGrove: new Mp(...sU)
              },
              vU = (0, XU.n)(aU);
            return Object.keys(DU).map((UU => ({
              biome: hU[UU],
              frequency: DU[UU],
              altBiome: null,
              ...vU
            })))
          }
        }
      },
      424: (UU, pU, aU) => {
        aU.d(pU, {
          c: () => EU
        });
        class EU {
          constructor(UU, pU) {
            this.keyToValueTable = UU, this.valueToKeyTable = void 0;
            const aU = {};
            for (const EU in this.keyToValueTable) {
              const UU = this.keyToValueTable[EU];
              if (void 0 !== aU[UU]) throw new Error(`Duplicate value found in bi-directional table: ${String(UU)}`);
              aU[UU] = "string" === pU ? EU : Number(EU)
            }
            this.valueToKeyTable = aU
          }
          get(UU) {
            return this.keyToValueTable[UU]
          }
          entries() {
            return Object.keys(this.keyToValueTable).map((UU => {
              const pU = this.keyToValueTable[UU];
              return [this.valueToKeyTable[pU], pU]
            }))
          }
          reverseGet(UU) {
            return this.valueToKeyTable[UU]
          }
        }
      },
      67575: (UU, pU, aU) => {
        aU.d(pU, {
          d: () => cU
        });
        var EU = aU(67577);
        class cU {
          constructor(UU, pU, aU, cU) {
            let XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new EU.d,
              dU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
                x: 0,
                y: 0,
                z: 0
              },
              HU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              sU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
            this.name = UU, this.startOffset = pU, this.dimensions = aU, this.rleChunkStorage = cU, this.blockData = XU, this.pasteOffset = dU, this.lobbyCode = HU, this.disjoint = sU
          }
          getRLEChunk(UU, pU, aU) {
            return this.rleChunkStorage.get(UU, pU, aU)
          }
          getNumRLEChunks() {
            return this.rleChunkStorage.getNumItems()
          }* getRLECoords() {
            const UU = [0, 0, 0];
            for (const {
                x: pU,
                y: aU,
                z: EU
              }
              of this.rleChunkStorage) UU[0] = pU, UU[1] = aU, UU[2] = EU, yield UU
          }
        }
      },
      67577: (UU, pU, aU) => {
        aU.d(pU, {
          d: () => EU
        });
        class EU {
          constructor() {
            this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
          }
          set(UU, pU, aU, EU) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const cU = 1023 & UU | (1023 & pU) << 10 | (1023 & aU) << 20;
            let XU = EU;
            if (sU(UU) && sU(pU) && sU(aU) || (XU = new hU(UU, pU, aU, EU), this.hasBoxes = !0), Math.abs(UU) < 512 && Math.abs(pU) < 512 && Math.abs(aU) < 512) {
              const UU = this.unbox(this.zeroStorage.get(cU));
              return this.zeroStorage.has(cU) || this.itemCount++, this.zeroStorage.set(cU, XU), UU
            }
            const dU = UU >> 10 & 1023 | (pU >> 10 & 1023) << 10 | (aU >> 10 & 1023) << 20;
            let HU = this.storage.get(dU);
            HU || (HU = new Map, this.storage.set(dU, HU));
            const DU = this.unbox(HU.get(cU));
            return HU.has(cU) || this.itemCount++, HU.set(cU, XU), DU
          }
          get(UU, pU, aU) {
            var EU;
            const cU = 1023 & UU | (1023 & pU) << 10 | (1023 & aU) << 20;
            if (Math.abs(UU) < 512 && Math.abs(pU) < 512 && Math.abs(aU) < 512) return this.unbox(this.zeroStorage.get(cU));
            const XU = UU >> 10 & 1023 | (pU >> 10 & 1023) << 10 | (aU >> 10 & 1023) << 20;
            return this.unbox(null === (EU = this.storage.get(XU)) || void 0 === EU ? void 0 : EU.get(cU))
          }
          remove(UU, pU, aU) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const EU = 1023 & UU | (1023 & pU) << 10 | (1023 & aU) << 20;
            if (Math.abs(UU) < 512 && Math.abs(pU) < 512 && Math.abs(aU) < 512) return void(this.zeroStorage.delete(EU) && this.itemCount--);
            const cU = UU >> 10 & 1023 | (pU >> 10 & 1023) << 10 | (aU >> 10 & 1023) << 20,
              XU = this.storage.get(cU);
            XU && XU.delete(EU) && this.itemCount--
          }
          removeBy(UU) {
            for (const {
                x: pU,
                y: aU,
                z: EU,
                val: cU
              }
              of this.iterate(!0)) {
              UU(pU, aU, EU, cU) && this.remove(pU, aU, EU)
            }
          }
          unbox(UU) {
            return this.hasBoxes && vU(UU) ? UU.val : UU
          }* iterate(UU) {
            let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU;
            const aU = this.mutationCount;
            for (const EU of pU(this.zeroStorage)) {
              if (!this.zeroStorage.has(EU)) continue;
              const pU = this.zeroStorage.get(EU);
              if (this.hasBoxes && vU(pU) ? yield {
                  x: pU.x,
                  y: pU.y,
                  z: pU.z,
                  val: pU.val
                } : yield {
                  x: cU(EU),
                  y: XU(EU),
                  z: dU(EU),
                  val: pU
                }, !UU && aU !== this.mutationCount) throw new MU
            }
            for (const EU of pU(this.storage)) {
              const cU = this.storage.get(EU);
              if (cU)
                for (const XU of pU(cU)) {
                  if (!cU.has(XU)) continue;
                  const pU = cU.get(XU);
                  if (this.hasBoxes && vU(pU) ? yield {
                      x: pU.x,
                      y: pU.y,
                      z: pU.z,
                      val: pU.val
                    } : yield {
                      x: HU(EU, XU, 0),
                      y: HU(EU, XU, 10),
                      z: HU(EU, XU, 20),
                      val: pU
                    }, !UU && aU !== this.mutationCount) throw new MU
                }
            }
          }
          entries() {
            return Array.from(this.iterate(!0))
          }
          iterateUnorderedAllowingMutation() {
            return this.iterate(!0, AU)
          }
          forEachUnordered(UU) {
            this.zeroStorage.forEach(((pU, aU) => {
              this.hasBoxes && vU(pU) ? UU(pU.x, pU.y, pU.z, pU.val) : UU(cU(aU), XU(aU), dU(aU), pU)
            })), this.storage.forEach(((pU, aU) => {
              pU.forEach(((pU, EU) => {
                this.hasBoxes && vU(pU) ? UU(pU.x, pU.y, pU.z, pU.val) : UU(HU(aU, EU, 0), HU(aU, EU, 10), HU(aU, EU, 20), pU)
              }))
            }))
          } [Symbol.iterator]() {
            return this.iterate(!1)
          }
          clear() {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask, this.storage.clear(), this.zeroStorage.clear(), this.itemCount = 0, this.hasBoxes = !1
          }
          getNumItems() {
            return this.itemCount
          }
          getMutationCount() {
            return this.mutationCount
          }
          getNumItemsVerySlowly() {
            let UU = 0;
            for (const pU of this.storage.values()) UU += pU.size;
            return UU += this.zeroStorage.size, UU
          }
        }

        function cU(UU) {
          return UU << 22 >> 22
        }

        function XU(UU) {
          return UU << 12 >> 22
        }

        function dU(UU) {
          return UU << 2 >> 22
        }

        function HU(UU, pU, aU) {
          return ((UU >> aU & 1023) << 10 | pU >> aU & 1023) << 12 >> 12
        }

        function sU(UU) {
          return UU << 12 >> 12 === UU && (0 !== UU || 1 / UU > 0)
        }
        class hU {
          constructor(UU, pU, aU, EU) {
            this.x = UU, this.y = pU, this.z = aU, this.val = EU, DU.add(this)
          }
        }
        const DU = new WeakSet;

        function vU(UU) {
          return "object" === typeof UU && null !== UU && DU.has(UU)
        }

        function AU(UU) {
          return UU.keys()
        }

        function nU(UU) {
          return Array.from(UU.keys()).sort(((UU, pU) => UU - pU))
        }
        class MU extends Error {
          constructor() {
            super(`${EU.name} has been mutated during iteration`)
          }
        }
      },
      67556: (UU, pU, aU) => {
        aU.d(pU, {
          d: () => EU,
          f: () => dU
        });
        class EU {
          constructor(UU, pU, aU) {
            var EU;
            this.name = UU, this.max = pU, this.uB = aU, this.head = new HU(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
            const cU = setInterval((() => {
              this.dropIdleEntriesIfDue(Date.now())
            }), aU);
            null === (EU = cU.unref) || void 0 === EU || EU.call(cU)
          }
          setMax(UU) {
            for (this.max = UU; this.size > UU;) this.drop(this.head.prev)
          }
          partition() {
            return new cU(this)
          }
          stats() {
            return {
              name: this.name,
              size: this.size,
              max: this.max,
              hits: this.hits,
              misses: this.misses
            }
          }
          recordLookup(UU) {
            if (void 0 !== UU) return this.hits++, UU.epoch = this.epoch, this.head.next !== UU && (sU(UU), this.linkFirst(UU)), UU.value;
            this.misses++
          }
          add(UU) {
            this.dropIdleEntriesIfDue(Date.now()), UU.epoch = this.epoch, this.linkFirst(UU), this.size++, this.size > this.max && this.drop(this.head.prev)
          }
          replace(UU, pU) {
            sU(UU), this.size--, this.add(pU)
          }
          dropIdleEntriesIfDue(UU) {
            UU - this.epochStartMs >= this.uB && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = UU)
          }
          dropEntriesIdleSince(UU) {
            for (; this.size > 0 && this.head.prev.epoch < UU;) this.drop(this.head.prev)
          }
          drop(UU) {
            sU(UU), UU.entries.delete(UU.key), this.size--
          }
          linkFirst(UU) {
            const pU = this.head.next;
            UU.prev = this.head, UU.next = pU, pU.prev = UU, this.head.next = UU
          }
        }
        class cU {
          constructor(UU) {
            this.partitioner = UU, this.entries = new Map
          }
          get(UU, pU) {
            return this.partitioner.recordLookup(this.entries.get(dU(UU, pU)))
          }
          set(UU, pU, aU) {
            const EU = dU(UU, pU),
              cU = new HU(EU, aU, this.entries),
              XU = this.entries.get(EU);
            this.entries.set(EU, cU), void 0 === XU ? this.partitioner.add(cU) : this.partitioner.replace(XU, cU)
          }
        }
        const XU = 2 ** 25;

        function dU(UU, pU) {
          return UU > -XU && UU < XU && pU > -XU && pU < XU ? UU * (2 * XU) + pU : `${UU}|${pU}`
        }
        class HU {
          constructor(UU, pU, aU) {
            this.key = UU, this.value = pU, this.entries = aU, this.prev = this, this.next = this, this.epoch = 0
          }
        }

        function sU(UU) {
          UU.prev.next = UU.next, UU.next.prev = UU.prev
        }
      },
      67585: (UU, pU, aU) => {
        function EU(UU) {
          const pU = atob(UU),
            aU = new Uint8Array(pU.length);
          for (let EU = 0; EU < pU.length; EU++) aU[EU] = pU.charCodeAt(EU);
          return aU
        }
        aU.d(pU, {
          d: () => EU
        })
      },
      67561: (UU, pU, aU) => {
        aU.d(pU, {
          b: () => jU,
          f: () => RU,
          i: () => IU,
          m: () => JU,
          q: () => yU,
          r: () => wU,
          v: () => ZU,
          w: () => GU,
          A: () => mU,
          C: () => gU,
          E: () => eU,
          F: () => xU,
          G: () => NU,
          J: () => zU,
          L: () => iU,
          P: () => QU,
          R: () => uU,
          U: () => SU,
          V: () => BU,
          Y: () => kU,
          $: () => oU,
          bb: () => tU,
          cb: () => LU,
          fb: () => YU,
          hb: () => PU
        });
        var EU = aU(67507),
          cU = aU(455),
          XU = aU(67565),
          dU = aU(67571),
          HU = aU(67575),
          sU = aU(67577),
          hU = aU(67585);

        function DU(UU, pU, aU) {
          const EU = new sU.d;
          for (const XU of aU) {
            const UU = EU.get(XU.chunkX, XU.chunkY, XU.chunkZ);
            if (!(0, cU.I)(UU)) throw new Error(`Duplicate chunk at ${XU.chunkX}, ${XU.chunkY}, ${XU.chunkZ}`);
            EU.set(XU.chunkX, XU.chunkY, XU.chunkZ, XU.rle)
          }
          return new HU.d(UU, {
            x: 0,
            y: 0,
            z: 0
          }, pU, EU)
        }
        const vU = {
          treeJungleLarge1: DU("treeJungleLarge1", {
            x: 31,
            y: 33,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("8BsAAtMBHgAB0wG/BwAB0wEeAAXTARsABdMBoAYAAeAPHwAB4A8fAAHgDx8AAeAPGwAB0wEDAAHgDxsABtMBGQAH0wEZAAbTAdsCAAPTAR0ABNMBGwAF0wGcBAAH0wEYAArTARcAAdMBAwAE0wH4AQAB4A8fAAHgDx8AAeAPAtMBHAAF0wEaAAjTARkAB9MBHQAC0wE6AAEYoQMABNMBAgAB0wEYAAnTARYACtMBFwAC0wEEAALTAbYBAAHgDx8AAeAPHwAB4A8EAAHgDxoAAeAPBAAB4A8aAAHgDwQAAeAPGQAB0wEB4A8G0wEYAAnTARgACNMBGAAI0wE6AAEOARilAgAB4A8fAAHgDx8AAeAPHwAB4A8YAAjTARcACtMBFgAC0wEBDgfTARcAA9MBBAAB0wHVAgAD0wEBAAXTARYACtMBFgAK0wEXAAnTATIAAQ4BGAcAAQ4FAAEOHAAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPGwAB4A8DAAHgDxsAAeAPAwAB4A8bAAHgDwMAAeAPGwAB4A8D0wEB4A8BAALTARcABdMBAeAPAQAC0wEXAALTAQEOAtMBAeAPBNMBFwAD0wEBAAHgDwIAA9MBGgAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHQAD0wEZAALTAQEABtMBEwAH0wEBDgXTARMADdMBFAAL0wEzAAIOBgABDgQAAg4SAAEOCwABGBQAARjlAgAD0wEDAAHTARcABdMBAgAD0wEWAAPTAQEOAdMBAQAB0wEBDgPTARYAA9MBBQAC0wGRAgAD0wEbAATTAQUABdMBEwACDgHTAQQAB9MBEgAI0wEBDgbTAREAD9MBEQAG0wEBAAXTAToAAQ4EAAEOHwABDhUAARgBDsIBAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8BAAPTAQMAAdMBEwAB4A8DAALTAQEOA9MBAQAE0wERAAHgDwQAAdMBBA4BAAXTARAAAeAPBgAC0wEFAALTARAAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAALTAR0AAg4B0wEFAAbTAREAAdMBAg4C0wECAAnTAREACNMBAQ4G0wERAA/TAREABtMBBAAD0wE4AAMOOgACDgYAAQ4BGNsCAAfTARcAAtMBBA4F0wEYAALTAQIOBdMBFwAD0wEEAALTAa8CAAMOAtMBAwAB0wEDAALTAREAAdMBAg4D0wEBAAPTAQEOBdMBEAAQ0wERAA/TAREABdMBBgAD0wE2AAMOHAACDgEAAQ4cAAEOBQABGAEOgQIAAeAPHwAB4A8fAAHgDxwAA9MBAeAPAdMBGAAB0wEDDgbTARgACdMBGAAC0wEFAAHTAZcCAAEOGAAC0wECDgMAAg4UAAfTAQEAAdMBAQAB0wEBDgEABdMBDgAH0wEBAArTAQ4AEtMBDgAI0wEFAAPTATYABA4bAAEOAQADDhsAAQ4BAAEOARgBAAIO3wIABdMBGAADDgfTARgACdMBGAAC0wEEAALTAZYCAAIOGAAD0wEBDgMAAtMBFAAH0wEDAALTAQEAAtMBAQ4C0wEOAAfTAQEAAdMBAQAJ0wENAAnTAQIAB9MBDwAH0wEGAALTATAAARgEAAYOAQABDhgABQ4cAAUOgwEAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8DAAHgDxsAAeAPAwAB4A8YAAHTAQEAAtMBAwAB4A8VAAEOAgAE0wEDAAHgDxUAAw4F0wECAAHgDxgAAw4F0wEYAATTAQIAAtMBjwIAAg4DAAEOAQABDhgAAQ4C0wECDgUAAQ4B0wETAAbTAQMAAtMBAQAB0wEBAAEOA9MBDAAJ0wECAATTAQEABNMBDAAJ0wEEAAfTAQ8ABdMBBwAD0wEwAAEOAgAIDhkABg4BGBoABA4cAAMOHQACDgEYHQACDgEYHQAB4A8CDh0AAeAPAQABDh0AAeAPAQABDh0AAeAPHwAB4A8fAAHgDxgAAtMBAgAB0wECAAHgDxkAAdMBAgAB0wECAAHgDwEAAQ4EAALTARcAAeAPAQACDgIABtMBFAAB4A8GAAIOBNMBEwAB4A8GAAXTARQAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8cAAMOAeAPAQACDhgAA9MBAQ4B4A8GAAEOAtMBEQAD0wEBDgHTAQHgDwYABtMBDQAD0wEBDgLTAQHgDwUAB9MBDwAF0wEGAAbTARAABNMBCAAD0wEvAAEYAQ4BAAgOGQAGDhsAAQ4CAAEOHAADDh0AAw4dAAMOHQABGAIOHQADDh0AAw4dAAMOHQADDhkAAdMBAwADDhUABtMBAgADDhUAA9MBAQAB0wEEAAIOFgAC0wEGAAIOBAAC0wEBAAPTARQAAg4FAATTARUAAQ4GAATTARUAAQ4fAAEOHgACDh4AAg4eAAMOHQADDh0AAw4dAAMOHAAFDh0AAg4YAAHTAQIOCAAE0wEBAALTAQ4AAdMBAg4KAAXTAQ8AAQ4B0wEMAAPTAR4AAtMBLwABGAEOAQAFDgUAAQ4VAAQOHAAEDh0AARgCDh0AARgCDh0AAw4dAAMOHQADDhgAAeAPBAACDgEYGAAB4A8EAAIOARgYAAHgDwQAAw4YAAHgDwHTAQMAAw4VAAfTAQQOFAAI0wEBAAMOFQAF0wEDAAIOBwAD0wEUAAIOBwAD0wEUAAIOBwAE0wETAAIOHgACDh4AAg4eAAIOHgACDh4AAg4eAAIOHgACDh4ABQ4ZAAPTAQIOGAAF0wEJAAHTAQEAAtMBDgAE0wELAAPTAQ8AAtMBDQAC0wEeAALTATAAAQ4BAAIOAwACDgEAAQ4BGBYAAg4hAAIOPAABDlgAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8D0wECAAEOGAAG0wEEDhUAA9MBAQAD0wECAAIOFQAH0wECAAIOCAAB0wEBAAHTARMAAg4IAAPTARMAAg4BAAHgDwYAA9MBEwACDgEAAeAPHAACDgEAAeAPHAACDgEAAeAPHQABDgEAAeAPHQABDgEAAeAPGAAB4A8EAAEOAQAB4A8YAAHgDwQAAQ4BAAHgDxgAAeAPBAABDgEAAeAPGAAB4A8DAAYOFgAB4A8DAAHTAQQAAdMBFgAF0wEFAAHTAQMAA9MBDgAE0wEBAALTAQUAAdMBAgAD0wEOAATTAQEOA9MBCAAC0wETAALTAQkAAtMBLwACDgEAAg4FAAEOGQABDiIAAg4aAAEOHwACDrgBAALTAQEAAdMBGwAF0wECAAEOGAAF0wEDDhUABdMBAw4B0wEZAAfTAS0AAdMBHgAC0wGVAgACDgIAAg4eAALTARQABtMBAgAB0wEBAALTAQMAA9MBDgAJ0wECAAfTAQ0ACdMBBAAB0wECDgPTARAAAtMBAQAD0wEHAAPTAS4AAQ5IAAIOGAACDvgBAALTAQEAAtMBGQAE0wEBAALTAQMOFQAE0wECAAPTARcAA9MBAwAD0wHjAgABDgEAAQ4CAAIOFQAD0wECDgEAAQ4BAAHTARUABtMBAgAG0wEBAAPTAQ0AC9MBAw4F0wEMAA/TAQIOA9MBDQAJ0wEFAAXTAS4AAQ4JAAEYAQ4eAAEOFwABDhwAAeAPAwABDhsAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHQAB0wEBAAHgDwLTARkAA9MBAQAB4A8B0wEDDhYABNMBAQAB4A8D0wEXAAPTAQIAAeAPAtMBHQAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDwUAAdMBAgABDgMAAQ4SAAHgDwIAA9MBAQ4CAAIOA9MBAQ4RAAfTAQIAAtMBAQ4G0wENAAzTAQIOBtMBDAAU0wENAAvTAQMABdMBLQABGAsAARgBDjUAAQ6/AQAB4A8fAAHgDx8AAeAPGgAH0wEXAAXTAQQOFgAF0wECDgLTARcAAdMBBQAD0wHmAgAC0wEXAATTAQIABdMBAQ4RAAXTAQEOBdMBAQ4G0wENAAzTAQIOBtMBDAAU0wEOABLTAVAAAQ4fAAEYhwEAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8SAAjTAQUAAeAPEQAH0wEBDgHTAQUAAeAPEAAE0wEFDgYAAeAPEAAB0wEFAALTAQcAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8eAALTARcAC9MBFAAQ0wEOAAzTAQIOBdMBDgAS0wEQABDTATAAAQ6ZAgAB4A8fAAHgDx8AAeAPB9MBGAAB4A8I0wEXAALTAQEOA9MBAQ4C0wEXAAHTAQQABNMBQwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8aAArTAQEOFAAP0wERAArTAQEOBNMBEQAP0wERAA/TATAAAg7cAQAB4A8fAAHgDwQAAeAPGgAB4A8EAAHgDxoAAeAPBAAB4A8YAAjTARgACNMBFwAH0wEBDgHTARcACdMBnwMAC9MBFAAN0wESAAvTAQEOAtMBEgAB0wECAAHTAQEACNMBMQABGAEOvwIAAtMBGgAI0wEYAAjTARgABtMBAQ4B0wEYAAjTAaADAAnTARcACdMBFwAK0wEWAAHTAQEACNMB8wIAAtMBHgAC0wEaAAfTARkAB9MBGgAF0wHCAwAF0wEbAAXTARwAA9MBrRgA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("gIACAA==")
          }]),
          treeJungleLarge2: DU("treeJungleLarge2", {
            x: 28,
            y: 35,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("gIACAA==")
          }]),
          treeMapleLarge1: DU("treeMapleLarge1", {
            x: 24,
            y: 27,
            z: 24
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }]),
          treeMapleLarge2: DU("treeMapleLarge2", {
            x: 32,
            y: 34,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0AAdIBAgAB0gEYAAHSAQEAAdIBAQAE0gEXAAjSARMAAtIBAgAB0gECAAHSAQQAAtIBEgAB0gEBAAHSAQMAA9IBAwAB0gETAAHSAQoAAdIBDAAD0gECAAHSAQEAAdIBGAAD0gEBAATSARkAAtIBAeMPAdIBAQAD0gEWAAHSAQEAAtIBBQAB4w8YAAHjDwHSAQEAAdIBHwAB0gEBAAHSAaoFAAHSAQIAAdIBAQAB0gEOAAHSAQYAAdIBAwAB0gECAALSAQHjDw0AAdIBBAAC0gEEAAHSAQIAA9IBAQAC0gENAAHSAQQAAeMPAQAB0gEBAAfSARQABNIBAQAC0gEBAAPSAQEAAtIBFAAC0gECAAPSAQEAAdIBAQAB0gEMAAHSAQEAAdIBAeMPAdIBAwAB0gEBAAHSAQMAAdIBEQAB0gECAAHSAQHjDwEAAtIBFgAD0gEBAAHSAQMAAtIBFgAB0gECAALSAQEAAdIBGQAB0gEFAALSAQEAAdIBHAAD0gEdAAHSAR8AAdIB3QQAAdIBAQAB0gEGAAHSAQUAAQkDAAHSAQwAA9IBBAAB0gEBAALSAQMAAdIBAQAB0gEBAAHSAQ4AAtIBBAAB0gEBAAHSAQMAAuMPAQAB0gEB4w8B0gEB4w8MAAHSAQUAAdIBAQAB0gECAAHSAQEABdIBFAAB0gEBAAHSAQMABdIBAgAB4w8UAAHSAQIAAtIBAQAD0gEPAAHjDwcAAdIBBAAC0gEQAALSAQEAAtIBAQAB0gEXAAHjDwEABdIBAQAB0gEYAAHSAQHjDwHSAQEAAtIBAQAC0gEWAAXSAQIAAdIBGgAC0gEfAAHSAQIAAdIBAQAB0gEdAAHSAb0DAAHSAQIAAdIBHQAB0gF9AALSAQEAAdIBBgAC0gEBAAHSAQEAAQkBAAHSAQ0AAdIBAgABCQHSAQQAAtIBAQAB0gEBAAHSAQMAAtIBDgAC0gEGAALSAQIAAtIBAgAB0gENAAHSAQEAAdIBAQAB0gECAAEJAtIBAQAB0gECAAHSAQEAAtIBAQAB0gEMAAHSAQcAAdIBAwAG0gEVAAHSAQQAA9IBAQAB4w8B0gEcAAHjDwLSAQ4AAtIBAeMPAQAB0gEBCQIAAtIBFgAE0gEBAAHSAQEAA9IBFwAB0gEBAAPSAQEAAdIBAQAB0gEWAALSAQEABNIBGQAB0gEBAAXSARkAAdIBAQAC0gEBAAPSARsAAdIBAgAB4w+9AwAC0gEdAAPSAQEAAdIBHAAB0gFgAALSAQMAAQkB0gEBAAHSAQIAAgkDAAHSAQsAAdIBAQkB0gEBCQYABtIBAQABCQEAA9IBCQAB0gEBAAXSAQQABNIBAeMPBAAB4w8B0gEMAAHjDwHSAQEAAtIBAgkD0gEDAAHSAQYAAdIBCwAB0gEFAAHSAQEJBAAC0gEBAAHSAQQAAdIBEQAD0gEDAAPSAREAAtIBAQkDAAHSAQEAAdIBBQAC0gENAAHSAQEAAtIBAgABCQHSAQEAAdIBFgAB0gEB4w8G0gEBAAHSAQEAAdIBFQAC0gECAAPSAQEAAdIBFwAC0gEBAATSARkAAtIBAQAG0gEYAAHSAQEABNIBGwAB4w8BAAHSAQEAAdIBvAMAAdIBAQAD0gEbAAPSAR4AAtIBAeMPSQAB0gERAALSAQIJBAABCQMAAgkB4w8DAAHSAQwAAtIBAQkB0gEBAAHSAQEJBAAB0gEDAALSAQIAAeMPAdIBDgAD0gEBCQMAAdIBAwAC0gECAAHSAQEAAtIBCgAB0gEBAATSAQIAA9IBAgAC0gEB4w8BAAHSAQEABNIBCwAB0gELAAHSAQIAAdIBAgAB4w8C0gERAAHjDwLSAQMAAdIBAgAB0gEBAALSAQ0AAdIBAQkBAAHjDwIAAdIBAeMPAwAB4w8B0gEQAALSAQEABdIBAeMPAQAB0gEVAALSAQMABdIBGgAC0gEB4w8B0gECAAHSARUAAdIBAwAB0gEBAALSARkAAeMPAdIBAeMPAdIBAQAB0gEcAAXSARsABNIBHgAB4w+eAwAB0gEBCQHSAR0AAdIBAQAC0gEbAALSAQEAAdIBHQAB0gEFAAEJHwADCQQAAdIBEQAB0gEBAAEJBwABCQEAAdIBAQAB0gEQAAPSAQEAAdIBAQkHAAHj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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("gIACAA==")
          }]),
          treePalmLarge1: DU("treePalmLarge1", {
            x: 11,
            y: 14,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
          }]),
          treePalmLarge2: DU("treePalmLarge2", {
            x: 13,
            y: 16,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcAAeYP+aQBAA==")
          }]),
          treePineLarge1: DU("treePineLarge1", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4AAtABHgAB0AEfAAHQAb0GAAHQAQEAAagNAdABGgAD0AEB5A8E0AEaAAHQAQEKA9ABHAAD0AG7BwAG0AEcAAHQAQEAAdABj4cBAA==")
          }]),
          treePineLarge2: DU("treePineLarge2", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoAAdABAwoB0AEcAAHQAQEKAdABHQAB0AEB5A8B0AEdAALQAZwGAAfQARwAAdABHAAC0AEB5A8F0AEZAALQAQEKAdABAeQPAtABGgAB0AEB5A8BCgHQAR0AAtAB2wYAB9ABOgAC0AEB5A8C0AEdAAHQAQHkDwLQAR0AAdAB/QYAA9ABAeQP8ncA")
          }]),
          treeSpectralLarge1: DU("treeSpectralLarge1", {
            x: 37,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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AuAMAv8MAwAD/wwTAAH/DAEAA+AMBQAC4AwB/wwTAAH/DAEAA+AMBAAF/wwHAAL/DAkAAv8MAuAMAf8MAQAB/wwCAAH/DAHgDAEAAeAMCAAD/wwDAAHgDAQAAf8MAgAB4AwFAAT/DAgABP8MAQAD4AwDAAH/DAEAAf8MAQAB/wwEAAHdDALgDAH/DAcABv8MA+AMAwAB/wwBAAHgDAH/DAEAAeAMBwAB/wwFAALgDAP/DAMAAuAMCAAB/wwLAAH/DAEAAf8MAuAMBQAB/wwXAAHgDAL/DBsAAf8MAgAB/wwB4AwB/wwGAATgDAQAAf8MDgAB4AwBAAH/DAYABOAMBAAB/wwSAAPgDAMABv8MAQAB/wwNAAH/DAHgDAIAA+AMAf8MAgAH/wwBAAH/DMcDAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAC/wwB4AwB/wwUAALgDAH/DAUAAf8MAuAMAv8MEgAE4AwFAAb/DBEAA+AMAQAB/wwFAAHgDAb/DAMAAv8MCAAB/wwD4AwD/wwDAAHgDAMAAf8MAwAC4AwCAAP/DAMAAuAMAgAD4AwBAAHgDAH/DAHgDAQAAf8MBgAC/wwC4AwD/wwB4AwCAATgDAEAAf8MAwAB/wwLAAP/DAEAAuAMBQAD4AwCAAH/DAMAAf8MDgAB4AwD/wwFAAHgDBcAAf8MAeAMAf8MBgAB4AwUAAH/DAHgDAH/DAcAA+AMDAAB/wwIAAHgDAQAAeAMAf8MAQAB3QwD4AwCAAH/DAgAAf8MAwAB/wwIAAPgDAIAAd0MA/8MAQAB/wwIAAH/DAMAAf8MAwAB/wwB4AwB/wwCAALgDAL/DAEABv8MiQUAAuAMFAAC4AwGAAL/DAPgDAEAAf8MDwAD4AwIAAT/DALgDA4AB+AMBAAB/wwBAAL/DAEAAv8MAuAMAf8MAQAC4AwBAAHgDAMABuAMAv8MAQAB/wwBAAH/DAQAAf8MAeAMAwAC4AwBAAbgDAEABuAMAQAB/wwOAAL/DAEAA+AMAQAH4AwDAAH/DBEAAf8MAuAMAf8MBQAB4AwFAAP/DAEAAf8MDQAB/wwGAAPgDAQAA/8MAQAB/wwMAAL/DAUABOAMBAAD/wwBAAH/DAwAAf8MAwAB/wwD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/wwCAAL/DAHgDAH/DAkAAv8MAgAB/wwDAAL/DAEAAf8MAuAMAQAB/wwBAAHgDAEAAeAMAf8MAeAMAf8MCQAD/wwFAAHgDAEAAv8MAQAC4AwB/wwB4AwB/wwCAAHgDAL/DAwAAv8MBAAB/wwB4AwD/wwBAAL/DAEAAf8MAQAD/wwJAAL/DAHdDAYAAf8MAQAB3QwBAALgDAL/DAEAA/8MVgAH4AwaAAXgDPgDAAHgDB8AAuAMIAAB4AwyAAH/DAEAAf8MHwAB4AwdAAH/DAEAAv8MAQAB/wwbAAP/DAHgDAoAAuAMEAAB4AwBAAH/DAgAAv8MBOAMBQAB/wwUAAH/DAEAAf8MBuAMAf8MAgAB/wwSAAn/DAHgDAEAA+AMEgAB/wwBAAL/DAHgDAEAAf8MAeAMAQAC/wwB3QwUAAH/DAMAAd0MAf8MAd0MAf8MAQAB3QwB/wxYAAXgDJAEAAH/DB8AAf8MEgAB/wwMAAH/DBIAAf8MDAAB/wwKAAH/DAcAAf8MCwAB/wwB4AwKAAH/DAcAAf8MCwAB4AwB/wwBAAH/DAgAAf8MBwAB/wwLAAL/DAoAAf8MBwAB/wwOAAH/DAgAAf8MAeAMBgAB/wwNAAH/DAcAAf8MAQAG4AwB/wwB4AwB/wwYAAH/DAfgDBcAAeAMAv8MA+AMAv8MAQAC/wwVAAHgDAH/DAEAA/8MAQAD/wwYAAL/DAHdDAH/DAHgDJkGAAH/DBMAAf8MAQAB4AwJAAH/DBMAAeAMCwAB/wwfAAL/DAMAA+AMAf8MFAAC4AwBAAP/DAbgDAH/DBMAAv8MAQAC4AwD/wwD4AwC/wwUAAv/DBkAA/8MAd0MAf8MAeAMAf8M2gUAAf8MHwAB/wwCAAH/DBMAAf8MCAAB/wwCAAH/DAIAAf8MEAAB/wwIAAH/DAIAAf8MAgAB/wwQAAH/DAcAAf8MAeAMAgAB/wwCAAH/DBAAAf8MAQAD/wwHAAH/DAEAAv8MDwAB/wwC4AwD/wwB4AwBAAH/DAEAAf8MAQAD4AwBAAH/DA8ABv8MAuAMAgAB/wwB4AwB/wwC4AwC/wwRAAH/DAEAAv8MAeAMAf8MAeAMBP8MAeAMAQAB4AwB/wwRAAHdDAL/DAHdDAIAAd0MAf8MAt0MAQAD/wyvBgAB/wwfAAH/DAMAA/8MAwAB/wwVAAH/DAIABf8MAgAB/wwEAAH/DBAAAf8MAQAB4AwF/wwB4AwBAAH/DAIAAf8MAgAB/wwQAAf/DALgDAH/DAHgDAX/DBEAAf8MAQAD/wwC4AwD/wwCAAHdDAH/DAHdDBIABf8MAgAB3QzZBQAB/wwfAAH/DB8AAf8MCwAB/wwTAAH/DAsAAf8MEgAB4AwD/wwJAAH/DBEABv8MCAAB4AwQAAH/DAHgDAX/DALgDAQAAv8MAeAMEAAH/wwF4AwBAAHgDAH/DBEAAd0MBv8MA+AMAf8MBAAB/wwRAAHdDAH/DALdDAL/DAHdDAL/DEgA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHgDAIAAf8MHAAD4AwB/wwcAAHgDAP/DJwFAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MXwAB/wwfAAHgDAH/DB4AAf8MHwAC/wwBAAHgDBwABP8MnAYAAf8MfwAB/wwfAAH/DB8AAf8MAeAMAf8MHQAB/wygDwAB/wwfAAH/DB8AAf8MHwAB/wzeDgAB/ww/AAH/DL8IAAH/DB8AAf8M3wYAAf8MHwAB/wwfAAHgDP8wAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAC/wwB4AwBAAHgDAQAAd0MAuAMEwAB4AwD/wwB4AwB/wwFAAL/DBUAAf8MAQAB3QwB/wwGAAH/DBQAAf8MAd0M/QYAAf8MAeAMA/8MAwAD/wwC4AwB/wwB4AwQAAH/DAEABP8MBAAC/wwB4AwC/wwRAAb/DAQABP8MFAAC/wwJAAHdDBQAAv8M/QYAAeAMBf8MBAAC4AwTAAf/DAMAAuAMA/8MEQAH/wwDAAHdDAIAAf8MEwAE/wwB3QwcAAHdDPwGAAH/DALgDAX/DAEAAeAMBP8MAQAC4AwPAAL/DAHgDAX/DAIAAv8MAt0MAf8MEQAB/wwB4AwG/wwKAAH/DA8AAf8MAd0MA/8MCwAB/wwPAAH/DA8AAf8M5gYAAv8MBgAC4AwF/wwB4AwBAAX/DAsAAf8MBQAB/wwBAAHgDAX/DAMAAv8MAd0MDAAB3QwFAAHgDAEABv8MEAAB/wwIAAH/DAHdDAEAAf8MAd0MAf8MGgAB/wz2BgAB/wwHAAH/DALgDAEAA/8MAQAH/wwDAAH/DAQAAv8MAuAMBAAC/wwB4AwB/wwBAAP/DAEAAv8MAd0MA/8MBAAB/wwEAAH/DAHgDAHdDAL/DAIAA/8MAuAMAQAD/wwLAAH/DAQAAv8MBwAB4AwB/wwB3QwBAAH/DAwAAv8MHwAB/wzmBgAB4AwBAAL/DAMAAf8MAuAMAf8MAeAMAgAI/wwJAAL/DALgDAQABP8MAwAH/wwKAAP/DAQAAv8MAeAMAf8MBQAB3QwC/wwEAAL/DALgDAYAAf8MBQAC4AwD/wwMAAPgDA0AAd0MEAAC3QzpBgAC4AwB/wwBAAH/DAEAAeAMAf8MAwAH/wwBAAH/DAsAAeAMAf8MAQAB/wwBAAL/DAHgDAH/DAMABf8MAwAB/wwB4AwB/wwIAAP/DAMAAf8MAd0MAv8MBAAD/wwB3QwB/wwCAALgDAEAAf8MBwAC/wwDAAH/DAIAAt0MCAAB/wwDAAH/DAEAAf8MHwAB/wziBgAB/wwDAAH/DAEAAf8MAQAD/wwDAAH/DAHdDAH/DAEABv8MAQAB4AwGAAL/DAIAAv8MAQAE/wwB4AwB/wwB4AwB/wwDAAb/DAIAAuAMBAAC/wwCAAf/DAHdDAP/DAQACP8MBgAB/wwBAAL/DAkAAf8MCAAB3QwC/wwIAAP/DBMAAv8MCQAB/wwB3QwUAAH/DAHdDMwGAAX/DAEAAv8MAeAMAwAE/wwE4AwBAAH/DAMAAf8MAeAMAf8MBOAMBf8MAuAMAf8MBAAE/wwCAALgDAQAAf8MAQAB/wwC4AwI/wwBAAHdDAH/DAUAAd0MAv8MAQAC4AwB/wwB4AwEAAb/DAIAA/8MCgAD/wwB4AwC/wwGAAX/DBEAAf8MAd0MAeAMAQAC/wwEAAHdDAEAA/8MEwAB3QwIAAL/DBYAAf8MpgYAAf8MAQAE4AwF/wwBAAH/DAEAAf8MBgAF4AwBAAL/DAIAAeAMAf8MBOAMBv8MAQAC4AwGAAH/DAEABeAMBQAE4AwH/wwJAAH/DAEAAf8MAQAE4AwCAAHgDAH/DAPgDAL/DAHdDAH/DAHdDAL/DAoAAf8MAgAC/wwBAAHgDAH/DAMAAv8MAQAB/wwBAAH/DBAAAv8MAQAC/wwB4AwBAAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAF/wwEAAHdDAH/DBUAAv8MAd0MqAYAA+AMBf8MCQAB/wwE4AwBAAH/DAEAAf8MAwAB/wwBAATgDAX/DAkAAeAMBP8MA+AMAf8MAgAC/wwC4AwBAAf/DAkAAd0MBP8MA+AMAgAB/wwCAAH/DAHgDAL/DAHgDAHdDAL/DAHdDAsAAf8MAeAMA/8MA+AMAQAB3QwBAAT/DAHgDAH/DBAAAd0MAQAB/wwBAAP/DAIAAv8MAwAC/wwRAAH/DAHdDAIAAf8MAeAMBAAB/wwC3QwVAAL/DKgGAAH/DAPgDAf/DAcACP8MBgAH/wwBAAP/DAYABv8MAQAC4AwEAAL/DAMABP8MCwAC/wwB3QwB/wwE4AwDAAb/DBIAAf8MBOAMBAAB4AwB/wwBAAHgDAL/DBEAAeAMAf8MAuAMAf8MBAAB/wwB3QwC/wwB3QwSAAL/DAHgDAH/DAcAAd0MFQAC/wwB3QwB/wypBgAB/wwB3QwB/wwBAAX/DAcABP8MAQAB4AwB/wwGAAL/DAUABf8MBgAB/wwB3QwB/wwB4AwCAAHgDAgAAv8MBQAB/wwB3QwB/wwKAAL/DAPgDAYAA/8MEgAC/wwD4AwGAAHgDAH/DBMAAf8MAeAMA/8MBgAC/wwTAAHdDAP/DB4AAv8MqgYAAd0MAgAG/wwIAAHgDAEAAeAMAf8MAeAMAf8MDQAD/wwB3QwB/wwIAAP/DAEAAuAMDgAC/wwLAAL/DAPgDBwAAf8MA+AMHAAD/wweAAHdDAH/DAHdDMwGAAb/DAcAAv8MAgAB/wwQAAL/DAoAAd0MAv8MAQAB/wwB4AwOAAHdDA0AAv8MAuAMHQAC/wwB4AwcAAH/DAHdDAH/DAHgDB4AAv8MzgYAAv8MAd0MCQAB/wwBAAH/DCIAAeAMHgAC4AwdAAL/DAHgDBwAAf8MAQAC/wweAAHdDP8GAAL/DB8AAeAMHQAC/wwB4AwfAAHgDP4GAAH/DB8AAf8MHwAB4AwgAAH/DB4AAv8M3wcAAf8MgD8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, hU.d)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8MAd0MAf8MAd0MHAAB/wwfAAH/DD8AAf8M3wYAAf8MAeAMAv8MHAAB4AwC/wxdAAH/DP8GAAH/DAIAAf8MHAAD/wwdAAHgDAH/DAHdDB0AAeAMHwAB/wwfAAHdDOAGAAH/DB4AAv8MHgAB4AwB/wwfAAH/DB4AAf8MHwAB/wzgBgAB/wweAAL/DB4AAeAMAv8MHQAC/wwfAAH/DB4AAd0MgAcAAf8MPgAC/wweAAH/DL8HAAH/DB8AAf8MAQAB/wweAAH/DP4GAAH/DB8AAf8MHwAB/wwgAAH/DB4AAf8M/z4A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/DBwABP8MAgAB4AwdAAH/DAEAAf8MAeAMHgAB3QwB/wzYBAAB/wwcAAH/DAIAAf8MHAAB/wwCAAH/DBwAAf8MAgAB/wwcAAH/DAIAAf8MHAAC/wwB4AwB/wwcAAH/DALgDAL/DBsABv8MGgAB/wwB4AwG/wwXAAHgDAH/DAHdDAEAAf8MAwAC4AwXAAH/DAYAAv8MAeAMHAAD/wwB3QwB4AwfAAH/DB8AAf8MlwYAAuAMHAAC/wwD4AwBAAH/DBoABP8MAuAMGgAB3QwC/wwBAAL/DALgDAH/DBgAAf8MAeAMAwAC4AwB/wwdAAHdDAH/DAHdDAHgDB8AAf8MvgUAAf8MFgAB/wwIAAH/DBYAAf8MCAAB/wwWAAH/DAgAAf8MFgAB/wwBAAHgDAL/DAQAAf8MFgAB/wwB4AwB/wwBAAL/DAMAAf8MFwAB/wwC4AwB/wwB4AwC/wwBAAH/DBgAAf8MAeAMAf8MAQAB4AwD/wwZAAHdDAIAAd0MAf8MAd0MqtkBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }]),
          treeSpectralLarge2: DU("treeSpectralLarge2", {
            x: 34,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/DBwAAf8MwAUAAf8MHwAB/wwfAAH/DB4AAv8MHgAD/wwdAAP/DB0AA/8MHQAC/wweAAP/DB0AAv8MHgAD/wz/BQAB/wwfAAL/DBwABP8MHAAC/wwB3QwdAAL/DB4AAv8MHgAB/wwfAAHgDAH/DB4AAv8MoAYAAuAMHAAD/wwdAAL/DB4AAf8MAd0MHgAB/wwfAAH/DB8AAf8MHwAB/wyBBgAB/wwfAAL/DBwAA+AMHgAB4AweAAH/DL8HAAH/DAEAAf8MHQAC/wy+WQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, hU.d)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }])
        };

        function AU(UU, pU, aU) {
          const EU = new sU.d;
          for (const XU of aU) {
            const UU = EU.get(XU.chunkX, XU.chunkY, XU.chunkZ);
            if (!(0, cU.I)(UU)) throw new Error(`Duplicate chunk at ${XU.chunkX}, ${XU.chunkY}, ${XU.chunkZ}`);
            EU.set(XU.chunkX, XU.chunkY, XU.chunkZ, XU.rle)
          }
          return new HU.d(UU, {
            x: 0,
            y: 0,
            z: 0
          }, pU, EU)
        }
        const nU = {
          rockJungleLarge1: AU("rockJungleLarge1", {
            x: 30,
            y: 19,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }]),
          rockJungleLarge2: AU("rockJungleLarge2", {
            x: 29,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("zwEAAWcDAAFnGwAFZxwAA2f3BQABow8HAgGjDxgAB6MPdAABZwMAAWcbAAVnBgABZxUAA2cFAAVnFwABZwMABWcXAAhnGQADZ7kFAAGjDwMCBhwCAgGjDxQAAaMPCQIBow8WAAKjDwYCAaMPGQAGow8aAAGWAQEAAZYBAgABDhYAAWcIAAEOFAAFZwUAAWcBDgFnEwAFZwQABWcTAANnAwABZwEABWcXAAhnGAAFZxwAA2eXBQABow8CAgscAgIBow8QAAGjDwMCCBwCAgGjDxIAAaMPBAIEHAMCAaMPEwABDgKjDwgCAaMPFAABDgIAAqMPBAICow8BlgETAAFnAQ4BZwMABKMPFQAFZwIAAQ4DAAFnFAAFZwIAAQ4BAAZnAwABZw4AA2cCAAFnAQ4LZxIACGcCAANnEwAFZxwAA2eWBQABow8BAg4cAwIOAAGjDwICCxwCAgKjDw8AAwIKHAECAaMPEQACow8DAgYcAgIBow8NAAFnAwABZwIAAaMPCgIOAAVnAQABZwEAAqMPBgICow8PAAhnAQADow8BZwKjDwEAAWcSAAVnBAAFZwIAAWcQAANnAwABZwIAA2cBAAVnEgAFZwQABWcSAAVnBQADZxQAA2eVBQACAhEcAgIMAAICEBwBAgGjDwwAAaMPAQIOHAICAaMPDgABow8DAgkcBAINAAFnAgAEAgccAwICow8LAAVnA6MPAWcIAgKjDwEAAQ4LAAlnBwIBow8DAAEODAADZwEAA2cBAAejDwMAAWcBDgFnEwABZwMAAWcEAAVnEgAFZwQABWcMAAFnAwABZwIAA2cGAANnDQAFZxwAA2cGAAFnAwABZxsABWccAANnsQQAAgISHAECAaMPCgABow8BAhEcAgILAAEOAaMPAQIPHAICAaMPCwABDgEAAgINHAICAaMPCwABZwEOAWcBow8CAgscAgIBow8LAAVnAaMPAwIHHAMCAaMPDAAFZwEAAaMPCwIBow8OAANnAwACow8HAgKjDwIAAWcUAAejDwIABWcbAAVnDgABZw0AA2cNAAVnGwAFZwcAAWcUAANnBgAFZxsABWccAANnkAQAAgIUHAECCgACAhIcAQIBow8KAAGjDwECERwCAgwAAaMPAQIPHAICAaMPCwABZwEAAQINHAMCAaMPCgAFZwMCCRwDAgGjDwsABWcEAgccAgICow8NAANnAQADow8JAgGjDwFnAQABZwEAAWcBAAFnDAABDgIAAaMPBwIBow8BAAdnDAABDgMAB6MPAwAFZwwAAWcBDgFnCAABDhMABWcHAAEOEwAFZwYAAWcBDgFnEwADZwYABWcbAAVnHAADZ5AEAAECFRwBAgGjDwgAAaMPAQITHAICCgACAhIcAQIBow8KAAGjDwICDxwCAgGjDwkAAWcCAAGjDwFnDhwDAgoABWcCAgocAwICow8LAANnAQADAgkcAgIBow8RAAKjDwoCAqMPAwABZxAAAaMPCQIDAAVnDwAJow8DAAVnDAABZwQAApYBCQADZwsABWcIAAFnAwABZw4ABWcHAAZnDwADZwYAB2cZAAVnHAADZ48EAAGjDwECFRwCAggAAaMPAQIUHAECAaMPCQABAhMcAQIBow8KAAGjDwECEBwDAgwAAgIPHAICAaMPDAABow8CAgwcAgICow8BDggAAWcDAAFnAaMPAgIKHAMCAgABDggABWcBAAGjDwwCAqMPAQABZwEOAWcIAANnAwABow8KAgGjDwIABWcOAAqjDwMABWcKAAFnAwABZwQAAWcIAANnCwAFZwQAAWcFAAFnEQADZwUAAmcCAAVnGAAIZxkABmesBAACAhYcAQIHAAGjDwECDRwB+gkBvQcGHAECAaMPCAABow8BAgYcASgBLQQcAr0HBRwCAgoAAgIGHAEoBBwCvQcEHAICAaMPCgABow8BAhAcAgIBow8MAAGjDwECDhwCAgGjDwsAAWcCAAICDBwCAgGjDwoABWcBow8OAgGjDwIAAWcIAAVnAQABow8MAgGjDwEABWcHAANnAwAMow8BDgEABWcNAAGWAQQAAe0DAcMNAgABZwHTDQEAAQ4CAANnFAAB0w0DAAHTDQFnAQ4BZxcAAWcB0w0DAAHDDQRnFgABZwHDDQHTDQEAAtMNBGcWAAHtAwXTDQNnGAABZwIAAWcB7QOPBAABAhccAQIHAAGjDwECCBwCvQcDHAH6CQG9BwYcAQIBow8IAAICBxwCvQcCHAHUCwK9BwUcAgIJAAGjDwECDBwCvQcEHAICAaMPCQABDgGjDwECERwBAgGjDwoAAQ4BAAICDxwBAgGjDwoAAWcBDgFnAaMPAgINHAICCgAFZwGjDw8CAWcDAAFnBgAFZwEAAaMPDQIBow8FZwcAA2cCAAGWAQijDwECBKMPAgADZxQAAWcfAAHgDwUAAWcZAAHgDwQABGcXAAHTDQMAAdMNBGcXAAHTDQMAAdMNA2cYAAFnA9MNAWcB7QMbAALtA/EDAAECFxwBAgcAAaMPAQIIHAO9BwIcAvoJBhwBAgGjDwgAAQIHHAHMAQO9BwHUCwHgDwK9BwYcAQIJAAGjDwECCRwBvQcBHAHgDwK9BwUcAQIBow8KAAICChwB4A8GHAICCwABow8CAgkcAeAPBRwCAgGjDwoAAWcBAAGjDwICCBwB4A8EHAICAaMPCQAFZwGjDwkCAeAPBQIBow8KAAVnAQABow8IAgHgDwQCAaMPDAADZwMAB6MPAQIB4A8BAgOjDw8AAWcDAAFnAQABlgEBAAGWAQMAAeAPEwAFZwcAAeAPBQABZw4AA2cGAAHgDwEAAeAPAgAEZxcAAeAPAQAB4A8CAANnGAAB0w0BAAHgDwEAAdMNGwABZwPTDR0AAWcC7QPwAwABAhccAQIHAAGjDwECCBwEvQcD+gkGHAECAaMPCAABAggcB70HBhwBAgkAAaMPAQIJHAW9BwUcAQIBow8GAAFnAwABZwECERwCAgcABWcCAg8cAgIBow8IAANnAQABZwICDRwCAgFnAwABZwUABWcBow8PAgGjDwVnBgADZwIAAaMPDQIBow8CAANnDQAIow8BAgSjDxEAAWcHAAFnAwABZxEABWcFAAHgDxUABWcFAAHgDxYAA2cGAAHTDQMAAcMNGwABww0DAAHTDRwAA9MNAe0DHgABZ/ADAAECFxwBAgcAAaMPAQIKHAK9BwP6CQYcAQIBow8IAAECChwFvQcGHAECCQABow8BAgkcBb0HBRwBAgGjDwgAAWcBAAICERwCAgcABWcCAg8cAgIBow8HAAVnAaMPAgINHAICAaMPAQABZwcAA2cCAAGjDw8CAaMPBWcKAAEOAaMPDQIBow8BAAVnCgABDgEADaMPAwADZwoAAWcBDgFnAZYBBAABZwHDDQMAAdMNEQAFZwUAAdMNAgAB4A8B0w0BZwMAAWcMAAVnAQABZwMAAdMNAgAB4A8B0w0FZw0ABmcDAAHDDQHTDQHgDwLTDQEAA2cQAANnBAAF0w0bAAFnAe0DAQABZwHtA48EAAECFxwBAgcAAaMPAQIVHAECAaMPBwABDgICExwCAggAAQ4Bow8BAgkcAS0JHAECAaMPBwABZwEOAWcBow8BAhEcAQIBow8BDgYABWcCAg8cAgIBAAEOBgAFZwGjDwICDRwCAgGjDwFnAQ4BZwYAA2cCAAGjDw8CAaMPBWcLAAGjDw0CAaMPAQAFZwwADaMPAwADZwsAAWcHAAHtAwIAAe0DAZYBEQAFZwUAAWcGAAFnDgAFZwcAAe0DAgAFZw0ABmcFAALtAwEABWcOAAVnAwABZwIAAu0DAQADZxAAA2eYBAABAhYcAgIHAAGjDwECFRwBAgGjDwgAAgITHAECAaMPCQABow8CAhEcAgIJAAFnAQABow8BAhEcAQIBow8HAAVnAaMPAQIPHAECAaMPCAAFZwEAAgINHAICAgABZwcAA2cCAAGjDw8CAaMPBWcLAAGjDw0CAaMPAQAFZwwADaMPAQ4CAANnCQABZwMAAWcDAAGWAQgAAQ4OAAVnCwABZwEOAWcOAANnAQ4BZwkABWcOAAVnCAAFZw4ABWcJAANnEAADZ5gEAAICFRwCAgcAAaMPAQIUHAICCQABow8BAhMcAQIBow8KAAICERwBAgGjDwcAAWcDAAFnAgIPHAICCAAFZwGjDwICDRwCAgGjDwkAA2cCAAFnAgILHAICAaMPAWcDAAFnBgAFZwGjDw0CAaMPAQAFZwcAA2cCAAGjDwsCAaMPAwADZw4AC6MPGgABlgEDAAGWASIAAWcSAAFnBgABZwMABWcOAAVnBAAJZw4ABWcFAANnAQADZxAAA2eYBAABow8BAhUcAQIJAAICExwBAgGjDwkAAaMPAgIRHAICCwABow8CAg8cAgIBow8MAAGjDwECDxwBAgGjDw4AAaMPAgILHAICAaMPDQABZwIAAwIJHAMCDAAFZwKjDwsCAqMPDAAFZwIAAaMPCQIBow8PAANnBAAJow9AAAFnAwABZw4AAWcDAAFnBgABZwEABWcOAAVnBAAIZxAAA2cFAAVnHAADZ5AEAAECFBwCAgkAAaMPAgIRHAICCwACAhEcAQIBow8LAAKjDwECDxwBAgGjDwwAAQ4BAAECDhwCAg0AAQ4BAAGjDwMCCRwBAgFnAQIBow8BAAFnCgABZwEOAWcBAAQCBxwCAgVnCQAFZwOjDwkCAqMPA2cKAAVnAQABZwEAAaMPBwIBow8QAAZnAgAHow8TAANnCQABDh8AAQ4eAAFnAQ4BZxwABWcbAAVnHAADZ5AEAAGjDwECEhwCAgsAAgIRHAECAaMPCwABow8BAhAcAQIBow8NAAGjDwECDhwCAg8AAgIMHAICAaMPDwABow8EAgccAwIBow8BZw0AAWcCAAGjDwwCBWcJAAVnAQADow8HAgKjDwVnCQAFZwQAB6MPAwADZwsABmcBAAFnAwABZxUABWcBAAVnFgADZwMAA2cjAAFnHQAFZxsABWccAANnkQQAAgIQHAMCCwACow8PHAICAaMPDgAPHAECAaMPDwACAgscAgIBow8BDg8AAwIJHAMCAQABDg4AAWcCow8BAgFnCQICow8BZwEOAWcKAAFnAgAFZwgCAaMPAQAFZwkAB2cGow8BZwKjDwEABmcKAANnAQ4BZwcABWcBAANnDAAFZwMAAWcDAANnEQAFZwEABWcWAANnAgAFZxwAA2cBAAFnAwABZxsABWccAANnsgQAAaMPAQINHAICAaMPAQIOAAECDBwCAgGjDxAAAaMPAQILHAECAaMPEgADAgccAgIBow8TAAGjDwsCFAACZwGjDwICAWcEAgKjDwMAAWcOAAhnBKMPAwAFZwwAB2cBDgQAAWcCAAVnDQADZwMAAQ4CAAVnAQADZwwABWcCAAFnAQ4BZwEABWcQAAVnAQAFZwEAA2cSAANnAgAFZxwAA2f4BAABow8CAgocAgIBow8RAAMCCBwCAgGjDxIAAqMPBAIDHAMCAaMPEwABDgEAAaMPCAIBow8UAAEOAgADow8CAgFnAqMPAQABZxIAAWcBDgFnAQABZwIAAqMPBmcDAAFnDAAIZwMAA2cBAAVnDAAIZwMAAWcBDgFnAgADZwwAAWcBAAZnAwAFZxAABWcDAAFnAgAFZxEAA2cCAAVnAQADZxcABWccAANn+gQAAaMPBAIEHAICAaMPFQABow8IAgGjDxcAA6MPBAIBow8YAAEOAgAEow8ZAAEOBgABZxUAAWcBAAFnAQ4BZwMABWcRAAhnAgAFZxEACGcDAANnEwAGZwMABWcWAAFnAwAGZxYABWcBAANnGAADZ50FAAGjDwYCGgAGow8fAAEOHwABDh4AAWcBDgFnEgABZwMAAmcEAAVnEQAIZwIABWcSAAdnAgAFZxUAA2cDAAVnHAADZ94GAAFnFgABZwMAAWcCAAVnFAAFZwIABWcVAANnBAADZ5wHAAFnAwABZxsABWccAANnrSYA")
          }]),
          rockJungleLarge3: AU("rockJungleLarge3", {
            x: 29,
            y: 22,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }]),
          rockJungleLarge4: AU("rockJungleLarge4", {
            x: 29,
            y: 24,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }]),
          rockJungleLarge5: AU("rockJungleLarge5", {
            x: 32,
            y: 25,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }]),
          rockJungleLarge6: AU("rockJungleLarge6", {
            x: 30,
            y: 28,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }]),
          rockSnowLarge1: AU("rockSnowLarge1", {
            x: 36,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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AR0LHBQAAR0KHAEdFAAB3QwBHQkcAdUMFQACHQHVDAccAd0MFQAB3QwDHQYcFwAC3QwBHQYcGQAB3QwFHAEdGgABHQQcAdUMGgACHQIcAdUMAd0MGgAB3QwBHQEcAdUMAR0SABMcBh0GHAEAExwE3QwCHQYcAQATHAQAAt0MBhwBAAEdERwBHQYABhwBAAEdERwBHQYABhwBAAHdDBEcAd0MBgAGHAIAERwHAAYcAgARHAcABhwCABEcBwABHQUcAgABHQ8cAdUMBwABHQUcAgABHQ8cAR0HAAHdDAUcAgAB3QwPHAHdDAgABRwDAA8cCQAFHAMADxwJAAUcAwAPHAkAAR0EHAMAAdUMDRwBHQkAAdUMBBwDAAEdDRwBHQkAAd0MBBwDAAHdDA0cAd0MCgADHAHVDAQADRwLAAIcAh0EAA0cCwACHAEdAd0MBAABHQwcCwABHAEdAd0MBQABHQwcCwACHQYAAd0MDBwLAAEdAd0MBwAMHAsAAd0MCAABHQocAR0UAAEdChwBHRQAAd0MAR0JHAHdDBUAAdUMCRwWAAHdDAEdBxwBHRcAAh0GHAEdFwAB3QwBHQYcAd0MGAAB3QwB1QwEHAEdEgATHAMdAdUMAh0GHAEAExwF3QwB1QwGHAEAExwFAAHdDAYcAQATHAYABhwBAAEdERwBHQYABhwBAAHVDBEcAR0GAAYcAQAB3QwRHAHdDAYABhwCABEcBwABHQUcAgARHAcAAR0FHAIAERwHAAHdDAUcAgARHAgABRwCAAEdDxwB1QwIAAUcAgAB1QwPHAEdCAAFHAIAAd0MDxwB3QwIAAUcAwAPHAkAAdUMAxwBHQMADxwJAAEdAxwBHQMAAR0NHAHVDAkAAd0MAxwB3QwDAAEdDRwB1QwKAAMcBAAB3QwNHAHdDAoAAdUMARwB1QwFAA0cCwABHQHVDAEdBQANHAsAAd0MAR0B3QwFAAEdDBwMAAHdDAYAAR0MHBMAAd0MDBwUAAscAR0UAAEdChwBHRQAAR0KHAHdDBQAAd0MAR0JHBYAAR0IHAHVDBYAAd0MAdUMBxwBHRcAAdUMBhwBHQHdDBcAAd0MBhwBHRIAExwB3QwBHQLVDAIdBhwBABMcAQAE3QwBHQYcAQATHAUAAd0MAR0FHAEAExwGAAEdBRwBABMcBgAB3QwFHAEAAR0RHAEdBwAFHAEAAR0RHAEdBwAFHAEAAd0MERwB3QwHAAUcAgARHAgABRwCABEcCAAFHAIAAR0QHAgAAR0DHAEdAgABHQ8cAR0IAAEdAxwBHQIAAd0MDxwBHQgAAd0MAxwB3QwDAA8cAd0MCQADHAQADxwKAAHVDAEcAR0EAA8cCgABHQEcAdUMBAAPHAoAAd0MAdUMAd0MBAABHQ0cAR0LAAEdBQABHQ0cAR0LAAHdDAUAAd0MDRwB3QwSAA0cEwANHBMAAR0LHAEdEwABHQscAR0TAAHdDAEdChwB3QwUAAEdChwVAAHdDAocFgABHQkcFgABHQgcAR0WAAHdDAgcAR0XAAccAR0B3QwXAAHVDAYcAR0SABMcAR0B3QwCHQHVDAEdBhwBABMcAd0MAQAE3QwBHQUcAQATHAYAAh0DHAEdAQATHAYAAd0MAR0DHAEdAQABHREcAR0HAAHdDAMcAd0MAQAB1QwRHAEdCAADHAIAAd0MERwB3QwIAAMcAwARHAkAAR0BHAEdAwARHAkAAx0DAAEdEBwJAAHdDAEdAd0MAwABHRAcCgAB3QwEAAHdDA8cAR0QAA8cAR0QAA8cAd0MEAAPHBEADxwRAAEdDRwB1QwRAAEdDRwB1QwRAAHdDA0cAd0MEgABHQwcEwABHQwcEwAB3QwLHAEdFAALHAEdFAAB1QwKHAHdDBQAAdUMChwVAAHdDAEdCBwBHRYAAR0IHAHVDBYAAd0MCBwB3QwXAAgcGAAHHAEdGAABHQYcAR0YAAEdBRwBHQHdDBIAAR0SHAcdBRwBAAHdDBIcAh0E3QwFHQEcAgASHALdDAQAAd0MAx0B1QwBHQIAERwB1QwHAATdDAEdAgARHAEdCwAB3QwCABEcAd0MDgARHA8AERwPAAEdEBwPAAEdDxwBHQ8AAd0MDxwBHRAADxwB3QwQAAEdDhwRAAEdDhwRAAHdDA4cEgANHAEdEgANHAEdEgAB1QwMHAHdDBIAAR0MHBMAAd0MDBwUAAscAR0UAAscAR0UAAIdCRwB3QwUAAIdCRwVAALdDAgcAR0XAAgcAR0XAAEdBxwB3QwXAAEdBxwYAAHdDAYcAR0ZAAYcAR0ZAAUcAR0B3QwZAAEdBBwBHRMAAd0MFBwFHQHVDAQcAgAUHAXdDAEdBBwCABIcAR0B1QwFAAHdDAEdAxwCABIcAR0B1QwGAAEdAxwCABIcAt0MBgAB3QwDHAIAAR0RHAkAAxwCAAHVDBEcCQADHAIAAd0MERwJAAMcAwAPHAHVDAEcCQABHQIcAwABHQ4cAdUMARwJAAEdAhwDAAEdDhwB3QwBHAkAAd0MAh0DAAHdDA4cAQABHQoAAh0EAA4cAQAB1QwKAALdDAQADRwB1QwBAAHdDBAAAR0MHAEdEgABHQwcAd0MEgAB3QwMHBQADBwUAAscAR0UAAMdCBwBHRQAAx0IHAHdDBQAA90MCBwYAAccAR0YAAccAR0YAAEdBhwB3QwYAAEdBhwZAAHdDAUcAR0aAAUcAR0aAAQcAdUMAd0MGgAEHAHVDBsAAR0CHAEdAd0MGwABHQEcAh0VABQcAdUMBR0EHAIAFBwBHQXdDAQcAgAUHAHdDAUABBwCAAEdEhwBHQYABBwCAAEdEhwB1QwGAAQcAgAB3QwBHQ4cAR0CHAHdDAYABBwDAAEdDhwBHQIcBwABHQMcAwAB3QwOHAHdDAIcBwABHQMcBAAOHAEAAhwHAAHdDAMcBAABHQ0cAQACHAgAAxwEAAIdDBwBAAEcAR0IAAEdARwBHQQAAd0MAdUMCxwBHQEAARwBHQgAAR0BHAHVDAUAAd0MCxwBHQEAARwB3QwIAAHdDAHVDAHdDAYACxwB3QwBAAEcCgABHQcACxwCAAEcCgAB3QwHAAscAgABHBIAChwBHQIAAdUMEgABHQkcAdUMAgABHRIAAh0IHAHdDAIAAd0MEgAB3QwB1QwBHQccFwAB3QwBHQYcAdUMGAAB3QwBHQUcAR0ZAAEdBRwB3QwZAAHdDAQcAR0bAAQcAR0bAAMcAR0B3QwbAAEdAhwB1QwcAAEdARwBHQHdDBwAAd0MARwBHR4AAR0B3QweAAEdHwAB3QwWAAHVDBQcBB0B1QwEHAIAAR0THAIdBN0MBBwCAAHdDBMcAR0B3QwEAAQcAwATHAHdDAUABBwDAAEdEhwGAAQcAwABHRIcBgAEHAMAAd0MEhwGAAQcBAAB1QwMHAEdAxwB1QwGAAEdAxwEAAEdDBwB1QwDHAHVDAYAAR0DHAQAAd0MAR0LHAHdDAMcAd0MBgAB3QwDHAUAAR0LHAEAAxwIAAMcBQAB3QwLHAEAAxwIAAMcBgABHQkcAR0BAAMcCAABHQEcAdUMBgACHQgcAR0BAAMcCAABHQEcAR0GAAHdDAHVDAgcAd0MAQACHAEdCAAB3QwBHQHdDAcAAd0MCBwCAAIcAR0JAAEdCQAHHAEdAgACHAHdDAkAAd0MCQABHQYcAR0CAAIcFAAB1QwBHQUcAd0MAgACHBQAAd0MAh0EHAMAARwBHRUAAd0MAR0DHAEdAwABHAEdFgAB3QwDHAEdAwABHAHdDBcAAx0B3QwDAAEcGAABHQLVDAQAAR0YAAPdDAQAAR0fAAHdDM8BAAHdDBUcAdUMAx0EHAMAAR0SHAEdAdUMAR0C3QwBHQQcAwABHRIcAh0B3QwCAAHdDAQcAwAB3QwNHAEdBBwC3QwEAAQcBAABHQwcAR0EHAYABBwEAAHVDAwcAd0MBBwGAAEdAxwEAAHdDAwcAQAEHAYAAR0DHAUAAR0LHAEABBwGAAHdDAMcBQABHQocAR0BAAMcAR0HAAMcBQAB3QwKHAEdAQADHAEdBwADHAYAAR0JHAHdDAEAAxwB3QwHAAHVDAEcAR0GAAHVDAkcAgADHAgAAR0BHAEdBgAB3QwBHQccAR0CAAMcCAAB3QwBHQHdDAcAAR0HHAEdAgADHAkAAR0IAAHdDAccAd0MAgADHAkAAd0MCQABHQYcAwADHBMAAR0FHAHVDAMAAhwB1QwTAAHdDAHVDAQcAR0DAAIcAdUMFAABHQHVDAIcAR0B3QwDAAIcAd0MFAAB3QwB1QwCHAEdBAACHBYAAd0MAh0B3QwEAAEcAR0XAAIdBQABHAEdFwAC3QwFAAEcAd0MHgABHR8AAR0fAAHdDNABAAHdDBUcBB0DHAQAAR0SHAIdAt0MAh0DHAQAAR0RHAMdAgAC3QwDHAQAAd0MCxwB1QwFHAEdAt0MBAADHAUAAR0KHAEdBRwB3QwGAAMcBQABHQocAd0MBRwHAAEdAhwFAAHdDAocAQAFHAcAAR0BHAEdBgAJHAIdBRwHAAHdDAIdBgABHQgcAh0EHAEdCAABHQHdDAYAAR0IHALdDAQcAR0IAAHdDAcAAd0MAR0HHAIABBwB3QwRAAEdBhwBHQIABBwSAAHdDAEdBRwBHQIABBwTAAEdBBwB1QwB3QwCAAQcEwAB3QwB1QwDHAEdAwADHAEdFAABHQIcAR0B3QwDAAMcAR0UAAHdDAMdBAADHAHdDBUAAh0B3QwEAAMcFgAC3QwFAAMcHQACHAEdHQABHQHVDAEdHQACHQHdDB0AAt0MsgIAFxwCAAIcBQAXHAIAAR0BHAUAAR0WHAIAAh0FAAEdFRwBHQIAAd0MAR0FAAHdDBUcAR0DAAHdDAYAAdUMFBwB3QwKAAEdDxwB1QwDHAEdCwAB3QwBHQYcAh0FHAHVDAEdAhwCHQwAAR0FHAEdAdUMAR0FHAEdAd0MAtUMAR0B3QwMAAHdDAEdAxwC1QwC3QwFHAHdDAEAAh0B3QwOAAEdAxwBHQHdDAIABBwBHQIAAt0MDwAB3QwB1QwCHQHdDAMAAR0DHAEdFAADHQQAAR0DHAHdDBQAA90MBAAB3QwDHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MswMAAR0OHAEABxwB1QwCHAYAAd0MFhwB3QwCHAcAAR0VHAEAAhwHAAHVDAEdExwBHQEAAh0HAAHdDAIdARwEHQ0cAR0BAAIdCAAB3QwDHQLVDAIdDBwB3QwBAALdDAkAAd0MAR0E3QwBHQwcDgAB3QwEAAHdDAEdBBwB1QwGHBQAAR0C1QwEHQUcFAAB3QwBHQLVDAEdAd0MAdUMBRwVAATdDAEAAd0MBRwbAAUcGwAB1QwEHBsAAR0EHBsAAd0MBBwcAAQcHAAEHBwAAR0CHAEdHAABHQIcAR0cAAHdDAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AARwfAAEcHwABHR8AAR0fAAHdDKsBAAEdGRwGAAEdGRwGAAHdDAHVDBgcBwADHRMcAR0CHAcAAd0MAx0B1QwCHQ8cAdUMAhwIAALdDAEdAtUMAR0B1QwOHAHdDAIcCgAE3QwBHQHVDAwcAR0BAAIcDgAB3QwB1QwMHAEdAQABHQEcDwAB3QwEHAIdAdUMBRwB3QwBAAEdARwQAAEdAxwDHQUcAgAB3QwBHRAAAR0DHAPdDAUcAwAB1QwQAAHdDAMcAwAFHAMAAd0MEQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwBHQHdDAMABRwWAAEdBAAFHBYAAd0MBAAFHBsAAR0EHBsAAdUMBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwB1QwcAAEdAhwBHRwAAd0MAR0BHAHdDB0AAR0BHB4AAd0MARwfAAEdHwABHR8AAd0MSAAB3QwcHAQAHBwEAAQcAR0XHAQABBwCHRYcBAADHAEdAd0MAdUMAR0VHAQAAR0BHALVDAEAAd0MAdUMEhwBHQIcBAABHQEcAR0B3QwCAAHdDAMcAdUMAR0NHAEdAhwEAAHdDAEdAd0MBAABHQEcAdUMAh0FHAEdBhwBHQHdDAIcBQAB1QwFAAEdARwB1QwC3QwFHAEdBhwBHQEAAhwFAAHdDAUAAd0MAR0B3QwCAAUcAd0MBhwB3QwBAAHVDAEcDAABHQMABRwBAAEdBRwCAALVDAwAAd0MAwAFHAEAAR0FHAIAAd0MAR0QAAEdAxwBHQEAAd0MBRwDAAHdDBAAAR0DHAEdAgAFHBQAAd0MAxwB3QwCAAUcFQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwB1QwB3QwDAAUcFgABHQQABRwWAAHdDAQAAR0DHAHVDBsAAdUMAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MiQEAHRwDAB0cAwAFHAIdFhwDAAUcAdUMAR0THAHVDAIcAwAFHALdDAEdEhwB1QwCHAMAAR0DHAEdAgABHRIcAd0MAhwDAAEdAxwBHQIAAd0MAxwCHQUcAR0GHAHVDAEAAhwDAAHdDAMcAd0MAwADHALVDAUcAR0GHAHVDAEAAR0BHAQAAxwEAAMcAt0MBRwB3QwBHQUcAd0MAQABHQEcBAADHAQAAR0BHAEdAgAFHAEAAR0FHAIAAd0MAdUMBAAB1QwBHAEdBAADHQIABRwBAAHdDAUcAwABHQQAAR0BHAEdBAAB3QwBHQHdDAIABRwCAAUcAwAB3QwEAAHdDAEdAd0MBQAB3QwDAAUcAgAFHAkAAR0KAAEdAxwB1QwCAAUcCQAB3QwKAAEdAxwBHQIABRwUAAHdDAMcAd0MAgAFHBUAAxwDAAUcFQABHQEcAdUMAwABHQMcAR0VAAMdAwAB1QwDHAHVDBUAAd0MAR0B3QwDAAHdDAMcAd0MFgAB3QwFAAMcHQADHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MqQEAHRwDAB0cAwAFHAEdAdUMFhwDAAUcAdUMAR0THAIdARwDAAUcAt0MAR0DHAEdDRwEHQMABRwCAAEdAxwBHQYcAh0FHAEdAt0MAdUMAwAFHAIAAd0MAxwB3QwBHQUcAh0FHAHdDAIAAd0MAwABHQMcAR0DAAMcAQABHQUcAt0MBRwHAAHVDAMcAdUMAwABHQEcAR0BAAHdDAUcAgAFHAcAAd0MAxwB3QwDAAMdAgAFHAIABRwIAAMcBAAB3QwB1QwB3QwCAAUcAgAFHAgAAxwFAAHdDAMABRwCAAQcAR0IAAEdAhwJAAEdAxwB1QwCAAEdAxwB1QwIAAHVDAIcCQAB1QwDHAHVDAIAAR0DHAHdDAgAAd0MARwBHQkAAd0MAxwB3QwCAAHdDAMcCgABHAHVDAoAAdUMARwBHQQAAxwKAAEdAd0MCgABHQEcAR0EAAMcCgAB1QwLAAHdDAEdAd0MBAABHQEcAR0KAAHdDAwAAR0FAAEdARwBHRcAAd0MBQAB3QwBHQHdDB4AAR0fAAHdDMkCAB0cAwAdHAMABhwBHRQcAR0B1QwDAAUcAx0DHAHVDAEdDBwB1QwDHQMABRwBHQHdDAHVDAEdAdUMAx0FHAEdAdUMBBwB1QwCHQLdDAMAAR0DHAEdAd0MAQAB3QwC1QwBHQLdDAUcAx0DHAEdAt0MBQABHQMcAR0DAAPdDAIABRwC3QwBHQMcAd0MBwAB3QwDHAHdDAgABRwCAAHdDAMcCQADHAkAAR0DHAEdAwAB1QwBHAEdCQADHAkAAR0DHAEdAwABHQEcAdUMCQAC1QwBHAkAAd0MAxwB3QwDAAHdDAEdAd0MCQAC1QwBHAoAAxwFAAEdCgAC3QwBHQoAAdUMARwBHQUAAd0MDAAB1QwKAAHVDAIdEgAB3QwKAAHdDAEdAd0MHgAB3QyQBAAB3QwGHAIAFBwEAAYcAR0BAAEdCxwBHQccBAAFHAIdAdUMAx0B1QwHHAEdAtUMBhwEAAQcAh0D3QwE1QwEHAMdAd0MAdUMBRwBHQQABBwB1QwB3QwDAAPdDAEdBBwCHQHdDAEAAd0MAh0DHAEdBAAB1QwDHAHdDAcAAd0MAR0BHAIdAt0MAwAB1QwBHQIcAdUMAd0MBAAB1QwCHAHVDAkABB0FAALdDAEdARwBHQUAAd0MAdUMARwBHQkAAd0MAdUMAt0MBwACHQHdDAYAAR0BHAHdDAoAAd0MCQAB3QwBHQcAAd0MARwWAAHdDAgAAR0fAAEdHwAB3Qz+BAAFHAEdDRwBHQccBQAFHAHdDAUcAR0B1QwBHQUcAR0HHAUABRwBAAQcAR0B1QwCHQHVDAIcAh0B3QwHHAUABBwBHQEAAxwB1QwBHQPdDAIdAdUMAh0BAAEdBhwFAAEdAxwBHQEAAxwBHQHdDAMAAd0MAdUMAR0C3QwBAAEdBhwFAAEdAxwB3QwBAAMcAd0MBQAC3QwDAAHdDAYcBQAB3QwDHAIAAdUMARwBHQwABhwGAAHVDAEcAR0CAAMdDAAB1QwFHAYAAR0BHAEdAgAB3QwB1QwB3QwMAAHVDAUcBgAB3QwB1QwB3QwDAAHdDA0AAd0MBRwHAAEdEwAFHAcAAd0MEwAFHBsAAR0DHAEdGwABHQMcAdUMGwAB3QwBHQEcAR0B3QwcAAMdHQAB3QwBHQHdDB4AAd0MxwMACxwCHQ4cBQAKHAEdAdUMAx0MHAUAChwB1QwC3QwB1QwBHQwcBQAKHAHdDAIAAt0MAR0LHAUAAR0DHAEdBRwFAAEdCxwFAAEdAxwB1QwFHAUAAd0MAR0KHAUAAd0MAxwB3QwB1QwDHAEdBgABHQocBgADHAEAAR0DHAHVDAYAAd0MAR0CHAEdBhwGAAMcAQAB3QwDHAHdDAcAAh0BHAEdBhwGAAEdARwBHQIAAxwIAAHdDAHVDAEdAd0MBhwGAAMdAgABHQEcAR0JAAHdDAEdAQAGHAYAAd0MAR0B3QwCAAEdARwBHQoAAd0MAQAGHAcAAd0MAwAB3QwBHQHdDAwABhwMAAEdDQABHQUcDAAB3QwNAAHVDAUcGgAB3QwFHBsABRwbAAUcGwABHQMcAR0bAAHVDAMcAdUMGwAB3QwBHQEcAR0B3QwcAAEdAdUMAR0dAAHdDAHVDAHdDB4AAd0MhwIACxwDHQ0cBQAKHAEdAdUMAh0B1QwMHAUAChwBHQPdDAEdDBwFAAEdCRwB3QwDAAHdDAwcBQAB1QwDHAHVDAUcBQAB1QwLHAUAAd0MAxwB1QwFHAUAAR0LHAYAAxwB3QwFHAUAAd0MCxwGAAEdARwBHQEAAdUMAxwBHQYACxwGAAMdAQABHQMcAR0GAAscBgAB3QwB1QwB3QwBAAHdDAMcAd0MBgALHAcAAd0MAwADHAcAAdUMChwLAAEdAhwHAAEdChwLAAEdARwBHQcAAd0MAhwCHQYcCwAB3QwCHQgAAhwB1QwBHQYcDAABHQHdDAgAAR0BHALdDAYcDAAB3QwJAAEdARwCAAYcFgAB3QwBHQIABhwXAAEdAgAGHBcAAd0MAgABHQUcGgABHQUcGgAB3QwEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAR0BHAEdHQACHQHVDB0AAd0MAR0B3QweAAHdDGYAAd0MAdUMChwCHQHVDAEdDBwFAAHdDAMcAR0FHAIdAdUMAd0MAdUMDBwGAAMcAR0FHAEdAt0MAQAB3QwMHAYAAR0BHAEdAd0MBRwB3QwEAAwcBgADHQEABRwFAAwcBgAB3QwBHQHdDAEAAR0DHAEdBQAMHAcAAd0MAgABHQMcAdUMBQAEHAEdBxwKAAHdDAMcAd0MBQABHQMcAR0HHAsAAxwGAAEdAxwB3QwHHAsAAR0CHAYAAd0MAxwBAAccCwABHQEcAR0HAAscCwAB3QwCHQcACxwMAAHVDAHdDAcACxwMAAHdDAgAAxwBHQccFQAB1QwCHAIdBhwVAAEdAhwB3QwBHQYcFQAB3QwCHAEAAd0MBhwWAAIcAgAGHBYAAhwCAAYcFgABHQEcAgAGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwB1QwbAAHVDAMcAd0MGwAB3QwBHQEcAR0dAALVDAEdHQAB3QwBHQHdDB4AAd0MJgAC3QwBAAPdDAEdBxwBHQHVDAwcCgABHQYcAR0C3QwMHAoAAd0MBhwBHQIADBwLAAYcAd0MAgAMHAsABhwDAAwcCwABHQEcAR0CHAEdAwAMHAsAAR0BHAHVDAIcAR0DAAwcCwAB3QwBHQHdDAIdAd0MAwAMHAwAAR0BAAIdBAABHQscDAAB3QwBAALdDAQAAR0LHBQAAd0MCxwVAAMcAR0HHBUAAxwBHQccFQADHAHdDAccFQADHAEABxwVAAMcAQABHQYcFQABHQIcAQABHQYcFQABHQIcAQAB3QwGHBUAAd0MAhwCAAYcFgACHAIABhwWAAEdARwCAAYcFgAB1QwBHAIAAdUMBRwWAAHdDAEcAgABHQUcFwABHQIAAd0MBRwXAAHVDAMABRwXAAHdDAMABBwBHRsAAR0DHAHVDBsAAR0DHAHdDBsAAd0MAR0BHAEdHQADHR0AAd0MAR0B3QweAAHdDAMAAt0MAR0DHAEdAwABHQYcAt0MDBwDAAHdDAMcAd0MAwAB3QwGHAIADBwEAAMcBQABHQUcAgAMHAQAAxwFAAEdBRwCAAwcBAADHAUAAd0MBRwCAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAAB3QwB1QwB3QwGAAHdDAMcAd0MAgABHQscBQABHQgAAxwDAAEdCxwFAAHdDAgAAxwDAAHdDAscDgABHQEcAR0EAAMcAR0HHA4AAR0BHAEdBAADHAEdBxwOAAHdDAEdAd0MBAADHAHdDAccDwABHQUAAxwBAAccDwAB3QwFAAEdAhwBAAccFQAB1QwCHAEABxwVAAHdDAIcAQAHHBYAAhwBAAEdBhwWAAIcAQABHQYcFgABHQEcAQAB3QwGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwBHRsAAR0DHAHdDBsAAd0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MIgAC3QwB1QwFHAMAAR0GHALdDAwcAgAB3QwFHAMAAdUMBhwCAAwcAwAFHAMAAd0MAR0FHAIAAR0LHAMABRwEAAHVDAUcAgABHQscAwAFHAQAAd0MBRwCAAHdDAMcAR0HHAMAAdUMAxwBHQUABRwDAAMcAdUMBxwDAAEdAxwBHQUABRwDAAMcAd0MBxwDAAHdDAMcAd0MBQAEHAEdAwADHAEABxwEAAMcBgAEHAHVDAMAAxwBAAccBAADHAYABBwB3QwDAAMcAQAHHAQAAdUMARwBHQYAAR0DHAQAAR0CHAEABxwEAAEdARwBHQYAAR0DHAQAAR0CHAEABxwEAAHdDAEcAd0MBgAB3QwBHQEcAR0EAAHdDAIcAQAHHAUAAR0IAAEdARwBHQUAAhwBAAccBQABHQgAAd0MAR0B3QwFAAEdARwBAAccBQAB3QwJAAEdBgABHQEcAQAHHA8AAd0MBgAB3QwBHQEAAR0GHBcAAR0BAAEdBhwXAAHdDAEAAd0MAR0FHBoAAR0EHAEdGgAB3QwEHAHVDBsABBwB3QwbAAEdAxwcAAEdAxwcAAHdDAIcAR0dAAMdHQACHQHdDB0AAt0MggEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("gCgAARwfAAEcHwAB1QwfAAEdHwAB3Qz/BgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8FAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB3QzfBQABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAR0dAAEcAdUMAR0dAAEdAdUMAd0MHQABHQHdDB4AAd0M/wYAAhwBHQHdDBwAAhwB1QwdAAHVDAEdAd0MHQACHR4AAt0M/gYAAhwBHQHdDBwAARwBHQHVDB0AAh0B3QwdAAEdAd0MHgAB3Qz/BgABHAEdAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8EAAEcAdUMAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/BAACHAEdAd0MHAABHAIdHQABHAEdAd0MHQABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MvwUAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAEdAd0MHgAB3QzfBgACHAEdAd0MHAABHAIdHQAB1QwBHQHdDB0AAdUMAd0MHgAB3Qz/BgACHAHdDB0AARwBHR4AAR0B1QweAAEdAd0MHgAB3Qz/BgABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M3wUAAhwB3QwdAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MnwUAARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8GAAEdHwAB1QwfAAHdDL8HAAEcAd0MHgAB1QwfAAEdHwAB3QyfBwABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAdUMHwAB3Qz/BQACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwAB1QwfAAHdDJ8EAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3QyfAwADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDP8CAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAHVDB0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwB1QweAAEcAd0MHgABHB8AAR0fAAEdHwAB3QzfAgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAHVDB0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB1QwfAAEdHwAB3QyfAgADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3Qz/AQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0MHQABHQHdDB4AAd0MnAYAAd0MAdUMBBwBHRoAAh0CHAEdAd0MGgAB3QwCHQEcAR0cAAHdDALVDAHdDB0AAd0MAR0fAAHdDNwGAAMdARwBHQHdDBoAAd0MAx0B1QwcAALdDAEdAd0MHgAB3QydBwAB3QwCHQHdDB0AAR0B3QweAAHdDLWfAQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB3QwGHAMAAdUMAxwGAAHVDAEdAhwGAAHdDAEdAQAGHAMAAdUMAxwGAAHdDAEdARwBHQcAAd0MAQAGHAMAAd0MAR0BHAEdBwAB3QwCHQkABhwEAAEdARwBHQgAAR0B3QwJAAYcBAAB3QwBHQHdDAgAAd0MCgAGHAUAAdUMFAAGHAUAAd0MFAAGHBoABhwaAAIdBBwaAAEdAdUMBBwaAALdDAEdARwBHQEcHAADHQEcHAAB3QwBHQHdDAHVDB0AAd0MAQAB1QwfAAHdDOIBAAHdDAUcAd0MAQAB3QwB1QwGHAcAAR0GHAMABRwDAAIdBRwHAAHVDAYcAwAFHAMAAd0MAR0EHAEdBwAB3QwGHAMABRwEAAHdDAQcAR0IAAYcAwAFHAUAAdUMAxwB3QwIAAYcAwAEHAEdBQABHQMcCQAGHAMABBwB1QwFAAHdDAMcCQAGHAMABBwB3QwGAAMcCQABHQUcAwAEHAcAAxwJAAEdBRwDAAEdAxwHAAIcAR0JAAHdDAUcAwABHQIcAR0HAAHVDAIdCgAFHAMAAd0MAhwBHQcAAh0B3QwKAAUcBAABHAEdAd0MBwAC3QwLAAUcBAABHAEdFQAFHAQAARwB3QwVAAUcBAABHRYABRwEAAHVDBYAAdUMBBwEAAHdDBYAAR0BHAHVDAIcGwAB3QwCHQIcHAABHQHdDAIcHAAB3QwBAAEdARweAAHVDAEdHgAB3QwBHR8AAd0MggIAAd0MBRwB3QwBAALdDAMdAd0MCgAB3QwFHAMAAR0DHAEdBAADHQwABRwDAAEdAxwBHQQAA90MDAAFHAMAAd0MAxwB3QwTAAUcBAADHBQAAR0EHAQAAxwUAAHVDAQcBAADHBQAAd0MBBwEAAMcFQABHQMcBAACHAEdFQABHQMcBAACHAEdFQAB3QwDHQQAAhwB3QwWAAMdBAABHAEdFwAD3QwEAAIdHgABHQHdDB4AAd0MvgQAAt0MAR0B1QwBHQMAA90MFwAB3QwC1QweAALdDLjnAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("AxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AARwB1QweAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M/wEAAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwAB1QwfAAHVDB8AAd0MnwUAARwfAAEdHwAB1QwfAAHdDJ/vAQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }]),
          rockSnowLarge2: AU("rockSnowLarge2", {
            x: 36,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwEAAccAd0MBAAB3QwDHAYAAR0FHAQAAR0GHAYAAxwGAAHdDAUcBAABHQYcBgADHAcABRwEAAHdDAUcAR0GAAMcBwAEHAEdBQADHAEdARwB1QwGAAHVDAIcBwAEHAEdBQABHQEcAh0BHAHdDAYAAdUMAhwHAAQcAd0MBQADHQHdDAEdBwAB3QwCHAcAAR0DHAYAAfoJAR0B3QwBAAEdCAACHAcAAR0DHAcAAd0MAgAB+gkIAAIcBwAB+gkBHQEcAR0TAAEdARwIAAMdEwAB1QwBHQgAAd0MAR0B3QwTAAHdDAEdCQAB3QwVAAHdDOYEAAHdDAUcAwAIHAHdDAQAAd0MAxwHAAUcAwAB1QwHHAYAAxwHAAUcAwABHQccBgADHAcABRwDAAHdDAccBgADHAcABRwEAAccBgADHAcABRwEAAccBgADHAcAAdUMAxwBHQQABhwBHQYAAR0CHAcAAR0DHAHVDAQAAR0DHAMdBgABHQIcBwAB3QwDHAHdDAQAAR0DHAIdAd0MBgAB3QwCHAgAAxwFAAHdDAMcAt0MCAACHAgAAdUMARwBHQYAAxwKAAEdARwIAAEdARwBHQYAAxwKAAEdARwIAAHdDAEdAd0MBgADHAoAAd0MAR0JAAHVDAcAAxwLAAEdCQAB+gkHAAMcCwAB3QwRAAMcCwAB3gwRAAMcCwAB3gwRAAIcAR0LAAHeDBEAARwCHR0AARwBHQH6CR0AAR0B3QweAAEdHwAB+gmvAgAB3QwFAAUcAwAIHAHdDAUAAxwHAAUcAwAIHAYAAxwHAAUcAwAIHAYAAxwHAAUcAwAHHAEdBgADHAcAAR0DHAEdAwAHHAEdBgABHQIcBwABHQMcAR0DAAHVDAUcAR0B3QwGAAEdAhwHAAHdDAMcAd0MAwABHQUcAR0HAAHdDAIcCAADHAQAAd0MBRwB3QwIAAIcCAADHAUABRwJAAIcCAABHQEcAR0FAAUcCQABHQEcCAACHQHVDAUABRwJAAIdCAAB3QwBHQHdDAUAAR0BHAEtAhwJAAHdDAEdCQAB3QwGAAEdARwBLQIcCgAB3QwQAAHdDAEcAS0CHBwAAxwBHRwAAxwBHRwAARwBHQHVDAHdDBwAAx0dAAHVDALdDB0AAd0MjgMAAR0BHAEdAd0MAwABHQMcAR0BAALdDAccAd0MBgABHQIcAdUMARwB1QwEAAHdDAMcAd0MAwAHHAcAAd0MAhwB3QwBHQHdDAUAAxwEAAccCAACHAEAAR0GAAMcBAAHHAgAAhwBAAH6CQYAAdUMARwBHQQABxwIAAEdARwIAAEdARwBHQQABxwIAAEdARwIAAHdDAEdAd0MBAABHQUcAR0IAAHdDAHVDAkAAR0FAAEdBRwBHQkAAR0JAAHdDAUAAd0MBRwB3QwJAAHdDBAABRwbAAUcGwAFHBsAAR0DHAHVDBsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAHVDAEcAdUMHQAC1QwBHR0AAd0MAR0B3QweAAHdDI0DAAUcAR0DAAHdDAEAAd0MAR0BHAEdBxwCAAH6CQEAAd0MBAAB+gkFHAHdDAYAAh0B1QwHHAoAAR0EHAcAAd0MAdUMAd0MBxwKAAEdBBwIAAHdDAEABxwKAAHdDAEcAR0BHAEdCgAHHAsAAh0BHAHVDAoAAR0FHAHVDAsAAR0B3QwBHQH6CQoAAR0FHAHVDAsAAd0MAQAB1QwLAAHdDAUcAd0MDQAB3QwMAAUcGwAFHBsABRwbAAHVDAMcAR0bAAEdAxwB1QwbAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAR0B+gkeAAHdDK0DAAEdBRwDAA0cAgAB3QwB1QwBHAEdBAABHQUcAwAFHAIdBRwBHQMAAdUMARwB1QwEAAH6CQUcAwAFHAIdBRwB1QwDAAHdDAEdAd0MBQAFHAMAAR0DHAEdAt0MBRwB3QwEAAEdBgABHQMcAR0DAAEdAxwBHQIABRwFAAHdDAYAAdUMAxwB1QwDAAHdDAMcAd0MAgAFHAwAAd0MAxwB3QwEAAMcAwAFHA0AAxwFAAMcAwAB1QwDHAEdDQADHAUAAxwDAAEdAxwBHQ0AAR0BHAEdBQADHAMAAd0MAxwB3QwNAAEdARwBHQUAAR0CHAQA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GgABHQUcGgAB3QwB1QwDHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAdUMAd0MHgAB3QxyAAHdDAEdAd0MAwAB+gkMHAHdDAEAAfoJAd0MBAABHAUAAR0FAAEdCxwIAAEcBQAB3QwFAAEdCxwIAAEcCwAB3QwLHAgAARwMAAscCAABHAwAAR0JHAEdCAABHAwAAdUMCRwB1QwIAAEcDAAB3QwJHAHdDAgAARwNAAkcCQABHA0ACRwJAAEdDQAJHAkAAR0NAAkcCQAB3QwNAAkcFwAJHBcAAR0HHAHVDBcAAdUMBxwBHRcAAd0MBxwB3QwYAAccGQAHHBkABxwZAAccGQABHQUcAdUMGQAB1QwFHAHVDBkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAEdBBwbAAIdAxwbAAHdDAEdAdUMAhwbAAHeDAHdDAMdHQAB3QwCHRAABRwCAAHdDAwcAR0GAAEcBAAB1QwDHAEdAwAMHAEdBgABHAQAAdUMAxwBHQMACxwBHQHdDAYAARwEAAHdDAMcAd0MAwALHAEdBwABHAUAAxwEAAscAd0MBwABHAUAAR0BHAEdBAALHAgAARwFAAMdBAALHAgAARwFAAHdDAHVDAHdDAQACxwIAAEcBgAB3QwFAAEdCRwBHQgAARwMAAEdCRwBHQgAARwMAAHdDAkcAd0MCAABHQ0ACRwJAAEdDQAJHAkAAd0MDQAJHBcACRwXAAkcFwAJHBcAAR0HHAEdFwABHQccAR0XAAHdDAccAd0MGAAHHBkABxwZAAccGQAHHBkABxwZAAEdBhwZAAEdBhwZAAHdDAYcGgAGHBoABhwaAAEdAxwBHQEcGgAB1QwDHAEdAdUMDgAHHAEAAd0MDRwB3QwDAAH6CQHdDAEcAwABHQUcAR0CAA0cBgABHAMAAR0FHAEdAgAMHAHVDAYAARwDAAHdDAUcAd0MAgAMHAHVDAYAARwEAAUcAwALHAEdAd0MBgABHAQABRwDAAscAdUMBwABHAQABRwDAAscAd0MBwABHAQAAR0DHAHVDAMACxwIAAEcBAAB1QwDHAEdAwALHAgAARwEAAHdDAMcAd0MAwABHQkcAR0IAAEdBQADHAQAAR0JHAEdCAAB1QwFAAEdARwBHQQAAd0MCRwB3QwIAAHdDAUAAR0B1QwBHQUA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AR0EAAEdBRwQAAUcAR0EAAHdDAEdBBwQAAEdBBwB3QwFAAEdBBwQAAHVDAMcAR0GAAHdDAQcEAAB3QwDHAHVDAcABBwRAAMcAd0MBwAEHBEAAhwBHQgAAR0CHAEdEQADHQgAAR0CHAEdEQAB1QwBHQH6CQgAAd0MARwB1QwB3QwRAAHdDAH6CQoAAdUMAR0eAAEdAd0MHgAB3Qz7AgABHQccBQAB3QwB1QwB3QwGAAccAgABHAHdDAccBgAB3QwHAAHVDAUcAR0CAAEdAQAHHA4AAR0FHAEdAgABHQEABxwOAAHdDAUcAfoJAgAB3QwBAAccDwAFHAUABxwPAAUcBQAHHA8ABRwFAAccDwABHQQcBQAHHA8AAdUMBBwFAAHVDAUcAR0PAAHdDAQcBQABHQUcAR0QAAEdAxwFAAHdDAUcAd0MEAACHQHVDAEcBgAFHBEAAd0MAh0BHAYABRwSAALdDAHVDAYABRwUAAEdBgAB1QwEHBQAAd0MBgABHQQcGwAB3QwEHBwAAxwB1QwcAAMcAR0cAAMcAd0MHAAB1QwCHB0AAdUMAhwdAAHdDAEcAR0eAAIdHgABHQHdDB4AAd0MuwEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0BHB4AAd0MARwfAAHVDB8AAR0fAAH6Cb0GAAEcAd0MAR0B3QwcAAEdAQAB3QwdAAEdAQAB3gwdAAHdDB8AAd4MHwAB3gwfAAHeDLBeAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("AR0HHA8ABRwB3QwDAAEdBxwPAAEdAxwBHQQAAd0MBxwPAAHVDAMcAR0FAAccDwAB+gkDHAHdDAUABxwQAAMcBgAHHBAAAR0CHAYABxwQAALVDAEcBgAHHBAAAd0MAR0BHAYABxwRAAHdDAEdBgABHQYcEgABHQYAAR0FHAEdEgAB3QwGAAHdDAUcAdUMGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAEdBBwbAAEdAxwBHRsAAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAEdAhwdAAEdARwBHR0AAd0MARwBHR4AAR0B3QweAAEdAd4MHgAB3QwB3gwfAAHeDDoAAR0HHBgAAd0MBxwZAAccGQAHHBkABxwZAAccGQAHHBkABxwZAAccGQABHQUcAR0ZAAEdBRwB1QwZAAHdDAUcAd0MGgAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAdUMARwBHR0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDJsBAAHdDAccGQAHHBkABxwZAAEdBRwBHRkAAR0FHAEdGQAB3QwFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAEdARwBHR0AAx0dAAHdDAHVDAHdDB4AAd0M/QIABRwB3QwaAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAMcHQADHB0AAdUMAhwdAAEdAhwdAAHdDAIcHgACHB4AAhweAAHVDAEdHgAB1QwBHR4AAt0M2uMBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("AhwBHQHdDBwAAhwB1QwdAAIcAd0MHQACHB4AAhweAAIdHgAC1QweAAHdDAH6CZ8GAALdDP33AQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }]),
          rockSnowLarge3: AU("rockSnowLarge3", {
            x: 38,
            y: 40,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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AR0ZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAh0DHBsAAh0DHBsAAt0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MjAEAAd0MChwBHQHVDAwcCAABHQHVDAEdBBwCHQHVDAIdDBwIAAMdAdUMARwEHQHVDALdDAwcCAAD3QwBHQHVDAIdA90MAgAMHAsAAd0MAR0C3QwFAAscAdUMDAAB3QwHAAEdChwBHRQAAdUMChwB3QwUAAHdDAocFgAKHBYACRwBHRYACRwBHRYACRwB3QwWAAHVDAgcFwABHQgcFwAB3QwIHBgACBwYAAccAdUMGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAdUMBBwB1QwaAAEdBBwB1QwaAAHdDAEdAxwB3QwbAAEdAxwcAAHdDAIcAdUMHQABHQEcAR0dAAEdAdUMAd0MHQAB3QwBHQ8AAR0HHAIdDBwKAAHVDAEdBhwCHQwcCgAB3QwBHQYcAt0MDBwLAAHdDAUcAR0CAAwcDAAEHAIdAgAMHAwAAhwBHQHVDAEdAd0MAgABHQscDAAEHQHdDAMAAR0KHAEdDAABHQHVDALdDAQAAd0MChwBHQwAAt0MBwAKHAHdDBUACRwBHRYACRwBHRYACRwB3QwWAAkcFwABHQgcFwABHQgcFwAB3QwIHBgACBwYAAgcGAAHHAEdGAAHHAHVDBgAAR0GHAHdDBgAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAR0EHAEdGgABHQQcAR0aAAHdDAQcAd0MGwABHQMcHAABHQMcHAAB3QwCHAEdHQABHQEcAR0OAAEdBxwCHQwcCgAB3QwHHALdDAwcCwAHHAIADBwLAAccAgAMHAsAAR0FHAEdAgAMHAsAAR0EHAIdAgAB1QwLHAsAAd0MAdUMAR0BHAIdAd0MAgAB1QwKHAHVDAwABB0B3QwDAAHdDAocAR0MAALdDAEdAd0MBQAKHAHdDA4AAd0MBgAKHBYAChwWAAkcAR0WAAEdCBwBHRYAAR0IHAHdDBYAAd0MCBwYAAgcGAAIHBgACBwYAAgcGAABHQccGAABHQYcAR0YAAHdDAYcAdUMGQAGHAHdDBkAAR0FHBoAAR0EHAEdGgAB3QwEHAEdGwAEHAHdDBsAAR0DHBwAAR0DHBwAAd0MAR0BHAHVDB0AAR0BHAHVDB0AAd0MAR0B3QwNAAIdBxwCHQwcCQAB3QwBHQccAt0MDBwKAAHdDAccAgAMHAsABxwCAAEdCxwLAAEdBhwCAAHVDAscCwABHQUcAR0CAAHdDAscCwAB3QwB1QwDHALVDAMAChwBHQwAAh0CHAEdAd0MAwAKHAEdDAAB3QwBHQEcAR0B3QwEAAocAd0MDQAB3QwBHAEdBQAKHA8AARwB3QwFAAEdCBwBHQ8AAdUMBgABHQgcAR0PAAEdBgAB3QwIHAHdDA8AAd0MBwAIHBgACBwYAAHVDAccGAABHQccGAAB3QwHHBkABhwBHRkABhwB1QwZAAYcAd0MGQABHQUcGgAB1QwEHAEdGgAB3QwBHQMcAR0bAAEdAxwB3QwbAAHdDAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAR0B3QweAAHVDB8AAd0MLQACHQgcAR0B1QwMHAgAAd0MAh0HHALdDAwcCQAB3QwBHQccAgAB1QwLHAoAAd0MBxwCAAEdCxwLAAccAgAB3QwKHAEdCwABHQUcAdUMAwAKHAEdCwABHQUcAR0DAAHVDAkcAd0MCwAB3QwB1QwDHAEdAd0MAwAB1QwJHA0AAR0DHAEdBAAB3QwJHA0AAd0MAxwB3QwFAAgcAdUMDgADHAYACBwBHQ4AAdUMARwBHQYAAR0HHAHdDA4AAh0B1QwGAAEdBxwPAAHdDAEdAd0MBgAB3QwHHBAAAd0MCAAHHBkABxwZAAEdBhwZAAEdBRwB1QwZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAR0EHBsAAh0CHAEdGwAB3QwB1QwCHAEdHAAB3QwCHQHdDB0AAh0eAALdDKcBAAHVDA4cAh0LHAHVDAMAAd0MDhwC3QwLHAHdDAQABRwC1QwGHAHVDAIAAdUMChwFAAEdBBwBHQHVDAYcAR0CAAHVDAEdCRwFAAHVDAMcAR0C3QwGHAHdDAIAAd0MAdUMCRwFAAHdDAEdAhwB1QwCAAYcBAAB3QwJHAYAAdUMAR0B1QwB3QwCAAEdBBwBHQUACBwBHQYAAd0MAdUMAR0DAAEdBBwBHQUACBwBHQcAAt0MAwAB3QwBHQMcAd0MBQABHQccAd0MDQABHQMcBgAB1QwGHAEdDgAB3QwBHQEcAR0GAAHdDAYcAdUMDwAC1QwBHQcAAdUMBRwB3QwPAAHdDAEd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CxwB3QwMAAEdAxwBHQMACxwNAAHdDAEdARwB1QwB3QwDAAscDgAB1QwCHQQACxwOAAHdDAHVDAHdDAQACxwPAAHdDAUACxwVAAscFQABHQkcAR0VAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwAJHBcAAdUMCBwXAAEdCBwXAAHdDAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBRwBHRoABRwBHRoAAR0EHAHdDBYADRwBAAccAx0GHAEdAQANHAEAAR0GHAPdDAYcAR0BAA0cAQAB1QwBHQQcAR0DAAYcAd0MAQANHAEAAd0MAdUMBBwB1QwDAAYcAgANHAIAAd0MBBwB3QwDAAYcAgANHAMABBwEAAEdBRwCAAEdCxwBHQMAAxwBHQQAAR0FHAIAAR0LHAEdAwADHAEdBAAB3QwFHAIAAd0MCxwB3QwDAAEdARwBHQHdDAUABRwDAAscBAADHQYAAR0DHAEdAwALHAQAAd0MAR0B3QwGAAHVDAMcAR0DAAscBQAB3QwHAAHdDAEdARwBHQHdDAMACxwOAAHVDAIdBAALHA4AAd0MAR0B3QwEAAscDwAB3QwFAAEdCRwB1QwVAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwABHQgcFwABHQccAdUMFwAB3QwHHAEdGAABHQYcAd0MGAACHQUcGQAB3QwBHQUcGgAB3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwXAA0cAQAHHAMdBhwBHQEADBwB1QwBAAEdBhwD3QwGHAHdDAEADBwBHQEAAR0GHAMABhwCAAEdCxwB3QwBAAHdDAUcAR0DAAYcAgABHQscAwAFHAEdAwABHQUcAgAB3QwLHAMABRwB3QwDAAEdBRwDAAscAwAFHAQAAd0MBRwDAAscAwAFHAUABRwDAAscAwABHQIcAh0FAAEdAxwB1QwDAAscAwABHQIcAdUMAR0FAAEdAxwB1QwDAAscAwAB3QwBHQHVDALdDAUAAd0MAR0BHAHVDAHdDAMAChwBHQQAAR0B1QwIAAMdBAAKHAEdBAAC3QwIAAHdDAEdAd0MBAAB1QwJHAHdDA8AAd0MBQABHQkcFgAB3QwJHBcACRwXAAkcFwABHQccAR0XAAHVDAccAdUMFwAB3QwHHAHdDBgABhwBHRkAAx0DHAEdGQADHQMcAd0MGQAD3QwDHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAR0BHB4AAh0YAAEdCxwDHQYcAR0B3QwBAAYcAgAB3QwLHALdDAEdBhwB3QwBAAHdDAYcAwALHAIAAd0MBhwDAAEdBRwDAAscAwAGHAMAAdUMBRwDAAscAwAFHAEdAwAB3QwFHAMAAR0KHAMABRwBHQQABBwBHQMAAR0KHAMABRwB3QwEAAEdAxwBHQMAAd0MChwDAAQcAR0FAAEdAxwB3QwEAAocAwAEHAEdBQAB3QwBHQEcAdUMBQAJHAEdAwABHQIcAR0B3QwGAAMdBQAJHAHVDAMAAR0B1QwBHAHVDAcAAd0MAR0B3QwFAAkcAd0MAwAB3QwBHQEcAd0MCAAB3QwGAAgcAR0FAAHdDAHVDBAACBwB1QwGAAEdEAAIHAHdDAYAAd0MEAAIHBgAAdUMBxwYAAEdBxwYAAHdDAYcAR0ZAAEdBRwB1QwZAAMdAxwB3QwZAAHdDAIdAhwBHRsAAt0MAhwBHR0AAdUMAR0B3QwdAAIdHgAC3QzZAQALHAEAAd0MAR0HHAMABBwEAAEdCRwBHQIAAd0MBxwDAAQcBAABHQkcAR0DAAEdBhwDAAEdAxwEAAHdDAkcAd0MAwABHQQcAR0BHAMAAR0DHAUACRwEAAHdDAQcAR0B3QwDAAIdARwBHQUACRwFAAQcAd0MBAAEHQUACRwFAAQcBQABHQHdDAHVDAHdDAUAAR0IHAUAAxwBHQUAAd0MAQAB3QwGAAEdCBwFAAIcAh0OAAHdDAgcBQACHAHVDAHdDA8ABxwBHQUAAhwB3QwQAAccAdUMBQABHAEdEQAB1QwFHAEdAd0MBQABHAEdEQABHQUcAR0GAAEdAd0MEQAB3QwFHAHdDAYAAR0TAAUcBwAB3QwTAAUcGwAFHBsAAh0CHAEdGwACHQIcAR0bAALdDAIcAd0MHQABHQEcHgAB1QwBHR4AAd0MAdUMHwAB3Qz6AQAB1QwIHAMAAd0MAR0JHAEAAx0FAAEdCBwEAAEdCRwBAAPdDAUAAd0MCBwEAAHdDAHVDAIcAR0B3QwEHAoABxwBHQUAAR0CHAHdDAEABBwKAAccAdUMBQAB3QwCHAIABBwKAAccAd0MBgACHAIABBwKAAccBwACHAIABBwKAAccBwAB1QwBHQIABBwKAAccBwAB1QwBHQIABBwKAAEdBRwBHQcAAt0MAgAEHAoAAR0FHAEdCwABHQMcCgAB3QwCHQMcAd0MCwABHQMcCwAB1QwBHQMcDAAB3QwDHAsAAt0MAhwBHQ0AAxwNAAIcAdUMDQADHA0AARwBHQHdDA0AAxwNAAIdDgADHA0AAR0B3QwOAAMcDQAB3QwPAAMcHQACHAEdHQABHQEcAR0dAALVDAHdDB0AAd0MAR0fAAHdDIgCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("gHAAARwfAAHVDB8AAR0fAAHdDJ8HAAEcHwABHB8AAdUMHwABHR8AAd0M/wYAARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wYAARwfAAEcHwABHR8AAdUMHwAB3Qz/BgABHR8AAR0fAAHdDL9vAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0MngYAAxwB1QwcAAEdAhwBHRwAAR0CHAHdDBwAAd0MARwBHR4AAh0eAAEdAd0MHgAB3Qy/BgAB3QwB1QwfAAHdDNgfAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("AwABHQUcAR0EAAHdDAIdAdUMAx0EHAoAAd0MBRwB3QwFAALdDAQdBBwLAAHVDAQcCAAE3QwEHAsAAR0DHAHVDAwABBwLAAHdDAQdDAAEHAwAAdUMAh0B3QwMAAQcDAAD3QwNAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwB1QwdAAHVDAEcAd0MHQACHR4AAd0MAR0fAAHdDLYBAAHdDAUcAR0EHBYABRwB1QwEHBYAAR0DHAEdAd0MBBwWAAEdAxwBHQEABBwWAAHdDAMcAd0MAQAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAhwBHQIAAR0DHBcAAR0BHAHVDAIAAR0DHBcAAdUMARwB3QwCAAHdDAMcFwAB3QwBHQQAAxwYAAEdBAADHBgAAd0MBAADHB0AAhwB1QwdAAIcAR0dAAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AAR0fAAEdHwAB3Qz2AQABHQUcAR0EHBUAAd0MBRwB3QwEHBYABRwBAAQcFgAFHAEAAR0DHBYABRwBAAEdAxwWAAUcAQAB3QwDHBYABRwCAAMcFgAFHAIAAxwWAAUcAgACHAEdFgAEHAHVDAIAAhwBHRYABBwBHQIAARwBHQHdDBYABBwB3QwCAAIdFwAEHAMAAR0B3QwXAAQcAwAB3QwYAAEdAxwcAAHVDAMcHAAB3QwDHB0AAxwdAAMcHQADHB0AAR0CHB0AAR0BHAEdHQAB3QwBHAEdHgABHQHdDB4AAR0fAAHdDNsBAAHdDAEdBRwEHQEcFQAB3QwFHATdDBcABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwcAAQcHAAEHBwABBwcAAEdAxwcAAEdAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAR0BHAHVDB0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDHsAAd0MAR0FHAMdAd0MFgAB3QwFHAPdDBgABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsABBwcAAQcHAAEHBwABBwcAAQcHAAB1QwDHBwAAR0DHBwAAd0MAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHQABHQEcAdUMHQAB3QwBHAEdHgAB1QwB3QweAAEdHwAB3QybAQAC3QwFHAHVDAHdDBkABRwB3QwaAAEdAxwB1QwbAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAR0BHAHVDB0AAR0B1QwB3QwdAAHdDAEdHwAB3Qyu1AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }])
        };

        function MU(UU, pU, aU) {
          const EU = new sU.d;
          for (const XU of aU) {
            const UU = EU.get(XU.chunkX, XU.chunkY, XU.chunkZ);
            if (!(0, cU.I)(UU)) throw new Error(`Duplicate chunk at ${XU.chunkX}, ${XU.chunkY}, ${XU.chunkZ}`);
            EU.set(XU.chunkX, XU.chunkY, XU.chunkZ, XU.rle)
          }
          return new HU.d(UU, {
            x: 0,
            y: 0,
            z: 0
          }, pU, EU)
        }
        const KU = {
          ruinSnowLarge1: MU("ruinSnowLarge1", {
            x: 37,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIcAh0cAAIcAR0B+gkcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0MnwQAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIeAAQcAR0bAAQcAdUMGwAEHAHdDBsAAxwBHRwAAhwCHRwAAhwB1QwB3QwcAAEcAR0B3QwdAAIdHgABHQHdDB4AAd0MvwMAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4ABRwB3QwaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAhwCHRwAAhwBHQHVDBwAAtUMAt0MHAACHR4AAt0M/gIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAyIeAAIiHgACIh4AASIB3QweAAEiHgAFHAEdGgAFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAAEHRwAAR0B1QwBHQHdDBwAA90M/QIAASIfAAIiHgACIh4AAiIeAAMiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAGHBoABhwaAAUcAR0aAAUcAR0aAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAABHAMdHAABHAEdAdUMAd0MHAAB1QwC3QwdAAEdHwAB3QyfAQABIh8AASIfAAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIfAAEiHwABIh8AASIeAAIiHQAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAEHAEdAd0MGgAEHAEdGwADHAEdAd0MGwADHAEdHAABHAHVDAEdAd0MHAABHAIdHQABHQLdDB0AAR0fAAHdDH8AASIfAAIiHgACIh4AAiIeAAIiHgADIh4AAiIeAAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAEHAHVDAH6CRoABBwBHRsAAxwBHQHdDBsAAhwC1QwcAAEcAh0B3QwcAAIdAd0MHQABHQHdDB4AAd0MfwABIh8AAiIeAAIiHgACIh4AAyIdAAHdDAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwB1QwaAAUcAfoJGgAEHAEdGwADHAIdGwADHAEdAfoJGwACHAEdAd0MHAABHAIdHQABHAHVDAHdDB0AAR0B3QweAAEdHwAB3QxfAAIiHgADIh0AAyIdAAMiHQAB3QwCIh4AAd0MAiIeAAIiHgACIh4AAiIeAAIiHgACIh8AASIfAAHdDDwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAFHAHdDBoABBwBHRsABBwBHRsAAxwBHQH6CRsAAxwBHRwAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAHVDAHdDB4AAd0MPwACIh4AAyIdAAMiHQADIh0AAd0MAyIdAAHdDAIiHgACIh4AAd0MASIfAAEiHwABIh8AAd0MfAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAACHAHVDAHdDBwAAhwBHR0AASIBHAHdDB0AASIBHB4AAiIeAAIiHgADIh0AAyIdAAEiAd0MAiIcAALdDAIiHgACIh4AAiIeAAHdDAEiHwABIh8AASIfAAHdDJwBAAYcGgAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAFHAHdDBoABRwbAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAASIBHAHVDAHdDBwAAiIBHR0AAiIB3QwdAAIiHgACIh4AAyIdAAQiHAAEIhwAAt0MAiIeAAIiHgAB3QwBIh8AASIfAAEiHwABIh8AAd0MnAEABhwaAAYcGgAGHBoABhwaAAUcAdUMGgAFHAEdGgAFHAHdDBoABBwBHRsABBwBHRsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAABIgEcAR0dAAIiAR0dAAIiAd0MHQABHAEiHgABHAIiHQABHAIiHQABHQMiHAABHQMiHAAB3QwDIh0AAt0MASIfAAEiHwABIh8AASIfAAIiHgAC3QybAQAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAH6CRwAAhwBHR0AASIBHAHVDB0AAiIB3QwdAAIiHgADIh0AAyIdAAMiHQAEIhwAAd0MAyIdAALdDAEiHwABIh8AASIfAAEiHwACIh4AAiIeAAEiAd0MHgAB3QxcAAYcGgAGHBoABRwBHRoABRwBHRoABRwB+gkaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAAxwB3QwcAAIcAR0dAAIcAR0dAAEiARwB3QwdAAIiHgACIh4AAiIeAAMiHQADIh0AAyIdAAQiHAAC3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AASIB3QweAAHdDDwABhwaAAUcAR0aAAUcAR0aAAUcAd0MGgAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAADHAEdHAADHAHVDBwAAxwB3QwcAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAEiARweAAIiHgACIh4AAiIeAAMiHQADIh0ABCIcAAHdDAMiHQAB3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AAiIeAAEiAd0MGwAFHAEdGgAFHAHVDBoABRwB3QwaAAQcAdUMGwAEHAHVDBsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAADHB0AAxwdAAIcAR0dAAIcAR0dAAEcAR0B+gkdAAEcAR0eAAEcAd0MHgABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQAEIhwABCIdAAMiHgACIh4AAiIfAAEiHwABIh8AAiIeAAEiAd0MHgABIhwABRwBHRoABRwB1QwaAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAADHAHdDBwAAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AARwBHR4AARwBHR4AARwB3QweAAEiHwABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQADIh0AASIBAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAR0cAAMcAd0MHAACHAHVDB0AAhwB1QwdAAIcAd0MHQACHB4AAhweAAEcAR0eAAEcAR0eAAHVDAHdDB4AAR0fAAHdDD8AASIfAAEiHwACIh4AAyIdAAMiHQADIh0AAyIeAAIiHwACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAEHAEdGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAHdDBwAAhwB1QwdAAIcAR0dAAIcAfoJHQABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHR8AAdUMHwAB3Qx/AAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAEHAEdGwAEHAH6CRsAAxwB1QwcAAMcAR0cAAIcAR0B3QwcAAIcAR0dAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0M3wEAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIfAAEiHwACIh4AAiIeAAIiHQADIh0ABBwBHRsAAxwBHQHdDBsAAhwCHRwAAhwB1QwB3QwcAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgADHAEdHAACHAIdHAACHAEdAd0MHAABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDL8DAAEiHwABIh8AASIfAAEiHwABIh8AASIfAAEiHwABIh8AAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AARwBHR4AARwB3QweAAEdHwABHR8AAd0MnwYAAhwB3QwdAAEcAR0eAAEcAR0eAAEdAd0MHgAB1QwfAAHdDN8GAAEcAd0MHgAB1QwfAAEdHwAB+gmfBwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("DgAC3QwJIgLdDBUACd0M0wcAAd0MDyIB3QwQAA8iEQAC3QwLIgLdDBMAC90MoAcABCIPABAiAd0MDwAPIgHdDBAAA90MCSID3QwUAAciAt0MFwAH3QzRBgACIhIAAyIJAAHdDAIiEAADIgHdDAoAAd0MAyILAAUiAd0MDAAB3QwRIgHdDA4AAt0MBiID3QwEIgLdDBEADd0MzQYAAd0MAiITAAIiCQADIhEAAyIJAAHdDAMiDwADIgHdDAoAAd0MBiICAAsiAd0MDAAC3QwBIgPdDAIiB90MAiIC3QwPAAXdDAEiCd0MEwAL3QyuBgACIhUAAiIHAAMiEwADIgcAAd0MAyIRAAMiAd0MCAAB3QwHIgcAByIB3QwKAAHdDAIiBN0MByIF3QwBIgHdDAwAB90MASIL3QwPAA/dDKsGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAHdDAYiCwAGIgHdDAgAAd0MAyIC3QwLIgTdDAEiAd0MCgAC3QwBIgXdDAEiDN0MDQAR3QwVAAXdDI8GAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwCIhUAAiIHAAQiEAAFIgcAAd0MByIJAAMiAt0MAiIB3QwIAALdDAIiA90MCSIH3QwLABPdDBEAC90MjAYAAiIeAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwDIhIABCIHAAHdDAYiCwADIgHdDAIiAd0MCAAB3QwCIgPdDAsiBN0MASIB3QwKABXdDA8ADd0MiwYAAiIeAAIiHgAB3QwCIhcAASIGAAUiEgADIgYAAd0MASID3QwBIg8ABSIHAAXdDAMiCQADIgLdDAEiAt0MCQAG3QwJIgbdDA4AD90MiQYAAiIeAAHdDAIiHgADIhcAASIFAAHdDAQiEwADIgYABN0MAiIPAAIiAt0MASIHAAXdDAIiCwACIgXdDAgABt0MCyIG3QwMABHdDIgGAAIiHgADIh0AAd0MAiIeAAQiFQACIgUAAd0MASIC3QwCIhEAAiIC3QwGAAXdDAIiDQACIgTdDAcABt0MBCIFAAQiBt0MCwAG3QwFAAbdDIcGAAMiHQAB3QwCIh4AAyIdAAHdDAQiFQACIgUAAd0MASIC3QwBIhMAASIC3QwGAATdDAIiDwACIgPdDAcABd0MBCIHAAQiBd0MCAAI3QwHAAXdDIcGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGAABIgUAAd0MBCITAAIiAd0MBgAE3QwCIg8AAiID3QwHAAXdDAMiCQADIgXdDAgAB90MCQAF3QyGBgACIh4AAiIeAAHdDAIiHgADIhgAASIEAAHdDAUiEwADIgUAAd0MAyIB3QwCIg8AAiID3QwGAALdDAEiA90MAiILAAIiBd0MCAAG3QwLAAXdDIUGAAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAEiHwACIh4AAyIdAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAHdDAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MBCIVAAIiBQAB3QwCIgHdDAIiEQACIgLdDAYABd0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAIiHgACIh4AAyIdAAHdDAIiGQABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAIiEQACIgLdDAYABd0MAyILAAMiBN0MBwAH3QwLAAXdDIUGAAIiHgACIh4AAd0MAiIeAAMiGAABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAMiDwADIgLdDAYABt0MAiILAAIiBd0MBwAH3QwLAAXdDIUGAAIiHgAB3QwCIh4AAiIeAAMiGAABIgQAAd0MBSITAAIiAd0MBQAB3QwBIgPdDAIiDwACIgPdDAYABt0MAyIJAAMiBd0MCgAF3QwJAAXdDIcGAAIiHgACIh4AAyIdAAHdDAMiFgACIgUAAd0MBSIRAAIiAt0MBgAB3QwBIgPdDAIiDQACIgTdDAcABt0MDSIG3QwKABPdDIcGAAHdDAIiHgACIh4AAyIXAAEiBQAB3QwCIhUAAyIGAAHdDAUiDwACIgLdDAEiBwAB3QwBIgPdDAMiCQADIgXdDAgAB90MCSIH3QwMABHdDIkGAAMiFwABIgUAAyIXAAEiBQAB3QwDIhUAAiIGAAHdDAIiEwAEIgcAByIMAAIiA90MASIHAAHdDAEiBd0MDCIG3QwIABfdDKcGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAQiDwAGIgcAAd0MCyICAAUiBt0MCAAB3QwBIgndDAIiA90MAiIF3QwKABXdDKkGAAMiEwADIgcABCIRAAQiBwAB3QwEIg8ABCIB3QwIAAoiAwAKIgkAAt0MAiIF3QwKIgTdDAsAAd0MASIF3QwJIgPdDA4AEd0MrAYABiILAAYiCQAB3QwIIgUACCIB3QwKABUiCwAB3QwTIgHdDAwAAt0MASID3QwLIgLdDA8AD90M0AYAESIB3QwOABEiDwAC3QwNIgLdDBEAAd0MCyIB3QwUAAvdDOcGAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, hU.d)("gDAAASIfAAHdDN8HAAEiAd0MHgABIh8AAd0MvwcAAiIeAAEiAd0MHgABIh8AAd0MnwcAAiIeAAIiHgABIgHdDB4AASIfAAHdDIAHAAIiHQACIgHdDB0AAiIeAAEiAd0MHgAB3QyABwACIh0AAyIdAAIiAd0MHQACIh4AASIB3QweAAHdDOAGAAIiAd0MHQACIh0AAyIdAAIiAd0MHQABIgHdDB4AAd0M4QYAASIB3QwdAAIiHgACIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh8AASIeAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh4AAiIdAAMiHQACIgHdDB0AAt0MHgAB3QyABwACIh0AAyIdAAHdDAEiAd0MHQAC3QweAAHdDIAHAAIiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAASIfAAEiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAAiIeAAEiAd0MHAADIh0AA90MHQAC3QweAAHdDOEGAAIiHgACIhwAAyIB3QwcAAPdDB0AAt0MHgAB3QzCBgABIh4AAiIeAAIiHAADIgHdDBwAA90MHQAC3QweAAHdDMEGAAIiHgACIh0AAyIcAAMiAd0MHAAB3QwBIgHdDB0AAt0MHgAB3QzBBgACIh4AAiIdAAIiAd0MHAADIh0AAiIB3QwdAAEiAd0MHgAB3QzBBgACIh0AAiIB3QwdAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzABgACIh4AAiIdAAMiHQACIgHdDB0AASIB3QweAAHdDN8GAAIiAd0MHQACIh4AAiIeAAEiAd0MHgAB3Qz/BgACIh4AAiIeAAEiAd0MHgAB3QyfBwABIh8AAd0M3x8A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("BwACHRYcAR0HAAHdDAEdFRwCHQgAAd0MFRwB1QwB3QwJAAEdExwBHQHdDAoAAdUMAR0B1QwRHAHVDAsAAd0MAx0PHAEdAd0MDAAC3QwBHQHVDA0cAh0PAAHdDAIdCxwBHQHVDAHdDBAAAd0MAdUMChwBHQHVDAHdDBIAAd0MAh0GHAMdAfoJFAADHQHVDAMcAh0B1QwB+gkVAALdDAMdAhwBHQLdDBgAAt0MAx0B3QwcAAHdDAIdHgAC3QyaAQAHIhYADSITAA4iEgAPIhEAAyIB3QwBAAPdDAciEQABIgLdDAUAAd0MByIQAAHdDAkAAd0MBSIZAAciFwAIIgHdDBYACSIWAAoiFAAMIhEADiIB3QwLAAH6CQEdFRwB1QwB3QwIAAHdDAEdExwCHQoAAR0B1QwBHRAcAdUMAR0B3QwKAAHdDAHVDAIdDxwBHQHdDAwAAt0MAh0NHAEdAfoJDwAB+gkCHQkcBB0RAAHdDAIdAdUMBxwCHQHVDAHdDBIAAd0MAx0FHAEdA90MFAAC3QwFHQHVDAEdGQAB3QwEHQHVDAHdDBoABd0MugIABSIaAAciGQAJIhcACiIWAAPdDAciGQAB3QwGIhoAAd0MBSIaAAUiAd0MGQAEIgLdDBoABCIcAAMiAd0MHAAB3QwBIgHdDBMAAh0RHAIdAfoJCgAC3QwCHQ4cAdUMAR0B3QwNAAEdAdUMAh0KHAMdAd0MDgAC3QwC1QwBHQgcAx0B3QwRAALdDAIdBhwBHQHVDALdDBQAAd0MAdUMBRwCHQHdDBcAAd0MAx0BHAHVDAEdAd0MGQABHQHVDAIdAdUMAd0MGgAB+gkC3QwB1QwB3QweAAHdDNYFAALVDAIdCxwCHQ8AA90MAh0IHAMdAd0MEgAB3QwCHQUcBB0B3QwUAAHdDAIdAdUMAhwDHQLdDBYAAd0MBR0C3QwZAALdDAIdAd0MHQAC3Qy4BgAB3QwDHQHVDAMcBB0B3QwUAAH6CQHdDAgdAd0MFwAC3QwDHQPdDBoAAvoJAd0Mi98BAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("Ad0M/wcAAfoJ//cBAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("DQANIgHdDBIAAd0MCyIB3QwUAAsiFQAL3QybBwAB3Qzr9wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }]),
          ruinSnowLarge2: MU("ruinSnowLarge2", {
            x: 37,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wMAAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAH6CR4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8DAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDN8DAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8EAAIcHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQABHB8AAR0fAAEdHwAB+gmfBwAB+gn/BwABHAEdAfoJHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDJ8GAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDP8DAAQcHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8CAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAEcAdUMHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDL8CAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAMcAR0cAAMcAR0cAAMcAfoJHAADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgABHAHVDB4AARwB1QweAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MPwAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAEcAR0eAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAHVDB8AAR0fAAHdDD8ABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAH6CR0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AAR0fAAEdHwAB3QxfAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgAB1QwB3QweAAEdHwAB3Qz/AQADHAEdHAADHAEdHAACHAEdAd0MHAACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAAhwBHQH6CRwAAhwBHR0AARwB1QwB3QwdAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/AwABHAEdAfoJHQABHAHdDB4AAR0fAAEdHwAB3Qz/FgA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYAAd0MAyINAAEiAd0MDgAEIgEtCwAB3QwPAAkiFwAC3QwMIhQAAt0MCSIB3QwWAAndDNIGAAMiDgACIg0ABCICAAEtCgABIgHdDA0AAd0MBiIBLQkAAd0MDwAB3QwJIgQAASISAALdDAwiFAAC3QwHIgPdDBYAB90MswYAAiIPAAIiDQADIg4AASIB3QwNAAHdDAUiAS0KAAHdDA8AAd0MBiIaAALdDAwiFAAC3QwJIgHdDBYACd0MsQYAASIRAAEiAd0MDAACIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAEiAd0MEAAC3QwNIhMAAd0MCiIC3QwUAArdDLAGAAHdDAEiEQABIgHdDAwAAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCQACIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QyvBgAB3QwBIhEAASIB3QwMAAIiDwACIg0AAd0MBCIMAAEiAd0MDgAB3QwFIgkAAiIQAALdDA0iAd0MEgAB3QwLIgHdDBQAC90MrwYAAiIRAAEiAd0MCwAB3QwCIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAIiEAAC3QwNIgHdDBIAAd0MCyIB3QwUAAvdDK8GAAIiEQABIgHdDAsAAd0MAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCAADIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QywBgACIg8AAiIJAAHdDAMAAiIPAAIiDQAB3QwEIgsAAiIB3QwOAAHdDAUiBQAGIhAAAt0MDSIB3QwSAAHdDAoiAt0MFAAK3QyxBgACIg8AAiIHAAHdDAMdAgAB3QwCIg4AASIB3QwIAAMdAwAEIgsAAiIJAAH6CQLdDAMAAd0MByIBAAciAd0MEAAC3QwNIhMABN0MByIC3QwXAAfdDLEGAAHdDAIiDgABIgHdDAcAAd0MAhwB3QwDAAIiDQACIgkAAR0BHAQAAd0MAyIJAAQiCQACHQUAAt0MDSIB3QwJAAHdDAHVDAcAAd0MCyIB3QwLAAHdDAgAC90M0QYAAd0MASIB3QwMAAIiCQAB1QwBHQUAAd0MDQACIgkAAR0B3QwRAAMiAd0MCQAB3QwLAAkiAd0MFgAC3QwGIgHdDBkABt0M1AYAAt0MCgACIh0AAyIXAAgiAd0MFwAHIgHdDBgAB90M9gYAAt0MAyIDAAQiFgAC3QwHIgHdDBgABiIB3QwZAAbdDJgHAAgiGAAC3QwFIgHdDBoABd0MsB8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUMDgAFHAYAAR0EHAEdAd0MDgAFHAYAAd0MAxwCHQ8ABRwHAAIdARwBHQHdDA8ABRwHAAHVDAIdAfoJEAAFHAcAAt0MAR0RAAEdBBwJAAHdDBEAAR0EHBsAAd0MBBwcAAMcAR0cAAMcAR0cAAMcAd0MHAABHQIcHQABHQIcHQAB3QwCHB4AAh0eAAEdAdUMHgAB+gkB3QwaAAHdDAccAfoJAgAJHALVDAH6CQoABxwDAAHVDAgcAR0B3QwLAAccAwACHQccAd0MDAAHHAMAAd0MAR0HHA0ABxwEAAHdDAYcAR0NAAccBQAGHAEdDQAHHAUABhwB3QwNAAccBQAGHA4ABxwFAAEdBRwOAAccBQABHQUcDgAHHAUAAfoJBRwOAAccBgAEHAEdDgAHHAYABBwBHQ4AAR0FHAEdBgAEHAHdDA4AAR0FHAHVDAYAAh0BHAEdDwAB3QwFHAHdDAYAAx0B1QwQAAUcBwAC3QwBHQHdDBAABRwJAAHdDBEABRwbAAUcGwAFHBsABRwbAAUcGwABHQQcGwABHQMcAR0bAAHdDAMcAR0cAAMcAd0MHAADHB0AAdUMAhwdAAEdAhwdAAHdDAEdARweAAHVDAEcGgAB+gkHHAQAAdUMBhwCHQwABxwEAAH6CQYcAR0B3QwMAAccBQABHQUcAfoJDQAHHAUAAdUMBRwOAAccBQAB3QwEHAHVDA4ABxwGAAMcAh0OAAccBgADHAEdAd0MDgAHHAYAAxwB3QwPAAccBgABHQIcEAAHHAYAAx0QAAccBgAB3QwB1QwBHRAAAR0FHAEdBwAB+gkB3QwQAAEdBRwBHRkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAh0CHAEdGwAB+gkBHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHR4AAh0eAAHdDAH6CRsABxwFAAHdDAHVDAMcAR0B3QwB+gkMAAccBgABHQIcAR0B3QwOAAccBgAB3QwCHAEdDwAHHAcAAhwB3QwPAAEdBRwBHQcAAh0QAAEdBRwB1QwHAAIdEAAB3QwFHAHdDAcAAt0MEQAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAxwdAAMcHQABHQEcAdUMHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MnAEABhwaAAEdBRwaAAEdBRwaAAHdDAUcGwAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAEdARwBHR0AAdUMARwBHR0AAd0MAR0B3QweAAEdHwAB3QyW3AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }]),
          ruinSnowMedium1: MU("ruinSnowMedium1", {
            x: 13,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }]),
          ruinSnowMedium2: MU("ruinSnowMedium2", {
            x: 34,
            y: 21,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("gIACAA==")
          }]),
          ruinSnowSmall1: MU("ruinSnowSmall1", {
            x: 12,
            y: 7,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0MAwIC3QwEAgHdDBYAAt0MAQIB3QwBzwEBAgPdDBcAAd8MAgABzwUB0QwBzQUeAAHRBZoHAAHdDAUCAd0MAwIB3QwWAAPdDAKMBQLdDAECAd0MGQAB3wwBzwUBjAUBzQUeAAHRBZsHAAHdDAICAd0MAQIB3QwCAgHdDBgAA90MAYwFAd0MAQIB3QwcAAHOBQIAAd8MtwcAAiIH3QwaAAXdDBwAAd8MuwcAAYwFAQABIgXdDAIAAYwFFQABIwkAASMVAAGBAQkAAYEBFQABhgEfAAHeDIAHAAEiBgACIvWnAQA=")
          }]),
          ruinSnowSmall2: MU("ruinSnowSmall2", {
            x: 14,
            y: 19,
            z: 14
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C1QwBHQLdDJUHAAHdDAEdCRwBHQHdDBQAAR0B1QwHHAEdAfoJFQAB3QwFHQHVDAMdFwAB3QwBHQHVDAQdAdUMAd0MGAAB+gkC3QwDHAHdDAHfDPUGAAHdDAEdCRwBHQHdDBQAAh0HHAIdFQAB3QwCHQHVDAIdAdUMAx0B3QwVAAHfDAHdDAcdAd0MGAAD3QwDHAHdDBsAAd8MAxwB3wwdAAHPAbgGAAEdAdUMCRwB1QwB3QwTAAHdDAHVDAkcAR0VAAHdDAHVDAgdAd0MFgAEHQLVDAMdFwAD3QwEHAHVDAH6CRgAAd8MAQAEHAHdDBsAARwB3gwBHAHeDBwAAhwB3gwBHRwAAR0B3gwBHAHeDBwAAR0BHAHeDAHVDBwAAd0MAd4MAdUMAR0dAAIdAd0MHQABHQHdDB4AAd0M2QQAAh0JHAEdAd0MEwAB3QwBHQkcAR0VAAHdDAQdAdUMBB0B3QwWAALVDAUdAtUMAd8MFgAD3QwFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwACHAHMAQEcHAACHAIdHAACHAIdHAABHAEdAt0MHAACHR4AAR0B+gkeAAHdDJoEAAEdAdUMCRwBHQHdDBMAAd0MAR0JHAEdFQAB3QwFHQHVDAMdAd0MFgAC1QwCHQHVDAQdFwAB+gkC3QwFHAHdDBkAAd8MBRwbAAUcGwAEHAEdGwAEHAHVDBsABBwB3QwbAAEcAR0BHAEdHAABHAMdHAABHQHdDAEdAd0MHAABHQEAAd0MHQAB3Qy6BAABHQHVDAkcAR0B3QwTAAHdDAEdAdUMBxwCHQHfDBQAAd0MAR0B1QwBHQHVDAUdAd0MFQAB3wwB3QwDHQPVDAEdAd0MGAAC3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAABHQEcAh0cAAEdARwBHQHdDBwAAfoJAR0B3QweAAEdHwAB3Qy5BAAB1QwBHQkcAdUMAd0MEwAB+gkBHQHVDAccAtUMFQAB3QwJHQH6CRYAAd0MBx0B3QwYAALdDAHVDAMcAR0B3wwYAAHfDAEAAdUMAxwB3QwbAAHdDAEdARwBHR0AAh0B1QwdAAHdDAHVDAHdDB4AAfoJ2AUAAd0MAdUMCRwBHQHdDBQAAd0MAh0EHAQdFgADHQLVDAQdAd0MFgAB+gkB3QwEHQPdDBkAAt0MAvoJAQAB3wz2BgAC3QwBHQccAh0B3QwVAAcdAdUMAR0B3QwWAAHdDAMdAtUMAh0B+gkYAAHdDAH6CQXdDBwAAd8M+QYAA90MCB0C3QwWAAHdDAIdBd0MGQAC3Qy5lwEA")
          }]),
          ruinSnowSmall3: MU("ruinSnowSmall3", {
            x: 13,
            y: 14,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIBHQMCAh0B3QwWAAEdAdUMAR0B3QwBgQEBHQECAt0MFwABiAEBzQEEAAGIARkAAYEBBQABiAEZAAGBAQUAAYgBGQABhgEFAAGGARkAAYgBAYEBAwABgQEBiAEZAAGBAQUAAYgB9wUAAd0MAdUMAQIB1QwDAgEdAQIBHQHVDAEdFQAB1QwBAgEdAwIBHQECAh0B3QwVAAHdDAEdAd0MA+MHAd0MAR0B3QwB+gmXAQABiAEFAAGBAZcGAAHdDAcCAdUMAQICHRUAAR0GAgEdAQIBHQHdDBUAAR0B1QwF4wcB3QwBHQHdDBYAAYEBfwABiAEHAAGBAZYGAAHdDAcCAR0BAgEdAd0MFQABHQYCAdUMAQIBHRYAAR0B1QwC4wcB0QwC4wcB3QwBAgHdDBYAAYgBBwABgQEXAAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGIAQcAAYEBFwABiAEHAAGBAfYFAAHdDAECAR0HAgEdAd0MFQACHQcCAd0MFgAB1QwB3QwF4wcCHZcBAAGIAQcAAYEBlgYAAd0MAdUMBwICHRYAAd0MBwIB3QwB+gkXAAIdA+MHAdUMAR2ZAQABgQEFAAGBAZcGAAHdDAIdAQIBHQECAdUMAgIB3QwXAAH6CQHdDAECAR0BAgEdAQIBHRkAAh0B3QwBHQHdDAHVDAEdGQABiAEFAAGBARkAAYgBBQABgQEZAAGIAQUAAYEBGQABhgECAAGBAQIAAYYBGQACgQEBAAHPAQEAAYEBAYgBGQABgQEFAAGIAfgFAAMdAdUMAR0B1QwBHQHdDBgAAt0MBB0B3QwbAAHdDAMdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGIAQKBAR4AAYgB/QUAAd0MAx0B3QwcAAHVDAH6CQHdDB0AAfoJu58BAA==")
          }]),
          ruinSnowSmall4: MU("ruinSnowSmall4", {
            x: 11,
            y: 9,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXVBgAB3QwBHQHVDAMdAdUMAhwBHQEcAR0VAAHVDAIdAd0MAtUMAR0B1QwCHQHVDBUAA90MAYwFAt0MAdUMAR0BjAUBHQHdDBcAAc8FAYwFAc0FAd8MAt0MAYwFAd0MGQAB0QUDAAHVDAGMBQHVDB8AAdMF1QYAAd0MBB0B1QwBHQIcAdUMARwBHRUAAd0MAh0B3QwFHQHVDAEdFgAC3QwBzQEC3QwCHQHdDAEdAd0MFwABzwUB0QwBzQUBAALdDAECAd0MGQAB0QUDAAEdAYwFAR0fAAHTBdUGAAHdDAYdBBwB1QwVAAHdDAHVDAEdAd0MBx0VAAHfDALdDAGMBQLdDAHVDAEdAdUMAR0B3QwXAAHPBQGMBQHNBQEABN0MAd8MGAAB0QUEAAEd9wYABB0B1QwBHQQcAdUMFQAB3QwBHQHVDAYdAdUMAR0WAAXdDAQdAd0MGAABzgUBAAHfDATdDB0AAd8M+QYAAR0B1QwIHRYAAt0MBB0B1QwCHQHdDBgAB90MuAcAAdUMAR0C1QwEHQEiFwAI3QwBIhgAAd8MAgAB3wwDAAEcHwABHJkHAAXdDAEiHwABIh8AASK1rwEA")
          }]),
          ruinStoneLarge1: MU("ruinStoneLarge1", {
            x: 26,
            y: 33,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("gIACAA==")
          }]),
          ruinStoneLarge2: MU("ruinStoneLarge2", {
            x: 38,
            y: 31,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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AAEjBgABHQGBAQEAAdwBAQABgQEGAgGBAQESAhgCEgGBAQYAAdwBBwABHQGBAQHcAQEAAYEBBgIBgQEFAAGBAQ8AAR0B3AEBAAGBAQYCAYEBBQABgQEQAAEdAoEBBgIBgQEFAAGBAREAAR0BiAEFEgECAYEBAQABGAISAQABgQETAAHdAQMAAaAIAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQGBAQEAAYgBA4EBAhICGAESAYEBGQABgQEFAAGBARkAAYEBBQABgQEZAAGIAQUAAYEBGQABgQEBAAESAQABEgEAAYcBGQABhwEFAAGHARkAAYEBBQABhwEZAAGIAQUAAYEBGQABhwECEgEAAhIBgQEZAAGBAQEwAgABiAEBAAGBARkAAYEBAogBAwABiAHGAQABAgEAAQIBAAYCAQAKAgIAAQIIAAGzBwuBAQEjAwIBgQECAgEjBIEBAbMHASMGAAEcBQIBgQEFAgEjARwDgQECHAEjAYEBAwABgQEBIwYAAR0FAgGBAQUdASMCgQEBHAOBAQEjAYEBAwABgQEBIwYAAYcBBQIBHAQAAdwBAbMHAYEBAYgBAoEBAYgBAYEBASMCgQEBAAGBAQGHAQEjBgABgQEFAgEdBAAB3AEBHQKIAQGBAQGIAQKBAQEjAYcBAYEBASMCgQEBIwYAA4EBAQABiAECgQEEAAHcAQGIAQaBAQEjA4cBAoEBASMGAAEjBgABHQMAAdwBAYEBBgIBgQEChwEDgQEBIwYAAYEBBwABHQIAAdwBARwGAgWBAQGIAQEjDwABHQEAAdwBAYEBBgICgQECiAECgQEBIxEAAdwBAYEBBgIGgQEBIxEAAR0BgQEDEgEYARIBAgaBAQEjEQAB3gEB3QEFAAOBAQGIAQGABAGIAQGBAQEjEgAB3QEFAAGBAQGIAQKBAQGIBAGIAQGBAQEjEgAB3QEFAAGIAQOBAQEjAoEBASMSAAHdAQOBAQEAAoEBASMFgQEBIxIAAd4BBgABIwGzBwMAAYcBASMZAAEjAYcBAwABhwEBIxkAASMBhwEBgQEBAAKBAQEjGQABIwGBAQGIAQEjAoEBASMZAAEjAoEBAYgBAYcBAYEBASMZAAEjA4EBAYcBAYEBASMZAAEjAYEBAYgBAYcBAogBASMZAAEjAYcBBIEBASMZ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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEBhwEcAAKBAQKHARwAAYEBAocBAR0cAAKBAQGzBx0AA4EBHQABhwECgQEdAAOBAR0AA4EBHQABgQEBiAEBgQEdAAOBAR0AAYEBAocBHQABgQEBhwEBgQEdAAKIAQGBAR0AAYcBAYEBAYgBHQABhwEBgQEBiAEdAAGHAQIjHgAChwEeAAGBAQGIAR4AAYgBAYEBHgACgQEBZBwAAYcBAYgBAoEBHwABI74CAAECHQAEgQEcAAOBAQGHARwAA4EBAYcBHAAEgQEcAAOBAQGzBxwABIEBHAADgQEBiAEcAAOBAQGIARwABIEBHAADgQEBiAEcAASBARwABIEBHAADgQEBhwEcAAGBAQKIAQGHARwAAYcBAYgBAYEBAYcBHAABiAEBgQEBAAEjHwABgQEfAAGHAR8AAYgBHwABgQEcAAGIAQGHAQGIAQGBAd4CAAICHAAEgQEcAASBARwAA4EBAYcBHAAEgQEcAASBARwABIEBHAAEgQEcAAOBAQGIARwABIEBHAADgQEdAASBARwAA4EBAYgBHAAEgQEcAAGBAQKIAQGBARwAARwBiAEeAAGHAQGIAZ4BAAGBAQGIAd4CAAECAQACAhwABIEBHAAEgQEcAAOBAR0AA4EBHQADgQEdAAKBAQGIAR0AA4EBHQAEgQEcAASBARwABIEBHAAEgQEcAAKBAQISHAABgQEBiAEeAAGHAQGIAR4AAYgBAYEBvgEAAYgB4QIAAQIdAAOBAQECHAACgQEBAgEdHAADgQEdAAKBAR4AAoEBHgACgQEeAAOBAR0ABIEBHAADgQEdAASBARwAA4EBAYgBHAACEgEYARIcAAGBAQGIAR4AARwBgQHeAQABiAHfAgABAgEAAgIcAAKBAQECAbMHHAABgQECAh0AAoEBAQIdAAKBAR4AAoEBHgACgQEeAAOBAR0AA4EBHQADgQEBiAEcAASBARwABIEBHAACEgEYARIcAAKBAf4BAAGBAd8CAAECAQACAhwAAYEBAgIBswccAAGBAQECAR0dAAGBAQGzBx4AAQIfAAGBAR8AAoEBHgABgQEBiAEBgQEdAAOBAQGIARwABIEBHAAEgQEcAASBARwAARIBGAISHAADnQjeBAACAh0AAYEBAQIBswcdAAGBAQGzBx4AAQIfAAEdPwABgQEfAAGBAR8AAYEBAYgBHgABiAEDgQEcAAOBAQGIARwAA4EBAYgBHAACEgEYARIcAAGdCN8EAAICHgACAgGzBx0AAQIBswceAAEdXwABgQG/AQABGAIS/QQAAwIdAAICAbMHHQACswe+AgABEv8EAAICHgACswfeDwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEBhwEBHAGHAQEjAWQFAAKHAQSBAQGIAQsAAd0BASMBgQEBhwEBiAEChwEBIwYAAYcBBoEBCwAB3QEBIwSBAQGIAQEjBgABHQaBAQsAAd0BASMFgQEBIwcAAYEBAYgBAYcBAoEBAYgBCwAB3QEBIwEABIEBASMIAAKHAQOBAQwAASMCAAQjCAABhwECEgEYAQACEgoAASMDAAGBAQEAASMIAAGIARAAASMFAAEjCAABiAEVAAIfCAABgQEeAAFkASMeAAFkAYEBHgABZAGHAR4AAWQBgQEfAAKBAR4AAoEBAogB0wIAAQIJAAMCDgAB3AEBAAHcAQEAAYcBAR0IAAFkAYEBArMHDgAB3AEBAALcAQGBAQGHAQcAAWQDgQEBswcNAALcAQEAAdwBCgABswcDgQEOAALcAQEAAdwBAWQJAAKzBwKBAQ4AAtwBAQAB3AEKAAGzBwGBAQGIAQGBAQ4AAtwBAQAB3AEKAAKHAQOBAQGIAQwAAtwBAQAB3AEKAAGHAQGBAQGHAQOBAQwAAtwBAQAC3AEBAAFkBwABhwEFgQEMAALcAQEAAtwBCgAEgQEBiAEMAALcAQEAAtwBCgAEhwEBgQEMAAHcAQIAAtwBCwABhwEDgQEPAALcAQsAAYcBAhIBGAESGgABZAGBAR4AAWQBhwEfAAGHAR8AASMeAAFkAYEBHwABgQEfAAGIAR4AAoEBgAMAAwIaAAJkAQABgQEBswcBgQERAAFkCQACZAKBAR4AAYEBAYcBHAABZAEAAocBHgABgQEBiAEdAAFkAoEBHgABHQGBAQGIAR0AAogBAYEBGwABhwEDgQEdAAFkAocBHgACgQEeAAKBAQESHQABhwEBgQEeAAGBAQGHAR4AAoEBHgACIx4AAocBHgABiAEBhwEeAAKIAbIDAAFkCAABZAQAAYcBGwABZAEAAWQBAAGzBx8AAbMHHwABgQEfAAEcHgABgQEfAAGBAT4AAWQfAAFkQQABhwEfAAGBAR8AAYcBHwABgQEfAAEjHwABhwEfAAGBAaPjAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }]),
          ruinStoneLarge3: MU("ruinStoneLarge3", {
            x: 38,
            y: 39,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEfAAGHAR4AAocBHQACgQEBhwEdAAKBAQGIAQGBARwABIEBHAACgQEBiAEBgQEcAAKBAQEfAYEBHAAEgQEcAAKBAQGIAQGBARwAAoEBAYgBARwcAAOBAQEcHAABiAECgQEBIxwAAogBARwdAAGIAQGBAQEcHQADgQEdAAKBAQGIAR0AAYEBAogBHQACiAEBHB0AAYEBAYgBARwdAAIKARwfAAGIAR8AAYEBHwABiAEfAAGIAR4AAYYBAYgBHQABHwKIAR0AAYEBAYgBAeQHHgACAh0AARkBHAGHAR4AARwfAAEcHwABhwEfAAGHAR8AAYcBHwABgQEgAAGIAR8AARwfAAGBAR8AAYEBHwABiAEfAAGIAR8AAYgBHwABgQEfAAEcHwABgQEfAAFtHwABgQEfAAGBAR8AAYgBHwABgQEdAAITARwfAAEKnwEAAYYBHwABgQEfAAGBAR0AAQIfAAEZAocBXgABhwEfAAGHAR8AAYEBQAABiAEfAAGIAR8AARwfAAGBAR8AAYEBAWQeAAGIAR0AAhIBgQEfAAGBAR8AAYEBHwABbR8AAeIHHwABbR8AAYEBHwABgQEfAAEcHQACEwGBAR8AAQq/AQABHx8AAYEBHQABAgGsAR4AARkChwEeAAGHAQHbAR4AAYcBAdsBHgABhwEB2wEeAAGIAQHbAX8AAYgBHwABiAEfAAHiBx8AAeIHIAABZBwAARgBEgGBAQFkHAABgQEBLwEcHQABgQEBAAFtHQABgQEBAAHiBx0AAYEBAQAB4gcdAAGBAQEAAeIHHQABgQEBAAFtHQABgQEBAAGIAR0AAYEBAQABgQEdAAEZARMBgQEfAAEKXQABYx8AAWMfAAFjHwABYyEAAYYBHwABAh0AARkChwFeAAEcAdsBnwEAAYgBHwABgQEfAAGBAR8AAYEBHwABgQEdAAISAYEBHwABgQEfAAGBAR8AAW0fAAHiBx8AAW0fAAGIAR8AAYgBHwABiAEdAAIZAYEBHwABCr8BAAEfHwABgQEfAAECHQABEwGBAQGHAR4AAYcBAdsBHgABgQEB2wEeAAGIAQHbAR4AAYEBAdsBXwABHB8AAYgBHwABiAEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAW0fAAGIAR8AAYgBHwABiAEfAAGBAR0AAhkBgQEfAAEKnwEAAYYBHwABgQEfAAGBAR8AAgIcAAKBAQIcHQAChwEBHB0AA4cBHgABhwEfAAGBAR0AAdsBAQABgQEdAAHbAQEAAYEBAYgBHAACgQECiAEcAAKBAQKIARwAA4EBAYgBHAACgQEBHwGBARwABIEBHAAEgQEcAASBARwABIEBHAABiAECgQEBIxwAA4gBHQADiAEdAAKBAQGIAR0AAoEBAYgBHQABgQEBHAGBAR0AARwBgQEBHB0AAoEBARwdAAIKAYEBHwABgQEfAAGBAR8AAYEBHwABHB4AAYYBARwdAAEfAoEBHQACgQEB5Ac9AAOHAQEcfAAB2wEfAAHbAR8AAdsBIQABiAEfAAEcHwABgQEfAAGBAR8AARwfAAEcHwABHB8AARwfAAEjnQQAAYcBARwBswfdBwABAh8AAYcB/wcAAYcBHwAB3gEfAAHeAZ8HAAECHwABhwEB2wEeAAEcAdsBHgABswcfAAEcHwABhwEfAAGHAR8AAYcBHwABiAEfAAGIAR8AAYEB3wUAAbMHAdsB3icA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, hU.d)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcfAAHkB5wDAAMCAQACAgEAAgIVAAeHAQEcAYEBAYcBARwVAAGHAQEcAoEBAocBARwBgQEDHBUAC7MHFQADgQECcAHuBwJwAYcBAhwVAAOHAQFvAeUHAe4HAeUHAW8BgQEBhwEBHBUAA4cBAW8B5QcB7gcB5QcBbwOHARUAA4cBAW8B5QcB7gcB5QcBbwGBAQKHARUAA4EBAW8B5QcB7gcB5QcBbwKBAQGHARUAARwCgQEBbwHlBwHuBwHlBwFvA4EBFQABHAKBAQFvAeUHAe4HAeUHAW8DhwEVAAGBAQIfAXAB5QcB7gcB5QcBcAIfAYcBFQADgQEBhgEBcAHuBwFwAYYBA4cBFwACgQEBHwHuBwEfBIEBGAACgQEBhgEFgQEZAASBAQEaAbMHASMaAAKBAQEaAQAB5AcbAAGBAQEaHgABswcfAAHkB5sDAAICAQABAgEAAQIBAAECFwABswcBhwECswcBHAKzBwEcAbMHARwWAAHdAQGHAQcAARwB2wEWAAGzBwcAAbMHAdsBFQAB3QEBhwEHAAGHAQHbARUAAd0BAYcBBwABhwEXAAGHAQHcAQYAAYcBFwABhwEB3AEEAALcAQGHARcAAYcBAdwBBAAC3AEBgQEXAAGBAQLcAQMAAtwBAYcBFwABgQEC3AECAAPcAQGHARcAAYEBAtwBAgAD3AEBhwEXAAGBAQPcAQEAA9wBAYcBGAABFAXcAQEUAYcBGQABFAPcAQEUAVgBgQEaAAEUAdwBARQBUAEUASMaAAFYARQBWAEaHQABUAEUHgAB5AfbAwAC3AEFAALcARcAAdwBBwAB3AEXAAHcAQcAAdwBFwAB3AEHAAHcARcAAdwBHwAB3AEfAAHcAQIAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AFfAAHcAR8AAdwBjOQBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, hU.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, hU.d)("gIACAA==")
          }]),
          ruinStoneMedium1: MU("ruinStoneMedium1", {
            x: 11,
            y: 16,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQAAYgBArMHARwCIgKzBwEiARwBIgEcFAABgQECHAGzBwEiARwBswcBHAEiAbMHARwBswcUAAGBAQEiARwCIgGzBwIcASIBswcCHBQAAYEBBSIBHAIiAhwVAAGIAQMAARwCIgGzBwMiHgACIvcFAAciAQICAAICEQABHQwiArMHEQABswcLIgEcAR0TAAEdCiIBHBQACyIBHBQADCIUAAEiARwBIgEECCIYAAEcASICBAQiHAABHAEEASL1BQAJIhYAAbMHBSIDswcEIgGzBxIAAR0FIgOzBwQiAR0SAAGzBwUiArMHARwEIgEdEgABHAUiARwBswcBHAMiAR0TAAIiAQQDIgIcAbMHAyIBHBYAAiIBswcBIgEcBSIZAAciHAABHAEEAiLyBQALIgEAAwIRAAGHAQQiAbMHAYgBA7MHAYEBAyIBiAERAAGHAQQiAbMHAYgBArMHAQABiAEDIgGIAREAAR0EIgGzBwGIAQMAAYgBAyIBiAERAAGBAQUiAYEBAwABgQEDIgGIAREAAYgBAiICBAGzBwGBAQMAAYgBAyIBiAERAAGIAQUAAYEBAwABgQEDIgGBAREAAYEBBQABiAEDAAGBAQMiAYEBFwABiAEDAAGHAQMiAYgBGwABhwECHAEiAYcBGwABiAEDAAGHARsAAYEBAwABhwEbAAGIAQMAAYcBHwABhwHSBAABAgIAAgICAAMiFQABswcDIgGBAQGzBwQAArMHAiIBHREAAR0DIgYAA7MHASIBswcRAAEdAyIBiAEGAAEcAiIBHREAASIBBAGzBwEiAYcBBgABswcBIgEcFgABhwEGAAEcASIBswcWAAGIAQYAAiIBHB0AAiIBHB0AAyIcAAGHAQEiAbMHASIBhwEbAAGHAQMAAYcBOwABgQEjAAGHAdAEAAICAgABAgEAAQICAAMiAQITAAGzBwUiAYgBBAACswcCIgGzBxEAAR0DIgHPAQGIAQQAArMHAiIBHREAAbMHBCIBgQEFAAGzBwIiAbMHEQAEIgEAAYcBBQABHAEiAR0dAAEcASIBHB0AARwCIh0AAyIdAAMiHQABIgHRDAEiHAABhwEDAAGBAbAFAAICAQACAgEAAgIBAAMiBAIQAAEdBiIBswcDAAWzBxAAArMHBiIEAAOzBwEdEQABHQEiAQQBswcBHAYAAbMHARwBswcSAAEiARwKAAEcAR0eAAGzBwEcHgACHB0AASIBHAEiHQADIhwAAYEBAyIBgQEbAAGBAQEAAc8BAQABgQGxBQABAgIAAQICAAICAyIBAgIAAS8RAAKzBwQiAYEBAiIBAAGIAQOzBwGIARIAAbMHAiIBswcBIgEcAwABhwEBAAKzBwGIARIAASIBBAEiBgABhwEDAAGIAR8AAYcBHwABhwEfAAGBAR8AAYEBGwABgQEDAAGBARsAAoEBAQABhwEBgQEbAAKBAQOHAR8AAYcBHgABgQEBiAEeAAGBAdQEAAQCAQABAgIAAbMHFwABiAEEswcCIhkAAYgBAbMHAiIcAAGHAR8AAYcBgwcAAQIfAAEiARzXrwEA")
          }]),
          ruinStoneMedium10: MU("ruinStoneMedium10", {
            x: 13,
            y: 30,
            z: 28
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }]),
          ruinStoneMedium11: MU("ruinStoneMedium11", {
            x: 11,
            y: 20,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwBgQEBHAGBAQEdAhwBHQGBAQEcAR0BHAKBAQEdARwBHQGIAQEdARwBHQcAAYEBAxwCgQEBHQEcAQABHAKBAQIdAgABgQEBHQEcAh0BgQEBHAIdCAACgQEBHQIcAYEBAR0DgQEBHAGBAQEcAYEBAxwBgQEBHAGIAQEcAR0BAAHbAQoAAYEBAR0DgQECHQEAAYEBARwBgQEBHAGBAQEAAR0BHAEAARwBgQECAAHbAQkAAYEBARwBiAEBHAHeAQGBAQEcAYEBAR0BgQECHAGBAQIdAYEBAR0BHAEdARwCAAHbAQsAAYEBARwBgQECAAEdAYEBAQABiAEBgQEBiAEBHQGBAQEAAYgBAYEBAYgBAoEBARwB2wEMAAEcBIEBAYgBAoEBARwFgQEBHAGIAQEcAYEBAYgBCwAEiAEBHAiBAQEcA4gBAoEBAYgBCwABiAEBgQEBHAKBAQGIAQiBAQKIAQEcAYEBAogBAYEBCwADgQEBiAEDgQEBiAEDgQEBiAEHgQEBiAECgQEKAAGBAQGIAQaBAQEAAYEBAYgBAoEBAYgBAoEBAYgBA4EBAQABgQEKAAiBAQGIAQEABIEBAYgBBIEBAcwBDAABiAEBgQEBiAECgQEBiAECgQEBAAmBARAAB4EBAQACgQECAAaBAQ8AAYEBAogBAoEBBgADgQEBiAEEgQENAAGIAQEAAYEBAQABgQEGAAGBAQEAAYgBAQABgQEBAAGBAcwDAAECAgABAgwAAgINAAJCAQACQgwAAkIBAAJCCgABQgE/AUIBOwFCAQAC3AECAAEzBgABQgE7AUIBPwFCCwABQgE7AkIBAALcAQEAAVQCMwUAAkIBOwFCCwABQgE7AUIBOwEzAUIC3AECVAIzAVQDAAFCATMBOwFCATsBQgsAAkIDMwFCAdwBAlQCMwJUAQABQgMzAUIB3AEBQg0AAUIDMwFCAlQCMwJUAUIDMwFCAQAC3AEKAAQMAUICMwFCAlQCMwJUAUIBMwEvAUICDALcAQoAAoMBAQACgwEDQgJUAjMBvQcB3AEDQgWDAQoABwwBGgJUATMBvQcBAAHcAQEaBwwKAAaBAQEaAQwCVAIzAQAB3AEBDAEaA4EBA4gBCgAGVAEMARQCVAHNAQEzAVQB3AEBFAEMBFQBAAFUDAAGFAJUAjMCVAYUDwAFVAYfBVQXAAKBARwAAYEBAVQCFAFUAYEBGQABgQEGAAGIAfIDAAEUBAACFAEAARQBAAQUAQACFBoAAtwBBgAB3AENAAHcAQkAAtwBBgAC3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBFAAB3AEJAALcARQAAdwBCQAC3AEyAAGBAUEAAYgBIAABiAEgAAGIASAAAYEBBAACgQEaAAOBAQFUAhQBVAKBAQGIARcAAYgBAwAB0QwBAAHdAQGBAfEDAAEcAQABHAcAARwBAAIcAQACHAEAAhwWAAHRDJYCAAGIASAAAYgBIAABgQEgAAGBASAAAYgBBAACgQEEAAGIARUAAoEBAYgBAVQCFAEAAYgBAYEBAYgBFwABgQEFAAHdAQGBAfUDAAECAgABAgYAAQIVAAFUAgABgwEBvQcDAAGDAQEAAYMBAb0HAYMBAVQB2wERAAGBAQgAARwBAAGBAQEAARwB2wEQAAHdAQGBAQgAAdwBAwABgQEB2wEQAAHdAQEcCAAB3AEDAAGIAQHbARAAAd0BARwIAAHcAQMAARwB2wEQAAHdAQEcCAAB3AEVAAHdAQGIAQgAAdwBAwABiAERAAHdAQGIAQgAAdwBAwABiAEOAAGBAQIAAd0BAYgBCAAB3AEDAAGBAQ4AASMBgQEBAAHdAQGBAQgAAdwBAwABgQEPAAEjAYEBAd0BAYEBCAAB3AEDAAGBARAAASMCgQEIAAHcAQMAAoEBEAABIwGBAQgAAdwBAwABgQEBIxEAASMBgQEEAAKBAQEAAdwBAgABgQEBIxMAASMCgQEBiAEBVAEvARQBVAHcAQKBAQEjFQABIwGIAQUAAd0BAYEBASOfBAAB3AEfAALcAR8AAdwBEAAB3AEOAAHcARAAAdwBDgAB3AEQAALcAQ0AAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEQAB3AEBAAHcAQsAAdwBHwAB3AEfAAHcARkAAoEBBAAB3AEWAAGBAQGIAQFUAc8BARQBVAGIAQGBAR4AAd0BAYEBmwUAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBAYEBHAABgQEBAAIUAVQBiAEBgQEfAAGBAbsHAAKBAR0AAVQCFAFUAoEBHwABgQG7BwACgQEgAAFUj7QBAA==")
          }]),
          ruinStoneMedium2: MU("ruinStoneMedium2", {
            x: 19,
            y: 15,
            z: 19
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }]),
          ruinStoneMedium3: MU("ruinStoneMedium3", {
            x: 16,
            y: 18,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }]),
          ruinStoneMedium4: MU("ruinStoneMedium4", {
            x: 20,
            y: 15,
            z: 23
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }]),
          ruinStoneMedium5: MU("ruinStoneMedium5", {
            x: 16,
            y: 24,
            z: 18
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }]),
          ruinStoneMedium6: MU("ruinStoneMedium6", {
            x: 21,
            y: 15,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }]),
          ruinStoneMedium7: MU("ruinStoneMedium7", {
            x: 16,
            y: 23,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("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")
          }]),
          ruinStoneMedium8: MU("ruinStoneMedium8", {
            x: 14,
            y: 18,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB1QgeAAHeAQHWCBwAAbMHAQAB3gEdAAGzBwEAAd4BHQABHQEAAhwcAAEdAQACHBwAAR0BAAKzBxwAAR0BAAIdHAABswcBAAIdHgACHfsEAAcCGAABZAciGQABgQEFIgGBARsAAd0BAhwcAAGzBwEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABswcBAAIdHAABHQEAAh0cAAGzBwEAAh0eAAIdHQAEHBwAAxwdAAIcnAQAAQICAAMCGgABhwEFIgGHARoABSIbAAGzBwEAAhwcAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwBzAEBAAEcugQAAQICAAMCGgAGIhoAAYgBAc4BAyIBBBsAAbMHAcwBAgABlgEbAAEdAdsBHgABHQHbAR4AAR0B2wEeAAGzBwEvArMHHAABHQHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwCAAEcugQAAQIBAAECAQABAhsAAYgBBSIbAAECAyIBBBsAAbMHAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHNoEAAICAQABAgEAAQIaAAYiGgABgQEFIhwAAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAEdAd0BArMHHAABHQHdAQKzBxwAAR0B3QECswccAAGzBwHdAQIdHAABHQHdAQIdHAABswcB3QECHR4AAh0dAAQcHgACHL0EAAICGgABZAGBAQUiAYcBGgABBAEiAQQBIgEEGwAB3AEfAAHcAR8AAbMHHwABswcfAAEdAQACHBwAAR0BAAIcHAABHQEAArMHHAABHQEAAh0cAAGzBwEAAh0eAAId/QQABQIZAAciGQABgQEBIgIEASIBBAGIARoAAdwBAQAB0QwBAAGWARsAAdwBHwAB3AEfAAGzBx8AAbMHAQACHBwAAbMHAQACHBwAAbMHAQACswccAAGzBwEAAh0cAAGzBwEAAh0eAAId+wQAAgIBAAMCGgABiAEFIgGIARoAASIBBAMiHAABlgGgBwACAhwAASIBgQEBIgGBAQEiGwABiAEBAAGBAQEAAYEBuZcBAA==")
          }]),
          ruinStoneMedium9: MU("ruinStoneMedium9", {
            x: 14,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGBAQUAAYgBHwABgQHcBgABAgIAAQIZAAGzBwETARkDEwGBARkAAYEBAgAB0QwCAAGIARkAAeIHBQABgQEfAAGBAfoGAAICAQACAgEAAgIBAAICFAABgQEBGQQTAQACgQEDHAGBARMAARwGAAOBARYAAYEBBgABiAGZBwABzQEKAAECFAABgQECAAETARkGAAGzBxQAAYEBHwABiAEfAAGIAR8AAYEBHwABgQHABgADAh0AAbMHAYEBARMHAAGBARUAAYEBARwIAAEcFQABHAGHAR4AAoEBHgABiAEBgQEfAAGBAcAGAAECBQABAgEAAQIXAAGHAQUAARMBGQGzBxYAAWQBgQEHAAGHARYAAZYBARwfAAGBAf8GAAMCAwADAhcAAYEBARkBEwEAAxMBGQGzBxcAAR0HAAGIARcAAYEBnwcABAICAAMCFwABswcFEwEZARMBswcXAAEdBAAB0QwCAAEcHwABgQGaBwAFAhgAAYcBAgAFEwGHAR4AAaAIARwfAAGBAR8AAYgB9wYAAQICAAICAgACAhcAAYcBAgACEwEZAhMBswccAAGkAQEAAc4BAYEBHwABgQEfAAGBAfcGAAQCAQACAgEAAQIXAAGzBwGHAQOzBwEdAbMHAh0ZAAGBAQMdAocBAR0ZAAGBAQGIAQGBAQLiBwEdARwbAAGBAQGIAQOBAR0AAoEBAYgB+wYAAmQfAAGWAbaXAQA=")
          }]),
          ruinStoneSmall1: MU("ruinStoneSmall1", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHRDAMAAYgBFgABZAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQYAAWQBhwEXAAGBAQcAAYcBtwYAAbMHAR0F6AcBHAGzBxUAAmRIAAFkHwABZBcAAYEBBgABZAGHAR8AAWS4BgACHQPoBwEdAbMHmQEAAYcBBQABgQEBZB4AAWS5BgABAgGzBwEAAR0BHAEdGgABiAECAAHPAQIAAYgBGQABgQEFAAGIARkAAYEBBQABiAEZAAGGAQUAAYYBGQAChwEDAAKBARkAAYcBBQABgQG7BgABswcBAgEdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGHAQGBAdmuAQA=")
          }]),
          ruinStoneSmall2: MU("ruinStoneSmall2", {
            x: 11,
            y: 8,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8BAgIBswcZAAGzBwMdAbMHAYgBAmQZAAGzBwEcAiIBiAEdAAEingcAArMHAQACAhkAAbMHAYgBAdEMAgABHQGIAQFkGAABswcBiAEDAAGzBwGBAQFkGQABgQEDAAEiAYcBGgABhgEEAAGHARoAAYcB3wYAArMHAgABswcBAhgAAWQBswcBzQEEAAEiAmQXAAEcBQABswe5BwABAgIAAbMHGgACZAEdBQABswcYAAFkAbMHBQABHBkAASKfBwABswcBAh4AAWQCswceAAGzBwEcurcBAA==")
          }]),
          ruinStoneSmall3: MU("ruinStoneSmall3", {
            x: 12,
            y: 9,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcAAWQCswcEAAGHAQGzBxcAAWQBIgGzBwUAAbMHGQABIgUAASKYBwABAgHNAQGzBwEdAgABswcXAAJkAYEBARwFAAGzBxgAAYEBBgABIhgAAYgBBgABIhgAAYYBBgABIhgAAocBHwABhwHABgABswcCAAGzBwEdAQIXAAFkAbMHAdEMBQACHRcAASIHAAEiFwABIgcAASKZBwACAgIAAbMHAQIYAAFkArMHARwDAAEcAbMHGAABHAEiBQABswcfAAEimAcAAwIDAAGzBwECGAAChwEBgQEEAAGHARkAAocBBAABiAEfAAGBAR8AAYYB/wYAAS4eAAGIAQGHAV8AAYcB9K4BAA==")
          }]),
          ruinStoneSmall4: MU("ruinStoneSmall4", {
            x: 9,
            y: 10,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMHAWQdAAHOAQEiHwABIpwHAAEuAQACAhwAAbMHAh0BHBwAARwBAAGzBx8AASKbzwEA")
          }]),
          ruinStoneSmall5: MU("ruinStoneSmall5", {
            x: 13,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMCAQAEAhUAAbMHAhUDDwMVAQ8BswcUAAHdAQEdAwABDwMAAc0BAQABHRQAAd0BAYEBBAABFQQAAR0UAAHdAQGBAQUAARUDAAGIARQAAd0BAYgBBgABDwIAAYEBHQACDwGIAR8AAYEBlQYAAQIBAAQCAQACAgEAAQIUAAFkARwCFQMPAhUBDwEVARwVAAGBAQMAARUFAAGBARUAAeIHBAABDwQAAeIHFQABiAEFAAEPAwABiAEcAAEPAgABgQEcAAG9BwEVAQ8BgQEfAAGBAR8AAYEB9QUAAgIBAAICAwABAhcAAR0BDwEVBA8CFQEPAR0VAAEdCQABHRUAAeIHCQAB4gcVAAGBAQkAAR0fAAGBARsABBUBgQEfAAGIAZUGAAcCAQABAhcAAbMHAw8BFQHMAQEPARUBDwEVAbMHFQABgQEBpAEBAAHeAQEAAQkEAAEdFQAB4gcCAAHeAQEAAQkEAAHiBxUAAYEBAgAB3gEBAAEJBAABgQEYAAHeAQEAAQkEAAGBARgAAd4BAQ8CFQEPARUBDwGIAR8AAYEBHwABgQH2BQACAgEAAwIBAAECAQABAhUAAbMHAQ8BFQMPARUBAAEVAQ8BswcVAAEdAQAB3QECAAGgCAQAAYEBFQABgQEBAAHdAQIAAaAIBAABgQEVAAGBAQEAAd0BBwABiAEXAAHdAQcAAYgBFwAB3QEBDwEVBA8BAAGBARkAAdEMAQABzwEDAAGBAZUGAAMCAgAFAhYAAbMHAQ8DFQEPBBUBHBUAAYEBBAABoAgEAAGzBxUAAYEBCQABHRcAAd0BBwABiAEXAAHdAQcAAYEBFwAB3QEBDwIVAg8CAAGIAR8AAYEBHwABgQH1BQABAgIABAICAAECFgABiAEDFQIPARUBAAEVAQ8BHRUAAR0JAAGIARUAAR0JAAGzBx8AAR0YAAHcAQYAAYEBGAAB3AEGAAGIAR8AAYgBlgYAAwIBAAECAwACAhYAAw8BAAEJAwABFQGzBxoAAQkEAAGzBxoAAQkEAAEdHwABHR8AAYEBHwABgQEfAAGBAR8AAYEB9gUAAQIfAAEVBwABFQGzBx8AAR0fAAGIAR8AAYEBHwABgQEfAAGBAb8GAAECHwABgQEfAAGIAR8AAYEBnwcAAQIfAAEdHwABgQG0nwEA")
          }]),
          ruinStoneSmall6: MU("ruinStoneSmall6", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, hU.d)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEBHwABgQEcAAEYAhIBgQEeAAHOAQGHAbcGAAICAgABAgEAAQIBAAICFgABswcBhwECAAEaAxQBGgEdFwABhwEB2wEEAAGgCAEAAYcBFwABgQEB2wEGAAGIAR0AAb0HAQABgQEXAAGBAQIAARIBGAESARgBEgGHAdcGAAECAgADAgEAAgIWAAGzBwGIAQEAARoDFAHOAQEUAbMHHAAB2QEBCwHPAQGIARwAAdkBAQsBAAGGARcAAYEBBQABCwEAAYEBFwABiAECAAISAd4EAhIBhwEfAAGHAbYGAAoCFgABswcBhwEDFAEaAxQBswcBZBYAAYcBBQABoAgBAAGBARcAAYcBBwABgQEXAAGBAQcAAYEBFwABgQECAAEYAxIBGAGHAdgGAAcCGQABhwEBGgIUARoBFAGBAR8AAYEBHwABgQEfAAGBARkAAYcBAQABGAESAhgBgQEZAAGHAQIAAdEMAgABgQG6BgACAgEAAQIbAAGHAQGzBwEaARQBGgKzBx4AAYEBAYgBHgABgQEBhgEeAAKBARoAAYcBAhIBGAGBAQGIARoAAYcBAwABgQG9BgACAhwAAWQBswcBhwEBswcBAAFkHQABgQEeAAHiBwGIAR0AAYEBAeIHAYEBHQABgQEBiAEBgQH+BgAC3AEeAALcAR0AA9wBHQAD3AEdAAPcAdmuAQA=")
          }])
        };
        var VU = aU(4822);

        function bU(UU, pU, aU) {
          const EU = new sU.d;
          for (const XU of aU) {
            const UU = EU.get(XU.chunkX, XU.chunkY, XU.chunkZ);
            if (!(0, cU.I)(UU)) throw new Error(`Duplicate chunk at ${XU.chunkX}, ${XU.chunkY}, ${XU.chunkZ}`);
            EU.set(XU.chunkX, XU.chunkY, XU.chunkZ, XU.rle)
          }
          return new HU.d(UU, {
            x: 0,
            y: 0,
            z: 0
          }, pU, EU)
        }
        const CU = {
            dungeonDraugrLarge1: bU("dungeonDraugrLarge1", {
              x: 21,
              y: 14,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, hU.d)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, hU.d)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABhwaAAgcGAAIHBgABBwCHQIcGAADfwIAAx0YAAN/AQAEHRgAA38CwgIDHRgAA38FHRkAARwBHx0ABB0cAAHCAgMdHgACHR8AAR0fAAEd3AQABhwaAAgcGAAIHBgACBwYAAJ/AR8DfwEfAR0YAAJ/AYEBA38BgQEBHRgAAn8BgQEDfwGBAQEdGAACfwEfA38BHwEdGAAHHxkAAn8BHwEdHAACfwGBAQEdHAACfwGBAQEdHAABfwG9BwEfAR0cAAMfAR3cBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/GQAHfwEdGAAHfwEdGAACfwEfAxwBHxkAA38BHRwAA38BHRwAAn8BvQcBHRwAAX8CvQcBHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/GQAHfxkAB38BHRgAAX8BvRMFfwEdGAABfwHJEwEfAQACHAEfAR0YAAN/AR0cAAN/AR0cAAN/AR0cAAJ/Ab0HAR0cAAIcAR8BHdwEAAccGQAIHBgACBwYAAccAR0YAAd/GQAHfwEdGAAHfwHCAhgAB38BHRgAAn8BHAMAAR8BHRgAA38dAAN/AR0cAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAHHAEdGAAHfwEdGAAHfwHCAhgAB38BwgIYAAd/GQACfwEcAwABHwEdGAADfx0AA38dAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAIHBgABn8BzgEBHRgAB38BwgIYAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfx0AA38BHRwAA38BHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfwEdHAADfwEdHAADfwEdHgABHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/AR0YAAd/GQACfwEfAQACHAEfGQADfwEdHAADfwEdHAADfwEdHAADfx8AAR/dBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/AR0YAAd/AR0YAAF/Ab0TBX8BwgIYAAF/AckTAR8DHAEfGQADfwHCAhwAA38BHRwAA38dAAN/HwABH90EAAccGQAIHBgACBwYAAgcGAAHfxkAB38ZAAd/AR0YAAd/AcICGAACfwEfAxwBHxkAA38BwgIcAAN/AcICHAADfx0AA38eAAEcAR/dBAAGHBoACBwYAAgcGAAIHBgAAn8BHwN/AR8ZAAJ/AYEBA38BgQEZAAJ/AYEBA38BgQEBHRgAAn8BHwN/AR8BHRgABx8ZAAJ/AR8BHRwAAn8BgQEBHRwAAn8BgQEBHRwAAn8BHx0AAx/dBAAGHBoACBwYAAgcGAAIHBgAA38BAALCAgEdGQADfwEAAR0BwgICHRgAA38FHRgAA38CHRwAARwBHz0AAR0CAAEdHAAEHRwAAR0BwgICHRwABB3cBAAGHBoABxwZAAgcGAAIHBgAA38dAAN/AR0cAAN/AR0cAAN/AR0cAAIcAR/9BQAFHBsABxwZAAgcGAAIHBgAA38BHRwAA38BHRwAA38BwgIcAAN/AcICHAACHAEf/QUAAhweAAYcGgAIHBgACBwYAAJ/AR8BHRwAAn8BgQEBHRwAAX8BvQcBgQEBHRwAAr0HAR8BHRwAAx+dBgAEHBwABxwZAAEcAx0EHBgAAsICAh0cAAEdAcICAh0cAAEdAgABHbxeAA==")
            }]),
            dungeonDraugrMedium1: bU("dungeonDraugrMedium1", {
              x: 27,
              y: 14,
              z: 27
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, hU.d)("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")
            }]),
            dungeonDraugrSmall1: bU("dungeonDraugrSmall1", {
              x: 11,
              y: 7,
              z: 11
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, hU.d)("AgAGHBoAAsICBgABHRYAAh0CwgICAAIdAQABHRUABR0BAAMdFwADHQMAAh0BwgIBHRYAAR0FAAEdAsICAR0dAAMdtwYACRwXAAEfB38BHwEdFQABHQGBAQd/AYEBAR0VAAEdAYEBB38BgQEBHRUAAR0BgQEHfwGBAQEdFQABHQGBAQd/AYEBFgABHQUfAhwCHwEdtgYACRwBHRYACX8BHRUAAR0JfwEdFQABHQG9Bwh/AcICFQABHQG9Bwh/AR0VAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYAChwBHRYACX8BHRUAAcICCX8BHRUAAcICCX8BwgIVAAEdAb0HCH8BwgIVAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYABBwDHwMcAR0WAAl/AR0WAAl/FgABwgIJfxYAAR0JfwHCAhYACX8BHRYAAR8BHAYAAR8BHbUGAAQcAx8EHBYABH8B0QwEfxcACX8XAAl/FwAJfxcACX8XAAEfBwABHLYGAAQcAx8EHBUAAR0JfwEdFQABHQl/AR0WAAl/FwAJfxcACX8XAAEfBgACHLYGAAEdCRwBHRUAAR0BzAEIfwHCAhUAAR0JfwEdFQABHQl/FwAJfwEdFgAJfwEdFgABHAQAAxwBHwEdtgYACRwBHRUAAcICCX8BwgIVAAEdCX8WAAEdCX8XAAh/Ab0HAR0WAAl/AR0WAAEfAwAEHAEfAR22BgAJHBYAAR0BHwd/AR8WAAEdAYEBB38BgQEXAAGBAQd/AYEBFwABgQEHfwGBARYAAR0BgQEHfwGBAQEdFQABHQYfARwCHwEdtwYAAx0DHBgABR0FAAEdFQADHQLCAgIAAh0ZAALCAgIABB0cAAIdAcICAR0WAAEdBQABHQLCAhcAAh0FAAMdtq4BAA==")
            }]),
            dungeonMagmaLarge1: bU("dungeonMagmaLarge1", {
              x: 40,
              y: 23,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, hU.d)("RQAbHAIAHhwCAB4cAQAfHOYGABocBAAcHAIAXhw2AAJ/GgAHfxcACX8XAAl/GAAIfxgAB38aAAR/7QQAHRwBAB8cAQBfHDYABH8YAAh/EwAOfxEAD38RAA9/EQAPfxIADX8TAA1/FAALfxcAA38CAAJ/8AMAGRwCAB4cAQB/HDUAB38XAAp/DgASfw0AFH8MABR/CwAVfwsAFX8LABR/DQATfw0ACX8CAAd/DwAHfwYAA38RAAR/tQMAGxwCAB4cAQB/HBMAAxwHAAF/FQADHAl/FAADHAl/CQALfwMcCn8HAAx/AxwKfwcADH8CHAt/BwAMfwIAC38HAAx/AgALfwcADH8CAAp/CAAMfwMACX8JAAt/AwAJfwkACn8FAAd/CwAIfwkAA38OAAN/lgMAHBwBAB8cAQB/HBIABBwGAAR/EgAEHAEACX8SAAQcCn8HAAt/BBwKfwcAC38EHAp/BgANfwMcCn8GAA1/AhwBAAp/BgANfwMACn8GAAx/BAAKfwYADH8EAAp/BgAMfwUACX8HAAt/BQAJfwcACn8HAAd/CQAIfwgABn+GAwAcHAEAnwEcEgAEHAUABX8SAAQcAQAJfxIABBwKfwYADH8EHAp/BgAMfwQcCn8GAAx/BBwKfwYADH8BAAIcAQAKfwYADH8EAAp/BgAMfwQACn8GAAx/BAAKfwYADH8FAAl/BgALfwYACX8GAAt/BgAJfwYAC38HAAh/CgAEfwwAA3/mAgAdHAEAnwEcEgAEHAMAB38SAAQcCn8SAAQcCn8GAAx/BBwKfwYADH8DHAt/BgAMfwMcC38FAA1/AQACHAt/BQANfwQACn8FAA1/BAAKfwUADX8EAAp/BQANfwQACn8GAAt/BgAJfwYAC38GAAl/BgALfwcACH8IAAd/CgAGf+QCAB0cAQBNHALXAwgcAtcDExwE1wMGHATXAyUcFgAKfxYACn8VAAt/BQAbfwUAG38FABt/BQAbfwUAG38FAA5/AgALfwUADX8DAAt/BQANfwQACn8FAA1/BAAKfwUADH8GAAl/BgALfwYACX8HAAh/CQAIf+MCAB0cAQAsHAXXAwUcBdcDEBwC1wMC0wsD1wMDHALXAwLTCwPXAw4cAtcDBNMLBtcDBNMLAtcDEBwE1wMGHATXAwUcDQAEfwQAC38NAAV/AgAMfwwAFH8EABx/BAAcfwQAHH8EABx/BAAcfwQAHH8EABx/BQAbfwUAG38FAA5/AgALfwUADX8EAAp/BwAJfwgACH8LAAN/1QIAHRwBAAwcBdcDBRwF1wMPHALXAwXTCwLXAwIcAdcDBdMLAdcDDRwC1wMH0wsD1wMH0wsB1wMMHAHXAxLTCwHXAw0cEtcDAxwLABV/CwAVfwsAFX8EABx/AwAdfwMAHX8DAB1/AwAdfwMAHX8EABx/BAAcfwQAHH8FABt/BQAbfwYADn8DAAl/CgAFfwsAA3/GAgAdHAEAChwE1wMCAAPXAwMcBtcDDRwB1wMJ0wsD1wMG0wsB1wMLHAHXAxPTCwHXAwscAdcDFNMLAdcDCxwU1wMCHAoAFn8KABZ/CgAWfwMAHX8DAB1/AgAefwIAHn8DAB1/AwAdfwMAHX8DAB1/BAAcfwQAHH8FABt/BgAafwoABn8JAAV/xQIAHRwBAAkcBNcDAQAB0QMCAAvXAwwcAdcDE9MLAdcDCxwB1wMU0wsB1wMKHAHXAxTTCwHXAwscB9cDAtMLBNcDAtMLBdcDAhwKAAJ/AdEMDn8B0QwEfwoAFn8KABZ/AwAdfwIAHn8CAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwUAG38GABp/CgAIfwUAB3/FAgAKHAXXAwQcBNcDBhwBAAkcA9cDBdMLBNcDBNMLBNcDCxwB1wMU0wsB1wMKHAHXAxTTCwHXAwocAdcDFdMLAdcDChwI1wMB0wsE1wMB0wsH1wMBHAoAFn8JABd/CQAXfwIAHn8CAB5/AgAefwIAHn8CAB5/AgAefwIAHn8DAB1/AwAdfwMAHX8FABt/BwAZfwoAFH/FAgAJHA/XAwUcAQAJHALXAw/TCwEAAtcDCxwB1wMU0wsB1wMJHAHXAxbTCwHXAwgcAdcDFtMLAdcDCRwG1wMB0wsC1wMD0wsC1wMB0wsH1wMBHAkAF38JABd/CQAXfwIAHn8CAB5/AgAefwIAHn8CAB5/AgAefwIAHn8DAB1/AwAdfwMAHX8FABt/BwAZfwsAEn/GAgAJHAvXAwEAA9cDBRwBAAgcA9cDD9MLAdEDAQAB1wMKHAHXAxXTCwHXAwkcAdcDFtMLAdcDCBwB1wMW0wsB1wMJHAbXAwnTCwPXAwHTCwPXAwEcCQAXfwkAF38JABd/AgAefwEAH38BAB9/AQAffwIAHn8CAB5/AgAefwIAHn8DAB1/BAAcfwYAGn8JABd/DAARfxQABX+tAgAJHAXXAwEABNcDAQABLQPXAwUcAQAJHALXAw/TCwEAAtcDCxwB1wMU0wsB1wMJHAHXAxXTCwHXAwkcAdcDFtMLAdcDCRwD1wMB0wsC1wMN0wsD1wMBHAkAF38JABd/CQAXfwEAH38BAB9/AQAffwEAH38BAB9/AgAefwIAHn8CAB5/AwAdfwYAGn8IABh/CwAUfw0AEH8UAAd/rAIAChwD1wMBAAEtBNcDAgAD1wMFHAEACRwD1wMO0wsD1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHALXAwbTCwPXAwTTCwLXAwHTCwLXAwIcCgAWfwkAF38JABd/AQAffwEAH38BAB9/AQAffwEAH38CAB5/AgAefwIAA38CABl/CAAYfwkAF38JABZ/DAAUfw4ADn8VAAh/qwIAChwD1wMBLQEABdcDAQAD1wMFHAEAChwC1wMO0wsC1wMNHAHXAxLTCwHXAwscAdcDFNMLAdcDChwB1wMU0wsB1wMLHATXAwTTCwTXAwPTCwXXAwIcBAAEHAIAFX8FAAQcAgAVfwUABBwBABd/AQADfwQcGH8BAAN/AxwZfwEABH8CHBl/AQAEfwIAGX8BAAR/AwAYfwIAA38DABh/AgACfwQAF38KABZ/CgAWfwoAFn8LABV/DAATfw8ADn8UAAl/qwIAChwD1wMBAArXAwUcAQAKHALXAw7TCwLXAw0cAdcDEtMLAdcDDBwB1wMT0wsB1wMKHAHXAxTTCwHXAwscBNcDA9MLBdcDA9MLBdcDAhwEAAQcAgAKfwHMAQl/BgAEHAIAFX8FAAQcAQAWfwIAA38EHBh/AQADfwQcGH8BAAN/BBwYfwEAA38BAAMcGH8BAAN/BAAYfwIAAn8FABZ/AwACfwUAFn8KABZ/CgAWfwsAFH8MABR/DQATfw8ADn8UAAl/qwIAChwO1wMFHAEAChwC1wMO0wsC1wMNHAHXAxLTCwHXAwwcAdcDE9MLAdcDChwB1wMU0wsB1wMLHATXAwPTCwXXAwXTCwPXAwIcBAAEHAIACH8BzgELfwYABBwBABV/BgAEHAEAFn8CAAN/BBwYfwEAA38EHBh/AQADfwQcGH8BAAN/AQADHBh/AgABfwUAGH8JABZ/CgAWfwoAFn8KABZ/CwAUfwwAFH8NABJ/EAAOfxUACX+qAgAKHA7XAwUcAQAKHALXAw7TCwLXAw0cAdcDEtMLAdcDDBwB1wMT0wsB1wMKHAHXAxTTCwHXAwscAtcDBdMLBNcDBdMLBNcDAhwEAAQcAQAVfwYABBwBABV/BgAEHBd/AgAEfwMcGH8BAAR/AxwYfwEABX8CHBh/AQAFfwIAGH8CAAR/AgAYfwIAA38DABh/CQAXfwkAFn8KABZ/CgAWfwsAFH8NABJ/EAAOfxUACX+qAgAJHArXAwEAAS0D1wMFHAEAChwB1wMP0wsD1wMMHAHXAxPTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHAXXAwPTCwPXAwXTCwTXAwIcCAAWfwgAGX8EABx/AgAffwEAH38BAB9/AQAffwIAHn8CAB5/AwAdfwQAAn8CABh/CQAXfwkAFn8KABZ/DAASfxAADn8VAAh/qwIACRwC1wMBAAfXAwItAQAD1wMEHAEACRwC1wMQ0wsC1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDCRwB1wMW0wsB1wMJHAbXAw3TCwPXAwEcBwAYfwYAGn8CAB5/AgAffwEAH38BAB9/AQAffwIAHn8CAB5/AwAdfwQAHH8EABx/BQAbfwcAGX8KABN/DwAQfxUAB3+rAgAJHALXAwEtB9cDAQAF1wMEHAEACRwC1wMQ0wsBAAHXAwscAdcDFNMLAdcDCRwB1wMW0wsB1wMIHAHXAxbTCwHXAwkcBNcDDNMLAtcDAdMLA9cDARwGABl/BQAbfwIAHn8CAB9/AQAffwEAH38CAB5/AgAefwIAHn8DAB1/AwAdfwQAHH8EABx/BQAbfwcAGH8MABF/FgAFf6wCAAkcENcDBBwBAAkcAdcDAQAQ0wsB0QMB1wMLHAHXAxTTCwHXAwkcAdcDFtMLAdcDCBwB1wMW0wsB1wMJHATXAwHTCwPXAwHTCwLXAwLTCwLXAwHTCwbXAwEcBgAZfwMAHX8CAB5/AgAffwEAH38BAB9/AgAefwIAHn8CAB5/AwAdfwMAHX8EABx/BAAcfwUAG38GABp/CwASf8YCAAkcAQAO1wMFHAEACRwB1wMB0QMP0wsB0QMBAAHXAwscAdcDFNMLAdcDChwB1wMU0wsB1wMJHAHXAxXTCwHXAwocCNcDAdMLA9cDAdMLAtcDAdMLBdcDAhwFABl/BAAdfwMAHX8CAB9/AQAffwIAHn8CAB5/AgAefwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwYAGn8KABR/xQIAChwG1wMDHATXAwYcAQAJHAHXAwEAAdEDBtMLA9cDBNMLAdcDAQAC1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHAbXAwPTCwLXAwHTCwjXAwIcAwAJfwHRDA5/AdEMAn8EABx/BAAcfwQAHn8CAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BgAafwoAB38FAAh/xQIADBwC1wMPHAEAChwB1wMCAAHXAwLTCwzXAw0cAdcDEtMLAdcDCxwB1wMT0wsB1wMLHAHXAxTTCwHXAwscFNcDAhwDABt/BAAcfwQAHH8EAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BQAbfwYAGn8KAAV/CQAGf8UCAB0cAQALHAbXAwUcBdcDDxwB1wMG0wsF1wMF0wsB1wMNHALXAwfTCwPXAwfTCwHXAwwcAdcDEtMLAdcDDRwS1wMDHAMAGn8GABp/BgAafwUAHn8CAB5/AwAdfwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwQAHH8FABt/BgALfwMADH8LAAN/CwAFf8UCAB0cAQANHALXAxwcAtcDAtMLAtcDBRwF1wMQHAHXAwTTCwLXAwMcAtcDA9MLAtcDDhwC1wME0wsG1wME0wsC1wMQHATXAwYcBNcDBRwEAA9/BAAEfwkAEH8CAAV/CAAZfwcAHX8DAB1/AwAdfwMAHX8EABx/BAAcfwQAHH8EABx/BAAcfwUADn8CAAt/BQANfwQACn8GAAp/CAAIfxoAA3/GAgAdHAEALRwC1wMdHATXAwccA9cDEhwF1wMFHATXAyUcBQANfxIADn8SAA9/EQAcfwQAHH8EABx/BAAcfwQAHH8EAA9/AgALfwQAD38DAAp/BQANfwQACn8FAA1/BAAKfwUADH8GAAl/BQAMfwYACX8HAAl/CQAHf+ACAA==")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, hU.d)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, hU.d)("AwAdHAEAnwEcBQAJfwQABBwPAA1/BBwPAA1/BBwPAA1/BBwKfwQAD38DHAp/BAAPfwMcCn8EAA9/AhwBAAp/BQANfwQACn8FAA1/BAAKfwUADX8EAAp/BQANfwQACn8GAAt/BgAJfwYAC38GAAl/BgAKfwcACX8JAAZ/CgAHf+QCABwcAQCfARwGAAF/Ac8BBX8FAAQcDwANfwQcDwANfwQcDwANfwQcCn8FAA1/BBwKfwUADX8EHAp/BQANfwEAAhwBAAp/BQANfwQACn8FAA1/BAAKfwYADH8EAAp/BgALfwUACn8GAAt/BgAJfwcACn8GAAl/CAAIfwcACX8LAAN/DAAEf+YCABwcAgCeARwIAAN/BwAEHBEAC38EHBAADH8EHBAADH8EHAp/BgAMfwQcCn8GAAx/AxwLfwYADH8BAAIcC38HAAt/AwALfwcAC38EAAp/BwALfwQACn8IAAl/BQAKfwgACX8FAAp/CQAHfwcACX8KAAZ/CAAIf4UDABscAgAeHAEAfxwSAAQcEwAHfwIABBwTAAl/BBwSAAp/AxwLfwgACn8DHAt/CAALfwIcC38IAAt/AgALfwgAC38CAAt/CQAKfwIAC38JAAl/AwALfwkACX8DAAt/CgAHfwUACn8LAAN/CQAIfxsAA3+KAwAZHAIAHhwCAH4cLAADfxwACX8XABN/DAAUfwwAFH8MABV/CwAVfwwAFH8MABN/DgAHfwIACX8PAAN/BgAHfxsABH/HAwAdHAIAfhwuAAF/HwAFfxoADn8SAA9/EQAPfxEAD38SAA1/EwANfxQAC38XAAJ/AgADf40EABscAgAeHAIAHhwBAD8cTwAEfxwACX8XAAl/FwAIfxkAB38bAAR/kAUAGhwDAB0cAQAfHAEAHxzAxgEA")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, hU.d)("BRwbAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AA38dAAN/HQADfx0AA38dAAN/HQACfx4AAn8eAAJ/ngMABBwcAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/ngMABBwcAAccGQAHHBkACBwYAAgcGAAIHHgAAX8fAAF/HwACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgABfx8AAX+/AwADHB0ABhwaAAccGQAIHBgACBwYAAgceAABfx8AAX8fAAF/HwABfx8AAX8fAAF/HwABf58EAAEcHwAGHBoABxwZAAgcGAAIHBgACBz4BgAFHBsABxwZAAccGQAIHBgACBz4BgACHB4ABBwcAAYcGgAIHBgACByYBwADHB0ABhwaAAYcGgAHHNnGAQA=")
            }])
          },
          rU = {
            treeMapleLarge1: {
              schematic: vU.treeMapleLarge1,
              groundingPoints: "centre",
              groundingRadius: 1,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treeMapleLarge2: {
              schematic: vU.treeMapleLarge2,
              groundingPoints: "centre",
              groundingRadius: 2,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treeSpectralLarge1: {
              schematic: vU.treeSpectralLarge1,
              groundingPoints: [{
                localX: 23,
                localZ: 22
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treeSpectralLarge2: {
              schematic: vU.treeSpectralLarge2,
              groundingPoints: [{
                localX: 23,
                localZ: 12
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treePineLarge1: {
              schematic: vU.treePineLarge1,
              groundingPoints: [{
                localX: 13,
                localZ: 14
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treePineLarge2: {
              schematic: vU.treePineLarge2,
              groundingPoints: [{
                localX: 13,
                localZ: 12
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treeJungleLarge1: {
              schematic: vU.treeJungleLarge1,
              groundingPoints: [{
                localX: 9,
                localZ: 9
              }, {
                localX: 8,
                localZ: 16
              }, {
                localX: 11,
                localZ: 21
              }, {
                localX: 16,
                localZ: 19
              }, {
                localX: 19,
                localZ: 21
              }, {
                localX: 22,
                localZ: 20
              }, {
                localX: 26,
                localZ: 11
              }, {
                localX: 21,
                localZ: 9
              }, {
                localX: 17,
                localZ: 9
              }, {
                localX: 18,
                localZ: 16
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 225,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treeJungleLarge2: {
              schematic: vU.treeJungleLarge2,
              groundingPoints: [{
                localX: 8,
                localZ: 6
              }, {
                localX: 8,
                localZ: 13
              }, {
                localX: 7,
                localZ: 16
              }, {
                localX: 7,
                localZ: 20
              }, {
                localX: 13,
                localZ: 20
              }, {
                localX: 20,
                localZ: 20
              }, {
                localX: 19,
                localZ: 12
              }, {
                localX: 19,
                localZ: 10
              }, {
                localX: 18,
                localZ: 4
              }, {
                localX: 14,
                localZ: 6
              }, {
                localX: 13,
                localZ: 14
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 225,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treePalmLarge1: {
              schematic: vU.treePalmLarge1,
              groundingPoints: "centre",
              groundingRadius: 1,
              clearingRadiusSquared: 64,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treePalmLarge2: {
              schematic: vU.treePalmLarge2,
              groundingPoints: "centre",
              groundingRadius: 1,
              clearingRadiusSquared: 64,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            rockSnowLarge1: {
              schematic: nU.rockSnowLarge1,
              groundingPoints: [{
                localX: 3,
                localZ: 10
              }, {
                localX: 9,
                localZ: 4
              }, {
                localX: 14,
                localZ: 10
              }, {
                localX: 8,
                localZ: 16
              }, {
                localX: 4,
                localZ: 23
              }, {
                localX: 6,
                localZ: 29
              }, {
                localX: 11,
                localZ: 32
              }, {
                localX: 18,
                localZ: 32
              }, {
                localX: 31,
                localZ: 31
              }, {
                localX: 29,
                localZ: 24
              }, {
                localX: 31,
                localZ: 15
              }, {
                localX: 32,
                localZ: 4
              }, {
                localX: 26,
                localZ: 7
              }, {
                localX: 22,
                localZ: 6
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            rockSnowLarge2: {
              schematic: nU.rockSnowLarge2,
              groundingPoints: [{
                localX: 2,
                localZ: 8
              }, {
                localX: 4,
                localZ: 18
              }, {
                localX: 3,
                localZ: 31
              }, {
                localX: 13,
                localZ: 26
              }, {
                localX: 17,
                localZ: 34
              }, {
                localX: 27,
                localZ: 33
              }, {
                localX: 29,
                localZ: 25
              }, {
                localX: 28,
                localZ: 13
              }, {
                localX: 32,
                localZ: 5
              }, {
                localX: 20,
                localZ: 6
              }, {
                localX: 9,
                localZ: 3
              }, {
                localX: 18,
                localZ: 17
              }, {
                localX: 10,
                localZ: 11
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            rockSnowLarge3: {
              schematic: nU.rockSnowLarge3,
              groundingPoints: [{
                localX: 3,
                localZ: 4
              }, {
                localX: 3,
                localZ: 9
              }, {
                localX: 10,
                localZ: 6
              }, {
                localX: 6,
                localZ: 19
              }, {
                localX: 15,
                localZ: 29
              }, {
                localX: 13,
                localZ: 24
              }, {
                localX: 19,
                localZ: 23
              }, {
                localX: 27,
                localZ: 27
              }, {
                localX: 32,
                localZ: 23
              }, {
                localX: 35,
                localZ: 17
              }, {
                localX: 29,
                localZ: 6
              }, {
                localX: 25,
                localZ: 3
              }, {
                localX: 18,
                localZ: 12
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            rockJungleLarge1: {
              schematic: nU.rockJungleLarge1,
              groundingPoints: [{
                localX: 7,
                localZ: 5
              }, {
                localX: 7,
                localZ: 21
              }, {
                localX: 20,
                localZ: 5
              }, {
                localX: 20,
                localZ: 21
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 289,
              undergroundYInterval: null,
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 10,
                localY: 4,
                localZ: 22,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 4,
                localZ: 13,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 16,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 22,
                localY: 4,
                localZ: 9,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge2: {
              schematic: nU.rockJungleLarge2,
              groundingPoints: [{
                localX: 13,
                localZ: 6
              }, {
                localX: 5,
                localZ: 14
              }, {
                localX: 13,
                localZ: 22
              }, {
                localX: 21,
                localZ: 14
              }, {
                localX: 8,
                localZ: 10
              }, {
                localX: 9,
                localZ: 19
              }, {
                localX: 17,
                localZ: 19
              }, {
                localX: 17,
                localZ: 9
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 12,
                localY: 2,
                localZ: 11,
                qualityDistribution: new VU.g([{
                  value: cU.e.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge3: {
              schematic: nU.rockJungleLarge3,
              groundingPoints: [{
                localX: 6,
                localZ: 14
              }, {
                localX: 8,
                localZ: 18
              }, {
                localX: 14,
                localZ: 20
              }, {
                localX: 17,
                localZ: 18
              }, {
                localX: 20,
                localZ: 15
              }, {
                localX: 17,
                localZ: 10
              }, {
                localX: 12,
                localZ: 7
              }, {
                localX: 8,
                localZ: 8
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 256,
              undergroundYInterval: null,
              yOffset: -1,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            rockJungleLarge4: {
              schematic: nU.rockJungleLarge4,
              groundingPoints: [{
                localX: 8,
                localZ: 7
              }, {
                localX: 8,
                localZ: 18
              }, {
                localX: 20,
                localZ: 19
              }, {
                localX: 17,
                localZ: 11
              }, {
                localX: 7,
                localZ: 12
              }, {
                localX: 12,
                localZ: 20
              }, {
                localX: 21,
                localZ: 18
              }, {
                localX: 12,
                localZ: 6
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 289,
              undergroundYInterval: null,
              yOffset: -1,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            rockJungleLarge5: {
              schematic: nU.rockJungleLarge5,
              groundingPoints: [{
                localX: 11,
                localZ: 7
              }, {
                localX: 3,
                localZ: 21
              }, {
                localX: 22,
                localZ: 22
              }, {
                localX: 23,
                localZ: 7
              }, {
                localX: 7,
                localZ: 21
              }, {
                localX: 13,
                localZ: 25
              }, {
                localX: 24,
                localZ: 16
              }, {
                localX: 16,
                localZ: 6
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 289,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 15,
                localY: 11,
                localZ: 20,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge6: {
              schematic: nU.rockJungleLarge6,
              groundingPoints: [{
                localX: 11,
                localZ: 9
              }, {
                localX: 8,
                localZ: 21
              }, {
                localX: 18,
                localZ: 21
              }, {
                localX: 18,
                localZ: 7
              }, {
                localX: 15,
                localZ: 5
              }, {
                localX: 7,
                localZ: 17
              }, {
                localX: 11,
                localZ: 24
              }, {
                localX: 22,
                localZ: 13
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 324,
              undergroundYInterval: null,
              yOffset: -3,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 8,
                localY: 8,
                localZ: 14,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            ruinSnowSmall1: {
              schematic: KU.ruinSnowSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 5,
                localY: 0,
                localZ: 4,
                qualityDistribution: new VU.g([{
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 6,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 2,
                localZ: 6,
                mobTypeDistribution: new VU.g([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall2: {
              schematic: KU.ruinSnowSmall2,
              groundingPoints: [{
                localX: 3,
                localZ: 3
              }, {
                localX: 11,
                localZ: 3
              }, {
                localX: 11,
                localZ: 11
              }, {
                localX: 3,
                localZ: 11
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 5,
                localY: 6,
                localZ: 8,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 9,
                localZ: 8,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 2,
                localY: 4,
                localZ: 8,
                mobTypeDistribution: new VU.g([{
                  value: "Frost Golem",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall3: {
              schematic: KU.ruinSnowSmall3,
              groundingPoints: [{
                localX: 3,
                localZ: 3
              }, {
                localX: 9,
                localZ: 3
              }, {
                localX: 9,
                localZ: 8
              }, {
                localX: 3,
                localZ: 8
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 4,
                localY: 3,
                localZ: 3,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 10,
                localY: 7,
                localZ: 5,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 2,
                localZ: 5,
                mobTypeDistribution: new VU.g([{
                  value: "Frost Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall4: {
              schematic: KU.ruinSnowSmall4,
              groundingPoints: [{
                localX: 3,
                localZ: 3
              }, {
                localX: 7,
                localZ: 3
              }, {
                localX: 7,
                localZ: 8
              }, {
                localX: 3,
                localZ: 8
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 5,
                localY: 2,
                localZ: 4,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new VU.g([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium1: {
              schematic: KU.ruinSnowMedium1,
              groundingPoints: [{
                localX: 2,
                localZ: 2
              }, {
                localX: 2,
                localZ: 8
              }, {
                localX: 2,
                localZ: 14
              }, {
                localX: 2,
                localZ: 20
              }, {
                localX: 2,
                localZ: 26
              }, {
                localX: 10,
                localZ: 2
              }, {
                localX: 10,
                localZ: 8
              }, {
                localX: 10,
                localZ: 14
              }, {
                localX: 10,
                localZ: 20
              }, {
                localX: 10,
                localZ: 26
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 3,
                localY: 4,
                localZ: 5,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 4,
                localZ: 21,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 6,
                localZ: 8,
                mobTypeDistribution: new VU.g([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium2: {
              schematic: KU.ruinSnowMedium2,
              groundingPoints: [{
                localX: 5,
                localZ: 5
              }, {
                localX: 5,
                localZ: 11
              }, {
                localX: 21,
                localZ: 4
              }, {
                localX: 21,
                localZ: 12
              }, {
                localX: 28,
                localZ: 11
              }, {
                localX: 28,
                localZ: 4
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 4,
                localY: 6,
                localZ: 12,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 6,
                localZ: 3,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 6,
                localZ: 13,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 15,
                localY: 2,
                localZ: 8,
                mobTypeDistribution: new VU.g([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge1: {
              schematic: KU.ruinSnowLarge1,
              groundingPoints: [{
                localX: 13,
                localZ: 7
              }, {
                localX: 7,
                localZ: 19
              }, {
                localX: 9,
                localZ: 29
              }, {
                localX: 16,
                localZ: 33
              }, {
                localX: 26,
                localZ: 28
              }, {
                localX: 31,
                localZ: 19
              }, {
                localX: 27,
                localZ: 9
              }, {
                localX: 17,
                localZ: 5
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 21,
                localY: 19,
                localZ: 14,
                qualityDistribution: new VU.g([{
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 21,
                localY: 20,
                localZ: 27,
                qualityDistribution: new VU.g([{
                  value: cU.e.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 21,
                localY: 20,
                localZ: 14,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge2: {
              schematic: KU.ruinSnowLarge2,
              groundingPoints: [{
                localX: 3,
                localZ: 4
              }, {
                localX: 13,
                localZ: 28
              }, {
                localX: 24,
                localZ: 30
              }, {
                localX: 30,
                localZ: 21
              }, {
                localX: 33,
                localZ: 9
              }, {
                localX: 26,
                localZ: 4
              }, {
                localX: 13,
                localZ: 3
              }, {
                localX: 6,
                localZ: 15
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 18,
                localY: 25,
                localZ: 19,
                qualityDistribution: new VU.g([{
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 27,
                localZ: 2,
                qualityDistribution: new VU.g([{
                  value: cU.e.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 16,
                localY: 25,
                localZ: 9,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall1: {
              schematic: KU.ruinStoneSmall1,
              groundingPoints: "centre",
              groundingRadius: 2,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 9,
                localY: 1,
                localZ: 6,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 0,
                localZ: 4,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 6,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall2: {
              schematic: KU.ruinStoneSmall2,
              groundingPoints: [{
                localX: 2,
                localZ: 3
              }, {
                localX: 2,
                localZ: 9
              }, {
                localX: 5,
                localZ: 5
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 2,
                localZ: 1,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 1,
                localZ: 4,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 6,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall3: {
              schematic: KU.ruinStoneSmall3,
              groundingPoints: [{
                localX: 4,
                localZ: 4
              }, {
                localX: 7,
                localZ: 9
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 1,
                localZ: 6,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 0,
                localZ: 4,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 1,
                localZ: 4,
                mobTypeDistribution: new VU.g([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall4: {
              schematic: KU.ruinStoneSmall4,
              groundingPoints: "centre",
              groundingRadius: 2,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 5,
                localY: 2,
                localZ: 4,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 0,
                localZ: 1,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 1,
                localY: 2,
                localZ: 2,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall5: {
              schematic: KU.ruinStoneSmall5,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 2,
                localY: 2,
                localZ: 9,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 7,
                localZ: 7,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 6,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 7,
                localZ: 5,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall6: {
              schematic: KU.ruinStoneSmall6,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 3,
                localY: 6,
                localZ: 7,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 8,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 7,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium1: {
              schematic: KU.ruinStoneMedium1,
              groundingPoints: [{
                localX: 5,
                localZ: 4
              }, {
                localX: 5,
                localZ: 12
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 10,
                localZ: 13,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 2,
                localZ: 5,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 9,
                localZ: 13,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium2: {
              schematic: KU.ruinStoneMedium2,
              groundingPoints: [{
                localX: 2,
                localZ: 9
              }, {
                localX: 9,
                localZ: 2
              }, {
                localX: 9,
                localZ: 16
              }, {
                localX: 16,
                localZ: 9
              }],
              groundingRadius: 1,
              clearingRadiusSquared: 225,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 12,
                localY: 9,
                localZ: 9,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 16,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 0,
                localZ: 9,
                mobTypeDistribution: new VU.g([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 7,
                localZ: 10,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium3: {
              schematic: KU.ruinStoneMedium3,
              groundingPoints: [{
                localX: 4,
                localZ: 5
              }, {
                localX: 8,
                localZ: 5
              }, {
                localX: 4,
                localZ: 25
              }, {
                localX: 12,
                localZ: 25
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 289,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 13,
                localY: 10,
                localZ: 25,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 5,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 6,
                localZ: 25,
                mobTypeDistribution: new VU.g([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium4: {
              schematic: KU.ruinStoneMedium4,
              groundingPoints: [{
                localX: 3,
                localZ: 2
              }, {
                localX: 3,
                localZ: 19
              }, {
                localX: 15,
                localZ: 10
              }, {
                localX: 15,
                localZ: 19
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 289,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 3,
                localY: 6,
                localZ: 2,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }])
              }, {
                localX: 3,
                localY: 1,
                localZ: 10,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 6,
                localZ: 19,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium5: {
              schematic: KU.ruinStoneMedium5,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 9,
                localY: 13,
                localZ: 10,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 4,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium6: {
              schematic: KU.ruinStoneMedium6,
              groundingPoints: [{
                localX: 4,
                localZ: 4
              }, {
                localX: 4,
                localZ: 20
              }, {
                localX: 16,
                localZ: 4
              }, {
                localX: 16,
                localZ: 20
              }, {
                localX: 13,
                localZ: 12
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 324,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 4,
                localY: 5,
                localZ: 3,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 3,
                localZ: 20,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 12,
                qualityDistribution: new VU.g([{
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 9,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 16,
                mobTypeDistribution: new VU.g([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium7: {
              schematic: KU.ruinStoneMedium7,
              groundingPoints: [{
                localX: 8,
                localZ: 5
              }, {
                localX: 5,
                localZ: 4
              }, {
                localX: 4,
                localZ: 14
              }, {
                localX: 12,
                localZ: 12
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 5,
                localY: 7,
                localZ: 8,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 18,
                localZ: 9,
                qualityDistribution: new VU.g([{
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 5,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium8: {
              schematic: KU.ruinStoneMedium8,
              groundingPoints: [{
                localX: 2,
                localZ: 3
              }, {
                localX: 12,
                localZ: 3
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 100,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 7,
                localY: 3,
                localZ: 3,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 6,
                localY: 14,
                localZ: 4,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 2,
                localZ: 2,
                qualityDistribution: new VU.g([{
                  value: cU.e.RARE,
                  weight: 1
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new VU.g([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium9: {
              schematic: KU.ruinStoneMedium9,
              groundingPoints: [{
                localX: 3,
                localZ: 3
              }, {
                localX: 3,
                localZ: 8
              }, {
                localX: 8,
                localZ: 8
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 7,
                localZ: 2,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 2,
                localZ: 11,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 1,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 2,
                localZ: 3,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 2,
                localZ: 9,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium10: {
              schematic: KU.ruinStoneMedium10,
              groundingPoints: [{
                localX: 5,
                localZ: 4
              }, {
                localX: 5,
                localZ: 13
              }, {
                localX: 5,
                localZ: 22
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 5,
                localY: 2,
                localZ: 5,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 11,
                localZ: 13,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 23,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 19,
                localZ: 23,
                qualityDistribution: new VU.g([{
                  value: cU.e.RARE,
                  weight: 1
                }, {
                  value: cU.e.EPIC,
                  weight: 2
                }, {
                  value: cU.e.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 15,
                localZ: 23,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 20,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 3,
                localZ: 2,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium11: {
              schematic: KU.ruinStoneMedium11,
              groundingPoints: [{
                localX: 3,
                localZ: 7
              }, {
                localX: 3,
                localZ: 14
              }, {
                localX: 3,
                localZ: 21
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 225,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 1,
                localY: 13,
                localZ: 23,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 11,
                localZ: 14,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 14,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 16,
                localZ: 15,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 1,
                localZ: 14,
                mobTypeDistribution: new VU.g([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge1: {
              schematic: KU.ruinStoneLarge1,
              groundingPoints: [{
                localX: 6,
                localZ: 6
              }, {
                localX: 6,
                localZ: 19
              }, {
                localX: 19,
                localZ: 6
              }, {
                localX: 19,
                localZ: 19
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 225,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 12,
                localY: 2,
                localZ: 12,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 13,
                localZ: 11,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 22,
                localZ: 19,
                qualityDistribution: new VU.g([{
                  value: cU.e.RARE,
                  weight: 1
                }, {
                  value: cU.e.EPIC,
                  weight: 2
                }, {
                  value: cU.e.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 18,
                qualityDistribution: new VU.g([{
                  value: cU.e.RARE,
                  weight: 1
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 22,
                localZ: 17,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 14,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 16,
                localZ: 14,
                mobTypeDistribution: new VU.g([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge2: {
              schematic: KU.ruinStoneLarge2,
              groundingPoints: [{
                localX: 6,
                localZ: 7
              }, {
                localX: 4,
                localZ: 26
              }, {
                localX: 27,
                localZ: 31
              }, {
                localX: 26,
                localZ: 13
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 1,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 20,
                localY: 7,
                localZ: 11,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 13,
                localZ: 21,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 22,
                localZ: 22,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 23,
                localZ: 30,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 20,
                qualityDistribution: new VU.g([{
                  value: cU.e.EPIC,
                  weight: 1
                }, {
                  value: cU.e.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 11,
                localZ: 26,
                qualityDistribution: new VU.g([{
                  value: cU.e.RARE,
                  weight: 1
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 25,
                localZ: 26,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 16,
                localZ: 24,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 2,
                localZ: 26,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 7,
                localZ: 8,
                mobTypeDistribution: new VU.g([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge3: {
              schematic: KU.ruinStoneLarge3,
              groundingPoints: [{
                localX: 18,
                localZ: 8
              }, {
                localX: 18,
                localZ: 20
              }, {
                localX: 18,
                localZ: 31
              }, {
                localX: 6,
                localZ: 20
              }, {
                localX: 30,
                localZ: 20
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 1,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 18,
                localY: 2,
                localZ: 14,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 24,
                localZ: 31,
                qualityDistribution: new VU.g([{
                  value: cU.e.EPIC,
                  weight: 1
                }, {
                  value: cU.e.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 13,
                localZ: 5,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 15,
                localZ: 20,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 1,
                localZ: 22,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 32,
                localY: 2,
                localZ: 23,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 17,
                localY: 2,
                localZ: 13,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 30,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 15,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 25,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 24,
                localZ: 31,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrSmall1: {
              schematic: CU.dungeonDraugrSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                zc: -15,
                xc: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 1,
                localZ: 1,
                qualityDistribution: new VU.g([{
                  value: cU.e.COMMON,
                  weight: 1
                }, {
                  value: cU.e.UNCOMMON,
                  weight: 2
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Zombie",
                  weight: 2
                }, {
                  value: "Draugr Skeleton",
                  weight: 2
                }, {
                  value: "Cave Golem",
                  weight: 1
                }, {
                  value: "Draugr Huntress",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrMedium1: {
              schematic: CU.dungeonDraugrMedium1,
              groundingPoints: [{
                localX: 2,
                localZ: 2
              }, {
                localX: 2,
                localZ: 24
              }, {
                localX: 24,
                localZ: 2
              }, {
                localX: 24,
                localZ: 24
              }, {
                localX: 13,
                localZ: 13
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                zc: -40,
                xc: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 1,
                localZ: 8,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 1,
                localZ: 18,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 13,
                localY: 1,
                localZ: 13,
                mobTypeDistribution: new VU.g([{
                  value: "Cave Golem",
                  weight: 2
                }, {
                  value: "Draugr Huntress",
                  weight: 2
                }, {
                  value: "Draugr Zombie",
                  weight: 1
                }, {
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrLarge1: {
              schematic: CU.dungeonDraugrLarge1,
              groundingPoints: [{
                localX: 2,
                localZ: 2
              }, {
                localX: 2,
                localZ: 37
              }, {
                localX: 18,
                localZ: 2
              }, {
                localX: 18,
                localZ: 37
              }, {
                localX: 10,
                localZ: 20
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                zc: -60,
                xc: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 4,
                localZ: 30,
                qualityDistribution: new VU.g([{
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }, {
                  value: cU.e.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 1,
                qualityDistribution: new VU.g([{
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }, {
                  value: cU.e.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 4,
                localZ: 9,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 38,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 2
                }, {
                  value: cU.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 10,
                localY: 4,
                localZ: 9,
                mobTypeDistribution: new VU.g([{
                  value: "Draugr Zombie",
                  weight: 2
                }, {
                  value: "Draugr Skeleton",
                  weight: 2
                }, {
                  value: "Cave Golem",
                  weight: 1
                }, {
                  value: "Draugr Huntress",
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 30,
                mobTypeDistribution: new VU.g([{
                  value: "Cave Golem",
                  weight: 2
                }, {
                  value: "Draugr Huntress",
                  weight: 2
                }, {
                  value: "Draugr Zombie",
                  weight: 1
                }, {
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonMagmaLarge1: {
              schematic: CU.dungeonMagmaLarge1,
              groundingPoints: [{
                localX: 2,
                localZ: 2
              }, {
                localX: 2,
                localZ: 37
              }, {
                localX: 37,
                localZ: 2
              }, {
                localX: 37,
                localZ: 37
              }, {
                localX: 20,
                localZ: 20
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                zc: -70,
                xc: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 6,
                localZ: 32,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 33,
                localY: 6,
                localZ: 7,
                qualityDistribution: new VU.g([{
                  value: cU.e.UNCOMMON,
                  weight: 1
                }, {
                  value: cU.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 6,
                localZ: 20,
                qualityDistribution: new VU.g([{
                  value: cU.e.EPIC,
                  weight: 2
                }, {
                  value: cU.e.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 6,
                localZ: 18,
                qualityDistribution: new VU.g([{
                  value: cU.e.EPIC,
                  weight: 2
                }, {
                  value: cU.e.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 12,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new VU.g([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new VU.g([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new VU.g([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new VU.g([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }]
            }
          },
          TU = [{
            Fc: "ruinStoneSmall1",
            frequency: .15
          }, {
            Fc: "ruinStoneSmall2",
            frequency: .15
          }, {
            Fc: "ruinStoneSmall3",
            frequency: .15
          }, {
            Fc: "ruinStoneSmall4",
            frequency: .15
          }, {
            Fc: "ruinStoneMedium1",
            frequency: .15
          }, {
            Fc: "ruinStoneSmall5",
            frequency: .15
          }, {
            Fc: "ruinStoneSmall6",
            frequency: .15
          }, {
            Fc: "ruinStoneMedium2",
            frequency: .15
          }, {
            Fc: "ruinStoneMedium3",
            frequency: .15
          }, {
            Fc: "ruinStoneMedium4",
            frequency: .15
          }, {
            Fc: "ruinStoneMedium5",
            frequency: .15
          }, {
            Fc: "ruinStoneMedium6",
            frequency: .15
          }, {
            Fc: "ruinStoneMedium7",
            frequency: .15
          }, {
            Fc: "ruinStoneMedium8",
            frequency: .15
          }, {
            Fc: "ruinStoneMedium9",
            frequency: .15
          }, {
            Fc: "ruinStoneMedium10",
            frequency: .15
          }, {
            Fc: "ruinStoneMedium11",
            frequency: .15
          }, {
            Fc: "ruinStoneLarge1",
            frequency: .15
          }, {
            Fc: "ruinStoneLarge2",
            frequency: .15
          }, {
            Fc: "ruinStoneLarge3",
            frequency: .15
          }],
          fU = [{
            Fc: "treeMapleLarge1",
            frequency: 1
          }, {
            Fc: "treeMapleLarge2",
            frequency: 1.5
          }],
          WU = {
            ruins: [{
              Fc: "ruinStoneSmall1",
              frequency: .3
            }, {
              Fc: "ruinStoneSmall2",
              frequency: .3
            }, {
              Fc: "ruinStoneSmall3",
              frequency: .3
            }, {
              Fc: "ruinStoneSmall4",
              frequency: .3
            }, {
              Fc: "ruinStoneMedium1",
              frequency: .3
            }, {
              Fc: "ruinStoneSmall5",
              frequency: .3
            }, {
              Fc: "ruinStoneSmall6",
              frequency: .3
            }, {
              Fc: "ruinStoneMedium2",
              frequency: .3
            }, {
              Fc: "ruinStoneMedium3",
              frequency: .3
            }, {
              Fc: "ruinStoneMedium4",
              frequency: .3
            }, {
              Fc: "ruinStoneMedium5",
              frequency: .3
            }, {
              Fc: "ruinStoneMedium6",
              frequency: .3
            }, {
              Fc: "ruinStoneMedium7",
              frequency: .3
            }, {
              Fc: "ruinStoneMedium8",
              frequency: .3
            }, {
              Fc: "ruinStoneMedium9",
              frequency: .3
            }, {
              Fc: "ruinStoneMedium10",
              frequency: .3
            }, {
              Fc: "ruinStoneMedium11",
              frequency: .3
            }, {
              Fc: "ruinStoneLarge1",
              frequency: .3
            }, {
              Fc: "ruinStoneLarge2",
              frequency: .3
            }, {
              Fc: "ruinStoneLarge3",
              frequency: .3
            }],
            trees: [{
              Fc: "treeMapleLarge1",
              frequency: 2
            }, {
              Fc: "treeMapleLarge2",
              frequency: 3
            }]
          },
          qU = {
            ruins: WU.ruins,
            trees: [{
              Fc: "treePineLarge1",
              frequency: 5
            }, {
              Fc: "treePineLarge2",
              frequency: 5
            }]
          },
          lU = [{
            Fc: "dungeonDraugrSmall1",
            frequency: 45
          }, {
            Fc: "dungeonDraugrMedium1",
            frequency: 10
          }, {
            Fc: "dungeonDraugrLarge1",
            frequency: 10
          }, {
            Fc: "dungeonMagmaLarge1",
            frequency: 25
          }],
          RU = TU.map((UU => {
            let {
              Fc: pU
            } = UU;
            return pU
          }));

        function FU(UU) {
          for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
          return PU(UU, aU.flat().map((UU => {
            let {
              Fc: pU,
              frequency: aU
            } = UU;
            return {
              prefab: pU,
              frequency: aU
            }
          })))
        }

        function PU(UU, pU) {
          let aU = 0;
          for (const EU of pU) aU += EU.frequency;
          if (aU > 100) throw new Error(`Total frequency of prefabs exceeds 100: ${aU}`);
          return {
            density: UU,
            frequencyParams: {
              noPrefabFrequency: 100 - aU,
              prefabFrequencies: pU
            }
          }
        }
        class IU {
          constructor(UU, pU, aU, EU, cU) {
            let {
              oreGenerator: XU
            } = cU, HU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
            this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.vA = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightmapSimplex = void 0, this.worldGenerator = void 0, this.oreGenerator = void 0, this.floraGenerator = void 0, this.maxCactusHeight = 4, this.grassChance = .0225, this.tallGrassChance = .0025, this.cornChance = 0, this.spectralGrassChance = 0, this.pineGrassChance = 0, this.pineFernChance = 0, this.jungleTallGrassChance = 0, this.catnipChance = 0, this.autumnFernChance = 0, this.maxFloraHeight = this.maxCactusHeight, this.flowerPatchDistApart = 35, this.defaultFlowerInsidePatchSpawnChance = .5, this.defaultFlowerPatchRadius = 3, this.poppyChance = 100, this.daisyChance = 100, this.pinkTulipChance = 100, this.cactusChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.bluebellChance = 0, this.alliumChance = 0, this.fallenMapleLeavesChance = 0, this.fallenCherryLeavesChance = 0, this.melonChance = 0, this.watermelonChance = 0, this.pumpkinChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cottonChance = 0, this.chiliPepperChance = 0, this.lavaChiliPepperChance = 0, this.shadowRoseChance = 0, this.fallenPineConeChance = 0, this.mapleTreeChance = 1, this.pineTreeChance = 0, this.plumTreeChance = 0, this.cedarTreeChance = 0, this.aspenTreeChance = 0, this.jungleTreeChance = 0, this.palmTreeChance = 0, this.autumnMapleTreeChance = 0, this.pearTreeChance = 0, this.cherryTreeChance = 0, this.spectralTreeChance = 0, this.mangoTreeChance = 0, this.autumnAspenTreeChance = 0, this.deadTreeChance = 0, this.fallenLogChance = 0, this.waterKept = 1, this.strataDepth = 0, this.maxSurfacePrefabRelief = null, this.key = "base", this.seed = void 0, this.tags = [], this.totalTreeChance = void 0, this.treeChances = void 0, this.prefabDataPerType = void 0, this.vA = UU, this.blockMetadata = pU, this.seed = EU, this.topsoilBlockType = pU["Grass Block"].id, this.lowsoilBlockType = pU.Dirt.id, this.topwaterBlockType = pU.Water.id, this.worldGenerator = aU, this.oreGenerator = XU;
            const sU = Math.ceil(aU.prefabSize / 2),
              hU = {
                [dU.p.SURFACE]: HU,
                [dU.p.UNDERGROUND]: FU(dU.l.MEDIUM, lU)
              };
            this.prefabDataPerType = Object.fromEntries(Object.values(dU.p).filter((UU => Number.isInteger(UU))).map((UU => Number(UU))).map((UU => {
              const pU = hU[UU];
              if (!pU || 0 === pU.frequencyParams.prefabFrequencies.length) return [UU, null];
              const {
                density: EU,
                frequencyParams: cU
              } = pU;
              return [UU, {
                density: EU,
                distribution: new VU.g([...cU.noPrefabFrequency > 0 ? [{
                  weight: cU.noPrefabFrequency,
                  value: null
                }] : [], ...cU.prefabFrequencies.map((UU => {
                  let {
                    prefab: pU,
                    frequency: EU
                  } = UU;
                  const cU = "string" === typeof pU ? {
                      ...rU[pU],
                      name: pU
                    } : pU,
                    XU = cU.name;
                  if ("string" !== typeof pU && Object.hasOwn(rU, XU)) throw new Error(`Prefab definition "${XU}" has a built-in prefab's name`);
                  const dU = Math.floor(Math.sqrt(cU.clearingRadiusSquared));
                  if (dU > sU) throw new Error(`Prefab ${XU} has clearing radius ${dU} which is greater than the world generator's prefab radius ${sU}`);
                  if (cU.groundingRadius > aU.maxPrefabGroundingRadius) throw new Error(`Prefab ${XU} has grounding radius ${cU.groundingRadius} which is greater than the world generator's max prefab grounding radius of ${aU.maxPrefabGroundingRadius}`);
                  if ("centre" !== cU.groundingPoints && 0 === cU.groundingPoints.length) throw new Error(`Prefab ${XU} has no grounding points`);
                  const HU = cU.schematic.dimensions;
                  if (HU.x > aU.prefabSize || HU.y > aU.prefabSize || HU.z > aU.prefabSize) throw new Error(`Prefab ${XU} has dimensions ${JSON.stringify(HU)} which are too large for the world generator's prefab size of ${aU.prefabSize}`);
                  return {
                    weight: EU,
                    value: {
                      ...cU,
                      dimensionX: HU.x,
                      dimensionY: HU.y,
                      dimensionZ: HU.z
                    }
                  }
                }))])
              }]
            })))
          }
          init() {
            this.floraGenerator = new XU.d(this.blockMetadata, this.vA, `${this.seed}flora`, this.grassChance, this.tallGrassChance, this.cornChance, this.spectralGrassChance, this.pineGrassChance, this.pineFernChance, this.jungleTallGrassChance, this.catnipChance, this.autumnFernChance, {
              cactusChance: this.cactusChance,
              maxCactusHeight: this.maxCactusHeight
            }, {
              flowerPatchDistApart: this.flowerPatchDistApart,
              defaultFlowerInsidePatchSpawnChance: this.defaultFlowerInsidePatchSpawnChance,
              defaultFlowerPatchRadius: this.defaultFlowerPatchRadius,
              dandelionChance: this.dandelionChance,
              poppyChance: this.poppyChance,
              forgetMeNotChance: this.forgetMeNotChance,
              redTulipChance: this.redTulipChance,
              pinkTulipChance: this.pinkTulipChance,
              whiteTulipChance: this.whiteTulipChance,
              orangeTulipChance: this.orangeTulipChance,
              daisyChance: this.daisyChance,
              bluebellChance: this.bluebellChance,
              alliumChance: this.alliumChance,
              shadowRoseChance: this.shadowRoseChance,
              fallenMapleLeavesChance: this.fallenMapleLeavesChance,
              fallenCherryLeavesChance: this.fallenCherryLeavesChance,
              melonChance: this.melonChance,
              watermelonChance: this.watermelonChance,
              pumpkinChance: this.pumpkinChance,
              riceChance: this.riceChance,
              cranberryChance: this.cranberryChance,
              redMushroomChance: this.redMushroomChance,
              brownMushroomChance: this.brownMushroomChance,
              fatRedMushroomChance: this.fatRedMushroomChance,
              fatBrownMushroomChance: this.fatBrownMushroomChance,
              cottonChance: this.cottonChance,
              chiliPepperChance: this.chiliPepperChance,
              lavaChiliPepperChance: this.lavaChiliPepperChance,
              fallenPineConeChance: this.fallenPineConeChance
            }), this.treeChances = [{
              treeType: cU.r.Maple,
              chance: this.mapleTreeChance
            }, {
              treeType: cU.r.Pine,
              chance: this.pineTreeChance
            }, {
              treeType: cU.r.Plum,
              chance: this.plumTreeChance
            }, {
              treeType: cU.r.Cedar,
              chance: this.cedarTreeChance
            }, {
              treeType: cU.r.Aspen,
              chance: this.aspenTreeChance
            }, {
              treeType: cU.r.Jungle,
              chance: this.jungleTreeChance
            }, {
              treeType: cU.r.Palm,
              chance: this.palmTreeChance
            }, {
              treeType: cU.r.AutumnMaple,
              chance: this.autumnMapleTreeChance
            }, {
              treeType: cU.r.Pear,
              chance: this.pearTreeChance
            }, {
              treeType: cU.r.Cherry,
              chance: this.cherryTreeChance
            }, {
              treeType: cU.r.Spectral,
              chance: this.spectralTreeChance
            }, {
              treeType: cU.r.Mango,
              chance: this.mangoTreeChance
            }, {
              treeType: cU.r.AutumnAspen,
              chance: this.autumnAspenTreeChance
            }, {
              treeType: cU.r.Dead,
              chance: this.deadTreeChance
            }, {
              treeType: cU.r.FallenLog,
              chance: this.fallenLogChance
            }], this.totalTreeChance = 0;
            for (const {
                chance: UU
              }
              of this.treeChances) this.totalTreeChance += UU
          }
          xzId(UU, pU) {
            return `${UU}|${pU}`
          }
          getHeightmapVal(UU, pU) {
            return this.offsettedHeight + this._heightmapSimplex.getOctaves(UU, pU)
          }
          carveGround(UU, pU, aU) {
            return null
          }
          getTopsoilBlock(UU, pU, aU) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(UU, pU, aU, EU) {
            return this.lowsoilBlockType
          }
          getStrataBlock(UU, pU, aU, EU) {
            return 0
          }
          wastelandTables() {
            return null
          }
          getDryBedBlock(UU, pU, aU) {
            return this.getTopsoilBlock(UU, pU, aU)
          }
          getTotalTreeChance() {
            return this.totalTreeChance
          }
          hasPrefabs(UU, pU) {
            const aU = this.prefabDataPerType[UU];
            return null !== aU && aU.density === pU
          }
          canPlaceSurfacePrefab(UU, pU) {
            return !0
          }
          allowsPrefab(UU, pU, aU, EU, cU) {
            return !0
          }
          getRandomPrefab(UU, pU, aU) {
            const EU = this.prefabDataPerType[pU];
            return null === EU || EU.density !== aU ? null : EU.distribution.sample(UU)
          }
        }
        class ZU extends IU {
          constructor(UU, pU, aU, cU, XU) {
            super(UU, pU, aU, `${cU}Desert`, XU, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.treeMinDist = null, this.topsoilBlockType = pU.Sand.id, this.lowsoilBlockType = pU.Sand.id, this._heightmapSimplex = new EU.j([{
              amplitude: 2,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${cU}DesertBiomeHeightMap`)
          }
        }
        class xU extends ZU {
          constructor() {
            super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
          }
        }
        class zU extends ZU {
          constructor(UU, pU, aU, XU, HU) {
            super(UU, pU, aU, XU, HU, FU(dU.l.VERY_HIGH, [{
              Fc: "treePalmLarge1",
              frequency: 45
            }, {
              Fc: "treePalmLarge2",
              frequency: 45
            }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(cU.b.OASIS), this._heightmapSimplex = new EU.j([{
              amplitude: 1,
              frequency: 1 / 90
            }, {
              amplitude: .5,
              frequency: 1 / 35
            }], `${XU}OasisBiomeHeightMap`)
          }
          canPlaceSurfacePrefab(UU, pU) {
            return !(this.worldGenerator.getDistToLakeEdge(UU, pU, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
          }
        }
        class BU extends ZU {
          constructor(UU, pU, aU, EU, cU) {
            super(UU, pU, aU, `${EU}RedDesert`, cU), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = pU["Red Sand"].id, this.lowsoilBlockType = pU["Red Sand"].id
          }
        }
        class uU extends IU {
          constructor(UU, pU, aU, XU, HU) {
            super(UU, pU, aU, `${XU}Plains`, HU, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FU(dU.l.MEDIUM, TU, fU)), this.key = "plains", this.grassChance = .162, this.tallGrassChance = .016, this.flowerPatchDistApart = 20, this.forgetMeNotChance = 100, this.whiteTulipChance = 100, this.orangeTulipChance = 100, this.redTulipChance = 100, this.dandelionChance = 100, this.alliumChance = 100, this.watermelonChance = 20, this.cottonChance = 30, this.tags.push(cU.b.PLAINS), this.topsoilBlockType = pU["Grass Block"].id, this.lowsoilBlockType = pU.Dirt.id, this.treeMinDist = 75, this._heightmapSimplex = new EU.j([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${XU}PlainsBiomeHeightMap`)
          }
        }
        class YU extends uU {
          constructor() {
            super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
          }
        }
        class NU extends uU {
          constructor(UU, pU, aU, EU, cU) {
            super(UU, pU, aU, EU, cU, FU(dU.l.MEDIUM, [{
              Fc: "treeMapleLarge1",
              frequency: 6
            }, {
              Fc: "treeMapleLarge2",
              frequency: 9
            }])), this.key = "meadowPlains", this.grassChance = .12, this.tallGrassChance = .24, this.cornChance = 25e-5, this.flowerPatchDistApart = 5
          }
        }
        class LU extends uU {
          constructor(UU, pU, aU, EU, cU) {
            super(UU, pU, aU, EU, cU, FU(dU.l.MEDIUM, fU)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 10, this.cottonChance = 0, this.topsoilBlockType = pU.Snow.id, this.topwaterBlockType = pU.Ice.id
          }
        }
        class GU extends IU {
          constructor(UU, pU, aU, cU, XU) {
            super(UU, pU, aU, `${cU}Forest`, XU, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FU(dU.l.MEDIUM, WU.ruins, WU.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance = 8, this.brownMushroomChance = 8, this.fatRedMushroomChance = 8, this.fatBrownMushroomChance = 8, this.melonChance = 30, this.topsoilBlockType = pU["Grass Block"].id, this.lowsoilBlockType = pU.Dirt.id, this.treeMinDist = 6, this._heightmapSimplex = new EU.j([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${cU}ForestBiomeHeightMap`)
          }
        }
        class SU extends GU {
          constructor() {
            super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
          }
        }
        class iU extends GU {
          constructor() {
            super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
          }
        }
        class jU extends GU {
          constructor(UU, pU, aU, EU, XU) {
            super(UU, pU, aU, EU, XU, FU(dU.l.MEDIUM, WU.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autumnAspenTreeChance = 1, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.tags.push(cU.b.AUTUMN)
          }
        }
        class eU extends GU {
          constructor(UU, pU, aU, EU, cU) {
            super(UU, pU, aU, EU, cU, FU(dU.l.HIGH, [{
              Fc: "treeJungleLarge1",
              frequency: 20
            }, {
              Fc: "treeJungleLarge2",
              frequency: 20
            }, {
              Fc: "rockJungleLarge1",
              frequency: 8
            }, {
              Fc: "rockJungleLarge2",
              frequency: 8
            }, {
              Fc: "rockJungleLarge3",
              frequency: 8
            }, {
              Fc: "rockJungleLarge4",
              frequency: 8
            }, {
              Fc: "rockJungleLarge5",
              frequency: 8
            }, {
              Fc: "rockJungleLarge6",
              frequency: 8
            }])), this.key = "jungleForest", this.minDistanceFromOrigin = 200, this.grassChance = .01, this.tallGrassChance = .02, this.jungleTallGrassChance = .04, this.catnipChance = .02, this.flowerPatchDistApart = 12, this.melonChance = 0, this.fatRedMushroomChance = 12, this.fatBrownMushroomChance = 12, this.aspenTreeChance = 0, this.mapleTreeChance = 0, this.jungleTreeChance = 10, this.palmTreeChance = 2, this.mangoTreeChance = 2, this.topsoilBlockType = pU["Jungle Grass Block"].id
          }
        }
        class QU extends GU {
          constructor(UU, pU, aU, EU, cU) {
            super(UU, pU, aU, EU, cU, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FU(dU.l.MEDIUM, qU.ruins, qU.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this.pineFernChance = .01, this.flowerPatchDistApart = 15, this.melonChance = 0, this.fallenPineConeChance = 250, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.pineTreeChance = 15, this.cedarTreeChance = 1, this.cranberryChance = 1, this.topsoilBlockType = pU["Pine Grass Block"].id
          }
        }
        class tU extends QU {
          constructor(UU, pU, aU, EU, cU) {
            super(UU, pU, aU, EU, cU), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChance = 10, this.fallenPineConeChance = 5, this.pineGrassChance = .004, this.pineFernChance = .001, this.topsoilBlockType = pU.Snow.id, this.topwaterBlockType = pU.Ice.id
          }
        }
        class JU extends GU {
          constructor(UU, pU, aU, EU, cU) {
            super(UU, pU, aU, `${EU}Blue`, cU), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class yU extends GU {
          constructor(UU, pU, aU, EU, cU) {
            super(UU, pU, aU, EU, cU, FU(dU.l.MEDIUM, WU.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadius = 10, this.fallenCherryLeavesChance = 500, this.melonChance = 0, this.poppyChance = 0, this.daisyChance = 50, this.pinkTulipChance = 150, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class kU extends IU {
          constructor(UU, pU, aU, cU, XU) {
            super(UU, pU, aU, `${cU}RollingHills`, XU), this.key = "rollingHills", this.riceChance = 30, this.topsoilBlockType = pU["Grass Block"].id, this.treeMinDist = 25, this.offsettedHeight = 20, this._heightmapSimplex = new EU.j([{
              amplitude: 20,
              frequency: .005
            }, {
              amplitude: 4,
              frequency: 1 / 70
            }], `${cU}RollingHillsBiomeHeightMap`)
          }
        }
        class oU extends IU {
          constructor(UU, pU, aU, cU, XU) {
            super(UU, pU, aU, `${cU}SnowyMountains`, XU), this.key = "snowyMountains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.ridgedNoiseAmplitude = void 0, this.ridgedNoiseOctave1 = void 0, this.ridgedNoiseOctave2 = void 0, this.nonRidgedNoise = void 0, this.treeMinDist = 50, this.offsettedHeight = 0, this.ridgedNoiseOctave1 = new EU.j([{
              amplitude: 80,
              frequency: .005
            }], `${cU}SnowyMountainsBiomeRidgedNoise`), this.ridgedNoiseOctave2 = new EU.j([{
              amplitude: 20,
              frequency: 1 / 120
            }], `${cU}SnowyMountainsBiomeRidgedNoiseOctave2`), this.nonRidgedNoise = new EU.j([{
              amplitude: 8,
              frequency: 1 / 120
            }], `${cU}SnowyMountainsBiomeNonRidgedNoise`), this.ridgedNoiseAmplitude = (0, EU.w)(this.ridgedNoiseOctave1) + (0, EU.w)(this.ridgedNoiseOctave2)
          }
          getHeightmapVal(UU, pU) {
            const aU = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(UU, pU)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(UU, pU));
            return this.offsettedHeight + aU + this.nonRidgedNoise.getOctaves(UU, pU)
          }
          getTopsoilBlock(UU, pU, aU) {
            return pU > 80 ? this.blockMetadata.Snow.id : pU > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
          }
          getLowsoilBlockType(UU, pU, aU, EU) {
            return pU > 85 && pU >= EU - 2 ? this.blockMetadata.Snow.id : pU > 57 ? this.blockMetadata.Stone.id : pU > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
          }
        }
        class gU extends uU {
          constructor(UU, pU, aU, cU, XU) {
            super(UU, pU, aU, cU, XU, FU(dU.l.HIGH, [{
              Fc: "treeSpectralLarge1",
              frequency: 4
            }, {
              Fc: "treeSpectralLarge2",
              frequency: 4
            }, {
              Fc: "rockSnowLarge1",
              frequency: 18
            }, {
              Fc: "rockSnowLarge2",
              frequency: 18
            }, {
              Fc: "rockSnowLarge3",
              frequency: 18
            }, {
              Fc: "ruinSnowSmall1",
              frequency: 4
            }, {
              Fc: "ruinSnowSmall2",
              frequency: 4
            }, {
              Fc: "ruinSnowSmall3",
              frequency: 4
            }, {
              Fc: "ruinSnowSmall4",
              frequency: 4
            }, {
              Fc: "ruinSnowMedium1",
              frequency: 4
            }, {
              Fc: "ruinSnowMedium2",
              frequency: 4
            }, {
              Fc: "ruinSnowLarge1",
              frequency: 3
            }, {
              Fc: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsPlains", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .02, this.spectralTreeChance = 1, this.shadowRoseChance = 8, this.topsoilBlockType = pU["Packed Snow"].id, this.lowsoilBlockType = pU.Snow.id, this.topwaterBlockType = pU.Ice.id, this._heightmapSimplex = new EU.j([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${cU}FrozenBadlandsPlainsHeightMap`)
          }
        }
        class mU extends GU {
          constructor(UU, pU, aU, cU, XU) {
            super(UU, pU, aU, cU, XU, FU(dU.l.HIGH, [{
              Fc: "treeSpectralLarge1",
              frequency: 8
            }, {
              Fc: "treeSpectralLarge2",
              frequency: 8
            }, {
              Fc: "rockSnowLarge1",
              frequency: 4
            }, {
              Fc: "rockSnowLarge2",
              frequency: 4
            }, {
              Fc: "rockSnowLarge3",
              frequency: 4
            }, {
              Fc: "ruinSnowSmall1",
              frequency: 6
            }, {
              Fc: "ruinSnowSmall2",
              frequency: 6
            }, {
              Fc: "ruinSnowSmall3",
              frequency: 6
            }, {
              Fc: "ruinSnowSmall4",
              frequency: 6
            }, {
              Fc: "ruinSnowMedium1",
              frequency: 4
            }, {
              Fc: "ruinSnowMedium2",
              frequency: 4
            }, {
              Fc: "ruinSnowLarge1",
              frequency: 3
            }, {
              Fc: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsForest", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.melonChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.brownMushroomChance = 0, this.fatBrownMushroomChance = 0, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .08, this.spectralTreeChance = 8, this.shadowRoseChance = 8, this.topsoilBlockType = pU["Packed Snow"].id, this.lowsoilBlockType = pU.Snow.id, this.topwaterBlockType = pU.Ice.id, this.treeMinDist = 7, this._heightmapSimplex = new EU.j([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${cU}FrozenBadlandsForestHeightMap`)
          }
        }
        class wU extends IU {
          constructor(UU, pU, aU, XU, dU, HU) {
            super(UU, pU, aU, `${XU}Custom_${HU.aX}_${HU.EX}`, dU), this.key = "custom", this.grassChance = 0, this.tallGrassChance = 0, this.mapleTreeChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.flowerPatchDistApart = null, this.treeMinDist = null, this.topsoilBlockType = (0, cU.D)(HU.aX, pU), this.lowsoilBlockType = (0, cU.D)(HU.EX, pU), this._heightmapSimplex = new EU.j([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${XU}CustomBiomeHeightMap`)
          }
        }
      },
      67605: (UU, pU, aU) => {
        aU.d(pU, {
          e: () => DU,
          h: () => VU,
          l: () => KU,
          n: () => nU
        });
        var EU = aU(67561),
          cU = aU(67571),
          XU = aU(67507),
          dU = aU(455),
          HU = aU(67498),
          sU = aU(4822),
          hU = aU(67556);
        class DU {
          constructor(UU, pU, aU, cU, dU, sU) {
            this.biomePointGen = void 0, this.biomeOffsetSimplex = void 0, this.biomeOffsetBound = void 0, this.veryHighSurfacePrefabCells = new WeakMap, this.baseBiome = void 0, this.biomesTotalFrequency = void 0, this.UX = void 0, this.anyStrata = void 0, this.biomeFrequencies = void 0, this.seed = void 0, this.blockMetadata = void 0, this.vA = void 0, this.mostRecentlyAccessedPtForBiome = [0, 0], this.mostRecentlyAccessedBiome = void 0, this.biomesByPoint = new Map, this.mostRecentlyAccessedModifierPt = [0, 0], this.mostRecentlyAccessedModifier = void 0, this.lastBiomeOffsetAtX = NaN, this.lastBiomeOffsetAtZ = NaN, this.lastBiomeOffsets = [0, 0], this.lastScatteredLakeCellX = NaN, this.lastScatteredLakeCellZ = NaN, this.lastScatteredLakeCellResult = !1, this.seed = aU, this.blockMetadata = dU, this.vA = cU, this.biomePointGen = new HU.c("biome", 150, !1, !0, aU, 3, cU), this.biomeOffsetSimplex = new XU.j([{
              amplitude: 1,
              frequency: .2
            }, {
              amplitude: 5,
              frequency: 1 / 70
            }], `${aU}BiomeOffsetSimplex`), this.biomeOffsetBound = Math.ceil((0, XU.w)(this.biomeOffsetSimplex)), this.baseBiome = new EU.i(cU, dU, UU, aU, {
              oreGenerator: pU
            }), this.baseBiome.init(), this.UX = sU, this.anyStrata = sU.some((UU => {
              let {
                biome: pU
              } = UU;
              return pU.strataDepth > 0
            })), this.biomesTotalFrequency = 0, this.biomeFrequencies = new Array(this.UX.length);
            for (let EU = 0; EU < this.UX.length; EU++) {
              const UU = this.UX[EU],
                {
                  biome: pU,
                  frequency: aU,
                  altBiome: cU
                } = UU;
              if (this.biomeFrequencies[EU] = aU, null !== cU) {
                if (cU.init(), cU.minDistanceFromOrigin > 0) throw new Error(`Alt Biomes cannot have non-zero minDistanceFromOrigin: biomeId = ${EU}`);
                let UU = !1;
                for (let pU = 0; pU < this.UX.length; pU++)
                  if (this.UX[pU].biome === cU) {
                    UU = !0;
                    break
                  } if (!UU) throw new Error(`Alt Biome not found in list of biomes: biomeId = ${EU}`)
              } else if (pU.minDistanceFromOrigin > 0) throw new Error(`Biome has non-zero minDistanceFromOrigin, but no altBiome: biomeId = ${EU}`);
              this.biomesTotalFrequency += aU, pU.init()
            }
          }
          generate(UU, pU) {
            const [aU, EU] = this.getBiomeOffsets(UU, pU), cU = this.biomePointGen.getKClosestPointsWithWeights(UU + aU, pU + EU, 60), XU = [];
            for (let dU = 0; dU < cU.length; dU++) {
              const UU = cU[dU],
                {
                  biome: pU,
                  biomeId: aU
                } = this.getBiomeForBiomePoint(UU.pt),
                EU = {
                  weight: UU.weight,
                  biome: pU,
                  biomeId: aU,
                  biomeModifiers: null
                };
              0 === dU && (EU.biomeModifiers = this.getBiomeModifiersForBiomePoint(UU.pt)), XU.push(EU)
            }
            return XU
          }
          getBiome(UU, pU) {
            const [aU, EU] = this.getBiomeOffsets(UU, pU), cU = this.biomePointGen.getClosestPoint(UU + aU, pU + EU);
            return this.getBiomeForBiomePoint(cU)
          }
          regionMayHaveScatteredLakes(UU, pU) {
            const aU = this.biomePointGen.gridSize;
            if (UU >= this.lastScatteredLakeCellX * aU + this.biomeOffsetBound && UU < (this.lastScatteredLakeCellX + 1) * aU - this.biomeOffsetBound && pU >= this.lastScatteredLakeCellZ * aU + this.biomeOffsetBound && pU < (this.lastScatteredLakeCellZ + 1) * aU - this.biomeOffsetBound) return this.lastScatteredLakeCellResult;
            const [EU, cU] = this.getBiomeOffsets(UU, pU), XU = UU + EU, dU = pU + cU, HU = this.biomePointGen.getCellCoordFromGlobalCoord(XU, dU), sU = HU[0], hU = HU[1];
            if (sU === this.lastScatteredLakeCellX && hU === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
            let DU = !1;
            for (const vU of this.biomePointGen.getPointsAroundPoint(XU, dU))
              if (this.getBiomeForBiomePoint(vU).biome.hasScatteredLakes) {
                DU = !0;
                break
              } return this.lastScatteredLakeCellX = sU, this.lastScatteredLakeCellZ = hU, this.lastScatteredLakeCellResult = DU, DU
          }
          regionMayHaveVeryHighSurfacePrefabs(UU, pU, aU, EU) {
            const XU = this.biomePointGen.gridSize,
              dU = Math.floor((UU - this.biomeOffsetBound) / XU),
              HU = Math.floor((pU - this.biomeOffsetBound) / XU),
              sU = Math.floor((aU + this.biomeOffsetBound) / XU),
              hU = Math.floor((EU + this.biomeOffsetBound) / XU);
            for (let DU = dU; DU <= sU; DU++)
              for (let UU = HU; UU <= hU; UU++) {
                const pU = this.biomePointGen.getPointsAroundPoint(DU * XU, UU * XU);
                let aU = this.veryHighSurfacePrefabCells.get(pU);
                if (void 0 === aU) {
                  aU = !1;
                  for (const UU of pU)
                    if (this.getBiomeForBiomePoint(UU).biome.hasPrefabs(cU.p.SURFACE, cU.l.VERY_HIGH)) {
                      aU = !0;
                      break
                    } this.veryHighSurfacePrefabCells.set(pU, aU)
                }
                if (aU) return !0
              }
            return !1
          }
          getBiomeOffsets(UU, pU) {
            if (UU === this.lastBiomeOffsetAtX && pU === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
            const aU = Math.floor(this.biomeOffsetSimplex.getOctaves(UU, pU)),
              EU = Math.floor(this.biomeOffsetSimplex.getOctaves(UU + 500, pU + 860));
            return this.lastBiomeOffsetAtX = UU, this.lastBiomeOffsetAtZ = pU, this.lastBiomeOffsets[0] = aU, this.lastBiomeOffsets[1] = EU, this.lastBiomeOffsets
          }
          getBiomeForBiomePoint(UU) {
            if (this.mostRecentlyAccessedBiome && UU[0] === this.mostRecentlyAccessedPtForBiome[0] && UU[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
            const pU = (0, hU.f)(UU[0], UU[1]);
            let aU = this.biomesByPoint.get(pU);
            return void 0 === aU && (aU = this.pickBiomeForBiomePoint(UU), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(pU, aU)), this.mostRecentlyAccessedBiome = aU, this.mostRecentlyAccessedPtForBiome[0] = UU[0], this.mostRecentlyAccessedPtForBiome[1] = UU[1], aU
          }
          pickBiomeForBiomePoint(UU) {
            const pU = Math.max(Math.abs(UU[0]), Math.abs(UU[1])),
              aU = new sU.j(`${UU[0]}|${UU[1]}|${this.seed}`);
            let EU = MU(this.biomeFrequencies, this.biomesTotalFrequency, aU),
              cU = this.UX[EU].biome;
            if (pU < cU.minDistanceFromOrigin) {
              cU = this.UX[EU].altBiome;
              for (let UU = 0; UU < this.UX.length; UU++)
                if (this.UX[UU].biome === cU) {
                  EU = UU;
                  break
                }
            }
            return {
              biome: cU,
              biomeId: EU
            }
          }
          getBiomeModifiersForBiomePoint(UU) {
            if (this.mostRecentlyAccessedModifier && UU[0] === this.mostRecentlyAccessedModifierPt[0] && UU[1] === this.mostRecentlyAccessedModifierPt[1]) return this.mostRecentlyAccessedModifier;
            const {
              biomeId: pU
            } = this.getBiomeForBiomePoint(UU), {
              cX: aU,
              stoneFrequencies: EU,
              stonesTotalFrequency: cU
            } = this.UX[pU], XU = {
              stoneTypeId: aU[MU(EU, cU, new sU.j(`${UU[0]}|${UU[1]}|${this.seed}Modifiers`))].stoneId
            };
            return this.mostRecentlyAccessedModifier = XU, this.mostRecentlyAccessedModifierPt[0] = UU[0], this.mostRecentlyAccessedModifierPt[1] = UU[1], XU
          }
          getBiomeInfoForChunkFill(UU, pU, aU) {
            const EU = {
              biomeIds: new XU.g(this.vA, [UU, pU]),
              stoneTypeIds: new XU.g(this.vA, [UU, pU])
            };
            for (let cU = UU; cU < UU + this.vA; cU++)
              for (let UU = pU; UU < pU + this.vA; UU++) EU.biomeIds.set(cU, UU, aU.biomeId(cU, UU)), EU.stoneTypeIds.set(cU, UU, aU.stoneTypeId(cU, UU));
            return EU
          }
          getBiomeFromId(UU) {
            return this.UX[UU].biome
          }
        }

        function vU(UU) {
          let pU = 0;
          const aU = [];
          for (const EU of UU) pU += EU.frequency, aU.push(EU.frequency);
          return {
            cX: UU,
            stoneFrequencies: aU,
            stonesTotalFrequency: pU
          }
        }

        function AU(UU) {
          return [{
            stoneId: UU.Stone.id,
            frequency: 100
          }, {
            stoneId: UU.Andesite.id,
            frequency: 4
          }, {
            stoneId: UU.Diorite.id,
            frequency: 2
          }, {
            stoneId: UU.Granite.id,
            frequency: 1
          }]
        }

        function nU(UU) {
          return vU(AU(UU))
        }

        function MU(UU, pU, aU) {
          const EU = aU.next() * pU;
          let cU = 0,
            XU = 0;
          for (; cU <= EU;) cU += UU[XU], XU++;
          return XU - 1
        }

        function KU(UU) {
          let {
            vA: pU,
            blockMetadata: aU,
            worldGenerator: cU,
            seed: XU,
            biomeOpts: dU
          } = UU;
          const HU = new EU.v(pU, aU, cU, XU, dU),
            sU = new EU.F(pU, aU, cU, XU, dU),
            hU = new EU.J(pU, aU, cU, XU, dU),
            DU = new EU.V(pU, aU, cU, XU, dU),
            vU = new EU.R(pU, aU, cU, XU, dU),
            AU = new EU.w(pU, aU, cU, XU, dU),
            MU = new EU.U(pU, aU, cU, XU, dU),
            KU = new EU.L(pU, aU, cU, XU, dU),
            VU = new EU.P(pU, aU, cU, XU, dU),
            bU = new EU.bb(pU, aU, cU, XU, dU),
            CU = new EU.E(pU, aU, cU, XU, dU),
            rU = new EU.b(pU, aU, cU, XU, dU),
            TU = new EU.Y(pU, aU, cU, XU, dU),
            fU = new EU.$(pU, aU, cU, XU, dU),
            WU = new EU.m(pU, aU, cU, XU, dU),
            qU = new EU.q(pU, aU, cU, XU, dU),
            lU = new EU.cb(pU, aU, cU, XU, dU),
            RU = new EU.fb(pU, aU, cU, XU, dU),
            FU = new EU.G(pU, aU, cU, XU, dU),
            PU = new EU.C(pU, aU, cU, XU, dU),
            IU = new EU.A(pU, aU, cU, XU, dU),
            ZU = nU(aU);
          return [{
            biome: CU,
            frequency: 2,
            altBiome: AU
          }, {
            biome: HU,
            frequency: 23,
            altBiome: null
          }, {
            biome: hU,
            frequency: 8,
            altBiome: null
          }, {
            biome: PU,
            frequency: 2,
            altBiome: vU
          }, {
            biome: sU,
            frequency: 1,
            altBiome: null
          }, {
            biome: DU,
            frequency: 4,
            altBiome: null
          }, {
            biome: CU,
            frequency: 6,
            altBiome: AU
          }, {
            biome: vU,
            frequency: 62,
            altBiome: null
          }, {
            biome: PU,
            frequency: 2,
            altBiome: vU
          }, {
            biome: FU,
            frequency: 4,
            altBiome: null
          }, {
            biome: RU,
            frequency: 2,
            altBiome: null
          }, {
            biome: lU,
            frequency: 4,
            altBiome: null
          }, {
            biome: AU,
            frequency: 16,
            altBiome: null
          }, {
            biome: qU,
            frequency: 4,
            altBiome: null
          }, {
            biome: KU,
            frequency: 6,
            altBiome: null
          }, {
            biome: rU,
            frequency: 6,
            altBiome: null
          }, {
            biome: MU,
            frequency: 24,
            altBiome: null
          }, {
            biome: IU,
            frequency: 2,
            altBiome: AU
          }, {
            biome: qU,
            frequency: 2,
            altBiome: null
          }, {
            biome: CU,
            frequency: 4,
            altBiome: AU
          }, {
            biome: VU,
            frequency: 12,
            altBiome: AU
          }, {
            biome: IU,
            frequency: 2,
            altBiome: AU
          }, {
            biome: bU,
            frequency: 2,
            altBiome: AU
          }, {
            biome: TU,
            frequency: 32,
            altBiome: null
          }, {
            biome: fU,
            frequency: 16,
            altBiome: null
          }, {
            biome: WU,
            frequency: 4,
            altBiome: null
          }].map((UU => ({
            ...UU,
            ...ZU
          })))
        }

        function VU(UU, pU) {
          let {
            vA: aU,
            blockMetadata: cU,
            worldGenerator: XU,
            seed: HU,
            biomeOpts: sU
          } = pU;
          if (0 === UU.length) throw new Error("buildCustomBiomes requires at least one custom biome");
          return UU.map((UU => {
            const pU = new EU.r(aU, cU, XU, HU, sU, UU),
              hU = UU.cX.map((UU => ({
                stoneId: (0, dU.D)(UU.blockName, cU),
                frequency: UU.frequency
              })));
            return {
              biome: pU,
              frequency: UU.frequency,
              altBiome: null,
              ...vU(hU)
            }
          }))
        }
      },
      67598: (UU, pU, aU) => {
        aU.d(pU, {
          c: () => bU
        });
        var EU = aU(67571),
          cU = aU(67507),
          XU = aU(2302),
          dU = aU.n(XU),
          HU = aU(455),
          sU = aU(67459),
          hU = aU.n(sU),
          DU = aU(44266),
          vU = aU(67575),
          AU = aU(67577),
          nU = aU(67585);

        function MU(UU, pU, aU) {
          const EU = new AU.d;
          for (const cU of aU) {
            const UU = EU.get(cU.chunkX, cU.chunkY, cU.chunkZ);
            if (!(0, HU.I)(UU)) throw new Error(`Duplicate chunk at ${cU.chunkX}, ${cU.chunkY}, ${cU.chunkZ}`);
            EU.set(cU.chunkX, cU.chunkY, cU.chunkZ, cU.rle)
          }
          return new vU.d(UU, {
            x: 0,
            y: 0,
            z: 0
          }, pU, EU)
        }
        const KU = {
            platformStone: MU("platformStone", {
              x: 41,
              y: 14,
              z: 41
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, nU.d)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, nU.d)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB1gjdBgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAApYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBHRoABQQBgQEfAAEf+gYABQIBgQEaAAUCAYEBGgAFAgGIARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAHVCAEfHgAB1gjbBgAFAgGBARoABQIBiAEaAAUCAYEBGgAFBAGBAR4AAZYBAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgKBARkABQICgQEZAAUCAYEBAR0ZAAUEAYEBAYgBHQADgQEdAAMfHQADHB0AAxwdAAEcAh0dAAId2gUABQICgQEZAAUCAoEBGQAFAgKBARkABB8BAgKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHQEcHgACHboFAAUcBIEBFwAFHAOBAQEfFwAFHAKBAQEfGAAFHAKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHAIdHQACHboFAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAGHAEiGQAGHJoHAAkcFwAHHAEiGAAGHAEiGQAGHJoHAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAHHBkABhyaBwAJHBcACBwYAAYcASIZAAYcmgcACRwXAAgcGAAGHAEiGQADHAIiARyaBwAFHASBARcABRwDgQEBHxcABRwCgQEBHxgAASIBHAIiARwCgQEdAAKBAQGIAR0AAx8dAAMcHQABHQIcHQACHQEcHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAQfAQICgQEdAAOBAR0AAx8dAAMcHQABHQIcHgABHAEdHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAUEAoEBHQADgQEdAAMfHQADHB0AAh0BHB4AAh35BQAFAgEdGgAFAgGIARoABQIBgQEaAAUEAYEBHgAB1QgBHx4AAdYI2wYABQIBiAEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBARoAApYBAwABHfoGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBGgAB1QgBlgEDAAEfGgAB1gjfBgA=")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, nU.d)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwBIgIcAR8GBAMAAR0BlgECAAGWAQYAAZYB9AYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYgBCwQBHwkcAR8GBA0AAZYBAdUICwABlgETAAHWCNQGAAKBAQsCCRwHAgMAAoEBCwIJHAcCAwACgQELAgkcBwIDAAEdAYgBCgQBAgEcASIHHAECBgQGAAKWAQMAAZYBAQAB1QgDgQEHAAOBAQHVCAGWARAAAdYIAx8HAAMfAdYIEgADHAcAAxwTAAMdBwADHBUAAR0HAAMcHQABHAIdHQACHaoFAA2BAQccCIEBBAAHgQEBiAEFgQEHHAiBAQQABoEBAYgBAR0FgQEHHAiBAQQAAR0BiAELgQECIgUcCIEBBwABHQYfA4EBBwADgQEFHw4AAx8HAAMfEwADHAcAAxwTAAEdAhwHAAMcEwABHQEcAR0HAAIcAR0UAAIdBwABHQEcAR0dAAIdtAUAA4EBBxwDgQETAAOBAQccAoEBAYgBEwADgQECIgIcAiIBHAKBAQEdEwADgQEHAAKBAQGIARMAAYgBAoEBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAIdARwHAAMdFAACHQcAAR3XBQABgQEHHAGBARcAAYEBBBwBIgIcAYEBFwABHwcAAR+3BwABgQEHHAGBARcAAR8HAAEfx78BAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, nU.d)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAdYI3QYABYEBGwAFgQEbAAOBAQGIAQEdGwAEgQEBiAEbAAUf+9YBAA==")
            }]),
            smp2SpawnHub: MU("smp2SpawnHub", {
              x: 64,
              y: 24,
              z: 64
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, nU.d)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, nU.d)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, nU.d)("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AgEAGwQBHwMCDgABlwGxBwABBB8CAQAXBAgCCQABlgEOAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAEEHwIBABcECAICAAGWAQUAAZYBAwABlwEKAAGWAQWBAQMcGAAFgQEDHBgAAR8DgQEBHxwAAxwdAAMcHQACHAEdHQACHB4AAhwBHR0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARsAAYEBARwBgQEBHASBARgAAYEBBBwBgQECHBgAAYgBA4EBARwDgQEbAAGBAQQcGwAFgQGAAgACBB4CAgAWBAgCGAAFgQEDHBgABYEBAxwYAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGwAIgQEYAAiBARgACIEBGwAFgQEbAAWBAYACAAIEHgICABYECAIWAAGWAQEABYEBAxwYAAGIAQSBAQMcGAABHwOBAQEfHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHgACHB0AAR0CHB0AAxwdAAMcHQADHBwAAR8DHAEfGwABiAEBHAGBAQEcAYEBGwABgQEBHAGBAQEcBIEBGAABgQEEHAGBAQIcGAAEgQEBHAOBARsAAYEBBBwbAAGIAQSBAYACAAMEDAIGBAsCAwAMBAYAAwQIAhgAAYgBA4EBAYgBAxwYAAEdAYgBA4EBGwAFH5sDAAUfGwABHQEAAYEBAQABgQEbAAGIAQEAAYEBAQAEgQEYAAGBAQQAAYEBGgAEgQEBAAKBAQGIARsAAYgBHwABHQGIAQOBAYACAAcEBQIKBAoCBwAFBAoACgTABwAgBOAHAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, nU.d)("HwIBBB4CAQQBAAQcFQAFHAIAAxwXAAEdAhz8AwAFgQEcAAEcAYEBARwcAAEdA4EBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAUcAgADHBcAAxz8AwAFgQEcAAEcAYEBARwcAAGIAQOBAQEdHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAQcAR0CAAEdAhwXAAIcAR38AwAFgQEbAAWBARsABIEBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEBgIMHwEdAwIBHQIfBQIBBAEAAh0CHBUAAYgBA4EBAR0bAASBAQGIARsABR+bAwAFHxsABYEBGwAFgQEcAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAASBAQGIAYICAB8CAQQGAgEfDAQCAgQEBQIBBBoABIEBAYgBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxwAARwBgQEBHB0AARwBgQEBHB0AARwBgQEBHBwABYEBGwAEgQEBiAEbAAOBAQGIAQEdggIAHwIBBAYCAR8MBAICBAQFAgEEGgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAARwBgQEBHBwABYEBwgIAHgICBAMCBB8MBAICBAQEAgGBARsAAYgBBIEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAGIAQSBAcICAB4CAgQDAgEfDwQCAgQEBAIBgQENAAGWAQ0AAR0BiAEDgQEbAAGIAQOBAQGIARsABR+bAwAFHxsABIEBAR0bAAWBARsAAYgBBIEBGwABHQGIAQOBAcICAB4CAgQDAgEfDwQCAgkEHQABlgGkBwAeAgIEAwIBHw8EAgIJBMIHAB4CAgQDAgEfDwQCAgkECwABmwG2BwAeAgIEAwIBHw8EAgIJBAwAAZsBBAABlgGwBwAeAgIEAwIBHw8EAgIJBAkAAZYBuAcAHwIBBAMCAR8PBAICCgQHAAGWARYAAZYBogcAHwIBBAMCAR8PBAICCgQdAAGWAaMHAB8CAQQDAgEfDwQCAgoEwQcAHwIBBAMCAR0PBAICCgQPAAIwsAcAHwIBBAMCAR8PBAICCgQPAAIwsAcAHwIBBAMCAR0OBAMCCgQbAAGdAaUHAB4CAgQVAgkEGwABnQEBAAGdAaQHAB4CAgQUAgoEwgcAHgICBAQCCAQGAgwEwgcAHQIDBAMCAR0ZBA4AARkGEwEZGAABGQYAARkYAAEZBgABGRcAAdUQARkGAAEZAdMQFgAB4RACNAQAAjQB3xAYAAY0jgYAHQIDBAMCAR8IBAYCCwQOAAETBgABEwGWAVYAAZ0RCAABmxEWAAGpEQI3BAACNwGnERgABjeOBgAcAgQEAwIBHwgEBgIKBA8AARMGAAETVwAB1RAIAAHTEBYAAeEQAjQEAAI0Ad8QGAAGNI4GABsCBQQIAgQEBgIJBAUAAxwBHQGIAQOBAQMAARMGAAETEAABiAEDgQEBiAEbAAUfIgABnREIAAGbERYAAakRAjcEAAI3AacRGAAGN7ECAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAGwIFBAgCEwQFAAMcBYEBAwABGQYTARkNAAMcBYEBAwABGQYAARkQAAEfA4EBAR8DAAEZBgABGREAAxwDAAHVEAEZBgABGQHTEBAAAxwDAAHhEAI0BAACNAHfEBAAAxwFAAY0EgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8bAAGBAQEcAYEBARwBgQEYAASBAQEcAYEBARwBgQEYAAIcAYEBBBwBgQEYAAOBAQEcBIEBGAAEHAGBARsABIEBAYgBmwIAGwIFBAgCEwQFAAMcBYEBBAABlgELAAGWAQcAAxwFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGAAIgQEYAAiBARgACIEBGAAFgQEbAAWBAZsCABoCBgQIAhIEBgADHASBAQGIAREAAZYBBgADHAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARgABIEBARwBgQEBHAGBARgAAhwBgQEEHAGBARgAA4EBARwDgQEBiAEYAAQcAYEBGwAFgQGbAgAYAggECAIQBAgAAxwBiAECgQEBiAEBHRsABIEBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAYEBGAAEgQEBAAGBAQEAAYEBGgABgQEEAAGIARgAAR0BiAEBgQEBAAKBAQGIAQEdHAABgQEbAAWBAZsCAAoCBAQGAhYEBAAGBAgAAZwBCAABlgG6BwAgBBsAAZwBxAcA")
            }])
          },
          VU = [];
        class bU {
          constructor(UU, pU) {
            this.vA = pU, this.chunkToFixedPointPrefabs = void 0;
            const aU = {},
              EU = pU + rU;
            for (const {
                Fc: cU,
                x: XU,
                y: dU,
                z: HU
              }
              of UU) {
              const UU = KU[cU];
              if (void 0 === UU) throw new Error(`Fixed-point prefab "${cU}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
              const {
                dimensions: sU
              } = UU, hU = sU.x, DU = sU.y, vU = sU.z, AU = XU - (hU >> 1), nU = HU - (vU >> 1), MU = AU + hU - 1, VU = nU + vU - 1, bU = {
                schematic: UU,
                bottomLeftX: AU,
                bottomLeftZ: nU,
                floorY: dU,
                ceilingY: dU + DU - 1,
                topRightX: MU,
                topRightZ: VU
              }, CU = AU - EU, rU = MU + EU, TU = nU - EU, fU = VU + EU, WU = Math.floor(CU / pU) * pU, qU = Math.floor(TU / pU) * pU;
              for (let EU = WU; EU <= rU; EU += pU)
                for (let UU = qU; UU <= fU; UU += pU) {
                  const pU = this.getKeyForChunk(EU, UU);
                  aU[pU] ??= [], aU[pU].push(bU)
                }
            }
            this.chunkToFixedPointPrefabs = aU
          }
          fixedPointPrefabsForChunk(UU, pU) {
            var aU;
            return null !== (aU = this.chunkToFixedPointPrefabs[this.getKeyForChunk(UU, pU)]) && void 0 !== aU ? aU : VU
          }
          getFixedPointPrefabInfoForChunk(UU, pU) {
            const aU = this.getKeyForChunk(UU, pU),
              XU = this.chunkToFixedPointPrefabs[aU];
            if (void 0 === XU) return {
              fixedPointPrefabsForChunk: VU,
              nearestFixedPrefabInfoForChunk: null
            };
            const dU = new CU(XU);
            return {
              fixedPointPrefabsForChunk: XU,
              nearestFixedPrefabInfoForChunk: cU.q.create(this.vA, [UU, pU], EU.i.NumFields, dU)
            }
          }
          static smoothHeightmapForFixedPointPrefab(UU, pU, aU, cU) {
            if (null === cU) return null;
            const XU = cU.getOrGenerate(UU, pU, EU.i.DistanceToNearestFixedPrefab);
            if (XU > rU) return null;
            let dU = XU / rU;
            dU *= dU;
            const HU = cU.getOrGenerate(UU, pU, EU.i.HeightOfNearestFixedPrefab);
            return Math.floor(aU * dU + (1 - dU) * HU)
          }
          static isNearFixedPointPrefab(UU, pU, aU) {
            if (null === aU) return !1;
            return aU.getOrGenerate(UU, pU, EU.i.DistanceToNearestFixedPrefab) <= rU
          }
          static isWithinFixedPointPrefab(UU, pU, aU) {
            if (null === aU) return !1;
            return 0 === aU.getOrGenerate(UU, pU, EU.i.DistanceToNearestFixedPrefab)
          }
          static getBlockFromFixedPointPrefab(UU, pU, aU, EU, cU) {
            const {
              bottomLeftX: XU,
              bottomLeftZ: dU,
              floorY: HU,
              ceilingY: sU,
              topRightX: hU,
              topRightZ: DU
            } = EU;
            if (UU < XU || hU < UU || pU < HU || sU < pU || aU < dU || DU < aU) return 0;
            const vU = UU - XU,
              AU = pU - HU,
              nU = aU - dU;
            return cU.get(vU, AU, nU)
          }
          getKeyForChunk(UU, pU) {
            return `${UU}|${pU}`
          }
          static getDecodedPrefabSchematic(UU) {
            const pU = UU.name,
              aU = bU.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(pU);
            if (!(0, HU.I)(aU)) return aU;
            const {
              dimensions: EU
            } = UU, cU = hU()(new Uint16Array(EU.x * EU.y * EU.z), [EU.x, EU.y, EU.z]);
            for (let XU = 0; XU < EU.x; XU += HU.w)
              for (let pU = 0; pU < EU.y; pU += HU.w)
                for (let aU = 0; aU < EU.z; aU += HU.w) {
                  const dU = hU()(new Uint16Array(HU.w * HU.w * HU.w), [HU.w, HU.w, HU.w]),
                    sU = UU.getRLEChunk((0, HU.O)(XU), (0, HU.O)(pU), (0, HU.O)(aU));
                  DU.decode(sU, dU.data);
                  const vU = Math.min(HU.w, EU.x - XU),
                    AU = Math.min(HU.w, EU.y - pU),
                    nU = Math.min(HU.w, EU.z - aU);
                  for (let UU = 0; UU < vU; UU++)
                    for (let EU = 0; EU < AU; EU++)
                      for (let HU = 0; HU < nU; HU++) {
                        const sU = dU.get(UU, EU, HU),
                          hU = XU + UU,
                          DU = pU + EU,
                          vU = aU + HU;
                        cU.set(hU, DU, vU, sU)
                      }
                }
            return bU.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.set(pU, cU), cU
          }
        }
        bU.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE = new(dU())({
          max: 100,
          ttl: 6e4,
          updateAgeOnGet: !0
        });
        class CU {
          constructor(UU) {
            this.fixedPointPrefabsForChunk = UU
          }
          generateAndSet(UU, pU, aU) {
            let cU = rU + 1,
              XU = 0;
            for (const EU of this.fixedPointPrefabsForChunk) {
              const {
                bottomLeftX: aU,
                bottomLeftZ: dU,
                topRightX: HU,
                topRightZ: sU
              } = EU, hU = Math.max(aU - UU, 0, UU - HU) + Math.max(dU - pU, 0, pU - sU);
              hU < cU && (cU = hU, XU = EU.floorY)
            }
            aU.set(UU, pU, EU.i.DistanceToNearestFixedPrefab, cU), aU.set(UU, pU, EU.i.HeightOfNearestFixedPrefab, XU)
          }
        }
        const rU = 12
      },
      67565: (UU, pU, aU) => {
        aU.d(pU, {
          d: () => dU
        });
        var EU = aU(67507),
          cU = aU(67498),
          XU = aU(4822);
        class dU {
          constructor(UU, pU, aU, EU, dU, HU, sU, hU, DU, vU, AU, nU, MU, KU) {
            let {
              cactusChance: VU,
              maxCactusHeight: bU
            } = MU;
            this.columnRandom = new XU.j(""), this.flowerPatchRandom = new XU.j(""), this.cactusRandom = new XU.j(""), this.blockMetadata = void 0, this.seed = void 0, this.grassChance = void 0, this.tallGrassChance = void 0, this.cornChance = void 0, this.spectralGrassChance = void 0, this.pineGrassChance = void 0, this.pineFernChance = void 0, this.jungleTallGrassChance = void 0, this.catnipChance = void 0, this.autumnFernChance = void 0, this.cactusChance = void 0, this.maxCactusHeight = void 0, this.doFlowerGen = void 0, this.flowerInfos = void 0, this.totalFlowerPatchChance = void 0, this.flowerPatchPointGen = void 0, this.vA = void 0, this.maxPatchRadius = void 0, this.grassId = void 0, this.tallGrassId = void 0, this.tallGrassTopId = void 0, this.cornSeedsId = void 0, this.cornPlantId = void 0, this.spectralGrassId = void 0, this.pineGrassId = void 0, this.pineFernId = void 0, this.jungleTallGrassId = void 0, this.jungleTallGrassTopId = void 0, this.catnipId = void 0, this.autumnFernId = void 0, this.cactusId = void 0, this.fatCactusId = void 0, this.blockMetadata = UU, this.seed = aU, this.grassChance = EU, this.tallGrassChance = dU, this.cornChance = HU, this.spectralGrassChance = sU, this.pineGrassChance = hU, this.pineFernChance = DU, this.jungleTallGrassChance = vU, this.catnipChance = AU, this.autumnFernChance = nU, this.cactusChance = VU, this.maxCactusHeight = bU, this.vA = pU, this.flowerInfos = [{
              flower: "Dandelion",
              patchChance: KU.dandelionChance,
              insidePatchSpawnChance: KU.defaultFlowerInsidePatchSpawnChance,
              patchRadius: KU.defaultFlowerPatchRadius
            }, {
              flower: "Poppy",
              patchChance: KU.poppyChance,
              insidePatchSpawnChance: KU.defaultFlowerInsidePatchSpawnChance,
              patchRadius: KU.defaultFlowerPatchRadius
            }, {
              flower: "Forget-me-not",
              patchChance: KU.forgetMeNotChance,
              insidePatchSpawnChance: KU.defaultFlowerInsidePatchSpawnChance,
              patchRadius: KU.defaultFlowerPatchRadius
            }, {
              flower: "Red Tulip",
              patchChance: KU.redTulipChance,
              insidePatchSpawnChance: KU.defaultFlowerInsidePatchSpawnChance,
              patchRadius: KU.defaultFlowerPatchRadius
            }, {
              flower: "Pink Tulip",
              patchChance: KU.pinkTulipChance,
              insidePatchSpawnChance: KU.defaultFlowerInsidePatchSpawnChance,
              patchRadius: KU.defaultFlowerPatchRadius
            }, {
              flower: "White Tulip",
              patchChance: KU.whiteTulipChance,
              insidePatchSpawnChance: KU.defaultFlowerInsidePatchSpawnChance,
              patchRadius: KU.defaultFlowerPatchRadius
            }, {
              flower: "Orange Tulip",
              patchChance: KU.orangeTulipChance,
              insidePatchSpawnChance: KU.defaultFlowerInsidePatchSpawnChance,
              patchRadius: KU.defaultFlowerPatchRadius
            }, {
              flower: "Daisy",
              patchChance: KU.daisyChance,
              insidePatchSpawnChance: KU.defaultFlowerInsidePatchSpawnChance,
              patchRadius: KU.defaultFlowerPatchRadius
            }, {
              flower: "Allium",
              patchChance: KU.alliumChance,
              insidePatchSpawnChance: KU.defaultFlowerInsidePatchSpawnChance,
              patchRadius: KU.defaultFlowerPatchRadius
            }, {
              flower: "Shadow Rose",
              patchChance: KU.shadowRoseChance,
              insidePatchSpawnChance: KU.defaultFlowerInsidePatchSpawnChance,
              patchRadius: KU.defaultFlowerPatchRadius
            }, {
              flower: "Bluebell",
              patchChance: KU.bluebellChance,
              insidePatchSpawnChance: .85,
              patchRadius: 8
            }, {
              flower: "Fallen Maple Leaves",
              patchChance: KU.fallenMapleLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fallen Cherry Leaves",
              patchChance: KU.fallenCherryLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Melon",
              patchChance: KU.melonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Watermelon",
              patchChance: KU.watermelonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Pumpkin",
              patchChance: KU.pumpkinChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Rice|FreshlyGrown",
              patchChance: KU.riceChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cranberries_stage2",
              patchChance: KU.cranberryChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Red Mushroom",
              patchChance: KU.redMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Brown Mushroom",
              patchChance: KU.brownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Red Mushroom",
              patchChance: KU.fatRedMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Brown Mushroom",
              patchChance: KU.fatBrownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cotton_stage3",
              patchChance: KU.cottonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 3
            }, {
              flower: "Chili Pepper Plant|FreshlyGrown",
              patchChance: KU.chiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Chili Pepper Plant|Lava|FreshlyGrown",
              patchChance: KU.lavaChiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Fallen Pine Cone",
              patchChance: KU.fallenPineConeChance,
              insidePatchSpawnChance: .4,
              patchRadius: 3
            }], this.maxPatchRadius = 0;
            for (const {
                patchRadius: cU
              }
              of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, cU);
            this.totalFlowerPatchChance = 0;
            for (const {
                patchChance: cU
              }
              of this.flowerInfos) this.totalFlowerPatchChance += cU;
            this.doFlowerGen = null !== KU.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new cU.c("flwrPtch", KU.flowerPatchDistApart, !1, !0, aU, 4, pU)), this.grassId = UU.Grass.id, this.tallGrassId = UU["Tall Grass"].id, this.tallGrassTopId = UU["Tall Grass|Top"].id, this.cornSeedsId = UU["Corn Seeds|FreshlyGrown"].id, this.cornPlantId = UU["Corn Plant|FreshlyGrown"].id, this.spectralGrassId = UU["Spectral Grass"].id, this.pineGrassId = UU["Pine Grass"].id, this.pineFernId = UU["Pine Fern"].id, this.jungleTallGrassId = UU["Jungle Tall Grass"].id, this.jungleTallGrassTopId = UU["Jungle Tall Grass|Top"].id, this.catnipId = UU.Catnip.id, this.autumnFernId = UU["Autumn Fern"].id, this.cactusId = UU.Cactus.id, this.fatCactusId = UU["Fat Cactus"].id
          }
          addBiomeFloraToColumn(UU, pU, aU, cU, XU, dU, HU) {
            if (HU + 3 >= XU && HU + 1 < XU + this.vA) {
              const sU = this.columnRandom;
              sU.reseed(`${cU}${dU}${this.seed}flora`);
              const hU = sU.next();
              if (hU < this.grassChance) {
                const EU = HU + 1 - XU;
                0 <= EU && EU < this.vA && UU.set(cU - pU, EU, dU - aU, this.grassId)
              } else {
                if (hU < this.grassChance + this.tallGrassChance) {
                  {
                    const EU = HU + 1 - XU;
                    0 <= EU && EU < this.vA && UU.set(cU - pU, EU, dU - aU, this.tallGrassId)
                  } {
                    const EU = HU + 2 - XU;
                    0 <= EU && EU < this.vA && UU.set(cU - pU, EU, dU - aU, this.tallGrassTopId)
                  }
                  return
                }
                if (hU < this.grassChance + this.tallGrassChance + this.cornChance) {
                  {
                    const EU = HU + 1 - XU;
                    0 <= EU && EU < this.vA && UU.set(cU - pU, EU, dU - aU, this.cornSeedsId)
                  } {
                    const EU = HU + 2 - XU;
                    0 <= EU && EU < this.vA && UU.set(cU - pU, EU, dU - aU, this.cornPlantId)
                  } {
                    const EU = HU + 3 - XU;
                    0 <= EU && EU < this.vA && UU.set(cU - pU, EU, dU - aU, this.cornPlantId)
                  }
                  return
                }
                if (hU < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance) {
                  const EU = HU + 1 - XU;
                  0 <= EU && EU < this.vA && UU.set(cU - pU, EU, dU - aU, this.spectralGrassId)
                } else if (hU < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance) {
                  const EU = HU + 1 - XU;
                  0 <= EU && EU < this.vA && UU.set(cU - pU, EU, dU - aU, this.pineGrassId)
                } else if (hU < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance) {
                  const EU = HU + 1 - XU;
                  0 <= EU && EU < this.vA && UU.set(cU - pU, EU, dU - aU, this.pineFernId)
                } else {
                  if (hU < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance) {
                    {
                      const EU = HU + 1 - XU;
                      0 <= EU && EU < this.vA && UU.set(cU - pU, EU, dU - aU, this.jungleTallGrassId)
                    } {
                      const EU = HU + 2 - XU;
                      0 <= EU && EU < this.vA && UU.set(cU - pU, EU, dU - aU, this.jungleTallGrassTopId)
                    }
                    return
                  }
                  if (hU < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance) {
                    const EU = HU + 1 - XU;
                    0 <= EU && EU < this.vA && UU.set(cU - pU, EU, dU - aU, this.catnipId)
                  } else if (hU < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance + this.autumnFernChance) {
                    const EU = HU + 1 - XU;
                    0 <= EU && EU < this.vA && UU.set(cU - pU, EU, dU - aU, this.autumnFernId)
                  }
                }
              }
              if (this.doFlowerGen && this.totalFlowerPatchChance > 0 && HU + 1 >= XU) {
                const hU = this.flowerPatchPointGen.getClosestPoint(cU, dU),
                  DU = (0, EU.A)(hU, cU, dU);
                if (DU < this.maxPatchRadius) {
                  const EU = this.flowerPatchRandom;
                  EU.reseed(`${hU[0]}${hU[1]}${this.seed}flowerpatch`);
                  const vU = Math.floor(EU.next() * this.totalFlowerPatchChance);
                  let AU = 0,
                    nU = 0;
                  for (; AU <= vU;) AU += this.flowerInfos[nU].patchChance, nU++;
                  const MU = this.flowerInfos[nU - 1];
                  if (DU < MU.patchRadius && sU.next() < MU.insidePatchSpawnChance) {
                    const EU = MU.flower;
                    UU.set(cU - pU, HU + 1 - XU, dU - aU, this.blockMetadata[EU].id)
                  }
                }
              }
            }
            if (0 !== this.cactusChance) {
              const EU = this.cactusRandom;
              EU.reseed(`${cU}${dU}${this.seed}cactus`);
              const sU = EU.next();
              if (sU < this.cactusChance) {
                const hU = Math.floor(EU.next() * (this.maxCactusHeight - 1)) + 1,
                  DU = Math.min(HU + hU + 1, XU + this.vA),
                  vU = sU < this.cactusChance * (2 / 3);
                for (let EU = Math.max(HU + 1, XU); EU < DU; EU++) UU.set(cU - pU, EU - XU, dU - aU, vU ? this.fatCactusId : this.cactusId)
              }
            }
          }
        }
      },
      67590: (UU, pU, aU) => {
        aU.d(pU, {
          c: () => DU,
          f: () => hU,
          g: () => sU
        });
        var EU = aU(67507),
          cU = aU(67571),
          XU = aU(67477),
          dU = aU(67598),
          HU = aU(67602);

        function sU(UU) {
          return new EU.j([{
            amplitude: 11,
            frequency: 1 / 4e3
          }, {
            amplitude: 4,
            frequency: .001
          }], `${UU}GlobalHeightmapOffset`)
        }
        class hU {
          constructor(UU) {
            this.globalHeightmap = UU
          }
          getNoWaterHeightmapVal(UU, pU, aU) {
            const EU = UU,
              cU = pU;
            let XU = 0;
            for (const {
                biome: HU,
                weight: sU
              }
              of aU) XU += HU.getHeightmapVal(EU, cU) * sU;
            const dU = this.globalHeightmap.getOctaves(EU, cU);
            return Math.floor(XU) + Math.floor(dU)
          }
        }
        class DU {
          constructor(UU, pU, aU, EU, cU, XU) {
            this.closestBiomesForChunk = UU, this.nearestFixedPrefabInfoForChunk = pU, this.noWaterHeightmapGenerator = aU, this.heightmapPerturb = EU, this.waterBodyGenerator = cU, this.caveFree = XU
          }
          generateAndSet(UU, pU, aU) {
            const EU = this.closestBiomesForChunk.getOrGenerate(UU, pU),
              cU = Math.floor(this.heightmapPerturb.getOctaves(UU, pU)),
              dU = Math.floor(this.heightmapPerturb.getOctaves(UU + 200, pU + 778)),
              HU = this.waterBodyGenerator.columnMayHaveScatteredLakes(EU, UU, pU),
              sU = this.getWithWaterHeightmapVal(UU + cU, pU + dU, EU, HU);
            let {
              groundHeight: hU,
              waterHeight: DU,
              cavesAllowedBelowY: vU,
              isLake: AU
            } = sU;
            const nU = EU[0].biome.carveGround(UU, pU, hU);
            null !== nU && (hU = nU, DU = XU.t, vU = nU - XU.h, AU = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(UU, pU, cU, dU, aU, hU, DU, vU, AU)
          }
          getWithWaterHeightmapVal(UU, pU, aU, EU) {
            const cU = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(UU, pU, aU),
              {
                distFromWater: dU,
                waterRadius: HU,
                waterHeight: sU,
                waterbedHeight: hU,
                isLake: DU,
                needOutsideWaterDist: vU
              } = this.waterBodyGenerator.getInfoNeededForWaterGen(UU, pU, EU);
            let AU = 0,
              nU = XU.t,
              MU = XU.m,
              KU = 0;
            const VU = HU + vU;
            if (dU <= VU) {
              const UU = HU + 4,
                pU = sU + 2;
              if (dU <= HU) {
                let UU = dU / HU;
                DU ? (UU *= UU * UU, AU = Math.floor(hU + (sU - hU) * UU - 2)) : (UU *= UU, AU = Math.floor(hU + (sU - hU) * UU)), nU = sU, KU = DU ? 1 : 0;
                const pU = aU[0].biome.waterKept;
                pU < 1 && (nU = hU + Math.floor((sU - hU) * pU), AU >= nU && (nU = XU.t, KU = XU.j))
              } else if (dU <= UU) {
                const aU = (dU - HU) / (UU - HU);
                AU = sU + Math.ceil((pU - sU) * aU)
              } else {
                const aU = (dU - UU) / (VU - UU);
                AU = pU + Math.ceil((cU - pU) * aU)
              }
              MU = AU - XU.h
            } else AU = cU;
            return {
              groundHeight: AU,
              waterHeight: nU,
              cavesAllowedBelowY: MU,
              isLake: KU
            }
          }
          setHeightmapValuesWithFixedPrefabSmoothing(UU, pU, aU, EU, HU, sU, hU, DU, vU) {
            const AU = dU.c.smoothHeightmapForFixedPointPrefab(Math.round(UU + aU / 4), Math.round(pU + EU / 4), sU, this.nearestFixedPrefabInfoForChunk);
            null !== AU && hU > (sU = AU) && (hU = XU.t, vU = 0), HU.set(UU, pU, cU.e.GroundHeight, sU), HU.set(UU, pU, cU.e.WaterHeight, hU), HU.set(UU, pU, cU.e.CavesAllowedBelowY, DU), HU.set(UU, pU, cU.e.IsLake, vU), this.shouldCurtailCave(UU, pU, null !== AU) && HU.set(UU, pU, cU.e.CavesAllowedBelowY, sU - XU.h)
          }
          shouldCurtailCave(UU, pU, aU) {
            return aU || (0, HU.g)(this.caveFree, UU, pU)
          }
        }
      },
      67498: (UU, pU, aU) => {
        aU.d(pU, {
          c: () => DU
        });
        var EU = aU(67507),
          cU = aU(67517),
          XU = aU.n(cU),
          dU = aU(4822),
          HU = aU(67556),
          sU = aU(67515);
        const hU = new HU.d("point cells", 500, 6e4);
        class DU {
          constructor(UU, pU, aU, EU, cU, XU, dU) {
            let HU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              DU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              vU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : void 0;
            if (this.name = UU, this.seed = cU, this.minDist = void 0, this.variableDensitySettings = void 0, this.gridSize = void 0, this.cachedCells = hU.partition(), this._tempCellCoord = [0, 0], this.useIsPoint = void 0, this.useKthClosestPoint = void 0, this.useJitteredGrid = void 0, this.customCellGap = void 0, this.mostRecentlyAccessedCell = null, this.backend = (0, sU.$)(), console.assert(Number.isInteger(pU)), this.minDist = pU, this.variableDensitySettings = HU, this.customCellGap = vU, this.useJitteredGrid = DU, this.gridSize = Math.floor(Math.sqrt(XU * Math.pow(pU, 2))), DU) {
              const UU = this.gridSize % pU;
              0 !== UU && (this.gridSize += pU - UU)
            } else {
              const UU = this.gridSize % dU;
              0 !== UU && (this.gridSize += dU - UU)
            }
            this.useIsPoint = aU, this.useKthClosestPoint = EU
          }
          assertReachableFromChunkCentre(UU, pU) {
            const aU = UU / 2 + pU - 1;
            if (this.gridSize < aU) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${aU} (chunkSize=${UU}, halfBox=${pU}). Points near chunk edges would be missed.`)
          }
          isPoint(UU, pU) {
            const aU = this.getCellCoordFromGlobalCoord(UU, pU),
              {
                pointsSet: EU
              } = this.getCell(aU[0], aU[1]);
            return !!EU.has((0, HU.f)(UU, pU))
          }
          getClosestPoint(UU, pU) {
            const aU = this.getCellCoordFromGlobalCoord(UU, pU),
              cU = this.getCell(aU[0], aU[1]),
              XU = this._getPointsSurroundingCell(aU, cU);
            let dU = [0, 0],
              HU = 1e4;
            for (const sU of XU) {
              const aU = (0, EU.F)(sU, UU, pU);
              aU < HU && (dU = sU, HU = aU)
            }
            return dU
          }
          getKClosestPointsWithWeights(UU, pU, aU) {
            const EU = this.getCellCoordFromGlobalCoord(UU, pU),
              cU = this.getCell(EU[0], EU[1]);
            return this._getPointsSurroundingCell(EU, cU), this._getClosestPointsForGeneratedCell(cU, UU, pU, aU)
          }
          getPointsAroundPoint(UU, pU) {
            const aU = this.getCellCoordFromGlobalCoord(UU, pU),
              EU = this.getCell(aU[0], aU[1]);
            return this._getPointsSurroundingCell(aU, EU)
          }
          _getPointsSurroundingCell(UU, pU) {
            if (!pU.surroundingPoints) {
              const XU = [...pU.points];
              for (let pU = UU[0] - 1; pU <= UU[0] + 1; pU++)
                for (let dU = UU[1] - 1; dU <= UU[1] + 1; dU++) EU = pU, cU = dU, ((aU = UU)[0] !== EU || aU[1] !== cU) && XU.push(...this.getCell(pU, dU).points);
              pU.surroundingPoints = XU
            }
            var aU, EU, cU;
            return pU.surroundingPoints
          }
          _getClosestPointsForGeneratedCell(UU, pU, aU, cU) {
            let XU = [0, 0],
              dU = 1e5;
            for (const hU of UU.surroundingPoints) {
              const UU = (0, EU.F)(hU, pU, aU);
              UU < dU && (XU = hU, dU = UU)
            }
            const HU = [{
              pt: XU,
              distDiffFromFirstPt: 0,
              weight: 0
            }];
            let sU = cU;
            for (let hU = 0; hU < UU.surroundingPoints.length; hU++) {
              const DU = UU.surroundingPoints[hU];
              if (DU[0] === XU[0] && DU[1] === XU[1]) continue;
              const vU = (0, EU.F)(DU, pU, aU) - dU;
              vU < cU && (HU.push({
                pt: DU,
                distDiffFromFirstPt: vU,
                weight: 0
              }), sU += cU - vU)
            }
            for (const EU of HU) EU.weight = (cU - EU.distDiffFromFirstPt) / sU;
            return HU
          }
          getCellCoordFromGlobalCoord(UU, pU) {
            return this._tempCellCoord[0] = Math.floor(UU / this.gridSize), this._tempCellCoord[1] = Math.floor(pU / this.gridSize), this._tempCellCoord
          }
          getCell(UU, pU) {
            if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === UU && this.mostRecentlyAccessedCell.coord[1] === pU) return this.mostRecentlyAccessedCell;
            const aU = this.cachedCells.get(UU, pU);
            if (aU) return this.mostRecentlyAccessedCell = aU, aU;
            const {
              points: EU,
              pointsSet: cU
            } = this.generateRandomPointsForCell(UU, pU), XU = {
              coord: [UU, pU],
              points: EU,
              pointsSet: cU,
              surroundingPoints: null
            };
            return this.cachedCells.set(UU, pU, XU), this.mostRecentlyAccessedCell = XU, XU
          }
          generateRandomPointsForCell(UU, pU) {
            const aU = UU * this.gridSize,
              EU = pU * this.gridSize;
            let cU;
            const sU = this.useJitteredGrid ? null : this.poissonCell(UU, pU, aU, EU),
              hU = null === sU ? null : this.backendPoints(sU, aU, EU);
            if (null !== hU) {
              cU = [];
              for (let UU = 0; UU + 1 < hU.length; UU += 2) cU.push([hU[UU], hU[UU + 1]])
            } else if (null !== sU) {
              const UU = new dU.j(sU.seed),
                pU = () => UU.next();
              let HU;
              const {
                shapeSize: hU,
                variable: DU
              } = sU;
              HU = null === DU ? new(XU())({
                shape: [hU, hU],
                minDistance: this.minDist,
                maxDistance: this.minDist,
                tries: 40
              }, pU) : new(XU())({
                shape: [hU, hU],
                minDistance: DU.min,
                maxDistance: DU.max,
                tries: 10,
                distanceFunction: UU => DU.bs(UU[0], UU[1])
              }, pU);
              cU = HU.fill().map((UU => [Math.floor(aU + UU[0]), Math.floor(EU + UU[1])]))
            } else {
              const XU = new dU.j(`${UU}${pU}${this.seed}jitter`);
              cU = [];
              const HU = aU + this.gridSize,
                sU = EU + this.gridSize;
              for (let UU = aU; UU < HU; UU += this.minDist)
                for (let pU = EU; pU < sU; pU += this.minDist) {
                  const aU = UU + Math.floor(XU.next() * this.minDist),
                    EU = pU + Math.floor(XU.next() * this.minDist);
                  cU.push([aU, EU])
                }
            }
            let DU;
            if (this.useIsPoint) {
              DU = new Set;
              for (const UU of cU) DU.add((0, HU.f)(UU[0], UU[1]))
            }
            return {
              pointsSet: DU,
              points: this.useKthClosestPoint ? cU : null
            }
          }
          poissonCell(UU, pU, aU, EU) {
            const cU = `${UU}${pU}${this.seed}pts`,
              XU = this.gridSize - (this.customCellGap || this.minDist);
            if (null === this.variableDensitySettings) return {
              seed: cU,
              shapeSize: XU,
              variable: null
            };
            const {
              func: dU,
              min: HU,
              max: sU
            } = this.variableDensitySettings, hU = sU - HU;
            return {
              seed: cU,
              shapeSize: XU,
              variable: {
                min: HU,
                max: sU,
                bs: (UU, pU) => (dU([UU + aU, pU + EU]) - HU) / hU
              }
            }
          }
          backendPoints(UU, pU, aU) {
            let {
              seed: EU,
              shapeSize: cU,
              variable: XU
            } = UU;
            const dU = this.backend;
            return null === dU ? null : null === XU ? dU.poissonCell(EU, pU, aU, cU, this.minDist) : dU.poissonCellVariable(EU, pU, aU, cU, XU.min, XU.max, XU.bs)
          }
        }
      },
      67609: (UU, pU, aU) => {
        aU.r(pU), aU.d(pU, {
          WorldGenerator: () => dc
        });
        var EU = aU(67507),
          cU = aU(67498),
          XU = aU(67571),
          dU = aU(67477),
          HU = aU(44266),
          sU = aU(455),
          hU = aU(4822);
        class DU {
          constructor(UU, pU, aU, EU) {
            this.vA = UU, this.pointsGenerator = pU, this.seed = EU, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * aU / this.vA) + 1
          }
          getChunkCoordFromGlobalCoord(UU, pU) {
            return this.tempChunkCoord[0] = Math.floor(UU / this.vA), this.tempChunkCoord[1] = Math.floor(pU / this.vA), this.tempChunkCoord
          }
          getSurroundingFeatures(UU, pU) {
            const aU = this.getChunkCoordFromGlobalCoord(UU, pU),
              EU = [];
            for (let cU = aU[0] - this.chunkSearchRadius; cU <= aU[0] + this.chunkSearchRadius; cU++)
              for (let UU = aU[1] - this.chunkSearchRadius; UU <= aU[1] + this.chunkSearchRadius; UU++) this.pointsGenerator.isPoint(cU, UU) && EU.push(this.getRandomPointInChunk(cU, UU));
            return EU
          }
          getRandomPointInChunk(UU, pU) {
            const aU = UU * this.vA,
              EU = pU * this.vA,
              cU = new hU.j(`${UU}|${pU}|${this.seed}`);
            return [aU + Math.floor(cU.next() * this.vA), EU + Math.floor(cU.next() * this.vA)]
          }
        }
        var vU = aU(67556),
          AU = aU(67515);
        class nU {
          constructor(UU, pU, aU, EU) {
            this.numCaveTypes = UU, this.caveTypeToBlockIds = pU, this.caveTypePrioritization = aU, this.vA = EU
          }
        }
        class MU extends nU {
          constructor(UU, pU, aU, EU, cU) {
            super(UU, pU, aU, EU), this.data = cU
          }
          getOrGenerate(UU, pU, aU, EU) {
            return this.data.getOrGenerate(UU, pU, aU, EU)
          }
          viewJustInnerChunk() {
            return new KU(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.vA, this.data.viewJustInnerChunk())
          }
        }
        class KU extends nU {
          constructor(UU, pU, aU, EU, cU) {
            super(UU, pU, aU, EU), this.data = cU
          }
          getOrGenerate(UU, pU, aU, EU) {
            return this.data.get(UU, pU, aU, EU)
          }
          int16DataAt(UU, pU) {
            var aU, EU, cU;
            return null !== (aU = null === (EU = (cU = this.data).int16DataAt) || void 0 === EU ? void 0 : EU.call(cU, UU, pU)) && void 0 !== aU ? aU : null
          }
        }

        function VU(UU) {
          const pU = UU.high - UU.low;
          return {
            low: UU.low,
            high: UU.high,
            midpoint: (UU.low + UU.high) / 2,
            width: pU,
            halfWidth: pU / 2
          }
        }

        function bU(UU, pU, aU, cU) {
          const XU = {
              caveEdgeNoiseParams: [{
                amplitude: 1,
                frequency: 1 / 210
              }],
              caveHeightNoiseParams: [{
                amplitude: 1.5,
                frequency: 1 / 300
              }, {
                amplitude: .5,
                frequency: 1 / 150
              }, {
                amplitude: .3,
                frequency: 1 / 90
              }, {
                amplitude: .03,
                frequency: .1
              }],
              caveHeightNoiseThresholdParams: {
                low: -.1,
                high: .1
              },
              caveXZPerturbNoiseParams: [{
                amplitude: 2,
                frequency: 1 / 18
              }, {
                amplitude: 4,
                frequency: 1 / 40
              }],
              caveYPerturbNoiseParams: [{
                amplitude: 25,
                frequency: 1 / 330
              }, {
                amplitude: 12,
                frequency: 1 / 240
              }],
              caveHeightMax: 9,
              caveHeightPercentageUpperBound: .5
            },
            dU = [...[{
              caveCentreYMin: -15,
              count: 1
            }, {
              caveCentreYMin: -35,
              count: 1
            }, {
              caveCentreYMin: -55,
              count: 2
            }, {
              caveCentreYMin: -75,
              count: 1
            }, {
              caveCentreYMin: -99,
              count: 1
            }].map((UU => ({
              ...XU,
              ...UU
            }))), {
              count: 2,
              caveEdgeNoiseParams: [{
                amplitude: 1,
                frequency: 1 / 210
              }],
              caveHeightNoiseParams: [{
                amplitude: 1.5,
                frequency: 1 / 300
              }, {
                amplitude: .5,
                frequency: 1 / 150
              }, {
                amplitude: .3,
                frequency: 1 / 90
              }, {
                amplitude: .03,
                frequency: .1
              }],
              caveHeightNoiseThresholdParams: {
                low: -.1,
                high: .1
              },
              caveXZPerturbNoiseParams: [{
                amplitude: 2,
                frequency: 1 / 18
              }, {
                amplitude: 4,
                frequency: 1 / 40
              }],
              caveYPerturbNoiseParams: [{
                amplitude: 18,
                frequency: 1 / 210
              }, {
                amplitude: 6,
                frequency: 1 / 160
              }],
              caveHeightMax: 9,
              caveHeightPercentageUpperBound: .5,
              caveCentreYMin: -98
            }, {
              count: 2,
              caveEdgeNoiseParams: [{
                amplitude: 1,
                frequency: 1 / 310
              }],
              caveHeightNoiseParams: [{
                amplitude: .3,
                frequency: 1 / 90
              }, {
                amplitude: .03,
                frequency: .1
              }],
              caveHeightNoiseThresholdParams: {
                low: -.06,
                high: .06
              },
              caveXZPerturbNoiseParams: [{
                amplitude: 2,
                frequency: 1 / 30
              }],
              caveYPerturbNoiseParams: [{
                amplitude: 40,
                frequency: 1 / 300
              }, {
                amplitude: 15,
                frequency: 1 / 210
              }],
              caveHeightMax: 12,
              caveHeightPercentageUpperBound: .5,
              caveCentreYMin: -98
            }],
            HU = [];
          for (let sU = 0; sU < dU.length; sU++) {
            const aU = dU[sU];
            let cU = 0;
            for (const UU of aU.caveYPerturbNoiseParams) cU += UU.amplitude;
            for (let XU = 0; XU < aU.count; XU++) HU.push({
              caveType: pU++,
              caveEdgeNoiseGenerator: new EU.j(aU.caveEdgeNoiseParams, `${UU}CaveCutoff${sU}${XU}`),
              caveHeightNoiseGenerator: new EU.l(aU.caveHeightNoiseParams, aU.caveHeightNoiseThresholdParams, `${UU}Cave${sU}${XU}`),
              caveHeightThreshold: VU(aU.caveHeightNoiseThresholdParams),
              caveHeightMax: aU.caveHeightMax,
              caveHeightPercentageUpperBound: aU.caveHeightPercentageUpperBound,
              caveXZPerturbNoiseGenerator: new EU.j(aU.caveXZPerturbNoiseParams, `${UU}CaveHeightPerturb${sU}${XU}`),
              caveYPerturbNoiseGenerator: new EU.j(aU.caveYPerturbNoiseParams, `${UU}CaveHeightNoise${sU}${XU}`),
              caveCentreY: aU.caveCentreYMin + cU
            })
          }
          return {
            spaghettiCaveMetadata: HU,
            nextCaveType: pU
          }
        }

        function CU(UU, pU, aU, XU, dU, HU, vU) {
          const AU = [{
              count: 1,
              pitXZPerturbNoiseParams: [{
                amplitude: 1,
                frequency: 1 / 8
              }, {
                amplitude: 3,
                frequency: .05
              }, {
                amplitude: 10,
                frequency: .01
              }, {
                amplitude: 29,
                frequency: .002
              }],
              pitFloorYPerturbNoiseParams: [{
                amplitude: 1,
                frequency: .1
              }, {
                amplitude: 3,
                frequency: .02
              }],
              pitHeightPerturbNoiseParams: [{
                amplitude: 3,
                frequency: .1
              }, {
                amplitude: 10,
                frequency: .02
              }],
              pitMidpointNoiseParams: [{
                amplitude: 1,
                frequency: 1 / 3
              }, {
                amplitude: 2,
                frequency: 1 / 7
              }, {
                amplitude: 2,
                frequency: 1 / 15
              }],
              pitMinWidth: 15,
              pitMaxWidth: 40,
              pitMinFloorY: -99,
              pitMaxFloorY: -25,
              pitMinHeight: 25,
              pitMaxHeight: 45,
              fillBlockId: 0,
              wallBlockIds: null,
              ceilingParams: null,
              numChunksBetweenPits: 5
            }, {
              count: 1,
              priority: -1,
              pitXZPerturbNoiseParams: [{
                amplitude: 10,
                frequency: .01
              }],
              pitFloorYPerturbNoiseParams: [{
                amplitude: 1,
                frequency: .1
              }, {
                amplitude: 3,
                frequency: .02
              }],
              pitHeightPerturbNoiseParams: null,
              pitMidpointNoiseParams: [{
                amplitude: 1,
                frequency: 1 / 3
              }, {
                amplitude: 2,
                frequency: 1 / 7
              }, {
                amplitude: 2,
                frequency: 1 / 15
              }],
              pitMinWidth: 10,
              pitMaxWidth: 15,
              pitMinFloorY: -99,
              pitMaxFloorY: -10,
              pitMinHeight: 7,
              pitMaxHeight: 15,
              fillBlockId: (0, sU.D)(XU, aU),
              wallBlockIds: new hU.g([{
                value: aU.Stone.id,
                weight: 3
              }, {
                value: aU["Compressed Messy Stone"].id,
                weight: 5
              }, {
                value: aU.Magma.id,
                weight: 1
              }]),
              ceilingParams: {
                blockIds: 0,
                minThickness: 2,
                maxThickness: 5
              },
              numChunksBetweenPits: 2
            }],
            nU = [];
          for (const sU of AU) {
            let aU = 0;
            for (const UU of sU.pitXZPerturbNoiseParams) aU += UU.amplitude;
            for (let XU = 0; XU < sU.count; XU++) {
              const XU = nU.length,
                AU = new EU.j(sU.pitXZPerturbNoiseParams, `${UU}DistPitPerturb${XU}`),
                MU = `${UU}PitGen${XU}`,
                KU = new cU.c("cavePit", sU.numChunksBetweenPits, !0, !1, MU, 100, pU),
                VU = new DU(pU, KU, sU.pitMaxWidth + 2 * aU, MU);
              console.assert(VU.chunkSearchRadius <= sU.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${VU.chunkSearchRadius} ${sU.numChunksBetweenPits/2}`);
              const bU = new hU.n(sU.pitMinWidth, sU.pitMaxWidth),
                CU = new hU.n(sU.pitMinFloorY, sU.pitMaxFloorY),
                rU = new hU.n(sU.pitMinHeight, sU.pitMaxHeight),
                TU = new EU.j(sU.pitFloorYPerturbNoiseParams, `${UU}yPitPerturb${XU}`);
              let fU = null;
              null !== sU.pitHeightPerturbNoiseParams && (fU = new EU.j(sU.pitHeightPerturbNoiseParams, `${UU}heightPitPerturb${XU}`));
              const WU = new EU.j(sU.pitMidpointNoiseParams, `${UU}edgesPitPerturb${XU}`),
                qU = dU++;
              HU[qU] = sU.fillBlockId;
              let lU = null;
              null !== sU.wallBlockIds && (lU = dU++, HU[lU] = sU.wallBlockIds);
              let RU = null,
                FU = null;
              null !== sU.ceilingParams && (RU = dU++, FU = new hU.n(sU.ceilingParams.minThickness, sU.ceilingParams.maxThickness), HU[RU] = sU.ceilingParams.blockIds), void 0 !== sU.priority && (vU[qU] = sU.priority, null !== lU && (vU[lU] = sU.priority), null !== RU && (vU[RU] = sU.priority)), nU.push({
                caveType: qU,
                wallType: lU,
                ceilingType: RU,
                pitCeilingThicknessDistribution: FU,
                pitPointGenerator: VU,
                pitXZPerturbNoiseGenerator: AU,
                pitWidthDistribution: bU,
                pitLengthDistribution: bU,
                pitFloorYDistribution: CU,
                pitHeightDistribution: rU,
                pitFloorYPerturbNoiseGenerator: TU,
                pitHeightPerturbNoiseGenerator: fU,
                pitMidpointYPerturbNoiseGenerator: WU
              })
            }
          }
          return {
            pitCaveMetadata: nU,
            nextCaveType: dU
          }
        }

        function rU(UU, pU, aU, XU, dU) {
          const HU = {
              count: 2,
              ravineXZPerturbNoiseParams: [{
                amplitude: 1,
                frequency: 1 / 8
              }, {
                amplitude: 3,
                frequency: .05
              }, {
                amplitude: 10,
                frequency: .01
              }, {
                amplitude: 30,
                frequency: .002
              }],
              ravineYPerturbNoiseParams: [{
                amplitude: 1,
                frequency: .1
              }, {
                amplitude: 3,
                frequency: .02
              }],
              ravineMinWidth: 10,
              ravineMaxWidth: 15,
              ravineMinLength: 50,
              ravineMaxLength: 90,
              ravineMinFloorY: -99,
              ravineMaxFloorY: -5,
              ravineMinHeight: 25,
              ravineMaxHeight: 45,
              numChunksBetweenRavines: 7
            },
            sU = [];
          for (let vU = 0; vU < HU.count; vU++) {
            const XU = HU,
              dU = new EU.j(XU.ravineXZPerturbNoiseParams, `${UU}DistRavPerturb${vU}`);
            let AU = 0;
            for (const UU of XU.ravineXZPerturbNoiseParams) AU += UU.amplitude;
            const nU = new EU.j(XU.ravineYPerturbNoiseParams, `${UU}yRavinePerturb${vU}`),
              MU = `${UU}RavineGen${vU}`,
              KU = new cU.c("caveRav", XU.numChunksBetweenRavines, !0, !1, MU, 100, pU),
              VU = new DU(pU, KU, Math.max(XU.ravineMaxLength, XU.ravineMaxWidth) + 2 * AU, MU);
            console.assert(VU.chunkSearchRadius <= XU.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${VU.chunkSearchRadius} ${XU.numChunksBetweenRavines/2}`);
            const bU = new hU.n(XU.ravineMinWidth, XU.ravineMaxWidth),
              CU = new hU.n(XU.ravineMinLength, XU.ravineMaxLength),
              rU = new hU.n(XU.ravineMinFloorY, XU.ravineMaxFloorY, !0),
              TU = new hU.n(XU.ravineMinHeight, XU.ravineMaxHeight),
              fU = new hU.o(-1, 1);
            sU.push({
              caveType: aU++,
              ravinePointGenerator: VU,
              ravineXZPerturbNoiseGenerator: dU,
              ravineYPerturbNoiseGenerator: nU,
              ravineWidthDistribution: bU,
              ravineLengthDistribution: CU,
              ravineFloorYDistribution: rU,
              ravineHeightDistribution: TU,
              ravineXZDirectionDistribution: fU
            })
          }
          return {
            ravineCaveMetadata: sU,
            nextCaveType: aU
          }
        }

        function TU(UU, pU, aU, XU, dU) {
          const HU = {
              count: 1,
              sphereXZPerturbNoiseParams: [{
                amplitude: 1,
                frequency: 1 / 8
              }, {
                amplitude: 3,
                frequency: .05
              }],
              sphereMinRadius: 6,
              sphereMaxRadius: 20,
              sphereMinCentreY: -79,
              sphereMaxCentreY: 10,
              numChunksBetweenSpheres: 4
            },
            sU = [];
          for (let vU = 0; vU < HU.count; vU++) {
            const XU = HU,
              dU = new EU.j(XU.sphereXZPerturbNoiseParams, `${UU}DistSpherePerturb${vU}`);
            let AU = 0;
            for (const UU of XU.sphereXZPerturbNoiseParams) AU += UU.amplitude;
            const nU = `${UU}SphereGen${vU}`,
              MU = new cU.c("caveSph", XU.numChunksBetweenSpheres, !0, !1, nU, 100, pU),
              KU = new DU(pU, MU, 2 * (XU.sphereMaxRadius + AU), nU);
            console.assert(KU.chunkSearchRadius <= XU.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${KU.chunkSearchRadius} ${XU.numChunksBetweenSpheres/2}`);
            const VU = new hU.n(XU.sphereMinRadius, XU.sphereMaxRadius, !0),
              bU = new hU.n(XU.sphereMinCentreY, XU.sphereMaxCentreY);
            sU.push({
              caveType: aU,
              spherePointGenerator: KU,
              sphereXZPerturbNoiseGenerator: dU,
              sphereRadiusDistribution: VU,
              sphereCentreYDistribution: bU
            })
          }
          return {
            sphereCaveMetadata: sU,
            nextCaveType: aU
          }
        }
        const fU = new Float64Array(2 * sU.w * sU.w);
        class WU {
          constructor(UU, pU, aU, EU) {
            this.vA = pU, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new PU(UU, pU, aU, EU), this.native = pU === sU.w && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, AU.R)(UU) : null
          }
          get nativeCaves() {
            return this.native
          }
          static isInCave(UU, pU, aU, EU) {
            for (let cU = 0; cU < EU.numCaveTypes; cU++) {
              const dU = EU.getOrGenerate(UU, aU, cU, XU.c.FloorY),
                HU = EU.getOrGenerate(UU, aU, cU, XU.c.CeilingY);
              if (dU <= pU && pU <= HU) return !0
            }
            return !1
          }
          static addCavesToChunk(UU, pU, aU, EU, cU, HU) {
            const sU = new hU.j(`caveBlocks${pU}|${aU}|${EU}`);
            for (let hU = pU; hU < pU + HU.vA; hU++)
              for (let DU = EU; DU < EU + HU.vA; DU++) {
                const vU = cU.get(hU, DU, XU.e.GroundHeight);
                for (const cU of HU.caveTypePrioritization) {
                  const AU = HU.getOrGenerate(hU, DU, cU, XU.c.FloorY);
                  if (AU === dU.p) continue;
                  const nU = HU.getOrGenerate(hU, DU, cU, XU.c.CeilingY),
                    MU = Math.min(nU + 1, aU + HU.vA, vU + 1),
                    KU = HU.caveTypeToBlockIds[cU];
                  for (let cU = Math.max(AU, aU); cU < MU; cU++) {
                    const XU = "number" === typeof KU ? KU : KU.sample(sU);
                    UU.set(hU - pU, cU - aU, DU - EU, XU)
                  }
                }
              }
          }
          getCaveHeightmapVals(UU, pU, aU) {
            const cU = null === this.native ? null : WU.nativeChunk(this.native, UU, pU, aU);
            if (null !== cU) return this.getCaveHeightmapValsFromInner(UU, pU, aU, cU);
            const dU = new lU(this.caveMetadataForChunkCache, aU, this.vA),
              {
                numCaveTypes: HU,
                caveTypeToBlockId: sU,
                caveTypePrioritization: hU
              } = this.caveMetadataForChunkCache,
              DU = EU.e.create(this.vA, [UU, pU], HU, XU.c.NumFields, dU);
            return new MU(HU, sU, hU, this.vA, DU)
          }
          getCaveHeightmapValsFromInner(UU, pU, aU, cU) {
            const dU = new lU(this.caveMetadataForChunkCache, aU, this.vA),
              {
                numCaveTypes: HU,
                caveTypeToBlockId: sU,
                caveTypePrioritization: hU
              } = this.caveMetadataForChunkCache,
              DU = null === this.native ? dU : new qU(this.native, aU, dU),
              vU = EU.e.fromInner(cU, this.vA, [UU, pU], HU, XU.c.NumFields, DU);
            return new MU(HU, sU, hU, this.vA, vU)
          }
          static nativeChunk(UU, pU, aU, EU) {
            const cU = fU,
              dU = sU.w * sU.w;
            let HU = 0;
            for (let hU = pU; hU < pU + sU.w; hU++)
              for (let UU = aU; UU < aU + sU.w; UU++) cU[HU] = EU.getOrGenerate(hU, UU, XU.e.GroundHeight), cU[dU + HU] = EU.getOrGenerate(hU, UU, XU.e.CavesAllowedBelowY), HU++;
            return UU.chunk(pU, aU, cU)
          }
        }
        class qU {
          constructor(UU, pU, aU) {
            this.native = UU, this.heightmapVals = pU, this.js = aU
          }
          generateAndSet(UU, pU, aU) {
            const EU = this.heightmapVals.getOrGenerate(UU, pU, XU.e.GroundHeight),
              cU = this.heightmapVals.getOrGenerate(UU, pU, XU.e.CavesAllowedBelowY),
              dU = this.native.column(UU, pU, EU, cU);
            if (null !== dU)
              for (let HU = 0; HU < 16; HU++) aU.set(UU, pU, HU, XU.c.FloorY, dU[2 * HU]), aU.set(UU, pU, HU, XU.c.CeilingY, dU[2 * HU + 1]);
            else this.js.generateAndSet(UU, pU, aU)
          }
        }
        class lU {
          constructor(UU, pU, aU) {
            if (this.caveMetadataForChunkCache = UU, this.heightmapVals = pU, this.caveGeneratorsPerChunk = [], aU !== sU.w) throw new Error(`Cave generation is not supported for chunk sizes other than ${sU.w}`)
          }
          generateAndSet(UU, pU, aU) {
            const EU = (0, sU.O)(UU),
              cU = (0, sU.O)(pU);
            this.getOrCreateCaveGeneratorForChunk(EU, cU).generateAndSet(UU, pU, aU)
          }
          getOrCreateCaveGeneratorForChunk(UU, pU) {
            return void 0 === this.caveGeneratorsPerChunk[UU] && (this.caveGeneratorsPerChunk[UU] = []), void 0 === this.caveGeneratorsPerChunk[UU][pU] && (this.caveGeneratorsPerChunk[UU][pU] = this.caveMetadataForChunkCache.getOrCreateCaveGeneratorForChunk(UU, pU, this.heightmapVals)), this.caveGeneratorsPerChunk[UU][pU]
          }
        }
        class RU {
          constructor(UU, pU, aU, EU, cU, XU) {
            this.heightmapVals = UU, this.spaghettiCaveMetadataForChunk = pU, this.pitCaveMetadataForChunk = aU, this.ravineCaveMetadataForChunk = EU, this.sphereCaveMetadataForChunk = cU, this.numCaveTypes = XU
          }
          generateAndSet(UU, pU, aU) {
            this.setDefaultCaves(UU, pU, aU), this.generateAndSetSpaghettiCaves(UU, pU, aU), this.generateAndSetPitCaves(UU, pU, aU), this.generateAndSetRavineCaves(UU, pU, aU), this.generateAndSetSphereCaves(UU, pU, aU), this.removeCavesNearWater(UU, pU, aU)
          }
          setDefaultCaves(UU, pU, aU) {
            for (let EU = 0; EU < this.numCaveTypes; EU++) aU.set(UU, pU, EU, XU.c.FloorY, dU.p), aU.set(UU, pU, EU, XU.c.CeilingY, dU.p)
          }
          generateAndSetSpaghettiCaves(UU, pU, aU) {
            for (const EU of this.spaghettiCaveMetadataForChunk) {
              const cU = EU.caveEdgeNoiseGenerator.getOctaves(UU, pU);
              if (cU >= RU.SPAGHETTI_CAVE_EDGE_CUTOFF) continue;
              const HU = EU.caveHeightNoiseGenerator.getOctaves(UU, pU);
              if (HU === dU.e) continue;
              if (!(EU.caveHeightThreshold.low < HU && HU < EU.caveHeightThreshold.high)) continue;
              let sU;
              {
                let UU = 1 - Math.abs(HU - EU.caveHeightThreshold.midpoint) / EU.caveHeightThreshold.halfWidth;
                UU = Math.min(EU.caveHeightPercentageUpperBound, UU), sU = EU.caveHeightMax * UU
              }
              cU > 0 && (sU *= (RU.SPAGHETTI_CAVE_EDGE_CUTOFF - cU) / RU.SPAGHETTI_CAVE_EDGE_CUTOFF);
              const hU = EU.caveXZPerturbNoiseGenerator.getOctaves(UU, pU),
                DU = EU.caveXZPerturbNoiseGenerator.getOctaves(UU + 980, pU - 370),
                vU = EU.caveYPerturbNoiseGenerator.getOctaves(UU + hU, pU + DU),
                AU = Math.floor(EU.caveCentreY + vU - sU);
              let nU = Math.floor(EU.caveCentreY + vU + sU);
              nU + 1 === this.heightmapVals.getOrGenerate(UU, pU, XU.e.GroundHeight) && nU++, aU.set(UU, pU, EU.caveType, XU.c.FloorY, AU), aU.set(UU, pU, EU.caveType, XU.c.CeilingY, nU)
            }
          }
          generateAndSetPitCaves(UU, pU, aU) {
            for (const EU of this.pitCaveMetadataForChunk) {
              const cU = EU.pitMinX,
                dU = EU.pitMaxX,
                HU = EU.pitMinZ,
                sU = EU.pitMaxZ;
              if (UU < EU.reachMinX || UU > EU.reachMaxX || pU < EU.reachMinZ || pU > EU.reachMaxZ) continue;
              const hU = UU + EU.pitXZPerturbNoiseGenerator.getOctaves(UU, pU),
                DU = pU + EU.pitXZPerturbNoiseGenerator.getOctaves(UU + 430, pU - 330);
              if (hU < cU || hU > dU || DU < HU || DU > sU) continue;
              const vU = null === EU.pitHeightPerturbNoiseGenerator,
                AU = EU.pitFloorYPerturbNoiseGenerator.getOctaves(UU, pU),
                nU = vU ? 0 : EU.pitHeightPerturbNoiseGenerator.getOctaves(UU, pU);
              let MU = EU.pitFloorY + AU,
                KU = EU.pitFloorY + EU.pitHeight + nU;
              const VU = 4,
                bU = Math.min(hU - cU, dU - hU),
                CU = Math.min(DU - HU, sU - DU),
                rU = Math.min(bU, CU);
              if (rU < VU) {
                const aU = 1 - rU / VU;
                MU += (5 + EU.pitMidpointYPerturbNoiseGenerator.getOctaves(UU, pU)) * aU, vU || (KU -= (KU - MU) * aU)
              }
              MU = Math.floor(MU), KU = Math.floor(KU), (vU || KU + 1 === this.heightmapVals.getOrGenerate(UU, pU, XU.e.GroundHeight)) && KU++;
              let TU = EU.caveType;
              null !== EU.wallType && (bU <= .9 || CU <= .9) ? TU = EU.wallType : EU.pitCeilingThickness > 0 && (KU -= EU.pitCeilingThickness, aU.set(UU, pU, EU.ceilingType, XU.c.FloorY, KU), aU.set(UU, pU, EU.ceilingType, XU.c.CeilingY, KU + EU.pitCeilingThickness)), aU.set(UU, pU, TU, XU.c.FloorY, MU), aU.set(UU, pU, TU, XU.c.CeilingY, KU)
            }
          }
          generateAndSetRavineCaves(UU, pU, aU) {
            for (const cU of this.ravineCaveMetadataForChunk) {
              const dU = cU.ravineCentre,
                HU = cU.ravineWidth,
                sU = cU.ravineLength,
                hU = UU - dU[0],
                DU = pU - dU[1];
              if (hU * hU + DU * DU > cU.reachDistanceSquared) continue;
              if (Math.abs(hU * cU.axisNormalX + DU * cU.axisNormalZ) > cU.reachFromAxis) continue;
              const vU = UU + cU.ravineXZPerturbNoiseGenerator.getOctaves(UU, pU),
                AU = pU + cU.ravineXZPerturbNoiseGenerator.getOctaves(UU + 430, pU - 330),
                nU = (0, EU.F)(dU, vU, AU);
              if (nU > sU) continue;
              const MU = [vU, AU],
                KU = dU,
                VU = [dU[0] + cU.ravineDirection[0], dU[1] + cU.ravineDirection[1]],
                bU = (0, EU.t)(MU, KU, VU),
                CU = HU * (1 - nU / sU);
              if (bU > CU) continue;
              const rU = cU.ravineYPerturbNoiseGenerator.getOctaves(UU, pU);
              let TU = cU.ravineFloorY + rU,
                fU = cU.ravineFloorY + cU.ravineHeight + rU;
              const WU = 3,
                qU = CU - bU;
              if (qU < WU) {
                const UU = 1 - qU / WU;
                TU += cU.ravineHeight * UU
              }
              TU = Math.floor(TU), fU = Math.floor(fU), fU + 1 === this.heightmapVals.getOrGenerate(UU, pU, XU.e.GroundHeight) && fU++, aU.set(UU, pU, cU.caveType, XU.c.FloorY, TU), aU.set(UU, pU, cU.caveType, XU.c.CeilingY, fU)
            }
          }
          generateAndSetSphereCaves(UU, pU, aU) {
            for (const EU of this.sphereCaveMetadataForChunk) {
              const cU = UU - EU.sphereCentreX,
                dU = pU - EU.sphereCentreZ;
              if (cU * cU + dU * dU > EU.reachDistanceSquared) continue;
              const HU = UU + EU.sphereXZPerturbNoiseGenerator.getOctaves(UU, pU),
                sU = pU + EU.sphereXZPerturbNoiseGenerator.getOctaves(UU + 430, pU - 330),
                hU = EU.sphereCentreX - HU,
                DU = EU.sphereCentreZ - sU,
                vU = hU * hU + DU * DU;
              if (vU > EU.sphereRadiusSquared) continue;
              const AU = Math.sqrt(EU.sphereRadiusSquared - vU),
                nU = Math.floor(EU.sphereCentreY - AU);
              let MU = Math.floor(EU.sphereCentreY + AU);
              MU + 1 === this.heightmapVals.getOrGenerate(UU, pU, XU.e.GroundHeight) && MU++, aU.set(UU, pU, EU.caveType, XU.c.FloorY, nU), aU.set(UU, pU, EU.caveType, XU.c.CeilingY, MU)
            }
          }
          removeCavesNearWater(UU, pU, aU) {
            const EU = this.heightmapVals.getOrGenerate(UU, pU, XU.e.CavesAllowedBelowY);
            if (EU !== dU.m)
              for (let cU = 0; cU < this.numCaveTypes; cU++) {
                if (aU.get(UU, pU, cU, XU.c.CeilingY) <= EU) continue;
                aU.get(UU, pU, cU, XU.c.FloorY) <= EU ? aU.set(UU, pU, cU, XU.c.CeilingY, EU) : (aU.set(UU, pU, cU, XU.c.FloorY, dU.p), aU.set(UU, pU, cU, XU.c.CeilingY, dU.p))
              }
          }
        }
        RU.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
        const FU = new vU.d("cave chunk metadata", 100, 6e4);
        class PU {
          constructor(UU, pU, aU, EU) {
            this.seed = UU, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCache = FU.partition();
            let cU = 0;
            const XU = [],
              dU = [];
            {
              const {
                spaghettiCaveMetadata: pU,
                nextCaveType: aU
              } = bU(UU, cU);
              this.spaghettiCaveMetadata = pU, cU = aU
            } {
              const {
                pitCaveMetadata: HU,
                nextCaveType: sU
              } = CU(UU, pU, aU, EU, cU, XU, dU);
              this.pitCaveMetadata = HU, cU = sU
            } {
              const {
                ravineCaveMetadata: aU,
                nextCaveType: EU
              } = rU(UU, pU, cU);
              this.ravineCaveMetadata = aU, cU = EU
            } {
              const {
                sphereCaveMetadata: aU,
                nextCaveType: EU
              } = TU(UU, pU, cU);
              this.sphereCaveMetadata = aU, cU = EU
            }
            this.numCaveTypes = cU;
            for (let HU = 0; HU < this.numCaveTypes; HU++) void 0 === XU[HU] && (XU[HU] = 0), void 0 === dU[HU] && (dU[HU] = 0);
            this.caveTypeToBlockId = XU, this.caveTypePrioritization = dU.map(((UU, pU) => ({
              caveType: pU,
              priority: UU
            }))).sort(((UU, pU) => UU.priority - pU.priority)).map((UU => {
              let {
                caveType: pU
              } = UU;
              return pU
            }))
          }
          getOrCreateCaveGeneratorForChunk(UU, pU, aU) {
            const EU = this.getOrBuildCaveMetadataForChunk(UU, pU);
            return new RU(aU, EU.spaghettiCaveMetadataForChunk, EU.pitCaveMetadataForChunk, EU.ravineCaveMetadataForChunk, EU.sphereCaveMetadataForChunk, this.numCaveTypes)
          }
          getOrBuildCaveMetadataForChunk(UU, pU) {
            const aU = this.perChunkCache.get(UU, pU);
            if (!(0, sU.I)(aU)) return aU;
            const EU = [(0, sU.u)(UU), (0, sU.u)(pU)],
              cU = {
                spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
                pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(EU),
                ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(EU),
                sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(EU)
              };
            return this.perChunkCache.set(UU, pU, cU), cU
          }
          buildPitCaveMetadataForChunk(UU) {
            const pU = [];
            for (let cU = 0; cU < this.pitCaveMetadata.length; cU++) {
              const XU = this.pitCaveMetadata[cU],
                dU = XU.pitPointGenerator.getSurroundingFeatures(UU[0], UU[1]);
              for (const UU of dU) {
                var aU, EU;
                const dU = UU[0],
                  HU = UU[1],
                  sU = new hU.j(`pit${dU}|${HU}|${cU}${this.seed}`),
                  DU = XU.pitWidthDistribution.sample(sU) >> 1,
                  vU = XU.pitLengthDistribution.sample(sU) >> 1,
                  AU = dU - DU,
                  nU = dU + DU,
                  MU = HU - vU,
                  KU = HU + vU,
                  VU = XU.pitXZPerturbNoiseGenerator.maxMagnitude(),
                  bU = XU.pitFloorYDistribution.sample(sU),
                  CU = XU.pitHeightDistribution.sample(sU),
                  rU = null !== (aU = null === (EU = XU.pitCeilingThicknessDistribution) || void 0 === EU ? void 0 : EU.sample(sU)) && void 0 !== aU ? aU : 0;
                pU.push({
                  caveType: XU.caveType,
                  wallType: XU.wallType,
                  ceilingType: XU.ceilingType,
                  pitCeilingThickness: rU,
                  pitMinX: AU,
                  pitMaxX: nU,
                  pitMinZ: MU,
                  pitMaxZ: KU,
                  reachMinX: AU - VU,
                  reachMaxX: nU + VU,
                  reachMinZ: MU - VU,
                  reachMaxZ: KU + VU,
                  pitFloorY: bU,
                  pitHeight: CU,
                  pitXZPerturbNoiseGenerator: XU.pitXZPerturbNoiseGenerator,
                  pitFloorYPerturbNoiseGenerator: XU.pitFloorYPerturbNoiseGenerator,
                  pitHeightPerturbNoiseGenerator: XU.pitHeightPerturbNoiseGenerator,
                  pitMidpointYPerturbNoiseGenerator: XU.pitMidpointYPerturbNoiseGenerator
                })
              }
            }
            return pU
          }
          buildRavineCaveMetadataForChunk(UU) {
            const pU = [];
            for (let aU = 0; aU < this.ravineCaveMetadata.length; aU++) {
              const cU = this.ravineCaveMetadata[aU],
                XU = cU.ravinePointGenerator.getSurroundingFeatures(UU[0], UU[1]);
              for (const UU of XU) {
                const XU = UU[0],
                  dU = UU[1],
                  HU = new hU.j(`rav${XU}|${dU}|${aU}${this.seed}`),
                  sU = cU.ravineWidthDistribution.sample(HU),
                  DU = cU.ravineLengthDistribution.sample(HU),
                  vU = cU.ravineFloorYDistribution.sample(HU),
                  AU = cU.ravineHeightDistribution.sample(HU),
                  nU = [cU.ravineXZDirectionDistribution.sample(HU), cU.ravineXZDirectionDistribution.sample(HU)];
                (0, EU.C)(nU);
                const MU = Math.SQRT2 * cU.ravineXZPerturbNoiseGenerator.maxMagnitude(),
                  KU = DU + MU,
                  VU = Math.hypot(nU[0], nU[1]);
                pU.push({
                  caveType: cU.caveType,
                  ravineCentre: UU,
                  ravineWidth: sU,
                  ravineLength: DU,
                  ravineFloorY: vU,
                  ravineHeight: AU,
                  ravineDirection: nU,
                  reachDistanceSquared: KU * KU,
                  axisNormalX: -nU[1] / VU,
                  axisNormalZ: nU[0] / VU,
                  reachFromAxis: Math.max(sU, 0) + MU,
                  ravineXZPerturbNoiseGenerator: cU.ravineXZPerturbNoiseGenerator,
                  ravineYPerturbNoiseGenerator: cU.ravineYPerturbNoiseGenerator
                })
              }
            }
            return pU
          }
          buildSphereCaveMetadataForChunk(UU) {
            const pU = [];
            for (let aU = 0; aU < this.sphereCaveMetadata.length; aU++) {
              const EU = this.sphereCaveMetadata[aU],
                cU = EU.spherePointGenerator.getSurroundingFeatures(UU[0], UU[1]);
              for (const UU of cU) {
                const cU = UU[0],
                  XU = UU[1],
                  dU = new hU.j(`sph${cU}|${XU}|${aU}${this.seed}`),
                  HU = EU.sphereRadiusDistribution.sample(dU),
                  sU = HU * HU,
                  DU = EU.sphereCentreYDistribution.sample(dU),
                  vU = HU + Math.SQRT2 * EU.sphereXZPerturbNoiseGenerator.maxMagnitude();
                pU.push({
                  caveType: EU.caveType,
                  sphereRadiusSquared: sU,
                  sphereCentreX: cU,
                  sphereCentreY: DU,
                  sphereCentreZ: XU,
                  reachDistanceSquared: vU * vU,
                  sphereXZPerturbNoiseGenerator: EU.sphereXZPerturbNoiseGenerator
                })
              }
            }
            return pU
          }
        }
        var IU = aU(424),
          ZU = aU(67577);
        class xU {
          constructor(UU) {
            this.itemMetadata = UU
          }
          getPossibleEnchantmentsForItem(UU) {
            var pU, aU;
            if (!Object.hasOwn(this.itemMetadata, UU)) return [];
            const EU = this.itemMetadata[UU].name;
            return null !== (pU = null !== (aU = zU[EU]) && void 0 !== aU ? aU : zU[EU.slice(EU.lastIndexOf(" ") + 1)]) && void 0 !== pU ? pU : []
          }
          chooseRandomEnchantmentAttributes(UU, pU, aU, EU) {
            const cU = [...aU],
              XU = {
                enchantments: {},
                enchantmentTier: pU,
                id: EU
              },
              dU = BU[pU];
            for (let sU = 0; sU < dU; sU++) {
              var HU;
              if (0 === cU.length) {
                console.warn("Ran out of enchantments to choose from");
                break
              }
              const {
                enchantments: pU
              } = XU, aU = cU[Math.floor(UU.next() * cU.length)];
              pU[aU] = (null !== (HU = pU[aU]) && void 0 !== HU ? HU : 0) + 1, pU[aU] >= uU && cU.splice(cU.indexOf(aU), 1)
            }
            return XU
          }
        }
        const zU = {
            Sword: ["Damage", "Attack Speed", "Critical Damage"],
            Spear: ["Damage", "Attack Speed", "Critical Damage"],
            Dagger: ["Damage", "Attack Speed", "Critical Damage"],
            Mace: ["Damage", "Attack Speed", "Critical Damage"],
            Whip: ["Damage", "Attack Speed", "Critical Damage"],
            Helmet: ["Protection", "Health", "Health Regen"],
            Chestplate: ["Protection", "Health", "Health Regen"],
            Leggings: ["Protection", "Health", "Health Regen"],
            Boots: ["Protection", "Health", "Health Regen"],
            Gauntlets: ["Protection", "Health", "Health Regen"],
            Bow: ["Arrow Speed", "Arrow Damage", "Quick Charge"],
            Crossbow: ["Arrow Speed", "Arrow Damage", "Quick Charge"],
            Pickaxe: ["Break Speed", "Momentum", "Mining Yield", "Mining Aura"],
            Spade: ["Break Speed", "Momentum", "Digging Aura"],
            Axe: ["Break Speed", "Momentum", "Lumber Aura"],
            Hoe: ["Break Speed", "Momentum", "Farming Yield", "Farming Aura"],
            Glider: ["Firecracker Cooldown", "Firecracker Boost", "Gliding Speed"],
            "Knight Sword": ["Damage", "Attack Speed", "Critical Damage", "Horizontal Knockback"],
            "Moonstone Pickaxe": ["Break Speed", "Momentum"],
            Stick: ["Horizontal Knockback", "Vertical Knockback", "Damage"],
            "Fur Chestplate": ["Protection", "Health", "Health Regen", "Knockback Resist"],
            "Spiked Boots": ["Protection", "Health", "Health Regen", "Stomp Damage"]
          },
          BU = {
            "Tier 1": 1,
            "Tier 2": 2,
            "Tier 3": 3,
            "Tier 4": 4,
            "Tier 5": 5
          },
          uU = 3;
        const YU = [0, 90, 180, 270],
          NU = /^(meta\|rot\d)\|([lrud]+)$/,
          LU = "nesw",
          GU = /^meta\|([nesw]*)\|?(Stacked)?$/,
          SU = ["nx", "px", "ny", "py", "nz", "pz"],
          iU = [
            [-1, 0, 0],
            [1, 0, 0],
            [0, -1, 0],
            [0, 1, 0],
            [0, 0, -1],
            [0, 0, 1]
          ],
          jU = /^meta\|conn\|([a-z_]+)$/;

        function eU(UU, pU, aU) {
          const EU = new Set(UU.split("_").map((UU => {
            const [EU, cU, XU] = iU[SU.indexOf(UU)];
            let [dU, HU] = [EU, XU];
            aU && ([dU, HU] = [HU, dU]);
            for (let aU = 0; aU < pU; aU++)[dU, HU] = [-HU, dU];
            return iU.findIndex((UU => UU[0] === dU && UU[1] === cU && UU[2] === HU))
          })));
          return SU.filter(((UU, pU) => EU.has(pU))).join("_")
        }
        const QU = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
          tU = /(?:^| )Glass Pane$/,
          JU = /^Patterned .+ Glass Pane$/,
          yU = /^meta\|([xz])(?:\|([a-z_]+))?$/,
          kU = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
          oU = {
            x: "ny_py_nz_pz",
            z: "nx_px_ny_py"
          };

        function gU(UU) {
          const pU = UU.split("_").filter((UU => !UU.endsWith("y")));
          return 2 !== pU.length ? void 0 : pU[0][0] === pU[1][0] ? "z" : "x"
        }

        function mU(UU, pU, aU, EU) {
          var cU, XU;
          const dU = UU => (Number(EU) + aU) % 2 === 0 ? UU : "x" === UU ? "z" : "x",
            [, HU, sU] = null !== (cU = kU.exec(pU)) && void 0 !== cU ? cU : [];
          if (void 0 !== HU) {
            const pU = eU(HU, aU, EU),
              cU = null !== sU && void 0 !== sU ? sU : gU(HU),
              XU = cU && dU(cU);
            return `${UU}|meta|arms|${pU}${XU===gU(pU)?"":`|${XU}`}`
          }
          const [, hU = "z", DU] = null !== (XU = yU.exec(pU)) && void 0 !== XU ? XU : [], vU = dU(hU);
          if (JU.test(UU)) return "z" === vU ? UU : `${UU}|meta|x`;
          const AU = null !== DU && void 0 !== DU ? DU : oU[hU],
            nU = "none" === AU ? "" : eU(AU, aU, EU);
          return "z" === vU && nU === oU.z ? UU : `${UU}|meta|${vU}|${""===nU?"none":nU}`
        }
        const wU = function(UU) {
          const pU = new WeakMap;
          return (aU, EU) => {
            let cU = pU.get(aU);
            return void 0 === cU && (cU = UU(aU, EU), pU.set(aU, cU)), cU
          }
        }((UU => new OU(UU)));
        class OU {
          constructor(UU) {
            this.blockMetadata = UU, this.blockIdMappings = new Map, this.maxBlockId = void 0;
            const pU = new Set(Object.keys(UU).map((pU => UU[pU].id)));
            pU.add(0), this.maxBlockId = Math.max(...pU)
          }
          static
          for (UU) {
            return wU(UU)
          }
          getBlockIdMapping(UU, pU) {
            const aU = this.getBlockIdMappingKey(UU, pU);
            let EU = this.blockIdMappings.get(aU);
            return void 0 === EU && YU.includes(UU) && (EU = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, UU, pU), this.blockIdMappings.set(aU, EU)), EU
          }
          turnBlockId(UU, pU, aU) {
            return this.mapBlockId(this.blockMetadata[UU], pU, this.getRotationMapping(pU, aU), aU)
          }
          getBlockIdMappingKey(UU, pU) {
            return `r${UU}|m${Number(pU)}`
          }
          createBlockIdMapping(UU, pU, aU, EU) {
            const cU = new Uint16Array(pU + 1),
              XU = this.getRotationMapping(aU, EU);
            for (const dU in UU) {
              const pU = UU[dU];
              cU[pU.id] = this.mapBlockId(pU, aU, XU, EU)
            }
            return cU
          }
          getRotationMapping(UU, pU) {
            const aU = Math.round(UU / 90),
              EU = new Uint8Array(4);
            for (let cU = 0; cU < 4; cU++) EU[cU] = (4 + cU - aU) % 4;
            if (pU) {
              let UU = EU[0];
              EU[0] = EU[1], EU[1] = UU, UU = EU[2], EU[2] = EU[3], EU[3] = UU
            }
            return EU
          }
          mapBlockId(UU, pU, aU, EU) {
            var cU, XU, dU, HU;
            const {
              blockMetadata: sU
            } = this, hU = Math.round(pU / 90), {
              id: DU,
              meta: vU
            } = UU, {
              rot: AU,
              rootName: nU,
              metaStr: MU
            } = vU;
            let KU;
            const [, VU, bU] = null !== (cU = GU.exec(MU)) && void 0 !== cU ? cU : [], CU = !0 === (null === (XU = sU[nU]) || void 0 === XU ? void 0 : XU.connectedTexture) ? null === (dU = jU.exec(MU)) || void 0 === dU ? void 0 : dU[1] : void 0, rU = !0 === (null === (HU = sU[nU]) || void 0 === HU ? void 0 : HU.connectedTexture) ? QU.exec(MU) : null;
            if (null !== rU) {
              var TU, fU, WU;
              const [, UU, cU] = rU, XU = `${nU}|${UU}`, dU = sU[nU], HU = null !== (TU = sU[XU]) && void 0 !== TU ? TU : dU.rootMetaDesc === XU ? dU : void 0, vU = void 0 === HU ? void 0 : sU[this.mapBlockId(HU, pU, aU, EU)], AU = null === vU || void 0 === vU ? void 0 : vU.name;
              KU = null !== (fU = null === (WU = sU[`${void 0===AU||AU.includes("|meta|")?AU:`${AU}|meta|rot1`}|conn|${eU(cU,hU,EU)}`]) || void 0 === WU ? void 0 : WU.id) && void 0 !== fU ? fU : DU
            } else if (tU.test(nU)) {
              var qU, lU;
              KU = null !== (qU = null === (lU = sU[mU(nU, MU, hU, EU)]) || void 0 === lU ? void 0 : lU.id) && void 0 !== qU ? qU : DU
            } else if (void 0 !== CU) {
              var RU, FU;
              KU = null !== (RU = null === (FU = sU[`${nU}|meta|conn|${eU(CU,hU,EU)}`]) || void 0 === FU ? void 0 : FU.id) && void 0 !== RU ? RU : DU
            } else if (void 0 !== VU) {
              var PU, IU;
              KU = null !== (PU = null === (IU = sU[`${nU}|meta|${[LU.split("").filter(((UU,pU)=>VU.split("").some((UU=>{const aU=LU.indexOf(UU);return((EU?3-aU:aU)+hU)%4===pU})))).join(""),bU].filter(Boolean).join("|")}`]) || void 0 === IU ? void 0 : IU.id) && void 0 !== PU ? PU : DU
            } else if (null === AU) KU = DU;
            else {
              var ZU, xU, zU;
              const UU = aU[AU - 1] + 1;
              let pU = MU.replace(`rot${AU}`, `rot${UU}`);
              EU && vU.stairsCorner && (pU = pU.replace(/(Left|Right)$/, (UU => "Left" === UU ? "Right" : "Left"))), EU && "Chest" === nU && (pU = pU.replace(/\|(left|right)$/, ((UU, pU) => "left" === pU ? "|right" : "|left"))), EU && "door" === (null === (ZU = sU[nU]) || void 0 === ZU ? void 0 : ZU.model) && (pU = pU.endsWith("|right") ? pU.slice(0, -6) : `${pU}|right`);
              const cU = NU.exec(pU);
              if (EU && null !== cU) {
                const UU = "lrud".split("").filter((UU => cU[2].includes("l" === UU ? "r" : "r" === UU ? "l" : UU)));
                pU = `${cU[1]}|${UU.join("")}`
              }
              const XU = `${nU}|${pU}`;
              if (KU = null !== (xU = null === (zU = sU[XU]) || void 0 === zU ? void 0 : zU.id) && void 0 !== xU ? xU : null, null === KU) {
                const UU = sU[nU];
                KU = UU.rootMetaDesc === XU ? UU.id : DU
              }
            }
            return KU
          }
        }
        var Up = aU(67459),
          pp = aU.n(Up);
        let ap = (UU, pU, aU) => {
            let EU = (2 << Math.log(UU.length - 1) / Math.LN2) - 1,
              cU = -~(1.6 * EU * pU / UU.length);
            return function() {
              let XU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU,
                dU = "";
              for (;;) {
                let pU = aU(cU),
                  HU = 0 | cU;
                for (; HU--;)
                  if (dU += UU[pU[HU] & EU] || "", dU.length === XU) return dU
              }
            }
          },
          Ep = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
        var cp = aU(67598),
          Xp = aU(67490),
          dp = aU(67605);
        const Hp = [0, -1, 0],
          sp = [0, 1, 0],
          hp = [-1, 0, 0],
          Dp = [1, 0, 0],
          vp = [0, 0, -1],
          Ap = [0, 0, 1];

        function np(UU, pU) {
          const {
            Jc: aU,
            mc: EU,
            shallowClusterY: cU,
            deepClusterY: XU
          } = UU;
          if (void 0 === EU || void 0 === cU || void 0 === XU) return aU;
          return aU + (EU - aU) * Math.max(0, Math.min(1, (cU - pU) / (cU - XU)))
        }

        function Mp(UU, pU, aU) {
          const EU = [];
          return aU.jc && EU.push({
            offset: Hp,
            fH: UU[pU].id
          }), aU.Qc && EU.push({
            offset: hp,
            fH: UU[`${pU}|meta|rot2|side`].id
          }, {
            offset: Dp,
            fH: UU[`${pU}|meta|rot4|side`].id
          }, {
            offset: vp,
            fH: UU[`${pU}|meta|rot1|side`].id
          }, {
            offset: Ap,
            fH: UU[`${pU}|meta|rot3|side`].id
          }), aU.tc && EU.push({
            offset: sp,
            fH: UU[`${pU}|meta|rot1|top`].id
          }), EU
        }

        function Kp(UU, pU) {
          return null === pU ? bp(UU) : pU.map((pU => Vp(UU, pU)))
        }

        function Vp(UU, pU) {
          const aU = pU.oc;
          return {
            seedPrefix: pU.blockName,
            anchorOptions: Mp(UU, pU.blockName, {
              jc: pU.jc,
              Qc: pU.Qc,
              tc: pU.tc
            }),
            clusterBoxSize: 4,
            yc: pU.yc,
            kc: pU.kc,
            Jc: pU.Jc,
            mc: null === aU || void 0 === aU ? void 0 : aU.mc,
            shallowClusterY: null === aU || void 0 === aU ? void 0 : aU.wc,
            deepClusterY: null === aU || void 0 === aU ? void 0 : aU.Oc
          }
        }

        function bp(UU) {
          return [{
            seedPrefix: "crystal",
            anchorOptions: Mp(UU, "Crystal", {
              jc: !0,
              Qc: !0,
              tc: !0
            }),
            clusterBoxSize: 4,
            yc: .8,
            kc: 0,
            Jc: .12,
            mc: .25,
            shallowClusterY: -20,
            deepClusterY: -85
          }, {
            seedPrefix: "mushroom",
            anchorOptions: Mp(UU, "Glowing Mushroom", {
              jc: !0,
              Qc: !0,
              tc: !1
            }),
            clusterBoxSize: 4,
            yc: .7,
            kc: 2,
            Jc: .58
          }]
        }

        function Cp(UU, pU, aU, EU, cU) {
          for (let HU = 0; HU < aU.numCaveTypes; HU++) {
            if (EU && 0 !== aU.caveTypeToBlockIds[HU]) continue;
            const sU = aU.getOrGenerate(UU, pU, HU, XU.c.FloorY);
            if (sU === dU.p) continue;
            Tp(cU, sU, aU.getOrGenerate(UU, pU, HU, XU.c.CeilingY))
          }
        }

        function rp(UU, pU, aU, EU) {
          const cU = [];
          return Cp(UU, pU, aU, EU, cU), cU
        }

        function Tp(UU, pU, aU) {
          let EU = 0;
          for (; EU < UU.length;) {
            const cU = UU[EU];
            if (pU > cU.ceilingY) break;
            aU < cU.floorY ? EU++ : (pU = Math.min(cU.floorY, pU), aU = Math.max(cU.ceilingY, aU), UU.splice(EU, 1))
          }
          UU.splice(EU, 0, {
            floorY: pU,
            ceilingY: aU
          })
        }

        function fp(UU, pU, aU) {
          for (let EU = 0; EU < UU.length; EU++) {
            const cU = UU[EU];
            (cU.floorY < pU || cU.floorY > aU) && (UU.splice(EU, 1), EU--)
          }
        }
        class Wp {
          constructor(UU) {
            this.caveHeightmapVals = UU
          }
          generate(UU, pU) {
            return rp(UU, pU, this.caveHeightmapVals, !1)
          }
        }
        class qp {
          constructor(UU, pU, aU, EU) {
            this.caveHeightmapVals = UU, this.heightmapVals = pU, this.surfaceMargin = aU, this.minCaveHeight = EU
          }
          generate(UU, pU) {
            const aU = rp(UU, pU, this.caveHeightmapVals, !0);
            if (0 === aU.length) return aU;
            const EU = this.heightmapVals.getOrGenerate(UU, pU, XU.e.GroundHeight) - this.surfaceMargin,
              {
                minCaveHeight: cU
              } = this,
              dU = [];
            for (const XU of aU) {
              const UU = Math.min(XU.ceilingY, EU);
              UU - XU.floorY + 1 < cU || dU.push(UU === XU.ceilingY ? XU : {
                floorY: XU.floorY,
                ceilingY: UU
              })
            }
            return dU
          }
        }
        class lp {
          constructor(UU, pU, aU, cU) {
            this.heightmapVals = UU, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new EU.n(new Wp(pU)), this.decoratableCavesCache = new EU.n(new qp(pU, UU, aU, cU))
          }
          getAllCaves(UU, pU) {
            return this.allCavesCache.getOrGenerate(UU, pU)
          }
          getGroundHeight(UU, pU) {
            return this.heightmapVals.getOrGenerate(UU, pU, XU.e.GroundHeight)
          }
          getDecoratableCaves(UU, pU) {
            return this.decoratableCavesCache.getOrGenerate(UU, pU)
          }
        }

        function Rp(UU, pU, aU, EU) {
          if (pU > EU.getGroundHeight(UU, aU)) return !1;
          const cU = EU.getAllCaves(UU, aU);
          for (const XU of cU)
            if (pU >= XU.floorY && pU <= XU.ceilingY) return !1;
          return !0
        }

        function Fp(UU, pU, aU, EU, cU, XU) {
          let dU = null;
          const HU = [];
          for (const sU of EU) {
            Rp(UU + sU.offset[0], pU + sU.offset[1], aU + sU.offset[2], XU) && (sU.offset === Hp ? dU = sU : HU.push(sU))
          }
          return null !== dU ? dU : 0 === HU.length ? null : HU[Math.floor(cU * HU.length)]
        }
        class Pp {
          constructor(UU, pU, aU) {
            let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            this.vA = pU, this.seed = aU, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
            const XU = Kp(UU, EU);
            let dU = 0,
              HU = 0;
            for (const cU of XU) {
              var sU;
              if (!Number.isInteger(cU.clusterBoxSize) || cU.clusterBoxSize < 2 || cU.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${cU.seedPrefix}" has invalid clusterBoxSize (${cU.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs at least one cell per axis).`);
              const UU = cU.clusterBoxSize >> 1;
              UU > dU && (dU = UU), HU += Math.max(cU.Jc, null !== (sU = cU.mc) && void 0 !== sU ? sU : cU.Jc)
            }
            if (HU > 1) throw new Error(`Cave decoration cluster chances sum to ${HU} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
            this.pointsGen = new cU.c("caveDeco", 10, !1, !0, aU, 4, pU, null, !0), this.pointsGen.assertReachableFromChunkCentre(pU, dU), this.configs = XU, this.maxHalfBox = dU
          }
          getDecorationsForChunkColumn(UU, pU, aU, EU) {
            const cU = [],
              XU = this.vA,
              dU = UU + XU,
              HU = pU + XU,
              sU = new lp(aU, EU, 4, 3),
              hU = UU + (XU >> 1),
              DU = pU + (XU >> 1),
              vU = this.pointsGen.getPointsAroundPoint(hU, DU),
              AU = this.maxHalfBox;
            for (const nU of vU) {
              const aU = nU[0],
                EU = nU[1];
              aU + AU <= UU || aU - AU >= dU || EU + AU <= pU || EU - AU >= HU || this.collectClusterPlacements(aU, EU, UU, dU, pU, HU, sU, cU)
            }
            return cU
          }
          static addCaveDecorationsToChunk(UU, pU, aU, EU, cU, XU) {
            const dU = aU + cU;
            for (const HU of XU) HU.y >= aU && HU.y < dU && UU.set(HU.x - pU, HU.y - aU, HU.z - EU, HU.fH)
          }
          collectClusterPlacements(UU, pU, aU, EU, cU, XU, dU, HU) {
            const sU = dU.getDecoratableCaves(UU, pU);
            if (0 === sU.length) return;
            const DU = new hU.j(`${this.seed}|${UU}|${pU}|cluster`),
              vU = DU.next(),
              AU = DU.next(),
              nU = DU.next(),
              MU = sU[Math.floor(vU * sU.length)],
              KU = MU.floorY + Math.floor(AU * (MU.ceilingY - MU.floorY + 1));
            let VU = 0,
              bU = null;
            for (const hU of this.configs)
              if (VU += np(hU, KU), nU < VU) {
                bU = hU;
                break
              } if (null === bU) return;
            const CU = [];
            if (this.scatterClusterCells(UU, KU, pU, bU, dU, DU, CU), !(CU.length < bU.kc))
              for (const hU of CU) hU.x >= aU && hU.x < EU && hU.z >= cU && hU.z < XU && HU.push(hU)
          }
          scatterClusterCells(UU, pU, aU, EU, cU, XU, dU) {
            const {
              clusterBoxSize: HU,
              yc: sU,
              anchorOptions: hU
            } = EU, DU = HU >> 1, vU = UU - DU, AU = pU - DU, nU = aU - DU;
            for (let MU = 0; MU < DU; MU++)
              for (let UU = 0; UU < DU; UU++)
                for (let pU = 0; pU < DU; pU++) {
                  const aU = XU.next(),
                    EU = XU.next(),
                    HU = XU.next();
                  if (aU >= sU) continue;
                  const DU = Math.floor(8 * EU),
                    KU = vU + 2 * MU + (1 & DU),
                    VU = AU + 2 * UU + (DU >> 1 & 1),
                    bU = nU + 2 * pU + (DU >> 2 & 1);
                  if (!Ip(KU, VU, bU, cU)) continue;
                  const CU = Fp(KU, VU, bU, hU, HU, cU);
                  null !== CU && dU.push({
                    x: KU,
                    y: VU,
                    z: bU,
                    fH: CU.fH
                  })
                }
          }
        }

        function Ip(UU, pU, aU, EU) {
          const cU = EU.getDecoratableCaves(UU, aU);
          for (const XU of cU)
            if (pU >= XU.floorY && pU <= XU.ceilingY) return !0;
          return !1
        }
        var Zp = aU(67565),
          xp = aU(67485);
        const zp = [{
          blockName: "Moonstone Ore",
          radius: 2,
          sX: 40,
          xc: -85,
          zc: -85,
          hX: .5
        }, {
          blockName: "Diamond Ore",
          radius: 2,
          sX: 13,
          xc: -100,
          zc: -85,
          hX: .28
        }, {
          blockName: "Gold Ore",
          radius: 2,
          sX: 10,
          xc: -100,
          zc: -75,
          hX: .4
        }, {
          blockName: "Iron Ore",
          radius: 2,
          sX: 5,
          xc: -80,
          zc: 15,
          hX: .5
        }, {
          blockName: "Coal Ore",
          radius: 3,
          sX: 4,
          xc: -60,
          zc: 40,
          hX: .5
        }];
        class Bp {
          constructor(UU, pU, aU, EU) {
            this.seed = pU, this.vA = aU, this.dX = void 0, this.dX = EU.map((EU => {
              const XU = new cU.c("ore", EU.sX, !1, !0, `${pU}${EU.blockName}`, 20, aU, null, !0);
              return XU.assertReachableFromChunkCentre(aU, EU.radius), {
                fH: (0, sU.D)(EU.blockName, UU),
                radius: EU.radius,
                sX: EU.sX,
                xc: EU.xc,
                zc: EU.zc,
                hX: EU.hX,
                pointGenerator: XU
              }
            }))
          }
          getOreBlocksForChunk(UU, pU) {
            const aU = [],
              cU = new hU.j(`${UU}${pU}${this.seed}oreExists`);
            for (const XU of this.dX) {
              const dU = XU.pointGenerator.getPointsAroundPoint(UU + this.vA / 2, pU + this.vA / 2),
                HU = UU + this.vA + XU.radius,
                sU = UU - XU.radius - 1,
                DU = pU + this.vA + XU.radius,
                vU = pU - XU.radius - 1;
              for (const AU of dU) {
                if (AU[0] >= HU || AU[0] <= sU || AU[1] >= DU || AU[1] <= vU) continue;
                const dU = new hU.j(`${AU[0]}${AU[1]}${this.seed}ore`),
                  nU = Math.floor(dU.next() * (XU.zc + 1 - XU.xc)) + XU.xc,
                  MU = Math.max(UU, AU[0] - XU.radius),
                  KU = Math.min(UU + this.vA - 1, AU[0] + XU.radius),
                  VU = Math.max(pU, AU[1] - XU.radius),
                  bU = Math.min(pU + this.vA - 1, AU[1] + XU.radius);
                for (let UU = MU; UU <= KU; UU++)
                  for (let pU = VU; pU <= bU; pU++) {
                    (0, EU.A)(AU, UU, pU) > XU.radius || (cU.next() >= XU.hX || aU.push(UU, nU, pU, XU.fH))
                  }
              }
            }
            return new Int32Array(aU)
          }
          addOresToChunk(UU, pU, aU, EU, cU, dU, HU) {
            const sU = aU + this.vA,
              hU = HU.length;
            for (let DU = 0; DU < hU; DU += 4) {
              const hU = HU[DU + 1];
              if (hU < aU || hU >= sU) continue;
              const vU = HU[DU],
                AU = HU[DU + 2];
              if (hU < dU.get(vU, AU, XU.e.GroundHeight) - cU) {
                const cU = HU[DU + 3];
                UU.set(vU - pU, hU - aU, AU - EU, cU)
              }
            }
          }
        }
        class Yp {
          constructor() {
            this.blocks = [], this.startY = 0
          }
          set(UU, pU, aU, EU) {
            return this.blocks.push(UU, this.startY + pU, aU, EU), EU
          }
        }
        class Np {
          constructor(UU, pU, aU, EU) {
            this.vA = UU, this.biomeSelector = pU, this.seed = aU, this.random = new hU.j(""), this.lilyPadId = void 0, this.lilyPadId = EU["Lily Pad"].id
          }
          getInfoForChunkColumn(UU, pU, aU, EU, cU, HU) {
            const sU = [],
              hU = [],
              DU = [],
              vU = new Yp;
            let AU = 1 / 0,
              nU = -1 / 0,
              MU = !1;
            for (let KU = UU; KU < UU + this.vA; KU++)
              for (let VU = pU; VU < pU + this.vA; VU++) {
                const bU = this.biomeSelector.getBiomeFromId(cU.biomeIds.get(KU, VU)),
                  CU = aU.getOrGenerate(KU, VU, XU.e.GroundHeight),
                  rU = aU.getOrGenerate(KU, VU, XU.e.WaterHeight);
                AU = Math.min(AU, CU), nU = Math.max(nU, CU);
                const TU = KU - UU,
                  fU = VU - pU;
                if (rU !== dU.t) {
                  MU = !0, CU < rU && sU.push(TU, fU, CU + 1, rU, bU.topwaterBlockType), bU.hasScatteredLakes && 1 === aU.getOrGenerate(KU, VU, XU.e.IsLake) && (this.random.reseed(`${KU}|${VU}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(KU, VU, aU) && DU.push(TU, rU + 1, fU, this.lilyPadId));
                  continue
                }
                let qU = bU.floraGenerator;
                if (bU.hasScatteredLakes && this.isBesideLake(KU, VU, aU) && (this.random.reseed(`${KU}|${VU}|${this.seed}oasisShore`), this.random.next() < .85 && (hU.push(TU, CU, fU), qU = this.biomeSelector.baseBiome.floraGenerator)), !WU.isInCave(KU, CU, VU, EU) && !cp.c.isWithinFixedPointPrefab(KU, VU, HU))
                  for (let aU = CU + 1; aU <= CU + bU.maxFloraHeight; aU += this.vA) vU.startY = aU, qU.addBiomeFloraToColumn(vU, UU, pU, KU, aU, VU, CU)
              }
            return {
              minTerrainHeight: AU,
              maxTerrainHeight: nU,
              hasWater: MU,
              water: new Int32Array(sU),
              banks: new Int32Array(hU),
              flora: new Int32Array(vU.blocks),
              lilyPads: new Int32Array(DU)
            }
          }
          static hasFloraAt(UU, pU, aU, EU) {
            let {
              flora: cU
            } = UU;
            for (let XU = 0; XU < cU.length; XU += 4)
              if (cU[XU] === pU && cU[XU + 2] === aU && EU.has(cU[XU + 3])) return !0;
            return !1
          }
          isInsideWater(UU, pU, aU) {
            return aU.getOrGenerate(UU + 1, pU, XU.e.WaterHeight) !== dU.t && aU.getOrGenerate(UU - 1, pU, XU.e.WaterHeight) !== dU.t && aU.getOrGenerate(UU, pU + 1, XU.e.WaterHeight) !== dU.t && aU.getOrGenerate(UU, pU - 1, XU.e.WaterHeight) !== dU.t
          }
          isBesideLake(UU, pU, aU) {
            return this.isLakeWater(UU + 1, pU, aU) || this.isLakeWater(UU - 1, pU, aU) || this.isLakeWater(UU, pU + 1, aU) || this.isLakeWater(UU, pU - 1, aU)
          }
          isLakeWater(UU, pU, aU) {
            return aU.getOrGenerate(UU, pU, XU.e.WaterHeight) !== dU.t && 1 === aU.getOrGenerate(UU, pU, XU.e.IsLake)
          }
        }
        const Lp = 32,
          Gp = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];

        function Sp(UU) {
          return 65535 & UU
        }

        function ip(UU, pU, aU) {
          return "object" === typeof UU && null !== UU && UU.constructor === pU && aU.every((aU => UU[aU] === pU.prototype[aU]))
        }

        function jp(UU) {
          return 0 | UU
        }

        function ep(UU) {
          const pU = [];
          for (const aU of UU) {
            const UU = (0, Xp.c)(aU);
            if (null === UU) return null;
            pU.push(UU)
          }
          return pU
        }

        function Qp(UU) {
          if (!ip(UU, cU.c, Gp)) return null;
          const pU = UU,
            aU = (0, Xp.c)(pU.gridSize),
            EU = (0, Xp.c)(pU.minDist);
          return pU.useJitteredGrid && pU.useKthClosestPoint && "string" === typeof pU.seed && null !== aU && null !== EU ? {
            seed: pU.seed,
            gridSize: aU,
            minDistance: EU
          } : null
        }

        function tp(UU) {
          if (!ip(UU, Bp, ["getOreBlocksForChunk"]) || UU.vA !== Lp) return null;
          const pU = [];
          for (const aU of UU.dX) {
            const UU = Qp(aU.pointGenerator),
              EU = ep([aU.radius, aU.xc, aU.zc, aU.hX]);
            if (null === UU || null === EU) return null;
            const [cU, XU, dU, HU] = EU;
            pU.push({
              fH: jp(aU.fH),
              radius: cU,
              xc: XU,
              zc: dU,
              hX: HU,
              points: UU
            })
          }
          return pU
        }

        function Jp(UU) {
          const pU = [];
          for (const vU of UU.anchorOptions) {
            const UU = ep([vU.offset[0], vU.offset[1], vU.offset[2], vU.fH]);
            if (null === UU) return null;
            const [aU, EU, cU, XU] = UU;
            pU.push({
              offset: [aU, EU, cU],
              fH: XU,
              below: vU.offset === Hp
            })
          }
          const aU = ep([UU.clusterBoxSize, UU.yc, UU.kc, UU.Jc]);
          if (null === aU) return null;
          const [EU, cU, XU, dU] = aU, {
            mc: HU,
            shallowClusterY: sU,
            deepClusterY: hU
          } = UU;
          let DU = null;
          if (void 0 !== HU && void 0 !== sU && void 0 !== hU) {
            const UU = ep([HU, sU, hU]);
            if (null === UU) return null;
            DU = [UU[0], UU[1], UU[2]]
          }
          return {
            anchors: pU,
            clusterBoxSize: EU,
            yc: cU,
            kc: XU,
            Jc: dU,
            ramp: DU
          }
        }

        function yp(UU, pU) {
          if (!ip(UU, Pp, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || UU.vA !== Lp) return null;
          const aU = Qp(UU.pointsGen),
            EU = (0, Xp.c)(UU.maxHalfBox),
            {
              numCaveTypes: cU,
              caveTypeToBlockId: XU
            } = pU.caveMetadataForChunkCache;
          if (null === aU || null === EU || 16 !== cU) return null;
          const dU = [];
          for (const sU of UU.configs) {
            const UU = Jp(sU);
            if (null === UU) return null;
            dU.push(UU)
          }
          const HU = [];
          for (let sU = 0; sU < 16; sU++) HU.push(0 === XU[sU]);
          return {
            points: aU,
            configs: dU,
            maxHalfBox: EU,
            air: HU
          }
        }

        function kp(UU) {
          const pU = (0, Xp.c)(UU.totalFlowerPatchChance);
          if (null === pU) return;
          if (!UU.doFlowerGen || !(pU > 0)) return null;
          const aU = UU.flowerPatchPointGen,
            EU = ip(aU, cU.c, Gp) ? (0, Xp.h)(aU) : null,
            XU = (0, Xp.c)(UU.maxPatchRadius);
          if (null === EU || null === XU || !Array.isArray(UU.flowerInfos)) return;
          const dU = [];
          for (const cU of UU.flowerInfos) {
            var HU, sU;
            const pU = ep([null === cU || void 0 === cU ? void 0 : cU.patchChance, null === cU || void 0 === cU ? void 0 : cU.insidePatchSpawnChance, null === cU || void 0 === cU ? void 0 : cU.patchRadius]),
              aU = (0, Xp.c)(null === (HU = UU.blockMetadata) || void 0 === HU || null === (sU = HU[null === cU || void 0 === cU ? void 0 : cU.flower]) || void 0 === sU ? void 0 : sU.id);
            if (null === pU || null === aU) return;
            const [EU, XU, hU] = pU;
            dU.push({
              patchChance: EU,
              insidePatchSpawnChance: XU,
              patchRadius: hU,
              fH: jp(aU)
            })
          }
          return {
            points: EU,
            flowers: dU,
            maxPatchRadius: XU,
            totalPatchChance: pU
          }
        }

        function op(UU) {
          if (!ip(UU, Zp.d, ["addBiomeFloraToColumn"])) return null;
          const pU = UU,
            aU = ep([pU.grassChance, pU.tallGrassChance, pU.cornChance, pU.spectralGrassChance, pU.pineGrassChance, pU.pineFernChance, pU.jungleTallGrassChance, pU.catnipChance, pU.autumnFernChance]),
            EU = ep([pU.cactusChance, pU.maxCactusHeight]),
            cU = kp(pU);
          if (pU.vA !== Lp || "string" !== typeof pU.seed || null === aU || null === EU || void 0 === cU) return null;
          const XU = [pU.grassId, pU.tallGrassId, pU.tallGrassTopId, pU.cornSeedsId, pU.cornPlantId, pU.spectralGrassId, pU.pineGrassId, pU.pineFernId, pU.jungleTallGrassId, pU.jungleTallGrassTopId, pU.catnipId, pU.autumnFernId, pU.cactusId, pU.fatCactusId].map(jp);
          return {
            seed: pU.seed,
            chances: aU,
            ids: XU,
            cactusChance: EU[0],
            maxCactusHeight: EU[1],
            flowers: cU
          }
        }

        function gp(UU) {
          const {
            biomeSelector: pU,
            surfaceGenerator: aU,
            caveDecorationGenerator: EU,
            chunkFiller: cU
          } = UU, XU = cU.oreGenerator;
          if (UU.vA !== Lp || !ip(pU, dp.e, ["getBiomeFromId"]) || !ip(aU, Np, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || aU.vA !== Lp || aU.biomeSelector !== pU || "string" !== typeof aU.seed || XU.seed !== aU.seed || EU.seed !== aU.seed) return null;
          const dU = tp(XU),
            HU = yp(EU, UU.caveGenerator);
          if (null === dU || null === HU) return null;
          const sU = [],
            hU = [],
            DU = UU => {
              let pU = sU.indexOf(UU);
              if (-1 === pU) {
                const aU = op(UU);
                if (null === aU) return -1;
                pU = sU.length, sU.push(UU), hU.push(aU)
              }
              return pU
            },
            vU = DU(pU.baseBiome.floraGenerator);
          if (-1 === vU) return null;
          const AU = [];
          for (const {
              biome: nU
            }
            of pU.UX) {
            const UU = nU.wastelandTables(),
              pU = null === UU ? DU(nU.floraGenerator) : (0, xp.j)(UU),
              aU = (0, Xp.c)(nU.maxFloraHeight);
            if (nU.oreGenerator !== XU || -1 === pU || null === pU || null === aU) return null;
            AU.push({
              topwaterBlock: jp(nU.topwaterBlockType),
              hasScatteredLakes: Boolean(nU.hasScatteredLakes),
              maxFloraHeight: aU,
              flora: pU
            })
          }
          return {
            seed: aU.seed,
            dX: dU,
            Gc: HU,
            floras: hU,
            UX: AU,
            baseFlora: vU,
            lilyPadId: jp(aU.lilyPadId)
          }
        }
        var mp = aU(67561);
        let wp = null;
        class Op {
          constructor(UU, pU, aU, XU, dU, HU, sU, hU) {
            this.biomeSelector = UU, this.noWaterHeightmapGenerator = pU, this.hydrology = aU, this.lakeRadiusNoiseModifier = XU, this.seed = dU, this.needOutsideWaterDist = sU, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, this.pointGenerator = void 0, this.lakes = void 0, this.lakeRadiusNoiseAmplitude = void 0, wp || (wp = new vU.d("scattered lakes", hU ? 4e3 : 500, 6e4)), this.lakes = wp.partition(), this.pointGenerator = new cU.c("oasisLake", this.distApart, !1, !0, `${dU}oasisLake`, 6, HU), this.lakeRadiusNoiseAmplitude = (0, EU.w)(XU)
          }
          getWaterGenInfo(UU, pU, aU) {
            const cU = this.maxRadius + aU,
              XU = cU * cU;
            let dU, HU = null,
              sU = 0,
              hU = 0,
              DU = 1e4;
            for (const vU of this.pointGenerator.getPointsAroundPoint(UU, pU)) {
              if ((0, EU.J)(vU, UU, pU) > XU) continue;
              const aU = this.getLakeAtOrigin(vU);
              if (null === aU) continue;
              void 0 === dU && (dU = this.lakeRadiusNoiseModifier.getOctaves(UU, pU) + this.lakeRadiusNoiseAmplitude);
              const cU = (0, EU.F)(aU.origin, UU, pU),
                AU = dU * (aU.radius / this.maxRadius),
                nU = aU.radius - AU,
                MU = cU - nU;
              MU >= DU || (DU = MU, HU = aU, sU = cU, hU = nU)
            }
            return null === HU ? null : {
              distFromWater: sU,
              waterRadius: hU,
              waterHeight: HU.waterHeight,
              waterbedHeight: HU.bedHeight,
              isLake: !0,
              needOutsideWaterDist: this.needOutsideWaterDist
            }
          }
          getLakeAtOrigin(UU) {
            const pU = this.lakes.get(UU[0], UU[1]);
            if (!(0, sU.I)(pU)) return pU.lake;
            const aU = this.buildLake(UU);
            return this.lakes.set(UU[0], UU[1], {
              lake: aU
            }), aU
          }
          buildLake(UU) {
            const pU = this.biomeSelector.generate(UU[0], UU[1]);
            if (!pU[0].biome.hasScatteredLakes) return null;
            const {
              minRadius: aU,
              maxRadius: EU,
              minGapFromHydrologyWater: cU
            } = this, XU = new hU.j(`${UU[0]}|${UU[1]}${this.seed}oasisLake`), dU = this.hydrology.getHydrologyWaterGenInfo(UU[0], UU[1]), HU = Math.floor(dU.distFromWater - dU.waterRadius - cU);
            if (HU < aU) return null;
            const sU = Math.min(aU + Math.floor(XU.next() * (EU - aU + 1)), HU),
              DU = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(UU[0], UU[1], pU) - 7);
            return {
              origin: [UU[0], UU[1]],
              radius: sU,
              waterHeight: DU,
              bedHeight: Math.floor(DU - (4 + .35 * sU))
            }
          }
        }
        class Ua {
          constructor() {
            this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
          }
        }
        let pa = null;
        class aa {
          constructor(UU, pU, aU, cU, XU, dU, HU, sU) {
            this.biomeSelector = UU, this.noWaterHeightmapGenerator = pU, this.needOutsideWaterBodyDist = dU, this.uc = sU, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
              width: 23,
              atFlux: 800
            }, this.lakeSettings = {
              minRadius: 15,
              maxRadius: 60,
              maxRadiusAtFlux: 1700,
              noLakeFluxCutoff: 50
            }, this.widthOffset = 2, this.seed = void 0, this.lakeRadiusNoiseModifier = void 0, this.lakeRadiusNoiseAmplitude = void 0, this.lastReadInfo = {
              cellX: NaN,
              cellZ: NaN,
              info: null
            }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, pa || (pa = new vU.d("water cells", HU ? 800 : 60, 6e4)), this.waterBodyInfos = pa.partition();
            const hU = Math.max(this.lakeSettings.maxRadius, this.maxRiverSettings.width / 2 + this.widthOffset) + dU + XU;
            this.cellCenterMaxOffset = this.gridSize / 2 - hU, this.seed = aU, this.lakeRadiusNoiseModifier = new EU.j([{
              amplitude: 10,
              frequency: 1 / 55
            }, {
              amplitude: 4,
              frequency: .04
            }], `${aU}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, EU.w)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new Op(UU, pU, this, this.lakeRadiusNoiseModifier, aU, cU, dU, HU)
          }
          getInfoNeededForWaterGen(UU, pU) {
            let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (!this.uc) return ca(this.needOutsideWaterBodyDist);
            const EU = this.getHydrologyWaterGenInfo(UU, pU);
            if (!aU) return EU;
            const cU = this.scatteredLakes.getWaterGenInfo(UU, pU, this.needOutsideWaterBodyDist);
            return null === cU || Ea(EU) <= Ea(cU) ? EU : cU
          }
          columnMayHaveScatteredLakes(UU, pU, aU) {
            for (const {
                biome: EU
              }
              of UU)
              if (EU.hasScatteredLakes) return !0;
            return this.biomeSelector.regionMayHaveScatteredLakes(pU, aU)
          }
          getDistToScatteredLakeEdge(UU, pU, aU) {
            const EU = this.scatteredLakes.getWaterGenInfo(UU, pU, aU);
            return null === EU ? 1e4 : Ea(EU)
          }
          getHydrologyWaterGenInfo(UU, pU) {
            const aU = [UU, pU],
              cU = this.getWaterInfo(UU, pU, !0);
            let XU = 1e4,
              dU = 0,
              HU = 0,
              sU = 0,
              hU = 0,
              DU = 0,
              vU = 0;
            if (cU.downhill) {
              const {
                bs: UU,
                fracAlong: pU,
                lineSegmentLength: AU
              } = (0, EU.v)(aU, cU.origin, cU.downhill.origin);
              dU = Math.floor(UU);
              let nU = cU.incomingFlux;
              if (nU += pU * cU.selfFlux, sU = Math.min(1, nU / this.maxRiverSettings.atFlux), HU = Math.max(1, Math.ceil(sU * this.maxRiverSettings.width)), XU = dU - HU / 2, DU = cU.originNoWaterHeight + -3, cU.downhill.lakeInfo.hasLake) {
                vU = cU.downhill.lakeInfo.lakeWaterHeight;
                const UU = AU - cU.downhill.lakeInfo.lakeRadius,
                  aU = AU * pU;
                hU = Math.min(1, aU / UU)
              } else vU = cU.downhill.originNoWaterHeight + -3, hU = pU
            }
            for (const AU of cU.uphills) {
              const {
                bs: UU,
                fracAlong: pU,
                lineSegmentLength: nU
              } = (0, EU.v)(aU, AU.origin, cU.origin), MU = Math.floor(UU);
              let KU = AU.incomingFlux;
              KU += pU * AU.selfFlux;
              const VU = Math.min(1, KU / this.maxRiverSettings.atFlux),
                bU = Math.max(1, Math.ceil(VU * this.maxRiverSettings.width)),
                CU = MU - bU / 2;
              if (CU < XU)
                if (XU = CU, dU = MU, sU = VU, HU = bU, DU = AU.originNoWaterHeight + -3, cU.lakeInfo.hasLake) {
                  vU = cU.lakeInfo.lakeWaterHeight;
                  const UU = nU - cU.lakeInfo.lakeRadius,
                    aU = nU * pU;
                  hU = Math.min(1, aU / UU)
                } else vU = cU.originNoWaterHeight + -3, hU = pU
            }
            if (1e4 !== XU) {
              let aU = 1e4,
                AU = 0;
              if (cU.lakeInfo.hasLake) {
                const XU = cU.lakeInfo;
                let dU = this.lakeRadiusNoiseModifier.getOctaves(UU, pU);
                dU += this.lakeRadiusNoiseAmplitude;
                dU *= XU.lakeRadius / this.lakeSettings.maxRadius, AU = XU.lakeRadius - dU, aU = (0, EU.F)(cU.origin, UU, pU) - AU
              }
              const nU = Math.floor(vU + (DU - vU) * (1 - hU)),
                MU = nU - (Math.ceil(10 * sU) + 2);
              if (XU < aU) {
                return {
                  distFromWater: dU,
                  waterRadius: (HU + this.widthOffset) / 2,
                  waterHeight: nU,
                  waterbedHeight: MU,
                  isLake: !1,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              } {
                const aU = (0, EU.F)(cU.origin, UU, pU),
                  XU = cU.lakeInfo;
                return {
                  distFromWater: aU,
                  waterRadius: AU,
                  waterHeight: XU.lakeWaterHeight,
                  waterbedHeight: XU.lakeBedHeight,
                  isLake: !0,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              }
            }
            return ca(this.needOutsideWaterBodyDist)
          }
          getWaterInfo(UU, pU, aU) {
            const EU = Math.floor(UU / this.gridSize),
              cU = Math.floor(pU / this.gridSize),
              XU = this.getCellInfo(EU, cU);
            if (XU.uphills || this.fillInUphillInfo(EU, cU, XU), XU.downhill || XU.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(XU), XU.lakeInfo.lakeCreationHasBeenAttempted = !0), aU && XU.downhill) {
              const UU = this.getWaterInfo(XU.downhill.origin[0], XU.downhill.origin[1], !1);
              XU.downhill.lakeInfo = UU.lakeInfo
            }
            return XU
          }
          getCellInfo(UU, pU) {
            if (UU === this.lastReadInfo.cellX && pU === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
            const aU = this.waterBodyInfos.get(UU, pU);
            if (!(0, sU.I)(aU)) return this.lastReadInfo.cellX = UU, this.lastReadInfo.cellZ = pU, this.lastReadInfo.info = aU, aU;
            const EU = this.getCellOrigin(UU, pU),
              cU = this.biomeSelector.generate(EU[0], EU[1]),
              XU = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(EU[0], EU[1], cU),
              dU = {
                origin: EU,
                originNoWaterHeight: XU,
                downhill: this.getDownhillFromCell(UU, pU, XU),
                uphills: null,
                incomingFlux: null,
                selfFlux: this.getRainfall(EU[0], EU[1]),
                lakeInfo: new Ua
              };
            return this.lastReadInfo.cellX = UU, this.lastReadInfo.cellZ = pU, this.lastReadInfo.info = dU, this.waterBodyInfos.set(UU, pU, dU), dU
          }
          fillInUphillInfo(UU, pU, aU) {
            const EU = this.getUphillsFromCell(UU, pU);
            let cU = 0;
            for (const {
                incomingFlux: XU,
                selfFlux: dU
              }
              of EU) cU += XU + dU;
            aU.uphills = EU, aU.incomingFlux = cU
          }
          getUphillsFromCell(UU, pU) {
            const aU = [];
            for (let XU = -1; XU <= 1; XU++)
              for (let dU = -1; dU <= 1; dU++) {
                var EU, cU;
                const HU = UU + XU,
                  sU = pU + dU,
                  hU = Math.abs(XU) + Math.abs(dU);
                if (2 === hU || 0 === hU) continue;
                const DU = this.getCellInfo(HU, sU);
                (null === (EU = DU.downhill) || void 0 === EU ? void 0 : EU.cell[0]) === UU && (null === (cU = DU.downhill) || void 0 === cU ? void 0 : cU.cell[1]) === pU && (DU.uphills || this.fillInUphillInfo(HU, sU, DU), aU.push({
                  incomingFlux: DU.incomingFlux,
                  selfFlux: DU.selfFlux,
                  origin: DU.origin,
                  originNoWaterHeight: DU.originNoWaterHeight
                }))
              }
            return aU
          }
          getDownhillFromCell(UU, pU, aU) {
            const EU = {
              cell: [0, 0],
              origin: null,
              originNoWaterHeight: 0,
              lakeInfo: new Ua
            };
            let cU = -1;
            for (let XU = -1; XU <= 1; XU++)
              for (let dU = -1; dU <= 1; dU++) {
                const HU = UU + XU,
                  sU = pU + dU,
                  hU = Math.abs(XU) + Math.abs(dU);
                if (2 === hU || 0 === hU) continue;
                const DU = this.getCellOrigin(HU, sU),
                  vU = this.biomeSelector.generate(DU[0], DU[1]),
                  AU = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(DU[0], DU[1], vU),
                  nU = aU - AU;
                nU > 0 && nU > cU && (cU = nU, EU.cell[0] = HU, EU.cell[1] = sU, EU.origin = DU, EU.originNoWaterHeight = AU)
              }
            return -1 !== cU ? EU : null
          }
          getCellOrigin(UU, pU) {
            const aU = UU * this.gridSize + this.gridSize / 2,
              EU = pU * this.gridSize + this.gridSize / 2,
              cU = new hU.j(`${UU}${pU}${this.seed}riverCell`);
            return [aU + Math.floor(cU.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), EU + Math.floor(cU.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
          }
          fillInLakeInfo(UU) {
            const pU = UU.lakeInfo,
              aU = UU.incomingFlux + UU.selfFlux;
            if (aU < this.lakeSettings.noLakeFluxCutoff) return;
            pU.hasLake = !0;
            const EU = aU / this.lakeSettings.maxRadiusAtFlux,
              cU = this.lakeSettings.minRadius + Math.ceil(EU * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
            pU.lakeRadius = cU, pU.lakeWaterHeight = Math.floor(UU.originNoWaterHeight - 7);
            const XU = 4 + .35 * cU;
            pU.lakeBedHeight = Math.floor(pU.lakeWaterHeight - XU)
          }
          getRainfall(UU, pU) {
            return 100
          }
        }

        function Ea(UU) {
          let {
            distFromWater: pU,
            waterRadius: aU
          } = UU;
          return pU - aU
        }

        function ca(UU) {
          return {
            distFromWater: 1e4,
            waterRadius: 0,
            waterHeight: 0,
            waterbedHeight: 0,
            isLake: !1,
            needOutsideWaterDist: UU
          }
        }
        const Xa = [0, 90, 180, 270];

        function da(UU) {
          var pU;
          return null === UU ? null : null !== (pU = (0, Xp.c)(UU)) && void 0 !== pU ? pU : void 0
        }

        function Ha(UU) {
          if (!ip(UU, hU.g, ["sample"])) return null;
          const pU = UU.distribution;
          if (!Array.isArray(pU) || 0 === pU.length) return null;
          const aU = [],
            EU = [];
          for (const cU of pU) {
            const UU = (0, Xp.c)(cU.cumulativeProbability);
            if (null === UU) return null;
            aU.push(UU), EU.push(cU.value)
          }
          return {
            spec: {
              cumulative: aU
            },
            values: EU
          }
        }

        function sa(UU, pU) {
          if (!Array.isArray(UU)) return null;
          const aU = [];
          for (const EU of UU) {
            const UU = (0, Xp.c)(EU.localX),
              cU = (0, Xp.c)(EU.localY),
              XU = (0, Xp.c)(EU.localZ),
              dU = Ha(EU[pU]);
            if (null === UU || null === cU || null === XU || null === dU) return null;
            aU.push({
              local: [UU, cU, XU],
              bs: dU.spec
            })
          }
          return aU
        }

        function ha(UU) {
          const pU = [(0, Xp.c)(UU.dimensionX), (0, Xp.c)(UU.dimensionY), (0, Xp.c)(UU.dimensionZ)],
            aU = (0, Xp.c)(UU.groundingRadius),
            EU = (0, Xp.c)(UU.yOffset),
            cU = (0, Xp.c)(UU.clearingRadiusSquared);
          if (pU.includes(null) || null === aU || null === EU || null === cU) return null;
          const XU = "centre" === UU.groundingPoints,
            dU = [];
          if (!XU) {
            if (!Array.isArray(UU.groundingPoints)) return null;
            for (const pU of UU.groundingPoints) {
              const UU = (0, Xp.c)(pU.localX),
                aU = (0, Xp.c)(pU.localZ);
              if (null === UU || null === aU) return null;
              dU.push([UU, aU])
            }
          }
          const HU = UU.undergroundYInterval;
          let sU = null;
          if (null !== HU) {
            if ("object" !== typeof HU || void 0 === HU) return null;
            const {
              xc: UU,
              zc: pU
            } = HU, aU = (0, Xp.c)(UU), EU = (0, Xp.c)(pU);
            if (null === aU || null === EU) return null;
            sU = [aU, EU]
          }
          const hU = sa(UU.chestLocations, "qualityDistribution"),
            DU = sa(UU.spawnerBlockLocations, "mobTypeDistribution");
          return null === hU || null === DU ? null : {
            dims: pU,
            centreGrounding: XU,
            groundingPoints: dU,
            groundingRadius: aU,
            underground: sU,
            yOffset: EU,
            transformations: Boolean(UU.transformationsEnabled),
            clearingRadiusSq: cU,
            chests: hU,
            spawners: DU
          }
        }

        function Da(UU) {
          const pU = UU.variableDensitySettings;
          if (!ip(UU, cU.c, [...Gp, "isPoint", "poissonCell", "backendPoints"]) || UU.useJitteredGrid || !UU.useIsPoint || null === pU || "string" !== typeof UU.seed) return null;
          const aU = (0, Xp.c)(UU.gridSize),
            EU = (0, Xp.c)(UU.minDist),
            XU = (0, Xp.c)(UU.gridSize - (UU.customCellGap || UU.minDist)),
            dU = (0, Xp.c)(pU.min),
            HU = (0, Xp.c)(pU.max);
          return null === aU || null === EU || null === XU || null === dU || null === HU ? null : {
            cells: {
              seed: UU.seed,
              gridSize: aU,
              minDistance: EU,
              shapeSize: XU
            },
            min: dU,
            max: HU
          }
        }

        function va(UU, pU) {
          if (null === UU) return null;
          if ("object" !== typeof UU || void 0 === UU) return;
          const {
            density: aU,
            distribution: EU
          } = UU, cU = (0, Xp.c)(aU), XU = Ha(EU);
          if (null === cU || null === XU) return;
          const dU = [];
          for (const HU of XU.values) {
            const UU = null === HU ? -1 : pU(HU);
            if (-2 === UU) return;
            dU.push(UU)
          }
          return {
            density: cU,
            bs: XU.spec,
            prefabs: dU
          }
        }

        function Aa(UU) {
          var pU, aU, EU;
          const {
            biomeSelector: cU,
            treeGenerator: dU,
            prefabGenerator: HU
          } = UU, hU = HU, DU = dU;
          if (32 !== UU.vA || 32 !== hU.vA || !ip(UU, dc, ["getDistToLakeEdge"]) || !ip(UU.waterBodyGenerator, aa, ["getDistToScatteredLakeEdge"]) || !ip(HU, wa, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getCaveGroundingInfoFromGroundingPoints", "prefabAtPoint"]) || !ip(cU, dp.e, ["getBiome", "regionMayHaveVeryHighSurfacePrefabs", "getBiomeForBiomePoint", "getBiomeOffsets", "getBiomeFromId"]) || "string" !== typeof hU.seed) return null;
          const vU = hU.seed,
            nU = (0, Xp.c)(hU.prefabRadius),
            MU = Ha(qa),
            KU = Ha(la);
          if (null === nU || null === MU || null === KU || !MU.values.every((UU => Xa.includes(UU))) || !KU.values.every((UU => "boolean" === typeof UU))) return null;
          const VU = [],
            bU = hU.prefabCentrePointGeneratorPerDensityPerType;
          for (const XU in bU) {
            const UU = bU[XU];
            for (const pU in UU) {
              const aU = UU[pU];
              if (null === aU) continue;
              const EU = Qp(aU);
              if (null === EU) return null;
              VU.push({
                prefabType: Number(XU),
                density: Number(pU),
                points: EU
              })
            }
          }
          const CU = [],
            rU = [],
            TU = UU => {
              let pU = CU.indexOf(UU);
              if (-1 === pU) {
                const aU = "object" === typeof UU && null !== UU ? ha(UU) : null;
                if (null === aU) return -2;
                pU = CU.length, CU.push(UU), rU.push(aU)
              }
              return pU
            };
          let fU = !0;
          const WU = ip(dU, nE, ["getTreesForChunk", "getRandTreeInfo"]) && DU.seed === vU ? Da(DU.treePointGen) : null,
            qU = (0, Xp.c)(DU.maxTreeRadius);
          null !== WU && null !== qU || (fU = !1);
          const lU = null !== (pU = null === WU || void 0 === WU ? void 0 : WU.max) && void 0 !== pU ? pU : 0,
            RU = na(DU);
          null === RU && (fU = !1);
          const FU = [];
          for (const {
              biome: sU
            }
            of cU.UX) {
            const pU = (0, xp.e)(sU);
            if (sU.getRandomPrefab !== mp.i.prototype.getRandomPrefab || sU.hasPrefabs !== mp.i.prototype.hasPrefabs || !pU && sU.allowsPrefab !== mp.i.prototype.allowsPrefab) return null;
            let aU = null;
            if (sU.canPlaceSurfacePrefab !== mp.i.prototype.canPlaceSurfacePrefab) {
              const pU = sU;
              if (aU = (0, Xp.c)(pU.maxPrefabDistFromLakeEdge), !(sU instanceof mp.J) || sU.canPlaceSurfacePrefab !== mp.J.prototype.canPlaceSurfacePrefab || pU.worldGenerator !== UU || null === aU) return null
            }
            const EU = sU.prefabDataPerType,
              cU = va(EU[XU.p.SURFACE], TU),
              dU = va(EU[XU.p.UNDERGROUND], TU),
              HU = da(sU.maxSurfacePrefabRelief);
            if (void 0 === cU || void 0 === dU || void 0 === HU) return null;
            const hU = da(sU.treeMinDist),
              DU = [];
            let vU = 0;
            if (void 0 !== hU && sU.getTotalTreeChance === mp.i.prototype.getTotalTreeChance && Array.isArray(sU.treeChances)) {
              const UU = (0, Xp.c)(sU.getTotalTreeChance());
              vU = null !== UU && void 0 !== UU ? UU : 0;
              for (const pU of sU.treeChances) {
                const UU = (0, Xp.c)(pU.treeType),
                  aU = (0, Xp.c)(pU.chance);
                if (null === UU || null === aU || null !== RU && void 0 === RU[UU]) {
                  fU = !1;
                  break
                }
                DU.push([UU, aU])
              }
              null === hU || null !== UU && Number.isFinite(UU) && UU > 0 || (fU = !1)
            } else fU = !1;
            FU.push({
              tables: [cU, dU],
              lakeEdgeMax: aU,
              maxRelief: HU,
              clearsSinkholes: pU,
              treeMinDist: null !== hU && void 0 !== hU ? hU : null,
              densityDist: (null !== hU && void 0 !== hU ? hU : 0) || lU,
              treeChances: DU,
              totalTreeChance: vU
            })
          }
          const PU = {
              seed: vU,
              prefabRadius: nU,
              YF: VU,
              rotation: MU.spec,
              mirror: KU.spec,
              rotationValues: MU.values,
              mirrorValues: KU.values,
              prefabs: rU,
              UX: FU,
              treePoints: null !== (aU = null === WU || void 0 === WU ? void 0 : WU.cells) && void 0 !== aU ? aU : {
                seed: vU,
                gridSize: 128,
                minDistance: 6,
                shapeSize: 126
              },
              treeMin: null !== (EU = null === WU || void 0 === WU ? void 0 : WU.min) && void 0 !== EU ? EU : 0,
              treeMax: lU,
              maxTreeRadius: null !== qU && void 0 !== qU ? qU : 0,
              treeInfos: Ma(RU),
              fallenLogType: sU.r.FallenLog
            },
            IU = {
              prefabs: CU,
              rotationValues: MU.values,
              mirrorValues: KU.values
            };
          return !FU.some((UU => {
            let {
              treeMinDist: pU
            } = UU;
            return null !== pU
          })) || null === WU || WU.max > WU.min || (fU = !1), {
            spec: PU,
            live: IU,
            stages: AU.D | (fU ? AU.F : 0)
          }
        }

        function na(UU) {
          const pU = (0, Xp.c)(UU.minTreeHeight),
            aU = (0, Xp.c)(UU.maxTreeHeight);
          if (null === pU || null === aU || "object" !== typeof UU.treeInfos || null === UU.treeInfos) return null;
          const EU = {};
          for (const cU of Object.keys(UU.treeInfos)) {
            const XU = UU.treeInfos[cU],
              dU = Number(cU);
            if (void 0 === XU || !Number.isInteger(dU) || dU < 0 || dU > 255) return null;
            const HU = void 0 === XU.minHeight || null === XU.minHeight ? pU : (0, Xp.c)(XU.minHeight),
              sU = void 0 === XU.maxHeight || null === XU.maxHeight ? aU : (0, Xp.c)(XU.maxHeight),
              hU = (0, Xp.c)(XU.vineProbability);
            if (null === HU || null === sU || null === hU) return null;
            EU[dU] = {
              minHeight: HU,
              maxHeight: sU,
              vineProbability: hU
            }
          }
          return EU
        }

        function Ma(UU) {
          const pU = [];
          if (null === UU) return pU;
          const aU = Math.max(-1, ...Object.keys(UU).map(Number));
          for (let cU = 0; cU <= aU; cU++) {
            var EU;
            pU.push(null !== (EU = UU[cU]) && void 0 !== EU ? EU : {
              minHeight: 0,
              maxHeight: 0,
              vineProbability: 0
            })
          }
          return pU
        }

        function Ka(UU) {
          return JSON.stringify(UU).slice(1, -1)
        }

        function Va(UU) {
          return /^(0|[1-9][0-9]*)$/.test(UU) && Number(UU) < 2 ** 32 - 1
        }

        function ba(UU) {
          if (!ip(UU, hU.n, ["sample"])) return null;
          const pU = UU.uniformRealDistribution;
          if (!ip(pU, hU.o, ["sample"])) return null;
          const {
            multiplier: aU,
            offset: EU
          } = pU, cU = (0, Xp.c)(aU), XU = (0, Xp.c)(EU);
          return null !== cU && null !== XU && Number.isFinite(cU) && Number.isFinite(XU) ? {
            multiplier: cU,
            offset: XU
          } : null
        }

        function Ca(UU, pU) {
          if ("object" !== typeof UU || null === UU) return null;
          const {
            name: aU,
            amountDistribution: EU,
            attributesDistribution: cU
          } = UU;
          if ("string" !== typeof aU) return null;
          const XU = null === EU ? null : ba(EU);
          if (null !== EU && null === XU) return null;
          let dU = null;
          if (null !== cU) {
            if (!ip(cU, Za, ["sample"])) return null;
            const UU = cU.mobType;
            if ("string" !== typeof UU) return null;
            dU = Ka(UU)
          }
          const HU = pU.getPossibleEnchantmentsForItem(aU);
          return Array.isArray(HU) && new Set(HU).size === HU.length && HU.every((UU => "string" === typeof UU && !Va(UU))) ? {
            name: Ka(aU),
            amount: XU,
            mob: dU,
            perks: HU.map(Ka)
          } : null
        }

        function ra(UU, pU) {
          if (!ip(UU, xa, ["sample", "getEnchantmentAttributesForItem"])) return null;
          const {
            itemCategoryDistributions: aU,
            shouldEnchantDistribution: EU,
            enchantmentTier: cU
          } = UU;
          if (!Array.isArray(aU) || !ip(EU, hU.e, ["sample"]) || "string" !== typeof cU) return null;
          const XU = (0, Xp.c)(EU.probability),
            dU = Object.hasOwn(BU, cU) ? (0, Xp.c)(BU[cU]) : null;
          if (null === XU || null === dU) return null;
          const HU = [];
          for (const sU of aU) {
            const UU = ba(sU.numItemsDistribution),
              aU = Ha(sU.itemDistribution);
            if (null === UU || null === aU) return null;
            const EU = [];
            for (const cU of aU.values) {
              const UU = Ca(cU, pU);
              if (null === UU) return null;
              EU.push(UU)
            }
            HU.push({
              numItems: UU,
              bs: aU.spec,
              items: EU
            })
          }
          return {
            categories: HU,
            enchantProbability: XU,
            tier: Ka(cU),
            enchantments: dU
          }
        }

        function Ta() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ap;
          const pU = [],
            aU = Uint8Array.from({
              length: 34
            }, ((UU, pU) => 7 * pU + 3)),
            EU = UU(Ep, 21, (UU => (pU.push(UU), aU.slice(0, UU))))();
          let cU = "";
          for (let XU = 33; XU >= 13; XU--) cU += Ep[63 & aU[XU]];
          return 1 === pU.length && 34 === pU[0] && EU === cU
        }

        function fa() {
          const UU = Pa();
          if (void 0 === UU || !ip(UU, xU, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== uU || !Ta()) return null;
          const pU = [];
          for (const EU of [sU.e.COMMON, sU.e.UNCOMMON, sU.e.RARE, sU.e.EPIC, sU.e.LEGENDARY]) {
            if (EU !== pU.length) return null;
            const aU = ra(oa[EU], UU);
            if (null === aU) return null;
            pU.push(aU)
          }
          const aU = Ha(Ia);
          return null !== aU && aU.values.every((UU => "string" === typeof UU)) ? {
            slots: sU.h,
            qualities: pU,
            adjectives: aU.spec,
            adjectiveNames: aU.values.map(Ka),
            alphabet: Ep
          } : null
        }

        function Wa(UU) {
          const pU = fa();
          return null === pU ? null : {
            seed: UU,
            ...pU
          }
        }
        const qa = new hU.g([{
            value: 0,
            weight: 1
          }, {
            value: 90,
            weight: 1
          }, {
            value: 180,
            weight: 1
          }, {
            value: 270,
            weight: 1
          }]),
          la = new hU.g([{
            value: !1,
            weight: 1
          }, {
            value: !0,
            weight: 1
          }]);
        let Ra, Fa = function(UU) {
          return UU[UU.GUARANTEED_AIR = -1] = "GUARANTEED_AIR", UU
        }({});

        function Pa() {
          return Ra
        }
        const Ia = new hU.g(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Otherworldly", "Runic", "Fabled", "Primordial", "Cosmic", "Enkindled"].map((UU => ({
          value: UU,
          weight: 1
        }))));
        class Za {
          constructor(UU) {
            this.mobType = UU
          }
          sample(UU) {
            const pU = `${Ia.sample(UU)} ${this.mobType}`;
            return {
              customDisplayName: pU,
              customAttributes: {
                mobSettings: {
                  name: pU
                }
              }
            }
          }
        }
        class xa {
          constructor(UU) {
            this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
            const pU = [];
            for (const EU of UU.itemCategories) {
              const UU = new hU.n(EU.minItems, EU.maxItems + 1),
                cU = [];
              for (const pU of EU.items) {
                var aU;
                const UU = pU.amount ? new hU.n(pU.amount.min, pU.amount.max + 1) : null,
                  EU = null !== (aU = pU.itemAttributesDistribution) && void 0 !== aU ? aU : null;
                cU.push({
                  weight: pU.frequency,
                  value: {
                    name: pU.name,
                    amountDistribution: UU,
                    attributesDistribution: EU
                  }
                })
              }
              const XU = new hU.g(cU);
              pU.push({
                numItemsDistribution: UU,
                itemDistribution: XU
              })
            }
            this.itemCategoryDistributions = pU, this.shouldEnchantDistribution = new hU.e(UU.enchantmentProbability), this.enchantmentTier = UU.enchantmentTier
          }
          sample(UU, pU) {
            const aU = Array(sU.h).fill(null);
            let EU = 0;
            for (const sU of this.itemCategoryDistributions) {
              const hU = sU.numItemsDistribution.sample(UU);
              for (let AU = 0; AU < hU; AU++, EU++) {
                var cU, XU, dU, HU, DU, vU;
                const hU = sU.itemDistribution.sample(UU),
                  AU = hU.name,
                  nU = null !== (cU = null === (XU = hU.amountDistribution) || void 0 === XU ? void 0 : XU.sample(UU)) && void 0 !== cU ? cU : null,
                  MU = null !== (dU = null === (HU = hU.attributesDistribution) || void 0 === HU ? void 0 : HU.sample(UU)) && void 0 !== dU ? dU : {},
                  KU = null !== (DU = this.getEnchantmentAttributesForItem(UU, pU, AU)) && void 0 !== DU ? DU : {};
                aU[EU] = {
                  name: AU,
                  amount: nU,
                  attributes: {
                    ...MU,
                    customAttributes: {
                      ...null !== (vU = MU.customAttributes) && void 0 !== vU ? vU : {},
                      ...KU
                    }
                  }
                }
              }
            }
            return (0, hU.r)(aU, UU), aU
          }
          getEnchantmentAttributesForItem(UU, pU, aU) {
            if (!this.shouldEnchantDistribution.sample(UU)) return null;
            const EU = Ra.getPossibleEnchantmentsForItem(aU);
            return 0 === EU.length ? null : Ra.chooseRandomEnchantmentAttributes(UU, this.enchantmentTier, EU, pU())
          }
        }

        function za(UU, pU) {
          let aU = 0;
          for (const XU of UU) aU += XU.frequency;
          const EU = pU / aU,
            cU = [];
          for (const XU of UU) cU.push({
            ...XU,
            frequency: XU.frequency * EU
          });
          return cU
        }
        var Ba = function(UU) {
          return UU.WOOD = "Wood", UU.STONE = "Stone", UU.IRON = "Iron", UU.GOLD = "Gold", UU.DIAMOND = "Diamond", UU
        }(Ba || {});
        const ua = {
            name: "Coal",
            frequency: 1,
            amount: {
              min: 5,
              max: 15
            }
          },
          Ya = {
            name: "Iron Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          Na = {
            name: "Gold Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          La = {
            name: "Diamond",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          },
          Ga = {
            name: "Spirit Saddle",
            frequency: .5,
            amount: null
          };

        function Sa(UU) {
          return za([{
            name: "Aura XP Potion",
            frequency: 4,
            amount: null
          }, {
            name: "Aura XP Potion II",
            frequency: 1,
            amount: null
          }], UU)
        }

        function ia(UU) {
          return za([...za([{
            name: "Wheat",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          }, {
            name: "Wheat Seeds",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          }, {
            name: "Bone Meal",
            frequency: 1,
            amount: {
              min: 4,
              max: 9
            }
          }], 4), ...za([{
            name: "Leather",
            frequency: 2,
            amount: {
              min: 2,
              max: 4
            }
          }, {
            name: "Rotten Flesh",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          }, {
            name: "Rotten Brain",
            frequency: 1,
            amount: {
              min: 1,
              max: 3
            }
          }], 2), ...za([{
            name: "Firecracker",
            frequency: 1,
            amount: {
              min: 10,
              max: 20
            }
          }, {
            name: "Firecracker Pebble",
            frequency: 1,
            amount: {
              min: 10,
              max: 20
            }
          }, {
            name: "Net",
            frequency: 2,
            amount: {
              min: 4,
              max: 9
            }
          }], 1), ...za([{
            name: "Saddle",
            frequency: 4,
            amount: null
          }, {
            name: "Mob Catcher",
            frequency: 4,
            amount: null
          }, {
            name: "Name Tag",
            frequency: 2,
            amount: null
          }, {
            name: "Bucket",
            frequency: 1,
            amount: null
          }, {
            name: "Chaos Potion",
            frequency: 1,
            amount: null
          }], 2)], UU)
        }

        function ja(UU) {
          const pU = {
              min: 2,
              max: 4
            },
            aU = [{
              name: "Carrot",
              frequency: 1,
              amount: pU
            }, {
              name: "Raw Potato",
              frequency: 1,
              amount: pU
            }, {
              name: "Beetroot",
              frequency: 1,
              amount: pU
            }];
          return za([...za([{
            name: "Apple",
            frequency: 1,
            amount: pU
          }, {
            name: "Bowl of Rice",
            frequency: 1,
            amount: null
          }, {
            name: "Bread",
            frequency: 1,
            amount: pU
          }, {
            name: "Cherry",
            frequency: 1,
            amount: pU
          }, {
            name: "Bowl of Cranberries",
            frequency: 1,
            amount: null
          }, {
            name: "Mushroom Soup",
            frequency: 1,
            amount: null
          }, {
            name: "Pear",
            frequency: 1,
            amount: pU
          }, {
            name: "Plum",
            frequency: 1,
            amount: pU
          }, {
            name: "Pumpkin Pie",
            frequency: 1,
            amount: pU
          }], 2), ...za(aU, 1)], UU)
        }

        function ea(UU) {
          return za([{
            name: "Stone",
            frequency: 1,
            amount: {
              min: 40,
              max: 80
            }
          }, {
            name: "Maple Log",
            frequency: 1,
            amount: {
              min: 10,
              max: 20
            }
          }, {
            name: "Bricks",
            frequency: .5,
            amount: {
              min: 15,
              max: 40
            }
          }, {
            name: "Chalk",
            frequency: .5,
            amount: {
              min: 15,
              max: 40
            }
          }], UU)
        }

        function Qa(UU) {
          const pU = [
              ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Red Concrete", "Black Concrete"],
              ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
              ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned Cyan Glass", "Patterned Light Blue Glass", "Patterned Blue Glass", "Patterned Purple Glass", "Patterned Magenta Glass", "Patterned Pink Glass"],
              ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Clay", "Green Baked Clay", "Red Baked Clay", "Black Baked Clay"],
              ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "Black Ceramic"],
              ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone", "Engraved Red Sandstone", "Marked Red Sandstone", "Red Sandstone Bricks", "Engraved Diorite", "Diorite Bricks", "Engraved Andesite", "Andesite Bricks", "Engraved Granite", "Granite Bricks", "Ice Bricks", "Dark Red Stone", "Dark Red Brick"],
              ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
            ],
            aU = [];
          for (const XU of pU) {
            const UU = [];
            for (const pU of XU) UU.push({
              name: pU,
              frequency: 1,
              amount: {
                min: 10,
                max: 25
              }
            });
            aU.push(...za(UU, 1))
          }
          const EU = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
            cU = [];
          for (const XU of EU) cU.push({
            name: XU,
            frequency: 1,
            amount: {
              min: 1,
              max: 1
            }
          });
          return [...za(aU, .999 * UU), ...za(cU, .001 * UU)]
        }

        function ta(UU, pU) {
          return za([{
            name: `${UU} Pickaxe`,
            frequency: 1,
            amount: null
          }, {
            name: `${UU} Axe`,
            frequency: .9,
            amount: null
          }, {
            name: `${UU} Spade`,
            frequency: .7,
            amount: null
          }, {
            name: `${UU} Hoe`,
            frequency: .2,
            amount: null
          }], pU)
        }

        function Ja(UU, pU) {
          if (pU < 0 || pU > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${pU}`);
          const aU = [{
              name: "Arrow",
              frequency: 1 - pU,
              amount: {
                min: 15,
                max: 25
              }
            }],
            EU = ["Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Instant Damage"],
            cU = [];
          for (const XU of EU) cU.push({
            name: XU,
            frequency: 1,
            amount: {
              min: 10,
              max: 15
            }
          });
          return aU.push(...za(cU, pU)), za(aU, UU)
        }

        function ya(UU, pU) {
          return za([{
            name: `${UU} Sword`,
            frequency: .75,
            amount: null
          }, {
            name: `${UU} Bow`,
            frequency: .6,
            amount: null
          }, {
            name: `${UU} Crossbow`,
            frequency: .15,
            amount: null
          }, ...Ja(1, {
            [Ba.WOOD]: .05,
            [Ba.STONE]: .1,
            [Ba.IRON]: .3,
            [Ba.GOLD]: .5,
            [Ba.DIAMOND]: .7
          } [UU])], pU)
        }

        function ka(UU, pU) {
          if (UU === Ba.STONE) throw new Error(`${UU} armour is not supported`);
          const aU = [{
              name: `${UU} Helmet`,
              frequency: 1,
              amount: null
            }, {
              name: `${UU} Chestplate`,
              frequency: 1,
              amount: null
            }, {
              name: `${UU} Gauntlets`,
              frequency: 1,
              amount: null
            }, {
              name: `${UU} Leggings`,
              frequency: 1,
              amount: null
            }, {
              name: `${UU} Boots`,
              frequency: 1,
              amount: null
            }],
            EU = [...ya(UU, 1), ...za(aU, 1.5)];
          return za(EU, pU)
        }
        const oa = {
          [sU.e.COMMON]: new xa({
            enchantmentTier: "Tier 1",
            enchantmentProbability: 1,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: Sa(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: ia(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: ja(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: ea(1)
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...ta(Ba.WOOD, 1), ...ta(Ba.STONE, 1), ...ka(Ba.WOOD, 1), ...ya(Ba.STONE, 1)]
            }, {
              minItems: 1,
              maxItems: 2,
              items: [ua]
            }]
          }),
          [sU.e.UNCOMMON]: new xa({
            enchantmentTier: "Tier 2",
            enchantmentProbability: .9,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: Sa(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: ia(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: ja(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...ea(2), ...Qa(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...ta(Ba.STONE, 1), ...ta(Ba.IRON, 1), ...ya(Ba.STONE, 1), ...ka(Ba.IRON, 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [ua, Ya]
            }]
          }),
          [sU.e.RARE]: new xa({
            enchantmentTier: "Tier 3",
            enchantmentProbability: .75,
            itemCategories: [{
              minItems: 2,
              maxItems: 3,
              items: Sa(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: ia(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: ja(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...Qa(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...ta(Ba.IRON, 1), ...ta(Ba.GOLD, 1), ...ka(Ba.IRON, 1), ...ka(Ba.GOLD, 1)]
            }, {
              minItems: 2,
              maxItems: 4,
              items: [ua, Ya, Na, Ga]
            }]
          }),
          [sU.e.EPIC]: new xa({
            enchantmentTier: "Tier 4",
            enchantmentProbability: .6,
            itemCategories: [{
              minItems: 3,
              maxItems: 4,
              items: Sa(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: ia(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: ja(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...Qa(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...ta(Ba.GOLD, 1), ...ta(Ba.DIAMOND, 1), ...ka(Ba.GOLD, 1), ...ka(Ba.DIAMOND, 1), ...za([{
                name: "Fur Chestplate",
                frequency: 1,
                amount: null
              }, {
                name: "Spiked Boots",
                frequency: 1,
                amount: null
              }], 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [Na, La, Ga]
            }]
          }),
          [sU.e.LEGENDARY]: new xa({
            enchantmentTier: "Tier 5",
            enchantmentProbability: .5,
            itemCategories: [{
              minItems: 4,
              maxItems: 5,
              items: Sa(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...Qa(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...ta(Ba.DIAMOND, 1), ...ka(Ba.DIAMOND, 2), ...za([{
                name: "Knight Sword",
                frequency: 2,
                amount: null
              }, {
                name: "Golem Pickaxe",
                frequency: 2,
                amount: null
              }, {
                name: "Moonstone Pickaxe",
                frequency: 2,
                amount: null
              }, {
                name: "Moonstone Axe",
                frequency: 1,
                amount: null
              }, {
                name: "Fur Chestplate",
                frequency: 1,
                amount: null
              }, {
                name: "Spiked Boots",
                frequency: 1,
                amount: null
              }], 1)]
            }, {
              minItems: 4,
              maxItems: 5,
              items: [Na, La, {
                name: "Moonstone",
                frequency: 1,
                amount: {
                  min: 2,
                  max: 4
                }
              }, Ga]
            }, {
              minItems: 1,
              maxItems: 1,
              items: (ga = 1, za([{
                name: "Caught Mob Spirit_Golem Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new Za("Spirit Golem")
              }, {
                name: "Caught Mob Spirit_Wolf Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new Za("Spirit Wolf")
              }, {
                name: "Caught Mob Spirit_Bear Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new Za("Spirit Bear")
              }, {
                name: "Caught Mob Spirit_Stag Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new Za("Spirit Stag")
              }, {
                name: "Caught Mob Spirit_Gorilla Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new Za("Spirit Gorilla")
              }], ga))
            }, {
              minItems: 2,
              maxItems: 3,
              items: function(UU) {
                return za([{
                  name: "Moonstone Explosive",
                  frequency: 2,
                  amount: {
                    min: 2,
                    max: 4
                  }
                }, {
                  name: "Fireball",
                  frequency: 1,
                  amount: {
                    min: 4,
                    max: 9
                  }
                }, {
                  name: "Iceball",
                  frequency: 1,
                  amount: {
                    min: 4,
                    max: 9
                  }
                }, {
                  name: "Bouncy Bomb",
                  frequency: 1,
                  amount: {
                    min: 4,
                    max: 9
                  }
                }], UU)
              }(1)
            }]
          })
        };
        var ga;
        class ma {
          constructor(UU, pU, aU, EU, cU, XU, dU) {
            this.lootChestBlockId = UU, this.seed = pU, this.x = aU, this.y = EU, this.z = cU, this.chestQuality = XU, this.nativeLoot = dU, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = oa[XU]
          }
          getBlockId() {
            return this.lootChestBlockId
          }
          generate() {
            var UU, pU;
            return {
              data: {
                persisted: {
                  chestStr: null !== (UU = null === (pU = this.nativeLoot) || void 0 === pU ? void 0 : pU.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== UU ? UU : this.jsChestStr(),
                  lootQuality: this.chestQuality
                }
              },
              persisted: !0
            }
          }
          jsChestStr() {
            const UU = `${this.seed}|${this.x}|${this.y}|${this.z}`,
              pU = new hU.j(`${UU}|lootChestIds`),
              aU = ap(Ep, 21, (UU => Uint8Array.from({
                length: UU
              }, (() => Math.floor(256 * pU.next()))))),
              EU = this.lootChestInventoryDistribution.sample(new hU.j(`${UU}|lootChest`), aU);
            return (0, sU.z)(EU)
          }
        }
        class wa {
          constructor(UU) {
            this.seed = void 0, this.vA = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot = void 0, this.prefabCentrePointGeneratorPerDensityPerType = void 0;
            const {
              seed: pU,
              vA: aU,
              blockMetadata: EU,
              itemMetadata: dU,
              prefabSize: HU,
              typeSettings: sU
            } = UU;
            wa.BLOCK_ID_MAPPINGS || (wa.BLOCK_ID_MAPPINGS = new OU(EU)), Ra || (Ra = new xU(dU)), this.seed = pU, this.vA = aU, this.nativeLoot = AU.y ? (0, AU.T)((() => Wa(pU))) : null, this.invisibleSolidBlockId = EU["Invisible Solid"].id, this.emptySpawnerBlockId = EU["Empty Spawner Block"].id, this.chestToLootChestBlockId = new IU.c({
              [EU.Chest.id]: EU["Loot Chest"].id,
              [EU["Chest|meta|rot2"].id]: EU["Loot Chest|meta|rot2"].id,
              [EU["Chest|meta|rot3"].id]: EU["Loot Chest|meta|rot3"].id,
              [EU["Chest|meta|rot4"].id]: EU["Loot Chest|meta|rot4"].id
            }, "number");
            const hU = {};
            for (const cU of XU.r) hU[cU] = EU[`${cU} Spawner Block`].id;
            this.mobTypeToSpawnerBlockId = hU, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[wa.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(HU / 2);
            const DU = {};
            for (const XU in sU) {
              const UU = Number(XU);
              DU[UU] = {};
              const {
                densitySettings: EU
              } = sU[UU];
              for (const XU in EU) {
                const dU = Number(XU),
                  HU = EU[dU];
                let sU = null;
                if (null !== HU) {
                  const EU = Math.ceil(400 / HU.minDistanceBetweenPrefabs);
                  sU = new cU.c(`prefab|${UU}|${dU}`, HU.minDistanceBetweenPrefabs, !1, !0, pU, EU, aU, null, !0)
                }
                DU[UU][dU] = sU
              }
            }
            this.prefabCentrePointGeneratorPerDensityPerType = DU
          }
          static isWithinPrefabClearing(UU, pU, aU) {
            for (const EU of aU) {
              if ((UU - EU.centreX) ** 2 + (pU - EU.centreZ) ** 2 < EU.prefab.clearingRadiusSquared) return !0
            }
            return !1
          }
          prefabRandomAt(UU, pU) {
            return new hU.j(`${UU}|${pU}|${this.seed}|prefabGenerator`)
          }
          getLootPrefabCentres(UU, pU, aU, EU, cU) {
            const XU = [];
            for (const dU in this.prefabCentrePointGeneratorPerDensityPerType) {
              const HU = Number(dU),
                sU = this.prefabCentrePointGeneratorPerDensityPerType[HU];
              for (const dU in sU) {
                const hU = Number(dU),
                  DU = sU[hU];
                if (null === DU) continue;
                const vU = DU.gridSize;
                for (let dU = Math.floor(UU / vU); dU <= Math.floor((aU - 1) / vU); dU++)
                  for (let sU = Math.floor(pU / vU); sU <= Math.floor((EU - 1) / vU); sU++)
                    for (const [vU, AU] of DU.getCell(dU, sU).points) {
                      if (vU < UU || vU >= aU || AU < pU || AU >= EU) continue;
                      const dU = cU.generate(vU, AU)[0].biome.getRandomPrefab(this.prefabRandomAt(vU, AU), HU, hU);
                      null !== dU && dU.chestLocations.length > 0 && XU.push({
                        x: vU,
                        z: AU,
                        prefab: dU
                      })
                    }
              }
            }
            return XU
          }
          getPrefabsForChunk(UU, pU, aU, EU, cU, dU, HU) {
            const sU = [],
              hU = this.vA >> 1,
              DU = UU - this.prefabRadius,
              vU = UU + this.vA + this.prefabRadius,
              AU = pU - this.prefabRadius,
              nU = pU + this.vA + this.prefabRadius;
            for (const MU in this.prefabCentrePointGeneratorPerDensityPerType) {
              const KU = Number(MU),
                VU = this.prefabCentrePointGeneratorPerDensityPerType[KU];
              for (const MU in VU) {
                const bU = Number(MU),
                  CU = VU[bU];
                if (null === CU) continue;
                if (KU === XU.p.SURFACE && bU === XU.l.VERY_HIGH && !HU.regionMayHaveVeryHighSurfacePrefabs(DU, AU, vU, nU)) continue;
                const rU = CU.getPointsAroundPoint(UU + hU, pU + hU);
                for (const UU of rU) {
                  const pU = UU[0],
                    HU = UU[1];
                  if (pU < DU || pU >= vU || HU < AU || HU >= nU) continue;
                  const hU = EU.biome(pU, HU),
                    MU = this.prefabRandomAt(pU, HU),
                    VU = hU.getRandomPrefab(MU, KU, bU);
                  if (null === VU) continue;
                  if (KU === XU.p.SURFACE && !hU.canPlaceSurfacePrefab(pU, HU)) continue;
                  const CU = VU.transformationsEnabled ? qa.sample(MU) : 0,
                    rU = !!VU.transformationsEnabled && la.sample(MU),
                    TU = EE(VU, pU, HU, CU, rU),
                    {
                      anchorY: fU,
                      isOnSolidGround: WU
                    } = this.getPrefabGroundingInfo(TU, MU, aU, cU, dU);
                  if (!WU) continue;
                  if (KU === XU.p.SURFACE && null !== hU.maxSurfacePrefabRelief) {
                    const UU = TU.shouldSwapXZ ? VU.dimensionZ : VU.dimensionX,
                      EU = TU.shouldSwapXZ ? VU.dimensionX : VU.dimensionZ;
                    if (wa.footprintRelief(pU, HU, UU, EU, aU) > hU.maxSurfacePrefabRelief) continue
                  }
                  const qU = Math.ceil(Math.sqrt(VU.dimensionX * VU.dimensionX + VU.dimensionZ * VU.dimensionZ) / 2);
                  if (!hU.allowsPrefab(pU, HU, qU, fU, fU + VU.dimensionY - 1)) continue;
                  const lU = [];
                  for (const UU of VU.chestLocations) lU.push(UU.qualityDistribution.sample(MU));
                  const RU = [];
                  for (const UU of VU.spawnerBlockLocations) RU.push(UU.mobTypeDistribution.sample(MU));
                  sU.push(this.prefabAtPoint(TU, CU, rU, fU, lU, RU))
                }
              }
            }
            return sU
          }
          prefabAtPoint(UU, pU, aU, EU, cU, XU) {
            const dU = UU.prefab,
              HU = new ZU.d;
            for (let DU = 0; DU < dU.chestLocations.length; DU++) {
              const pU = dU.chestLocations[DU],
                aU = XE(UU, pU.localX, pU.localZ),
                XU = dE(UU, pU.localX, pU.localZ),
                sU = EU + pU.localY;
              HU.set(aU, sU, XU, cU[DU])
            }
            const sU = new ZU.d;
            for (let DU = 0; DU < dU.spawnerBlockLocations.length; DU++) {
              const pU = dU.spawnerBlockLocations[DU],
                aU = XE(UU, pU.localX, pU.localZ),
                cU = dE(UU, pU.localX, pU.localZ),
                HU = EU + pU.localY,
                hU = this.mobTypeToSpawnerBlockId[XU[DU]];
              sU.set(aU, HU, cU, hU)
            }
            let hU = null;
            return (0 !== pU || aU) && (hU = wa.BLOCK_ID_MAPPINGS.getBlockIdMapping(pU, aU)), {
              ...UU,
              anchorY: EU,
              chestLocationToQuality: HU,
              spawnerBlockLocationToBlockId: sU,
              blockIdMapping: hU,
              worldBox: cE(UU, EU)
            }
          }
          static footprintRelief(UU, pU, aU, EU, cU) {
            let dU = 1 / 0,
              HU = -1 / 0;
            const sU = aU >> 1,
              hU = EU >> 1;
            for (let DU = -sU; DU <= sU; DU += Math.max(1, sU))
              for (let aU = -hU; aU <= hU; aU += Math.max(1, hU)) {
                const EU = cU.getOrGenerate(UU + DU, pU + aU, XU.e.GroundHeight);
                dU = Math.min(dU, EU), HU = Math.max(HU, EU)
              }
            return HU - dU
          }
          getPrefabGroundingInfo(UU, pU, aU, EU, cU) {
            const XU = UU.prefab,
              dU = UU.centreX,
              HU = UU.centreZ,
              sU = [];
            if ("centre" === XU.groundingPoints) sU.push([dU, HU]);
            else
              for (const vU of XU.groundingPoints) {
                const pU = XE(UU, vU.localX, vU.localZ),
                  aU = dE(UU, vU.localX, vU.localZ);
                sU.push([pU, aU])
              }
            let hU;
            const DU = XU.undergroundYInterval;
            if (null !== DU) {
              const {
                xc: UU,
                zc: aU
              } = DU;
              hU = this.getCaveGroundingInfoFromGroundingPoints(sU, XU.groundingRadius, pU, UU, aU, EU)
            } else hU = this.getSurfaceGroundingInfoFromGroundingPoints(sU, XU.groundingRadius, aU, EU, cU);
            return hU.anchorY += XU.yOffset, hU
          }
          getSurfaceGroundingInfoFromGroundingPoints(UU, pU, aU, EU, cU) {
            let HU = 1e4;
            for (const sU of UU) {
              const UU = sU[0],
                hU = sU[1];
              for (let sU = UU - pU; sU < UU + pU; sU++)
                for (let UU = hU - pU; UU < hU + pU; UU++) {
                  if (aU.getOrGenerate(sU, UU, XU.e.WaterHeight) !== dU.t) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  const pU = aU.getOrGenerate(sU, UU, XU.e.GroundHeight);
                  if (WU.isInCave(sU, pU, UU, EU)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  if (cp.c.isNearFixedPointPrefab(sU, UU, cU)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  HU = Math.min(HU, pU)
                }
            }
            return {
              anchorY: HU,
              isOnSolidGround: !0
            }
          }
          getCaveGroundingInfoFromGroundingPoints(UU, pU, aU, EU, cU, XU) {
            const dU = [];
            for (const sU of UU) {
              const UU = sU[0],
                aU = sU[1];
              for (let EU = UU - pU; EU < UU + pU; EU++)
                for (let UU = aU - pU; UU < aU + pU; UU++) Cp(EU, UU, XU, !1, dU)
            }

            function HU(UU, pU) {
              return Math.floor(aU.next() * (pU - UU + 1)) + UU
            }
            if (0 === dU.length) return {
              anchorY: HU(EU, cU),
              isOnSolidGround: !0
            };
            if (fp(dU, EU, cU), 0 === dU.length) return {
              anchorY: -1e4,
              isOnSolidGround: !1
            };
            return {
              anchorY: dU[HU(0, dU.length - 1)].floorY,
              isOnSolidGround: !0
            }
          }
          specialBlockIds() {
            return [this.invisibleSolidBlockId, this.emptySpawnerBlockId, this.defaultSpawnerBlockId, ...this.chestToLootChestBlockId.entries().flat()]
          }
          isLootChest(UU) {
            return void 0 !== this.chestToLootChestBlockId.reverseGet(UU)
          }
          lootChestData(UU, pU, aU, EU) {
            return new ma(0, this.seed, UU, pU, aU, EU, this.nativeLoot).generate()
          }
          getBlockFromPrefabAtPoint(UU, pU, aU, EU, cU, XU) {
            var dU, HU;
            let sU = this.getPrefabBlock(UU, pU, aU, EU, cU);
            if (0 === sU) return sU;
            var hU;
            if (sU === this.emptySpawnerBlockId && (sU = null !== (hU = EU.spawnerBlockLocationToBlockId.get(UU, pU, aU)) && void 0 !== hU ? hU : this.defaultSpawnerBlockId), sU < 0) return sU;
            if (sU = null !== (dU = null === (HU = EU.blockIdMapping) || void 0 === HU ? void 0 : HU[sU]) && void 0 !== dU ? dU : sU, this.isLootChest(sU)) {
              var DU;
              const cU = null !== (DU = EU.chestLocationToQuality.get(UU, pU, aU)) && void 0 !== DU ? DU : wa.DEFAULT_CHEST_QUALITY,
                dU = new ma(sU, this.seed, UU, pU, aU, cU, this.nativeLoot);
              XU.set(UU, pU, aU, dU)
            }
            return sU
          }
          getPrefabBlock(UU, pU, aU, EU, cU) {
            const XU = EU.prefab,
              dU = pU - EU.anchorY;
            if (dU < 0 || dU >= XU.dimensionY) return 0;
            const HU = Oa(EU, UU, aU),
              sU = UE(EU, UU, aU);
            return HU < 0 || HU >= XU.dimensionX || sU < 0 || sU >= XU.dimensionZ ? 0 : cU.get(HU, dU, sU)
          }
          getDecodedPrefabSchematic(UU) {
            const pU = wa.DECODED_PREFAB_SCHEMATIC_CACHE.get(UU.schematic);
            if (void 0 !== pU) return pU;
            const {
              dimensionX: aU,
              dimensionY: EU,
              dimensionZ: cU
            } = UU, XU = pp()(new Int32Array(aU * EU * cU), [aU, EU, cU]), dU = new ZU.d;
            for (const HU of UU.chestLocations) dU.set(HU.localX, HU.localY, HU.localZ, !0);
            const hU = new ZU.d;
            for (const HU of UU.spawnerBlockLocations) hU.set(HU.localX, HU.localY, HU.localZ, !0);
            for (let DU = 0; DU < aU; DU += sU.w)
              for (let pU = 0; pU < EU; pU += sU.w)
                for (let vU = 0; vU < cU; vU += sU.w) {
                  const AU = pp()(new Uint16Array(sU.w * sU.w * sU.w), [sU.w, sU.w, sU.w]),
                    nU = UU.schematic.getRLEChunk((0, sU.O)(DU), (0, sU.O)(pU), (0, sU.O)(vU));
                  HU.decode(nU, AU.data);
                  const MU = Math.min(sU.w, aU - DU),
                    KU = Math.min(sU.w, EU - pU),
                    VU = Math.min(sU.w, cU - vU);
                  for (let aU = 0; aU < MU; aU++)
                    for (let EU = 0; EU < KU; EU++)
                      for (let cU = 0; cU < VU; cU++) {
                        let HU = AU.get(aU, EU, cU);
                        const sU = DU + aU,
                          nU = pU + EU,
                          MU = vU + cU;
                        if (this.invisibleSolidBlockId === HU) HU = Fa.GUARANTEED_AIR;
                        else if (this.emptySpawnerBlockId === HU) hU.get(sU, nU, MU) || console.error(`Empty spawner block found in prefab ${UU.schematic.name} at (${sU}, ${nU}, ${MU}) with no mob type specified. Defaulting to "${wa.DEFAULT_MOB_TYPE}" mob type.`);
                        else {
                          const pU = this.chestToLootChestBlockId.get(HU);
                          void 0 !== pU && (dU.get(sU, nU, MU) || console.error(`Chest found in prefab ${UU.schematic.name} at (${sU}, ${nU}, ${MU}) with no quality specified. Defaulting to "${wa.DEFAULT_CHEST_QUALITY}" quality.`), HU = pU)
                        }
                        XU.set(sU, nU, MU, HU)
                      }
                }
            return wa.DECODED_PREFAB_SCHEMATIC_CACHE.set(UU.schematic, XU), XU
          }
        }

        function Oa(UU, pU, aU) {
          return UU.shouldSwapXZ ? aE(UU, aU) : pE(UU, pU)
        }

        function UE(UU, pU, aU) {
          return UU.shouldSwapXZ ? pE(UU, pU) : aE(UU, aU)
        }

        function pE(UU, pU) {
          let aU = pU - UU.anchorX;
          return null !== UU.xRotationOffset && (aU = UU.xRotationOffset - aU), aU
        }

        function aE(UU, pU) {
          let aU = pU - UU.anchorZ;
          return null !== UU.zRotationOffset && (aU = UU.zRotationOffset - aU), aU
        }

        function EE(UU, pU, aU, EU, cU) {
          let XU = null,
            dU = null,
            HU = cU;
          switch (EU) {
            case 0:
              break;
            case 90:
              XU = UU.dimensionX - 1, HU = !HU;
              break;
            case 180:
              XU = UU.dimensionX - 1, dU = UU.dimensionZ - 1;
              break;
            case 270:
              dU = UU.dimensionZ - 1, HU = !HU;
              break;
            default:
              console.error(`Invalid prefab rotation: ${EU}`)
          }
          return {
            centreX: pU,
            centreZ: aU,
            anchorX: pU - (UU.dimensionX >> 1),
            anchorZ: aU - (UU.dimensionZ >> 1),
            prefab: UU,
            xRotationOffset: XU,
            zRotationOffset: dU,
            shouldSwapXZ: HU
          }
        }

        function cE(UU, pU) {
          const {
            prefab: aU
          } = UU, EU = aU.dimensionX - 1, cU = aU.dimensionZ - 1, XU = XE(UU, 0, 0), dU = XE(UU, EU, cU), HU = dE(UU, 0, 0), sU = dE(UU, EU, cU);
          return {
            minX: Math.min(XU, dU),
            maxX: Math.max(XU, dU),
            xc: pU,
            zc: pU + aU.dimensionY - 1,
            minZ: Math.min(HU, sU),
            maxZ: Math.max(HU, sU)
          }
        }

        function XE(UU, pU, aU) {
          return HE(UU, UU.shouldSwapXZ ? aU : pU)
        }

        function dE(UU, pU, aU) {
          return sE(UU, UU.shouldSwapXZ ? pU : aU)
        }

        function HE(UU, pU) {
          return null !== UU.xRotationOffset && (pU = UU.xRotationOffset - pU), pU + UU.anchorX
        }

        function sE(UU, pU) {
          return null !== UU.zRotationOffset && (pU = UU.zRotationOffset - pU), pU + UU.anchorZ
        }
        wa.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, wa.BLOCK_ID_MAPPINGS = void 0, wa.DEFAULT_MOB_TYPE = "Draugr Zombie", wa.DEFAULT_CHEST_QUALITY = sU.e.COMMON;
        var hE = function(UU) {
            return UU[UU.STANDARD = 0] = "STANDARD", UU[UU.FRILLED = 1] = "FRILLED", UU[UU.TALL = 2] = "TALL", UU[UU.FLAT = 3] = "FLAT", UU[UU.DROOPY = 4] = "DROOPY", UU
          }(hE || {}),
          DE = function(UU) {
            return UU[UU.TOP = 0] = "TOP", UU[UU.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", UU[UU.MIDDLE = 2] = "MIDDLE", UU[UU.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", UU[UU.BOTTOM = 4] = "BOTTOM", UU
          }(DE || {}),
          vE = function(UU) {
            return UU[UU.CIRCLE = 0] = "CIRCLE", UU[UU.DIAMOND = 1] = "DIAMOND", UU
          }(vE || {}),
          AE = function(UU) {
            return UU[UU.ALWAYS = 0] = "ALWAYS", UU[UU.SOMETIMES = 1] = "SOMETIMES", UU[UU.NEVER = 2] = "NEVER", UU
          }(AE || {});
        class nE {
          static initCanopyGenerationSchemaByShape(UU, pU, aU, EU) {
            return this.initCanopyGenerationSchemaByFunction(aU, ((aU, cU) => {
              const XU = EU === vE.CIRCLE ? Math.sqrt(aU * aU + cU * cU) : Math.max(Math.abs(aU - cU), Math.abs(aU + cU));
              return XU < UU ? AE.ALWAYS : XU < pU ? AE.SOMETIMES : AE.NEVER
            }))
          }
          static initCanopyGenerationSchemaByFunction(UU, pU) {
            const aU = new EU.g(2 * UU + 1, [-UU, -UU]);
            for (let EU = -UU; EU <= UU; EU++)
              for (let cU = -UU; cU <= UU; cU++) {
                const UU = pU(EU, cU);
                aU.set(EU, cU, UU)
              }
            return aU
          }
          constructor(UU, pU, aU, EU, XU) {
            this.vA = aU, this.seed = EU, this.blockMetadata = XU, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
            const dU = 1 / 30;
            if (this.treeInfos = {
                [sU.r.Maple]: {
                  trunkBlockId: XU["Maple Log"].id,
                  trunkBaseId: XU["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: XU["Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: XU["Fruity Maple Leaves"].id,
                  canopyType: hE.STANDARD,
                  vineProbability: dU
                },
                [sU.r.Pine]: {
                  trunkBlockId: XU["Pine Log"].id,
                  trunkBaseId: XU["Pine Log|TreeBase|Pine"].id,
                  canopyLeavesId: XU["Pine Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: XU["Pine Cone Leaves"].id,
                  canopyType: hE.FRILLED,
                  vineProbability: 0,
                  minHeight: 5,
                  maxHeight: 7
                },
                [sU.r.Plum]: {
                  trunkBlockId: XU["Plum Log"].id,
                  trunkBaseId: XU["Plum Log|TreeBase|Plum"].id,
                  canopyLeavesId: XU["Plum Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: XU["Fruity Plum Leaves"].id,
                  canopyType: hE.STANDARD,
                  vineProbability: dU
                },
                [sU.r.Cedar]: {
                  trunkBlockId: XU["Cedar Log"].id,
                  trunkBaseId: XU["Cedar Log|TreeBase|Cedar"].id,
                  canopyLeavesId: XU["Cedar Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: hE.STANDARD,
                  vineProbability: dU
                },
                [sU.r.Aspen]: {
                  trunkBlockId: XU["Aspen Log"].id,
                  trunkBaseId: XU["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: XU["Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: hE.FRILLED,
                  vineProbability: dU,
                  minHeight: 5,
                  maxHeight: 6
                },
                [sU.r.Jungle]: {
                  trunkBlockId: XU["Jungle Log"].id,
                  trunkBaseId: XU["Jungle Log|TreeBase|Jungle"].id,
                  canopyLeavesId: XU["Jungle Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: hE.FLAT,
                  vineProbability: .5,
                  minHeight: 2,
                  maxHeight: 7
                },
                [sU.r.Palm]: {
                  trunkBlockId: XU["Palm Log"].id,
                  trunkBaseId: XU["Palm Log|TreeBase|Palm"].id,
                  canopyLeavesId: XU["Palm Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: XU["Fruity Palm Leaves"].id,
                  canopyType: hE.DROOPY,
                  vineProbability: 1 / 3,
                  minHeight: 4,
                  maxHeight: 6
                },
                [sU.r.AutumnMaple]: {
                  trunkBlockId: XU["Maple Log"].id,
                  trunkBaseId: XU["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: XU["Autumn Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: hE.STANDARD,
                  vineProbability: dU
                },
                [sU.r.Pear]: {
                  trunkBlockId: XU["Pear Log"].id,
                  trunkBaseId: XU["Pear Log|TreeBase|Pear"].id,
                  canopyLeavesId: XU["Pear Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: XU["Fruity Pear Leaves"].id,
                  canopyType: hE.TALL,
                  vineProbability: dU,
                  minHeight: 3,
                  maxHeight: 5
                },
                [sU.r.Cherry]: {
                  trunkBlockId: XU["Cherry Log"].id,
                  trunkBaseId: XU["Cherry Log|TreeBase|Cherry"].id,
                  canopyLeavesId: XU["Cherry Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: XU["Fruity Cherry Leaves"].id,
                  canopyType: hE.DROOPY,
                  vineProbability: 0,
                  minHeight: 4,
                  maxHeight: 6
                },
                [sU.r.Spectral]: {
                  trunkBlockId: XU["Spectral Log"].id,
                  trunkBaseId: XU["Spectral Log|TreeBase|Spectral"].id,
                  canopyLeavesId: XU["Spectral Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: hE.STANDARD,
                  vineProbability: 0
                },
                [sU.r.Mango]: {
                  trunkBlockId: XU["Mango Log"].id,
                  trunkBaseId: XU["Mango Log|TreeBase|Mango"].id,
                  canopyLeavesId: XU["Mango Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: XU["Fruity Mango Leaves"].id,
                  canopyType: hE.TALL,
                  vineProbability: .2,
                  minHeight: 3,
                  maxHeight: 6
                },
                [sU.r.AutumnAspen]: {
                  trunkBlockId: XU["Aspen Log"].id,
                  trunkBaseId: XU["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: XU["Autumn Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: hE.FRILLED,
                  vineProbability: dU,
                  minHeight: 5,
                  maxHeight: 6
                },
                [sU.r.Dead]: {
                  trunkBlockId: XU["Barkless Maple Log"].id,
                  trunkBaseId: XU["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: hE.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 7
                },
                [sU.r.FallenLog]: {
                  trunkBlockId: XU["Barkless Maple Log"].id,
                  trunkBaseId: XU["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: hE.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 6
                }
              }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((UU => XU[UU].id)), this.maxTreeRadius = UU.maxTreeRadius, this.vA <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk size");
            if (this.vA <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
            this.canopyInfos = {
              [hE.STANDARD]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [DE.TOP]: nE.initCanopyGenerationSchemaByShape(.2, 1.1, 2, vE.CIRCLE),
                  [DE.UPPER_MIDDLE]: null,
                  [DE.MIDDLE]: nE.initCanopyGenerationSchemaByShape(1.2, 1.7, 2, vE.CIRCLE),
                  [DE.LOWER_MIDDLE]: null,
                  [DE.BOTTOM]: nE.initCanopyGenerationSchemaByShape(2.8, 3, 2, vE.CIRCLE)
                }
              },
              [hE.FRILLED]: {
                canopyBottomOffset: -3,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [DE.TOP]: nE.initCanopyGenerationSchemaByShape(.1, .1, 2, vE.CIRCLE),
                  [DE.UPPER_MIDDLE]: nE.initCanopyGenerationSchemaByShape(2, 2, 2, vE.DIAMOND),
                  [DE.MIDDLE]: null,
                  [DE.LOWER_MIDDLE]: nE.initCanopyGenerationSchemaByShape(3, 3, 2, vE.DIAMOND),
                  [DE.BOTTOM]: nE.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, vE.CIRCLE)
                }
              },
              [hE.TALL]: {
                canopyBottomOffset: -1,
                canopyTopOffset: 2,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [DE.TOP]: nE.initCanopyGenerationSchemaByShape(.8, 2, 2, vE.DIAMOND),
                  [DE.UPPER_MIDDLE]: nE.initCanopyGenerationSchemaByShape(1.7, 1.7, 2, vE.CIRCLE),
                  [DE.MIDDLE]: null,
                  [DE.LOWER_MIDDLE]: nE.initCanopyGenerationSchemaByShape(1.7, 2.2, 2, vE.CIRCLE),
                  [DE.BOTTOM]: nE.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, vE.CIRCLE)
                }
              },
              [hE.FLAT]: {
                canopyBottomOffset: 0,
                canopyTopOffset: 1,
                radius: 3,
                canopyLevelToGenerationSchema: {
                  [DE.TOP]: nE.initCanopyGenerationSchemaByShape(2.2, 2.5, 3, vE.CIRCLE),
                  [DE.UPPER_MIDDLE]: nE.initCanopyGenerationSchemaByFunction(3, ((UU, pU) => {
                    if (Math.sqrt(UU * UU + pU * pU) > 3.2) return AE.NEVER;
                    const aU = Math.abs(UU),
                      EU = Math.abs(pU);
                    return 1 === aU && 3 === EU || 3 === aU && 1 === EU ? AE.SOMETIMES : AE.ALWAYS
                  })),
                  [DE.MIDDLE]: null,
                  [DE.LOWER_MIDDLE]: null,
                  [DE.BOTTOM]: null
                }
              },
              [hE.DROOPY]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [DE.TOP]: nE.initCanopyGenerationSchemaByShape(2, 2, 2, vE.CIRCLE),
                  [DE.UPPER_MIDDLE]: nE.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, vE.CIRCLE),
                  [DE.MIDDLE]: null,
                  [DE.LOWER_MIDDLE]: nE.initCanopyGenerationSchemaByFunction(2, ((UU, pU) => 2 === Math.abs(UU) && 2 === Math.abs(pU) ? AE.SOMETIMES : AE.ALWAYS)),
                  [DE.BOTTOM]: nE.initCanopyGenerationSchemaByFunction(2, ((UU, pU) => {
                    const aU = Math.abs(UU),
                      EU = Math.abs(pU);
                    return 2 === aU && 2 === EU || 0 === aU && 1 === EU || 1 === aU && 0 === EU ? AE.ALWAYS : AE.NEVER
                  }))
                }
              }
            };
            for (const cU in this.canopyInfos) {
              const UU = this.canopyInfos[cU];
              if (UU.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${UU.radius} for canopy type "${cU}" is larger than tree radius ${this.maxTreeRadius}`)
            }
            let HU = 1e5,
              hU = 0;
            for (const cU of UU.biomeSelector.UX) cU.biome.treeMinDist && (HU = Math.min(HU, cU.biome.treeMinDist), hU = Math.max(hU, cU.biome.treeMinDist));
            this.treePointGen = new cU.c("tree", 6, !0, !1, EU, 300, aU, {
              func: UU => pU.getBiome(UU[0], UU[1]).biome.treeMinDist || hU,
              min: HU,
              max: hU
            }, !1, 2)
          }
          getTreesForChunk(UU, pU, aU, EU, cU, HU, DU) {
            const vU = [];
            for (let AU = UU - this.maxTreeRadius; AU < UU + this.vA + this.maxTreeRadius; AU++)
              for (let UU = pU - this.maxTreeRadius; UU < pU + this.vA + this.maxTreeRadius; UU++) {
                if (!this.treePointGen.isPoint(AU, UU)) continue;
                const pU = EU.biome(AU, UU);
                if (null !== pU.treeMinDist) {
                  if (pU.getTotalTreeChance() <= 0 && console.error("Biome", pU, "has 0 total tree chance"), aU.getOrGenerate(AU, UU, XU.e.WaterHeight) !== dU.t) continue;
                  const EU = aU.getOrGenerate(AU, UU, XU.e.GroundHeight);
                  if (WU.isInCave(AU, EU, UU, cU)) continue;
                  if (wa.isWithinPrefabClearing(AU, UU, HU)) continue;
                  if (cp.c.isNearFixedPointPrefab(AU, UU, DU)) continue;
                  const nU = new hU.j(`${AU}${UU}${this.seed}treeHeight`),
                    MU = nE.getTreeTypeFromBiome(pU, nU);
                  let {
                    height: KU,
                    vineDir: VU
                  } = this.getRandTreeInfo(nU, MU);
                  if (MU === sU.r.FallenLog) {
                    VU = nU.next() < .5 ? 0 : 1;
                    for (let pU = -1; pU < KU - 1; pU++) {
                      if (aU.getOrGenerate(0 === VU ? AU + pU : AU, 0 === VU ? UU : UU + pU, XU.e.GroundHeight) !== EU) {
                        KU = 1;
                        break
                      }
                    }
                  }
                  vU.push({
                    treeX: AU,
                    treeZ: UU,
                    trunkBase: EU + 1,
                    height: KU,
                    vineDir: VU,
                    treeType: MU
                  })
                }
              }
            return vU
          }
          getRandTreeInfo(UU, pU) {
            var aU, EU;
            const cU = this.treeInfos[pU],
              XU = null !== (aU = cU.minHeight) && void 0 !== aU ? aU : this.minTreeHeight,
              dU = null !== (EU = cU.maxHeight) && void 0 !== EU ? EU : this.maxTreeHeight;
            return {
              height: Math.floor(UU.next() * (dU - XU)) + XU,
              vineDir: UU.next() < cU.vineProbability ? Math.floor(4 * UU.next()) : -1
            }
          }
          static getTreeTypeFromBiome(UU, pU) {
            const aU = Math.floor(pU.next() * UU.getTotalTreeChance());
            let EU = 0,
              cU = 0;
            for (; EU <= aU;) EU += UU.treeChances[cU].chance, cU++;
            return UU.treeChances[cU - 1].treeType
          }
          addTreesToChunk(UU, pU, aU, EU, cU) {
            for (const XU of cU) {
              const cU = new hU.j(`${XU.treeX}|${XU.treeZ}|${XU.trunkBase}|tree`);
              if (XU.treeType === sU.r.Dead || XU.treeType === sU.r.FallenLog) {
                this.addDeadTreeToChunk(UU, pU, aU, EU, XU, cU);
                continue
              }
              const dU = this.addTreeCanopyToChunk(UU, pU, aU, EU, XU, cU);
              this.addTreeTrunkToChunk(UU, pU, aU, EU, XU, dU)
            }
          }
          addDeadTreeToChunk(UU, pU, aU, EU, cU, XU) {
            const dU = this.deadWoodIds[Math.floor(XU.next() * this.deadWoodIds.length)],
              {
                treeX: HU,
                treeZ: hU,
                trunkBase: DU,
                height: vU
              } = cU,
              AU = (cU, XU, HU) => {
                cU >= pU && cU < pU + this.vA && XU >= aU && XU < aU + this.vA && HU >= EU && HU < EU + this.vA && UU.set(cU - pU, XU - aU, HU - EU, dU)
              };
            if (cU.treeType === sU.r.FallenLog) {
              if (vU <= 1) return void AU(HU, DU, hU);
              for (let UU = -1; UU < vU - 1; UU++) AU(0 === cU.vineDir ? HU + UU : HU, DU, 0 === cU.vineDir ? hU : hU + UU);
              return
            }
            for (let sU = DU; sU < DU + vU; sU++) AU(HU, sU, hU);
            const nU = vU <= 3 ? 1 : 1 + Math.floor(3 * XU.next()),
              MU = DU + (vU >> 1);
            for (let sU = 0; sU < nU; sU++) {
              const UU = MU + Math.floor(XU.next() * (DU + vU - MU)),
                pU = Math.floor(4 * XU.next()),
                aU = 0 === pU ? 1 : 1 === pU ? -1 : 0,
                EU = 2 === pU ? 1 : 3 === pU ? -1 : 0;
              AU(HU + aU, UU, hU + EU), XU.next() < .5 && AU(HU + 2 * aU, UU + (XU.next() < .6 ? 1 : 0), hU + 2 * EU)
            }
            XU.next() < .35 && AU(HU, DU + vU, hU)
          }
          addTreeCanopyToChunk(UU, pU, aU, EU, cU, XU) {
            const dU = cU.treeX,
              HU = cU.treeZ,
              sU = cU.trunkBase,
              hU = sU + cU.height - 1,
              DU = this.treeInfos[cU.treeType],
              vU = this.canopyInfos[DU.canopyType],
              AU = sU + cU.height + vU.canopyBottomOffset,
              nU = sU + cU.height + vU.canopyTopOffset,
              MU = Math.max(AU, aU),
              KU = Math.min(nU, aU + this.vA - 1);
            if (KU < MU) return AU;
            const VU = Math.max(dU - vU.radius, pU),
              bU = Math.min(dU + vU.radius, pU + this.vA - 1);
            if (VU > bU) return AU;
            const CU = Math.max(HU - vU.radius, EU),
              rU = Math.min(HU + vU.radius, EU + this.vA - 1);
            if (CU > rU) return AU;
            const TU = DU.canopyLeavesId,
              fU = DU.canopyLeavesWithDropId;
            return DU.canopyType === hE.FRILLED ? this.addFrilledCanopyToChunk(UU, pU, aU, EU, dU, HU, VU, bU, CU, rU, hU, TU, fU, MU, KU, nU, vU.canopyLevelToGenerationSchema, XU) : DU.canopyType === hE.TALL || DU.canopyType === hE.DROOPY ? this.addTallOrDroopyCanopyToChunk(UU, pU, aU, EU, dU, HU, VU, bU, CU, rU, hU, TU, fU, MU, KU, nU, vU.canopyLevelToGenerationSchema, XU) : DU.canopyType === hE.FLAT ? this.addFlatCanopyToChunk(UU, pU, aU, EU, dU, HU, VU, bU, CU, rU, hU, TU, fU, MU, KU, nU, vU.canopyLevelToGenerationSchema, XU) : this.addStandardCanopyToChunk(UU, pU, aU, EU, dU, HU, VU, bU, CU, rU, hU, TU, fU, MU, KU, nU, vU.canopyLevelToGenerationSchema, XU), AU
          }
          addStandardCanopyToChunk(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU, MU, KU, VU, bU) {
            for (let CU = dU; CU <= HU; CU++) {
              const dU = CU - cU;
              for (let cU = nU; cU <= MU; cU++) {
                let HU;
                HU = cU === KU ? DE.TOP : cU === KU - 1 ? DE.MIDDLE : DE.BOTTOM;
                const nU = VU[HU];
                for (let MU = sU; MU <= hU; MU++) {
                  const HU = MU - XU;
                  this.applyCanopyGenerationSchema(UU, pU, aU, EU, CU, cU, MU, DU, vU, AU, dU, HU, nU, bU)
                }
              }
            }
          }
          addFrilledCanopyToChunk(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU, MU, KU, VU, bU) {
            const CU = bU.next() < .7;
            for (let rU = dU; rU <= HU; rU++) {
              const dU = rU - cU;
              for (let cU = nU; cU <= MU; cU++) {
                const HU = KU - cU;
                let nU;
                if (0 === HU) nU = DE.TOP;
                else if (2 === HU) {
                  if (!CU) continue;
                  nU = DE.LOWER_MIDDLE
                } else nU = 4 === HU ? DE.BOTTOM : DE.UPPER_MIDDLE;
                const MU = VU[nU];
                for (let KU = sU; KU <= hU; KU++) {
                  const HU = KU - XU;
                  this.applyCanopyGenerationSchema(UU, pU, aU, EU, rU, cU, KU, DU, vU, AU, dU, HU, MU, bU)
                }
              }
            }
          }
          addTallOrDroopyCanopyToChunk(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU, MU, KU, VU, bU) {
            for (let CU = dU; CU <= HU; CU++) {
              const dU = CU - cU;
              for (let cU = nU; cU <= MU; cU++) {
                let HU;
                HU = cU === KU ? DE.TOP : cU === KU - 1 ? DE.UPPER_MIDDLE : cU === KU - 2 ? DE.LOWER_MIDDLE : DE.BOTTOM;
                const nU = VU[HU];
                for (let MU = sU; MU <= hU; MU++) {
                  const HU = MU - XU;
                  this.applyCanopyGenerationSchema(UU, pU, aU, EU, CU, cU, MU, DU, vU, AU, dU, HU, nU, bU)
                }
              }
            }
          }
          addFlatCanopyToChunk(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU, MU, KU, VU, bU) {
            for (let CU = dU; CU <= HU; CU++) {
              const dU = CU - cU;
              for (let cU = nU; cU <= MU; cU++) {
                let HU;
                cU === KU ? HU = DE.TOP : cU === KU - 1 && (HU = DE.UPPER_MIDDLE);
                const nU = VU[HU];
                for (let MU = sU; MU <= hU; MU++) {
                  const HU = MU - XU;
                  this.applyCanopyGenerationSchema(UU, pU, aU, EU, CU, cU, MU, DU, vU, AU, dU, HU, nU, bU)
                }
              }
            }
          }
          applyCanopyGenerationSchema(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU) {
            if (XU <= HU && 0 === DU && 0 === vU) return;
            let MU;
            const KU = AU.get(DU, vU);
            if (KU === AE.ALWAYS) MU = sU;
            else {
              if (KU === AE.NEVER) return;
              if (KU !== AE.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${KU}`);
              if (!(nU.next() < .8)) return;
              MU = sU
            }
            null !== hU && nU.next() < 1 / 15 && (MU = hU), UU.set(cU - pU, XU - aU, dU - EU, MU)
          }
          addTreeTrunkToChunk(UU, pU, aU, EU, cU, XU) {
            const dU = pU + this.vA,
              HU = aU + this.vA,
              sU = EU + this.vA,
              hU = cU.treeX,
              DU = cU.trunkBase,
              vU = cU.treeZ,
              AU = this.treeInfos[cU.treeType],
              nU = pU <= hU && hU < dU && EU <= vU && vU < sU,
              MU = aU <= DU && DU < HU,
              KU = Math.max(DU + 1, aU),
              VU = Math.min(DU + cU.height, HU) - 1;
            if (XU = Math.min(XU, HU), nU) {
              MU && UU.set(hU - pU, DU - aU, vU - EU, AU.trunkBaseId);
              for (let cU = KU; cU <= VU; cU++) UU.set(hU - pU, cU - aU, vU - EU, AU.trunkBlockId)
            }
            const bU = cU.vineDir;
            if (-1 === bU) return;
            let CU, rU = 0,
              TU = 0;
            0 === bU ? (rU = -1, CU = this.blockMetadata["Vines|meta|rot4"].id) : 1 === bU ? (TU = 1, CU = this.blockMetadata.Vines.id) : 2 === bU ? (rU = 1, CU = this.blockMetadata["Vines|meta|rot2"].id) : 3 === bU && (TU = -1, CU = this.blockMetadata["Vines|meta|rot3"].id);
            const fU = hU + rU,
              WU = vU + TU;
            if (!(fU < pU || fU >= dU || WU < EU || WU >= sU)) {
              MU && UU.set(fU - pU, DU - aU, WU - EU, CU);
              for (let cU = KU; cU < XU; cU++) UU.set(fU - pU, cU - aU, WU - EU, CU)
            }
          }
          getAllBlocksForTree(UU) {
            const pU = this.vA >> 1,
              aU = UU.treeX - pU,
              EU = UU.trunkBase,
              cU = UU.treeZ - pU,
              XU = [],
              dU = new ME(XU, aU, EU, cU);
            return this.addTreesToChunk(dU, aU, EU, cU, [UU]), XU
          }
        }
        class ME {
          constructor(UU, pU, aU, EU) {
            this.treeBlocks = UU, this.startX = pU, this.startY = aU, this.startZ = EU
          }
          set(UU, pU, aU, EU) {
            this.treeBlocks.push({
              x: UU + this.startX,
              y: pU + this.startY,
              z: aU + this.startZ,
              id: EU
            })
          }
        }
        class KE {
          constructor(UU, pU, aU, EU, XU, dU, HU, sU) {
            this.prefabGenerator = EU, this.seed = void 0, this.vA = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, this.spanWaterId = void 0, this.stillWaterId = void 0, this.sandId = void 0, this.clayId = void 0, this.chalkId = void 0, this.grassBlockId = void 0, this.dirtId = void 0, this.seed = HU, this.vA = UU, this.biomeSelector = pU, this.treeGenerator = aU, this.blockMetadata = XU, this.oreGenerator = dU, this.bedrockId = XU.Bedrock.id, this.stillWaterId = XU.Water.id, this.spanWaterId = sU ? XU["River Water"].id : this.stillWaterId, this.sandId = XU.Sand.id, this.clayId = XU.Clay.id, this.chalkId = XU.Chalk.id, this.grassBlockId = XU["Grass Block"].id, this.dirtId = XU.Dirt.id, this.riverbedFeatureGenerator = new cU.c("clay", 50, !1, !0, HU, 4, UU, null, !0)
          }
          fillChunk(UU, pU, aU, EU, cU) {
            var XU, HU;
            if (aU + this.vA <= dU.u.bedrockLevel) return {
              specialBlocks: []
            };
            const sU = null !== (XU = null === (HU = this.nativeFill) || void 0 === HU ? void 0 : HU.fill(UU, pU, aU, EU, cU)) && void 0 !== XU ? XU : "none";
            if ("object" === typeof sU) return {
              specialBlocks: sU
            };
            "none" === sU && this.fillBaseJs(UU, pU, aU, EU, cU);
            const hU = new ZU.d;
            this.fillPrefabsJs(UU, pU, aU, EU, cU.chunkPrefabs, hU), this.fillOverlaysJs(UU, pU, aU, EU, cU), this.fillFixedPointPrefabsJs(UU, pU, aU, EU, cU.fixedPointPrefabsForChunk);
            const DU = [];
            for (const dU of hU) {
              const cU = dU.val;
              if (UU.get(dU.x - pU, dU.y - aU, dU.z - EU) !== cU.getBlockId()) continue;
              const XU = cU.generate(),
                HU = [dU.x, dU.y, dU.z];
              DU.push({
                pos: HU,
                ...XU
              })
            }
            return {
              specialBlocks: DU
            }
          }
          fillBaseJs(UU, pU, aU, EU, cU) {
            const {
              heightmapVals: HU,
              caveHeightmapVals: sU,
              chunkOres: hU,
              biomeInfos: DU,
              caveDecorations: vU,
              surface: AU
            } = cU, nU = AU.minTerrainHeight, MU = AU.maxTerrainHeight;
            if (MU >= aU && nU < aU + this.vA)
              for (let VU = pU; VU < pU + this.vA; VU++)
                for (let cU = EU; cU < EU + this.vA; cU++) {
                  const sU = DU.biomeIds.get(VU, cU),
                    hU = this.biomeSelector.getBiomeFromId(sU),
                    vU = HU.get(VU, cU, XU.e.GroundHeight);
                  if (vU >= aU && vU < aU + this.vA) {
                    const sU = HU.get(VU, cU, XU.e.IsLake) === dU.j ? hU.getDryBedBlock(VU, vU, cU) : hU.getTopsoilBlock(VU, vU, cU);
                    UU.set(VU - pU, vU - aU, cU - EU, sU)
                  }
                }
            if (MU + 1 >= aU && nU - 4 < aU + this.vA)
              for (let dU = pU; dU < pU + this.vA; dU++)
                for (let cU = EU; cU < EU + this.vA; cU++) {
                  const sU = DU.biomeIds.get(dU, cU),
                    hU = this.biomeSelector.getBiomeFromId(sU),
                    vU = HU.get(dU, cU, XU.e.GroundHeight),
                    AU = Math.min(vU, aU + this.vA);
                  for (let XU = Math.max(vU - 4, aU); XU < AU; XU++) UU.set(dU - pU, XU - aU, cU - EU, hU.getLowsoilBlockType(dU, XU, cU, vU))
                }
            const KU = AU.banks;
            for (let XU = 0; XU < KU.length; XU += 3) {
              const pU = KU[XU],
                EU = KU[XU + 1] - aU,
                cU = KU[XU + 2];
              for (let aU = Math.max(EU - 4, 0); aU < Math.min(EU, this.vA); aU++) UU.set(pU, aU, cU, this.dirtId);
              EU >= 0 && EU < this.vA && UU.set(pU, EU, cU, this.grassBlockId)
            }
            if (MU - 4 >= aU) {
              const cU = this.biomeSelector.anyStrata;
              for (let dU = pU; dU < pU + this.vA; dU++)
                for (let sU = EU; sU < EU + this.vA; sU++) {
                  const hU = DU.stoneTypeIds.get(dU, sU),
                    vU = HU.get(dU, sU, XU.e.GroundHeight),
                    AU = Math.min(vU - 4, aU + this.vA),
                    nU = cU ? this.biomeSelector.getBiomeFromId(DU.biomeIds.get(dU, sU)) : null,
                    MU = null !== nU && nU.strataDepth > 0 ? vU - 4 - nU.strataDepth : AU;
                  for (let cU = aU; cU < AU; cU++) {
                    const XU = cU >= MU ? nU.getStrataBlock(dU, cU, sU, vU) : 0;
                    UU.set(dU - pU, cU - aU, sU - EU, 0 !== XU ? XU : hU)
                  }
                }
            }
            if (MU - 4 >= aU && this.oreGenerator.addOresToChunk(UU, pU, aU, EU, 4, HU, hU), MU >= aU && (WU.addCavesToChunk(UU, pU, aU, EU, HU, sU), Pp.addCaveDecorationsToChunk(UU, pU, aU, EU, this.vA, vU)), dU.u.bedrockLevel >= aU && dU.u.bedrockLevel < aU + this.vA)
              for (let XU = pU; XU < pU + this.vA; XU++)
                for (let cU = EU; cU < EU + this.vA; cU++) UU.set(XU - pU, dU.u.bedrockLevel - aU, cU - EU, this.bedrockId);
            this.addSurfaceBlocks(UU, aU, AU.flora)
          }
          fillPrefabsJs(UU, pU, aU, EU, cU, XU) {
            for (const dU of cU) {
              const cU = dU.worldBox,
                HU = Math.min(pU + this.vA - 1, cU.maxX),
                sU = Math.min(aU + this.vA - 1, cU.zc),
                hU = Math.min(EU + this.vA - 1, cU.maxZ),
                DU = this.prefabGenerator.getDecodedPrefabSchematic(dU.prefab);
              for (let vU = Math.max(pU, cU.minX); vU <= HU; vU++)
                for (let HU = Math.max(aU, cU.xc); HU <= sU; HU++)
                  for (let sU = Math.max(EU, cU.minZ); sU <= hU; sU++) {
                    const cU = this.prefabGenerator.getBlockFromPrefabAtPoint(vU, HU, sU, dU, DU, XU);
                    0 !== cU && UU.set(vU - pU, HU - aU, sU - EU, cU === Fa.GUARANTEED_AIR ? 0 : cU)
                  }
            }
          }
          fillOverlaysJs(UU, pU, aU, cU, HU) {
            const {
              heightmapVals: sU,
              treesForChunk: DU,
              biomeInfos: vU,
              surface: AU
            } = HU, nU = AU.minTerrainHeight, MU = AU.maxTerrainHeight, KU = AU.hasWater;
            MU + this.treeGenerator.maxTreeHeight >= aU && this.treeGenerator.addTreesToChunk(UU, pU, aU, cU, DU);
            const VU = AU.water;
            for (let EU = 0; EU < VU.length; EU += 5) {
              const pU = VU[EU],
                cU = VU[EU + 1],
                XU = VU[EU + 2] - aU,
                dU = VU[EU + 3] - aU;
              for (let aU = Math.max(XU, 0); aU < Math.min(dU, this.vA); aU++) UU.set(pU, aU, cU, this.spanWaterId);
              if (dU >= 0 && dU < this.vA) {
                const aU = VU[EU + 4];
                UU.set(pU, dU, cU, aU === this.stillWaterId ? this.spanWaterId : aU)
              }
            }
            let bU, CU, rU;
            if (this.addSurfaceBlocks(UU, aU, AU.lilyPads), KU && MU >= aU && nU < aU + this.vA)
              for (let TU = pU; TU < pU + this.vA; TU++)
                for (let HU = cU; HU < cU + this.vA; HU++) {
                  const DU = sU.get(TU, HU, XU.e.WaterHeight),
                    AU = sU.get(TU, HU, XU.e.GroundHeight);
                  if (DU !== dU.t && AU >= aU && AU < aU + this.vA)
                    if (DU === AU) UU.set(TU - pU, AU - aU, HU - cU, this.sandId);
                    else {
                      const XU = this.riverbedFeatureGenerator.getClosestPoint(TU, HU);
                      if ((0, EU.J)(XU, TU, HU) < 100) bU === XU[0] && CU === XU[1] || (bU = XU[0], CU = XU[1], rU = new hU.j(`${this.seed}${bU}${CU}`).next() < .3 ? this.chalkId : this.clayId), UU.set(TU - pU, AU - aU, HU - cU, rU), AU - 1 >= aU && UU.set(TU - pU, AU - 1 - aU, HU - cU, rU), AU - 2 >= aU && UU.set(TU - pU, AU - 2 - aU, HU - cU, rU);
                      else {
                        const EU = vU.biomeIds.get(TU, HU),
                          XU = this.biomeSelector.getBiomeFromId(EU);
                        UU.set(TU - pU, AU - aU, HU - cU, XU.getLowsoilBlockType(TU, AU, HU, AU))
                      }
                    }
                }
          }
          fillFixedPointPrefabsJs(UU, pU, aU, EU, cU) {
            for (const XU of cU) {
              const cU = cp.c.getDecodedPrefabSchematic(XU.schematic);
              for (let dU = pU; dU < pU + this.vA; dU++)
                for (let HU = aU; HU < aU + this.vA; HU++)
                  for (let sU = EU; sU < EU + this.vA; sU++) {
                    const hU = cp.c.getBlockFromFixedPointPrefab(dU, HU, sU, XU, cU);
                    0 !== hU && UU.set(dU - pU, HU - aU, sU - EU, hU)
                  }
            }
          }
          addSurfaceBlocks(UU, pU, aU) {
            for (let EU = 0; EU < aU.length; EU += 4) {
              const cU = aU[EU + 1] - pU;
              cU >= 0 && cU < this.vA && UU.set(aU[EU], cU, aU[EU + 2], aU[EU + 3])
            }
          }
        }
        var VE = aU(67590);
        class bE {
          constructor(UU) {
            this.closest = UU
          }
          biome(UU, pU) {
            return this.closest.getOrGenerate(UU, pU)[0].biome
          }
          biomeId(UU, pU) {
            return this.closest.getOrGenerate(UU, pU)[0].biomeId
          }
          stoneTypeId(UU, pU) {
            return this.closest.getOrGenerate(UU, pU)[0].biomeModifiers.stoneTypeId
          }
        }

        function CE(UU, pU, aU) {
          const cU = UU.closestBiomesForChunk(pU, aU),
            {
              nearestFixedPrefabInfoForChunk: dU,
              fixedPointPrefabsForChunk: HU
            } = UU.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(pU, aU),
            sU = UU.heightmapGenerator(cU, dU, UU.caveFreeCentre(pU, aU)),
            hU = EU.q.create(UU.vA, [pU, aU], XU.e.NumFields, sU),
            DU = UU.caveGenerator.getCaveHeightmapVals(pU, aU, hU),
            vU = new bE(cU);
          return {
            mainBiomes: vU,
            nearestFixedPrefabInfoForChunk: dU,
            fixedPointPrefabsForChunk: HU,
            heightmapVals: hU,
            caveHeightmapVals: DU,
            biomeInfos: () => UU.biomeSelector.getBiomeInfoForChunkFill(pU, aU, vU),
            native: null
          }
        }
        class rE {
          constructor(UU, pU, aU, EU, cU) {
            this.native = UU, this.chunkX = pU, this.chunkZ = aU, this.fixed = EU, this.caveFree = cU, this.columns = []
          }
          get(UU, pU) {
            const aU = this.columns[UU] ??= [];
            let EU = aU[pU];
            if (void 0 === EU) {
              const cU = this.native.column(this.chunkX, this.chunkZ, UU, pU, this.fixed, this.caveFree);
              EU = null === cU ? null : Float64Array.from(cU), aU[pU] = EU
            }
            return EU
          }
        }
        const TE = XU.e.NumFields,
          fE = XU.e.NumFields + 1;
        class WE {
          constructor(UU, pU) {
            this.outer = UU, this.makeJs = pU, this.js = null
          }
          generateAndSet(UU, pU, aU) {
            const EU = this.outer.get(UU, pU);
            if (null === EU) return this.js ??= this.makeJs(), void this.js.generateAndSet(UU, pU, aU);
            aU.set(UU, pU, XU.e.GroundHeight, EU[XU.e.GroundHeight]), aU.set(UU, pU, XU.e.WaterHeight, EU[XU.e.WaterHeight]), aU.set(UU, pU, XU.e.CavesAllowedBelowY, EU[XU.e.CavesAllowedBelowY]), aU.set(UU, pU, XU.e.IsLake, EU[XU.e.IsLake])
          }
        }
        class qE {
          constructor(UU, pU, aU, EU, cU, XU, dU, HU) {
            this.biomeSelector = UU, this.chunkX = pU, this.chunkZ = aU, this.vA = EU, this.biomeIds = cU, this.stoneIds = XU, this.outer = dU, this.js = HU
          }
          inner(UU, pU) {
            return UU >= this.chunkX && UU < this.chunkX + this.vA && pU >= this.chunkZ && pU < this.chunkZ + this.vA
          }
          biome(UU, pU) {
            if (this.inner(UU, pU)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(UU, pU));
            const aU = this.outer.get(UU, pU);
            return null === aU ? this.js.getOrGenerate(UU, pU)[0].biome : this.biomeSelector.getBiomeFromId(aU[TE])
          }
          biomeId(UU, pU) {
            if (this.inner(UU, pU)) return this.biomeIds.get(UU, pU);
            const aU = this.outer.get(UU, pU);
            return null === aU ? this.js.getOrGenerate(UU, pU)[0].biomeId : aU[TE]
          }
          stoneTypeId(UU, pU) {
            if (this.inner(UU, pU)) return this.stoneIds.get(UU, pU);
            const aU = this.outer.get(UU, pU);
            return null === aU ? this.js.getOrGenerate(UU, pU)[0].biomeModifiers.stoneTypeId : aU[fE]
          }
        }
        class lE {
          constructor(UU, pU) {
            this.native = UU, this.parts = pU
          }
          make(UU, pU) {
            const {
              parts: aU
            } = this, cU = aU.fixedPointPrefabTracker.fixedPointPrefabsForChunk(UU, pU);
            if (cU.length > AU.u) return null;
            const dU = aU.caveFreeCentre(UU, pU),
              HU = this.native.chunk(UU, pU, cU, dU);
            if (null === HU) return null;
            const sU = HU.heightmap.slice(),
              hU = new EU.g(aU.vA, [UU, pU], HU.biomeIds.slice()),
              DU = new EU.g(aU.vA, [UU, pU], HU.stoneIds.slice()),
              vU = null === HU.Yc ? null : HU.Yc.slice(),
              nU = (this.native.hasSurface ? AU.C : 0) | (null === this.native.placement ? 0 : AU.A & this.native.placement.stages),
              MU = null !== vU && 0 !== nU ? this.native.surface(UU, pU, nU) : null,
              {
                nearestFixedPrefabInfoForChunk: KU,
                fixedPointPrefabsForChunk: VU
              } = aU.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(UU, pU),
              bU = new rE(this.native, UU, pU, cU, dU),
              CU = new EU.n(aU.biomeSelector),
              rU = new WE(bU, (() => aU.heightmapGenerator(CU, KU, dU))),
              TU = EU.q.fromInner(sU, aU.vA, [UU, pU], XU.e.NumFields, rU),
              fU = null === vU ? aU.caveGenerator.getCaveHeightmapVals(UU, pU, TU) : aU.caveGenerator.getCaveHeightmapValsFromInner(UU, pU, TU, vU);
            return {
              mainBiomes: new qE(aU.biomeSelector, UU, pU, aU.vA, hU, DU, bU, CU),
              nearestFixedPrefabInfoForChunk: KU,
              fixedPointPrefabsForChunk: VU,
              heightmapVals: TU,
              caveHeightmapVals: fU,
              biomeInfos: () => ({
                biomeIds: hU,
                stoneTypeIds: DU
              }),
              native: MU
            }
          }
        }

        function RE(UU) {
          for (const pU in UU)
            if (null === (0, Xp.c)(UU[pU])) return null;
          return UU
        }

        function FE(UU, pU) {
          if (null === pU && UU.carveGround !== mp.i.prototype.carveGround) return null;
          let aU = null;
          if (null !== pU) {
            const EU = (0, xp.g)(UU, pU);
            aU = null === EU ? null : {
              kind: "wasteland",
              tables: EU
            }
          } else if (UU.getHeightmapVal === mp.i.prototype.getHeightmapVal) {
            const pU = (0, Xp.e)(UU._heightmapSimplex);
            aU = null === pU ? null : {
              kind: "octaves",
              octaves: pU
            }
          } else if (UU instanceof mp.$ && UU.getHeightmapVal === mp.$.prototype.getHeightmapVal) {
            const pU = (0, Xp.c)(UU.ridgedNoiseAmplitude),
              EU = (0, Xp.e)(UU.ridgedNoiseOctave1),
              cU = (0, Xp.e)(UU.ridgedNoiseOctave2),
              XU = (0, Xp.e)(UU.nonRidgedNoise);
            null !== pU && null !== EU && null !== cU && null !== XU && (aU = {
              kind: "snowyMountains",
              ridgedAmplitude: pU,
              ridged1: EU,
              ridged2: cU,
              nonRidged: XU
            })
          }
          const EU = (0, Xp.c)(UU.offsettedHeight),
            cU = (0, Xp.c)(UU.minDistanceFromOrigin),
            XU = (0, Xp.c)(UU.waterKept);
          return null === aU || null === EU || null === cU || null === XU ? null : {
            height: aU,
            offsettedHeight: EU,
            hasScatteredLakes: Boolean(UU.hasScatteredLakes),
            minDistanceFromOrigin: cU,
            waterKept: XU
          }
        }

        function PE(UU) {
          const pU = (0, Xp.e)(UU.lakeRadiusNoiseModifier),
            aU = RE({
              gridSize: UU.gridSize,
              cellCenterMaxOffset: UU.cellCenterMaxOffset,
              riverMaxWidth: UU.maxRiverSettings.width,
              riverMaxWidthAtFlux: UU.maxRiverSettings.atFlux,
              lakeMinRadius: UU.lakeSettings.minRadius,
              lakeMaxRadius: UU.lakeSettings.maxRadius,
              lakeMaxRadiusAtFlux: UU.lakeSettings.maxRadiusAtFlux,
              noLakeFluxCutoff: UU.lakeSettings.noLakeFluxCutoff,
              widthOffset: UU.widthOffset,
              needOutsideWaterDist: UU.needOutsideWaterBodyDist,
              lakeRadiusNoiseAmplitude: UU.lakeRadiusNoiseAmplitude
            });
          if (UU.constructor !== aa || null === pU || "string" !== typeof UU.seed || null === aU) return null;
          const {
            lakeRadiusNoiseAmplitude: EU,
            ...cU
          } = aU;
          return {
            seed: UU.seed,
            ...cU,
            lakeRadiusNoise: pU,
            lakeRadiusNoiseAmplitude: EU
          }
        }

        function IE(UU) {
          const pU = (0, Xp.h)(UU.pointGenerator),
            aU = (0, Xp.e)(UU.lakeRadiusNoiseModifier),
            EU = RE({
              minRadius: UU.minRadius,
              maxRadius: UU.maxRadius,
              minGapFromHydrologyWater: UU.minGapFromHydrologyWater,
              needOutsideWaterDist: UU.needOutsideWaterDist,
              lakeRadiusNoiseAmplitude: UU.lakeRadiusNoiseAmplitude
            });
          if (UU.constructor !== Op || null === pU || null === aU || "string" !== typeof UU.seed || null === EU) return null;
          const {
            lakeRadiusNoiseAmplitude: cU,
            ...XU
          } = EU;
          return {
            seed: UU.seed,
            points: pU,
            ...XU,
            lakeRadiusNoise: aU,
            lakeRadiusNoiseAmplitude: cU
          }
        }

        function ZE(UU) {
          const {
            biomeSelector: pU,
            noWaterHeightmapGenerator: aU,
            waterBodyGenerator: EU
          } = UU;
          if (32 !== UU.vA || pU.constructor !== dp.e || 32 !== pU.vA || aU.getNoWaterHeightmapVal !== VE.f.prototype.getNoWaterHeightmapVal || "string" !== typeof pU.seed) return null;
          const cU = [],
            XU = [],
            dU = [];
          let HU = null;
          const sU = pU.UX;
          for (let CU = 0; CU < sU.length; CU++) {
            const {
              biome: UU,
              altBiome: aU,
              cX: EU,
              stoneFrequencies: hU
            } = sU[CU];
            let DU = cU.indexOf(UU);
            if (-1 === DU) {
              const pU = UU.wastelandTables(),
                aU = FE(UU, pU);
              if (null === aU) return null;
              if (null !== pU) {
                if (null !== HU && HU !== pU.shared) return null;
                HU = pU.shared
              }
              DU = cU.length, cU.push(UU), XU.push(aU)
            }
            let vU = -1;
            if (null !== aU && (vU = sU.findIndex((UU => UU.biome === aU)), -1 === vU)) return null;
            const AU = (0, Xp.c)(pU.biomeFrequencies[CU]),
              nU = (0, Xp.c)(sU[CU].stonesTotalFrequency),
              MU = EU.map((UU => {
                let {
                  stoneId: pU
                } = UU;
                return (0, Xp.c)(pU)
              })),
              KU = hU.map(Xp.c);
            if (null === AU || null === nU || MU.length !== KU.length || [...MU, ...KU].some((UU => null === UU))) return null;
            dU.push({
              biome: DU,
              frequency: AU,
              altEntry: vU,
              stoneIds: MU,
              stoneFrequencies: KU,
              stonesTotalFrequency: nU
            })
          }
          const hU = null === HU ? null : (0, xp.n)(HU, pU.blockMetadata),
            DU = (0, Xp.h)(pU.biomePointGen),
            vU = (0, Xp.e)(pU.biomeOffsetSimplex),
            AU = (0, Xp.e)(aU.globalHeightmap),
            nU = (0, Xp.e)(UU.heightmapPerturb),
            MU = PE(EU),
            KU = IE(EU.scatteredLakes),
            VU = (0, Xp.c)(pU.biomesTotalFrequency),
            bU = (0, Xp.c)(pU.biomeOffsetBound);
          return null === DU || null === vU || null === AU || null === nU || null === MU || null === KU || null === VU || null === bU || null !== HU && null === hU ? null : {
            seed: pU.seed,
            UX: XU,
            entries: dU,
            biomesTotalFrequency: VU,
            biomePoints: DU,
            biomeOffset: vU,
            biomeOffsetBound: bU,
            globalOffset: AU,
            perturb: nU,
            uc: Boolean(EU.uc),
            water: MU,
            scatteredLakes: KU,
            wasteland: hU
          }
        }

        function xE(UU, pU, aU, EU, cU) {
          var XU, dU;
          const {
            heightmapVals: HU,
            biomeInfos: sU,
            caveHeightmapVals: hU,
            chunkOres: DU,
            caveDecorations: vU,
            surface: AU,
            treesForChunk: nU
          } = EU;
          if (16 !== hU.numCaveTypes || hU.vA !== Lp || hU.caveTypeToBlockIds !== UU.caveTypeToBlockIds || hU.caveTypePrioritization !== UU.caveTypePrioritization || !(DU instanceof Int32Array) || !(AU.banks instanceof Int32Array) || !(AU.flora instanceof Int32Array) || !(AU.water instanceof Int32Array) || !(AU.lilyPads instanceof Int32Array)) return null;
          const MU = null !== (XU = null === (dU = HU.int16DataAt) || void 0 === dU ? void 0 : dU.call(HU, pU, aU)) && void 0 !== XU ? XU : null,
            KU = sU.biomeIds.int16DataAt(pU, aU),
            VU = sU.stoneTypeIds.int16DataAt(pU, aU),
            bU = hU.int16DataAt(pU, aU);
          if (null === MU || null === KU || null === VU || null === bU) return null;
          const CU = new Float64Array(4 * vU.length);
          vU.forEach(((UU, pU) => {
            CU[4 * pU] = UU.x, CU[4 * pU + 1] = UU.y, CU[4 * pU + 2] = UU.z, CU[4 * pU + 3] = UU.fH
          }));
          const rU = null === cU ? [] : nU,
            TU = new Int32Array(6 * rU.length);
          let fU = 0;
          for (const {
              treeX: WU,
              treeZ: qU,
              trunkBase: lU,
              height: RU,
              vineDir: FU,
              treeType: PU
            }
            of rU)
            for (const UU of [WU, qU, lU, RU, FU, PU])
              if (TU[fU] = UU, TU[fU++] !== UU) return null;
          return {
            heightmap: MU,
            biomeIds: KU,
            stoneIds: VU,
            Yc: bU,
            dX: DU,
            Gc: CU,
            banks: AU.banks,
            flora: AU.flora,
            trees: TU,
            water: AU.water,
            lilyPads: AU.lilyPads,
            hasWater: AU.hasWater,
            prefabs: cU,
            minTerrainHeight: AU.minTerrainHeight,
            maxTerrainHeight: AU.maxTerrainHeight
          }
        }
        const zE = ["Vines|meta|rot4", "Vines", "Vines|meta|rot2", "Vines|meta|rot3"],
          BE = ["addTreesToChunk", "addDeadTreeToChunk", "addTreeCanopyToChunk", "addTreeTrunkToChunk", "addStandardCanopyToChunk", "addFrilledCanopyToChunk", "addTallOrDroopyCanopyToChunk", "addFlatCanopyToChunk", "applyCanopyGenerationSchema"];

        function uE(UU) {
          const pU = UU;
          if (!ip(UU, nE, BE) || pU.vA !== Lp || !Array.isArray(pU.deadWoodIds)) return null;
          const aU = [];
          for (let dU = 0; dU < 5; dU++) {
            const UU = pU.canopyInfos[dU];
            if (void 0 === UU) return null;
            const {
              canopyBottomOffset: cU,
              canopyTopOffset: XU,
              radius: HU,
              canopyLevelToGenerationSchema: sU
            } = UU;
            if (![HU, cU, XU].every(Number.isInteger)) return null;
            const hU = [];
            for (let pU = 0; pU < 5; pU++) {
              var EU;
              const UU = null !== (EU = sU[pU]) && void 0 !== EU ? EU : null,
                aU = [];
              if (null !== UU)
                for (let pU = -HU; pU <= HU; pU++)
                  for (let EU = -HU; EU <= HU; EU++) aU.push(UU.get(pU, EU));
              hU.push(null === UU ? null : aU)
            }
            aU.push({
              bottomOffset: cU,
              topOffset: XU,
              radius: HU,
              levels: hU
            })
          }
          const cU = [];
          for (const dU of Object.keys(pU.treeInfos)) {
            const {
              trunkBlockId: UU,
              trunkBaseId: EU,
              canopyLeavesId: XU,
              canopyLeavesWithDropId: HU,
              canopyType: sU
            } = pU.treeInfos[dU], hU = Number(dU);
            if (!Number.isInteger(hU) || hU < 0 || hU > 255 || !aU[sU] || void 0 === HU) return null;
            for (; cU.length <= hU;) cU.push(null);
            cU[hU] = {
              trunk: Sp(UU),
              trunkBase: Sp(EU),
              leaves: Sp(XU),
              leavesWithDrop: null === HU ? null : Sp(HU),
              canopy: sU
            }
          }
          const XU = [];
          for (const dU of zE) {
            const UU = pU.blockMetadata[dU];
            if (void 0 === UU || null === UU) return null;
            XU.push(Sp(UU.id))
          }
          return {
            maxHeight: UU.maxTreeHeight,
            types: cU,
            canopies: aU,
            dead: sU.r.Dead,
            fallenLog: sU.r.FallenLog,
            deadWoods: pU.deadWoodIds.map(Sp),
            vines: XU
          }
        }

        function YE(UU) {
          const {
            seed: pU,
            spanWaterId: aU,
            stillWaterId: EU,
            sandId: cU,
            clayId: XU,
            chalkId: dU
          } = UU, HU = uE(UU.treeGenerator), sU = Qp(UU.riverbedFeatureGenerator);
          return null !== HU && null !== sU && ip(UU, KE, ["fillOverlaysJs", "fillPrefabsJs", "fillFixedPointPrefabsJs"]) && ip(UU.prefabGenerator, wa, ["getBlockFromPrefabAtPoint", "getPrefabBlock", "getDecodedPrefabSchematic"]) && "string" === typeof pU && (0 | EU) === EU ? {
            trees: HU,
            seed: pU,
            riverbed: sU,
            spanWater: Sp(aU),
            stillWater: EU,
            sand: Sp(cU),
            clay: Sp(XU),
            chalk: Sp(dU)
          } : null
        }
        const NE = new WeakMap;

        function LE(UU) {
          const {
            dimensions: pU
          } = UU, aU = [], EU = [];
          let cU = 0;
          for (let dU = 0; dU < pU.x; dU += sU.w)
            for (let XU = 0; XU < pU.y; XU += sU.w)
              for (let HU = 0; HU < pU.z; HU += sU.w) {
                const pU = UU.getRLEChunk((0, sU.O)(dU), (0, sU.O)(XU), (0, sU.O)(HU));
                if (!(pU instanceof Uint8Array)) return null;
                aU.push(pU), cU += pU.length, EU.push(cU)
              }
          const XU = new Uint8Array(cU);
          return aU.forEach(((UU, pU) => {
            XU.set(UU, EU[pU] - UU.length)
          })), {
            bytes: XU,
            ends: Uint32Array.from(EU)
          }
        }

        function GE(UU, pU, aU) {
          let EU = NE.get(UU);
          void 0 === EU && (EU = new WeakMap, NE.set(UU, EU));
          let cU = EU.get(aU);
          return void 0 === cU && (cU = new AU.c(UU, (() => {
            const UU = LE(aU),
              {
                x: EU,
                y: cU,
                z: XU
              } = aU.dimensions;
            return null === UU ? -1 : pU.addSchematic(EU, cU, XU, UU.bytes, UU.ends)
          })), EU.set(aU, cU)), cU.idNow()
        }
        const SE = new Uint16Array(0),
          iE = "fixed",
          jE = new WeakMap;

        function eE(UU, pU) {
          let aU = jE.get(UU);
          void 0 === aU && (aU = new Map, jE.set(UU, aU));
          const EU = pU.join();
          let cU = aU.get(EU);
          return void 0 === cU && (cU = new WeakMap, aU.set(EU, cU)), cU
        }
        class QE {
          constructor(UU, pU, aU) {
            var EU;
            this.methods = pU, this.prefabGenerator = aU, this.shared = null, this.backend = void 0, this.backend = null !== (EU = UU.prefabOwner) && void 0 !== EU ? EU : UU
          }
          lookIndex(UU, pU) {
            if (null === this.shared) {
              const UU = Uint16Array.from(this.prefabGenerator.specialBlockIds());
              this.shared = {
                special: UU,
                looks: eE(this.backend, UU)
              }
            }
            const {
              shared: aU
            } = this;
            let EU = aU.looks.get(UU);
            void 0 === EU && (EU = new Map, aU.looks.set(UU, EU));
            let cU = EU.get(pU);
            if (void 0 === cU) {
              const {
                backend: XU,
                methods: dU
              } = this, HU = pU === iE ? SE : aU.special, sU = pU === iE || null === pU ? SE : pU;
              cU = new AU.c(XU, (() => {
                const pU = GE(XU, dU, UU);
                return -1 === pU ? -1 : dU.addLook(pU, HU, sU)
              })), EU.set(pU, cU)
            }
            return cU.idNow()
          }
          columnValues(UU, pU, aU, EU) {
            const cU = [],
              XU = (aU, EU, cU, XU) => aU < UU + Lp && EU >= UU && cU < pU + Lp && XU >= pU;
            for (const HU of aU) {
              const {
                prefab: UU,
                worldBox: pU,
                blockIdMapping: aU,
                chestLocationToQuality: EU,
                spawnerBlockLocationToBlockId: dU
              } = HU;
              if (!XU(pU.minX, pU.maxX, pU.minZ, pU.maxZ)) continue;
              const {
                x: sU,
                y: hU,
                z: DU
              } = UU.schematic.dimensions, vU = this.lookIndex(UU.schematic, aU);
              if (-1 === vU || sU !== UU.dimensionX || hU !== UU.dimensionY || DU !== UU.dimensionZ) return null;
              const AU = (HU.shouldSwapXZ ? 1 : 0) | (null === HU.xRotationOffset ? 0 : 2) | (null === HU.zRotationOffset ? 0 : 4);
              cU.push(vU, pU.minX, pU.xc, pU.minZ, AU, EU.getNumItems(), dU.getNumItems()), EU.forEachUnordered(((UU, pU, aU, EU) => {
                cU.push(UU, pU, aU, EU)
              }));
              let nU = !1;
              if (dU.forEachUnordered(((UU, pU, EU, XU) => {
                  var dU;
                  const HU = null !== (dU = null === aU || void 0 === aU ? void 0 : aU[XU]) && void 0 !== dU ? dU : XU;
                  nU ||= this.prefabGenerator.isLootChest(HU), cU.push(UU, pU, EU, HU)
                })), nU) return null
            }
            for (const {
                schematic: HU,
                bottomLeftX: sU,
                bottomLeftZ: hU,
                floorY: DU,
                topRightX: vU,
                topRightZ: AU
              }
              of EU) {
              if (!XU(sU, vU, hU, AU)) continue;
              const UU = this.lookIndex(HU, iE);
              if (-1 === UU) return null;
              cU.push(UU, sU, DU, hU, 8, 0, 0)
            }
            const dU = Int32Array.from(cU);
            return dU.every(((UU, pU) => UU === cU[pU])) ? dU : null
          }
        }
        const tE = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];

        function JE(UU) {
          if (!(UU instanceof mp.i)) return null;
          if ((0, xp.e)(UU)) return {
            wasteland: !0
          };
          const pU = mp.i.prototype;
          if (tE.every((aU => UU[aU] === pU[aU]))) return {
            snowy: !1,
            topsoil: Sp(UU.topsoilBlockType),
            lowsoil: Sp(UU.lowsoilBlockType)
          };
          const aU = mp.$.prototype;
          if (UU.getTopsoilBlock !== aU.getTopsoilBlock || UU.getLowsoilBlockType !== aU.getLowsoilBlockType || UU.getDryBedBlock !== pU.getDryBedBlock || UU.getStrataBlock !== pU.getStrataBlock) return null;
          const EU = [];
          for (const DU of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
            var cU;
            const pU = null === (cU = UU.blockMetadata) || void 0 === cU ? void 0 : cU[DU];
            if (void 0 === pU || null === pU) return null;
            EU.push(Sp(pU.id))
          }
          const [XU, dU, HU, sU, hU] = EU;
          return {
            snowy: !0,
            snow: XU,
            stone: dU,
            grass: HU,
            rockyDirt: sU,
            dirt: hU
          }
        }

        function yE(UU) {
          const {
            biomeSelector: pU,
            chunkFiller: aU,
            caveGenerator: EU
          } = UU;
          if (UU.vA !== Lp || !ip(aU, KE, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || aU.vA !== Lp || aU.biomeSelector !== pU || !ip(pU, dp.e, ["getBiomeFromId"]) || !ip(aU.oreGenerator, Bp, ["addOresToChunk"]) || aU.oreGenerator.vA !== Lp) return null;
          const cU = [];
          for (const nU of pU.UX) {
            const UU = JE(null === nU || void 0 === nU ? void 0 : nU.biome);
            if (null === UU) return null;
            if (nU.biome.strataDepth > 0 && !("wasteland" in UU)) return null;
            cU.push(UU)
          }
          const {
            numCaveTypes: XU,
            caveTypeToBlockId: dU,
            caveTypePrioritization: HU
          } = EU.caveMetadataForChunkCache;
          if (16 !== XU || !Array.isArray(dU) || !Array.isArray(HU)) return null;
          const sU = [];
          for (const nU of HU) {
            if (!Number.isInteger(nU) || nU < 0 || nU >= 16) return null;
            sU.push(nU)
          }
          const hU = [];
          for (let nU = 0; nU < 16; nU++) {
            const UU = dU[nU];
            if ("number" === typeof UU) hU.push({
              block: Sp(UU)
            });
            else if (sU.includes(nU)) {
              const pU = Ha(UU);
              if (null === pU) return null;
              hU.push({
                bs: pU.spec,
                values: pU.values.map(Sp)
              })
            } else hU.push({
              block: 0
            })
          }
          const {
            bedrockId: DU,
            dirtId: vU,
            grassBlockId: AU
          } = aU;
          return {
            spec: {
              UX: cU,
              Yc: hU,
              priority: sU,
              bedrock: Sp(DU),
              dirt: Sp(vU),
              grass: Sp(AU),
              overlays: YE(aU)
            },
            caveTypeToBlockIds: dU,
            caveTypePrioritization: HU
          }
        }

        function kE(UU, pU, aU) {
          return (0 | UU) === UU && (0 | pU) === pU && (0 | aU) === aU
        }
        class oE {
          constructor(UU, pU, aU, EU, cU) {
            this.methods = pU, this.tables = aU, this.prefabGenerator = EU, this.caveFreeCentre = cU, this.registration = void 0, this.prefabs = void 0, this.isWasteland = void 0, this.prefabs = null === aU.spec.overlays ? null : new QE(UU, pU, EU), this.isWasteland = aU.spec.UX.some((UU => "wasteland" in UU)), this.registration = new AU.c(UU, (() => pU.addFill(aU.spec)))
          }
          idNow() {
            return this.registration.idNow()
          }
          get isWhole() {
            return null !== this.prefabs
          }
          prefabValues(UU, pU, aU, EU) {
            var cU, XU;
            return null !== (cU = null === (XU = this.prefabs) || void 0 === XU ? void 0 : XU.columnValues(UU, pU, aU, EU)) && void 0 !== cU ? cU : null
          }
          out() {
            return this.methods.fillOut()
          }
          fill(UU, pU, aU, EU, cU) {
            var XU;
            const dU = UU.data;
            if (this.isWasteland || !(dU instanceof Uint16Array) || 32768 !== dU.length || 0 !== UU.offset || 1024 !== UU.stride[0] || 32 !== UU.stride[1] || 1 !== UU.stride[2] || !kE(pU, aU, EU)) return "none";
            const {
              methods: HU
            } = this, sU = this.registration.idNow(), hU = this.caveFreeCentre(pU, EU);
            let DU = HU.fillChunk(sU, pU, aU, EU, hU);
            if (DU === AU.s) {
              const UU = this.prefabValues(pU, EU, cU.chunkPrefabs, cU.fixedPointPrefabsForChunk),
                XU = xE(this.tables, pU, EU, cU, UU);
              if (null === XU || !HU.fillColumn(sU, pU, EU, hU, XU)) return "none";
              DU = HU.fillChunk(sU, pU, aU, EU, hU)
            }
            if (DU === AU.h) return [];
            const vU = DU === AU.m ? "base" : null !== (XU = this.specialBlocksOf(DU)) && void 0 !== XU ? XU : "none";
            return "none" !== vU && dU.set(HU.fillOut()), vU
          }
          specialBlocksOf(UU) {
            return UU === AU.h ? [] : (UU & AU.j) === AU.r ? this.lootChests(UU >> AU.n) : null
          }
          lootChests(UU) {
            if (0 === UU) return [];
            const pU = this.methods.fillChests(UU).slice();
            return Array.from({
              length: UU
            }, ((UU, aU) => {
              const [EU, cU, XU, dU] = pU.subarray(4 * aU);
              return {
                pos: [EU, cU, XU],
                ...this.prefabGenerator.lootChestData(EU, cU, XU, dU)
              }
            }))
          }
        }

        function gE(UU, pU, aU) {
          const EU = (0, AU.$)(),
            cU = null === EU || void 0 === EU ? void 0 : EU.fill;
          if (!AU.x || void 0 === cU) return null;
          const XU = UU();
          return null === XU ? null : new oE(EU, cU, XU, pU, aU)
        }

        function mE(UU, pU, aU) {
          const EU = [];
          let cU = 0;
          for (; cU < UU.length;) {
            if (cU + Uc > UU.length) return null;
            const XU = pU.prefabs[UU[cU]],
              dU = UU[cU + 6],
              HU = UU[cU + 7],
              sU = cU + Uc + dU + HU;
            if (void 0 === XU || dU !== XU.chestLocations.length || HU !== XU.spawnerBlockLocations.length || sU > UU.length) return null;
            const hU = XU.transformationsEnabled ? pU.rotationValues[UU[cU + 3]] : 0,
              DU = !!XU.transformationsEnabled && pU.mirrorValues[UU[cU + 4]];
            if (void 0 === hU || void 0 === DU) return null;
            const vU = [];
            for (let pU = 0; pU < dU; pU++) {
              const aU = wE(XU.chestLocations[pU].qualityDistribution, UU[cU + Uc + pU]);
              if (void 0 === aU) return null;
              vU.push(aU)
            }
            const AU = [];
            for (let pU = 0; pU < HU; pU++) {
              const aU = wE(XU.spawnerBlockLocations[pU].mobTypeDistribution, UU[cU + Uc + dU + pU]);
              if (void 0 === aU) return null;
              AU.push(aU)
            }
            const nU = EE(XU, UU[cU + 1], UU[cU + 2], hU, DU);
            EU.push(aU.prefabAtPoint(nU, hU, DU, UU[cU + 5], vU, AU)), cU = sU
          }
          return EU
        }

        function wE(UU, pU) {
          var aU;
          return null === (aU = UU.distribution[pU]) || void 0 === aU ? void 0 : aU.value
        }

        function OE(UU) {
          const pU = [];
          for (let aU = 0; aU + pc <= UU.length; aU += pc) pU.push({
            treeX: UU[aU],
            treeZ: UU[aU + 1],
            trunkBase: UU[aU + 2],
            height: UU[aU + 3],
            vineDir: UU[aU + 4],
            treeType: UU[aU + 5]
          });
          return pU
        }
        const Uc = 8,
          pc = 6;
        class ac {
          constructor(UU, pU, aU, EU, cU, XU) {
            this.methods = UU, this.terrain = pU, this.fill = aU, this.parts = EU, this.live = cU, this.prefabGenerator = XU
          }
          make(UU, pU, aU) {
            if (!kE(UU, pU, aU)) return null;
            const {
              methods: EU,
              parts: cU
            } = this, XU = cU.fixedPointPrefabTracker.fixedPointPrefabsForChunk(UU, aU);
            if (XU.length > AU.u) return null;
            const dU = this.fill.idNow();
            let HU = EU.makeChunk(this.terrain.idNow(), dU, UU, pU, aU, XU, cU.caveFreeCentre(UU, aU));
            if (HU === AU.e) {
              const cU = mE(EU.chunkPrefabs(), this.live, this.prefabGenerator),
                sU = null === cU ? null : this.fill.prefabValues(UU, aU, cU, XU);
              if (null === sU) return null;
              HU = EU.finishChunk(dU, UU, pU, aU, sU)
            }
            const sU = this.fill.specialBlocksOf(HU);
            return null === sU ? null : {
              blocks: this.fill.out(),
              specialBlocks: sU
            }
          }
        }

        function Ec(UU, pU, aU, EU) {
          var cU, XU;
          const dU = null === (cU = (0, AU.$)()) || void 0 === cU ? void 0 : cU.chunk,
            HU = null !== (XU = null === UU || void 0 === UU ? void 0 : UU.placement) && void 0 !== XU ? XU : null;
          return void 0 !== dU && null !== UU && UU.hasSurface && null !== HU && (HU.stages & AU.A) === AU.A && null !== pU && pU.isWhole ? new ac(dU, UU, pU, aU, HU.live, EU) : null
        }
        var cc = aU(67602);
        let Xc = null;
        class dc {
          constructor(UU, pU, aU, cU, dU, HU, sU, hU, DU, nU, MU) {
            var KU, VU, bU, CU, rU, TU, fU, qU, lU;
            if (this.vA = UU, this.hashChunkContents = DU, this.KX = MU, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSelector = void 0, this.fixedPointPrefabTracker = void 0, this.noWaterHeightmapGenerator = void 0, this.heightmapPerturb = void 0, this.waterBodyGenerator = void 0, this.needOutsideWaterDist = 15, this.mostRecentlyAccessedChunkColumnPos = [0, 0], this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = void 0, this.chunkFiller = void 0, this.surfaceGenerator = void 0, this.terrainParts = void 0, this.nativeColumnTerrain = void 0, this.nativePlacementLive = void 0, this.nativeChunks = void 0, this.cactusIds = void 0, !Xc) {
              const UU = dU ? 1750 : 125;
              Xc = new vU.d("chunk columns", UU, 4e4)
            }
            this.chunkColumnInfos = Xc.partition(), this.cactusIds = new Set([pU.Cactus.id, pU["Fat Cactus"].id]), this.caveGenerator = new WU(cU, UU, pU, null !== (KU = null === sU || void 0 === sU ? void 0 : sU.Yc.Lc) && void 0 !== KU ? KU : "Lava");
            const RU = new Bp(pU, cU, UU, null !== (VU = null === sU || void 0 === sU ? void 0 : sU.dX) && void 0 !== VU ? VU : [...zp, ...null !== (bU = null === hU || void 0 === hU ? void 0 : hU.MX) && void 0 !== bU ? bU : []]),
              FU = {
                vA: UU,
                blockMetadata: pU,
                worldGenerator: this,
                seed: cU,
                biomeOpts: {
                  oreGenerator: RU
                }
              },
              PU = null !== (CU = null === sU || void 0 === sU ? void 0 : sU.UX) && void 0 !== CU ? CU : null,
              IU = null !== (rU = null === hU || void 0 === hU ? void 0 : hU.buildBiomes) && void 0 !== rU ? rU : null,
              ZU = null !== PU ? (0, dp.h)(PU, FU) : null !== IU ? this.buildTerrainBiomes(IU, FU) : (0, dp.l)(FU);
            this.biomeSelector = new dp.e(this, RU, cU, UU, pU, ZU), this.treeGenerator = new nE(this, this.biomeSelector, UU, cU, pU), this.fixedPointPrefabTracker = new cp.c(HU, UU), this.prefabGenerator = new wa({
              seed: cU,
              vA: UU,
              blockMetadata: pU,
              itemMetadata: aU,
              typeSettings: {
                [XU.p.SURFACE]: {
                  densitySettings: {
                    [XU.l.MEDIUM]: {
                      minDistanceBetweenPrefabs: 100
                    },
                    [XU.l.HIGH]: {
                      minDistanceBetweenPrefabs: 50
                    },
                    [XU.l.VERY_HIGH]: {
                      minDistanceBetweenPrefabs: 25
                    }
                  }
                },
                [XU.p.UNDERGROUND]: {
                  densitySettings: {
                    [XU.l.MEDIUM]: {
                      minDistanceBetweenPrefabs: 80
                    },
                    [XU.l.HIGH]: null,
                    [XU.l.VERY_HIGH]: null
                  }
                }
              },
              prefabSize: this.prefabSize
            }), this.noWaterHeightmapGenerator = new VE.f((0, VE.g)(cU)), this.heightmapPerturb = new EU.j([{
              amplitude: 1,
              frequency: 1 / 14
            }, {
              amplitude: 5,
              frequency: 1 / 65
            }, {
              amplitude: 20,
              frequency: .004
            }], `${cU}HeightmapPerturb`);
            let xU = 0;
            for (const {
                amplitude: EU
              }
              of this.heightmapPerturb.customOctaves) xU += EU;
            this.waterBodyGenerator = new aa(this.biomeSelector, this.noWaterHeightmapGenerator, cU, UU, xU, this.needOutsideWaterDist, dU, null === (TU = null === sU || void 0 === sU ? void 0 : sU.uc) || void 0 === TU || TU), this.caveDecorationGenerator = new Pp(pU, UU, cU, null !== (fU = null === sU || void 0 === sU ? void 0 : sU.Yc.Gc) && void 0 !== fU ? fU : null), this.surfaceGenerator = new Np(UU, this.biomeSelector, cU, pU), this.chunkFiller = new KE(UU, this.biomeSelector, this.treeGenerator, this.prefabGenerator, pU, RU, cU, nU), this.terrainParts = {
              vA: UU,
              biomeSelector: this.biomeSelector,
              caveGenerator: this.caveGenerator,
              fixedPointPrefabTracker: this.fixedPointPrefabTracker,
              closestBiomesForChunk: (UU, pU) => this.getClosestBiomesForChunk(UU, pU),
              heightmapGenerator: (UU, pU, aU) => new VE.c(UU, pU, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator, aU),
              caveFreeCentre: (pU, aU) => (0, cc.d)(pU, aU, UU, this.KX)
            };
            const zU = (0, AU.Z)((() => ZE(this)), this.caveGenerator.nativeCaves, (() => gp(this)), (() => Aa(this)));
            this.nativeColumnTerrain = null === zU ? null : new lE(zU, this.terrainParts), this.nativePlacementLive = null !== (qU = null === zU || void 0 === zU || null === (lU = zU.placement) || void 0 === lU ? void 0 : lU.live) && void 0 !== qU ? qU : null, this.chunkFiller.nativeFill = gE((() => yE(this)), this.prefabGenerator, this.terrainParts.caveFreeCentre), this.nativeChunks = Ec(zU, this.chunkFiller.nativeFill, this.terrainParts, this.prefabGenerator)
          }
          setCaveFreeStarts(UU) {
            this.KX = UU, this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = Xc.partition()
          }
          getChunk(UU, pU, aU, EU) {
            try {
              var cU;
              const {
                blocks: XU,
                specialBlocks: dU
              } = null !== (cU = this.nativeChunk(pU, aU, EU)) && void 0 !== cU ? cU : {
                blocks: UU.data,
                ...this.getChunkInternal(UU, pU, aU, EU)
              };
              return {
                hash: this.hashChunkContents(XU, JSON.stringify(dU)),
                specialBlocks: dU
              }
            } catch (XU) {
              return console.log(XU.stack), void console.error(XU.stack)
            }
          }
          getDistToLakeEdge(UU, pU, aU) {
            return this.waterBodyGenerator.getDistToScatteredLakeEdge(UU, pU, aU)
          }
          getOresForChunkColumn(UU, pU) {
            const aU = this.vA,
              EU = Math.floor(UU / aU) * aU,
              cU = Math.floor(pU / aU) * aU,
              XU = Math.floor(aU / 2);
            return this.getClosestBiomesForChunk(EU, cU).getOrGenerate(EU + XU, cU + XU)[0].biome.oreGenerator.getOreBlocksForChunk(EU, cU)
          }
          getGroundColumn(UU, pU) {
            const aU = Math.floor(UU / this.vA) * this.vA,
              EU = Math.floor(pU / this.vA) * this.vA,
              {
                heightmapVals: cU,
                caveHeightmapVals: dU,
                treesForChunk: HU,
                chunkPrefabs: sU,
                surface: hU
              } = this.getInfoForChunkColumn(aU, EU),
              DU = cU.get(UU, pU, XU.e.GroundHeight);
            return {
              Bc: DU,
              hasWater: cU.get(UU, pU, XU.e.WaterHeight) > DU,
              hasCaveOpening: WU.isInCave(UU, DU, pU, dU),
              isOccupied: HU.some((aU => {
                let {
                  treeX: EU,
                  treeZ: cU
                } = aU;
                return EU === UU && cU === pU
              })) || sU.some((aU => {
                let {
                  worldBox: EU
                } = aU;
                return EU.minX <= UU && UU <= EU.maxX && EU.minZ <= pU && pU <= EU.maxZ && EU.zc > DU
              })) || Np.hasFloraAt(hU, UU - aU, pU - EU, this.cactusIds)
            }
          }
          buildTerrainBiomes(UU, pU) {
            const aU = UU({
              ...pU,
              biomeAt: (UU, pU) => this.biomeSelector.getBiome(UU, pU).biome
            });
            if (0 === aU.length) throw new Error("A world-gen terrain must build at least one biome");
            const EU = new Map;
            for (const {
                biome: XU
              }
              of aU) {
              var cU;
              if ((null !== (cU = EU.get(XU.key)) && void 0 !== cU ? cU : XU) !== XU) throw new Error(`A world-gen terrain built two biomes keyed "${XU.key}"`);
              EU.set(XU.key, XU)
            }
            return [...aU]
          }
          getPrefabLootChests(UU, pU, aU, EU, cU) {
            const XU = new Map;
            for (const sU of this.prefabGenerator.getLootPrefabCentres(UU, pU, aU, EU, this.biomeSelector)) {
              var dU;
              if (void 0 !== cU && sU.prefab.name !== cU) continue;
              const UU = `${Math.floor(sU.x/this.vA)}|${Math.floor(sU.z/this.vA)}`,
                pU = null !== (dU = XU.get(UU)) && void 0 !== dU ? dU : [];
              pU.push(sU), XU.set(UU, pU)
            }
            const HU = [];
            for (const sU of XU.values()) {
              const UU = Math.floor(sU[0].x / this.vA) * this.vA,
                pU = Math.floor(sU[0].z / this.vA) * this.vA,
                {
                  mainBiomes: aU,
                  nearestFixedPrefabInfoForChunk: EU,
                  heightmapVals: cU,
                  caveHeightmapVals: XU
                } = this.getColumnTerrain(UU, pU),
                dU = this.prefabGenerator.getPrefabsForChunk(UU, pU, cU, aU, XU, EU, this.biomeSelector);
              for (const hU of dU) {
                if (!sU.some((UU => UU.x === hU.centreX && UU.z === hU.centreZ && UU.prefab === hU.prefab))) continue;
                const UU = null !== hU.prefab.undergroundYInterval;
                for (const {
                    x: pU,
                    y: aU,
                    z: EU
                  }
                  of hU.chestLocationToQuality.entries()) HU.push({
                  x: pU,
                  y: aU,
                  z: EU,
                  underground: UU,
                  Fc: hU.prefab.name
                })
              }
            }
            return HU
          }
          nativeChunk(UU, pU, aU) {
            return null === this.nativeChunks || void 0 !== this.chunkColumnInfos.get(UU, aU) ? null : this.nativeChunks.make(UU, pU, aU)
          }
          getChunkInternal(UU, pU, aU, EU) {
            return this.chunkFiller.fillChunk(UU, pU, aU, EU, this.getInfoForChunkColumn(pU, EU))
          }
          getInfoForChunkColumn(UU, pU) {
            var aU, EU, cU;
            if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === UU && this.mostRecentlyAccessedChunkColumnPos[1] === pU) return this.mostRecentlyAccessedChunkColumn;
            const XU = this.chunkColumnInfos.get(UU, pU);
            if (XU) return this.mostRecentlyAccessedChunkColumnPos[0] = UU, this.mostRecentlyAccessedChunkColumnPos[1] = pU, this.mostRecentlyAccessedChunkColumn = XU, XU;
            const dU = this.getColumnTerrain(UU, pU),
              {
                mainBiomes: HU,
                nearestFixedPrefabInfoForChunk: sU,
                fixedPointPrefabsForChunk: hU,
                heightmapVals: DU,
                caveHeightmapVals: vU,
                native: AU
              } = dU,
              nU = null !== AU && void 0 !== AU && AU.prefabs && null !== this.nativePlacementLive ? mE(AU.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
              MU = null !== nU && void 0 !== nU ? nU : this.prefabGenerator.getPrefabsForChunk(UU, pU, DU, HU, vU, sU, this.biomeSelector),
              KU = null !== AU && void 0 !== AU && AU.trees ? OE(AU.trees) : this.treeGenerator.getTreesForChunk(UU, pU, DU, HU, vU, MU, sU);
            let VU = null !== (aU = null === AU || void 0 === AU ? void 0 : AU.dX) && void 0 !== aU ? aU : null;
            if (null === VU) {
              VU = HU.biome(UU + Math.floor(this.vA / 2), pU + Math.floor(this.vA / 2)).oreGenerator.getOreBlocksForChunk(UU, pU)
            }
            const bU = null !== (EU = null === AU || void 0 === AU ? void 0 : AU.Gc) && void 0 !== EU ? EU : this.caveDecorationGenerator.getDecorationsForChunkColumn(UU, pU, DU, vU),
              CU = dU.biomeInfos(),
              rU = null !== (cU = null === AU || void 0 === AU ? void 0 : AU.surface) && void 0 !== cU ? cU : this.surfaceGenerator.getInfoForChunkColumn(UU, pU, DU, vU, CU, sU),
              TU = {
                biomeInfos: CU,
                heightmapVals: DU.viewJustInnerChunk(),
                caveHeightmapVals: vU.viewJustInnerChunk(),
                treesForChunk: KU,
                chunkPrefabs: MU,
                chunkOres: VU,
                fixedPointPrefabsForChunk: hU,
                caveDecorations: bU,
                surface: rU
              };
            return this.mostRecentlyAccessedChunkColumnPos[0] = UU, this.mostRecentlyAccessedChunkColumnPos[1] = pU, this.mostRecentlyAccessedChunkColumn = TU, this.chunkColumnInfos.set(UU, pU, TU), TU
          }
          getColumnTerrain(UU, pU) {
            var aU, EU;
            return null !== (aU = null === (EU = this.nativeColumnTerrain) || void 0 === EU ? void 0 : EU.make(UU, pU)) && void 0 !== aU ? aU : CE(this.terrainParts, UU, pU)
          }
          getClosestBiomesForChunk(UU, pU) {
            return EU.r.create(this.vA, [UU, pU], this.biomeSelector)
          }
        }
      },
      67602: (UU, pU, aU) => {
        aU.d(pU, {
          d: () => dU,
          g: () => HU
        });
        const EU = 50,
          cU = {
            x: 0,
            z: 0
          };

        function XU(UU) {
          return 1e3 * Math.round((UU - 300) / 1e3) + 300
        }

        function dU(UU, pU, aU, EU) {
          const dU = UU + aU / 2,
            HU = pU + aU / 2,
            sU = Math.max(Math.abs(dU), Math.abs(HU));
          if (null === EU) {
            if (sU < 5e3) return cU;
            const UU = XU(dU),
              pU = XU(HU);
            return Math.max(Math.abs(UU), Math.abs(pU)) > 1e4 ? {
              x: UU,
              z: pU
            } : null
          }
          let hU = cU,
            DU = sU;
          for (const cU of EU) {
            const UU = Math.max(Math.abs(cU.x - dU), Math.abs(cU.z - HU));
            UU < DU && (hU = cU, DU = UU)
          }
          return hU
        }

        function HU(UU, pU, aU) {
          return null !== UU && Math.abs(pU - UU.x) < EU && Math.abs(aU - UU.z) < EU
        }
      },
      67490: (UU, pU, aU) => {
        aU.d(pU, {
          c: () => XU,
          e: () => dU,
          h: () => HU
        });
        var EU = aU(67498),
          cU = aU(67507);

        function XU(UU) {
          return "number" === typeof UU ? UU : null
        }

        function dU(UU) {
          if (!(UU instanceof cU.j) || UU.getOctaves !== cU.j.prototype.getOctaves) return null;
          const pU = [],
            aU = [],
            EU = [],
            dU = UU.customOctaves;
          for (let cU = 0; cU < dU.length; cU++) {
            const HU = XU(dU[cU].amplitude),
              sU = XU(dU[cU].frequency);
            if (null === HU || null === sU) return null;
            pU.push(`${UU.seed}${cU}`), aU.push(HU), EU.push(sU)
          }
          return {
            seeds: pU,
            amplitudes: aU,
            frequencies: EU
          }
        }

        function HU(UU) {
          if (UU.constructor !== EU.c || UU.useJitteredGrid || null !== UU.variableDensitySettings || !UU.useKthClosestPoint || "string" !== typeof UU.seed) return null;
          const pU = XU(UU.gridSize - (UU.customCellGap || UU.minDist)),
            aU = XU(UU.gridSize),
            cU = XU(UU.minDist);
          return null === pU || null === aU || null === cU ? null : {
            seed: UU.seed,
            gridSize: aU,
            minDistance: cU,
            shapeSize: pU
          }
        }
      },
      67485: (UU, pU, aU) => {
        aU.d(pU, {
          c: () => dU,
          e: () => hU,
          g: () => vU,
          j: () => AU,
          n: () => nU
        });
        var EU = aU(67490);
        const cU = ["dustFlats", "scorchedMesa", "shatteredHighlands", "ruinFields", "saltFlats", "survivorGrove"],
          XU = ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore", "Dead Bush", "Dry Fat Cactus", "Bone Block", "Grass", "Tall Grass", "Tall Grass|Top"],
          dU = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"],
          HU = 65535;

        function sU(UU) {
          return Number.isInteger(UU) && UU >= 0 && UU <= HU
        }

        function hU(UU) {
          return null !== UU.wastelandTables()
        }

        function DU(UU) {
          const pU = [];
          for (const aU of UU) {
            const UU = (0, EU.e)(aU);
            if (null === UU) return null;
            pU.push(UU)
          }
          return pU
        }

        function vU(UU, pU) {
          const aU = cU.indexOf(pU.look),
            XU = DU(pU.heights),
            {
              lowsoilBlockType: dU,
              strataDepth: HU
            } = UU,
            hU = (0, EU.c)(pU.canyonCut),
            vU = (0, EU.c)(pU.outcropChance);
          return -1 !== aU && null !== XU && null !== hU && null !== vU && sU(dU) && sU(HU) ? {
            look: aU,
            heights: XU,
            canyonCut: hU,
            outcropChance: vU,
            lowsoil: dU,
            strataDepth: HU
          } : null
        }

        function AU(UU) {
          let {
            floraSalt: pU,
            floraChances: aU,
            outcropChance: cU
          } = UU;
          const XU = dU.map((UU => {
            var pU;
            return null !== (pU = aU[UU]) && void 0 !== pU ? pU : 0
          }));
          return [pU, cU, ...XU].map(EU.c).includes(null) ? null : {
            salt: 0 | pU,
            chances: XU,
            outcropChance: cU
          }
        }

        function nU(UU, pU) {
          const aU = DU([UU.globalHeight, UU.canyon, UU.canyonWarp, UU.canyonMask, UU.patch, UU.fine]),
            cU = XU.map((UU => {
              var aU;
              return null === (aU = pU[UU]) || void 0 === aU ? void 0 : aU.id
            }));
          if (null === (0, EU.c)(UU.salt) || null === aU || !cU.every(sU)) return null;
          const [dU, HU, hU, vU, AU, nU] = aU;
          return {
            salt: 0 | UU.salt,
            globalHeight: dU,
            canyon: HU,
            canyonWarp: hU,
            canyonMask: vU,
            patch: AU,
            fine: nU,
            blocks: cU
          }
        }
      },
      67515: (UU, pU, aU) => {
        aU.d(pU, {
          $: () => WU,
          A: () => DU,
          C: () => HU,
          D: () => sU,
          F: () => hU,
          I: () => XU,
          M: () => cU,
          Q: () => dU,
          R: () => PU,
          T: () => zU,
          W: () => RU,
          Z: () => ZU,
          ab: () => fU,
          c: () => qU,
          e: () => bU,
          h: () => KU,
          j: () => rU,
          m: () => VU,
          n: () => CU,
          r: () => nU,
          s: () => MU,
          u: () => EU,
          x: () => AU,
          y: () => vU
        });
        const EU = 16,
          cU = 1,
          XU = 2,
          dU = 4,
          HU = cU | XU | dU,
          sU = 8,
          hU = 16,
          DU = sU | hU,
          vU = !0,
          AU = !0,
          nU = 1,
          MU = 2,
          KU = 4,
          VU = 5,
          bU = 6,
          CU = 8,
          rU = (1 << CU) - 1;
        let TU = null;

        function fU(UU, pU) {
          const aU = TU;
          TU = UU;
          try {
            return pU()
          } finally {
            TU = aU
          }
        }

        function WU() {
          return TU
        }
        class qU {
          constructor(UU, pU) {
            this.backend = UU, this.add = pU, this.id = 0, this.generation = 0, this.register()
          }
          idNow() {
            return this.generation !== this.backend.generation.value && this.register(), this.id
          }
          register() {
            const UU = this.backend.generation.value;
            this.id = this.add(), this.generation = UU
          }
        }
        class lU {
          constructor(UU, pU, aU, EU, cU) {
            this.backend = UU, this.registration = void 0, this.registration = new qU(UU, (() => void 0 === cU ? UU.addOctaves(pU, aU, EU) : UU.addThreshold(pU, aU, EU, cU.remaining, cU.low, cU.high)))
          }
          getOctaves(UU, pU) {
            return this.backend.octaves(this.registration.idNow(), UU, pU)
          }
        }

        function RU(UU, pU, aU) {
          const EU = TU;
          if (null === EU) return null;
          const cU = pU.map(((pU, aU) => `${UU}${aU}`)),
            XU = pU.map((UU => {
              let {
                amplitude: pU
              } = UU;
              return pU
            })),
            dU = pU.map((UU => {
              let {
                frequency: pU
              } = UU;
              return pU
            }));
          return new lU(EU, cU, XU, dU, aU)
        }
        class FU {
          constructor(UU, pU) {
            this.backend = UU, this.registration = void 0, this.registration = new qU(UU, (() => UU.addCaves(pU)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(UU, pU, aU) {
            return this.backend.cavesChunk(this.registration.idNow(), UU, pU, aU)
          }
          column(UU, pU, aU, EU) {
            return this.backend.cavesColumn(this.registration.idNow(), UU, pU, aU, EU)
          }
        }

        function PU(UU) {
          return null === TU ? null : new FU(TU, UU)
        }
        class IU {
          constructor(UU, pU, aU, EU, cU) {
            this.backend = UU, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== EU, this.placement = cU, this.registration = new qU(UU, (() => UU.addTerrain(pU, null === aU ? null : aU.idNow(), EU, null === cU ? null : cU.spec)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(UU, pU, aU, EU) {
            return this.backend.terrainChunk(this.registration.idNow(), UU, pU, aU, EU)
          }
          column(UU, pU, aU, EU, cU, XU) {
            return this.backend.terrainColumn(this.registration.idNow(), UU, pU, aU, EU, cU, XU)
          }
          surface(UU, pU, aU) {
            return this.backend.terrainSurface(this.registration.idNow(), UU, pU, aU)
          }
        }

        function ZU(UU, pU, aU, EU) {
          const cU = TU;
          if (null === cU) return null;
          const XU = UU();
          return null === XU ? null : new IU(cU, XU, pU, null === pU ? null : aU(), null === pU ? null : EU())
        }
        class xU {
          constructor(UU, pU) {
            this.backend = UU, this.registration = void 0, this.registration = new qU(UU, (() => UU.addLoot(pU)))
          }
          chest(UU, pU, aU, EU) {
            return this.backend.lootChest(this.registration.idNow(), UU, pU, aU, EU)
          }
        }

        function zU(UU) {
          const pU = TU;
          if (null === pU) return null;
          const aU = UU();
          return null === aU ? null : new xU(pU, aU)
        }
      },
      67507: (UU, pU, aU) => {
        aU.d(pU, {
          e: () => tU,
          g: () => ZU,
          j: () => PU,
          l: () => IU,
          n: () => YU,
          q: () => iU,
          r: () => uU,
          t: () => lU,
          v: () => qU,
          w: () => FU,
          A: () => rU,
          C: () => RU,
          F: () => WU,
          J: () => fU
        });
        var EU = aU(67459),
          cU = aU.n(EU);
        const XU = .5 * (Math.sqrt(3) - 1),
          dU = (3 - Math.sqrt(3)) / 6,
          HU = 1 / 3,
          sU = 1 / 6,
          hU = (Math.sqrt(5) - 1) / 4,
          DU = (5 - Math.sqrt(5)) / 20,
          vU = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
          AU = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
        const nU = class {
          constructor() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
            const pU = "function" == typeof UU ? UU : KU(UU);
            this.p = MU(pU), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
            for (let aU = 0; aU < 512; aU++) this.perm[aU] = this.p[255 & aU], this.permMod12[aU] = this.perm[aU] % 12
          }
          noise2D(UU, pU) {
            const aU = this.permMod12,
              EU = this.perm;
            let cU = 0,
              HU = 0,
              sU = 0;
            const hU = (UU + pU) * XU,
              DU = Math.floor(UU + hU),
              AU = Math.floor(pU + hU),
              nU = (DU + AU) * dU,
              MU = UU - (DU - nU),
              KU = pU - (AU - nU);
            let VU, bU;
            MU > KU ? (VU = 1, bU = 0) : (VU = 0, bU = 1);
            const CU = MU - VU + dU,
              rU = KU - bU + dU,
              TU = MU - 1 + 2 * dU,
              fU = KU - 1 + 2 * dU,
              WU = 255 & DU,
              qU = 255 & AU;
            let lU = .5 - MU * MU - KU * KU;
            if (lU >= 0) {
              const UU = 3 * aU[WU + EU[qU]];
              lU *= lU, cU = lU * lU * (vU[UU] * MU + vU[UU + 1] * KU)
            }
            let RU = .5 - CU * CU - rU * rU;
            if (RU >= 0) {
              const UU = 3 * aU[WU + VU + EU[qU + bU]];
              RU *= RU, HU = RU * RU * (vU[UU] * CU + vU[UU + 1] * rU)
            }
            let FU = .5 - TU * TU - fU * fU;
            if (FU >= 0) {
              const UU = 3 * aU[WU + 1 + EU[qU + 1]];
              FU *= FU, sU = FU * FU * (vU[UU] * TU + vU[UU + 1] * fU)
            }
            return 70 * (cU + HU + sU)
          }
          noise3D(UU, pU, aU) {
            const EU = this.permMod12,
              cU = this.perm;
            let XU, dU, hU, DU;
            const AU = (UU + pU + aU) * HU,
              nU = Math.floor(UU + AU),
              MU = Math.floor(pU + AU),
              KU = Math.floor(aU + AU),
              VU = (nU + MU + KU) * sU,
              bU = UU - (nU - VU),
              CU = pU - (MU - VU),
              rU = aU - (KU - VU);
            let TU, fU, WU, qU, lU, RU;
            bU >= CU ? CU >= rU ? (TU = 1, fU = 0, WU = 0, qU = 1, lU = 1, RU = 0) : bU >= rU ? (TU = 1, fU = 0, WU = 0, qU = 1, lU = 0, RU = 1) : (TU = 0, fU = 0, WU = 1, qU = 1, lU = 0, RU = 1) : CU < rU ? (TU = 0, fU = 0, WU = 1, qU = 0, lU = 1, RU = 1) : bU < rU ? (TU = 0, fU = 1, WU = 0, qU = 0, lU = 1, RU = 1) : (TU = 0, fU = 1, WU = 0, qU = 1, lU = 1, RU = 0);
            const FU = bU - TU + sU,
              PU = CU - fU + sU,
              IU = rU - WU + sU,
              ZU = bU - qU + 2 * sU,
              xU = CU - lU + 2 * sU,
              zU = rU - RU + 2 * sU,
              BU = bU - 1 + .5,
              uU = CU - 1 + .5,
              YU = rU - 1 + .5,
              NU = 255 & nU,
              LU = 255 & MU,
              GU = 255 & KU;
            let SU = .6 - bU * bU - CU * CU - rU * rU;
            if (SU < 0) XU = 0;
            else {
              const UU = 3 * EU[NU + cU[LU + cU[GU]]];
              SU *= SU, XU = SU * SU * (vU[UU] * bU + vU[UU + 1] * CU + vU[UU + 2] * rU)
            }
            let iU = .6 - FU * FU - PU * PU - IU * IU;
            if (iU < 0) dU = 0;
            else {
              const UU = 3 * EU[NU + TU + cU[LU + fU + cU[GU + WU]]];
              iU *= iU, dU = iU * iU * (vU[UU] * FU + vU[UU + 1] * PU + vU[UU + 2] * IU)
            }
            let jU = .6 - ZU * ZU - xU * xU - zU * zU;
            if (jU < 0) hU = 0;
            else {
              const UU = 3 * EU[NU + qU + cU[LU + lU + cU[GU + RU]]];
              jU *= jU, hU = jU * jU * (vU[UU] * ZU + vU[UU + 1] * xU + vU[UU + 2] * zU)
            }
            let eU = .6 - BU * BU - uU * uU - YU * YU;
            if (eU < 0) DU = 0;
            else {
              const UU = 3 * EU[NU + 1 + cU[LU + 1 + cU[GU + 1]]];
              eU *= eU, DU = eU * eU * (vU[UU] * BU + vU[UU + 1] * uU + vU[UU + 2] * YU)
            }
            return 32 * (XU + dU + hU + DU)
          }
          noise4D(UU, pU, aU, EU) {
            const cU = this.perm;
            let XU, dU, HU, sU, vU;
            const nU = (UU + pU + aU + EU) * hU,
              MU = Math.floor(UU + nU),
              KU = Math.floor(pU + nU),
              VU = Math.floor(aU + nU),
              bU = Math.floor(EU + nU),
              CU = (MU + KU + VU + bU) * DU,
              rU = UU - (MU - CU),
              TU = pU - (KU - CU),
              fU = aU - (VU - CU),
              WU = EU - (bU - CU);
            let qU = 0,
              lU = 0,
              RU = 0,
              FU = 0;
            rU > TU ? qU++ : lU++, rU > fU ? qU++ : RU++, rU > WU ? qU++ : FU++, TU > fU ? lU++ : RU++, TU > WU ? lU++ : FU++, fU > WU ? RU++ : FU++;
            const PU = qU >= 3 ? 1 : 0,
              IU = lU >= 3 ? 1 : 0,
              ZU = RU >= 3 ? 1 : 0,
              xU = FU >= 3 ? 1 : 0,
              zU = qU >= 2 ? 1 : 0,
              BU = lU >= 2 ? 1 : 0,
              uU = RU >= 2 ? 1 : 0,
              YU = FU >= 2 ? 1 : 0,
              NU = qU >= 1 ? 1 : 0,
              LU = lU >= 1 ? 1 : 0,
              GU = RU >= 1 ? 1 : 0,
              SU = FU >= 1 ? 1 : 0,
              iU = rU - PU + DU,
              jU = TU - IU + DU,
              eU = fU - ZU + DU,
              QU = WU - xU + DU,
              tU = rU - zU + 2 * DU,
              JU = TU - BU + 2 * DU,
              yU = fU - uU + 2 * DU,
              kU = WU - YU + 2 * DU,
              oU = rU - NU + 3 * DU,
              gU = TU - LU + 3 * DU,
              mU = fU - GU + 3 * DU,
              wU = WU - SU + 3 * DU,
              OU = rU - 1 + 4 * DU,
              Up = TU - 1 + 4 * DU,
              pp = fU - 1 + 4 * DU,
              ap = WU - 1 + 4 * DU,
              Ep = 255 & MU,
              cp = 255 & KU,
              Xp = 255 & VU,
              dp = 255 & bU;
            let Hp = .6 - rU * rU - TU * TU - fU * fU - WU * WU;
            if (Hp < 0) XU = 0;
            else {
              const UU = cU[Ep + cU[cp + cU[Xp + cU[dp]]]] % 32 * 4;
              Hp *= Hp, XU = Hp * Hp * (AU[UU] * rU + AU[UU + 1] * TU + AU[UU + 2] * fU + AU[UU + 3] * WU)
            }
            let sp = .6 - iU * iU - jU * jU - eU * eU - QU * QU;
            if (sp < 0) dU = 0;
            else {
              const UU = cU[Ep + PU + cU[cp + IU + cU[Xp + ZU + cU[dp + xU]]]] % 32 * 4;
              sp *= sp, dU = sp * sp * (AU[UU] * iU + AU[UU + 1] * jU + AU[UU + 2] * eU + AU[UU + 3] * QU)
            }
            let hp = .6 - tU * tU - JU * JU - yU * yU - kU * kU;
            if (hp < 0) HU = 0;
            else {
              const UU = cU[Ep + zU + cU[cp + BU + cU[Xp + uU + cU[dp + YU]]]] % 32 * 4;
              hp *= hp, HU = hp * hp * (AU[UU] * tU + AU[UU + 1] * JU + AU[UU + 2] * yU + AU[UU + 3] * kU)
            }
            let Dp = .6 - oU * oU - gU * gU - mU * mU - wU * wU;
            if (Dp < 0) sU = 0;
            else {
              const UU = cU[Ep + NU + cU[cp + LU + cU[Xp + GU + cU[dp + SU]]]] % 32 * 4;
              Dp *= Dp, sU = Dp * Dp * (AU[UU] * oU + AU[UU + 1] * gU + AU[UU + 2] * mU + AU[UU + 3] * wU)
            }
            let vp = .6 - OU * OU - Up * Up - pp * pp - ap * ap;
            if (vp < 0) vU = 0;
            else {
              const UU = cU[Ep + 1 + cU[cp + 1 + cU[Xp + 1 + cU[dp + 1]]]] % 32 * 4;
              vp *= vp, vU = vp * vp * (AU[UU] * OU + AU[UU + 1] * Up + AU[UU + 2] * pp + AU[UU + 3] * ap)
            }
            return 27 * (XU + dU + HU + sU + vU)
          }
        };

        function MU(UU) {
          const pU = new Uint8Array(256);
          for (let aU = 0; aU < 256; aU++) pU[aU] = aU;
          for (let aU = 0; aU < 255; aU++) {
            const EU = aU + ~~(UU() * (256 - aU)),
              cU = pU[aU];
            pU[aU] = pU[EU], pU[EU] = cU
          }
          return pU
        }

        function KU(UU) {
          let pU = 0,
            aU = 0,
            EU = 0,
            cU = 1;
          const XU = VU();
          return pU = XU(" "), aU = XU(" "), EU = XU(" "), pU -= XU(UU), pU < 0 && (pU += 1), aU -= XU(UU), aU < 0 && (aU += 1), EU -= XU(UU), EU < 0 && (EU += 1),
            function() {
              const UU = 2091639 * pU + 2.3283064365386963e-10 * cU;
              return pU = aU, aU = EU, EU = UU - (cU = 0 | UU)
            }
        }

        function VU() {
          let UU = 4022871197;
          return function(pU) {
            pU = pU.toString();
            for (let aU = 0; aU < pU.length; aU++) {
              UU += pU.charCodeAt(aU);
              let EU = .02519603282416938 * UU;
              UU = EU >>> 0, EU -= UU, EU *= UU, UU = EU >>> 0, EU -= UU, UU += 4294967296 * EU
            }
            return 2.3283064365386963e-10 * (UU >>> 0)
          }
        }
        var bU = aU(67477),
          CU = aU(67515);

        function rU(UU, pU, aU) {
          return Math.abs(UU[0] - pU) + Math.abs(UU[1] - aU)
        }

        function TU(UU, pU) {
          const aU = UU[0] - pU[0],
            EU = UU[1] - pU[1];
          return aU * aU + EU * EU
        }

        function fU(UU, pU, aU) {
          const EU = UU[0] - pU,
            cU = UU[1] - aU;
          return EU * EU + cU * cU
        }

        function WU(UU, pU, aU) {
          const EU = UU[0] - pU,
            cU = UU[1] - aU;
          return Math.sqrt(EU * EU + cU * cU)
        }

        function qU(UU, pU, aU) {
          const EU = TU(pU, aU),
            cU = ((UU[0] - pU[0]) * (aU[0] - pU[0]) + (UU[1] - pU[1]) * (aU[1] - pU[1])) / EU;
          let XU, dU, HU;
          return cU < 0 ? (XU = pU[0], dU = pU[1], HU = 0) : cU > 1 ? (XU = aU[0], dU = aU[1], HU = 1) : (XU = pU[0] + cU * (aU[0] - pU[0]), dU = pU[1] + cU * (aU[1] - pU[1]), HU = cU), {
            bs: WU(UU, XU, dU),
            fracAlong: HU,
            lineSegmentLength: Math.sqrt(EU)
          }
        }

        function lU(UU, pU, aU) {
          const EU = TU(pU, aU),
            cU = ((UU[0] - pU[0]) * (aU[0] - pU[0]) + (UU[1] - pU[1]) * (aU[1] - pU[1])) / EU;
          return WU(UU, pU[0] + cU * (aU[0] - pU[0]), pU[1] + cU * (aU[1] - pU[1]))
        }

        function RU(UU) {
          if (Math.abs(UU[0]) < 1e-4) UU[0] = 0, UU[1] = 1;
          else {
            const pU = Math.sqrt(UU[0] * UU[0] + UU[1] * UU[1]);
            UU[0] = UU[0] / pU, UU[1] = UU[1] / pU
          }
        }

        function FU(UU) {
          let pU = 0;
          for (const {
              amplitude: aU
            }
            of UU.customOctaves) pU += aU;
          return pU
        }
        class PU {
          constructor(UU, pU) {
            if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== pU, "Seed must be defined"), this.customOctaves = UU, this.seed = pU, this.native = (0, CU.W)(pU, UU), null === this.native)
              for (let aU = 0; aU < UU.length; aU++) this._simplexes.push(new nU(`${pU}${aU}`))
          }
          maxMagnitude() {
            let UU = 1;
            for (const {
                amplitude: pU
              }
              of this.customOctaves) UU += Math.abs(pU);
            return UU
          }
          getOctaves(UU, pU) {
            if (null !== this.native) return this.native.getOctaves(UU, pU);
            let aU = 0;
            for (let EU = 0; EU < this.customOctaves.length; EU++) {
              const {
                amplitude: cU,
                frequency: XU
              } = this.customOctaves[EU];
              aU += this._simplexes[EU].noise2D(UU * XU, pU * XU) * cU
            }
            return aU
          }
        }
        class IU {
          constructor(UU, pU, aU) {
            this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== aU, "Seed must be defined"), this.customOctaves = UU, this.threshold = pU, this.remainingAmplitudes = new Array(UU.length);
            let EU = 0;
            for (let cU = this.remainingAmplitudes.length - 1; cU >= 0; cU--) EU += this.customOctaves[cU].amplitude, this.remainingAmplitudes[cU] = EU;
            if (this.native = (0, CU.W)(aU, UU, {
                remaining: this.remainingAmplitudes,
                low: pU.low,
                high: pU.high
              }), null === this.native)
              for (let cU = 0; cU < UU.length; cU++) this._simplexes.push(new nU(`${aU}${cU}`))
          }
          getOctaves(UU, pU) {
            if (null !== this.native) return this.native.getOctaves(UU, pU);
            let aU = 0;
            for (let EU = 0; EU < this.customOctaves.length; EU++) {
              if (aU - this.remainingAmplitudes[EU] > this.threshold.high || aU + this.remainingAmplitudes[EU] < this.threshold.low) return bU.e;
              const {
                amplitude: cU,
                frequency: XU
              } = this.customOctaves[EU];
              aU += this._simplexes[EU].noise2D(UU * XU, pU * XU) * cU
            }
            return aU
          }
        }
        class ZU {
          constructor(UU, pU) {
            let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(UU * UU);
            this.chunkBottomLeft = pU, this.array = void 0, this.array = cU()(aU, [UU, UU])
          }
          set(UU, pU, aU) {
            this.array.set(UU - this.chunkBottomLeft[0], pU - this.chunkBottomLeft[1], aU)
          }
          get(UU, pU) {
            return this.array.get(UU - this.chunkBottomLeft[0], pU - this.chunkBottomLeft[1])
          }
          int16DataAt(UU, pU) {
            return this.chunkBottomLeft[0] === UU && this.chunkBottomLeft[1] === pU ? this.array.data : null
          }
        }
        class xU {
          constructor(UU, pU, aU, EU) {
            let XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(UU * UU * aU * EU);
            if (this.chunkBottomLeft = pU, this.chunkTopRight = void 0, this.array = void 0, XU.length !== UU * UU * aU * EU) throw new Error(`Int16FourDArray data holds ${XU.length} values, not ${UU*UU*aU*EU}`);
            this.chunkTopRight = [this.chunkBottomLeft[0] + UU - 1, this.chunkBottomLeft[1] + UU - 1], this.array = cU()(XU, [UU, UU, aU, EU])
          }
          isInBounds(UU, pU) {
            return UU >= this.chunkBottomLeft[0] && UU <= this.chunkTopRight[0] && pU >= this.chunkBottomLeft[1] && pU <= this.chunkTopRight[1]
          }
          set(UU, pU, aU, EU, cU) {
            this.array.set(UU - this.chunkBottomLeft[0], pU - this.chunkBottomLeft[1], aU, EU, cU)
          }
          get(UU, pU, aU, EU) {
            return this.array.get(UU - this.chunkBottomLeft[0], pU - this.chunkBottomLeft[1], aU, EU)
          }
          int16DataAt(UU, pU) {
            return this.chunkBottomLeft[0] === UU && this.chunkBottomLeft[1] === pU ? this.array.data : null
          }
          fill(UU) {
            for (let pU = 0; pU < this.array.shape[0]; pU++)
              for (let aU = 0; aU < this.array.shape[1]; aU++)
                for (let EU = 0; EU < this.array.shape[2]; EU++)
                  for (let cU = 0; cU < this.array.shape[3]; cU++) this.array.set(pU, aU, EU, cU, UU)
          }
        }
        class zU {
          constructor(UU, pU, aU) {
            let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(UU * UU * aU);
            this.chunkBottomLeft = pU, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + UU - 1, this.chunkBottomLeft[1] + UU - 1], this.array = cU()(EU, [UU, UU, aU])
          }
          isInBounds(UU, pU) {
            return UU >= this.chunkBottomLeft[0] && UU <= this.chunkTopRight[0] && pU >= this.chunkBottomLeft[1] && pU <= this.chunkTopRight[1]
          }
          set(UU, pU, aU, EU) {
            this.array.set(UU - this.chunkBottomLeft[0], pU - this.chunkBottomLeft[1], aU, EU)
          }
          get(UU, pU, aU) {
            return this.array.get(UU - this.chunkBottomLeft[0], pU - this.chunkBottomLeft[1], aU)
          }
          int16DataAt(UU, pU) {
            return this.chunkBottomLeft[0] === UU && this.chunkBottomLeft[1] === pU ? this.array.data : null
          }
        }
        class BU {
          constructor(UU, pU) {
            let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.chunkBottomLeft = pU, this.needOutsideChunkDist = aU, this.chunkTopRight = void 0, this.array = void 0;
            const EU = UU + 2 * aU,
              XU = new Array(EU * EU);
            this.chunkTopRight = [this.chunkBottomLeft[0] + UU - 1, this.chunkBottomLeft[1] + UU - 1], this.array = cU()(XU, [EU, EU])
          }
          isInBounds(UU, pU) {
            return UU >= this.chunkBottomLeft[0] && UU <= this.chunkTopRight[0] && pU >= this.chunkBottomLeft[1] && pU <= this.chunkTopRight[1]
          }
          set(UU, pU, aU) {
            this.array.set(UU - this.chunkBottomLeft[0] + this.needOutsideChunkDist, pU - this.chunkBottomLeft[1] + this.needOutsideChunkDist, aU)
          }
          get(UU, pU) {
            return this.array.get(UU - this.chunkBottomLeft[0] + this.needOutsideChunkDist, pU - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
          }
        }
        class uU {
          constructor(UU, pU) {
            this.innerContiguousArray = UU, this.generator = pU, this.outerSparseArray = []
          }
          static create(UU, pU, aU) {
            const EU = new BU(UU, pU);
            for (let cU = pU[0]; cU < pU[0] + UU; cU++)
              for (let XU = pU[1]; XU < pU[1] + UU; XU++) {
                const UU = aU.generate(cU, XU);
                EU.set(cU, XU, UU)
              }
            return new uU(EU, aU)
          }
          getOrGenerate(UU, pU) {
            var aU;
            if (this.innerContiguousArray.isInBounds(UU, pU)) return this.innerContiguousArray.get(UU, pU);
            let EU = null === (aU = this.outerSparseArray[UU]) || void 0 === aU ? void 0 : aU[pU];
            return void 0 !== EU || (EU = this.generator.generate(UU, pU), this.outerSparseArray[UU] || (this.outerSparseArray[UU] = []), this.outerSparseArray[UU][pU] = EU), EU
          }
        }
        class YU {
          constructor(UU) {
            this.generator = UU, this.cache = new Map
          }
          getOrGenerate(UU, pU) {
            let aU = this.cache.get(UU);
            if (void 0 !== aU) {
              const UU = aU.get(pU);
              if (void 0 !== UU) return UU
            } else aU = new Map, this.cache.set(UU, aU);
            const EU = this.generator.generate(UU, pU);
            return aU.set(pU, EU), EU
          }
        }
        class NU {
          constructor() {
            this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
          }
          get(UU, pU) {
            if (UU !== this.lastX || pU !== this.lastZ) {
              var aU;
              const EU = null === (aU = this.columns[UU]) || void 0 === aU ? void 0 : aU[pU];
              if (void 0 === EU) return;
              this.keep(UU, pU, EU)
            }
            return this.lastColumn
          }
          getOrCreate(UU, pU) {
            return UU === this.lastX && pU === this.lastZ || this.keep(UU, pU, (this.columns[UU] ??= [])[pU] ??= []), this.lastColumn
          }
          keep(UU, pU, aU) {
            this.lastX = UU, this.lastZ = pU, this.lastColumn = aU
          }
        }
        class LU {
          constructor() {
            this.columns = new NU
          }
          get(UU, pU, aU) {
            var EU;
            return null === (EU = this.columns.get(UU, pU)) || void 0 === EU ? void 0 : EU[aU]
          }
          set(UU, pU, aU, EU) {
            this.columns.getOrCreate(UU, pU)[aU] = EU
          }
        }
        class GU {
          constructor(UU, pU) {
            this.outerSparseArray = UU, this.innerContiguousArray = pU
          }
          get(UU, pU, aU) {
            if (this.innerContiguousArray.isInBounds(UU, pU)) return this.innerContiguousArray.get(UU, pU, aU);
            const EU = this.outerSparseArray.get(UU, pU, aU);
            if (void 0 === EU) throw new Error(`Number not found for x=${UU}, z=${pU}, thirdIndex=${aU}`);
            return EU
          }
          int16DataAt(UU, pU) {
            return this.innerContiguousArray.int16DataAt(UU, pU)
          }
        }
        const SU = new class {
          get(UU, pU, aU) {}
        };
        class iU {
          constructor(UU, pU) {
            this.innerContiguousArray = UU, this.generator = pU, this.outerSparseArray = new LU
          }
          static create(UU, pU, aU, EU) {
            const cU = new zU(UU, pU, aU);
            for (let XU = pU[0]; XU < pU[0] + UU; XU++)
              for (let aU = pU[1]; aU < pU[1] + UU; aU++) EU.generateAndSet(XU, aU, cU);
            return new iU(cU, EU)
          }
          static fromInner(UU, pU, aU, EU, cU) {
            return new iU(new zU(pU, aU, EU, UU), cU)
          }
          getOrGenerate(UU, pU, aU) {
            if (this.innerContiguousArray.isInBounds(UU, pU)) return this.innerContiguousArray.get(UU, pU, aU);
            {
              const EU = this.outerSparseArray.get(UU, pU, aU);
              if (void 0 !== EU) return EU
            }
            return this.generator.generateAndSet(UU, pU, this.outerSparseArray), this.outerSparseArray.get(UU, pU, aU)
          }
          viewJustInnerChunk() {
            return new GU(SU, this.innerContiguousArray)
          }
        }
        class jU {
          constructor() {
            this.columns = new NU
          }
          get(UU, pU, aU, EU) {
            var cU, XU;
            return null === (cU = this.columns.get(UU, pU)) || void 0 === cU || null === (XU = cU[aU]) || void 0 === XU ? void 0 : XU[EU]
          }
          set(UU, pU, aU, EU, cU) {
            const XU = this.columns.getOrCreate(UU, pU);
            XU[aU] || (XU[aU] = []), XU[aU][EU] = cU
          }
        }
        class eU {
          constructor(UU, pU) {
            this.outerSparseArray = UU, this.innerContiguousArray = pU
          }
          get(UU, pU, aU, EU) {
            if (this.innerContiguousArray.isInBounds(UU, pU)) return this.innerContiguousArray.get(UU, pU, aU, EU);
            const cU = this.outerSparseArray.get(UU, pU, aU, EU);
            if (void 0 === cU) throw new Error(`Number not found for x=${UU}, z=${pU}, thirdIndex=${aU}, fourthIndex=${EU}`);
            return cU
          }
          int16DataAt(UU, pU) {
            return this.innerContiguousArray.int16DataAt(UU, pU)
          }
        }
        const QU = new class {
          get(UU, pU, aU, EU) {}
        };
        class tU {
          constructor(UU, pU) {
            this.innerContiguousArray = UU, this.generator = pU, this.outerSparseArray = new jU
          }
          static create(UU, pU, aU, EU, cU) {
            const XU = new xU(UU, pU, aU, EU);
            for (let dU = pU[0]; dU < pU[0] + UU; dU++)
              for (let aU = pU[1]; aU < pU[1] + UU; aU++) cU.generateAndSet(dU, aU, XU);
            return new tU(XU, cU)
          }
          static fromInner(UU, pU, aU, EU, cU, XU) {
            const dU = new xU(pU, aU, EU, cU, UU);
            return new tU(dU, XU)
          }
          getOrGenerate(UU, pU, aU, EU) {
            if (this.innerContiguousArray.isInBounds(UU, pU)) return this.innerContiguousArray.get(UU, pU, aU, EU);
            {
              const cU = this.outerSparseArray.get(UU, pU, aU, EU);
              if (void 0 !== cU) return cU
            }
            return this.generator.generateAndSet(UU, pU, this.outerSparseArray), this.outerSparseArray.get(UU, pU, aU, EU)
          }
          viewJustInnerChunk() {
            return new eU(QU, this.innerContiguousArray)
          }
        }
      },
      67477: (UU, pU, aU) => {
        aU.d(pU, {
          e: () => sU,
          h: () => dU,
          j: () => hU,
          m: () => XU,
          p: () => HU,
          t: () => cU,
          u: () => EU
        });
        const EU = {
            seaLevel: 0,
            bedrockLevel: -100
          },
          cU = -1e4,
          XU = 1e4,
          dU = 15,
          HU = -1e4,
          sU = -1e4,
          hU = 2
      },
      67571: (UU, pU, aU) => {
        aU.d(pU, {
          c: () => cU,
          e: () => EU,
          i: () => sU,
          l: () => HU,
          p: () => dU,
          r: () => XU
        });
        let EU = function(UU) {
            return UU[UU.GroundHeight = 0] = "GroundHeight", UU[UU.WaterHeight = 1] = "WaterHeight", UU[UU.CavesAllowedBelowY = 2] = "CavesAllowedBelowY", UU[UU.IsLake = 3] = "IsLake", UU[UU.NumFields = 4] = "NumFields", UU
          }({}),
          cU = function(UU) {
            return UU[UU.FloorY = 0] = "FloorY", UU[UU.CeilingY = 1] = "CeilingY", UU[UU.NumFields = 2] = "NumFields", UU
          }({});
        const XU = ["Cave Golem", "Draugr Zombie", "Draugr Skeleton", "Frost Golem", "Frost Zombie", "Frost Skeleton", "Draugr Knight", "Draugr Huntress", "Magma Golem"];
        let dU = function(UU) {
            return UU[UU.SURFACE = 0] = "SURFACE", UU[UU.UNDERGROUND = 1] = "UNDERGROUND", UU
          }({}),
          HU = function(UU) {
            return UU[UU.HIGH = 0] = "HIGH", UU[UU.MEDIUM = 1] = "MEDIUM", UU[UU.VERY_HIGH = 2] = "VERY_HIGH", UU
          }({}),
          sU = function(UU) {
            return UU[UU.DistanceToNearestFixedPrefab = 0] = "DistanceToNearestFixedPrefab", UU[UU.HeightOfNearestFixedPrefab = 1] = "HeightOfNearestFixedPrefab", UU[UU.NumFields = 2] = "NumFields", UU
          }({})
      },
      4822: (UU, pU, aU) => {
        aU.d(pU, {
          e: () => sU,
          g: () => XU,
          j: () => EU,
          n: () => HU,
          o: () => dU,
          r: () => cU
        });
        class EU {
          constructor(UU) {
            this.a = void 0, this.reseed(UU)
          }
          reseed(UU) {
            let pU = 2166136261;
            for (let aU = 0; aU < UU.length; aU++) pU = Math.imul(pU ^ UU.charCodeAt(aU), 16777619);
            this.a = pU
          }
          next() {
            let UU = this.a += 1831565813;
            return UU = Math.imul(UU ^ UU >>> 15, 1 | UU), UU ^= UU + Math.imul(UU ^ UU >>> 7, 61 | UU), ((UU ^ UU >>> 14) >>> 0) / 4294967296
          }
        }

        function cU(UU, pU) {
          for (let aU = 0; aU < UU.length; aU++) {
            const EU = aU + Math.floor(pU.next() * (UU.length - aU));
            [UU[aU], UU[EU]] = [UU[EU], UU[aU]]
          }
          return UU
        }
        class XU {
          constructor(UU) {
            if (this.distribution = void 0, UU.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(UU)}`);
            const pU = new Set;
            let aU = 0;
            for (const cU of UU) {
              const EU = cU.value;
              if (pU.has(EU)) throw new Error(`Values must be unique: ${JSON.stringify(UU)}`);
              pU.add(EU);
              const XU = cU.weight;
              if (XU <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(UU)}`);
              aU += XU
            }
            let EU = 0;
            this.distribution = UU.map((UU => {
              let {
                weight: pU,
                value: cU
              } = UU;
              return EU += pU / aU, {
                cumulativeProbability: EU,
                value: cU
              }
            }))
          }
          sample(UU) {
            const pU = UU.next();
            for (const aU of this.distribution)
              if (pU < aU.cumulativeProbability) return aU.value;
            return this.distribution[this.distribution.length - 1].value
          }
        }
        class dU {
          constructor(UU, pU) {
            let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.offset = void 0, this.multiplier = void 0, UU > pU) throw new Error(`Min must be less than or equal to Max, but Min=${UU} and Max=${pU}`);
            aU ? (this.multiplier = UU - pU, this.offset = pU) : (this.multiplier = pU - UU, this.offset = UU)
          }
          sample(UU) {
            return UU.next() * this.multiplier + this.offset
          }
        }
        class HU {
          constructor(UU, pU) {
            let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new dU(UU, pU, aU), !Number.isInteger(UU) || !Number.isInteger(pU)) throw new Error(`Min and Max must be integers, but Min=${UU} and Max=${pU}`)
          }
          sample(UU) {
            const pU = this.uniformRealDistribution.sample(UU);
            return Math.floor(pU)
          }
        }
        class sU {
          constructor(UU) {
            this.probability = UU
          }
          sample(UU) {
            return UU.next() < this.probability
          }
        }
      },
      455: (UU, pU, aU) => {
        aU.d(pU, {
          D: () => KU,
          E: () => sU,
          I: () => hU,
          O: () => AU,
          b: () => HU,
          e: () => dU,
          h: () => cU,
          r: () => XU,
          u: () => nU,
          w: () => DU,
          z: () => MU
        });
        var EU = aU(463);
        const cU = 36;
        let XU = function(UU) {
            return UU[UU.Maple = 0] = "Maple", UU[UU.Pine = 1] = "Pine", UU[UU.Plum = 2] = "Plum", UU[UU.Cedar = 4] = "Cedar", UU[UU.Aspen = 5] = "Aspen", UU[UU.Jungle = 6] = "Jungle", UU[UU.Palm = 7] = "Palm", UU[UU.AutumnMaple = 8] = "AutumnMaple", UU[UU.Pear = 9] = "Pear", UU[UU.Cherry = 10] = "Cherry", UU[UU.Spectral = 11] = "Spectral", UU[UU.Mango = 12] = "Mango", UU[UU.AutumnAspen = 13] = "AutumnAspen", UU[UU.Dead = 14] = "Dead", UU[UU.FallenLog = 15] = "FallenLog", UU
          }({}),
          dU = function(UU) {
            return UU[UU.COMMON = 0] = "COMMON", UU[UU.UNCOMMON = 1] = "UNCOMMON", UU[UU.RARE = 2] = "RARE", UU[UU.EPIC = 3] = "EPIC", UU[UU.LEGENDARY = 4] = "LEGENDARY", UU
          }({}),
          HU = function(UU) {
            return UU[UU.PLAINS = 0] = "PLAINS", UU[UU.AUTUMN = 1] = "AUTUMN", UU[UU.OASIS = 2] = "OASIS", UU
          }({});

        function sU(UU) {
          return Boolean(UU.treeMinDist && UU.treeMinDist <= 10 && !UU.spectralTreeChance && !UU.pineTreeChance && !UU.jungleTreeChance && !UU.autumnMapleTreeChance)
        }

        function hU(UU) {
          return void 0 === UU || null === UU
        }
        const DU = 32,
          vU = 0 | Math.log2(DU);

        function AU(UU) {
          return UU >> vU
        }

        function nU(UU) {
          return UU << vU
        }

        function MU(UU) {
          return JSON.stringify(UU)
        }
        MU(new Array(cU).fill(null));
        EU.b, Number(atob("NQ==")), Number(atob("MTM="));

        function KU(UU, pU) {
          if ("Air" === UU) return 0;
          const aU = pU[UU];
          return null === aU || void 0 === aU ? void 0 : aU.id
        }
      },
      463: (UU, pU, aU) => {
        aU.d(pU, {
          b: () => EU
        });
        const EU = 901
      },
      765: UU => {
        function pU(UU) {
          var pU = new Error("Cannot find module '" + UU + "'");
          throw pU.code = "MODULE_NOT_FOUND", pU
        }
        pU.keys = () => [], pU.resolve = pU, pU.id = 765, UU.exports = pU
      }
    },
    pU = {};

  function aU(EU) {
    var cU = pU[EU];
    if (void 0 !== cU) return cU.exports;
    var XU = pU[EU] = {
      exports: {}
    };
    return UU[EU](XU, XU.exports, aU), XU.exports
  }
  aU.m = UU, aU.n = UU => {
    var pU = UU && UU.__esModule ? () => UU.default : () => UU;
    return aU.d(pU, {
      a: pU
    }), pU
  }, aU.d = (UU, pU) => {
    for (var EU in pU) aU.o(pU, EU) && !aU.o(UU, EU) && Object.defineProperty(UU, EU, {
      enumerable: !0,
      get: pU[EU]
    })
  }, aU.f = {}, aU.e = UU => Promise.all(Object.keys(aU.f).reduce(((pU, EU) => (aU.f[EU](UU, pU), pU)), [])), aU.u = UU => "static/js/emduab." + (97 === UU ? "worldgenTables" : UU) + "." + {
    97: "f7058672",
    101: "e1693535",
    102: "1ea0dfe4",
    103: "ac79f487",
    104: "9f2b62f9",
    105: "ecad64ac",
    106: "04ab251c"
  } [UU] + ".chunk.js", aU.miniCssF = UU => {}, aU.o = (UU, pU) => Object.prototype.hasOwnProperty.call(UU, pU), aU.r = UU => {
    "undefined" !== typeof Symbol && Symbol.toStringTag && Object.defineProperty(UU, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(UU, "__esModule", {
      value: !0
    })
  }, aU.j = 98, aU.p = "/", (() => {
    {
      var UU = aU.u,
        pU = aU.e,
        EU = {},
        cU = {},
        XU = function(UU) {
          return 500 * Math.pow(2, UU) * (.75 + .5 * Math.random())
        },
        dU = function(UU) {
          return (403 === UU.status || 429 === UU.status || UU.status >= 500) && UU.headers.has("cf-ray")
        },
        HU = aU.miniCssF;
      HU && (aU.miniCssF = function(UU) {
        return HU(UU) + (EU.hasOwnProperty(UU) ? "?" + EU[UU] : "")
      });
      var sU = {},
        hU = [],
        DU = null,
        vU = 0;

      function nU() {
        return "cache-bust=" + (vU = Math.max(Date.now(), vU + 1))
      }
      var AU = {};

      function MU(UU) {
        var pU = "cache-bust=" + Math.floor(Date.now() / 3e4);
        return AU[UU] === pU ? nU() : (AU[UU] = pU, pU)
      }

      function KU(UU) {
        return new Promise((function(pU) {
          setTimeout(pU, UU)
        }))
      }

      function VU(UU) {
        var pU = fetch(aU.p + UU + "?" + nU(), {
          method: "HEAD",
          cache: "no-store"
        }).then((function(UU) {
          return dU(UU) ? "refused" : UU.ok ? "served" : 404 === UU.status ? "gone" : "answered " + UU.status
        }), (function() {
          return "unanswered"
        }));
        return Promise.race([pU, KU(1e4).then((function() {
          return "unanswered"
        }))])
      }

      function bU(UU) {
        if (hU.push(UU), !DU) {
          var pU = Date.now(),
            aU = 0,
            EU = 0,
            cU = function() {
              var UU = Date.now() - pU;
              return KU(Math.min(Math.max(UU / 2, 5e3), 3e4) * (.75 + .5 * Math.random())).then((function() {
                return VU(hU[aU++ % hU.length])
              })).then((function(UU) {
                return EU = "unanswered" === UU ? EU + 1 : 0, ("refused" === UU || 1 === EU) && Date.now() - pU < 3e5 ? cU() : (hU = [], DU = null, UU)
              }))
            };
          DU = cU()
        }
        return DU
      }

      function CU(UU, pU) {
        var EU = [];
        return aU.f[UU] && aU.f[UU](pU, EU), Promise.all(EU)
      }

      function rU(pU, aU, cU) {
        var XU = pU + aU;
        if (sU[XU]) return sU[XU];
        var dU = "miniCss" === pU,
          hU = Date.now(),
          DU = 0,
          vU = !1,
          AU = function(cU) {
            var sU = dU ? HU(aU) : UU(aU);
            return VU(sU).then((function(UU) {
              var HU = ("refused" === UU || vU && "unanswered" === UU) && Date.now() - hU < 3e5;
              if (!HU && !("served" === UU && DU++ < 2)) throw cU.message = "Loading " + (dU ? "CSS " : "") + "chunk " + aU + " failed after 4 retries.\n(" + sU + ") " + UU, cU.request = sU, EU[aU] = nU(), cU;
              HU && (DU = 0, self.refusedChunks = (self.refusedChunks || 0) + (dU ? 0 : 1));
              var VU = hU + 3e5 - Date.now();
              return (HU ? Promise.race([bU(sU), KU(VU)]) : Promise.resolve()).then((function(UU) {
                return HU && (vU = "unanswered" !== UU), KU(1e3 + 2e3 * Math.random())
              })).then((function() {
                return HU && !dU && self.refusedChunks--, EU[aU] = MU(XU), CU(pU, aU).catch(AU)
              }))
            }))
          },
          rU = function() {
            delete sU[XU]
          };
        return sU[XU] = (cU ? Promise.reject(cU) : CU(pU, aU)).catch(AU), sU[XU].then(rU, rU), sU[XU]
      }

      function TU(UU, pU) {
        EU[UU] = nU(), setTimeout((function() {
          delete cU[UU]
        }), 0);
        var aU = "CSS_CHUNK_LOAD_FAILED" === pU.code,
          XU = rU("j", UU, aU ? void 0 : pU);
        return rU("miniCss", UU, aU ? pU : void 0).catch((function(UU) {
          XU.then((function() {
            "function" === typeof reportError ? reportError(UU) : console.error(UU)
          }), (function() {}))
        })), XU
      }
      aU.u = function(pU) {
        return UU(pU) + (EU.hasOwnProperty(pU) ? "?" + EU[pU] : "")
      }, aU.e = function(dU) {
        return pU(dU).catch((function(pU) {
          var HU = cU.hasOwnProperty(dU) ? cU[dU] : 4;
          if (HU < 1) {
            var sU = UU(dU);
            return pU.message = "Loading chunk " + dU + " failed after 4 retries.\n(" + sU + ")", pU.request = sU, TU(dU, pU)
          }
          return new Promise((function(UU) {
            var pU = 4 - HU + 1;
            setTimeout((function() {
              var pU = nU();
              EU[dU] = pU, cU[dU] = HU - 1, UU(aU.e(dU))
            }), XU(pU))
          }))
        }))
      }
    }
  })(), (() => {
    var UU = {
        98: 0
      },
      pU = pU => {
        var EU, cU, XU = pU.ids,
          dU = pU.modules,
          HU = pU.runtime,
          sU = 0;
        for (EU in dU) aU.o(dU, EU) && (aU.m[EU] = dU[EU]);
        for (HU && HU(aU); sU < XU.length; sU++) cU = XU[sU], aU.o(UU, cU) && UU[cU] && UU[cU][0](), UU[XU[sU]] = 0
      };
    aU.f.j = (EU, cU) => {
      var XU = aU.o(UU, EU) ? UU[EU] : void 0;
      if (0 !== XU)
        if (XU) cU.push(XU[1]);
        else {
          var dU = import("../../" + aU.u(EU)).then(pU, (pU => {
            throw 0 !== UU[EU] && (UU[EU] = void 0), pU
          }));
          dU = Promise.race([dU, new Promise((pU => XU = UU[EU] = [pU]))]);
          cU.push(XU[1] = dU)
        }
    }
  })();
  var EU = {};

  function cU(UU, pU, aU) {
    pU in UU || Object.defineProperty(UU, pU, {
      value: aU,
      writable: !0,
      configurable: !0
    })
  }

  function XU(UU) {
    const pU = Math.trunc(UU) || 0,
      aU = pU < 0 ? this.length + pU : pU;
    return aU < 0 || aU >= this.length ? void 0 : this[aU]
  }

  function dU(UU, pU) {
    for (let aU = this.length - 1; aU >= 0; aU--)
      if (UU.call(pU, this[aU], aU, this)) return aU;
    return -1
  }

  function HU(UU, pU) {
    const aU = dU.call(this, UU, pU);
    return -1 === aU ? void 0 : this[aU]
  }
  aU.r(EU), aU.d(EU, {
    tA: () => nU,
    JA: () => MU,
    yA: () => Ea,
    Za: () => KU,
    default: () => aa,
    initSync: () => pa,
    HE: () => VU,
    kA: () => bU,
    oA: () => CU,
    gA: () => rU,
    mA: () => TU,
    wA: () => fU,
    OA: () => WU,
    Un: () => qU,
    pn: () => lU,
    cn: () => RU,
    Xn: () => FU,
    dn: () => PU,
    Hn: () => IU,
    sn: () => ZU,
    hn: () => xU,
    Dn: () => zU,
    vn: () => BU,
    nn: () => uU,
    Mn: () => YU,
    Kn: () => NU,
    Vn: () => LU,
    bn: () => GU,
    Cn: () => SU,
    rn: () => iU,
    Tn: () => jU,
    Wn: () => eU,
    qn: () => QU,
    Rn: () => tU,
    Fn: () => JU,
    Pn: () => yU,
    Zn: () => kU,
    xn: () => oU,
    zn: () => gU,
    Bn: () => mU,
    un: () => wU,
    Yn: () => OU,
    Nn: () => Up,
    Ln: () => pp,
    Gn: () => ap,
    Sn: () => Ep,
    jn: () => cp,
    Qn: () => Xp,
    tn: () => dp,
    Jn: () => Hp,
    yn: () => sp,
    kn: () => hp,
    gn: () => Dp,
    mn: () => vp,
    pM: () => Ap,
    aM: () => np
  }), cU(Object, "hasOwn", ((UU, pU) => Object.prototype.hasOwnProperty.call(UU, pU)));
  const sU = Object.getPrototypeOf(Uint8Array.prototype);
  for (const lc of [Array.prototype, sU]) cU(lc, "at", XU), cU(lc, "findLast", HU), cU(lc, "findLastIndex", dU);
  cU(String.prototype, "at", XU), cU(String.prototype, "toWellFormed", (function() {
    return String(this).replace(/[\uD800-\uDFFF]/gu, "\ufffd")
  }));
  var hU = aU(67459),
    DU = aU.n(hU);

  function vU(UU) {
    return UU instanceof WebAssembly.RuntimeError ? /unreachable/i.test(UU.message) ? "unreachable" : /out of bounds/i.test(UU.message) ? "out_of_bounds" : "runtime_error" : (UU instanceof RangeError || UU instanceof Error && "InternalError" === UU.name) && /call stack|recursion/i.test(UU.message) ? "stack_overflow" : "js_error"
  }

  function AU(UU, pU, aU) {
    const EU = vU(UU);
    if ("unreachable" !== EU) return {
      kind: EU,
      panic: null,
      refusedBytes: 0
    };
    const cU = pU(),
      XU = aU();
    return {
      kind: EU,
      panic: XU > 0 ? null : cU,
      refusedBytes: XU
    }
  }
  class nU {
    __destroy_into_raw() {
      this.__wbg_generation !== Kp && bp("tA");
      const UU = this.__wbg_ptr;
      return this.__wbg_ptr = 0, Cp.unregister(this), UU
    }
    free() {
      if (this.__wbg_generation !== Kp) return void(this.__wbg_ptr = 0);
      const UU = this.__destroy_into_raw();
      mp.LHFS(UU, 0)
    }
    encode(UU) {
      this.__wbg_generation !== Kp && bp("tA");
      const pU = ip(UU, mp.X3lU, mp.a4nU),
        aU = wp;
      mp.DrXx(this.__wbg_ptr, pU, aU)
    }
    dM(UU) {
      this.__wbg_generation !== Kp && bp("tA");
      const pU = ip(UU, mp.X3lU, mp.a4nU),
        aU = wp;
      mp.GzYq(this.__wbg_ptr, pU, aU)
    }
    sM() {
      this.__wbg_generation !== Kp && bp("tA");
      return mp.CCjM(this.__wbg_ptr) >>> 0
    }
    constructor() {
      const UU = mp.Vz6f();
      return this.__wbg_ptr = UU, this.__wbg_generation = Kp, Cp.register(this, this.__wbg_ptr, this), this
    }
    hM() {
      this.__wbg_generation !== Kp && bp("tA");
      return mp.LB1d(this.__wbg_ptr) >>> 0
    }
    vM() {
      this.__wbg_generation !== Kp && bp("tA");
      return mp.Oh4g(this.__wbg_ptr) >>> 0
    }
    XM() {
      this.__wbg_generation !== Kp && bp("tA");
      return mp.F4L0(this.__wbg_ptr) >>> 0
    }
  }
  Symbol.dispose && (nU.prototype[Symbol.dispose] = nU.prototype.free);
  class MU {
    __destroy_into_raw() {
      this.__wbg_generation !== Kp && bp("JA");
      const UU = this.__wbg_ptr;
      return this.__wbg_ptr = 0, rp.unregister(this), UU
    }
    free() {
      if (this.__wbg_generation !== Kp) return void(this.__wbg_ptr = 0);
      const UU = this.__destroy_into_raw();
      mp.dg2V(UU, 0)
    }
    init(UU) {
      this.__wbg_generation !== Kp && bp("JA");
      return mp.Lhn9(this.__wbg_ptr, UU) >>> 0
    }
    nM(UU) {
      this.__wbg_generation !== Kp && bp("JA");
      return mp.x5tD(this.__wbg_ptr, UU) >>> 0
    }
    constructor(UU) {
      const pU = mp.uMev(void 0 === (aU = UU) || null === aU ? Number.MAX_SAFE_INTEGER : UU >>> 0);
      var aU;
      return this.__wbg_ptr = pU, this.__wbg_generation = Kp, rp.register(this, this.__wbg_ptr, this), this
    }
    VM() {
      this.__wbg_generation !== Kp && bp("JA");
      return mp.bjO3(this.__wbg_ptr) >>> 0
    }
    bM() {
      this.__wbg_generation !== Kp && bp("JA");
      return mp.k27q(this.__wbg_ptr) >>> 0
    }
    run(UU) {
      this.__wbg_generation !== Kp && bp("JA");
      return mp.iuxw(this.__wbg_ptr, UU) >>> 0
    }
  }

  function KU(UU, pU) {
    const aU = ip(UU, mp.X3lU, mp.a4nU),
      EU = wp,
      cU = mp.Sx1L(aU, EU, pU);
    if (cU[1]) throw ep(cU[0])
  }

  function VU() {
    mp.uCx8()
  }

  function bU() {
    return mp.OH81() >>> 0
  }

  function CU(UU) {
    return 0 !== mp.qf38(UU)
  }

  function rU(UU) {
    return 0 !== mp.HwON(UU)
  }

  function TU(UU) {
    mp.BT6I(UU)
  }

  function fU() {
    return mp.TtrK() >>> 0
  }

  function WU() {
    return mp.yOIs() >>> 0
  }

  function qU() {
    return 0 !== mp.mchS()
  }

  function lU() {
    return mp.fDjF() >>> 0
  }

  function RU() {
    let UU, pU;
    try {
      const aU = mp.CbOc();
      return UU = aU[0], pU = aU[1], Fp(aU[0], aU[1])
    } finally {
      mp.wkHT(UU, pU, 1)
    }
  }

  function FU(UU) {
    mp.GRdm(Tp(UU))
  }

  function PU(UU) {
    const pU = Np(UU, mp.X3lU),
      aU = wp;
    return mp.qJ3Q(pU, aU) >>> 0
  }

  function IU(UU, pU, aU) {
    return mp.xToP(UU, pU, aU) >>> 0
  }

  function ZU() {
    return mp.gwmv() >>> 0
  }

  function xU(UU, pU, aU, EU, cU) {
    return mp.Oqqq(UU, pU, aU, EU, cU) >>> 0
  }

  function zU() {
    return mp.gy3x() >>> 0
  }

  function BU() {
    return mp.TnIo() >>> 0
  }

  function uU(UU, pU, aU, EU, cU) {
    const XU = Lp(cU, mp.X3lU),
      dU = wp;
    return mp.TtL9(UU, pU, aU, EU, XU, dU) >>> 0
  }

  function YU(UU, pU, aU, EU, cU, XU, dU, HU) {
    return mp.gKZE(UU, pU, aU, EU, cU, XU, dU, HU) >>> 0
  }

  function NU() {
    return mp.MGyD() >>> 0
  }

  function LU() {
    return mp.IzRp() >>> 0
  }

  function GU(UU, pU) {
    const aU = Sp(UU, mp.X3lU),
      EU = wp,
      cU = Np(pU, mp.X3lU),
      XU = wp;
    return mp.cGMH(aU, EU, cU, XU) >>> 0
  }

  function SU() {
    return mp.vHqS() >>> 0
  }

  function iU(UU, pU, aU, EU, cU, XU) {
    return mp.p1Di(UU, pU, aU, EU, cU, XU) >>> 0
  }

  function jU(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU, MU, KU, VU, bU, CU, rU, TU) {
    const fU = Np(EU, mp.X3lU),
      WU = wp,
      qU = Np(cU, mp.X3lU),
      lU = wp,
      RU = Np(XU, mp.X3lU),
      FU = wp,
      PU = Np(dU, mp.X3lU),
      IU = wp,
      ZU = Lp(HU, mp.X3lU),
      xU = wp,
      zU = Sp(sU, mp.X3lU),
      BU = wp,
      uU = Lp(hU, mp.X3lU),
      YU = wp,
      NU = Lp(DU, mp.X3lU),
      LU = wp,
      GU = Lp(vU, mp.X3lU),
      SU = wp,
      iU = Lp(AU, mp.X3lU),
      jU = wp,
      eU = Lp(nU, mp.X3lU),
      QU = wp,
      tU = Lp(KU, mp.X3lU),
      JU = wp;
    return mp.LYFJ(UU, pU, aU, fU, WU, qU, lU, RU, FU, PU, IU, ZU, xU, zU, BU, uU, YU, NU, LU, GU, SU, iU, jU, eU, QU, MU, tU, JU, VU, bU, CU, rU, TU) >>> 0
  }

  function eU(UU, pU, aU) {
    const EU = Np(pU, mp.X3lU),
      cU = wp,
      XU = Np(aU, mp.X3lU),
      dU = wp;
    return mp.Od9d(UU, EU, cU, XU, dU)
  }

  function QU() {
    return mp.NGql() >>> 0
  }

  function tU(UU, pU, aU, EU, cU) {
    const XU = Gp(EU, mp.X3lU),
      dU = wp,
      HU = Lp(cU, mp.X3lU),
      sU = wp;
    return mp.k0a6(UU, pU, aU, XU, dU, HU, sU)
  }

  function JU(UU, pU, aU, EU, cU) {
    const XU = Lp(UU, mp.X3lU),
      dU = wp,
      HU = Lp(pU, mp.X3lU),
      sU = wp,
      hU = Lp(aU, mp.X3lU),
      DU = wp,
      vU = Lp(EU, mp.X3lU),
      AU = wp,
      nU = Lp(cU, mp.X3lU),
      MU = wp;
    mp.LjWq(XU, dU, HU, sU, hU, DU, vU, AU, nU, MU)
  }

  function yU(UU, pU, aU, EU) {
    mp.RVka(UU, pU, aU, EU)
  }

  function kU(UU, pU) {
    const aU = Sp(UU, mp.X3lU),
      EU = wp,
      cU = Np(pU, mp.X3lU),
      XU = wp;
    return mp.cgS4(aU, EU, cU, XU) >>> 0
  }

  function oU(UU, pU, aU, EU, cU) {
    return mp.o4Il(UU, pU, aU, EU, cU) >>> 0
  }

  function gU() {
    return mp.pIhK() >>> 0
  }

  function mU(UU, pU, aU, EU) {
    const cU = Np(UU, mp.X3lU),
      XU = wp,
      dU = Lp(pU, mp.X3lU),
      HU = wp,
      sU = Sp(aU, mp.X3lU),
      hU = wp,
      DU = Sp(EU, mp.X3lU),
      vU = wp;
    return mp.kblH(cU, XU, dU, HU, sU, hU, DU, vU) >>> 0
  }

  function wU(UU, pU, aU, EU, cU, XU, dU) {
    const HU = Np(UU, mp.X3lU),
      sU = wp,
      hU = Lp(pU, mp.X3lU),
      DU = wp,
      vU = Sp(aU, mp.X3lU),
      AU = wp,
      nU = Sp(EU, mp.X3lU),
      MU = wp,
      KU = Sp(cU, mp.X3lU),
      VU = wp;
    return mp.ByAV(HU, sU, hU, DU, vU, AU, nU, MU, KU, VU, XU, dU) >>> 0
  }

  function OU(UU, pU, aU) {
    return mp.bG9k(UU, pU, aU)
  }

  function Up() {
    mp.iBKG()
  }

  function pp(UU, pU, aU, EU, cU) {
    const XU = Np(UU, mp.X3lU),
      dU = wp,
      HU = mp.p3vg(XU, dU, pU, aU, EU, cU);
    let sU;
    return 0 !== HU[0] && (sU = qp(HU[0], HU[1]).slice(), mp.wkHT(HU[0], 8 * HU[1], 8)), sU
  }

  function ap(UU, pU, aU, EU, cU, XU, dU) {
    try {
      const HU = Np(UU, mp.X3lU),
        sU = wp,
        hU = mp.iyzA(HU, sU, pU, aU, EU, cU, XU, fp(dU));
      let DU;
      return 0 !== hU[0] && (DU = qp(hU[0], hU[1]).slice(), mp.wkHT(hU[0], 8 * hU[1], 8)), DU
    } finally {
      Bp[jp++] = void 0
    }
  }

  function Ep(UU, pU, aU, EU, cU, XU, dU) {
    const HU = Sp(UU, mp.X3lU),
      sU = wp,
      hU = Np(pU, mp.X3lU),
      DU = wp,
      vU = Sp(EU, mp.X3lU),
      AU = wp,
      nU = Np(cU, mp.X3lU),
      MU = wp,
      KU = Sp(XU, mp.X3lU),
      VU = wp,
      bU = Np(dU, mp.X3lU),
      CU = wp;
    return mp.HGj3(HU, sU, hU, DU, aU, vU, AU, nU, MU, KU, VU, bU, CU) >>> 0
  }

  function cp() {
    return mp.XxaJ() >>> 0
  }

  function Xp() {
    return mp.OFdR() >>> 0
  }

  function dp(UU, pU, aU, EU, cU, XU) {
    return mp.RE1G(UU, pU, aU, EU, cU, XU) >>> 0
  }

  function Hp(UU, pU, aU, EU, cU, XU, dU, HU) {
    return mp.iuOA(UU, pU, aU, EU, cU, XU, dU, HU) >>> 0
  }

  function sp() {
    return mp.mVyJ() >>> 0
  }

  function hp() {
    return mp.y6oa() >>> 0
  }

  function Dp() {
    return mp.ZxUX() >>> 0
  }

  function vp() {
    return mp.Vj2m() >>> 0
  }

  function Ap(UU, pU, aU, EU) {
    return mp.Rk6c(UU, pU, aU, EU) >>> 0
  }

  function np() {
    return mp.pcGP() >>> 0
  }

  function Mp() {
    return {
      __proto__: null,
      GM7Y: {
        __proto__: null,
        lebR: function(UU, pU) {
          return Tp(Error(Fp(UU, pU)))
        },
        cmpU: function(UU, pU) {
          throw new Error(Fp(UU, pU))
        },
        pRmk: function(UU, pU, aU, EU) {
          return zp(UU).call(zp(pU), aU, EU)
        },
        s2wo: function(UU) {
          zp(UU).call()
        },
        BCZq: function(UU, pU) {
          console.error(Fp(UU, pU))
        },
        Cct4: function(UU) {
          ep(UU)
        }
      }
    }
  }
  Symbol.dispose && (MU.prototype[Symbol.dispose] = MU.prototype.free);
  let Kp = 0;

  function Vp(UU) {
    if ("undefined" === typeof FinalizationRegistry) return {
      register: () => {},
      unregister: () => {}
    };
    const pU = Kp;
    return new FinalizationRegistry((aU => {
      pU === Kp && void 0 !== mp && UU(aU)
    }))
  }

  function bp(UU) {
    throw new Error(`@bloxd/wasm: bloxd_wasm_workers's ${UU} was used after its instance was recycled (__wbg_reset)`)
  }
  let Cp = Vp((UU => mp.LHFS(UU, 1))),
    rp = Vp((UU => mp.dg2V(UU, 1)));

  function Tp(UU) {
    Yp === Bp.length && Bp.push(Bp.length + 1);
    const pU = Yp;
    return Yp = Bp[pU], Bp[pU] = UU, pU
  }

  function fp(UU) {
    if (1 == jp) throw new Error("out of js stack");
    return Bp[--jp] = UU, jp
  }

  function Wp(UU) {
    UU < 1028 || (Bp[UU] = Yp, Yp = UU)
  }

  function qp(UU, pU) {
    return UU >>>= 0, Rp().subarray(UU / 8, UU / 8 + pU)
  }
  let lp = null;

  function Rp() {
    return null !== lp && 0 !== lp.byteLength || (lp = new Float64Array(mp.memory.buffer)), lp
  }

  function Fp(UU, pU) {
    return yp(UU >>> 0, pU)
  }
  let Pp = null;
  let Ip = null;
  let Zp = null;

  function xp() {
    return null !== Zp && 0 !== Zp.byteLength || (Zp = new Uint8Array(mp.memory.buffer)), Zp
  }

  function zp(UU) {
    return Bp[UU]
  }
  let Bp = new Array(1024).fill(void 0);
  Bp.push(void 0, null, !0, !1);
  let Yp = Bp.length;

  function Np(UU, pU) {
    const aU = pU(2 * UU.length, 2) >>> 0;
    return (null !== Pp && 0 !== Pp.byteLength || (Pp = new Uint16Array(mp.memory.buffer)), Pp).set(UU, aU / 2), wp = UU.length, aU
  }

  function Lp(UU, pU) {
    const aU = pU(4 * UU.length, 4) >>> 0;
    return (null !== Ip && 0 !== Ip.byteLength || (Ip = new Uint32Array(mp.memory.buffer)), Ip).set(UU, aU / 4), wp = UU.length, aU
  }

  function Gp(UU, pU) {
    const aU = pU(1 * UU.length, 1) >>> 0;
    return xp().set(UU, aU / 1), wp = UU.length, aU
  }

  function Sp(UU, pU) {
    const aU = pU(8 * UU.length, 8) >>> 0;
    return Rp().set(UU, aU / 8), wp = UU.length, aU
  }

  function ip(UU, pU, aU) {
    if (void 0 === aU) {
      const aU = kp.encode(UU),
        EU = pU(aU.length, 1) >>> 0;
      return xp().subarray(EU, EU + aU.length).set(aU), wp = aU.length, EU
    }
    let EU = UU.length,
      cU = pU(EU, 1) >>> 0;
    const XU = xp();
    let dU = 0;
    for (; dU < EU; dU++) {
      const pU = UU.charCodeAt(dU);
      if (pU > 127) break;
      XU[cU + dU] = pU
    }
    if (dU !== EU) {
      0 !== dU && (UU = UU.slice(dU)), cU = aU(cU, EU, EU = dU + 3 * UU.length, 1) >>> 0;
      const pU = xp().subarray(cU + dU, cU + EU);
      dU += kp.encodeInto(UU, pU).written, cU = aU(cU, EU, dU, 1) >>> 0
    }
    return wp = dU, cU
  }
  let jp = 1024;

  function ep(UU) {
    const pU = zp(UU);
    return Wp(UU), pU
  }
  let Qp = new TextDecoder("utf-8", {
    ignoreBOM: !0,
    fatal: !0
  });
  Qp.decode();
  const tp = 2146435072;
  let Jp = 0;

  function yp(UU, pU) {
    return Jp += pU, Jp >= tp && (Qp = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    }), Qp.decode(), Jp = pU), Qp.decode(xp().subarray(UU, UU + pU))
  }
  const kp = new TextEncoder;
  "encodeInto" in kp || (kp.encodeInto = function(UU, pU) {
    const aU = kp.encode(UU);
    return pU.set(aU), {
      read: UU.length,
      written: aU.length
    }
  });
  let op, gp, mp, wp = 0;

  function Op(UU, pU) {
    return gp = UU, mp = UU.exports, op = pU, lp = null, Pp = null, Ip = null, Zp = null, mp.lm6P(), mp
  }
  async function Ua(UU, pU) {
    if ("function" === typeof Response && UU instanceof Response) {
      if (!UU.ok) throw new Error(`failed to fetch Wasm: ${UU.status} ${UU.statusText} fetching '${UU.url}'`);
      if ("function" === typeof WebAssembly.instantiateStreaming) try {
        return await WebAssembly.instantiateStreaming(UU, pU)
      } catch (aU) {
        if (! function(UU) {
            switch (UU) {
              case "basic":
              case "cors":
              case "default":
                return !0
            }
            return !1
          }(UU.type) || "application/wasm" === UU.headers.get("Content-Type")) throw aU;
        console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", aU)
      }
      const EU = await UU.arrayBuffer();
      return await WebAssembly.instantiate(EU, pU)
    } {
      const aU = await WebAssembly.instantiate(UU, pU);
      return aU instanceof WebAssembly.Instance ? {
        instance: aU,
        module: UU
      } : aU
    }
  }

  function pa(UU) {
    if (void 0 !== mp) return mp;
    void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
      module: UU
    } = UU) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
    const pU = Mp();
    UU instanceof WebAssembly.Module || (UU = new WebAssembly.Module(UU));
    return Op(new WebAssembly.Instance(UU, pU), UU)
  }
  async function aa(UU) {
    if (void 0 !== mp) return mp;
    void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
      module_or_path: UU
    } = UU) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
    const pU = Mp();
    ("string" === typeof UU || "function" === typeof Request && UU instanceof Request || "function" === typeof URL && UU instanceof URL) && (UU = fetch(UU));
    const {
      instance: aU,
      module: EU
    } = await Ua(await UU, pU);
    return Op(aU, EU)
  }

  function Ea() {
    mp = void 0, gp = void 0, lp = null, Pp = null, Ip = null, Zp = null, Bp = new Array(1024).fill(void 0), Bp.push(void 0, null, !0, !1), Yp = Bp.length, Kp++, Cp = Vp((UU => mp.LHFS(UU, 1))), rp = Vp((UU => mp.dg2V(UU, 1)))
  }
  class ca extends Error {
    retryable;
    constructor(UU, pU, aU) {
      super(UU, aU), this.retryable = pU
    }
  }
  class Xa extends ca {
    linkAlive;
    constructor(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      super(UU, pU), this.linkAlive = aU
    }
  }
  class da extends Error {}

  function Ha(UU) {
    return UU instanceof da ? "integrity" : UU instanceof Xa ? "timeout" : UU instanceof ca ? "fetch" : "compile"
  }
  globalThis.crypto, globalThis.isSecureContext, Reflect.apply, Object.defineProperty, "undefined" === typeof Response || Response.prototype.arrayBuffer, Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get, "undefined" === typeof Response || Response.prototype.clone, "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "body"), "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "type"), "undefined" === typeof ReadableStream || ReadableStream.prototype.getReader, "undefined" === typeof ReadableStreamDefaultReader || ReadableStreamDefaultReader.prototype.read, Uint8Array.prototype.set, "undefined" === typeof fetch || fetch, "undefined" === typeof WebAssembly || WebAssembly, Array.from({
    length: 256
  }, ((UU, pU) => pU.toString(16).padStart(2, "0"))), new Set;
  let sa = "unloaded",
    ha = null,
    Da = null,
    va = !1,
    Aa = null,
    na = null;
  const Ma = new Set;
  new Set;
  let Ka = null,
    Va = null,
    ba = null,
    Ca = !1,
    ra = 0;

  function Ta() {
    return "ready" === sa
  }

  function fa() {
    return sa
  }

  function Wa() {
    return null === ha ? "not failed" : `${ha}: ${(UU=Da)instanceof Error?`${UU.name}: ${UU.message}`:String(UU)}`;
    var UU
  }

  function qa() {
    if (!Ta()) throw new Error(`Bloxd wasm is not ready (${fa()}): check isBloxdWasmReady() first`);
    return Ka
  }

  function la(UU, pU) {
    if (!Ta()) throw new Error(`Bloxd wasm is not ready (${fa()}): check isBloxdWasmReady() first`);
    if (Ka !== UU) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${pU}`)
  }

  function Ra() {
    return ba
  }

  function Fa() {
    if (!na || 0 === ra) return 0;
    const UU = new Uint32Array(na.buffer, ra, 1),
      pU = UU[0] ?? 0;
    return UU[0] = 0, pU
  }

  function Pa() {
    if (!na) throw new Error("Bloxd wasm has not been instantiated");
    return na
  }

  function Ia(UU, pU) {
    let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (Za()) {
      let cU;
      try {
        cU = UU()
      } catch (EU) {
        return Ba(EU, Ha(EU)), !1
      }
      try {
        xa(aU, pU, cU, pU.initSync({
          module: cU
        }))
      } catch (EU) {
        Ba(EU, "instantiate")
      }
    }
    return Ta()
  }

  function Za() {
    return "unloaded" === sa && (sa = "loading", !0)
  }

  function xa(UU, pU, aU, EU) {
    Va = UU, Ka = pU, Aa = aU, na = EU.memory;
    const {
      pn: cU
    } = pU;
    ra = "function" === typeof cU ? cU() : 0, sa = "ready", za()
  }

  function za() {
    if (Ca) return;
    Ca = !0;
    const UU = console.error;
    console.error = function() {
      for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
      const [cU] = aU;
      "string" === typeof cU && cU.startsWith("panicked at") && (ba = cU, Fa()), UU.apply(console, aU)
    }
  }

  function Ba(UU, pU) {
    sa = "failed", ha = pU, Da = UU, va = !1, console.error(`Bloxd wasm failed (${pU}):`, UU);
    const aU = [...Ma];
    Ma.clear();
    for (const EU of aU) ua(EU)
  }

  function ua(UU) {
    try {
      UU()
    } catch (pU) {
      console.error("A Bloxd wasm failure listener threw:", pU)
    }
  }

  function Ya(UU) {
    return Ia((() => UU), EU)
  }

  function Na() {
    return la(EU, "the workers' module's exports"), EU
  }
  const La = ["none", "idle", "now"];

  function Ga(UU) {
    const pU = new Uint32Array(Pa().buffer, UU, 17),
      aU = UU => pU[UU] ?? 0,
      EU = UU => ({
        upFront: aU(UU),
        ahead: aU(UU + 1),
        onDemandInFrame: aU(UU + 2),
        onDemand: aU(UU + 3)
      });
    return {
      memoryBytes: aU(0),
      initialBytes: aU(1),
      liveBytes: aU(2),
      peakLiveBytes: aU(3),
      headroomBytes: aU(4),
      unusedBytes: aU(5),
      ceilingBytes: aU(6),
      reservesRefused: aU(7),
      grows: EU(8),
      grownBytes: EU(12),
      allocationsRefused: aU(16)
    }
  }

  function Sa() {
    const UU = () => qa();
    return {
      memoryBytes: () => Pa().buffer.byteLength,
      reserveUpFront: pU => UU().gA(pU),
      reserveAhead: pU => UU().oA(pU),
      setCeiling: pU => {
        UU().mA(pU)
      },
      lowWater: () => La[UU().kA()] ?? "none",
      stats: () => Ga(UU().wA()),
      takeBallast: () => UU().OA(),
      takePressure: () => UU().Un()
    }
  }

  function ia(UU, pU, aU) {
    return new UU(Pa().buffer, pU, aU)
  }
  class ja {
    type;
    ptr;
    length;
    currentView;
    constructor(UU, pU, aU) {
      this.type = UU, this.ptr = pU, this.length = aU, this.currentView = ia(UU, pU, aU)
    }
    view() {
      return this.currentView.length !== this.length && (this.currentView = ia(this.type, this.ptr, this.length)), this.currentView
    }
  }
  var ea = aU(67515),
    Qa = aU(455);
  const ta = {
      searchRadius: 150,
      sampleStep: 4,
      minForestDist: 8,
      maxForestDist: 16,
      surroundingsRadius: 60,
      minForestShare: .4,
      minOpenShare: .4,
      buildRadius: 28,
      minBuildShare: .45,
      maxGroundChecks: 12,
      groundCheckSpacing: 16
    },
    Ja = new Set(["plains", "meadowPlains", "snowyPlains", "tallGrassPlains", "desert", "manyCactusDesert", "oasis", "redDesert"]);
  var ya = function(UU) {
    return UU[UU.Other = 0] = "Other", UU[UU.Forest = 1] = "Forest", UU[UU.Open = 2] = "Open", UU
  }(ya || {});

  function ka(UU) {
    return (0, Qa.E)(UU) ? ya.Forest : Ja.has(UU.key) ? ya.Open : ya.Other
  }
  const oa = Math.ceil((ta.searchRadius + ta.surroundingsRadius) / ta.sampleStep),
    ga = 2 * oa + 1;

  function ma(UU) {
    const pU = Math.floor(UU / ta.sampleStep),
      aU = [];
    for (let EU = -pU; EU <= pU; EU++)
      for (let cU = -pU; cU <= pU; cU++) {
        const pU = Math.hypot(EU, cU) * ta.sampleStep;
        pU <= UU && aU.push({
          i: EU,
          k: cU,
          bs: pU
        })
      }
    return aU.sort(((UU, pU) => UU.bs - pU.bs))
  }

  function wa(UU) {
    return Int32Array.from(UU, (UU => {
      let {
        i: pU,
        k: aU
      } = UU;
      return pU * ga + aU
    }))
  }

  function Oa(UU) {
    let pU = null;
    return () => (pU ??= UU(), pU)
  }
  const UE = Oa((() => ma(ta.searchRadius))),
    pE = Oa((() => {
      const UU = ma(ta.maxForestDist);
      return {
        surroundings: wa(ma(ta.surroundingsRadius)),
        build: wa(ma(ta.buildRadius)),
        nearForest: wa(UU),
        firstFarEnough: UU.findIndex((UU => {
          let {
            bs: pU
          } = UU;
          return pU >= ta.minForestDist
        }))
      }
    }));
  class aE {
    constructor(UU, pU, aU) {
      this.biomeAt = UU, this.pointX = pU, this.pointZ = aU, this.lands = new Uint8Array(ga * ga).fill(255), this.offsets = pE()
    }
    isOpenBesideForest(UU, pU) {
      const aU = EE(UU, pU);
      if (this.landAt(aU) !== ya.Open) return !1;
      const {
        nearForest: EU,
        firstFarEnough: cU
      } = this.offsets;
      for (let XU = 0; XU < EU.length; XU++)
        if (this.landAt(aU + EU[XU]) === ya.Forest) return XU >= cU;
      return !1
    }* hasEnoughOfBothSteps(UU, pU) {
      const aU = EE(UU, pU),
        {
          surroundings: EU
        } = this.offsets;
      let cU = 0,
        XU = 0;
      for (let dU = 0; dU < EU.length; dU++) {
        dU % 64 === 0 && (yield);
        const UU = this.landAt(aU + EU[dU]);
        UU === ya.Forest ? cU++ : UU === ya.Open && XU++
      }
      return cU / EU.length >= ta.minForestShare && XU / EU.length >= ta.minOpenShare
    }* hasRoomToBuildSteps(UU, pU, aU) {
      const EU = EE(UU, pU),
        {
          build: cU
        } = this.offsets;
      let XU = 0;
      for (let dU = 0; dU < cU.length; dU++) this.landAt(EU + cU[dU]) === ya.Open && (yield, aU(this.worldX(EU + cU[dU]), this.worldZ(EU + cU[dU])) && XU++);
      return XU / cU.length >= ta.minBuildShare
    }
    landAt(UU) {
      return 255 === this.lands[UU] && (this.lands[UU] = ka(this.biomeAt(this.worldX(UU), this.worldZ(UU)))), this.lands[UU]
    }
    worldX(UU) {
      return this.pointX + (Math.floor(UU / ga) - oa) * ta.sampleStep
    }
    worldZ(UU) {
      return this.pointZ + (UU % ga - oa) * ta.sampleStep
    }
  }

  function EE(UU, pU) {
    return (UU + oa) * ga + pU + oa
  }

  function* cE(UU, pU) {
    const {
      sampleStep: aU,
      groundCheckSpacing: EU,
      maxGroundChecks: cU
    } = ta, XU = UE(), dU = [];
    for (let HU = 0; HU < XU.length; HU++) {
      HU % 8 === 0 && (yield);
      const sU = XU[HU];
      if (!UU.isOpenBesideForest(sU.i, sU.k) || !(yield* UU.hasEnoughOfBothSteps(sU.i, sU.k))) continue;
      if (!dU.some((UU => {
          let {
            i: pU,
            k: cU
          } = UU;
          return Math.hypot(sU.i - pU, sU.k - cU) * aU < EU
        }))) {
        if (yield* pU(sU.i, sU.k)) return [UU.pointX + sU.i * aU, UU.pointZ + sU.k * aU];
        if (dU.push(sU), dU.length >= cU) return null
      }
    }
    return null
  }

  function* XE(UU, pU, aU) {
    if (!(yield* dE(UU, pU, aU))) return null;
    const EU = new aE(UU, pU, aU);
    return yield* cE(EU, ((UU, pU) => EU.hasRoomToBuildSteps(UU, pU, (() => !0))))
  }

  function* dE(UU, pU, aU) {
    const EU = ta.searchRadius + ta.surroundingsRadius;
    let cU = !1,
      XU = !1;
    for (let dU = -EU; dU <= EU; dU += 30) {
      yield;
      for (let HU = -EU; HU <= EU; HU += 30) {
        const EU = ka(UU(pU + dU, aU + HU));
        if (cU ||= EU === ya.Forest, XU ||= EU === ya.Open, cU && XU) return !0
      }
    }
    return !1
  }
  var HE = function(UU) {
    return UU[UU.Water = 1] = "Water", UU[UU.CaveOpening = 2] = "CaveOpening", UU[UU.Occupied = 4] = "Occupied", UU
  }(HE || {});

  function sE(UU) {
    const pU = new Int16Array(Qa.w * Qa.w * 2);
    let aU = 0;
    for (let EU = 0; EU < Qa.w; EU++)
      for (let cU = 0; cU < Qa.w; cU++) {
        const {
          Bc: XU,
          hasWater: dU,
          hasCaveOpening: HU,
          isOccupied: sU
        } = UU(EU, cU);
        pU[aU++] = XU, pU[aU++] = (dU ? HE.Water : 0) | (HU ? HE.CaveOpening : 0) | (sU ? HE.Occupied : 0)
      }
    return pU
  }
  class hE {
    constructor(UU, pU, EU, cU, XU, dU, HU, sU, hU) {
      var DU, vU, AU;
      let nU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {
        bX: !1
      };
      this.defaultGenerator = void 0, this.layerEntries = void 0;
      const {
        bX: MU
      } = nU, KU = null !== (DU = null === HU || void 0 === HU ? void 0 : HU.KX) && void 0 !== DU ? DU : null, {
        WorldGenerator: VU
      } = aU(67609), bU = DE(null !== (vU = null === HU || void 0 === HU ? void 0 : HU.DX) && void 0 !== vU ? vU : null, sU, pU);
      this.defaultGenerator = new VU(UU, pU, EU, cU, XU, dU, null, bU, hU, MU, KU);
      const CU = null !== (AU = null === HU || void 0 === HU ? void 0 : HU.layers) && void 0 !== AU ? AU : [];
      AE(CU, pU), this.layerEntries = CU.map((aU => ({
        layer: aU,
        generator: new VU(UU, pU, EU, cU, XU, dU, aU, null, hU, MU, KU)
      })))
    }
    getChunk(UU, pU, aU, EU) {
      for (const {
          layer: cU,
          generator: XU
        }
        of this.layerEntries)
        if (aU >= cU.xc && aU < cU.zc) return XU.getChunk(UU, pU, aU - cU.Bc, EU);
      return this.defaultGenerator.getChunk(UU, pU, aU, EU)
    }
    setCaveFreeStarts(UU) {
      this.defaultGenerator.setCaveFreeStarts(UU);
      for (const {
          generator: pU
        }
        of this.layerEntries) pU.setCaveFreeStarts(UU)
    }
    getBiomeSelector() {
      return this.defaultGenerator.biomeSelector
    }
    getPrefabLootChests(UU, pU, aU, EU, cU) {
      return this.defaultGenerator.getPrefabLootChests(UU, pU, aU, EU, cU)
    }
    getGroundColumn(UU, pU) {
      return this.defaultGenerator.getGroundColumn(UU, pU)
    }
    getGroundColumns(UU, pU) {
      return sE(((aU, EU) => this.getGroundColumn(UU + aU, pU + EU)))
    }
    getBiomeForestEdge(UU, pU) {
      const aU = XE(((UU, pU) => this.getBiomeSelector().getBiome(UU, pU).biome), UU, pU);
      for (;;) {
        const UU = aU.next();
        if (!0 === UU.done) return UU.value
      }
    }
    getTreeGenerator() {
      return this.defaultGenerator.treeGenerator
    }
    getOresForChunkColumn(UU, pU) {
      return this.defaultGenerator.getOresForChunkColumn(UU, pU)
    }
  }

  function DE(UU, pU, aU) {
    if (null === UU) return null;
    for (const HU of UU.MX) rE(HU, aU);
    const EU = UU.terrain;
    if (null === EU) return {
      MX: UU.MX,
      buildBiomes: null
    };
    const cU = Object.hasOwn(pU, EU.name) ? pU[EU.name] : void 0;
    if (void 0 === cU) {
      const UU = Object.keys(pU);
      throw new Error(`Custom world-gen terrain "${EU.name}" is not in this generator's catalogue (${UU.length>0?UU.join(", "):"empty"})`)
    }
    const XU = cU(),
      dU = vE(EU, XU);
    return {
      MX: UU.MX,
      buildBiomes: UU => XU.buildBiomes(UU, dU)
    }
  }

  function vE(UU, pU) {
    if (!pU.parseOptions) {
      if (null !== UU.nX) throw new Error(`Custom world-gen terrain "${UU.name}" takes no options`);
      return null
    }
    let aU = null;
    if (null !== UU.nX) try {
      aU = JSON.parse(UU.nX)
    } catch (EU) {
      throw new Error(`Custom world-gen terrain "${UU.name}" has invalid optionsJson: ${String(EU)}`, {
        cause: EU
      })
    }
    return pU.parseOptions(aU)
  }

  function AE(UU, pU) {
    for (const EU of UU) nE(EU, pU);
    const aU = [...UU].sort(((UU, pU) => UU.xc - pU.xc));
    for (let EU = 1; EU < aU.length; EU++)
      if (aU[EU].xc < aU[EU - 1].zc) throw new Error(`Custom world-gen layers overlap: [${aU[EU-1].xc}, ${aU[EU-1].zc}) and [${aU[EU].xc}, ${aU[EU].zc})`)
  }

  function nE(UU, pU) {
    if (UU.xc >= UU.zc) throw new Error(`Custom world-gen layer has minY (${UU.xc}) >= maxY (${UU.zc})`);
    if (UU.xc % Qa.w !== 0 || UU.zc % Qa.w !== 0 || UU.Bc % Qa.w !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${Qa.w}); got minY=${UU.xc}, maxY=${UU.zc}, groundY=${UU.Bc}`);
    if (ME(UU.Yc, pU), 0 === UU.UX.length) throw new Error("Custom world-gen layer must have at least one biome");
    let aU = 0;
    for (const EU of UU.UX) CE(EU, pU), aU += EU.frequency;
    if (aU <= 0) throw new Error("Custom world-gen layer biome frequencies must sum to > 0");
    for (const EU of UU.dX) rE(EU, pU)
  }

  function ME(UU, pU) {
    if (void 0 === (0, Qa.D)(UU.Lc, pU)) throw new Error(`Custom world-gen caves lavaPitBlock "${UU.Lc}" not found in blockMetadata`);
    if (UU.Gc)
      for (const aU of UU.Gc) KE(aU, pU)
  }

  function KE(UU, pU) {
    const {
      blockName: aU,
      jc: EU,
      Qc: cU,
      tc: XU
    } = UU;
    if (void 0 === (0, Qa.D)(aU, pU)) throw new Error(`Custom world-gen cave decoration blockName "${aU}" not found in blockMetadata`);
    if (!EU && !cU && !XU) throw new Error(`Custom world-gen cave decoration "${aU}" must allow at least one of floor/walls/ceiling anchoring`);
    if (cU)
      for (const dU of ["meta|rot1|side", "meta|rot2|side", "meta|rot3|side", "meta|rot4|side"]) VE(aU, dU, pU);
    if (XU && VE(aU, "meta|rot1|top", pU), bE(UU.Jc, aU, "Jc"), bE(UU.yc, aU, "yc"), !Number.isInteger(UU.kc) || UU.kc < 0) throw new Error(`Custom world-gen cave decoration "${aU}" minPlacements must be a non-negative integer, got ${UU.kc}`);
    if (!(0, Qa.I)(UU.oc) && (bE(UU.oc.mc, aU, "depthRamp.deepClusterChance"), UU.oc.wc <= UU.oc.Oc)) throw new Error(`Custom world-gen cave decoration "${aU}" deepY must be strictly smaller than shallowY, but ${UU.oc.wc} <= ${UU.oc.Oc} `)
  }

  function VE(UU, pU, aU) {
    const EU = `${UU}|${pU}`;
    if (void 0 === (0, Qa.D)(EU, aU)) throw new Error(`Custom world-gen cave decoration "${UU}" is missing directional variant "${EU}" required for wall/ceiling anchoring`)
  }

  function bE(UU, pU, aU) {
    if (UU < 0 || UU > 1) throw new Error(`Custom world-gen cave decoration "${pU}" ${aU} must be in [0, 1], got ${UU}`)
  }

  function CE(UU, pU) {
    if (UU.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${UU.frequency}`);
    if (void 0 === (0, Qa.D)(UU.aX, pU)) throw new Error(`Custom world-gen biome topsoilBlock "${UU.aX}" not found in blockMetadata`);
    if (void 0 === (0, Qa.D)(UU.EX, pU)) throw new Error(`Custom world-gen biome lowsoilBlock "${UU.EX}" not found in blockMetadata`);
    if (0 === UU.cX.length) throw new Error("Custom world-gen biome must have at least one stoneType");
    for (const aU of UU.cX) {
      if (aU.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${aU.frequency}`);
      if (void 0 === (0, Qa.D)(aU.blockName, pU)) throw new Error(`Custom world-gen biome stoneType blockName "${aU.blockName}" not found in blockMetadata`)
    }
  }

  function rE(UU, pU) {
    if (void 0 === (0, Qa.D)(UU.blockName, pU)) throw new Error(`Custom world-gen ore blockName "${UU.blockName}" not found in blockMetadata`);
    if (UU.radius < 0) throw new Error(`Custom world-gen ore "${UU.blockName}" radius must be >= 0, got ${UU.radius}`);
    if (UU.sX <= 0) throw new Error(`Custom world-gen ore "${UU.blockName}" minDistBetweenDeposits must be > 0, got ${UU.sX}`);
    if (UU.xc > UU.zc) throw new Error(`Custom world-gen ore "${UU.blockName}" minY (${UU.xc}) must be <= maxY (${UU.zc})`);
    if (UU.hX < 0 || UU.hX > 1) throw new Error(`Custom world-gen ore "${UU.blockName}" spawnChance must be in [0, 1], got ${UU.hX}`)
  }
  class TE {
    constructor() {
      this.numbers = [], this.units = []
    }
    f() {
      for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
      for (const EU of pU) this.numbers.push(EU)
    }
    bool(UU) {
      this.numbers.push(UU ? 1 : 0)
    }
    opt(UU) {
      this.bool(null !== UU), null !== UU && this.f(UU)
    }
    str(UU) {
      this.numbers.push(UU.length);
      for (let pU = 0; pU < UU.length; pU++) this.units.push(UU.charCodeAt(pU))
    }
    octaves(UU) {
      this.numbers.push(UU.seeds.length), UU.seeds.forEach(((pU, aU) => {
        this.str(pU), this.f(UU.amplitudes[aU], UU.frequencies[aU])
      }))
    }
    points(UU) {
      this.str(UU.seed), this.f(UU.gridSize, UU.minDistance, UU.shapeSize)
    }
    jitter(UU) {
      this.str(UU.seed), this.f(UU.gridSize, UU.minDistance)
    }
    bs(UU) {
      this.f(UU.cumulative.length, ...UU.cumulative)
    }
    encoded() {
      return [Float64Array.from(this.numbers), Uint16Array.from(this.units)]
    }
  }

  function fE(UU) {
    const pU = new TE;
    pU.f(UU.UX.length);
    for (const aU of UU.UX) "wasteland" in aU ? pU.f(2) : "snow" in aU ? pU.f(1, aU.snow, aU.stone, aU.grass, aU.rockyDirt, aU.dirt) : pU.f(0, aU.topsoil, aU.lowsoil);
    pU.f(UU.Yc.length);
    for (const aU of UU.Yc) "bs" in aU ? (pU.bool(!0), pU.bs(aU.bs), pU.f(...aU.values)) : (pU.bool(!1), pU.f(aU.block));
    return pU.f(UU.priority.length, ...UU.priority), pU.f(UU.bedrock, UU.dirt, UU.grass), pU.bool(null !== UU.overlays), null !== UU.overlays && WE(pU, UU.overlays), pU.encoded()
  }

  function WE(UU, pU) {
    const {
      trees: aU
    } = pU;
    UU.f(aU.maxHeight, aU.types.length);
    for (const EU of aU.types) UU.bool(null !== EU), null !== EU && (UU.f(EU.trunk, EU.trunkBase, EU.leaves), UU.bool(null !== EU.leavesWithDrop), null !== EU.leavesWithDrop && UU.f(EU.leavesWithDrop), UU.f(EU.canopy));
    for (const {
        bottomOffset: EU,
        topOffset: cU,
        radius: XU,
        levels: dU
      }
      of aU.canopies) {
      UU.f(EU, cU, XU);
      for (const pU of dU) UU.bool(null !== pU), null !== pU && UU.f(pU.length, ...pU)
    }
    UU.f(aU.dead, aU.fallenLog, aU.deadWoods.length, ...aU.deadWoods, ...aU.vines), UU.str(pU.seed), UU.jitter(pU.riverbed), UU.f(pU.spanWater, pU.stillWater, pU.sand, pU.clay, pU.chalk)
  }
  const qE = new Int32Array(0);

  function lE(UU, pU) {
    const aU = new Error(pU);
    throw UU(aU), aU
  }

  function RE(UU) {
    return pU => {
      try {
        return pU()
      } catch (aU) {
        throw UU(aU), aU
      }
    }
  }

  function FE(UU, pU, aU) {
    let {
      wasmView: EU,
      WasmBufferView: cU
    } = pU;
    const XU = UU.rn;
    let dU = null;
    const HU = UU => lE(aU, `world-gen fill has no fill ${UU}`),
      sU = RE(aU);
    return {
      addFill: pU => {
        const [aU, EU] = fE(pU);
        return sU((() => UU.bn(aU, EU)))
      },
      addSchematic: (pU, aU, EU, cU, XU) => sU((() => UU.Rn(pU, aU, EU, cU, XU))),
      addLook: (pU, aU, EU) => sU((() => UU.Wn(pU, aU, EU))),
      fillColumn: (pU, aU, EU, cU, XU) => {
        const dU = sU((() => {
          var dU, HU, sU;
          return UU.Tn(pU, aU, EU, XU.heightmap, XU.biomeIds, XU.stoneIds, XU.Yc, XU.dX, XU.Gc, XU.banks, XU.flora, XU.trees, XU.water, XU.lilyPads, XU.hasWater, null !== (dU = XU.prefabs) && void 0 !== dU ? dU : qE, null !== XU.prefabs, XU.minTerrainHeight, XU.maxTerrainHeight, null !== (HU = null === cU || void 0 === cU ? void 0 : cU.x) && void 0 !== HU ? HU : NaN, null !== (sU = null === cU || void 0 === cU ? void 0 : cU.z) && void 0 !== sU ? sU : NaN)
        }));
        return 3 === dU && HU(pU), dU === ea.r
      },
      fillChunk: (UU, pU, EU, cU, dU) => {
        let sU;
        try {
          var hU, DU;
          sU = XU(UU, pU, EU, cU, null !== (hU = null === dU || void 0 === dU ? void 0 : dU.x) && void 0 !== hU ? hU : NaN, null !== (DU = null === dU || void 0 === dU ? void 0 : dU.z) && void 0 !== DU ? DU : NaN)
        } catch (vU) {
          throw aU(vU), vU
        }
        return 3 === sU ? HU(UU) : sU
      },
      fillOut: () => sU((() => (dU ??= new cU(Uint16Array, UU.qn(), 32768), dU.view()))),
      fillChests: pU => sU((() => EU(Int32Array, UU.Cn(), 4 * pU)))
    }
  }

  function PE(UU, pU, aU, EU) {
    let {
      wasmView: cU
    } = pU;
    const XU = RE(aU),
      dU = (UU, pU) => 3 === UU ? lE(aU, `world-gen has no ${pU}`) : UU;
    return {
      makeChunk: (pU, aU, cU, HU, sU, hU, DU) => {
        const vU = XU((() => {
          var XU, dU;
          return 0 !== hU.length && EU(hU), UU.Mn(pU, aU, cU, HU, sU, hU.length, null !== (XU = null === DU || void 0 === DU ? void 0 : DU.x) && void 0 !== XU ? XU : NaN, null !== (dU = null === DU || void 0 === DU ? void 0 : DU.z) && void 0 !== dU ? dU : NaN)
        }));
        return dU(vU, `terrain ${pU} or fill ${aU}`)
      },
      chunkPrefabs: () => XU((() => cU(Float64Array, UU.Vn(), UU.Kn()).slice())),
      finishChunk: (pU, aU, EU, cU, HU) => {
        const sU = XU((() => UU.nn(pU, aU, EU, cU, HU)));
        return dU(sU, `fill ${pU}`)
      }
    }
  }

  function IE(UU, pU) {
    UU.f(pU.multiplier, pU.offset)
  }

  function ZE(UU, pU) {
    UU.f(pU.slots, pU.qualities.length);
    for (const aU of pU.qualities) {
      UU.f(aU.categories.length);
      for (const pU of aU.categories) {
        IE(UU, pU.numItems), UU.bs(pU.bs), UU.f(pU.items.length);
        for (const aU of pU.items) {
          UU.str(aU.name), UU.bool(null !== aU.amount), null !== aU.amount && IE(UU, aU.amount), UU.bool(null !== aU.mob), null !== aU.mob && UU.str(aU.mob), UU.f(aU.perks.length);
          for (const pU of aU.perks) UU.str(pU)
        }
      }
      UU.f(aU.enchantProbability), UU.str(aU.tier), UU.f(aU.enchantments)
    }
    UU.bs(pU.adjectives), UU.f(pU.adjectiveNames.length);
    for (const aU of pU.adjectiveNames) UU.str(aU);
    UU.str(pU.alphabet)
  }

  function xE(UU) {
    const pU = new TE;
    return pU.str(UU.seed), ZE(pU, UU), pU.encoded()
  }

  function zE(UU) {
    const pU = new TE;
    pU.str(UU.seed), pU.f(UU.prefabRadius, UU.YF.length);
    for (const aU of UU.YF) pU.f(aU.prefabType, aU.density), pU.jitter(aU.points);
    pU.bs(UU.rotation), pU.bs(UU.mirror), pU.f(UU.rotationValues.length, ...UU.rotationValues), pU.f(UU.mirrorValues.length);
    for (const aU of UU.mirrorValues) pU.bool(aU);
    pU.f(UU.prefabs.length);
    for (const aU of UU.prefabs) {
      pU.f(...aU.dims), pU.bool(aU.centreGrounding), pU.f(aU.groundingPoints.length);
      for (const UU of aU.groundingPoints) pU.f(...UU);
      pU.f(aU.groundingRadius), pU.bool(null !== aU.underground), null !== aU.underground && pU.f(...aU.underground), pU.f(aU.yOffset), pU.bool(aU.transformations), pU.f(aU.clearingRadiusSq);
      for (const UU of [aU.chests, aU.spawners]) {
        pU.f(UU.length);
        for (const aU of UU) pU.f(...aU.local), pU.bs(aU.bs)
      }
    }
    pU.f(UU.UX.length);
    for (const aU of UU.UX) {
      for (const UU of aU.tables) pU.bool(null !== UU), null !== UU && (pU.f(UU.density), pU.bs(UU.bs), pU.f(UU.prefabs.length, ...UU.prefabs));
      pU.opt(aU.lakeEdgeMax), pU.opt(aU.maxRelief), pU.bool(aU.clearsSinkholes), pU.opt(aU.treeMinDist), pU.f(aU.densityDist, aU.treeChances.length);
      for (const UU of aU.treeChances) pU.f(...UU);
      pU.f(aU.totalTreeChance)
    }
    pU.points(UU.treePoints), pU.f(UU.treeMin, UU.treeMax, UU.maxTreeRadius, UU.treeInfos.length);
    for (const aU of UU.treeInfos) pU.f(aU.minHeight, aU.maxHeight, aU.vineProbability);
    return pU.f(UU.fallenLogType), pU.encoded()
  }

  function BE(UU) {
    const pU = new TE;
    pU.str(UU.seed), pU.f(UU.dX.length);
    for (const EU of UU.dX) pU.f(EU.fH, EU.radius, EU.xc, EU.zc, EU.hX), pU.jitter(EU.points);
    const {
      Gc: aU
    } = UU;
    pU.jitter(aU.points), pU.f(aU.configs.length);
    for (const EU of aU.configs) {
      pU.f(EU.anchors.length);
      for (const UU of EU.anchors) pU.f(...UU.offset, UU.fH), pU.bool(UU.below);
      pU.f(EU.clusterBoxSize, EU.yc, EU.kc, EU.Jc), pU.bool(null !== EU.ramp), null !== EU.ramp && pU.f(...EU.ramp)
    }
    pU.f(aU.maxHalfBox, aU.air.length);
    for (const EU of aU.air) pU.bool(EU);
    pU.f(UU.floras.length);
    for (const EU of UU.floras) {
      pU.str(EU.seed), pU.f(...EU.chances, ...EU.ids, EU.cactusChance, EU.maxCactusHeight);
      const {
        flowers: UU
      } = EU;
      if (pU.bool(null !== UU), null !== UU) {
        pU.points(UU.points), pU.f(UU.flowers.length);
        for (const aU of UU.flowers) pU.f(aU.patchChance, aU.insidePatchSpawnChance, aU.patchRadius, aU.fH);
        pU.f(UU.maxPatchRadius, UU.totalPatchChance)
      }
    }
    pU.f(UU.UX.length);
    for (const EU of UU.UX) {
      pU.f(EU.topwaterBlock), pU.bool(EU.hasScatteredLakes), pU.f(EU.maxFloraHeight);
      const {
        flora: UU
      } = EU;
      pU.bool("number" !== typeof UU), "number" === typeof UU ? pU.f(UU) : pU.f(UU.salt, ...UU.chances, UU.outcropChance)
    }
    return pU.f(UU.baseFlora, UU.lilyPadId), pU.encoded()
  }

  function uE(UU) {
    const pU = new TE;
    pU.str(UU.seed), pU.f(UU.UX.length);
    for (const XU of UU.UX) {
      const {
        height: UU
      } = XU;
      if ("octaves" === UU.kind) pU.f(0), pU.octaves(UU.octaves);
      else if ("wasteland" === UU.kind) {
        const {
          tables: aU
        } = UU;
        pU.f(2, aU.look, aU.heights.length);
        for (const UU of aU.heights) pU.octaves(UU);
        pU.f(aU.canyonCut, aU.outcropChance, aU.lowsoil, aU.strataDepth)
      } else pU.f(1, UU.ridgedAmplitude), pU.octaves(UU.ridged1), pU.octaves(UU.ridged2), pU.octaves(UU.nonRidged);
      pU.f(XU.offsettedHeight), pU.bool(XU.hasScatteredLakes), pU.f(XU.minDistanceFromOrigin, XU.waterKept)
    }
    pU.f(UU.entries.length);
    for (const XU of UU.entries) pU.f(XU.biome, XU.frequency, XU.altEntry, XU.stoneIds.length, ...XU.stoneIds, ...XU.stoneFrequencies, XU.stonesTotalFrequency);
    pU.f(UU.biomesTotalFrequency), pU.points(UU.biomePoints), pU.octaves(UU.biomeOffset), pU.f(UU.biomeOffsetBound), pU.octaves(UU.globalOffset), pU.octaves(UU.perturb), pU.bool(UU.uc);
    const {
      water: aU
    } = UU;
    pU.str(aU.seed), pU.f(aU.gridSize, aU.cellCenterMaxOffset, aU.riverMaxWidth, aU.riverMaxWidthAtFlux, aU.lakeMinRadius, aU.lakeMaxRadius, aU.lakeMaxRadiusAtFlux, aU.noLakeFluxCutoff, aU.widthOffset, aU.needOutsideWaterDist), pU.octaves(aU.lakeRadiusNoise), pU.f(aU.lakeRadiusNoiseAmplitude);
    const EU = UU.scatteredLakes;
    pU.str(EU.seed), pU.points(EU.points), pU.f(EU.minRadius, EU.maxRadius, EU.minGapFromHydrologyWater, EU.needOutsideWaterDist), pU.octaves(EU.lakeRadiusNoise), pU.f(EU.lakeRadiusNoiseAmplitude);
    const {
      wasteland: cU
    } = UU;
    if (pU.bool(null !== cU), null !== cU) {
      pU.f(cU.salt);
      for (const UU of [cU.globalHeight, cU.canyon, cU.canyonWarp, cU.canyonMask, cU.patch, cU.fine]) pU.octaves(UU);
      pU.f(...cU.blocks)
    }
    return pU.encoded()
  }
  const YE = new Float64Array(0),
    NE = new Uint16Array(0);

  function LE(UU, pU, aU) {
    const [EU, cU, XU, dU, HU, sU, hU, DU] = pU, vU = pU[8], AU = pU[9], nU = 1 === pU[10], MU = UU(Int32Array, EU, XU + dU + HU + sU + hU);
    let KU = 0;
    const VU = UU => {
        const pU = MU.slice(KU, KU + UU);
        return KU += UU, pU
      },
      bU = VU(XU),
      CU = VU(dU),
      rU = VU(HU),
      TU = VU(sU),
      fU = VU(hU);
    let WU = null;
    if (aU & ea.I) {
      const pU = UU(Float64Array, cU, DU);
      WU = [];
      for (let UU = 0; UU + 3 < pU.length; UU += 4) WU.push({
        x: pU[UU],
        y: pU[UU + 1],
        z: pU[UU + 2],
        fH: pU[UU + 3]
      })
    }
    const [qU, lU, RU, FU] = pU.subarray(11, 15), PU = 0 === FU ? null : UU(Float64Array, qU, lU + RU);
    return {
      dX: aU & ea.M ? bU : null,
      Gc: WU,
      surface: aU & ea.Q ? {
        minTerrainHeight: vU,
        maxTerrainHeight: AU,
        hasWater: nU,
        water: CU,
        banks: rU,
        flora: TU,
        lilyPads: fU
      } : null,
      prefabs: null !== PU && FU & ea.D ? PU.slice(0, lU) : null,
      trees: null !== PU && FU & ea.F ? PU.slice(lU, lU + RU) : null
    }
  }
  const GE = new WeakMap;

  function SE(UU, pU, aU) {
    var EU;
    const {
      wasmView: cU,
      WasmBufferView: XU
    } = pU, dU = UU.Yn, HU = UU.hn;
    let sU = null;
    const hU = () => (sU ??= {
        heights: new XU(Float64Array, UU.vn(), 2048),
        chunk: new XU(Int16Array, UU.sn(), 32768),
        column: new XU(Float64Array, UU.Dn(), 32)
      }, sU),
      DU = (UU, pU) => 1 === UU || 0 !== UU && lE(aU, `world-gen caves has no generator ${pU}`);
    let vU = null;
    const AU = () => (vU ??= {
        fixed: new XU(Float64Array, UU.kn(), 5 * ea.u),
        heightmap: new XU(Int16Array, UU.gn(), 4096),
        biomeIds: new XU(Int16Array, UU.jn(), 1024),
        stoneIds: new XU(Int16Array, UU.mn(), 1024),
        Yc: new XU(Int16Array, UU.Qn(), 32768),
        column: new XU(Float64Array, UU.yn(), 6)
      }, vU),
      nU = (UU, pU) => {
        if (0 === pU.length) return;
        const aU = UU.fixed.view();
        pU.forEach(((UU, pU) => {
          const EU = 5 * pU;
          aU[EU] = UU.bottomLeftX, aU[EU + 1] = UU.bottomLeftZ, aU[EU + 2] = UU.topRightX, aU[EU + 3] = UU.topRightZ, aU[EU + 4] = UU.floorY
        }))
      },
      MU = UU => lE(aU, `world-gen terrain has no generator ${UU}`),
      KU = (UU, pU) => 1 === UU || 3 === UU || 0 === UU ? UU : MU(pU),
      VU = (UU, pU) => 1 === UU || 0 === UU ? UU : MU(pU),
      bU = UU.Jn,
      CU = UU.pM;
    let rU = null,
      TU = null;
    const fU = new TextDecoder,
      WU = RE(aU),
      qU = UU.Nn,
      lU = null !== (EU = GE.get(qU)) && void 0 !== EU ? EU : {
        value: 0
      };
    return GE.set(qU, lU), {
      fill: FE(UU, pU, aU),
      chunk: PE(UU, pU, aU, (UU => {
        nU(AU(), UU)
      })),
      generation: lU,
      reset: () => {
        lU.value++, WU((() => {
          qU()
        }))
      },
      addOctaves: (pU, aU, EU) => {
        const [cU, XU] = jE(pU);
        return WU((() => UU.Bn(cU, XU, Float64Array.from(aU), Float64Array.from(EU))))
      },
      addThreshold: (pU, aU, EU, cU, XU, dU) => {
        const [HU, sU] = jE(pU);
        return WU((() => UU.un(HU, sU, Float64Array.from(aU), Float64Array.from(EU), Float64Array.from(cU), XU, dU)))
      },
      octaves: (UU, pU, EU) => {
        let cU;
        try {
          cU = dU(UU, pU, EU)
        } catch (XU) {
          throw aU(XU), XU
        }
        return cU !== cU && pU - pU === 0 && EU - EU === 0 ? lE(aU, `world-gen noise has no octaves ${UU}`) : cU
      },
      poissonCell: (pU, aU, EU, cU, XU) => {
        var dU;
        const HU = iE(pU);
        return null !== (dU = WU((() => UU.Ln(HU, aU, EU, cU, XU)))) && void 0 !== dU ? dU : null
      },
      poissonCellVariable: (pU, aU, EU, cU, XU, dU, HU) => {
        const sU = iE(pU),
          hU = {
            threw: !1,
            error: void 0
          },
          DU = (UU, pU) => {
            try {
              return HU(UU, pU)
            } catch (aU) {
              return hU.threw = !0, hU.error = aU, NaN
            }
          },
          vU = WU((() => UU.Gn(sU, aU, EU, cU, XU, dU, DU)));
        if (hU.threw) throw hU.error;
        return null !== vU && void 0 !== vU ? vU : null
      },
      addCaves: pU => {
        const aU = iE(pU);
        return WU((() => UU.dn(aU)))
      },
      cavesChunk: (pU, aU, EU, cU) => {
        const XU = WU((() => (hU().heights.view().set(cU), UU.Hn(pU, aU, EU))));
        return DU(XU, pU) ? hU().chunk.view().slice() : null
      },
      cavesColumn: (UU, pU, EU, cU, XU) => {
        let dU, sU;
        try {
          sU = hU().column, dU = HU(UU, pU, EU, cU, XU)
        } catch (vU) {
          throw aU(vU), vU
        }
        return DU(dU, UU) ? sU.view() : null
      },
      addTerrain: (pU, aU, EU, cU) => {
        const [XU, dU] = uE(pU), [HU, sU] = null === EU ? [YE, NE] : BE(EU), [hU, DU] = null === cU ? [YE, NE] : zE(cU);
        return WU((() => UU.Sn(XU, dU, null !== aU && void 0 !== aU ? aU : 4294967295, HU, sU, hU, DU)))
      },
      terrainChunk: (pU, aU, EU, cU, XU) => {
        const dU = WU(AU),
          HU = WU((() => {
            var HU, sU;
            return nU(dU, cU), UU.tn(pU, aU, EU, cU.length, null !== (HU = null === XU || void 0 === XU ? void 0 : XU.x) && void 0 !== HU ? HU : NaN, null !== (sU = null === XU || void 0 === XU ? void 0 : XU.z) && void 0 !== sU ? sU : NaN)
          }));
        return 0 === KU(HU, pU) ? null : {
          heightmap: dU.heightmap.view(),
          biomeIds: dU.biomeIds.view(),
          stoneIds: dU.stoneIds.view(),
          Yc: 1 === HU ? dU.Yc.view() : null
        }
      },
      terrainColumn: (UU, pU, EU, cU, XU, dU, HU) => {
        let sU, hU;
        try {
          var DU, vU;
          const aU = AU();
          hU = aU.column, nU(aU, dU), sU = bU(UU, pU, EU, cU, XU, dU.length, null !== (DU = null === HU || void 0 === HU ? void 0 : HU.x) && void 0 !== DU ? DU : NaN, null !== (vU = null === HU || void 0 === HU ? void 0 : HU.z) && void 0 !== vU ? vU : NaN)
        } catch (MU) {
          throw aU(MU), MU
        }
        return 1 === KU(sU, UU) ? hU.view() : null
      },
      terrainSurface: (pU, aU, EU, dU) => {
        const HU = WU((() => CU(pU, aU, EU, dU)));
        return 1 !== VU(HU, pU) ? null : WU((() => (rU ??= new XU(Float64Array, UU.aM(), 15), LE(cU, rU.view(), dU))))
      },
      addLoot: pU => {
        const [aU, EU] = xE(pU);
        return WU((() => UU.Zn(aU, EU)))
      },
      lootChest: (pU, EU, dU, HU, sU) => {
        let hU, DU = null;
        try {
          if (hU = UU.xn(pU, EU, dU, HU, sU), 1 === hU) {
            TU ??= new XU(Float64Array, UU.zn(), 2);
            const [pU, aU] = TU.view();
            DU = fU.decode(cU(Uint8Array, pU, aU))
          }
        } catch (vU) {
          throw aU(vU), vU
        }
        return 1 === hU || 0 === hU ? DU : lE(aU, `world-gen loot has no generator ${pU}`)
      }
    }
  }

  function iE(UU) {
    const pU = new Uint16Array(UU.length);
    return eE(UU, pU, 0), pU
  }

  function jE(UU) {
    let pU = 0;
    for (const XU of UU) pU += XU.length;
    const aU = new Uint16Array(pU),
      EU = new Uint32Array(UU.length);
    let cU = 0;
    return UU.forEach(((UU, pU) => {
      cU = eE(UU, aU, cU), EU[pU] = UU.length
    })), [aU, EU]
  }

  function eE(UU, pU, aU) {
    for (let EU = 0; EU < UU.length; EU++) pU[aU + EU] = UU.charCodeAt(EU);
    return aU + UU.length
  }
  const QE = "buildAFactory2/wasteland",
    tE = {
      blockName: "Uranium Ore",
      radius: 2,
      sX: 10,
      xc: -98,
      zc: -78,
      hX: .4
    },
    JE = [{
      blockName: "Copper Ore",
      radius: 2,
      sX: 6,
      xc: -40,
      zc: 20,
      hX: .6
    }, {
      blockName: "Voltite Ore",
      radius: 2,
      sX: 10,
      xc: -75,
      zc: -55,
      hX: .4
    }],
    yE = {
      name: QE,
      nX: null
    };
  const kE = {
    [QE]: () => aU(67470).b
  };
  Math.round(29.999999999999996);
  const oE = 0,
    gE = 1,
    mE = 2;
  const wE = "1336701983750492191";

  function OE() {
    {
      if ("undefined" === typeof window) return !1;
      const UU = window.location.hostname;
      return UU.includes("preprod") || UU.includes(wE)
    }
  }
  const Uc = [8, 11, 15, 16, 17, 18, 19],
    pc = [];
  for (let lc = 0; lc <= 30; lc++) Uc.includes(lc) || pc.push(10 * lc);
  const ac = pc;
  ac.filter((UU => 0 !== UU));
  const Ec = function(UU) {
      if (void 0 === UU || "" === UU) return 0;
      const pU = Number(UU);
      if (!ac.includes(pU)) throw new Error(`Invalid port offset "${UU}". Must be one of: ${ac.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
      return pU
    }("0"),
    cc = 4500;

  function Xc(UU, pU) {
    const aU = {};
    for (const EU of Object.keys(UU)) aU[EU] = UU[EU] + pU;
    return aU
  }
  const dc = {
      1: 6585,
      2: 6586,
      3: 6587
    },
    Hc = {
      1: 6585,
      2: 6586,
      3: 6587,
      4: 6588,
      5: 6589,
      6: 6590,
      7: 6591,
      8: 6592,
      9: 6593,
      10: 6594,
      11: 6595,
      12: 6596,
      13: 6597,
      14: 6598,
      15: 6599,
      16: 6600,
      17: 6601,
      18: 6602,
      19: 6603,
      20: 6604,
      21: 6605,
      22: 6606,
      23: 6607,
      24: 6608,
      25: 6609,
      26: 6610,
      27: 6611,
      28: 6612,
      29: 6613
    },
    sc = {
      1: 5585,
      2: 5586,
      3: 5587,
      4: 5588,
      5: 5589,
      6: 5590,
      7: 5591,
      8: 5592,
      9: 5593,
      10: 5594,
      11: 5595,
      12: 5596,
      13: 5597,
      14: 5598,
      15: 5599,
      16: 5600,
      17: 5601,
      18: 5602,
      19: 5603,
      20: 5604,
      21: 5605,
      22: 5606,
      23: 5607,
      24: 5608,
      25: 5609,
      26: 5610,
      27: 5611,
      28: 5612,
      29: 5613
    };
  ! function(UU) {
    const pU = OE() ? dc : Hc;
    Xc(pU, UU), Xc(sc, UU)
  }(Ec);
  const hc = {
    localGameName: null,
    devOnlyGameNames: ["testGym", "schematicTester"],
    allowDuplicateIds: !1,
    useLocalDatabase: !1,
    useBillingSandbox: !1,
    useBillingTestProjects: !1,
    useFakeAppStores: !1,
    greenlightChecksEnabled: !0,
    offlineMode: !1,
    useYoutubeApi: !1,
    localDomain: "localhost",
    useAdsInDev: !1,
    sessionReplayEnabled: !1,
    msnDevPublicKey: null,
    msnDevSignatureMaxAgeSeconds: null,
    seasonPassStartedInDev: !0,
    localXpBoost: void 0,
    localCountry: null,
    teamRaceInDev: null,
    devlinkRoute: !0
  };
  !0 === hc.offlineMode && (console.log("Booting in offline mode..."), !1 === hc.useLocalDatabase && console.log("useLocalDatabase is false in offline mode. Setting useLocalDatabase to true."), hc.useLocalDatabase = !0, !0 === hc.greenlightChecksEnabled && console.log("greenlightChecksEnabled is true in offline mode. Setting greenlightChecksEnabled to false."), hc.greenlightChecksEnabled = !1, hc.useBillingSandbox = !0);
  const Dc = 10,
    vc = 3,
    Ac = (hc.greenlightChecksEnabled, hc.greenlightChecksEnabled, {
      serverDisconnected: {
        code: 4e3,
        text: "The server is restarting or there are problems with your internet.",
        canReconnect: !0
      },
      inactivity: {
        code: 4001,
        text: "Kicked for inactivity.",
        canReconnect: !0
      },
      invalidOnjoinArgs: {
        code: 4002,
        text: "This is a bug in bloxd.\nLeave reason: Invalid onJoin arguments.\n",
        canReconnect: !1
      },
      outdatedVersion: {
        code: 4004,
        text: "Running outdated client version\nRefresh your page",
        canReconnect: !1
      },
      wrongLobbyGame: {
        code: 4005,
        text: "Invalid lobby game. This is a bug, please report it on discord.",
        canReconnect: !1
      },
      lobbyDoesntExist: {
        code: 4006,
        text: "Invalid lobby. This is a bug, please report it on discord.",
        canReconnect: !1
      },
      invalidOnJoinArgs3: {
        code: 4007,
        text: "Broken lobby? This is a bug, pls report on discord.",
        canReconnect: !1
      },
      gameOrPluginKick: {
        code: 4008,
        text: "",
        canReconnect: !1
      },
      invalidOnJoinArgs7: {
        code: 4009,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (7).\n",
        canReconnect: !1
      },
      loadDbValsError: {
        code: 4010,
        text: "Error occured loading database values in onAuth. This is a bug, pls report on discord.",
        canReconnect: !0
      },
      noNameError: {
        code: 4011,
        text: "Account does not have saved name. Try rejoining. If this keeps happening, pls report on discord.",
        canReconnect: !0
      },
      roomDisposedEarlyError: {
        code: 4012,
        text: "Error: Room was disposed at start of onAuth called. If this happens repeatedly, pls report on discord.",
        canReconnect: !0
      },
      duplicateLobbyNameError: {
        code: 4013,
        text: "Error: Server created two rooms with same lobby name. If this happens repeatedly, pls report on discord.",
        canReconnect: !0
      },
      idBanned: {
        code: 4014,
        text: "",
        canReconnect: !1
      },
      onJoinError: {
        code: 4015,
        text: "Error during onJoin. This is a bug, pls report on discord.",
        canReconnect: !0
      },
      serverShuttingDownError: {
        code: 4016,
        text: "Error: Server is in the middle of the shutdown process. If this happens repeatedly, pls report on discord.",
        canReconnect: !1
      },
      invalidOnjoinArgs4: {
        code: 4017,
        text: "Bug in bloxd.\nLeave reason: Invalid onJoin arguments.\n",
        canReconnect: !1
      },
      clientLeftDuringAuth: {
        code: 4018,
        text: "Client left during onAuth.\nThis is a bug, please report on discord.\n",
        canReconnect: !0
      },
      invalidOnJoinArgs5: {
        code: 4019,
        text: "This is a bug in bloxd.\nIssue: onjoin arguments are invalid.\n",
        canReconnect: !1
      },
      VpnIp: {
        code: 4020,
        text: "Your network's IP is listed as a proxy or VPN.\nIf you use one, turn it off and refresh the page.\n",
        canReconnect: !1
      },
      cannotJoinTwice: {
        code: 4022,
        text: "Your account is already playing.",
        canReconnect: !1
      },
      banned: {
        code: 4023,
        text: "",
        canReconnect: !1
      },
      wrongLobbyVariation: {
        code: 4024,
        text: "Invalid lobby variation. This is a bug, please report it on discord.",
        canReconnect: !1
      },
      loadProxyTypeError: {
        code: 4025,
        text: "Error occured loading proxy type in onAuth. This is a bug, pls report on discord.",
        canReconnect: !0
      },
      loadRecaptchaError: {
        code: 4026,
        text: "Error occured loading recaptcha values in onAuth. This is a bug, pls report on discord.",
        canReconnect: !1
      },
      socialPlayerAttemptJoinError: {
        code: 4027,
        text: "Error occured during social playerAttemptJoin in onAuth.\nYour account may be playing in another tab or location.\nThis is a bug, pls report on discord.",
        canReconnect: !1
      },
      socialPlayerAttemptJoinFail: {
        code: 4028,
        text: "Social playerAttemptJoin failed.\nYour account may be playing in another tab or location.\nThis is a bug, pls report on discord.",
        canReconnect: !1
      },
      roomDisposedLateError: {
        code: 4029,
        text: "Error: Room was disposed at end of onAuth called. If this happens repeatedly, pls report on discord.",
        canReconnect: !0
      },
      failedConnectionArgs: {
        code: 4030,
        text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join.\nPlease report on discord if this repeatedly happens.",
        canReconnect: !0
      },
      failedConnectionArgs2: {
        code: 4031,
        text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 2.\nPlease report on discord if this repeatedly happens.",
        canReconnect: !0
      },
      invalidOnJoinArgs6: {
        code: 4032,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (6).\n",
        canReconnect: !1
      },
      invalidOnJoinArgs8: {
        code: 4033,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (8).\n",
        canReconnect: !1
      },
      invalidOnJoinArgs9: {
        code: 4034,
        text: "Bloxd is (probably) updating.\nPlease refresh your page and try again in a few minutes.\nIf this keeps happening, please report on discord.",
        canReconnect: !1
      },
      kickedDuringOnAuth: {
        code: 4035,
        text: "You were kicked before joining the game.\nYour account is likely playing in another tab or location.\nPlease report on discord if this keeps happening.",
        canReconnect: !1
      },
      tooManyRoomsInCreation: {
        code: 4036,
        text: "Lobby creation failed.\nToo many rooms in creation.\nPlease report on discord if this keeps happening.",
        canReconnect: !0
      },
      pluginOnPlayerAuthFailed: {
        code: 4037,
        text: "You were kicked before joining the game.\nThis is likely a bug in game-plugin code.\nPlease report on discord if this keeps happening.",
        canReconnect: !1
      },
      gameOnPlayerAuthFailed: {
        code: 4038,
        text: "You were kicked before joining the game.\nThis is likely a bug in game code.\nPlease report on discord if this keeps happening.",
        canReconnect: !1
      },
      onCreateDbPromisesFail: {
        code: 4039,
        text: "Lobby creation failed.\nDb promises were rejected.\nPlease report on discord if this keeps happening.",
        canReconnect: !0
      },
      onAuthDbPromisesFail: {
        code: 4040,
        text: "Player auth failed.\nDb promises were rejected.\nPlease report on discord if this keeps happening.",
        canReconnect: !0
      },
      unknownOnCreateError: {
        code: 4041,
        text: "Unknown error during onCreate.\nThis is a bug, please report on discord.",
        canReconnect: !0
      },
      errorGettingGame: {
        code: 4042,
        text: "Error getting game.\nThis is a bug, please report on discord.",
        canReconnect: !1
      },
      malformedPacket: {
        code: 4043,
        text: "Malformed packet.\nThis is a bug, please report on discord.",
        canReconnect: !1
      },
      failedConnectionArgs3: {
        code: 4044,
        text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 3.\nPlease report on discord if this repeatedly happens.",
        canReconnect: !1
      },
      invalidOnJoinArgs10: {
        code: 4045,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (10).\n",
        canReconnect: !1
      },
      invalidOnJoinArgs11: {
        code: 4046,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (11).\n",
        canReconnect: !1
      },
      invalidOnJoinArgs12: {
        code: 4047,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (12).\n",
        canReconnect: !1
      },
      failedConnectionArgs4: {
        code: 4048,
        text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 4.\nPlease report on discord if this repeatedly happens.",
        canReconnect: !1
      },
      failedConnectionArgs5: {
        code: 4049,
        text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 5.\nPlease report on discord if this repeatedly happens.",
        canReconnect: !1
      },
      gameOrPluginOnPlayerAuthRejected: {
        code: 4050,
        text: "",
        canReconnect: !1
      },
      failedDownloadPlayerSchematic: {
        code: 4052,
        text: "The schematic failed to download. The schematic may have been deleted or there was an error in the download process.\nIf you believe this is a bug, please report on discord.",
        canReconnect: !1
      },
      schematicNotPublished: {
        code: 4053,
        text: "The game you're trying to join isn't available to play.",
        canReconnect: !1
      },
      invalidCustomGame: {
        code: 4054,
        text: "Invalid custom game.\nIf you believe this is a bug, please report on discord.",
        canReconnect: !1
      },
      lobbyIsFull: {
        code: 4055,
        text: "Lobby is full",
        canReconnect: !1
      },
      customGameUpdated: {
        code: 4056,
        text: "This custom game has been updated.",
        canReconnect: !0
      },
      customGameNoLongerPlayable: {
        code: 4057,
        text: "The game has been unpublished and is no longer playable.\nIf you believe this is a bug, please report on discord.",
        canReconnect: !1
      },
      tooManyRequests: {
        code: 4058,
        text: "We have received too many requests.\nPlease try rejoining.",
        canReconnect: !0
      },
      lobbyCantBeCreated: {
        code: 4059,
        text: "Lobby cannot be created. This is a bug, please report it on discord.",
        canReconnect: !0
      },
      inactivityCode2: {
        code: 4060,
        text: "Kicked for inactivity. Code 2",
        canReconnect: !1
      },
      inactivityCode3: {
        code: 4061,
        text: "Kicked for inactivity. Code 3",
        canReconnect: !1
      },
      missingIp: {
        code: 4062,
        text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 6.\nPlease report on discord if this repeatedly happens.",
        canReconnect: !1
      },
      schematicBanned: {
        code: 4063,
        text: "The game you're trying to join has been banned.",
        canReconnect: !1
      },
      adminClosedLobby: {
        code: 4064,
        text: "Lobby has been closed by Bloxd admin.",
        canReconnect: !1
      },
      unknownOnAuthError: {
        code: 4065,
        text: "Unknown error during onAuth. This is a bug, please report on discord.",
        canReconnect: !0
      },
      invalidOnJoinArgs2: {
        code: 4066,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (2).\n",
        canReconnect: !1
      },
      roomOutOfMemory: {
        code: 4067,
        text: "Lobby has run out of memory.",
        canReconnect: !0
      },
      webSocketRateLimit: {
        code: 4068,
        text: "We have received too many requests.\nPlease try rejoining."
      },
      kickedBeforeJoinFinished: {
        code: 4069,
        text: "You were kicked from the game.",
        canReconnect: !1
      },
      worldCodeTimeout: {
        code: 4070,
        text: "This world's custom code has an error and stopped responding.",
        canReconnect: !0
      },
      roomWorkerCrashed: {
        code: 4071,
        text: "This lobby stopped unexpectedly.",
        canReconnect: !0
      },
      serverRoomLimitReached: {
        code: 4072,
        text: "This server has no space for a new lobby. Please try rejoining.",
        canReconnect: !0
      },
      serverUpdating: {
        code: 4073,
        text: "Bloxd is updating.",
        canReconnect: !0
      },
      wasmClientNotAllowed: {
        code: 4074,
        text: "This server can't run this version of Bloxd yet. Please try again later.",
        canReconnect: !1
      },
      missingLobbyVariation: {
        code: 4075,
        text: "Pick a mode first, e.g. /play/bedwars_solo",
        canReconnect: !1
      },
      customGameTakenDown: {
        code: 4076,
        text: "This game was removed by moderators.",
        canReconnect: !1
      },
      accountPendingDeletion: {
        code: 4077,
        text: "This account is being deleted.\nRefresh the page to restore it.",
        canReconnect: !1
      },
      reviewLobbyEmpty: {
        code: 4078,
        text: "No one is in this lobby to review.",
        canReconnect: !1
      },
      discordActivityGuestUnconfirmed: {
        code: 4079,
        text: "Couldn't confirm you're in this Discord Activity.\nSign in with Discord, or relaunch the Activity.",
        canReconnect: !1
      },
      socialUnreachable: {
        code: 4080,
        text: "Couldn't reach our servers.\nPlease try again.",
        canReconnect: !0
      },
      customGameNeedsStreaming: {
        code: 4081,
        text: "This game is too big to open right now. Please try again later.",
        canReconnect: !1
      }
    });
  atob("I0lW");
  const nc = new Set;
  for (const lc in Ac) {
    const UU = Ac[lc].code;
    if (nc.has(UU)) throw new Error(`Duplicate leave code: ${UU}`);
    nc.add(UU)
  }! function() {
    const UU = Kc(Dc + 1, vc + 1);
    let pU = UU;
    for (; Mc(pU) < UU;) pU++
  }();

  function Mc(UU) {
    return UU - Math.floor(UU / 6)
  }

  function Kc(UU, pU) {
    const aU = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && pU >= 2 && UU >= 2.5,
      EU = Math.max(UU, pU);
    let cU = 0;
    for (let XU = -EU; XU <= EU; XU++)
      for (let dU = -EU; dU <= EU; dU++)
        for (let HU = -EU; HU <= EU; HU++) Vc(UU, pU, XU, aU && 1 === Math.abs(dU) ? 0 : dU, HU) && cU++;
    return cU
  }

  function Vc(UU, pU, aU, EU, cU) {
    const XU = aU * aU + cU * cU;
    return UU === pU ? XU + EU * EU <= UU * UU : UU > pU ? Math.abs(EU) <= pU && XU + EU * EU <= UU * UU : XU <= UU * UU && XU + EU * EU <= pU * pU
  }
  const bc = 65536;
  ! function(UU) {
    const pU = 6815744 + (aU = UU, Math.floor(33554432 * aU / 6144)) + 135680 * UU;
    var aU;
    Math.ceil((85983232 + pU) / bc)
  }(6144);

  function Cc(UU, pU, aU) {
    let EU = 0,
      cU = -1,
      XU = !1;
    const dU = () => {
      if (XU) return;
      let dU;
      EU = 0;
      try {
        dU = UU.stats()
      } catch (HU) {
        return XU = !0, void aU(HU)
      }
      cU = dU.memoryBytes, pU(dU)
    };
    return {
      now: dU,
      afterJob: () => {
        EU++, (EU >= 64 || UU.memoryBytes() !== cU) && dU()
      }
    }
  }

  function rc(UU) {
    return Ya(UU)
  }

  function Tc(UU) {
    return {
      ...AU(UU, Ra, Fa),
      memoryBytes: Pa().buffer.byteLength
    }
  }

  function fc(UU) {
    return String.fromCharCode(...new Uint8Array(Pa().buffer, UU.sM(), 32))
  }

  function Wc(UU, pU) {
    const aU = UU.hM(),
      EU = 32 + aU,
      cU = pU.byteLength >= EU ? pU : new ArrayBuffer(EU),
      XU = Pa().buffer,
      dU = new Uint8Array(cU, 0, EU);
    return dU.set(new Uint8Array(XU, UU.sM(), 32)), dU.set(new Uint8Array(XU, UU.vM(), aU), 32), {
      bytes: cU,
      len: EU
    }
  }
  const qc = globalThis.WorkerGlobalScope;
  if (void 0 !== qc && globalThis instanceof qc) {
    const UU = Promise.all([aU.e(103), aU.e(102), aU.e(105), aU.e(104), aU.e(106), aU.e(101), aU.e(97)]).then((() => aU(69412))).then((UU => {
      let {
        worldGenMetadata: pU
      } = UU;
      return pU
    }));
    UU.catch((() => {})),
      function(UU, pU) {
        let {
          initWasm: aU = rc,
          terrains: EU,
          loadTables: cU,
          now: XU,
          loadNoise: dU = Na
        } = pU, HU = 0, sU = null, hU = null, vU = null, AU = null, nU = new Uint16Array(0), MU = !1, KU = null;
        const VU = UU => (KU ??= Tc(UU), KU),
          bU = Cc(Sa(), (pU => {
            UU.postMessage({
              type: "memory",
              stats: pU
            })
          }), (pU => {
            hU = null, UU.postMessage({
              type: "lost",
              reason: `its memory stats trapped (${String(pU)})`,
              trap: VU(pU)
            })
          })),
          CU = (UU, pU) => {
            if (!hU) throw new Error("no encoder");
            try {
              var aU, EU;
              if (UU !== nU && UU === (null === (aU = vU) || void 0 === aU || null === (EU = aU.fill) || void 0 === EU ? void 0 : EU.fillOut())) hU.dM(pU);
              else {
                const aU = hU.XM();
                new Uint16Array(Pa().buffer, aU, UU.length).set(UU), hU.encode(pU)
              }
              const cU = fc(hU);
              return MU = !0, cU
            } catch (cU) {
              throw VU(cU), cU
            }
          };

        function rU(pU) {
          if (32 === HU)
            if (aU(pU)) {
              try {
                Sa().setCeiling(67108864)
              } catch (EU) {
                return void UU.postMessage({
                  type: "lost",
                  reason: `the memory ceiling was not set (${String(EU)})`
                })
              }
              try {
                vU = SE(dU(), {
                  wasmView: ia,
                  WasmBufferView: ja
                }, VU)
              } catch (EU) {
                return void UU.postMessage({
                  type: "lost",
                  reason: `world-gen noise did not start (${String(EU)})`
                })
              }
              try {
                hU = new(Na().tA)
              } catch (EU) {
                return void UU.postMessage({
                  type: "lost",
                  reason: `GeneratedChunkEncoder did not start (${String(EU)})`
                })
              }
              cU().then((pU => {
                sU = pU, UU.postMessage({
                  type: "started"
                }), bU.now()
              }), (pU => {
                UU.postMessage({
                  type: "lost",
                  reason: `the block and item tables did not load (${String(pU)})`
                })
              }))
            } else UU.postMessage({
              type: "lost",
              reason: `wasm did not start (${Wa()})`
            });
          else UU.postMessage({
            type: "lost",
            reason: `chunk size ${HU} is not the encoder's 32`
          })
        }

        function TU(pU, aU, EU, cU, dU) {
          var sU;
          if (null !== KU || !hU) return void UU.postMessage({
            type: "result",
            ticket: pU,
            status: mE,
            workerUs: 0,
            bytes: dU,
            len: 0,
            trap: null !== (sU = KU) && void 0 !== sU ? sU : VU(new Error("no encoder"))
          }, [dU]);
          MU = !1;
          const CU = XU();
          let rU = !1;
          if (AU && vU) {
            nU.fill(0);
            const UU = AU;
            rU = void 0 !== (0, ea.ab)(vU, (() => UU.getChunk(DU()(nU, [HU, HU, HU]), aU, EU, cU)))
          }
          const TU = (fU = CU, WU = XU(), Math.min(4294967295, Math.max(0, Math.round(1e3 * (WU - fU)))));
          var fU, WU;
          let qU = null;
          if (null === KU && rU && MU) try {
            qU = Wc(hU, dU)
          } catch (lU) {
            VU(lU)
          }
          null !== KU ? (hU = null, UU.postMessage({
            type: "result",
            ticket: pU,
            status: mE,
            workerUs: TU,
            bytes: dU,
            len: 0,
            trap: KU
          }, [dU])) : null === qU ? UU.postMessage({
            type: "result",
            ticket: pU,
            status: gE,
            workerUs: TU,
            bytes: dU,
            len: 0
          }, [dU]) : qU.bytes === dU ? UU.postMessage({
            type: "result",
            ticket: pU,
            status: oE,
            workerUs: TU,
            bytes: dU,
            len: qU.len
          }, [dU]) : UU.postMessage({
            type: "result",
            ticket: pU,
            status: oE,
            workerUs: TU,
            bytes: qU.bytes,
            len: qU.len,
            spare: dU
          }, [qU.bytes, dU]), null === KU && bU.afterJob()
        }
        UU.onmessage = UU => {
          let {
            data: pU
          } = UU;
          switch (pU.type) {
            case "start":
              HU = pU.vA, nU = new Uint16Array(HU * HU * HU), rU(pU.module);
              break;
            case "seed": {
              const {
                settings: UU
              } = pU;
              if (AU = null, null === UU) break;
              if (null === sU || null === vU) throw new Error("a map's seed before the worker started");
              try {
                vU.reset();
                const pU = sU;
                AU = (0, ea.ab)(vU, (() => new hE(HU, pU.blockMetadata, pU.itemMetadata, UU.lc, !1, UU.Rc, UU.Pc, EU, CU, {
                  bX: UU.bX
                })))
              } catch (aU) {
                console.error("[bloxd-wasm-client] the map's world generator did not start", aU)
              }
              break
            }
            case "generate":
              TU(pU.ticket, pU.x, pU.y, pU.z, pU.bytes)
          }
        }
      }(globalThis, {
        terrains: kE,
        loadTables: () => UU,
        now: () => performance.now()
      })
  }
})();