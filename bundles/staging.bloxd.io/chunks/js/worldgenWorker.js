/*! For license information please see 1snwdh.worldgenWorker.8686bb83.chunk.js.LICENSE.txt */
(() => {
  var DD = {
      2295: DD => {
        const ED = "object" === typeof performance && performance && "function" === typeof performance.now ? performance : Date,
          aD = () => ED.now(),
          cD = DD => DD === 1 / 0 || (DD => DD && DD === Math.floor(DD) && DD > 0 && isFinite(DD))(DD);
        class mD {
          constructor() {
            let {
              max: DD = 1 / 0,
              ttl: ED,
              updateAgeOnGet: aD = !1,
              checkAgeOnGet: mD = !1,
              noUpdateTTL: kD = !1,
              dispose: TD,
              noDisposeOnSet: vD = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== ED && !cD(ED)) throw new TypeError("ttl must be positive integer or Infinity if set");
            if (!cD(DD)) throw new TypeError("max must be positive integer or Infinity");
            if (this.ttl = ED, this.max = DD, this.updateAgeOnGet = !!aD, this.checkAgeOnGet = !!mD, this.noUpdateTTL = !!kD, this.noDisposeOnSet = !!vD, void 0 !== TD) {
              if ("function" !== typeof TD) throw new TypeError("dispose must be function if set");
              this.dispose = TD
            }
            this.timer = void 0, this.timerExpiration = void 0
          }
          setTimer(DD, ED) {
            if (this.timerExpiration < DD) return;
            this.timer && clearTimeout(this.timer);
            const cD = setTimeout((() => {
              this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
              for (const DD in this.expirations) {
                this.setTimer(DD, Math.max(0, DD - aD()));
                break
              }
            }), ED);
            cD.unref && cD.unref(), this.timerExpiration = DD, this.timer = cD
          }
          cancelTimer() {
            this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
          }
          cancelTimers() {
            return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
          }
          clear() {
            const DD = this.dispose !== mD.prototype.dispose ? [...this] : [];
            this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
            for (const [ED, aD] of DD) this.dispose(aD, ED, "delete")
          }
          setTTL(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
            const cD = this.expirationMap.get(DD);
            if (void 0 !== cD) {
              const ED = this.expirations[cD];
              !ED || ED.length <= 1 ? delete this.expirations[cD] : this.expirations[cD] = ED.filter((ED => ED !== DD))
            }
            if (ED !== 1 / 0) {
              const cD = Math.floor(aD() + ED);
              this.expirationMap.set(DD, cD), this.expirations[cD] || (this.expirations[cD] = [], this.setTimer(cD, ED)), this.expirations[cD].push(DD)
            } else this.expirationMap.set(DD, 1 / 0)
          }
          set(DD, ED) {
            let {
              ttl: aD = this.ttl,
              noUpdateTTL: mD = this.noUpdateTTL,
              noDisposeOnSet: kD = this.noDisposeOnSet
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (!cD(aD)) throw new TypeError("ttl must be positive integer or Infinity");
            if (this.expirationMap.has(DD)) {
              mD || this.setTTL(DD, aD);
              const cD = this.data.get(DD);
              cD !== ED && (this.data.set(DD, ED), kD || this.dispose(cD, DD, "set"))
            } else this.setTTL(DD, aD), this.data.set(DD, ED);
            for (; this.size > this.max;) this.purgeToCapacity();
            return this
          }
          has(DD) {
            return this.data.has(DD)
          }
          getRemainingTTL(DD) {
            const ED = this.expirationMap.get(DD);
            return ED === 1 / 0 ? ED : void 0 !== ED ? Math.max(0, Math.ceil(ED - aD())) : 0
          }
          get(DD) {
            let {
              updateAgeOnGet: ED = this.updateAgeOnGet,
              ttl: aD = this.ttl,
              checkAgeOnGet: cD = this.checkAgeOnGet
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const mD = this.data.get(DD);
            if (!cD || 0 !== this.getRemainingTTL(DD)) return ED && this.setTTL(DD, aD), mD;
            this.delete(DD)
          }
          dispose(DD, ED) {}
          delete(DD) {
            const ED = this.expirationMap.get(DD);
            if (void 0 !== ED) {
              const aD = this.data.get(DD);
              this.data.delete(DD), this.expirationMap.delete(DD);
              const cD = this.expirations[ED];
              return cD && (cD.length <= 1 ? delete this.expirations[ED] : this.expirations[ED] = cD.filter((ED => ED !== DD))), this.dispose(aD, DD, "delete"), 0 === this.size && this.cancelTimer(), !0
            }
            return !1
          }
          purgeToCapacity() {
            for (const DD in this.expirations) {
              const ED = this.expirations[DD];
              if (!(this.size - ED.length >= this.max)) {
                const DD = this.size - this.max,
                  aD = [];
                for (const cD of ED.splice(0, DD)) aD.push([cD, this.data.get(cD)]), this.data.delete(cD), this.expirationMap.delete(cD);
                for (const [ED, cD] of aD) this.dispose(cD, ED, "evict");
                return
              } {
                delete this.expirations[DD];
                const aD = [];
                for (const DD of ED) aD.push([DD, this.data.get(DD)]), this.data.delete(DD), this.expirationMap.delete(DD);
                for (const [DD, ED] of aD) this.dispose(ED, DD, "evict")
              }
            }
          }
          get size() {
            return this.data.size
          }
          purgeStale() {
            const DD = Math.ceil(aD());
            for (const ED in this.expirations) {
              if ("Infinity" === ED || ED > DD) return;
              const aD = [...this.expirations[ED] || []],
                cD = [];
              delete this.expirations[ED];
              for (const DD of aD) cD.push([DD, this.data.get(DD)]), this.data.delete(DD), this.expirationMap.delete(DD);
              for (const [DD, ED] of cD) this.dispose(ED, DD, "stale")
            }
            0 === this.size && this.cancelTimer()
          }* entries() {
            for (const DD in this.expirations)
              for (const ED of this.expirations[DD]) yield [ED, this.data.get(ED)]
          }* keys() {
            for (const DD in this.expirations)
              for (const ED of this.expirations[DD]) yield ED
          }* values() {
            for (const DD in this.expirations)
              for (const ED of this.expirations[DD]) yield this.data.get(ED)
          } [Symbol.iterator]() {
            return this.entries()
          }
        }
        DD.exports = mD
      },
      67029: DD => {
        DD.exports = function(DD) {
          for (var ED = new Array(DD), aD = 0; aD < DD; ++aD) ED[aD] = aD;
          return ED
        }
      },
      67034: DD => {
        function ED(DD) {
          return !!DD.constructor && "function" === typeof DD.constructor.isBuffer && DD.constructor.isBuffer(DD)
        }
        DD.exports = function(DD) {
          return null != DD && (ED(DD) || function(DD) {
            return "function" === typeof DD.readFloatLE && "function" === typeof DD.slice && ED(DD.slice(0, 0))
          }(DD) || !!DD._isBuffer)
        }
      },
      67101: DD => {
        DD.exports = function(DD, ED) {
          ED = ED || 2;
          for (var aD = 2 * (DD = DD || 1) + 1, cD = Math.pow(aD, ED) - 1, mD = new Array(cD), kD = 0; kD < cD; kD++)
            for (var TD = mD[kD] = new Array(ED), vD = kD < cD / 2 ? kD : kD + 1, nD = 1; nD <= ED; nD++) {
              var sD = vD % Math.pow(aD, nD);
              TD[nD - 1] = sD / Math.pow(aD, nD - 1) - DD, vD -= sD
            }
          return mD
        }
      },
      67020: (DD, ED, aD) => {
        var cD = aD(67029),
          mD = aD(67034),
          kD = "undefined" !== typeof Float64Array;

        function TD(DD, ED) {
          return DD[0] - ED[0]
        }

        function vD() {
          var DD, ED = this.stride,
            aD = new Array(ED.length);
          for (DD = 0; DD < aD.length; ++DD) aD[DD] = [Math.abs(ED[DD]), DD];
          aD.sort(TD);
          var cD = new Array(aD.length);
          for (DD = 0; DD < cD.length; ++DD) cD[DD] = aD[DD][1];
          return cD
        }

        function nD(DD, ED) {
          var aD = ["View", ED, "d", DD].join("");
          ED < 0 && (aD = "View_Nil" + DD);
          var mD = "generic" === DD;
          if (-1 === ED) {
            var kD = "function " + aD + "(a){this.data=a;};var proto=" + aD + ".prototype;proto.dtype='" + DD + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + aD + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + aD + "(a){return new " + aD + "(a);}";
            return new Function(kD)()
          }
          if (0 === ED) {
            kD = "function " + aD + "(a,d) {this.data = a;this.offset = d};var proto=" + aD + ".prototype;proto.dtype='" + DD + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + aD + "_copy() {return new " + aD + "(this.data,this.offset)};proto.pick=function " + aD + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + aD + "_get(){return " + (mD ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + aD + "_set(v){return " + (mD ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + aD + "(a,b,c,d){return new " + aD + "(a,d)}";
            return new Function("TrivialArray", kD)(sD[DD][0])
          }
          kD = ["'use strict'"];
          var TD = cD(ED),
            nD = TD.map((function(DD) {
              return "i" + DD
            })),
            ID = "this.offset+" + TD.map((function(DD) {
              return "this.stride[" + DD + "]*i" + DD
            })).join("+"),
            uD = TD.map((function(DD) {
              return "b" + DD
            })).join(","),
            yD = TD.map((function(DD) {
              return "c" + DD
            })).join(",");
          kD.push("function " + aD + "(a," + uD + "," + yD + ",d){this.data=a", "this.shape=[" + uD + "]", "this.stride=[" + yD + "]", "this.offset=d|0}", "var proto=" + aD + ".prototype", "proto.dtype='" + DD + "'", "proto.dimension=" + ED), kD.push("Object.defineProperty(proto,'size',{get:function " + aD + "_size(){return " + TD.map((function(DD) {
            return "this.shape[" + DD + "]"
          })).join("*"), "}})"), 1 === ED ? kD.push("proto.order=[0]") : (kD.push("Object.defineProperty(proto,'order',{get:"), ED < 4 ? (kD.push("function " + aD + "_order(){"), 2 === ED ? kD.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === ED && kD.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : kD.push("ORDER})")), kD.push("proto.set=function " + aD + "_set(" + nD.join(",") + ",v){"), mD ? kD.push("return this.data.set(" + ID + ",v)}") : kD.push("return this.data[" + ID + "]=v}"), kD.push("proto.get=function " + aD + "_get(" + nD.join(",") + "){"), mD ? kD.push("return this.data.get(" + ID + ")}") : kD.push("return this.data[" + ID + "]}"), kD.push("proto.index=function " + aD + "_index(", nD.join(), "){return " + ID + "}"), kD.push("proto.hi=function " + aD + "_hi(" + nD.join(",") + "){return new " + aD + "(this.data," + TD.map((function(DD) {
            return ["(typeof i", DD, "!=='number'||i", DD, "<0)?this.shape[", DD, "]:i", DD, "|0"].join("")
          })).join(",") + "," + TD.map((function(DD) {
            return "this.stride[" + DD + "]"
          })).join(",") + ",this.offset)}");
          var SD = TD.map((function(DD) {
              return "a" + DD + "=this.shape[" + DD + "]"
            })),
            CD = TD.map((function(DD) {
              return "c" + DD + "=this.stride[" + DD + "]"
            }));
          kD.push("proto.lo=function " + aD + "_lo(" + nD.join(",") + "){var b=this.offset,d=0," + SD.join(",") + "," + CD.join(","));
          for (var FD = 0; FD < ED; ++FD) kD.push("if(typeof i" + FD + "==='number'&&i" + FD + ">=0){d=i" + FD + "|0;b+=c" + FD + "*d;a" + FD + "-=d}");
          kD.push("return new " + aD + "(this.data," + TD.map((function(DD) {
            return "a" + DD
          })).join(",") + "," + TD.map((function(DD) {
            return "c" + DD
          })).join(",") + ",b)}"), kD.push("proto.step=function " + aD + "_step(" + nD.join(",") + "){var " + TD.map((function(DD) {
            return "a" + DD + "=this.shape[" + DD + "]"
          })).join(",") + "," + TD.map((function(DD) {
            return "b" + DD + "=this.stride[" + DD + "]"
          })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
          for (FD = 0; FD < ED; ++FD) kD.push("if(typeof i" + FD + "==='number'){d=i" + FD + "|0;if(d<0){c+=b" + FD + "*(a" + FD + "-1);a" + FD + "=ceil(-a" + FD + "/d)}else{a" + FD + "=ceil(a" + FD + "/d)}b" + FD + "*=d}");
          kD.push("return new " + aD + "(this.data," + TD.map((function(DD) {
            return "a" + DD
          })).join(",") + "," + TD.map((function(DD) {
            return "b" + DD
          })).join(",") + ",c)}");
          var jD = new Array(ED),
            VD = new Array(ED);
          for (FD = 0; FD < ED; ++FD) jD[FD] = "a[i" + FD + "]", VD[FD] = "b[i" + FD + "]";
          kD.push("proto.transpose=function " + aD + "_transpose(" + nD + "){" + nD.map((function(DD, ED) {
            return DD + "=(" + DD + "===undefined?" + ED + ":" + DD + "|0)"
          })).join(";"), "var a=this.shape,b=this.stride;return new " + aD + "(this.data," + jD.join(",") + "," + VD.join(",") + ",this.offset)}"), kD.push("proto.pick=function " + aD + "_pick(" + nD + "){var a=[],b=[],c=this.offset");
          for (FD = 0; FD < ED; ++FD) kD.push("if(typeof i" + FD + "==='number'&&i" + FD + ">=0){c=(c+this.stride[" + FD + "]*i" + FD + ")|0}else{a.push(this.shape[" + FD + "]);b.push(this.stride[" + FD + "])}");
          return kD.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), kD.push("return function construct_" + aD + "(data,shape,stride,offset){return new " + aD + "(data," + TD.map((function(DD) {
            return "shape[" + DD + "]"
          })).join(",") + "," + TD.map((function(DD) {
            return "stride[" + DD + "]"
          })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", kD.join("\n"))(sD[DD], vD)
        }
        var sD = {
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
        DD.exports = function(DD, ED, aD, cD) {
          if (void 0 === DD) return (0, sD.array[0])([]);
          "number" === typeof DD && (DD = [DD]), void 0 === ED && (ED = [DD.length]);
          var TD = ED.length;
          if (void 0 === aD) {
            aD = new Array(TD);
            for (var vD = TD - 1, ID = 1; vD >= 0; --vD) aD[vD] = ID, ID *= ED[vD]
          }
          if (void 0 === cD) {
            cD = 0;
            for (vD = 0; vD < TD; ++vD) aD[vD] < 0 && (cD -= (ED[vD] - 1) * aD[vD])
          }
          for (var uD = function(DD) {
              if (mD(DD)) return "buffer";
              if (kD) switch (Object.prototype.toString.call(DD)) {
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
              return Array.isArray(DD) ? "array" : "generic"
            }(DD), yD = sD[uD]; yD.length <= TD + 1;) yD.push(nD(uD, yD.length - 1));
          return (0, yD[TD + 1])(DD, ED, aD, cD)
        }
      },
      67075: (DD, ED, aD) => {
        var cD = aD(67084).integer,
          mD = aD(67093),
          kD = aD(67098);

        function TD(DD, ED) {
          for (var aD = 0, cD = 0; cD < DD.length; cD++) aD += Math.pow(DD[cD] - ED[cD], 2);
          return aD
        }

        function vD(DD, ED) {
          if ("function" === typeof DD.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
          this.shape = DD.shape, this.minDistance = DD.minDistance, this.maxDistance = DD.maxDistance || 2 * DD.minDistance, this.maxTries = Math.ceil(Math.max(1, DD.tries || 30)), this.rng = ED || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.minDistance * this.minDistance, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.minDistance / Math.sqrt(this.dimension), this.neighbourhood = kD(this.dimension), this.currentPoint = null, this.processList = [], this.samplePoints = [], this.gridShape = [];
          for (var aD = 0; aD < this.dimension; aD++) this.gridShape.push(Math.ceil(this.shape[aD] / this.cellSize));
          this.grid = cD(this.gridShape)
        }
        vD.prototype.shape = null, vD.prototype.dimension = null, vD.prototype.minDistance = null, vD.prototype.maxDistance = null, vD.prototype.minDistancePlusEpsilon = null, vD.prototype.squaredMinDistance = null, vD.prototype.deltaDistance = null, vD.prototype.cellSize = null, vD.prototype.maxTries = null, vD.prototype.rng = null, vD.prototype.neighbourhood = null, vD.prototype.currentPoint = null, vD.prototype.processList = null, vD.prototype.samplePoints = null, vD.prototype.gridShape = null, vD.prototype.grid = null, vD.prototype.addRandomPoint = function() {
          for (var DD = new Array(this.dimension), ED = 0; ED < this.dimension; ED++) DD[ED] = this.rng() * this.shape[ED];
          return this.directAddPoint(DD)
        }, vD.prototype.addPoint = function(DD) {
          var ED, aD = !0;
          if (DD.length === this.dimension)
            for (ED = 0; ED < this.dimension && aD; ED++) aD = DD[ED] >= 0 && DD[ED] <= this.shape[ED];
          else aD = !1;
          return aD ? this.directAddPoint(DD) : null
        }, vD.prototype.directAddPoint = function(DD) {
          var ED, aD = 0,
            cD = this.grid.stride;
          for (this.processList.push(DD), this.samplePoints.push(DD), ED = 0; ED < this.dimension; ED++) aD += (DD[ED] / this.cellSize | 0) * cD[ED];
          return this.grid.data[aD] = this.samplePoints.length, DD
        }, vD.prototype.inNeighbourhood = function(DD) {
          var ED, aD, cD, mD, kD = this.dimension,
            vD = this.grid.stride;
          for (ED = 0; ED < this.neighbourhood.length; ED++) {
            for (aD = 0, cD = 0; cD < kD; cD++) {
              if ((mD = (DD[cD] / this.cellSize | 0) + this.neighbourhood[ED][cD]) < 0 || mD >= this.gridShape[cD]) {
                aD = -1;
                break
              }
              aD += mD * vD[cD]
            }
            if (-1 !== aD && 0 !== this.grid.data[aD] && TD(DD, this.samplePoints[this.grid.data[aD] - 1]) < this.squaredMinDistance) return !0
          }
          return !1
        }, vD.prototype.next = function() {
          for (var DD, ED, aD, cD, kD, TD, vD; this.processList.length > 0;) {
            for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), cD = this.currentPoint, DD = 0; DD < this.maxTries; DD++) {
              for (TD = !0, aD = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (ED = this.rng() * Math.PI * 2, kD = [Math.cos(ED), Math.sin(ED)]) : kD = mD(this.dimension, this.rng), vD = 0; TD && vD < this.dimension; vD++) kD[vD] = cD[vD] + kD[vD] * aD, TD = kD[vD] >= 0 && kD[vD] < this.shape[vD];
              if (TD && !this.inNeighbourhood(kD)) return this.directAddPoint(kD)
            }
            DD === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, vD.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, vD.prototype.getAllPoints = function() {
          return this.samplePoints
        }, vD.prototype.getAllPointsWithDistance = function() {
          throw new Error("PoissonDiskSampling: getAllPointsWithDistance() is not available in fixed-density implementation")
        }, vD.prototype.reset = function() {
          var DD = this.grid.data,
            ED = 0;
          for (ED = 0; ED < DD.length; ED++) DD[ED] = 0;
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, DD.exports = vD
      },
      67103: (DD, ED, aD) => {
        var cD = aD(67084).array,
          mD = aD(67093),
          kD = aD(67098);

        function TD(DD, ED) {
          for (var aD = 0, cD = 0; cD < DD.length; cD++) aD += Math.pow(DD[cD] - ED[cD], 2);
          return Math.sqrt(aD)
        }

        function vD(DD, ED) {
          if ("function" !== typeof DD.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
          this.shape = DD.shape, this.minDistance = DD.minDistance, this.maxDistance = DD.maxDistance || 2 * DD.minDistance, this.maxTries = Math.ceil(Math.max(1, DD.tries || 30)), this.distanceFunction = DD.distanceFunction, this.bias = Math.max(0, Math.min(1, DD.bias || 0)), this.rng = ED || Math.random, this.dimension = this.shape.length, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.maxDistance / Math.sqrt(this.dimension), this.neighbourhood = kD(this.dimension), this.currentPoint = null, this.currentDistance = 0, this.processList = [], this.samplePoints = [], this.sampleDistance = [], this.gridShape = [];
          for (var aD = 0; aD < this.dimension; aD++) this.gridShape.push(Math.ceil(this.shape[aD] / this.cellSize));
          this.grid = cD(this.gridShape)
        }
        vD.prototype.shape = null, vD.prototype.dimension = null, vD.prototype.minDistance = null, vD.prototype.maxDistance = null, vD.prototype.minDistancePlusEpsilon = null, vD.prototype.deltaDistance = null, vD.prototype.cellSize = null, vD.prototype.maxTries = null, vD.prototype.distanceFunction = null, vD.prototype.bias = null, vD.prototype.rng = null, vD.prototype.neighbourhood = null, vD.prototype.currentPoint = null, vD.prototype.currentDistance = null, vD.prototype.processList = null, vD.prototype.samplePoints = null, vD.prototype.sampleDistance = null, vD.prototype.gridShape = null, vD.prototype.grid = null, vD.prototype.addRandomPoint = function() {
          for (var DD = new Array(this.dimension), ED = 0; ED < this.dimension; ED++) DD[ED] = this.rng() * this.shape[ED];
          return this.directAddPoint(DD)
        }, vD.prototype.addPoint = function(DD) {
          var ED, aD = !0;
          if (DD.length === this.dimension)
            for (ED = 0; ED < this.dimension && aD; ED++) aD = DD[ED] >= 0 && DD[ED] <= this.shape[ED];
          else aD = !1;
          return aD ? this.directAddPoint(DD) : null
        }, vD.prototype.directAddPoint = function(DD) {
          var ED, aD = 0,
            cD = this.grid.stride,
            mD = this.samplePoints.length;
          for (this.processList.push(mD), this.samplePoints.push(DD), this.sampleDistance.push(this.distanceFunction(DD)), ED = 0; ED < this.dimension; ED++) aD += (DD[ED] / this.cellSize | 0) * cD[ED];
          return this.grid.data[aD].push(mD), DD
        }, vD.prototype.inNeighbourhood = function(DD) {
          var ED, aD, cD, mD, kD, vD, nD = this.dimension,
            sD = this.grid.stride,
            ID = this.distanceFunction(DD);
          for (ED = 0; ED < this.neighbourhood.length; ED++) {
            for (aD = 0, cD = 0; cD < nD; cD++) {
              if ((mD = (DD[cD] / this.cellSize | 0) + this.neighbourhood[ED][cD]) < 0 || mD >= this.gridShape[cD]) {
                aD = -1;
                break
              }
              aD += mD * sD[cD]
            }
            if (-1 !== aD && this.grid.data[aD].length > 0)
              for (var uD = 0; uD < this.grid.data[aD].length; uD++) {
                kD = this.samplePoints[this.grid.data[aD][uD]], vD = this.sampleDistance[this.grid.data[aD][uD]];
                var yD = Math.min(vD, ID),
                  SD = yD + (Math.max(vD, ID) - yD) * this.bias;
                if (TD(DD, kD) < this.minDistance + this.deltaDistance * SD) return !0
              }
          }
          return !1
        }, vD.prototype.next = function() {
          for (var DD, ED, aD, cD, kD, TD, vD, nD; this.processList.length > 0;) {
            if (null === this.currentPoint) {
              var sD = this.processList.shift();
              this.currentPoint = this.samplePoints[sD], this.currentDistance = this.sampleDistance[sD]
            }
            for (cD = this.currentPoint, kD = this.currentDistance, DD = 0; DD < this.maxTries; DD++) {
              for (vD = !0, aD = this.minDistancePlusEpsilon + this.deltaDistance * (kD + (1 - kD) * this.bias), 2 === this.dimension ? (ED = this.rng() * Math.PI * 2, TD = [Math.cos(ED), Math.sin(ED)]) : TD = mD(this.dimension, this.rng), nD = 0; vD && nD < this.dimension; nD++) TD[nD] = cD[nD] + TD[nD] * aD, vD = TD[nD] >= 0 && TD[nD] < this.shape[nD];
              if (vD && !this.inNeighbourhood(TD)) return this.directAddPoint(TD)
            }
            DD === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, vD.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, vD.prototype.getAllPoints = function() {
          return this.samplePoints
        }, vD.prototype.getAllPointsWithDistance = function() {
          var DD, ED = new Array(this.samplePoints.length),
            aD = 0,
            cD = 0;
          for (aD = 0; aD < this.samplePoints.length; aD++) {
            for (DD = new Array(this.dimension + 1), cD = 0; cD < this.dimension; cD++) DD[cD] = this.samplePoints[aD][cD];
            DD[this.dimension] = this.sampleDistance[aD], ED[aD] = DD
          }
          return ED
        }, vD.prototype.reset = function() {
          var DD = this.grid.data,
            ED = 0;
          for (ED = 0; ED < DD.length; ED++) DD[ED] = [];
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, DD.exports = vD
      },
      67098: (DD, ED, aD) => {
        var cD = aD(67101);
        var mD = {};
        DD.exports = function(DD) {
          return mD[DD] || (mD[DD] = function(DD) {
            var ED, aD = cD(2, DD),
              mD = [];
            for (aD = aD.filter((function(ED) {
                for (var aD = 0, cD = 0; cD < DD; cD++) aD += Math.pow(Math.max(0, Math.abs(ED[cD]) - 1), 2);
                return aD < DD
              })), ED = 0; ED < DD; ED++) mD.push(0);
            return aD.push(mD), aD.sort((function(ED, aD) {
              var cD, mD = 0,
                kD = 0;
              for (cD = 0; cD < DD; cD++) mD += Math.pow(ED[cD], 2), kD += Math.pow(aD[cD], 2);
              return mD < kD ? -1 : mD > kD ? 1 : 0
            })), aD
          }(DD)), mD[DD]
        }
      },
      67067: (DD, ED, aD) => {
        var cD = aD(67075),
          mD = aD(67103);

        function kD(DD, ED) {
          this.shape = DD.shape, "function" === typeof DD.distanceFunction ? this.implementation = new mD(DD, ED) : this.implementation = new cD(DD, ED)
        }
        kD.prototype.implementation = null, kD.prototype.addRandomPoint = function() {
          return this.implementation.addRandomPoint()
        }, kD.prototype.addPoint = function(DD) {
          return this.implementation.addPoint(DD)
        }, kD.prototype.next = function() {
          return this.implementation.next()
        }, kD.prototype.fill = function() {
          return this.implementation.fill()
        }, kD.prototype.getAllPoints = function() {
          return this.implementation.getAllPoints()
        }, kD.prototype.getAllPointsWithDistance = function() {
          return this.implementation.getAllPointsWithDistance()
        }, kD.prototype.reset = function() {
          this.implementation.reset()
        }, DD.exports = kD
      },
      67093: DD => {
        DD.exports = function(DD, ED) {
          var aD, cD, mD, kD, TD, vD = new Array(DD),
            nD = Math.floor(DD / 2) << 1,
            sD = 0;
          for (TD = 0; TD < nD; TD += 2) aD = -2 * Math.log(ED()), cD = Math.sqrt(aD), mD = 2 * Math.PI * ED(), sD += aD, vD[TD] = cD * Math.cos(mD), vD[TD + 1] = cD * Math.sin(mD);
          if (DD % 2) {
            var ID = Math.sqrt(-2 * Math.log(ED())) * Math.cos(2 * Math.PI * ED());
            vD[DD - 1] = ID, sD += Math.pow(ID, 2)
          }
          for (kD = 1 / Math.sqrt(sD), TD = 0; TD < DD; ++TD) vD[TD] *= kD;
          return vD
        }
      },
      67084: DD => {
        DD.exports = {
          integer: function(DD) {
            var ED, aD = DD.length,
              cD = 1,
              mD = new Array(aD);
            for (ED = aD; ED > 0; ED--) mD[ED - 1] = cD, cD *= DD[ED - 1];
            return {
              stride: mD,
              data: new Uint32Array(cD)
            }
          },
          array: function(DD) {
            var ED, aD, cD = DD.length,
              mD = 1,
              kD = new Array(cD),
              TD = [];
            for (ED = cD; ED > 0; ED--) kD[ED - 1] = mD, mD *= DD[ED - 1];
            for (aD = 0; aD < mD; aD++) TD.push([]);
            return {
              stride: kD,
              data: TD
            }
          }
        }
      },
      44034: (DD, ED, aD) => {
        var cD = aD(44040);

        function mD(DD) {
          for (var ED, aD, mD = 0, kD = DD.length, TD = 0; TD < DD.length;) {
            for (ED = DD[TD], aD = 0; TD < kD && DD[TD] === ED;) ++TD, ++aD;
            mD += cD.log2(aD) / 7 | 0, mD += cD.log2(ED >>> 0) / 7 | 0, mD += 2
          }
          return mD
        }
        ED.size = mD, ED.encode = function(DD, ED) {
          ED || (ED = new Uint8Array(mD(DD)));
          for (var aD, cD, kD = 0, TD = ED.length, vD = 0; vD < DD.length;) {
            for (aD = DD[vD], cD = 0; vD < DD.length && DD[vD] === aD;) ++vD, ++cD;
            for (; kD < TD && cD >= 128;) ED[kD++] = 128 + (127 & cD), cD >>>= 7;
            if (kD >= TD) throw new Error("RLE buffer overflow");
            for (ED[kD++] = cD, aD >>>= 0; kD < TD && aD >= 128;) ED[kD++] = 128 + (127 & aD), aD >>>= 7;
            if (kD >= TD) throw new Error("RLE buffer overflow");
            ED[kD++] = aD
          }
          return ED
        }, ED.decode = function(DD, ED) {
          for (var aD, cD, mD, kD, TD = ED.length, vD = DD.length, nD = 0, sD = 0; sD < vD;) {
            for (aD = 0, cD = 0; sD < vD && DD[sD] >= 128;) aD += (127 & DD[sD++]) << cD, cD += 7;
            if (aD += DD[sD++] << cD, sD >= vD) throw new Error("RLE buffer underrun");
            if (nD + aD > TD) throw new Error("Chunk buffer overflow");
            for (mD = 0, cD = 0; sD < vD && DD[sD] >= 128;) mD += (127 & DD[sD++]) << cD, cD += 7;
            if (sD >= vD) throw new Error("RLE buffer underrun");
            for (mD += DD[sD++] << cD, kD = 0; kD < aD; ++kD) ED[nD++] = mD
          }
          return ED
        }
      },
      44040: (DD, ED) => {
        function aD(DD) {
          var ED = 32;
          return (DD &= -DD) && ED--, 65535 & DD && (ED -= 16), 16711935 & DD && (ED -= 8), 252645135 & DD && (ED -= 4), 858993459 & DD && (ED -= 2), 1431655765 & DD && (ED -= 1), ED
        }
        ED.INT_BITS = 32, ED.INT_MAX = 2147483647, ED.INT_MIN = -1 << 31, ED.sign = function(DD) {
          return (DD > 0) - (DD < 0)
        }, ED.abs = function(DD) {
          var ED = DD >> 31;
          return (DD ^ ED) - ED
        }, ED.min = function(DD, ED) {
          return ED ^ (DD ^ ED) & -(DD < ED)
        }, ED.max = function(DD, ED) {
          return DD ^ (DD ^ ED) & -(DD < ED)
        }, ED.isPow2 = function(DD) {
          return !(DD & DD - 1) && !!DD
        }, ED.log2 = function(DD) {
          var ED, aD;
          return ED = (DD > 65535) << 4, ED |= aD = ((DD >>>= ED) > 255) << 3, ED |= aD = ((DD >>>= aD) > 15) << 2, (ED |= aD = ((DD >>>= aD) > 3) << 1) | (DD >>>= aD) >> 1
        }, ED.log10 = function(DD) {
          return DD >= 1e9 ? 9 : DD >= 1e8 ? 8 : DD >= 1e7 ? 7 : DD >= 1e6 ? 6 : DD >= 1e5 ? 5 : DD >= 1e4 ? 4 : DD >= 1e3 ? 3 : DD >= 100 ? 2 : DD >= 10 ? 1 : 0
        }, ED.popCount = function(DD) {
          return 16843009 * ((DD = (858993459 & (DD -= DD >>> 1 & 1431655765)) + (DD >>> 2 & 858993459)) + (DD >>> 4) & 252645135) >>> 24
        }, ED.countTrailingZeros = aD, ED.nextPow2 = function(DD) {
          return DD += 0 === DD, --DD, DD |= DD >>> 1, DD |= DD >>> 2, DD |= DD >>> 4, DD |= DD >>> 8, (DD |= DD >>> 16) + 1
        }, ED.prevPow2 = function(DD) {
          return DD |= DD >>> 1, DD |= DD >>> 2, DD |= DD >>> 4, DD |= DD >>> 8, (DD |= DD >>> 16) - (DD >>> 1)
        }, ED.parity = function(DD) {
          return DD ^= DD >>> 16, DD ^= DD >>> 8, DD ^= DD >>> 4, 27030 >>> (DD &= 15) & 1
        };
        var cD = new Array(256);
        ! function(DD) {
          for (var ED = 0; ED < 256; ++ED) {
            var aD = ED,
              cD = ED,
              mD = 7;
            for (aD >>>= 1; aD; aD >>>= 1) cD <<= 1, cD |= 1 & aD, --mD;
            DD[ED] = cD << mD & 255
          }
        }(cD), ED.reverse = function(DD) {
          return cD[255 & DD] << 24 | cD[DD >>> 8 & 255] << 16 | cD[DD >>> 16 & 255] << 8 | cD[DD >>> 24 & 255]
        }, ED.interleave2 = function(DD, ED) {
          return (DD = 1431655765 & ((DD = 858993459 & ((DD = 252645135 & ((DD = 16711935 & ((DD &= 65535) | DD << 8)) | DD << 4)) | DD << 2)) | DD << 1)) | (ED = 1431655765 & ((ED = 858993459 & ((ED = 252645135 & ((ED = 16711935 & ((ED &= 65535) | ED << 8)) | ED << 4)) | ED << 2)) | ED << 1)) << 1
        }, ED.deinterleave2 = function(DD, ED) {
          return (DD = 65535 & ((DD = 16711935 & ((DD = 252645135 & ((DD = 858993459 & ((DD = DD >>> ED & 1431655765) | DD >>> 1)) | DD >>> 2)) | DD >>> 4)) | DD >>> 16)) << 16 >> 16
        }, ED.interleave3 = function(DD, ED, aD) {
          return DD = 1227133513 & ((DD = 3272356035 & ((DD = 251719695 & ((DD = 4278190335 & ((DD &= 1023) | DD << 16)) | DD << 8)) | DD << 4)) | DD << 2), (DD |= (ED = 1227133513 & ((ED = 3272356035 & ((ED = 251719695 & ((ED = 4278190335 & ((ED &= 1023) | ED << 16)) | ED << 8)) | ED << 4)) | ED << 2)) << 1) | (aD = 1227133513 & ((aD = 3272356035 & ((aD = 251719695 & ((aD = 4278190335 & ((aD &= 1023) | aD << 16)) | aD << 8)) | aD << 4)) | aD << 2)) << 2
        }, ED.deinterleave3 = function(DD, ED) {
          return (DD = 1023 & ((DD = 4278190335 & ((DD = 251719695 & ((DD = 3272356035 & ((DD = DD >>> ED & 1227133513) | DD >>> 2)) | DD >>> 4)) | DD >>> 8)) | DD >>> 16)) << 22 >> 22
        }, ED.nextCombination = function(DD) {
          var ED = DD | DD - 1;
          return ED + 1 | (~ED & -~ED) - 1 >>> aD(DD) + 1
        }
      },
      67037: (DD, ED, aD) => {
        aD.d(ED, {
          c: () => vE
        });
        var cD = aD(67121),
          mD = aD(67057),
          kD = aD(67166);

        function TD(DD) {
          let ED = 2166136261;
          for (let aD = 0; aD < DD.length; aD++) ED = Math.imul(ED ^ DD.charCodeAt(aD), 16777619);
          return ED
        }

        function vD(DD, ED, aD) {
          let cD = Math.imul(DD, 668265261) ^ Math.imul(ED, 374761393) ^ aD;
          return cD = Math.imul(cD ^ cD >>> 15, 2246822507), cD = Math.imul(cD ^ cD >>> 13, 3266489909), cD ^= cD >>> 16, (cD >>> 0) / 4294967296
        }

        function nD(DD, ED, aD, cD) {
          return vD(DD, aD, cD ^ Math.imul(ED, 1540483477))
        }
        const sD = {
          dustFlats: 30,
          scorchedMesa: 18,
          shatteredHighlands: 14,
          ruinFields: 12,
          saltFlats: 7,
          survivorGrove: 5
        };
        const ID = .3,
          uD = 528734635,
          yD = {
            dustFlats: .75,
            scorchedMesa: ID,
            shatteredHighlands: ID,
            ruinFields: ID,
            saltFlats: ID,
            survivorGrove: 0
          };

        function SD(DD, ED, aD) {
          return vD(DD, ED, aD ^ uD)
        }

        function CD(DD, ED, aD, cD) {
          return 36 * (1 === cD ? DD : ED) + 2 + Math.floor(32 * vD(DD, ED, aD ^ uD ^ cD))
        }
        var FD = aD(67039);
        const jD = 160,
          VD = 10,
          eD = 3 * (Math.ceil(50 / 6) + 1) + 2 + VD,
          bD = .9238795325112867,
          WD = .7071067811865476,
          wD = .3826834323650898,
          MD = [
            [1, 0],
            [bD, wD],
            [WD, WD],
            [wD, bD]
          ].flatMap((DD => {
            let [ED, aD] = DD;
            return [
              [ED, aD],
              [-aD, ED],
              [-ED, -aD],
              [aD, -ED]
            ]
          }));

        function AD(DD, ED, aD) {
          let {
            salt: cD,
            globalHeight: mD
          } = DD;
          const kD = 625341585 ^ cD,
            TD = jD - 2 * eD,
            nD = ED * jD + eD + Math.floor(vD(ED, aD, 1 ^ kD) * TD),
            sD = aD * jD + eD + Math.floor(vD(ED, aD, 2 ^ kD) * TD),
            ID = Math.round(-8 + mD.getOctaves(nD, sD)),
            uD = -46 + Math.floor(7 * vD(ED, aD, 3 ^ kD)),
            yD = ID - uD;
          if (yD < 20 || yD > 50) return null;
          const SD = Math.ceil(yD / 6);
          return {
            x: nD,
            z: sD,
            topY: ID,
            floorY: uD,
            turns: SD,
            pitch: yD / SD,
            radius: 3 * (SD + 1) + 2
          }
        }

        function PD(DD, ED, aD, cD) {
          const mD = AD(DD, ED, aD);
          if (!mD || "saltFlats" !== cD(mD.x, mD.z)) return null;
          const kD = mD.radius + VD + 2;
          for (const [TD, vD] of MD)
            for (const DD of [kD, kD / 2])
              if ("saltFlats" !== cD(Math.round(mD.x + TD * DD), Math.round(mD.z + vD * DD))) return null;
          return mD
        }

        function ND(DD, ED, aD, cD) {
          const mD = ED - DD.x,
            kD = aD - DD.z,
            TD = Math.sqrt(mD * mD + kD * kD);
          if (TD >= DD.radius + VD) return null;
          if (TD >= DD.radius) {
            const ED = TD - DD.radius,
              aD = Math.floor(ED),
              mD = Math.min(Math.max(cD, DD.topY - aD), DD.topY + aD);
            return mD + Math.round((cD - mD) * ED / VD)
          }
          const vD = function(DD, ED) {
              const aD = Math.abs(DD),
                cD = Math.abs(ED);
              if (0 === aD && 0 === cD) return 0;
              const mD = Math.min(aD, cD) / Math.max(aD, cD);
              let kD = mD * (Math.PI / 4 + .273 * (1 - mD)) / (2 * Math.PI);
              return cD > aD && (kD = .25 - kD), DD < 0 && (kD = .5 - kD), ED < 0 ? 1 - kD : kD
            }(mD, kD),
            nD = (DD.radius - TD) / 3 - vD,
            sD = Math.floor(nD);
          if (sD < 0) return DD.topY;
          if (sD >= DD.turns) return DD.floorY;
          const ID = 3 * (nD - sD) >= 2 ? 1 : 0;
          return Math.round(DD.topY - DD.pitch * (sD + vD)) + ID
        }

        function GD(DD, ED, aD) {
          const cD = DD.radius + VD,
            mD = ED - DD.x,
            kD = aD - DD.z;
          return mD * mD + kD * kD < cD * cD
        }
        const tD = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
          KD = ["Chalk", "Sand", "Clay"],
          HD = -40,
          QD = -20,
          rD = .05;
        class qD {
          constructor(DD, ED, aD, cD) {
            this.source = DD, this.fine = aD, this.lookAt = cD, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0;
            const mD = DD => ED[DD].id;
            this.upperBandIds = KD.map(mD), this.bandIds = tD.map(mD), this.copperId = mD("Copper Ore"), this.clayId = mD("Clay"), this.gravelId = mD("Gravel")
          }
          carveGround(DD, ED, aD) {
            const cD = this.cellHole(DD, ED);
            return cD ? ND(cD, DD, ED, aD) : null
          }
          taking(DD, ED) {
            const aD = this.cellHole(DD, ED);
            return aD && GD(aD, DD, ED) ? aD : null
          }
          clearsPrefab(DD, ED, aD, cD, mD) {
            const kD = aD + eD;
            for (let TD = Math.floor((DD - kD) / jD); TD <= Math.floor((DD + kD) / jD); TD++)
              for (let vD = Math.floor((ED - kD) / jD); vD <= Math.floor((ED + kD) / jD); vD++) {
                const kD = this.holeIn(TD, vD);
                if (kD && mD >= kD.floorY - FD.h && cD <= kD.topY + VD) {
                  const cD = kD.radius + VD + aD;
                  if ((kD.x - DD) ** 2 + (kD.z - ED) ** 2 < cD * cD) return !1
                }
              }
            return !0
          }
          wallBlock(DD, ED, aD, cD) {
            const mD = this.taking(DD, aD);
            if (!mD || cD >= mD.topY) return 0;
            if (ED === cD && ED <= mD.floorY) return this.fine(DD, aD) > .2 ? this.clayId : this.gravelId;
            if (ED >= HD && ED <= QD && nD(DD, ED, aD, 1779033703 ^ this.source.salt) < rD) return this.copperId;
            const kD = Math.floor((-10 - ED - Math.round(this.fine(DD, aD))) / 3);
            return kD < 0 ? this.upperBandIds[-kD % this.upperBandIds.length] : this.bandIds[Math.min(kD, this.bandIds.length - 1)]
          }
          cellHole(DD, ED) {
            return this.holeIn(Math.floor(DD / jD), Math.floor(ED / jD))
          }
          holeIn(DD, ED) {
            if (DD === this.lastCellX && ED === this.lastCellZ) return this.lastHole;
            const aD = 65536 * DD + ED;
            let cD = this.cells.get(aD);
            return void 0 === cD && (this.cells.size >= 4096 && this.cells.clear(), cD = PD(this.source, DD, ED, this.lookAt), this.cells.set(aD, cD)), this.lastCellX = DD, this.lastCellZ = ED, this.lastHole = cD, cD
          }
        }
        var BD = aD(67112),
          JD = aD(67044);
        const RD = new Set(["rock", "rubble", "dryCactus", "bone"]);
        class XD {
          constructor(DD, ED, aD, cD, mD, kD) {
            this.Sy = ED, this.chances = mD, this.mound = kD, this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = aD.salt ^ TD(cD), this.sinkholes = aD.sinkholes;
            const vD = ED => DD[ED].id;
            this.ids = {
              deadBush: vD("Dead Bush"),
              rock1: vD("Andesite"),
              rock2: vD("Stone"),
              rock3: vD("Messy Stone"),
              rubble1: vD("Mossy Messy Stone"),
              rubble2: vD("Cracked Stone Bricks"),
              rubble3: vD("Messy Stone"),
              dryCactus: vD("Dry Fat Cactus"),
              bone: vD("Bone Block"),
              grass: vD("Grass"),
              tallGrass: vD("Tall Grass"),
              tallGrassTop: vD("Tall Grass|Top")
            }
          }
          addBiomeFloraToColumn(DD, ED, aD, cD, mD, kD, TD) {
            const nD = this.mound(cD, kD);
            if (nD) {
              const vD = TD + 1 - mD;
              for (let mD = 0; mD < nD.height && vD + mD < this.Sy; mD++) vD + mD >= 0 && DD.set(cD - ED, vD + mD, kD - aD, nD.block);
              return
            }
            const sD = vD(cD, kD, this.salt);
            let ID = 0;
            for (const yD of JD.b) {
              var uD;
              if (ID += null !== (uD = this.chances[yD]) && void 0 !== uD ? uD : 0, sD < ID) return void(RD.has(yD) && this.sinkholes.taking(cD, kD) || this.place(DD, cD - ED, TD + 1 - mD, kD - aD, yD, vD(cD, kD, 1540483477 ^ this.salt)))
            }
          }
          place(DD, ED, aD, cD, mD, kD) {
            const TD = (mD, kD) => {
                aD + mD >= 0 && aD + mD < this.Sy && DD.set(ED, aD + mD, cD, kD)
              },
              vD = this.ids;
            if ("rock" === mD) {
              const DD = kD < .5 ? vD.rock1 : kD < .8 ? vD.rock2 : vD.rock3;
              TD(0, DD), kD < .3 && TD(1, DD)
            } else "rubble" === mD ? TD(0, kD < .55 ? vD.rubble1 : kD < .75 ? vD.rubble2 : vD.rubble3) : "dryCactus" === mD ? (TD(0, vD.dryCactus), kD < .5 && TD(1, vD.dryCactus)) : "tallGrass" === mD ? (TD(0, vD.tallGrass), TD(1, vD.tallGrassTop)) : TD(0, vD[mD])
          }
        }
        class oD extends BD.l {
          constructor(DD, ED, aD, cD, mD, kD) {
            super(DD, ED, aD, cD, mD, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = kD, this.key = void 0, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = null, this.maxFloraHeight = 3, this.waterKept = .25, this.maxSurfacePrefabRelief = 6, this.floraChances = void 0, this.canyonStrength = 1, this.canyonDepth = 26, this.outcropChance = void 0, this.ids = void 0, this.floraSalt = 0;
            const TD = {};
            for (const vD of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore"]) TD[vD] = ED[vD].id;
            this.ids = TD, this.lowsoilBlockType = TD.Dirt
          }
          init() {
            super.init();
            const DD = new XD(this.blockMetadata, this.Sy, this.noise, this.seed, this.floraChances, ((DD, ED) => this.mound(DD, ED)));
            this.floraGenerator = DD, this.floraSalt = DD.salt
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
          getHeightmapVal(DD, ED) {
            const aD = this.getGroundHeight(DD, ED);
            return this.canyonStrength > 0 ? aD - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(DD, ED) : aD
          }
          carveGround(DD, ED, aD) {
            return this.noise.sinkholes.carveGround(DD, ED, aD)
          }
          allowsPrefab(DD, ED, aD, cD, mD) {
            return this.noise.sinkholes.clearsPrefab(DD, ED, aD, cD, mD)
          }
          getTopsoilBlock(DD, ED, aD) {
            const cD = this.noise.sinkholes.wallBlock(DD, ED, aD, ED);
            return cD || (this.outcropDistance(DD, aD) <= 2 ? function(DD, ED, aD, cD) {
              return nD(DD, ED, aD, cD ^ uD) < .85
            }(DD, ED, aD, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(DD, ED, aD))
          }
          soilTop(DD, ED, aD) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(DD, ED, aD, cD) {
            const mD = this.noise.sinkholes.wallBlock(DD, ED, aD, cD);
            return mD || (ED >= cD - 2 && this.outcropDistance(DD, aD) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(DD, ED, aD, cD))
          }
          soilBelow(DD, ED, aD, cD) {
            return this.copperSeam(DD, ED, aD) || this.lowsoilBlockType
          }
          outcropDistance(DD, ED) {
            const aD = function(DD, ED, aD, cD) {
              const mD = Math.floor(DD / 36),
                kD = Math.floor(ED / 36);
              return SD(mD, kD, aD) >= cD ? 1 / 0 : Math.abs(DD - CD(mD, kD, aD, 1)) + Math.abs(ED - CD(mD, kD, aD, 2))
            }(DD, ED, this.noise.salt, this.outcropChance);
            return aD <= 2 && this.noise.sinkholes.taking(DD, ED) ? 1 / 0 : aD
          }
          mound(DD, ED) {
            const aD = function(DD, ED, aD, cD) {
              return 0 === cD || 1 === cD && vD(DD, ED, aD ^ uD ^ 3) < .5 ? 2 - cD : 0
            }(DD, ED, this.noise.salt, this.outcropDistance(DD, ED));
            return aD > 0 ? {
              block: this.ids["Copper Ore"],
              height: aD
            } : null
          }
          copperSeam(DD, ED, aD) {
            return function(DD, ED, aD, cD, mD) {
              const kD = 1013904242 ^ cD;
              if ((7 & ED) !== (7 & kD) || nD(DD >> 3, ED, aD >> 3, kD) >= .5) return !1;
              const TD = mD(DD, aD);
              return TD > .05 && TD < .95 && nD(DD, ED, aD, kD) < .75
            }(DD, ED, aD, this.noise.salt, ((DD, ED) => this.noise.canyonDepth(DD, ED))) ? this.ids["Copper Ore"] : 0
          }
          getDryBedBlock(DD, ED, aD) {
            const cD = this.noise.patch(DD + 900, aD);
            return cD > .45 ? this.ids.Sand : cD < -.6 ? this.ids.Clay : this.ids.Gravel
          }
        }
        var LD = aD(67146);

        function xD(DD) {
          return DD < 0 ? 0 : DD > 1 ? 1 : DD
        }
        class iD {
          constructor(DD, ED, aD) {
            this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.shared = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = function(DD) {
              return TD(`${DD}Wasteland`)
            }(DD);
            const cD = (0, LD.e)(DD);
            this.sinkholes = new qD({
              salt: this.salt,
              globalHeight: cD
            }, ED, ((DD, ED) => this.fine(DD, ED)), ((DD, ED) => {
              return cD = aD(DD, ED), Object.hasOwn(sD, cD.key) ? cD.key : null;
              var cD
            })), this.canyon = new mD.g([{
              amplitude: 1,
              frequency: 1 / 260
            }], `${DD}WastelandCanyon`), this.canyonWarp = new mD.g([{
              amplitude: 28,
              frequency: 1 / 90
            }], `${DD}WastelandCanyonWarp`), this.canyonMask = new mD.g([{
              amplitude: 1,
              frequency: 1 / 650
            }], `${DD}WastelandCanyonMask`), this.patchNoise = new mD.g([{
              amplitude: 1,
              frequency: 1 / 48
            }, {
              amplitude: .4,
              frequency: 1 / 14
            }], `${DD}WastelandPatch`), this.fineNoise = new mD.g([{
              amplitude: .75,
              frequency: 1 / 16
            }, {
              amplitude: .25,
              frequency: .2
            }], `${DD}WastelandFine`), this.shared = {
              salt: this.salt,
              globalHeight: cD,
              canyon: this.canyon,
              canyonWarp: this.canyonWarp,
              canyonMask: this.canyonMask,
              patch: this.patchNoise,
              fine: this.fineNoise
            }
          }
          canyonDepth(DD, ED) {
            if (DD === this.canyonAtX && ED === this.canyonAtZ) return this.canyonAt;
            let aD = 0;
            const cD = xD(2.5 * (this.canyonMask.getOctaves(DD, ED) + .15));
            if (cD > 0) {
              const mD = Math.abs(this.canyon.getOctaves(DD + this.canyonWarp.getOctaves(DD, ED), ED + this.canyonWarp.getOctaves(DD + 311, ED - 173))),
                kD = .09 * cD;
              if (mD < kD) {
                const DD = xD((kD - mD) / (.45 * kD));
                aD = DD * DD * (3 - 2 * DD)
              }
            }
            return this.canyonAtX = DD, this.canyonAtZ = ED, this.canyonAt = aD, aD
          }
          patch(DD, ED) {
            return this.patchNoise.getOctaves(DD, ED)
          }
          fine(DD, ED) {
            return this.fineNoise.getOctaves(DD, ED)
          }
        }
        var zD = aD(4707),
          fD = aD(433),
          lD = aD(67135),
          hD = aD(67126);
        const YD = "oldWorks";

        function UD(DD) {
          return Uint8Array.from(atob(DD), (DD => DD.charCodeAt(0)))
        }
        let pD = null;

        function gD() {
          return pD ??= function() {
            const DD = new lD.d;
            return DD.set(0, 0, 0, UD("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")), DD.set(0, 1, 0, UD("isgBAAOAAR0AA4ABHQADgAEdAAOAAR0AAYABAlYdAAJWAYABHQADVh4AAYABngYAAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AVYdAAFWAX8BgAEdAAFWAX8eAAFWAX8BVp0GAAOAAR0AA4ABHQADgAEdAAOAAR0AA1YdAAGAAQJWHQADgAEeAAFWlCYA")), new hD.c(YD, {
              x: 0,
              y: 0,
              z: 0
            }, {
              x: 29,
              y: 40,
              z: 29
            }, DD)
          }(), pD
        }
        const ZD = 3,
          OD = 6,
          dD = {
            name: YD,
            get schematic() {
              return gD()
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
              qualityDistribution: new zD.d([{
                value: fD.d.UNCOMMON,
                weight: 1
              }, {
                value: fD.d.RARE,
                weight: 2
              }, {
                value: fD.d.EPIC,
                weight: 1
              }])
            }],
            spawnerBlockLocations: [{
              localX: 10,
              localY: 2,
              localZ: 16,
              mobTypeDistribution: new zD.d([{
                value: "Draugr Zombie",
                weight: 1
              }])
            }]
          };

        function DE(DD, ED, aD) {
          return (0, BD.kb)(DD, [{
            prefab: dD,
            frequency: aD
          }, ...BD.h.map((DD => ({
            prefab: DD,
            frequency: ED
          })))])
        }
        class EE extends oD {
          constructor(DD, ED, aD, kD, TD, vD) {
            super(DD, ED, aD, `${kD}DustFlats`, TD, vD, DE(cD.i.MEDIUM, 1.25, ZD)), this.key = "dustFlats", this.floraChances = {
              deadBush: .012,
              rock: .0015,
              bone: 2e-4
            }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = yD.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new mD.g([{
              amplitude: 5,
              frequency: 1 / 90
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${kD}DustFlatsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(DD, ED) {
            return -2 + this.height.getOctaves(DD, ED)
          }
          soilTop(DD, ED, aD) {
            const cD = this.noise.patch(DD, aD);
            if (cD > .45) return this.ids.Gravel;
            if (cD < -.55) return this.ids.Sand;
            const mD = this.noise.fine(DD, aD);
            return mD > .3 ? this.ids["Messy Dirt"] : mD < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
        }
        class aE extends oD {
          constructor(DD, ED, aD, cD, kD, TD) {
            super(DD, ED, aD, `${cD}ScorchedMesa`, kD, TD), this.key = "scorchedMesa", this.floraChances = {
              deadBush: .015,
              dryCactus: .0012,
              rock: 8e-4
            }, this.outcropChance = yD.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids["Orange Baked Clay"], this.height = new mD.g([{
              amplitude: 40,
              frequency: 1 / 300
            }, {
              amplitude: 12,
              frequency: 1 / 80
            }], `${cD}ScorchedMesaHeight`);
            const vD = this.ids;
            this.bandPalette = [vD["Orange Baked Clay"], vD["Baked Clay"], vD["Orange Baked Clay"], vD["Brown Baked Clay"], vD["Red Baked Clay"], vD["Orange Baked Clay"], vD["Yellow Baked Clay"], vD["Baked Clay"], vD["Light Gray Baked Clay"], vD["Red Baked Clay"], vD["White Baked Clay"], vD["Brown Baked Clay"]]
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(DD, ED) {
            const aD = this.height.getOctaves(DD, ED) + 8;
            if (aD <= 6) return .6 * aD;
            const cD = (aD - 6) / 9,
              mD = Math.floor(cD);
            return 3.6 + 9 * (mD + xD((cD - mD - .7) / .3)) * 1.5
          }
          soilTop(DD, ED, aD) {
            return ED >= 12 ? this.ids["Red Sand"] : this.noise.fine(DD, aD) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
          }
          soilBelow(DD, ED, aD, cD) {
            return ED >= cD - 1 ? this.ids["Red Sand"] : this.getStrataBlock(DD, ED, aD, cD) || this.lowsoilBlockType
          }
          getStrataBlock(DD, ED, aD, cD) {
            if (ED < -8) return 0;
            const mD = this.noise.patch(.25 * DD, .25 * aD),
              kD = Math.floor((ED + 4 * mD) / 3);
            return function(DD, ED, aD, cD, mD, kD, TD) {
              const sD = 1541459225 ^ cD;
              return mD > .15 && ED >= TD - 16 && vD(kD, 1, sD) < .25 && nD(DD, ED, aD, sD) < .06
            }(DD, ED, aD, this.noise.salt, mD, kD, cD) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(vD(kD, 0, this.noise.salt) * this.bandPalette.length)]
          }
          getDryBedBlock(DD, ED, aD) {
            return this.ids["Red Sand"]
          }
        }
        class cE extends oD {
          constructor(DD, ED, aD, cD, kD, TD) {
            super(DD, ED, aD, `${cD}ShatteredHighlands`, kD, TD), this.key = "shatteredHighlands", this.floraChances = {
              deadBush: .006,
              rock: .004
            }, this.outcropChance = yD.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids["Rocky Dirt"], this.ridge1 = new mD.g([{
              amplitude: 60,
              frequency: 1 / 240
            }], `${cD}HighlandsRidge1`), this.ridge2 = new mD.g([{
              amplitude: 25,
              frequency: 1 / 110
            }], `${cD}HighlandsRidge2`), this.bumps = new mD.g([{
              amplitude: 6,
              frequency: .02
            }], `${cD}HighlandsBumps`)
          }
          heightNoises() {
            return [this.ridge1, this.ridge2, this.bumps]
          }
          getGroundHeight(DD, ED) {
            return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(DD, ED)) - Math.abs(this.ridge2.getOctaves(DD, ED))) - 25 + this.bumps.getOctaves(DD, ED)
          }
          soilTop(DD, ED, aD) {
            const cD = this.noise.fine(DD, aD);
            return ED > 58 ? cD > .35 ? this.ids.Gravel : cD < -.4 ? this.ids.Andesite : this.ids.Stone : ED > 36 ? cD > .25 ? this.ids.Gravel : cD < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : cD > .3 ? this.ids["Messy Dirt"] : cD < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
          soilBelow(DD, ED, aD, cD) {
            const mD = this.peakSeam(DD, ED, aD);
            return 0 !== mD ? mD : ED > 50 ? this.ids.Stone : ED > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
          }
          getStrataBlock(DD, ED, aD, cD) {
            return this.peakSeam(DD, ED, aD)
          }
          peakSeam(DD, ED, aD) {
            const cD = function(DD, ED, aD, cD) {
              if (ED <= 40 || ED % 3 !== 0) return null;
              const mD = 2600822924 ^ cD,
                kD = vD(ED, 0, mD),
                TD = kD < .4 ? "Coal Ore" : kD < .7 ? "Iron Ore" : null;
              return null === TD || nD(DD >> 2, ED, aD >> 2, mD) >= .25 ? null : nD(DD, ED, aD, mD) < .65 ? TD : null
            }(DD, ED, aD, this.noise.salt);
            return cD ? this.ids[cD] : 0
          }
        }
        class mE extends oD {
          constructor(DD, ED, aD, kD, TD, vD) {
            super(DD, ED, aD, `${kD}RuinFields`, TD, vD, DE(cD.i.HIGH, 2.25, OD)), this.key = "ruinFields", this.floraChances = {
              deadBush: .02,
              rubble: .008,
              rock: .001,
              bone: 3e-4
            }, this.outcropChance = yD.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new mD.g([{
              amplitude: 3,
              frequency: 1 / 80
            }, {
              amplitude: 1.5,
              frequency: .04
            }], `${kD}RuinFieldsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(DD, ED) {
            return -3 + this.height.getOctaves(DD, ED)
          }
          soilTop(DD, ED, aD) {
            const cD = vD(DD, aD, 461845907 ^ this.noise.salt);
            return cD < .05 ? this.ids["Mossy Messy Stone"] : cD < .08 ? this.ids["Messy Stone"] : cD < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(DD, aD) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
          }
        }
        class kE extends oD {
          constructor(DD, ED, aD, cD, kD, TD) {
            super(DD, ED, aD, `${cD}SaltFlats`, kD, TD), this.key = "saltFlats", this.floraChances = {
              deadBush: .002,
              bone: 6e-4
            }, this.outcropChance = yD.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new mD.g([{
              amplitude: 1.5,
              frequency: 1 / 120
            }, {
              amplitude: .6,
              frequency: .05
            }], `${cD}SaltFlatsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(DD, ED) {
            return -8 + this.height.getOctaves(DD, ED)
          }
          soilTop(DD, ED, aD) {
            const cD = this.noise.patch(DD, aD);
            return cD > .5 ? this.ids.Sand : cD < -.55 ? this.ids.Clay : this.ids.Chalk
          }
          soilBelow(DD, ED, aD, cD) {
            return ED >= cD - 2 ? this.ids.Sand : this.ids.Clay
          }
          getStrataBlock(DD, ED, aD, cD) {
            return this.noise.sinkholes.wallBlock(DD, ED, aD, cD)
          }
        }
        class TE extends oD {
          constructor(DD, ED, aD, cD, kD, TD) {
            super(DD, ED, aD, `${cD}SurvivorGrove`, kD, TD), this.key = "survivorGrove", this.floraChances = {
              grass: .12,
              tallGrass: .015,
              deadBush: .004
            }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = yD.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new mD.g([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${cD}SurvivorGroveHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(DD, ED) {
            return -3 + this.height.getOctaves(DD, ED)
          }
          soilTop(DD, ED, aD) {
            return this.noise.fine(DD, aD) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
          }
          getDryBedBlock(DD, ED, aD) {
            return this.ids.Dirt
          }
        }
        const vE = {
          buildBiomes: function(DD) {
            let {
              Sy: ED,
              blockMetadata: aD,
              worldGenerator: cD,
              seed: mD,
              biomeOpts: TD,
              biomeAt: vD
            } = DD;
            const nD = [ED, aD, cD, mD, TD, new iD(mD, aD, vD)],
              ID = {
                dustFlats: new EE(...nD),
                scorchedMesa: new aE(...nD),
                shatteredHighlands: new cE(...nD),
                ruinFields: new mE(...nD),
                saltFlats: new kE(...nD),
                survivorGrove: new TE(...nD)
              },
              uD = (0, kD.h)(aD);
            return Object.keys(sD).map((DD => ({
              biome: ID[DD],
              frequency: sD[DD],
              altBiome: null,
              ...uD
            })))
          }
        }
      },
      402: (DD, ED, aD) => {
        aD.d(ED, {
          e: () => cD
        });
        class cD {
          constructor(DD, ED) {
            this.keyToValueTable = DD, this.valueToKeyTable = void 0;
            const aD = {};
            for (const cD in this.keyToValueTable) {
              const DD = this.keyToValueTable[cD];
              if (void 0 !== aD[DD]) throw new Error(`Duplicate value found in bi-directional table: ${String(DD)}`);
              aD[DD] = "string" === ED ? cD : Number(cD)
            }
            this.valueToKeyTable = aD
          }
          get(DD) {
            return this.keyToValueTable[DD]
          }
          entries() {
            return Object.keys(this.keyToValueTable).map((DD => {
              const ED = this.keyToValueTable[DD];
              return [this.valueToKeyTable[ED], ED]
            }))
          }
          reverseGet(DD) {
            return this.valueToKeyTable[DD]
          }
        }
      },
      67126: (DD, ED, aD) => {
        aD.d(ED, {
          c: () => mD
        });
        var cD = aD(67135);
        class mD {
          constructor(DD, ED, aD, mD) {
            let kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new cD.d,
              TD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
                x: 0,
                y: 0,
                z: 0
              },
              vD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              nD = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
            this.name = DD, this.startOffset = ED, this.dimensions = aD, this.rleChunkStorage = mD, this.blockData = kD, this.pasteOffset = TD, this.lobbyCode = vD, this.disjoint = nD
          }
          getRLEChunk(DD, ED, aD) {
            return this.rleChunkStorage.get(DD, ED, aD)
          }
          getNumRLEChunks() {
            return this.rleChunkStorage.getNumItems()
          }* getRLECoords() {
            const DD = [0, 0, 0];
            for (const {
                x: ED,
                y: aD,
                z: cD
              }
              of this.rleChunkStorage) DD[0] = ED, DD[1] = aD, DD[2] = cD, yield DD
          }
        }
      },
      67135: (DD, ED, aD) => {
        aD.d(ED, {
          d: () => cD
        });
        class cD {
          constructor() {
            this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
          }
          set(DD, ED, aD, cD) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const mD = 1023 & DD | (1023 & ED) << 10 | (1023 & aD) << 20;
            let kD = cD;
            if (nD(DD) && nD(ED) && nD(aD) || (kD = new sD(DD, ED, aD, cD), this.hasBoxes = !0), Math.abs(DD) < 512 && Math.abs(ED) < 512 && Math.abs(aD) < 512) {
              const DD = this.unbox(this.zeroStorage.get(mD));
              return this.zeroStorage.has(mD) || this.itemCount++, this.zeroStorage.set(mD, kD), DD
            }
            const TD = DD >> 10 & 1023 | (ED >> 10 & 1023) << 10 | (aD >> 10 & 1023) << 20;
            let vD = this.storage.get(TD);
            vD || (vD = new Map, this.storage.set(TD, vD));
            const ID = this.unbox(vD.get(mD));
            return vD.has(mD) || this.itemCount++, vD.set(mD, kD), ID
          }
          get(DD, ED, aD) {
            var cD;
            const mD = 1023 & DD | (1023 & ED) << 10 | (1023 & aD) << 20;
            if (Math.abs(DD) < 512 && Math.abs(ED) < 512 && Math.abs(aD) < 512) return this.unbox(this.zeroStorage.get(mD));
            const kD = DD >> 10 & 1023 | (ED >> 10 & 1023) << 10 | (aD >> 10 & 1023) << 20;
            return this.unbox(null === (cD = this.storage.get(kD)) || void 0 === cD ? void 0 : cD.get(mD))
          }
          remove(DD, ED, aD) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const cD = 1023 & DD | (1023 & ED) << 10 | (1023 & aD) << 20;
            if (Math.abs(DD) < 512 && Math.abs(ED) < 512 && Math.abs(aD) < 512) return void(this.zeroStorage.delete(cD) && this.itemCount--);
            const mD = DD >> 10 & 1023 | (ED >> 10 & 1023) << 10 | (aD >> 10 & 1023) << 20,
              kD = this.storage.get(mD);
            kD && kD.delete(cD) && this.itemCount--
          }
          removeBy(DD) {
            for (const {
                x: ED,
                y: aD,
                z: cD,
                val: mD
              }
              of this.iterate(!0)) {
              DD(ED, aD, cD, mD) && this.remove(ED, aD, cD)
            }
          }
          unbox(DD) {
            return this.hasBoxes && uD(DD) ? DD.val : DD
          }* iterate(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SD;
            const aD = this.mutationCount;
            for (const cD of ED(this.zeroStorage)) {
              if (!this.zeroStorage.has(cD)) continue;
              const ED = this.zeroStorage.get(cD);
              if (this.hasBoxes && uD(ED) ? yield {
                  x: ED.x,
                  y: ED.y,
                  z: ED.z,
                  val: ED.val
                } : yield {
                  x: mD(cD),
                  y: kD(cD),
                  z: TD(cD),
                  val: ED
                }, !DD && aD !== this.mutationCount) throw new CD
            }
            for (const cD of ED(this.storage)) {
              const mD = this.storage.get(cD);
              if (mD)
                for (const kD of ED(mD)) {
                  if (!mD.has(kD)) continue;
                  const ED = mD.get(kD);
                  if (this.hasBoxes && uD(ED) ? yield {
                      x: ED.x,
                      y: ED.y,
                      z: ED.z,
                      val: ED.val
                    } : yield {
                      x: vD(cD, kD, 0),
                      y: vD(cD, kD, 10),
                      z: vD(cD, kD, 20),
                      val: ED
                    }, !DD && aD !== this.mutationCount) throw new CD
                }
            }
          }
          entries() {
            return Array.from(this.iterate(!0))
          }
          iterateUnorderedAllowingMutation() {
            return this.iterate(!0, yD)
          }
          forEachUnordered(DD) {
            this.zeroStorage.forEach(((ED, aD) => {
              this.hasBoxes && uD(ED) ? DD(ED.x, ED.y, ED.z, ED.val) : DD(mD(aD), kD(aD), TD(aD), ED)
            })), this.storage.forEach(((ED, aD) => {
              ED.forEach(((ED, cD) => {
                this.hasBoxes && uD(ED) ? DD(ED.x, ED.y, ED.z, ED.val) : DD(vD(aD, cD, 0), vD(aD, cD, 10), vD(aD, cD, 20), ED)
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
            let DD = 0;
            for (const ED of this.storage.values()) DD += ED.size;
            return DD += this.zeroStorage.size, DD
          }
        }

        function mD(DD) {
          return DD << 22 >> 22
        }

        function kD(DD) {
          return DD << 12 >> 22
        }

        function TD(DD) {
          return DD << 2 >> 22
        }

        function vD(DD, ED, aD) {
          return ((DD >> aD & 1023) << 10 | ED >> aD & 1023) << 12 >> 12
        }

        function nD(DD) {
          return DD << 12 >> 12 === DD && (0 !== DD || 1 / DD > 0)
        }
        class sD {
          constructor(DD, ED, aD, cD) {
            this.x = DD, this.y = ED, this.z = aD, this.val = cD, ID.add(this)
          }
        }
        const ID = new WeakSet;

        function uD(DD) {
          return "object" === typeof DD && null !== DD && ID.has(DD)
        }

        function yD(DD) {
          return DD.keys()
        }

        function SD(DD) {
          return Array.from(DD.keys()).sort(((DD, ED) => DD - ED))
        }
        class CD extends Error {
          constructor() {
            super(`${cD.name} has been mutated during iteration`)
          }
        }
      },
      67107: (DD, ED, aD) => {
        aD.d(ED, {
          b: () => cD,
          d: () => TD
        });
        class cD {
          constructor(DD, ED, aD) {
            var cD;
            this.name = DD, this.max = ED, this.bJ = aD, this.head = new vD(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
            const mD = setInterval((() => {
              this.dropIdleEntriesIfDue(Date.now())
            }), aD);
            null === (cD = mD.unref) || void 0 === cD || cD.call(mD)
          }
          setMax(DD) {
            for (this.max = DD; this.size > DD;) this.drop(this.head.prev)
          }
          partition() {
            return new mD(this)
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
          recordLookup(DD) {
            if (void 0 !== DD) return this.hits++, DD.epoch = this.epoch, this.head.next !== DD && (nD(DD), this.linkFirst(DD)), DD.value;
            this.misses++
          }
          add(DD) {
            this.dropIdleEntriesIfDue(Date.now()), DD.epoch = this.epoch, this.linkFirst(DD), this.size++, this.size > this.max && this.drop(this.head.prev)
          }
          replace(DD, ED) {
            nD(DD), this.size--, this.add(ED)
          }
          dropIdleEntriesIfDue(DD) {
            DD - this.epochStartMs >= this.bJ && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = DD)
          }
          dropEntriesIdleSince(DD) {
            for (; this.size > 0 && this.head.prev.epoch < DD;) this.drop(this.head.prev)
          }
          drop(DD) {
            nD(DD), DD.entries.delete(DD.key), this.size--
          }
          linkFirst(DD) {
            const ED = this.head.next;
            DD.prev = this.head, DD.next = ED, ED.prev = DD, this.head.next = DD
          }
        }
        class mD {
          constructor(DD) {
            this.partitioner = DD, this.entries = new Map
          }
          get(DD, ED) {
            return this.partitioner.recordLookup(this.entries.get(TD(DD, ED)))
          }
          set(DD, ED, aD) {
            const cD = TD(DD, ED),
              mD = new vD(cD, aD, this.entries),
              kD = this.entries.get(cD);
            this.entries.set(cD, mD), void 0 === kD ? this.partitioner.add(mD) : this.partitioner.replace(kD, mD)
          }
        }
        const kD = 2 ** 25;

        function TD(DD, ED) {
          return DD > -kD && DD < kD && ED > -kD && ED < kD ? DD * (2 * kD) + ED : `${DD}|${ED}`
        }
        class vD {
          constructor(DD, ED, aD) {
            this.key = DD, this.value = ED, this.entries = aD, this.prev = this, this.next = this, this.epoch = 0
          }
        }

        function nD(DD) {
          DD.prev.next = DD.next, DD.next.prev = DD.prev
        }
      },
      67137: (DD, ED, aD) => {
        function cD(DD) {
          const ED = atob(DD),
            aD = new Uint8Array(ED.length);
          for (let cD = 0; cD < ED.length; cD++) aD[cD] = ED.charCodeAt(cD);
          return aD
        }
        aD.d(ED, {
          d: () => cD
        })
      },
      67112: (DD, ED, aD) => {
        aD.d(ED, {
          e: () => iD,
          h: () => ND,
          l: () => KD,
          n: () => hD,
          p: () => YD,
          s: () => OD,
          w: () => HD,
          y: () => oD,
          z: () => ZD,
          B: () => gD,
          F: () => zD,
          G: () => QD,
          J: () => RD,
          K: () => rD,
          O: () => xD,
          S: () => fD,
          T: () => BD,
          W: () => LD,
          Y: () => qD,
          Z: () => UD,
          _: () => pD,
          cb: () => lD,
          fb: () => XD,
          hb: () => JD,
          kb: () => tD
        });
        var cD = aD(67057),
          mD = aD(433),
          kD = aD(67114),
          TD = aD(67121),
          vD = aD(67126),
          nD = aD(67135),
          sD = aD(67137);

        function ID(DD, ED, aD) {
          const cD = new nD.d;
          for (const kD of aD) {
            const DD = cD.get(kD.chunkX, kD.chunkY, kD.chunkZ);
            if (!(0, mD.L)(DD)) throw new Error(`Duplicate chunk at ${kD.chunkX}, ${kD.chunkY}, ${kD.chunkZ}`);
            cD.set(kD.chunkX, kD.chunkY, kD.chunkZ, kD.rle)
          }
          return new vD.c(DD, {
            x: 0,
            y: 0,
            z: 0
          }, ED, cD)
        }
        const uD = {
          treeJungleLarge1: ID("treeJungleLarge1", {
            x: 31,
            y: 33,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("gIACAA==")
          }]),
          treeJungleLarge2: ID("treeJungleLarge2", {
            x: 28,
            y: 35,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("gIACAA==")
          }]),
          treeMapleLarge1: ID("treeMapleLarge1", {
            x: 24,
            y: 27,
            z: 24
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }]),
          treeMapleLarge2: ID("treeMapleLarge2", {
            x: 32,
            y: 34,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0AAdIBAgAB0gEYAAHSAQEAAdIBAQAE0gEXAAjSARMAAtIBAgAB0gECAAHSAQQAAtIBEgAB0gEBAAHSAQMAA9IBAwAB0gETAAHSAQoAAdIBDAAD0gECAAHSAQEAAdIBGAAD0gEBAATSARkAAtIBAeMPAdIBAQAD0gEWAAHSAQEAAtIBBQAB4w8YAAHjDwHSAQEAAdIBHwAB0gEBAAHSAaoFAAHSAQIAAdIBAQAB0gEOAAHSAQYAAdIBAwAB0gECAALSAQHjDw0AAdIBBAAC0gEEAAHSAQIAA9IBAQAC0gENAAHSAQQAAeMPAQAB0gEBAAfSARQABNIBAQAC0gEBAAPSAQEAAtIBFAAC0gECAAPSAQEAAdIBAQAB0gEMAAHSAQEAAdIBAeMPAdIBAwAB0gEBAAHSAQMAAdIBEQAB0gECAAHSAQHjDwEAAtIBFgAD0gEBAAHSAQMAAtIBFgAB0gECAALSAQEAAdIBGQAB0gEFAALSAQEAAdIBHAAD0gEdAAHSAR8AAdIB3QQAAdIBAQAB0gEGAAHSAQUAAQkDAAHSAQwAA9IBBAAB0gEBAALSAQMAAdIBAQAB0gEBAAHSAQ4AAtIBBAAB0gEBAAHSAQMAAuMPAQAB0gEB4w8B0gEB4w8MAAHSAQUAAdIBAQAB0gECAAHSAQEABdIBFAAB0gEBAAHSAQMABdIBAgAB4w8UAAHSAQIAAtIBAQAD0gEPAAHjDwcAAdIBBAAC0gEQAALSAQEAAtIBAQAB0gEXAAHjDwEABdIBAQAB0gEYAAHSAQHjDwHSAQEAAtIBAQAC0gEWAAXSAQIAAdIBGgAC0gEfAAHSAQIAAdIBAQAB0gEdAAHSAb0DAAHSAQIAAdIBHQAB0gF9AALSAQEAAdIBBgAC0gEBAAHSAQEAAQkBAAHSAQ0AAdIBAgABCQHSAQQAAtIBAQAB0gEBAAHSAQMAAtIBDgAC0gEGAALSAQIAAtIBAgAB0gENAAHSAQEAAdIBAQAB0gECAAEJAtIBAQAB0gECAAHSAQEAAtIBAQAB0gEMAAHSAQcAAdIBAwAG0gEVAAHSAQQAA9IBAQAB4w8B0gEcAAHjDwLSAQ4AAtIBAeMPAQAB0gEBCQIAAtIBFgAE0gEBAAHSAQEAA9IBFwAB0gEBAAPSAQEAAdIBAQAB0gEWAALSAQEABNIBGQAB0gEBAAXSARkAAdIBAQAC0gEBAAPSARsAAdIBAgAB4w+9AwAC0gEdAAPSAQEAAdIBHAAB0gFgAALSAQMAAQkB0gEBAAHSAQIAAgkDAAHSAQsAAdIBAQkB0gEBCQYABtIBAQABCQEAA9IBCQAB0gEBAAXSAQQABNIBAeMPBAAB4w8B0gEMAAHjDwHSAQEAAtIBAgkD0gEDAAHSAQYAAdIBCwAB0gEFAAHSAQEJBAAC0gEBAAHSAQQAAdIBEQAD0gEDAAPSAREAAtIBAQkDAAHSAQEAAdIBBQAC0gENAAHSAQEAAtIBAgABCQHSAQEAAdIBFgAB0gEB4w8G0gEBAAHSAQEAAdIBFQAC0gECAAPSAQEAAdIBFwAC0gEBAATSARkAAtIBAQAG0gEYAAHSAQEABNIBGwAB4w8BAAHSAQEAAdIBvAMAAdIBAQAD0gEbAAPSAR4AAtIBAeMPSQAB0gERAALSAQIJBAABCQMAAgkB4w8DAAHSAQwAAtIBAQkB0gEBAAHSAQEJBAAB0gEDAALSAQIAAeMPAdIBDgAD0gEBCQMAAdIBAwAC0gECAAHSAQEAAtIBCgAB0gEBAATSAQIAA9IBAgAC0gEB4w8BAAHSAQEABNIBCwAB0gELAAHSAQIAAdIBAgAB4w8C0gERAAHjDwLSAQMAAdIBAgAB0gEBAALSAQ0AAdIBAQkBAAHjDwIAAdIBAeMPAwAB4w8B0gEQAALSAQEABdIBAeMPAQAB0gEVAALSAQMABdIBGgAC0gEB4w8B0gECAAHSARUAAdIBAwAB0gEBAALSARkAAeMPAdIBAeMPAdIBAQAB0gEcAAXSARsABNIBHgAB4w+eAwAB0gEBCQHSAR0AAdIBAQAC0gEbAALSAQEAAdIBHQAB0gEFAAEJHwADCQQAAdIBEQAB0gEBAAEJBwABCQEAAdIBAQAB0gEQAAPSAQEAAdIBAQkHAAHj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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("gIACAA==")
          }]),
          treePalmLarge1: ID("treePalmLarge1", {
            x: 11,
            y: 14,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
          }]),
          treePalmLarge2: ID("treePalmLarge2", {
            x: 13,
            y: 16,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcAAeYP+aQBAA==")
          }]),
          treePineLarge1: ID("treePineLarge1", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4AAtABHgAB0AEfAAHQAb0GAAHQAQEAAagNAdABGgAD0AEB5A8E0AEaAAHQAQEKA9ABHAAD0AG7BwAG0AEcAAHQAQEAAdABj4cBAA==")
          }]),
          treePineLarge2: ID("treePineLarge2", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoAAdABAwoB0AEcAAHQAQEKAdABHQAB0AEB5A8B0AEdAALQAZwGAAfQARwAAdABHAAC0AEB5A8F0AEZAALQAQEKAdABAeQPAtABGgAB0AEB5A8BCgHQAR0AAtAB2wYAB9ABOgAC0AEB5A8C0AEdAAHQAQHkDwLQAR0AAdAB/QYAA9ABAeQP8ncA")
          }]),
          treeSpectralLarge1: ID("treeSpectralLarge1", {
            x: 37,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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AuAMAv8MAwAD/wwTAAH/DAEAA+AMBQAC4AwB/wwTAAH/DAEAA+AMBAAF/wwHAAL/DAkAAv8MAuAMAf8MAQAB/wwCAAH/DAHgDAEAAeAMCAAD/wwDAAHgDAQAAf8MAgAB4AwFAAT/DAgABP8MAQAD4AwDAAH/DAEAAf8MAQAB/wwEAAHdDALgDAH/DAcABv8MA+AMAwAB/wwBAAHgDAH/DAEAAeAMBwAB/wwFAALgDAP/DAMAAuAMCAAB/wwLAAH/DAEAAf8MAuAMBQAB/wwXAAHgDAL/DBsAAf8MAgAB/wwB4AwB/wwGAATgDAQAAf8MDgAB4AwBAAH/DAYABOAMBAAB/wwSAAPgDAMABv8MAQAB/wwNAAH/DAHgDAIAA+AMAf8MAgAH/wwBAAH/DMcDAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAC/wwB4AwB/wwUAALgDAH/DAUAAf8MAuAMAv8MEgAE4AwFAAb/DBEAA+AMAQAB/wwFAAHgDAb/DAMAAv8MCAAB/wwD4AwD/wwDAAHgDAMAAf8MAwAC4AwCAAP/DAMAAuAMAgAD4AwBAAHgDAH/DAHgDAQAAf8MBgAC/wwC4AwD/wwB4AwCAATgDAEAAf8MAwAB/wwLAAP/DAEAAuAMBQAD4AwCAAH/DAMAAf8MDgAB4AwD/wwFAAHgDBcAAf8MAeAMAf8MBgAB4AwUAAH/DAHgDAH/DAcAA+AMDAAB/wwIAAHgDAQAAeAMAf8MAQAB3QwD4AwCAAH/DAgAAf8MAwAB/wwIAAPgDAIAAd0MA/8MAQAB/wwIAAH/DAMAAf8MAwAB/wwB4AwB/wwCAALgDAL/DAEABv8MiQUAAuAMFAAC4AwGAAL/DAPgDAEAAf8MDwAD4AwIAAT/DALgDA4AB+AMBAAB/wwBAAL/DAEAAv8MAuAMAf8MAQAC4AwBAAHgDAMABuAMAv8MAQAB/wwBAAH/DAQAAf8MAeAMAwAC4AwBAAbgDAEABuAMAQAB/wwOAAL/DAEAA+AMAQAH4AwDAAH/DBEAAf8MAuAMAf8MBQAB4AwFAAP/DAEAAf8MDQAB/wwGAAPgDAQAA/8MAQAB/wwMAAL/DAUABOAMBAAD/wwBAAH/DAwAAf8MAwAB/wwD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/wwCAAL/DAHgDAH/DAkAAv8MAgAB/wwDAAL/DAEAAf8MAuAMAQAB/wwBAAHgDAEAAeAMAf8MAeAMAf8MCQAD/wwFAAHgDAEAAv8MAQAC4AwB/wwB4AwB/wwCAAHgDAL/DAwAAv8MBAAB/wwB4AwD/wwBAAL/DAEAAf8MAQAD/wwJAAL/DAHdDAYAAf8MAQAB3QwBAALgDAL/DAEAA/8MVgAH4AwaAAXgDPgDAAHgDB8AAuAMIAAB4AwyAAH/DAEAAf8MHwAB4AwdAAH/DAEAAv8MAQAB/wwbAAP/DAHgDAoAAuAMEAAB4AwBAAH/DAgAAv8MBOAMBQAB/wwUAAH/DAEAAf8MBuAMAf8MAgAB/wwSAAn/DAHgDAEAA+AMEgAB/wwBAAL/DAHgDAEAAf8MAeAMAQAC/wwB3QwUAAH/DAMAAd0MAf8MAd0MAf8MAQAB3QwB/wxYAAXgDJAEAAH/DB8AAf8MEgAB/wwMAAH/DBIAAf8MDAAB/wwKAAH/DAcAAf8MCwAB/wwB4AwKAAH/DAcAAf8MCwAB4AwB/wwBAAH/DAgAAf8MBwAB/wwLAAL/DAoAAf8MBwAB/wwOAAH/DAgAAf8MAeAMBgAB/wwNAAH/DAcAAf8MAQAG4AwB/wwB4AwB/wwYAAH/DAfgDBcAAeAMAv8MA+AMAv8MAQAC/wwVAAHgDAH/DAEAA/8MAQAD/wwYAAL/DAHdDAH/DAHgDJkGAAH/DBMAAf8MAQAB4AwJAAH/DBMAAeAMCwAB/wwfAAL/DAMAA+AMAf8MFAAC4AwBAAP/DAbgDAH/DBMAAv8MAQAC4AwD/wwD4AwC/wwUAAv/DBkAA/8MAd0MAf8MAeAMAf8M2gUAAf8MHwAB/wwCAAH/DBMAAf8MCAAB/wwCAAH/DAIAAf8MEAAB/wwIAAH/DAIAAf8MAgAB/wwQAAH/DAcAAf8MAeAMAgAB/wwCAAH/DBAAAf8MAQAD/wwHAAH/DAEAAv8MDwAB/wwC4AwD/wwB4AwBAAH/DAEAAf8MAQAD4AwBAAH/DA8ABv8MAuAMAgAB/wwB4AwB/wwC4AwC/wwRAAH/DAEAAv8MAeAMAf8MAeAMBP8MAeAMAQAB4AwB/wwRAAHdDAL/DAHdDAIAAd0MAf8MAt0MAQAD/wyvBgAB/wwfAAH/DAMAA/8MAwAB/wwVAAH/DAIABf8MAgAB/wwEAAH/DBAAAf8MAQAB4AwF/wwB4AwBAAH/DAIAAf8MAgAB/wwQAAf/DALgDAH/DAHgDAX/DBEAAf8MAQAD/wwC4AwD/wwCAAHdDAH/DAHdDBIABf8MAgAB3QzZBQAB/wwfAAH/DB8AAf8MCwAB/wwTAAH/DAsAAf8MEgAB4AwD/wwJAAH/DBEABv8MCAAB4AwQAAH/DAHgDAX/DALgDAQAAv8MAeAMEAAH/wwF4AwBAAHgDAH/DBEAAd0MBv8MA+AMAf8MBAAB/wwRAAHdDAH/DALdDAL/DAHdDAL/DEgA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHgDAIAAf8MHAAD4AwB/wwcAAHgDAP/DJwFAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MXwAB/wwfAAHgDAH/DB4AAf8MHwAC/wwBAAHgDBwABP8MnAYAAf8MfwAB/wwfAAH/DB8AAf8MAeAMAf8MHQAB/wygDwAB/wwfAAH/DB8AAf8MHwAB/wzeDgAB/ww/AAH/DL8IAAH/DB8AAf8M3wYAAf8MHwAB/wwfAAHgDP8wAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAC/wwB4AwBAAHgDAQAAd0MAuAMEwAB4AwD/wwB4AwB/wwFAAL/DBUAAf8MAQAB3QwB/wwGAAH/DBQAAf8MAd0M/QYAAf8MAeAMA/8MAwAD/wwC4AwB/wwB4AwQAAH/DAEABP8MBAAC/wwB4AwC/wwRAAb/DAQABP8MFAAC/wwJAAHdDBQAAv8M/QYAAeAMBf8MBAAC4AwTAAf/DAMAAuAMA/8MEQAH/wwDAAHdDAIAAf8MEwAE/wwB3QwcAAHdDPwGAAH/DALgDAX/DAEAAeAMBP8MAQAC4AwPAAL/DAHgDAX/DAIAAv8MAt0MAf8MEQAB/wwB4AwG/wwKAAH/DA8AAf8MAd0MA/8MCwAB/wwPAAH/DA8AAf8M5gYAAv8MBgAC4AwF/wwB4AwBAAX/DAsAAf8MBQAB/wwBAAHgDAX/DAMAAv8MAd0MDAAB3QwFAAHgDAEABv8MEAAB/wwIAAH/DAHdDAEAAf8MAd0MAf8MGgAB/wz2BgAB/wwHAAH/DALgDAEAA/8MAQAH/wwDAAH/DAQAAv8MAuAMBAAC/wwB4AwB/wwBAAP/DAEAAv8MAd0MA/8MBAAB/wwEAAH/DAHgDAHdDAL/DAIAA/8MAuAMAQAD/wwLAAH/DAQAAv8MBwAB4AwB/wwB3QwBAAH/DAwAAv8MHwAB/wzmBgAB4AwBAAL/DAMAAf8MAuAMAf8MAeAMAgAI/wwJAAL/DALgDAQABP8MAwAH/wwKAAP/DAQAAv8MAeAMAf8MBQAB3QwC/wwEAAL/DALgDAYAAf8MBQAC4AwD/wwMAAPgDA0AAd0MEAAC3QzpBgAC4AwB/wwBAAH/DAEAAeAMAf8MAwAH/wwBAAH/DAsAAeAMAf8MAQAB/wwBAAL/DAHgDAH/DAMABf8MAwAB/wwB4AwB/wwIAAP/DAMAAf8MAd0MAv8MBAAD/wwB3QwB/wwCAALgDAEAAf8MBwAC/wwDAAH/DAIAAt0MCAAB/wwDAAH/DAEAAf8MHwAB/wziBgAB/wwDAAH/DAEAAf8MAQAD/wwDAAH/DAHdDAH/DAEABv8MAQAB4AwGAAL/DAIAAv8MAQAE/wwB4AwB/wwB4AwB/wwDAAb/DAIAAuAMBAAC/wwCAAf/DAHdDAP/DAQACP8MBgAB/wwBAAL/DAkAAf8MCAAB3QwC/wwIAAP/DBMAAv8MCQAB/wwB3QwUAAH/DAHdDMwGAAX/DAEAAv8MAeAMAwAE/wwE4AwBAAH/DAMAAf8MAeAMAf8MBOAMBf8MAuAMAf8MBAAE/wwCAALgDAQAAf8MAQAB/wwC4AwI/wwBAAHdDAH/DAUAAd0MAv8MAQAC4AwB/wwB4AwEAAb/DAIAA/8MCgAD/wwB4AwC/wwGAAX/DBEAAf8MAd0MAeAMAQAC/wwEAAHdDAEAA/8MEwAB3QwIAAL/DBYAAf8MpgYAAf8MAQAE4AwF/wwBAAH/DAEAAf8MBgAF4AwBAAL/DAIAAeAMAf8MBOAMBv8MAQAC4AwGAAH/DAEABeAMBQAE4AwH/wwJAAH/DAEAAf8MAQAE4AwCAAHgDAH/DAPgDAL/DAHdDAH/DAHdDAL/DAoAAf8MAgAC/wwBAAHgDAH/DAMAAv8MAQAB/wwBAAH/DBAAAv8MAQAC/wwB4AwBAAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAF/wwEAAHdDAH/DBUAAv8MAd0MqAYAA+AMBf8MCQAB/wwE4AwBAAH/DAEAAf8MAwAB/wwBAATgDAX/DAkAAeAMBP8MA+AMAf8MAgAC/wwC4AwBAAf/DAkAAd0MBP8MA+AMAgAB/wwCAAH/DAHgDAL/DAHgDAHdDAL/DAHdDAsAAf8MAeAMA/8MA+AMAQAB3QwBAAT/DAHgDAH/DBAAAd0MAQAB/wwBAAP/DAIAAv8MAwAC/wwRAAH/DAHdDAIAAf8MAeAMBAAB/wwC3QwVAAL/DKgGAAH/DAPgDAf/DAcACP8MBgAH/wwBAAP/DAYABv8MAQAC4AwEAAL/DAMABP8MCwAC/wwB3QwB/wwE4AwDAAb/DBIAAf8MBOAMBAAB4AwB/wwBAAHgDAL/DBEAAeAMAf8MAuAMAf8MBAAB/wwB3QwC/wwB3QwSAAL/DAHgDAH/DAcAAd0MFQAC/wwB3QwB/wypBgAB/wwB3QwB/wwBAAX/DAcABP8MAQAB4AwB/wwGAAL/DAUABf8MBgAB/wwB3QwB/wwB4AwCAAHgDAgAAv8MBQAB/wwB3QwB/wwKAAL/DAPgDAYAA/8MEgAC/wwD4AwGAAHgDAH/DBMAAf8MAeAMA/8MBgAC/wwTAAHdDAP/DB4AAv8MqgYAAd0MAgAG/wwIAAHgDAEAAeAMAf8MAeAMAf8MDQAD/wwB3QwB/wwIAAP/DAEAAuAMDgAC/wwLAAL/DAPgDBwAAf8MA+AMHAAD/wweAAHdDAH/DAHdDMwGAAb/DAcAAv8MAgAB/wwQAAL/DAoAAd0MAv8MAQAB/wwB4AwOAAHdDA0AAv8MAuAMHQAC/wwB4AwcAAH/DAHdDAH/DAHgDB4AAv8MzgYAAv8MAd0MCQAB/wwBAAH/DCIAAeAMHgAC4AwdAAL/DAHgDBwAAf8MAQAC/wweAAHdDP8GAAL/DB8AAeAMHQAC/wwB4AwfAAHgDP4GAAH/DB8AAf8MHwAB4AwgAAH/DB4AAv8M3wcAAf8MgD8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, sD.d)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8MAd0MAf8MAd0MHAAB/wwfAAH/DD8AAf8M3wYAAf8MAeAMAv8MHAAB4AwC/wxdAAH/DP8GAAH/DAIAAf8MHAAD/wwdAAHgDAH/DAHdDB0AAeAMHwAB/wwfAAHdDOAGAAH/DB4AAv8MHgAB4AwB/wwfAAH/DB4AAf8MHwAB/wzgBgAB/wweAAL/DB4AAeAMAv8MHQAC/wwfAAH/DB4AAd0MgAcAAf8MPgAC/wweAAH/DL8HAAH/DB8AAf8MAQAB/wweAAH/DP4GAAH/DB8AAf8MHwAB/wwgAAH/DB4AAf8M/z4A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/DBwABP8MAgAB4AwdAAH/DAEAAf8MAeAMHgAB3QwB/wzYBAAB/wwcAAH/DAIAAf8MHAAB/wwCAAH/DBwAAf8MAgAB/wwcAAH/DAIAAf8MHAAC/wwB4AwB/wwcAAH/DALgDAL/DBsABv8MGgAB/wwB4AwG/wwXAAHgDAH/DAHdDAEAAf8MAwAC4AwXAAH/DAYAAv8MAeAMHAAD/wwB3QwB4AwfAAH/DB8AAf8MlwYAAuAMHAAC/wwD4AwBAAH/DBoABP8MAuAMGgAB3QwC/wwBAAL/DALgDAH/DBgAAf8MAeAMAwAC4AwB/wwdAAHdDAH/DAHdDAHgDB8AAf8MvgUAAf8MFgAB/wwIAAH/DBYAAf8MCAAB/wwWAAH/DAgAAf8MFgAB/wwBAAHgDAL/DAQAAf8MFgAB/wwB4AwB/wwBAAL/DAMAAf8MFwAB/wwC4AwB/wwB4AwC/wwBAAH/DBgAAf8MAeAMAf8MAQAB4AwD/wwZAAHdDAIAAd0MAf8MAd0MqtkBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }]),
          treeSpectralLarge2: ID("treeSpectralLarge2", {
            x: 34,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/DBwAAf8MwAUAAf8MHwAB/wwfAAH/DB4AAv8MHgAD/wwdAAP/DB0AA/8MHQAC/wweAAP/DB0AAv8MHgAD/wz/BQAB/wwfAAL/DBwABP8MHAAC/wwB3QwdAAL/DB4AAv8MHgAB/wwfAAHgDAH/DB4AAv8MoAYAAuAMHAAD/wwdAAL/DB4AAf8MAd0MHgAB/wwfAAH/DB8AAf8MHwAB/wyBBgAB/wwfAAL/DBwAA+AMHgAB4AweAAH/DL8HAAH/DAEAAf8MHQAC/wy+WQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, sD.d)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }])
        };

        function yD(DD, ED, aD) {
          const cD = new nD.d;
          for (const kD of aD) {
            const DD = cD.get(kD.chunkX, kD.chunkY, kD.chunkZ);
            if (!(0, mD.L)(DD)) throw new Error(`Duplicate chunk at ${kD.chunkX}, ${kD.chunkY}, ${kD.chunkZ}`);
            cD.set(kD.chunkX, kD.chunkY, kD.chunkZ, kD.rle)
          }
          return new vD.c(DD, {
            x: 0,
            y: 0,
            z: 0
          }, ED, cD)
        }
        const SD = {
          rockJungleLarge1: yD("rockJungleLarge1", {
            x: 30,
            y: 19,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }]),
          rockJungleLarge2: yD("rockJungleLarge2", {
            x: 29,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }]),
          rockJungleLarge3: yD("rockJungleLarge3", {
            x: 29,
            y: 22,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }]),
          rockJungleLarge4: yD("rockJungleLarge4", {
            x: 29,
            y: 24,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }]),
          rockJungleLarge5: yD("rockJungleLarge5", {
            x: 32,
            y: 25,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }]),
          rockJungleLarge6: yD("rockJungleLarge6", {
            x: 30,
            y: 28,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }]),
          rockSnowLarge1: yD("rockSnowLarge1", {
            x: 36,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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AR0LHBQAAR0KHAEdFAAB3QwBHQkcAdUMFQACHQHVDAccAd0MFQAB3QwDHQYcFwAC3QwBHQYcGQAB3QwFHAEdGgABHQQcAdUMGgACHQIcAdUMAd0MGgAB3QwBHQEcAdUMAR0SABMcBh0GHAEAExwE3QwCHQYcAQATHAQAAt0MBhwBAAEdERwBHQYABhwBAAEdERwBHQYABhwBAAHdDBEcAd0MBgAGHAIAERwHAAYcAgARHAcABhwCABEcBwABHQUcAgABHQ8cAdUMBwABHQUcAgABHQ8cAR0HAAHdDAUcAgAB3QwPHAHdDAgABRwDAA8cCQAFHAMADxwJAAUcAwAPHAkAAR0EHAMAAdUMDRwBHQkAAdUMBBwDAAEdDRwBHQkAAd0MBBwDAAHdDA0cAd0MCgADHAHVDAQADRwLAAIcAh0EAA0cCwACHAEdAd0MBAABHQwcCwABHAEdAd0MBQABHQwcCwACHQYAAd0MDBwLAAEdAd0MBwAMHAsAAd0MCAABHQocAR0UAAEdChwBHRQAAd0MAR0JHAHdDBUAAdUMCRwWAAHdDAEdBxwBHRcAAh0GHAEdFwAB3QwBHQYcAd0MGAAB3QwB1QwEHAEdEgATHAMdAdUMAh0GHAEAExwF3QwB1QwGHAEAExwFAAHdDAYcAQATHAYABhwBAAEdERwBHQYABhwBAAHVDBEcAR0GAAYcAQAB3QwRHAHdDAYABhwCABEcBwABHQUcAgARHAcAAR0FHAIAERwHAAHdDAUcAgARHAgABRwCAAEdDxwB1QwIAAUcAgAB1QwPHAEdCAAFHAIAAd0MDxwB3QwIAAUcAwAPHAkAAdUMAxwBHQMADxwJAAEdAxwBHQMAAR0NHAHVDAkAAd0MAxwB3QwDAAEdDRwB1QwKAAMcBAAB3QwNHAHdDAoAAdUMARwB1QwFAA0cCwABHQHVDAEdBQANHAsAAd0MAR0B3QwFAAEdDBwMAAHdDAYAAR0MHBMAAd0MDBwUAAscAR0UAAEdChwBHRQAAR0KHAHdDBQAAd0MAR0JHBYAAR0IHAHVDBYAAd0MAdUMBxwBHRcAAdUMBhwBHQHdDBcAAd0MBhwBHRIAExwB3QwBHQLVDAIdBhwBABMcAQAE3QwBHQYcAQATHAUAAd0MAR0FHAEAExwGAAEdBRwBABMcBgAB3QwFHAEAAR0RHAEdBwAFHAEAAR0RHAEdBwAFHAEAAd0MERwB3QwHAAUcAgARHAgABRwCABEcCAAFHAIAAR0QHAgAAR0DHAEdAgABHQ8cAR0IAAEdAxwBHQIAAd0MDxwBHQgAAd0MAxwB3QwDAA8cAd0MCQADHAQADxwKAAHVDAEcAR0EAA8cCgABHQEcAdUMBAAPHAoAAd0MAdUMAd0MBAABHQ0cAR0LAAEdBQABHQ0cAR0LAAHdDAUAAd0MDRwB3QwSAA0cEwANHBMAAR0LHAEdEwABHQscAR0TAAHdDAEdChwB3QwUAAEdChwVAAHdDAocFgABHQkcFgABHQgcAR0WAAHdDAgcAR0XAAccAR0B3QwXAAHVDAYcAR0SABMcAR0B3QwCHQHVDAEdBhwBABMcAd0MAQAE3QwBHQUcAQATHAYAAh0DHAEdAQATHAYAAd0MAR0DHAEdAQABHREcAR0HAAHdDAMcAd0MAQAB1QwRHAEdCAADHAIAAd0MERwB3QwIAAMcAwARHAkAAR0BHAEdAwARHAkAAx0DAAEdEBwJAAHdDAEdAd0MAwABHRAcCgAB3QwEAAHdDA8cAR0QAA8cAR0QAA8cAd0MEAAPHBEADxwRAAEdDRwB1QwRAAEdDRwB1QwRAAHdDA0cAd0MEgABHQwcEwABHQwcEwAB3QwLHAEdFAALHAEdFAAB1QwKHAHdDBQAAdUMChwVAAHdDAEdCBwBHRYAAR0IHAHVDBYAAd0MCBwB3QwXAAgcGAAHHAEdGAABHQYcAR0YAAEdBRwBHQHdDBIAAR0SHAcdBRwBAAHdDBIcAh0E3QwFHQEcAgASHALdDAQAAd0MAx0B1QwBHQIAERwB1QwHAATdDAEdAgARHAEdCwAB3QwCABEcAd0MDgARHA8AERwPAAEdEBwPAAEdDxwBHQ8AAd0MDxwBHRAADxwB3QwQAAEdDhwRAAEdDhwRAAHdDA4cEgANHAEdEgANHAEdEgAB1QwMHAHdDBIAAR0MHBMAAd0MDBwUAAscAR0UAAscAR0UAAIdCRwB3QwUAAIdCRwVAALdDAgcAR0XAAgcAR0XAAEdBxwB3QwXAAEdBxwYAAHdDAYcAR0ZAAYcAR0ZAAUcAR0B3QwZAAEdBBwBHRMAAd0MFBwFHQHVDAQcAgAUHAXdDAEdBBwCABIcAR0B1QwFAAHdDAEdAxwCABIcAR0B1QwGAAEdAxwCABIcAt0MBgAB3QwDHAIAAR0RHAkAAxwCAAHVDBEcCQADHAIAAd0MERwJAAMcAwAPHAHVDAEcCQABHQIcAwABHQ4cAdUMARwJAAEdAhwDAAEdDhwB3QwBHAkAAd0MAh0DAAHdDA4cAQABHQoAAh0EAA4cAQAB1QwKAALdDAQADRwB1QwBAAHdDBAAAR0MHAEdEgABHQwcAd0MEgAB3QwMHBQADBwUAAscAR0UAAMdCBwBHRQAAx0IHAHdDBQAA90MCBwYAAccAR0YAAccAR0YAAEdBhwB3QwYAAEdBhwZAAHdDAUcAR0aAAUcAR0aAAQcAdUMAd0MGgAEHAHVDBsAAR0CHAEdAd0MGwABHQEcAh0VABQcAdUMBR0EHAIAFBwBHQXdDAQcAgAUHAHdDAUABBwCAAEdEhwBHQYABBwCAAEdEhwB1QwGAAQcAgAB3QwBHQ4cAR0CHAHdDAYABBwDAAEdDhwBHQIcBwABHQMcAwAB3QwOHAHdDAIcBwABHQMcBAAOHAEAAhwHAAHdDAMcBAABHQ0cAQACHAgAAxwEAAIdDBwBAAEcAR0IAAEdARwBHQQAAd0MAdUMCxwBHQEAARwBHQgAAR0BHAHVDAUAAd0MCxwBHQEAARwB3QwIAAHdDAHVDAHdDAYACxwB3QwBAAEcCgABHQcACxwCAAEcCgAB3QwHAAscAgABHBIAChwBHQIAAdUMEgABHQkcAdUMAgABHRIAAh0IHAHdDAIAAd0MEgAB3QwB1QwBHQccFwAB3QwBHQYcAdUMGAAB3QwBHQUcAR0ZAAEdBRwB3QwZAAHdDAQcAR0bAAQcAR0bAAMcAR0B3QwbAAEdAhwB1QwcAAEdARwBHQHdDBwAAd0MARwBHR4AAR0B3QweAAEdHwAB3QwWAAHVDBQcBB0B1QwEHAIAAR0THAIdBN0MBBwCAAHdDBMcAR0B3QwEAAQcAwATHAHdDAUABBwDAAEdEhwGAAQcAwABHRIcBgAEHAMAAd0MEhwGAAQcBAAB1QwMHAEdAxwB1QwGAAEdAxwEAAEdDBwB1QwDHAHVDAYAAR0DHAQAAd0MAR0LHAHdDAMcAd0MBgAB3QwDHAUAAR0LHAEAAxwIAAMcBQAB3QwLHAEAAxwIAAMcBgABHQkcAR0BAAMcCAABHQEcAdUMBgACHQgcAR0BAAMcCAABHQEcAR0GAAHdDAHVDAgcAd0MAQACHAEdCAAB3QwBHQHdDAcAAd0MCBwCAAIcAR0JAAEdCQAHHAEdAgACHAHdDAkAAd0MCQABHQYcAR0CAAIcFAAB1QwBHQUcAd0MAgACHBQAAd0MAh0EHAMAARwBHRUAAd0MAR0DHAEdAwABHAEdFgAB3QwDHAEdAwABHAHdDBcAAx0B3QwDAAEcGAABHQLVDAQAAR0YAAPdDAQAAR0fAAHdDM8BAAHdDBUcAdUMAx0EHAMAAR0SHAEdAdUMAR0C3QwBHQQcAwABHRIcAh0B3QwCAAHdDAQcAwAB3QwNHAEdBBwC3QwEAAQcBAABHQwcAR0EHAYABBwEAAHVDAwcAd0MBBwGAAEdAxwEAAHdDAwcAQAEHAYAAR0DHAUAAR0LHAEABBwGAAHdDAMcBQABHQocAR0BAAMcAR0HAAMcBQAB3QwKHAEdAQADHAEdBwADHAYAAR0JHAHdDAEAAxwB3QwHAAHVDAEcAR0GAAHVDAkcAgADHAgAAR0BHAEdBgAB3QwBHQccAR0CAAMcCAAB3QwBHQHdDAcAAR0HHAEdAgADHAkAAR0IAAHdDAccAd0MAgADHAkAAd0MCQABHQYcAwADHBMAAR0FHAHVDAMAAhwB1QwTAAHdDAHVDAQcAR0DAAIcAdUMFAABHQHVDAIcAR0B3QwDAAIcAd0MFAAB3QwB1QwCHAEdBAACHBYAAd0MAh0B3QwEAAEcAR0XAAIdBQABHAEdFwAC3QwFAAEcAd0MHgABHR8AAR0fAAHdDNABAAHdDBUcBB0DHAQAAR0SHAIdAt0MAh0DHAQAAR0RHAMdAgAC3QwDHAQAAd0MCxwB1QwFHAEdAt0MBAADHAUAAR0KHAEdBRwB3QwGAAMcBQABHQocAd0MBRwHAAEdAhwFAAHdDAocAQAFHAcAAR0BHAEdBgAJHAIdBRwHAAHdDAIdBgABHQgcAh0EHAEdCAABHQHdDAYAAR0IHALdDAQcAR0IAAHdDAcAAd0MAR0HHAIABBwB3QwRAAEdBhwBHQIABBwSAAHdDAEdBRwBHQIABBwTAAEdBBwB1QwB3QwCAAQcEwAB3QwB1QwDHAEdAwADHAEdFAABHQIcAR0B3QwDAAMcAR0UAAHdDAMdBAADHAHdDBUAAh0B3QwEAAMcFgAC3QwFAAMcHQACHAEdHQABHQHVDAEdHQACHQHdDB0AAt0MsgIAFxwCAAIcBQAXHAIAAR0BHAUAAR0WHAIAAh0FAAEdFRwBHQIAAd0MAR0FAAHdDBUcAR0DAAHdDAYAAdUMFBwB3QwKAAEdDxwB1QwDHAEdCwAB3QwBHQYcAh0FHAHVDAEdAhwCHQwAAR0FHAEdAdUMAR0FHAEdAd0MAtUMAR0B3QwMAAHdDAEdAxwC1QwC3QwFHAHdDAEAAh0B3QwOAAEdAxwBHQHdDAIABBwBHQIAAt0MDwAB3QwB1QwCHQHdDAMAAR0DHAEdFAADHQQAAR0DHAHdDBQAA90MBAAB3QwDHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MswMAAR0OHAEABxwB1QwCHAYAAd0MFhwB3QwCHAcAAR0VHAEAAhwHAAHVDAEdExwBHQEAAh0HAAHdDAIdARwEHQ0cAR0BAAIdCAAB3QwDHQLVDAIdDBwB3QwBAALdDAkAAd0MAR0E3QwBHQwcDgAB3QwEAAHdDAEdBBwB1QwGHBQAAR0C1QwEHQUcFAAB3QwBHQLVDAEdAd0MAdUMBRwVAATdDAEAAd0MBRwbAAUcGwAB1QwEHBsAAR0EHBsAAd0MBBwcAAQcHAAEHBwAAR0CHAEdHAABHQIcAR0cAAHdDAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AARwfAAEcHwABHR8AAR0fAAHdDKsBAAEdGRwGAAEdGRwGAAHdDAHVDBgcBwADHRMcAR0CHAcAAd0MAx0B1QwCHQ8cAdUMAhwIAALdDAEdAtUMAR0B1QwOHAHdDAIcCgAE3QwBHQHVDAwcAR0BAAIcDgAB3QwB1QwMHAEdAQABHQEcDwAB3QwEHAIdAdUMBRwB3QwBAAEdARwQAAEdAxwDHQUcAgAB3QwBHRAAAR0DHAPdDAUcAwAB1QwQAAHdDAMcAwAFHAMAAd0MEQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwBHQHdDAMABRwWAAEdBAAFHBYAAd0MBAAFHBsAAR0EHBsAAdUMBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwB1QwcAAEdAhwBHRwAAd0MAR0BHAHdDB0AAR0BHB4AAd0MARwfAAEdHwABHR8AAd0MSAAB3QwcHAQAHBwEAAQcAR0XHAQABBwCHRYcBAADHAEdAd0MAdUMAR0VHAQAAR0BHALVDAEAAd0MAdUMEhwBHQIcBAABHQEcAR0B3QwCAAHdDAMcAdUMAR0NHAEdAhwEAAHdDAEdAd0MBAABHQEcAdUMAh0FHAEdBhwBHQHdDAIcBQAB1QwFAAEdARwB1QwC3QwFHAEdBhwBHQEAAhwFAAHdDAUAAd0MAR0B3QwCAAUcAd0MBhwB3QwBAAHVDAEcDAABHQMABRwBAAEdBRwCAALVDAwAAd0MAwAFHAEAAR0FHAIAAd0MAR0QAAEdAxwBHQEAAd0MBRwDAAHdDBAAAR0DHAEdAgAFHBQAAd0MAxwB3QwCAAUcFQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwB1QwB3QwDAAUcFgABHQQABRwWAAHdDAQAAR0DHAHVDBsAAdUMAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MiQEAHRwDAB0cAwAFHAIdFhwDAAUcAdUMAR0THAHVDAIcAwAFHALdDAEdEhwB1QwCHAMAAR0DHAEdAgABHRIcAd0MAhwDAAEdAxwBHQIAAd0MAxwCHQUcAR0GHAHVDAEAAhwDAAHdDAMcAd0MAwADHALVDAUcAR0GHAHVDAEAAR0BHAQAAxwEAAMcAt0MBRwB3QwBHQUcAd0MAQABHQEcBAADHAQAAR0BHAEdAgAFHAEAAR0FHAIAAd0MAdUMBAAB1QwBHAEdBAADHQIABRwBAAHdDAUcAwABHQQAAR0BHAEdBAAB3QwBHQHdDAIABRwCAAUcAwAB3QwEAAHdDAEdAd0MBQAB3QwDAAUcAgAFHAkAAR0KAAEdAxwB1QwCAAUcCQAB3QwKAAEdAxwBHQIABRwUAAHdDAMcAd0MAgAFHBUAAxwDAAUcFQABHQEcAdUMAwABHQMcAR0VAAMdAwAB1QwDHAHVDBUAAd0MAR0B3QwDAAHdDAMcAd0MFgAB3QwFAAMcHQADHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MqQEAHRwDAB0cAwAFHAEdAdUMFhwDAAUcAdUMAR0THAIdARwDAAUcAt0MAR0DHAEdDRwEHQMABRwCAAEdAxwBHQYcAh0FHAEdAt0MAdUMAwAFHAIAAd0MAxwB3QwBHQUcAh0FHAHdDAIAAd0MAwABHQMcAR0DAAMcAQABHQUcAt0MBRwHAAHVDAMcAdUMAwABHQEcAR0BAAHdDAUcAgAFHAcAAd0MAxwB3QwDAAMdAgAFHAIABRwIAAMcBAAB3QwB1QwB3QwCAAUcAgAFHAgAAxwFAAHdDAMABRwCAAQcAR0IAAEdAhwJAAEdAxwB1QwCAAEdAxwB1QwIAAHVDAIcCQAB1QwDHAHVDAIAAR0DHAHdDAgAAd0MARwBHQkAAd0MAxwB3QwCAAHdDAMcCgABHAHVDAoAAdUMARwBHQQAAxwKAAEdAd0MCgABHQEcAR0EAAMcCgAB1QwLAAHdDAEdAd0MBAABHQEcAR0KAAHdDAwAAR0FAAEdARwBHRcAAd0MBQAB3QwBHQHdDB4AAR0fAAHdDMkCAB0cAwAdHAMABhwBHRQcAR0B1QwDAAUcAx0DHAHVDAEdDBwB1QwDHQMABRwBHQHdDAHVDAEdAdUMAx0FHAEdAdUMBBwB1QwCHQLdDAMAAR0DHAEdAd0MAQAB3QwC1QwBHQLdDAUcAx0DHAEdAt0MBQABHQMcAR0DAAPdDAIABRwC3QwBHQMcAd0MBwAB3QwDHAHdDAgABRwCAAHdDAMcCQADHAkAAR0DHAEdAwAB1QwBHAEdCQADHAkAAR0DHAEdAwABHQEcAdUMCQAC1QwBHAkAAd0MAxwB3QwDAAHdDAEdAd0MCQAC1QwBHAoAAxwFAAEdCgAC3QwBHQoAAdUMARwBHQUAAd0MDAAB1QwKAAHVDAIdEgAB3QwKAAHdDAEdAd0MHgAB3QyQBAAB3QwGHAIAFBwEAAYcAR0BAAEdCxwBHQccBAAFHAIdAdUMAx0B1QwHHAEdAtUMBhwEAAQcAh0D3QwE1QwEHAMdAd0MAdUMBRwBHQQABBwB1QwB3QwDAAPdDAEdBBwCHQHdDAEAAd0MAh0DHAEdBAAB1QwDHAHdDAcAAd0MAR0BHAIdAt0MAwAB1QwBHQIcAdUMAd0MBAAB1QwCHAHVDAkABB0FAALdDAEdARwBHQUAAd0MAdUMARwBHQkAAd0MAdUMAt0MBwACHQHdDAYAAR0BHAHdDAoAAd0MCQAB3QwBHQcAAd0MARwWAAHdDAgAAR0fAAEdHwAB3Qz+BAAFHAEdDRwBHQccBQAFHAHdDAUcAR0B1QwBHQUcAR0HHAUABRwBAAQcAR0B1QwCHQHVDAIcAh0B3QwHHAUABBwBHQEAAxwB1QwBHQPdDAIdAdUMAh0BAAEdBhwFAAEdAxwBHQEAAxwBHQHdDAMAAd0MAdUMAR0C3QwBAAEdBhwFAAEdAxwB3QwBAAMcAd0MBQAC3QwDAAHdDAYcBQAB3QwDHAIAAdUMARwBHQwABhwGAAHVDAEcAR0CAAMdDAAB1QwFHAYAAR0BHAEdAgAB3QwB1QwB3QwMAAHVDAUcBgAB3QwB1QwB3QwDAAHdDA0AAd0MBRwHAAEdEwAFHAcAAd0MEwAFHBsAAR0DHAEdGwABHQMcAdUMGwAB3QwBHQEcAR0B3QwcAAMdHQAB3QwBHQHdDB4AAd0MxwMACxwCHQ4cBQAKHAEdAdUMAx0MHAUAChwB1QwC3QwB1QwBHQwcBQAKHAHdDAIAAt0MAR0LHAUAAR0DHAEdBRwFAAEdCxwFAAEdAxwB1QwFHAUAAd0MAR0KHAUAAd0MAxwB3QwB1QwDHAEdBgABHQocBgADHAEAAR0DHAHVDAYAAd0MAR0CHAEdBhwGAAMcAQAB3QwDHAHdDAcAAh0BHAEdBhwGAAEdARwBHQIAAxwIAAHdDAHVDAEdAd0MBhwGAAMdAgABHQEcAR0JAAHdDAEdAQAGHAYAAd0MAR0B3QwCAAEdARwBHQoAAd0MAQAGHAcAAd0MAwAB3QwBHQHdDAwABhwMAAEdDQABHQUcDAAB3QwNAAHVDAUcGgAB3QwFHBsABRwbAAUcGwABHQMcAR0bAAHVDAMcAdUMGwAB3QwBHQEcAR0B3QwcAAEdAdUMAR0dAAHdDAHVDAHdDB4AAd0MhwIACxwDHQ0cBQAKHAEdAdUMAh0B1QwMHAUAChwBHQPdDAEdDBwFAAEdCRwB3QwDAAHdDAwcBQAB1QwDHAHVDAUcBQAB1QwLHAUAAd0MAxwB1QwFHAUAAR0LHAYAAxwB3QwFHAUAAd0MCxwGAAEdARwBHQEAAdUMAxwBHQYACxwGAAMdAQABHQMcAR0GAAscBgAB3QwB1QwB3QwBAAHdDAMcAd0MBgALHAcAAd0MAwADHAcAAdUMChwLAAEdAhwHAAEdChwLAAEdARwBHQcAAd0MAhwCHQYcCwAB3QwCHQgAAhwB1QwBHQYcDAABHQHdDAgAAR0BHALdDAYcDAAB3QwJAAEdARwCAAYcFgAB3QwBHQIABhwXAAEdAgAGHBcAAd0MAgABHQUcGgABHQUcGgAB3QwEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAR0BHAEdHQACHQHVDB0AAd0MAR0B3QweAAHdDGYAAd0MAdUMChwCHQHVDAEdDBwFAAHdDAMcAR0FHAIdAdUMAd0MAdUMDBwGAAMcAR0FHAEdAt0MAQAB3QwMHAYAAR0BHAEdAd0MBRwB3QwEAAwcBgADHQEABRwFAAwcBgAB3QwBHQHdDAEAAR0DHAEdBQAMHAcAAd0MAgABHQMcAdUMBQAEHAEdBxwKAAHdDAMcAd0MBQABHQMcAR0HHAsAAxwGAAEdAxwB3QwHHAsAAR0CHAYAAd0MAxwBAAccCwABHQEcAR0HAAscCwAB3QwCHQcACxwMAAHVDAHdDAcACxwMAAHdDAgAAxwBHQccFQAB1QwCHAIdBhwVAAEdAhwB3QwBHQYcFQAB3QwCHAEAAd0MBhwWAAIcAgAGHBYAAhwCAAYcFgABHQEcAgAGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwB1QwbAAHVDAMcAd0MGwAB3QwBHQEcAR0dAALVDAEdHQAB3QwBHQHdDB4AAd0MJgAC3QwBAAPdDAEdBxwBHQHVDAwcCgABHQYcAR0C3QwMHAoAAd0MBhwBHQIADBwLAAYcAd0MAgAMHAsABhwDAAwcCwABHQEcAR0CHAEdAwAMHAsAAR0BHAHVDAIcAR0DAAwcCwAB3QwBHQHdDAIdAd0MAwAMHAwAAR0BAAIdBAABHQscDAAB3QwBAALdDAQAAR0LHBQAAd0MCxwVAAMcAR0HHBUAAxwBHQccFQADHAHdDAccFQADHAEABxwVAAMcAQABHQYcFQABHQIcAQABHQYcFQABHQIcAQAB3QwGHBUAAd0MAhwCAAYcFgACHAIABhwWAAEdARwCAAYcFgAB1QwBHAIAAdUMBRwWAAHdDAEcAgABHQUcFwABHQIAAd0MBRwXAAHVDAMABRwXAAHdDAMABBwBHRsAAR0DHAHVDBsAAR0DHAHdDBsAAd0MAR0BHAEdHQADHR0AAd0MAR0B3QweAAHdDAMAAt0MAR0DHAEdAwABHQYcAt0MDBwDAAHdDAMcAd0MAwAB3QwGHAIADBwEAAMcBQABHQUcAgAMHAQAAxwFAAEdBRwCAAwcBAADHAUAAd0MBRwCAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAAB3QwB1QwB3QwGAAHdDAMcAd0MAgABHQscBQABHQgAAxwDAAEdCxwFAAHdDAgAAxwDAAHdDAscDgABHQEcAR0EAAMcAR0HHA4AAR0BHAEdBAADHAEdBxwOAAHdDAEdAd0MBAADHAHdDAccDwABHQUAAxwBAAccDwAB3QwFAAEdAhwBAAccFQAB1QwCHAEABxwVAAHdDAIcAQAHHBYAAhwBAAEdBhwWAAIcAQABHQYcFgABHQEcAQAB3QwGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwBHRsAAR0DHAHdDBsAAd0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MIgAC3QwB1QwFHAMAAR0GHALdDAwcAgAB3QwFHAMAAdUMBhwCAAwcAwAFHAMAAd0MAR0FHAIAAR0LHAMABRwEAAHVDAUcAgABHQscAwAFHAQAAd0MBRwCAAHdDAMcAR0HHAMAAdUMAxwBHQUABRwDAAMcAdUMBxwDAAEdAxwBHQUABRwDAAMcAd0MBxwDAAHdDAMcAd0MBQAEHAEdAwADHAEABxwEAAMcBgAEHAHVDAMAAxwBAAccBAADHAYABBwB3QwDAAMcAQAHHAQAAdUMARwBHQYAAR0DHAQAAR0CHAEABxwEAAEdARwBHQYAAR0DHAQAAR0CHAEABxwEAAHdDAEcAd0MBgAB3QwBHQEcAR0EAAHdDAIcAQAHHAUAAR0IAAEdARwBHQUAAhwBAAccBQABHQgAAd0MAR0B3QwFAAEdARwBAAccBQAB3QwJAAEdBgABHQEcAQAHHA8AAd0MBgAB3QwBHQEAAR0GHBcAAR0BAAEdBhwXAAHdDAEAAd0MAR0FHBoAAR0EHAEdGgAB3QwEHAHVDBsABBwB3QwbAAEdAxwcAAEdAxwcAAHdDAIcAR0dAAMdHQACHQHdDB0AAt0MggEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("gCgAARwfAAEcHwAB1QwfAAEdHwAB3Qz/BgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8FAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB3QzfBQABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAR0dAAEcAdUMAR0dAAEdAdUMAd0MHQABHQHdDB4AAd0M/wYAAhwBHQHdDBwAAhwB1QwdAAHVDAEdAd0MHQACHR4AAt0M/gYAAhwBHQHdDBwAARwBHQHVDB0AAh0B3QwdAAEdAd0MHgAB3Qz/BgABHAEdAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8EAAEcAdUMAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/BAACHAEdAd0MHAABHAIdHQABHAEdAd0MHQABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MvwUAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAEdAd0MHgAB3QzfBgACHAEdAd0MHAABHAIdHQAB1QwBHQHdDB0AAdUMAd0MHgAB3Qz/BgACHAHdDB0AARwBHR4AAR0B1QweAAEdAd0MHgAB3Qz/BgABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M3wUAAhwB3QwdAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MnwUAARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8GAAEdHwAB1QwfAAHdDL8HAAEcAd0MHgAB1QwfAAEdHwAB3QyfBwABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAdUMHwAB3Qz/BQACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwAB1QwfAAHdDJ8EAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3QyfAwADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDP8CAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAHVDB0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwB1QweAAEcAd0MHgABHB8AAR0fAAEdHwAB3QzfAgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAHVDB0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB1QwfAAEdHwAB3QyfAgADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3Qz/AQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0MHQABHQHdDB4AAd0MnAYAAd0MAdUMBBwBHRoAAh0CHAEdAd0MGgAB3QwCHQEcAR0cAAHdDALVDAHdDB0AAd0MAR0fAAHdDNwGAAMdARwBHQHdDBoAAd0MAx0B1QwcAALdDAEdAd0MHgAB3QydBwAB3QwCHQHdDB0AAR0B3QweAAHdDLWfAQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB3QwGHAMAAdUMAxwGAAHVDAEdAhwGAAHdDAEdAQAGHAMAAdUMAxwGAAHdDAEdARwBHQcAAd0MAQAGHAMAAd0MAR0BHAEdBwAB3QwCHQkABhwEAAEdARwBHQgAAR0B3QwJAAYcBAAB3QwBHQHdDAgAAd0MCgAGHAUAAdUMFAAGHAUAAd0MFAAGHBoABhwaAAIdBBwaAAEdAdUMBBwaAALdDAEdARwBHQEcHAADHQEcHAAB3QwBHQHdDAHVDB0AAd0MAQAB1QwfAAHdDOIBAAHdDAUcAd0MAQAB3QwB1QwGHAcAAR0GHAMABRwDAAIdBRwHAAHVDAYcAwAFHAMAAd0MAR0EHAEdBwAB3QwGHAMABRwEAAHdDAQcAR0IAAYcAwAFHAUAAdUMAxwB3QwIAAYcAwAEHAEdBQABHQMcCQAGHAMABBwB1QwFAAHdDAMcCQAGHAMABBwB3QwGAAMcCQABHQUcAwAEHAcAAxwJAAEdBRwDAAEdAxwHAAIcAR0JAAHdDAUcAwABHQIcAR0HAAHVDAIdCgAFHAMAAd0MAhwBHQcAAh0B3QwKAAUcBAABHAEdAd0MBwAC3QwLAAUcBAABHAEdFQAFHAQAARwB3QwVAAUcBAABHRYABRwEAAHVDBYAAdUMBBwEAAHdDBYAAR0BHAHVDAIcGwAB3QwCHQIcHAABHQHdDAIcHAAB3QwBAAEdARweAAHVDAEdHgAB3QwBHR8AAd0MggIAAd0MBRwB3QwBAALdDAMdAd0MCgAB3QwFHAMAAR0DHAEdBAADHQwABRwDAAEdAxwBHQQAA90MDAAFHAMAAd0MAxwB3QwTAAUcBAADHBQAAR0EHAQAAxwUAAHVDAQcBAADHBQAAd0MBBwEAAMcFQABHQMcBAACHAEdFQABHQMcBAACHAEdFQAB3QwDHQQAAhwB3QwWAAMdBAABHAEdFwAD3QwEAAIdHgABHQHdDB4AAd0MvgQAAt0MAR0B1QwBHQMAA90MFwAB3QwC1QweAALdDLjnAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("AxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AARwB1QweAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M/wEAAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwAB1QwfAAHVDB8AAd0MnwUAARwfAAEdHwAB1QwfAAHdDJ/vAQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }]),
          rockSnowLarge2: yD("rockSnowLarge2", {
            x: 36,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwEAAccAd0MBAAB3QwDHAYAAR0FHAQAAR0GHAYAAxwGAAHdDAUcBAABHQYcBgADHAcABRwEAAHdDAUcAR0GAAMcBwAEHAEdBQADHAEdARwB1QwGAAHVDAIcBwAEHAEdBQABHQEcAh0BHAHdDAYAAdUMAhwHAAQcAd0MBQADHQHdDAEdBwAB3QwCHAcAAR0DHAYAAfoJAR0B3QwBAAEdCAACHAcAAR0DHAcAAd0MAgAB+gkIAAIcBwAB+gkBHQEcAR0TAAEdARwIAAMdEwAB1QwBHQgAAd0MAR0B3QwTAAHdDAEdCQAB3QwVAAHdDOYEAAHdDAUcAwAIHAHdDAQAAd0MAxwHAAUcAwAB1QwHHAYAAxwHAAUcAwABHQccBgADHAcABRwDAAHdDAccBgADHAcABRwEAAccBgADHAcABRwEAAccBgADHAcAAdUMAxwBHQQABhwBHQYAAR0CHAcAAR0DHAHVDAQAAR0DHAMdBgABHQIcBwAB3QwDHAHdDAQAAR0DHAIdAd0MBgAB3QwCHAgAAxwFAAHdDAMcAt0MCAACHAgAAdUMARwBHQYAAxwKAAEdARwIAAEdARwBHQYAAxwKAAEdARwIAAHdDAEdAd0MBgADHAoAAd0MAR0JAAHVDAcAAxwLAAEdCQAB+gkHAAMcCwAB3QwRAAMcCwAB3gwRAAMcCwAB3gwRAAIcAR0LAAHeDBEAARwCHR0AARwBHQH6CR0AAR0B3QweAAEdHwAB+gmvAgAB3QwFAAUcAwAIHAHdDAUAAxwHAAUcAwAIHAYAAxwHAAUcAwAIHAYAAxwHAAUcAwAHHAEdBgADHAcAAR0DHAEdAwAHHAEdBgABHQIcBwABHQMcAR0DAAHVDAUcAR0B3QwGAAEdAhwHAAHdDAMcAd0MAwABHQUcAR0HAAHdDAIcCAADHAQAAd0MBRwB3QwIAAIcCAADHAUABRwJAAIcCAABHQEcAR0FAAUcCQABHQEcCAACHQHVDAUABRwJAAIdCAAB3QwBHQHdDAUAAR0BHAEtAhwJAAHdDAEdCQAB3QwGAAEdARwBLQIcCgAB3QwQAAHdDAEcAS0CHBwAAxwBHRwAAxwBHRwAARwBHQHVDAHdDBwAAx0dAAHVDALdDB0AAd0MjgMAAR0BHAEdAd0MAwABHQMcAR0BAALdDAccAd0MBgABHQIcAdUMARwB1QwEAAHdDAMcAd0MAwAHHAcAAd0MAhwB3QwBHQHdDAUAAxwEAAccCAACHAEAAR0GAAMcBAAHHAgAAhwBAAH6CQYAAdUMARwBHQQABxwIAAEdARwIAAEdARwBHQQABxwIAAEdARwIAAHdDAEdAd0MBAABHQUcAR0IAAHdDAHVDAkAAR0FAAEdBRwBHQkAAR0JAAHdDAUAAd0MBRwB3QwJAAHdDBAABRwbAAUcGwAFHBsAAR0DHAHVDBsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAHVDAEcAdUMHQAC1QwBHR0AAd0MAR0B3QweAAHdDI0DAAUcAR0DAAHdDAEAAd0MAR0BHAEdBxwCAAH6CQEAAd0MBAAB+gkFHAHdDAYAAh0B1QwHHAoAAR0EHAcAAd0MAdUMAd0MBxwKAAEdBBwIAAHdDAEABxwKAAHdDAEcAR0BHAEdCgAHHAsAAh0BHAHVDAoAAR0FHAHVDAsAAR0B3QwBHQH6CQoAAR0FHAHVDAsAAd0MAQAB1QwLAAHdDAUcAd0MDQAB3QwMAAUcGwAFHBsABRwbAAHVDAMcAR0bAAEdAxwB1QwbAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAR0B+gkeAAHdDK0DAAEdBRwDAA0cAgAB3QwB1QwBHAEdBAABHQUcAwAFHAIdBRwBHQMAAdUMARwB1QwEAAH6CQUcAwAFHAIdBRwB1QwDAAHdDAEdAd0MBQAFHAMAAR0DHAEdAt0MBRwB3QwEAAEdBgABHQMcAR0DAAEdAxwBHQIABRwFAAHdDAYAAdUMAxwB1QwDAAHdDAMcAd0MAgAFHAwAAd0MAxwB3QwEAAMcAwAFHA0AAxwFAAMcAwAB1QwDHAEdDQADHAUAAxwDAAEdAxwBHQ0AAR0BHAEdBQADHAMAAd0MAxwB3QwNAAEdARwBHQUAAR0CHAQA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GgABHQUcGgAB3QwB1QwDHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAdUMAd0MHgAB3QxyAAHdDAEdAd0MAwAB+gkMHAHdDAEAAfoJAd0MBAABHAUAAR0FAAEdCxwIAAEcBQAB3QwFAAEdCxwIAAEcCwAB3QwLHAgAARwMAAscCAABHAwAAR0JHAEdCAABHAwAAdUMCRwB1QwIAAEcDAAB3QwJHAHdDAgAARwNAAkcCQABHA0ACRwJAAEdDQAJHAkAAR0NAAkcCQAB3QwNAAkcFwAJHBcAAR0HHAHVDBcAAdUMBxwBHRcAAd0MBxwB3QwYAAccGQAHHBkABxwZAAccGQABHQUcAdUMGQAB1QwFHAHVDBkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAEdBBwbAAIdAxwbAAHdDAEdAdUMAhwbAAHeDAHdDAMdHQAB3QwCHRAABRwCAAHdDAwcAR0GAAEcBAAB1QwDHAEdAwAMHAEdBgABHAQAAdUMAxwBHQMACxwBHQHdDAYAARwEAAHdDAMcAd0MAwALHAEdBwABHAUAAxwEAAscAd0MBwABHAUAAR0BHAEdBAALHAgAARwFAAMdBAALHAgAARwFAAHdDAHVDAHdDAQACxwIAAEcBgAB3QwFAAEdCRwBHQgAARwMAAEdCRwBHQgAARwMAAHdDAkcAd0MCAABHQ0ACRwJAAEdDQAJHAkAAd0MDQAJHBcACRwXAAkcFwAJHBcAAR0HHAEdFwABHQccAR0XAAHdDAccAd0MGAAHHBkABxwZAAccGQAHHBkABxwZAAEdBhwZAAEdBhwZAAHdDAYcGgAGHBoABhwaAAEdAxwBHQEcGgAB1QwDHAEdAdUMDgAHHAEAAd0MDRwB3QwDAAH6CQHdDAEcAwABHQUcAR0CAA0cBgABHAMAAR0FHAEdAgAMHAHVDAYAARwDAAHdDAUcAd0MAgAMHAHVDAYAARwEAAUcAwALHAEdAd0MBgABHAQABRwDAAscAdUMBwABHAQABRwDAAscAd0MBwABHAQAAR0DHAHVDAMACxwIAAEcBAAB1QwDHAEdAwALHAgAARwEAAHdDAMcAd0MAwABHQkcAR0IAAEdBQADHAQAAR0JHAEdCAAB1QwFAAEdARwBHQQAAd0MCRwB3QwIAAHdDAUAAR0B1QwBHQUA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AR0EAAEdBRwQAAUcAR0EAAHdDAEdBBwQAAEdBBwB3QwFAAEdBBwQAAHVDAMcAR0GAAHdDAQcEAAB3QwDHAHVDAcABBwRAAMcAd0MBwAEHBEAAhwBHQgAAR0CHAEdEQADHQgAAR0CHAEdEQAB1QwBHQH6CQgAAd0MARwB1QwB3QwRAAHdDAH6CQoAAdUMAR0eAAEdAd0MHgAB3Qz7AgABHQccBQAB3QwB1QwB3QwGAAccAgABHAHdDAccBgAB3QwHAAHVDAUcAR0CAAEdAQAHHA4AAR0FHAEdAgABHQEABxwOAAHdDAUcAfoJAgAB3QwBAAccDwAFHAUABxwPAAUcBQAHHA8ABRwFAAccDwABHQQcBQAHHA8AAdUMBBwFAAHVDAUcAR0PAAHdDAQcBQABHQUcAR0QAAEdAxwFAAHdDAUcAd0MEAACHQHVDAEcBgAFHBEAAd0MAh0BHAYABRwSAALdDAHVDAYABRwUAAEdBgAB1QwEHBQAAd0MBgABHQQcGwAB3QwEHBwAAxwB1QwcAAMcAR0cAAMcAd0MHAAB1QwCHB0AAdUMAhwdAAHdDAEcAR0eAAIdHgABHQHdDB4AAd0MuwEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0BHB4AAd0MARwfAAHVDB8AAR0fAAH6Cb0GAAEcAd0MAR0B3QwcAAEdAQAB3QwdAAEdAQAB3gwdAAHdDB8AAd4MHwAB3gwfAAHeDLBeAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("AR0HHA8ABRwB3QwDAAEdBxwPAAEdAxwBHQQAAd0MBxwPAAHVDAMcAR0FAAccDwAB+gkDHAHdDAUABxwQAAMcBgAHHBAAAR0CHAYABxwQAALVDAEcBgAHHBAAAd0MAR0BHAYABxwRAAHdDAEdBgABHQYcEgABHQYAAR0FHAEdEgAB3QwGAAHdDAUcAdUMGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAEdBBwbAAEdAxwBHRsAAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAEdAhwdAAEdARwBHR0AAd0MARwBHR4AAR0B3QweAAEdAd4MHgAB3QwB3gwfAAHeDDoAAR0HHBgAAd0MBxwZAAccGQAHHBkABxwZAAccGQAHHBkABxwZAAccGQABHQUcAR0ZAAEdBRwB1QwZAAHdDAUcAd0MGgAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAdUMARwBHR0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDJsBAAHdDAccGQAHHBkABxwZAAEdBRwBHRkAAR0FHAEdGQAB3QwFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAEdARwBHR0AAx0dAAHdDAHVDAHdDB4AAd0M/QIABRwB3QwaAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAMcHQADHB0AAdUMAhwdAAEdAhwdAAHdDAIcHgACHB4AAhweAAHVDAEdHgAB1QwBHR4AAt0M2uMBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("AhwBHQHdDBwAAhwB1QwdAAIcAd0MHQACHB4AAhweAAIdHgAC1QweAAHdDAH6CZ8GAALdDP33AQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }]),
          rockSnowLarge3: yD("rockSnowLarge3", {
            x: 38,
            y: 40,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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AR0ZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAh0DHBsAAh0DHBsAAt0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MjAEAAd0MChwBHQHVDAwcCAABHQHVDAEdBBwCHQHVDAIdDBwIAAMdAdUMARwEHQHVDALdDAwcCAAD3QwBHQHVDAIdA90MAgAMHAsAAd0MAR0C3QwFAAscAdUMDAAB3QwHAAEdChwBHRQAAdUMChwB3QwUAAHdDAocFgAKHBYACRwBHRYACRwBHRYACRwB3QwWAAHVDAgcFwABHQgcFwAB3QwIHBgACBwYAAccAdUMGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAdUMBBwB1QwaAAEdBBwB1QwaAAHdDAEdAxwB3QwbAAEdAxwcAAHdDAIcAdUMHQABHQEcAR0dAAEdAdUMAd0MHQAB3QwBHQ8AAR0HHAIdDBwKAAHVDAEdBhwCHQwcCgAB3QwBHQYcAt0MDBwLAAHdDAUcAR0CAAwcDAAEHAIdAgAMHAwAAhwBHQHVDAEdAd0MAgABHQscDAAEHQHdDAMAAR0KHAEdDAABHQHVDALdDAQAAd0MChwBHQwAAt0MBwAKHAHdDBUACRwBHRYACRwBHRYACRwB3QwWAAkcFwABHQgcFwABHQgcFwAB3QwIHBgACBwYAAgcGAAHHAEdGAAHHAHVDBgAAR0GHAHdDBgAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAR0EHAEdGgABHQQcAR0aAAHdDAQcAd0MGwABHQMcHAABHQMcHAAB3QwCHAEdHQABHQEcAR0OAAEdBxwCHQwcCgAB3QwHHALdDAwcCwAHHAIADBwLAAccAgAMHAsAAR0FHAEdAgAMHAsAAR0EHAIdAgAB1QwLHAsAAd0MAdUMAR0BHAIdAd0MAgAB1QwKHAHVDAwABB0B3QwDAAHdDAocAR0MAALdDAEdAd0MBQAKHAHdDA4AAd0MBgAKHBYAChwWAAkcAR0WAAEdCBwBHRYAAR0IHAHdDBYAAd0MCBwYAAgcGAAIHBgACBwYAAgcGAABHQccGAABHQYcAR0YAAHdDAYcAdUMGQAGHAHdDBkAAR0FHBoAAR0EHAEdGgAB3QwEHAEdGwAEHAHdDBsAAR0DHBwAAR0DHBwAAd0MAR0BHAHVDB0AAR0BHAHVDB0AAd0MAR0B3QwNAAIdBxwCHQwcCQAB3QwBHQccAt0MDBwKAAHdDAccAgAMHAsABxwCAAEdCxwLAAEdBhwCAAHVDAscCwABHQUcAR0CAAHdDAscCwAB3QwB1QwDHALVDAMAChwBHQwAAh0CHAEdAd0MAwAKHAEdDAAB3QwBHQEcAR0B3QwEAAocAd0MDQAB3QwBHAEdBQAKHA8AARwB3QwFAAEdCBwBHQ8AAdUMBgABHQgcAR0PAAEdBgAB3QwIHAHdDA8AAd0MBwAIHBgACBwYAAHVDAccGAABHQccGAAB3QwHHBkABhwBHRkABhwB1QwZAAYcAd0MGQABHQUcGgAB1QwEHAEdGgAB3QwBHQMcAR0bAAEdAxwB3QwbAAHdDAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAR0B3QweAAHVDB8AAd0MLQACHQgcAR0B1QwMHAgAAd0MAh0HHALdDAwcCQAB3QwBHQccAgAB1QwLHAoAAd0MBxwCAAEdCxwLAAccAgAB3QwKHAEdCwABHQUcAdUMAwAKHAEdCwABHQUcAR0DAAHVDAkcAd0MCwAB3QwB1QwDHAEdAd0MAwAB1QwJHA0AAR0DHAEdBAAB3QwJHA0AAd0MAxwB3QwFAAgcAdUMDgADHAYACBwBHQ4AAdUMARwBHQYAAR0HHAHdDA4AAh0B1QwGAAEdBxwPAAHdDAEdAd0MBgAB3QwHHBAAAd0MCAAHHBkABxwZAAEdBhwZAAEdBRwB1QwZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAR0EHBsAAh0CHAEdGwAB3QwB1QwCHAEdHAAB3QwCHQHdDB0AAh0eAALdDKcBAAHVDA4cAh0LHAHVDAMAAd0MDhwC3QwLHAHdDAQABRwC1QwGHAHVDAIAAdUMChwFAAEdBBwBHQHVDAYcAR0CAAHVDAEdCRwFAAHVDAMcAR0C3QwGHAHdDAIAAd0MAdUMCRwFAAHdDAEdAhwB1QwCAAYcBAAB3QwJHAYAAdUMAR0B1QwB3QwCAAEdBBwBHQUACBwBHQYAAd0MAdUMAR0DAAEdBBwBHQUACBwBHQcAAt0MAwAB3QwBHQMcAd0MBQABHQccAd0MDQABHQMcBgAB1QwGHAEdDgAB3QwBHQEcAR0GAAHdDAYcAdUMDwAC1QwBHQcAAdUMBRwB3QwPAAHdDAEdAd0MBwAB1QwFHBEAAd0MCAAB3QwFHBsAAR0EHBsAAR0DHAEdGwAB3QwBHQIcAR0cAAEdARwBHQHdDBwAAd0MARwB1QweAAEdAd0MHgABHR8AAd0MxwIADxwBHQHVDALdDAEdCBwBHQMADxwBHQHdDAIAAR0IHAHdDAMACRwBHQUcAd0MAwAB3QwIHAQAAR0HHAIdBRwFAAEdBxwEAAEdBxwBHQHdDAQcAR0FAAHVDAccBAAB3QwHHAHdDAEABBwBHQUAAd0MBhwBHQUAAR0GHAIAAxwBHQHdDAYAAR0FHAEdBQABHQYcAgADHAEdBwABHQUcAd0MBQAB3QwBHQUcAgABHAEdARwB3QwHAAHdDAUcBwABHQQcAR0CAAMdCQAEHAEdBwAB3QwEHAHVDAIAAR0B3QwBHQkAAR0DHAEdCAAEHAHdDAIAAd0MAQAB3QwJAAEdAhwBHQHdDAgABBwPAAHdDAEdARwBHQkAAxwBHRAAAh0B3QwJAAHVDAIcAR0QAAHdDAEdCgABHQEcAR0B3QwRAAHdDAoAAd0MAh0eAAEdAd0MHgAB3Qy6AwALHAEdBBwDHQLdDAEdBhwB3QwDAAscAR0DHAIdAt0MAgAB3QwBHQQcAR0EAAscAd0MAxwBHQHdDAUAAR0EHAEdBAAB1QwJHAEdAQACHAEdAd0MBgAB3QwBHQMcAd0MBAABHQkcAR0BAAHVDAEcAR0IAAIdARwBHQUAAd0MCRwB3QwBAAEdAdUMAd0MCAAB3QwC1QwBHQYACRwCAAHdDAEdCgAB3QwBHQHdDAYAAR0IHAMAAd0MCwAB3QwHAAEdCBwXAAHdDAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgABxwZAAHVDAYcGQAB1QwGHBkAAd0MBRwBHRoABRwBHRoABRwB3QwaAAUcGwAB1QwDHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAMdHQAB3QwBHQHdDB4AAd0MuQEAAdUMDhwCHQHVDAXdDAEAA90MAh0B3QwCAAHdDAscAR0BHAEdAdUMAt0MCQACHQQACxwB1QwBHAEdAd0MCwAC3QwEAAscAd0MARwB3QwSAAscAQABHBMACxwBAAEdEwALHAEAAdUMEwABHQocAQAB3QwTAAEdChwVAAHdDAkcAR0WAAHVDAgcAdUMFgAB1QwIHAHdDBYAAd0MCBwYAAgcGAAIHBgACBwYAAccAR0YAAccAR0YAAccAd0MGAAHHBkABxwZAAccGQABHQUcAR0ZAAEdBRwBHRkAAd0MBRwB3QwaAAUcGwABHQMcAR0bAAEdAxwBHRsAAd0MAxwB3QwcAAIdAdUMHQACHQHVDB0AA90MGAAOHAEdAdUMA90MAh0D3QwFHAHdDAIADRwBHQLdDAMAAt0MAwABHQQcAwANHAEdCgACHQIcAR0DAA0cAd0MCgAB3QwB1QwCHAEdAwABHQscAR0MAAHdDAEcAdUMAd0MAwABHQscAR0NAAHVDAEdBAAB3QwLHAHdDA0AAR0B3QwFAAscDgAB3QwGAAscFQALHBUAAR0KHBUAAR0B1QwJHBUAAd0MAdUMCRwWAAHdDAgcAR0XAAgcAR0XAAgcAd0MFwAIHBgACBwYAAgcGAAIHBgABxwBHRgABxwBHRgABxwB3QwYAAccGQAHHBkABxwZAAEdBRwBHRkAAR0FHAEdGQAB3QwFHAHdDBoAAR0EHBsAAR0DHAHVDBsAAd0MAxwBHRcADRwBHQLVDAYdAd0MAR0GHAIADRwC3QwBHQLdDALVDAEdAd0MAQAB3QwGHAIADRwCAAHdDAIAA90MAwAB1QwFHAIADRwLAAEdBRwCAA0cCwAB3QwFHAIADRwMAAQcAR0CAAHVDAscAR0MAAHVDAMcAR0CAAEdCxwBHQwAAR0DHAHdDAIAAd0MCxwB3QwMAAHdDAEdARwBHQQACxwOAAMdBAABHQocDgAB3QwBHQHdDAQAAR0KHA8AAd0MBQAB3QwB1QwJHBYAAR0JHBYAAd0MCRwXAAgcAdUMFwAIHAEdFwAIHAHdDBcACBwYAAgcGAAIHBgACBwYAAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgABxwZAAccGQABHQYcGQABHQUcAR0ZAAHdDAUcAR0aAAUcAd0MFgANHAIdBhwC3QwB1QwGHAHdDAEADRwB3QwBHQUcAR0CAAHdDAYcAgANHAEAAd0MAR0DHAIdAwAGHAIADRwCAAEdAxwB1QwB3QwDAAYcAgANHAIAAd0MAR0BHAEdAd0MBAAB1QwFHAIADRwDAAEdAdUMAR0FAAEdBRwCAA0cAwAB3QwBHQHdDAUAAd0MBRwCAAHVDAscAR0EAAHdDAcABRwCAAEdCxwBHQwAAR0DHAHVDAIAAd0MCxwB3QwMAAEdAxwBHQMACxwNAAHdDAEdARwB1QwB3QwDAAscDgAB1QwCHQQACxwOAAHdDAHVDAHdDAQACxwPAAHdDAUACxwVAAscFQABHQkcAR0VAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwAJHBcAAdUMCBwXAAEdCBwXAAHdDAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBRwBHRoABRwBHRoAAR0EHAHdDBYADRwBAAccAx0GHAEdAQANHAEAAR0GHAPdDAYcAR0BAA0cAQAB1QwBHQQcAR0DAAYcAd0MAQANHAEAAd0MAdUMBBwB1QwDAAYcAgANHAIAAd0MBBwB3QwDAAYcAgANHAMABBwEAAEdBRwCAAEdCxwBHQMAAxwBHQQAAR0FHAIAAR0LHAEdAwADHAEdBAAB3QwFHAIAAd0MCxwB3QwDAAEdARwBHQHdDAUABRwDAAscBAADHQYAAR0DHAEdAwALHAQAAd0MAR0B3QwGAAHVDAMcAR0DAAscBQAB3QwHAAHdDAEdARwBHQHdDAMACxwOAAHVDAIdBAALHA4AAd0MAR0B3QwEAAscDwAB3QwFAAEdCRwB1QwVAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwABHQgcFwABHQccAdUMFwAB3QwHHAEdGAABHQYcAd0MGAACHQUcGQAB3QwBHQUcGgAB3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwXAA0cAQAHHAMdBhwBHQEADBwB1QwBAAEdBhwD3QwGHAHdDAEADBwBHQEAAR0GHAMABhwCAAEdCxwB3QwBAAHdDAUcAR0DAAYcAgABHQscAwAFHAEdAwABHQUcAgAB3QwLHAMABRwB3QwDAAEdBRwDAAscAwAFHAQAAd0MBRwDAAscAwAFHAUABRwDAAscAwABHQIcAh0FAAEdAxwB1QwDAAscAwABHQIcAdUMAR0FAAEdAxwB1QwDAAscAwAB3QwBHQHVDALdDAUAAd0MAR0BHAHVDAHdDAMAChwBHQQAAR0B1QwIAAMdBAAKHAEdBAAC3QwIAAHdDAEdAd0MBAAB1QwJHAHdDA8AAd0MBQABHQkcFgAB3QwJHBcACRwXAAkcFwABHQccAR0XAAHVDAccAdUMFwAB3QwHHAHdDBgABhwBHRkAAx0DHAEdGQADHQMcAd0MGQAD3QwDHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAR0BHB4AAh0YAAEdCxwDHQYcAR0B3QwBAAYcAgAB3QwLHALdDAEdBhwB3QwBAAHdDAYcAwALHAIAAd0MBhwDAAEdBRwDAAscAwAGHAMAAdUMBRwDAAscAwAFHAEdAwAB3QwFHAMAAR0KHAMABRwBHQQABBwBHQMAAR0KHAMABRwB3QwEAAEdAxwBHQMAAd0MChwDAAQcAR0FAAEdAxwB3QwEAAocAwAEHAEdBQAB3QwBHQEcAdUMBQAJHAEdAwABHQIcAR0B3QwGAAMdBQAJHAHVDAMAAR0B1QwBHAHVDAcAAd0MAR0B3QwFAAkcAd0MAwAB3QwBHQEcAd0MCAAB3QwGAAgcAR0FAAHdDAHVDBAACBwB1QwGAAEdEAAIHAHdDAYAAd0MEAAIHBgAAdUMBxwYAAEdBxwYAAHdDAYcAR0ZAAEdBRwB1QwZAAMdAxwB3QwZAAHdDAIdAhwBHRsAAt0MAhwBHR0AAdUMAR0B3QwdAAIdHgAC3QzZAQALHAEAAd0MAR0HHAMABBwEAAEdCRwBHQIAAd0MBxwDAAQcBAABHQkcAR0DAAEdBhwDAAEdAxwEAAHdDAkcAd0MAwABHQQcAR0BHAMAAR0DHAUACRwEAAHdDAQcAR0B3QwDAAIdARwBHQUACRwFAAQcAd0MBAAEHQUACRwFAAQcBQABHQHdDAHVDAHdDAUAAR0IHAUAAxwBHQUAAd0MAQAB3QwGAAEdCBwFAAIcAh0OAAHdDAgcBQACHAHVDAHdDA8ABxwBHQUAAhwB3QwQAAccAdUMBQABHAEdEQAB1QwFHAEdAd0MBQABHAEdEQABHQUcAR0GAAEdAd0MEQAB3QwFHAHdDAYAAR0TAAUcBwAB3QwTAAUcGwAFHBsAAh0CHAEdGwACHQIcAR0bAALdDAIcAd0MHQABHQEcHgAB1QwBHR4AAd0MAdUMHwAB3Qz6AQAB1QwIHAMAAd0MAR0JHAEAAx0FAAEdCBwEAAEdCRwBAAPdDAUAAd0MCBwEAAHdDAHVDAIcAR0B3QwEHAoABxwBHQUAAR0CHAHdDAEABBwKAAccAdUMBQAB3QwCHAIABBwKAAccAd0MBgACHAIABBwKAAccBwACHAIABBwKAAccBwAB1QwBHQIABBwKAAccBwAB1QwBHQIABBwKAAEdBRwBHQcAAt0MAgAEHAoAAR0FHAEdCwABHQMcCgAB3QwCHQMcAd0MCwABHQMcCwAB1QwBHQMcDAAB3QwDHAsAAt0MAhwBHQ0AAxwNAAIcAdUMDQADHA0AARwBHQHdDA0AAxwNAAIdDgADHA0AAR0B3QwOAAMcDQAB3QwPAAMcHQACHAEdHQABHQEcAR0dAALVDAHdDB0AAd0MAR0fAAHdDIgCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("gHAAARwfAAHVDB8AAR0fAAHdDJ8HAAEcHwABHB8AAdUMHwABHR8AAd0M/wYAARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wYAARwfAAEcHwABHR8AAdUMHwAB3Qz/BgABHR8AAR0fAAHdDL9vAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0MngYAAxwB1QwcAAEdAhwBHRwAAR0CHAHdDBwAAd0MARwBHR4AAh0eAAEdAd0MHgAB3Qy/BgAB3QwB1QwfAAHdDNgfAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("AwABHQUcAR0EAAHdDAIdAdUMAx0EHAoAAd0MBRwB3QwFAALdDAQdBBwLAAHVDAQcCAAE3QwEHAsAAR0DHAHVDAwABBwLAAHdDAQdDAAEHAwAAdUMAh0B3QwMAAQcDAAD3QwNAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwB1QwdAAHVDAEcAd0MHQACHR4AAd0MAR0fAAHdDLYBAAHdDAUcAR0EHBYABRwB1QwEHBYAAR0DHAEdAd0MBBwWAAEdAxwBHQEABBwWAAHdDAMcAd0MAQAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAhwBHQIAAR0DHBcAAR0BHAHVDAIAAR0DHBcAAdUMARwB3QwCAAHdDAMcFwAB3QwBHQQAAxwYAAEdBAADHBgAAd0MBAADHB0AAhwB1QwdAAIcAR0dAAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AAR0fAAEdHwAB3Qz2AQABHQUcAR0EHBUAAd0MBRwB3QwEHBYABRwBAAQcFgAFHAEAAR0DHBYABRwBAAEdAxwWAAUcAQAB3QwDHBYABRwCAAMcFgAFHAIAAxwWAAUcAgACHAEdFgAEHAHVDAIAAhwBHRYABBwBHQIAARwBHQHdDBYABBwB3QwCAAIdFwAEHAMAAR0B3QwXAAQcAwAB3QwYAAEdAxwcAAHVDAMcHAAB3QwDHB0AAxwdAAMcHQADHB0AAR0CHB0AAR0BHAEdHQAB3QwBHAEdHgABHQHdDB4AAR0fAAHdDNsBAAHdDAEdBRwEHQEcFQAB3QwFHATdDBcABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwcAAQcHAAEHBwABBwcAAEdAxwcAAEdAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAR0BHAHVDB0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDHsAAd0MAR0FHAMdAd0MFgAB3QwFHAPdDBgABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsABBwcAAQcHAAEHBwABBwcAAQcHAAB1QwDHBwAAR0DHBwAAd0MAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHQABHQEcAdUMHQAB3QwBHAEdHgAB1QwB3QweAAEdHwAB3QybAQAC3QwFHAHVDAHdDBkABRwB3QwaAAEdAxwB1QwbAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAR0BHAHVDB0AAR0B1QwB3QwdAAHdDAEdHwAB3Qyu1AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }])
        };

        function CD(DD, ED, aD) {
          const cD = new nD.d;
          for (const kD of aD) {
            const DD = cD.get(kD.chunkX, kD.chunkY, kD.chunkZ);
            if (!(0, mD.L)(DD)) throw new Error(`Duplicate chunk at ${kD.chunkX}, ${kD.chunkY}, ${kD.chunkZ}`);
            cD.set(kD.chunkX, kD.chunkY, kD.chunkZ, kD.rle)
          }
          return new vD.c(DD, {
            x: 0,
            y: 0,
            z: 0
          }, ED, cD)
        }
        const FD = {
          ruinSnowLarge1: CD("ruinSnowLarge1", {
            x: 37,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIcAh0cAAIcAR0B+gkcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0MnwQAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIeAAQcAR0bAAQcAdUMGwAEHAHdDBsAAxwBHRwAAhwCHRwAAhwB1QwB3QwcAAEcAR0B3QwdAAIdHgABHQHdDB4AAd0MvwMAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4ABRwB3QwaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAhwCHRwAAhwBHQHVDBwAAtUMAt0MHAACHR4AAt0M/gIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAyIeAAIiHgACIh4AASIB3QweAAEiHgAFHAEdGgAFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAAEHRwAAR0B1QwBHQHdDBwAA90M/QIAASIfAAIiHgACIh4AAiIeAAMiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAGHBoABhwaAAUcAR0aAAUcAR0aAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAABHAMdHAABHAEdAdUMAd0MHAAB1QwC3QwdAAEdHwAB3QyfAQABIh8AASIfAAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIfAAEiHwABIh8AASIeAAIiHQAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAEHAEdAd0MGgAEHAEdGwADHAEdAd0MGwADHAEdHAABHAHVDAEdAd0MHAABHAIdHQABHQLdDB0AAR0fAAHdDH8AASIfAAIiHgACIh4AAiIeAAIiHgADIh4AAiIeAAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAEHAHVDAH6CRoABBwBHRsAAxwBHQHdDBsAAhwC1QwcAAEcAh0B3QwcAAIdAd0MHQABHQHdDB4AAd0MfwABIh8AAiIeAAIiHgACIh4AAyIdAAHdDAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwB1QwaAAUcAfoJGgAEHAEdGwADHAIdGwADHAEdAfoJGwACHAEdAd0MHAABHAIdHQABHAHVDAHdDB0AAR0B3QweAAEdHwAB3QxfAAIiHgADIh0AAyIdAAMiHQAB3QwCIh4AAd0MAiIeAAIiHgACIh4AAiIeAAIiHgACIh8AASIfAAHdDDwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAFHAHdDBoABBwBHRsABBwBHRsAAxwBHQH6CRsAAxwBHRwAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAHVDAHdDB4AAd0MPwACIh4AAyIdAAMiHQADIh0AAd0MAyIdAAHdDAIiHgACIh4AAd0MASIfAAEiHwABIh8AAd0MfAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAACHAHVDAHdDBwAAhwBHR0AASIBHAHdDB0AASIBHB4AAiIeAAIiHgADIh0AAyIdAAEiAd0MAiIcAALdDAIiHgACIh4AAiIeAAHdDAEiHwABIh8AASIfAAHdDJwBAAYcGgAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAFHAHdDBoABRwbAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAASIBHAHVDAHdDBwAAiIBHR0AAiIB3QwdAAIiHgACIh4AAyIdAAQiHAAEIhwAAt0MAiIeAAIiHgAB3QwBIh8AASIfAAEiHwABIh8AAd0MnAEABhwaAAYcGgAGHBoABhwaAAUcAdUMGgAFHAEdGgAFHAHdDBoABBwBHRsABBwBHRsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAABIgEcAR0dAAIiAR0dAAIiAd0MHQABHAEiHgABHAIiHQABHAIiHQABHQMiHAABHQMiHAAB3QwDIh0AAt0MASIfAAEiHwABIh8AASIfAAIiHgAC3QybAQAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAH6CRwAAhwBHR0AASIBHAHVDB0AAiIB3QwdAAIiHgADIh0AAyIdAAMiHQAEIhwAAd0MAyIdAALdDAEiHwABIh8AASIfAAEiHwACIh4AAiIeAAEiAd0MHgAB3QxcAAYcGgAGHBoABRwBHRoABRwBHRoABRwB+gkaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAAxwB3QwcAAIcAR0dAAIcAR0dAAEiARwB3QwdAAIiHgACIh4AAiIeAAMiHQADIh0AAyIdAAQiHAAC3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AASIB3QweAAHdDDwABhwaAAUcAR0aAAUcAR0aAAUcAd0MGgAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAADHAEdHAADHAHVDBwAAxwB3QwcAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAEiARweAAIiHgACIh4AAiIeAAMiHQADIh0ABCIcAAHdDAMiHQAB3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AAiIeAAEiAd0MGwAFHAEdGgAFHAHVDBoABRwB3QwaAAQcAdUMGwAEHAHVDBsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAADHB0AAxwdAAIcAR0dAAIcAR0dAAEcAR0B+gkdAAEcAR0eAAEcAd0MHgABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQAEIhwABCIdAAMiHgACIh4AAiIfAAEiHwABIh8AAiIeAAEiAd0MHgABIhwABRwBHRoABRwB1QwaAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAADHAHdDBwAAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AARwBHR4AARwBHR4AARwB3QweAAEiHwABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQADIh0AASIBAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAR0cAAMcAd0MHAACHAHVDB0AAhwB1QwdAAIcAd0MHQACHB4AAhweAAEcAR0eAAEcAR0eAAHVDAHdDB4AAR0fAAHdDD8AASIfAAEiHwACIh4AAyIdAAMiHQADIh0AAyIeAAIiHwACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAEHAEdGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAHdDBwAAhwB1QwdAAIcAR0dAAIcAfoJHQABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHR8AAdUMHwAB3Qx/AAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAEHAEdGwAEHAH6CRsAAxwB1QwcAAMcAR0cAAIcAR0B3QwcAAIcAR0dAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0M3wEAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIfAAEiHwACIh4AAiIeAAIiHQADIh0ABBwBHRsAAxwBHQHdDBsAAhwCHRwAAhwB1QwB3QwcAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgADHAEdHAACHAIdHAACHAEdAd0MHAABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDL8DAAEiHwABIh8AASIfAAEiHwABIh8AASIfAAEiHwABIh8AAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AARwBHR4AARwB3QweAAEdHwABHR8AAd0MnwYAAhwB3QwdAAEcAR0eAAEcAR0eAAEdAd0MHgAB1QwfAAHdDN8GAAEcAd0MHgAB1QwfAAEdHwAB+gmfBwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("DgAC3QwJIgLdDBUACd0M0wcAAd0MDyIB3QwQAA8iEQAC3QwLIgLdDBMAC90MoAcABCIPABAiAd0MDwAPIgHdDBAAA90MCSID3QwUAAciAt0MFwAH3QzRBgACIhIAAyIJAAHdDAIiEAADIgHdDAoAAd0MAyILAAUiAd0MDAAB3QwRIgHdDA4AAt0MBiID3QwEIgLdDBEADd0MzQYAAd0MAiITAAIiCQADIhEAAyIJAAHdDAMiDwADIgHdDAoAAd0MBiICAAsiAd0MDAAC3QwBIgPdDAIiB90MAiIC3QwPAAXdDAEiCd0MEwAL3QyuBgACIhUAAiIHAAMiEwADIgcAAd0MAyIRAAMiAd0MCAAB3QwHIgcAByIB3QwKAAHdDAIiBN0MByIF3QwBIgHdDAwAB90MASIL3QwPAA/dDKsGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAHdDAYiCwAGIgHdDAgAAd0MAyIC3QwLIgTdDAEiAd0MCgAC3QwBIgXdDAEiDN0MDQAR3QwVAAXdDI8GAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwCIhUAAiIHAAQiEAAFIgcAAd0MByIJAAMiAt0MAiIB3QwIAALdDAIiA90MCSIH3QwLABPdDBEAC90MjAYAAiIeAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwDIhIABCIHAAHdDAYiCwADIgHdDAIiAd0MCAAB3QwCIgPdDAsiBN0MASIB3QwKABXdDA8ADd0MiwYAAiIeAAIiHgAB3QwCIhcAASIGAAUiEgADIgYAAd0MASID3QwBIg8ABSIHAAXdDAMiCQADIgLdDAEiAt0MCQAG3QwJIgbdDA4AD90MiQYAAiIeAAHdDAIiHgADIhcAASIFAAHdDAQiEwADIgYABN0MAiIPAAIiAt0MASIHAAXdDAIiCwACIgXdDAgABt0MCyIG3QwMABHdDIgGAAIiHgADIh0AAd0MAiIeAAQiFQACIgUAAd0MASIC3QwCIhEAAiIC3QwGAAXdDAIiDQACIgTdDAcABt0MBCIFAAQiBt0MCwAG3QwFAAbdDIcGAAMiHQAB3QwCIh4AAyIdAAHdDAQiFQACIgUAAd0MASIC3QwBIhMAASIC3QwGAATdDAIiDwACIgPdDAcABd0MBCIHAAQiBd0MCAAI3QwHAAXdDIcGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGAABIgUAAd0MBCITAAIiAd0MBgAE3QwCIg8AAiID3QwHAAXdDAMiCQADIgXdDAgAB90MCQAF3QyGBgACIh4AAiIeAAHdDAIiHgADIhgAASIEAAHdDAUiEwADIgUAAd0MAyIB3QwCIg8AAiID3QwGAALdDAEiA90MAiILAAIiBd0MCAAG3QwLAAXdDIUGAAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAEiHwACIh4AAyIdAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAHdDAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MBCIVAAIiBQAB3QwCIgHdDAIiEQACIgLdDAYABd0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAIiHgACIh4AAyIdAAHdDAIiGQABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAIiEQACIgLdDAYABd0MAyILAAMiBN0MBwAH3QwLAAXdDIUGAAIiHgACIh4AAd0MAiIeAAMiGAABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAMiDwADIgLdDAYABt0MAiILAAIiBd0MBwAH3QwLAAXdDIUGAAIiHgAB3QwCIh4AAiIeAAMiGAABIgQAAd0MBSITAAIiAd0MBQAB3QwBIgPdDAIiDwACIgPdDAYABt0MAyIJAAMiBd0MCgAF3QwJAAXdDIcGAAIiHgACIh4AAyIdAAHdDAMiFgACIgUAAd0MBSIRAAIiAt0MBgAB3QwBIgPdDAIiDQACIgTdDAcABt0MDSIG3QwKABPdDIcGAAHdDAIiHgACIh4AAyIXAAEiBQAB3QwCIhUAAyIGAAHdDAUiDwACIgLdDAEiBwAB3QwBIgPdDAMiCQADIgXdDAgAB90MCSIH3QwMABHdDIkGAAMiFwABIgUAAyIXAAEiBQAB3QwDIhUAAiIGAAHdDAIiEwAEIgcAByIMAAIiA90MASIHAAHdDAEiBd0MDCIG3QwIABfdDKcGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAQiDwAGIgcAAd0MCyICAAUiBt0MCAAB3QwBIgndDAIiA90MAiIF3QwKABXdDKkGAAMiEwADIgcABCIRAAQiBwAB3QwEIg8ABCIB3QwIAAoiAwAKIgkAAt0MAiIF3QwKIgTdDAsAAd0MASIF3QwJIgPdDA4AEd0MrAYABiILAAYiCQAB3QwIIgUACCIB3QwKABUiCwAB3QwTIgHdDAwAAt0MASID3QwLIgLdDA8AD90M0AYAESIB3QwOABEiDwAC3QwNIgLdDBEAAd0MCyIB3QwUAAvdDOcGAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, sD.d)("gDAAASIfAAHdDN8HAAEiAd0MHgABIh8AAd0MvwcAAiIeAAEiAd0MHgABIh8AAd0MnwcAAiIeAAIiHgABIgHdDB4AASIfAAHdDIAHAAIiHQACIgHdDB0AAiIeAAEiAd0MHgAB3QyABwACIh0AAyIdAAIiAd0MHQACIh4AASIB3QweAAHdDOAGAAIiAd0MHQACIh0AAyIdAAIiAd0MHQABIgHdDB4AAd0M4QYAASIB3QwdAAIiHgACIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh8AASIeAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh4AAiIdAAMiHQACIgHdDB0AAt0MHgAB3QyABwACIh0AAyIdAAHdDAEiAd0MHQAC3QweAAHdDIAHAAIiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAASIfAAEiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAAiIeAAEiAd0MHAADIh0AA90MHQAC3QweAAHdDOEGAAIiHgACIhwAAyIB3QwcAAPdDB0AAt0MHgAB3QzCBgABIh4AAiIeAAIiHAADIgHdDBwAA90MHQAC3QweAAHdDMEGAAIiHgACIh0AAyIcAAMiAd0MHAAB3QwBIgHdDB0AAt0MHgAB3QzBBgACIh4AAiIdAAIiAd0MHAADIh0AAiIB3QwdAAEiAd0MHgAB3QzBBgACIh0AAiIB3QwdAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzABgACIh4AAiIdAAMiHQACIgHdDB0AASIB3QweAAHdDN8GAAIiAd0MHQACIh4AAiIeAAEiAd0MHgAB3Qz/BgACIh4AAiIeAAEiAd0MHgAB3QyfBwABIh8AAd0M3x8A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("BwACHRYcAR0HAAHdDAEdFRwCHQgAAd0MFRwB1QwB3QwJAAEdExwBHQHdDAoAAdUMAR0B1QwRHAHVDAsAAd0MAx0PHAEdAd0MDAAC3QwBHQHVDA0cAh0PAAHdDAIdCxwBHQHVDAHdDBAAAd0MAdUMChwBHQHVDAHdDBIAAd0MAh0GHAMdAfoJFAADHQHVDAMcAh0B1QwB+gkVAALdDAMdAhwBHQLdDBgAAt0MAx0B3QwcAAHdDAIdHgAC3QyaAQAHIhYADSITAA4iEgAPIhEAAyIB3QwBAAPdDAciEQABIgLdDAUAAd0MByIQAAHdDAkAAd0MBSIZAAciFwAIIgHdDBYACSIWAAoiFAAMIhEADiIB3QwLAAH6CQEdFRwB1QwB3QwIAAHdDAEdExwCHQoAAR0B1QwBHRAcAdUMAR0B3QwKAAHdDAHVDAIdDxwBHQHdDAwAAt0MAh0NHAEdAfoJDwAB+gkCHQkcBB0RAAHdDAIdAdUMBxwCHQHVDAHdDBIAAd0MAx0FHAEdA90MFAAC3QwFHQHVDAEdGQAB3QwEHQHVDAHdDBoABd0MugIABSIaAAciGQAJIhcACiIWAAPdDAciGQAB3QwGIhoAAd0MBSIaAAUiAd0MGQAEIgLdDBoABCIcAAMiAd0MHAAB3QwBIgHdDBMAAh0RHAIdAfoJCgAC3QwCHQ4cAdUMAR0B3QwNAAEdAdUMAh0KHAMdAd0MDgAC3QwC1QwBHQgcAx0B3QwRAALdDAIdBhwBHQHVDALdDBQAAd0MAdUMBRwCHQHdDBcAAd0MAx0BHAHVDAEdAd0MGQABHQHVDAIdAdUMAd0MGgAB+gkC3QwB1QwB3QweAAHdDNYFAALVDAIdCxwCHQ8AA90MAh0IHAMdAd0MEgAB3QwCHQUcBB0B3QwUAAHdDAIdAdUMAhwDHQLdDBYAAd0MBR0C3QwZAALdDAIdAd0MHQAC3Qy4BgAB3QwDHQHVDAMcBB0B3QwUAAH6CQHdDAgdAd0MFwAC3QwDHQPdDBoAAvoJAd0Mi98BAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("Ad0M/wcAAfoJ//cBAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("DQANIgHdDBIAAd0MCyIB3QwUAAsiFQAL3QybBwAB3Qzr9wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }]),
          ruinSnowLarge2: CD("ruinSnowLarge2", {
            x: 37,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wMAAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAH6CR4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8DAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDN8DAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8EAAIcHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQABHB8AAR0fAAEdHwAB+gmfBwAB+gn/BwABHAEdAfoJHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDJ8GAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDP8DAAQcHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8CAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAEcAdUMHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDL8CAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAMcAR0cAAMcAR0cAAMcAfoJHAADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgABHAHVDB4AARwB1QweAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MPwAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAEcAR0eAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAHVDB8AAR0fAAHdDD8ABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAH6CR0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AAR0fAAEdHwAB3QxfAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgAB1QwB3QweAAEdHwAB3Qz/AQADHAEdHAADHAEdHAACHAEdAd0MHAACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAAhwBHQH6CRwAAhwBHR0AARwB1QwB3QwdAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/AwABHAEdAfoJHQABHAHdDB4AAR0fAAEdHwAB3Qz/FgA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYAAd0MAyINAAEiAd0MDgAEIgEtCwAB3QwPAAkiFwAC3QwMIhQAAt0MCSIB3QwWAAndDNIGAAMiDgACIg0ABCICAAEtCgABIgHdDA0AAd0MBiIBLQkAAd0MDwAB3QwJIgQAASISAALdDAwiFAAC3QwHIgPdDBYAB90MswYAAiIPAAIiDQADIg4AASIB3QwNAAHdDAUiAS0KAAHdDA8AAd0MBiIaAALdDAwiFAAC3QwJIgHdDBYACd0MsQYAASIRAAEiAd0MDAACIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAEiAd0MEAAC3QwNIhMAAd0MCiIC3QwUAArdDLAGAAHdDAEiEQABIgHdDAwAAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCQACIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QyvBgAB3QwBIhEAASIB3QwMAAIiDwACIg0AAd0MBCIMAAEiAd0MDgAB3QwFIgkAAiIQAALdDA0iAd0MEgAB3QwLIgHdDBQAC90MrwYAAiIRAAEiAd0MCwAB3QwCIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAIiEAAC3QwNIgHdDBIAAd0MCyIB3QwUAAvdDK8GAAIiEQABIgHdDAsAAd0MAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCAADIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QywBgACIg8AAiIJAAHdDAMAAiIPAAIiDQAB3QwEIgsAAiIB3QwOAAHdDAUiBQAGIhAAAt0MDSIB3QwSAAHdDAoiAt0MFAAK3QyxBgACIg8AAiIHAAHdDAMdAgAB3QwCIg4AASIB3QwIAAMdAwAEIgsAAiIJAAH6CQLdDAMAAd0MByIBAAciAd0MEAAC3QwNIhMABN0MByIC3QwXAAfdDLEGAAHdDAIiDgABIgHdDAcAAd0MAhwB3QwDAAIiDQACIgkAAR0BHAQAAd0MAyIJAAQiCQACHQUAAt0MDSIB3QwJAAHdDAHVDAcAAd0MCyIB3QwLAAHdDAgAC90M0QYAAd0MASIB3QwMAAIiCQAB1QwBHQUAAd0MDQACIgkAAR0B3QwRAAMiAd0MCQAB3QwLAAkiAd0MFgAC3QwGIgHdDBkABt0M1AYAAt0MCgACIh0AAyIXAAgiAd0MFwAHIgHdDBgAB90M9gYAAt0MAyIDAAQiFgAC3QwHIgHdDBgABiIB3QwZAAbdDJgHAAgiGAAC3QwFIgHdDBoABd0MsB8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUMDgAFHAYAAR0EHAEdAd0MDgAFHAYAAd0MAxwCHQ8ABRwHAAIdARwBHQHdDA8ABRwHAAHVDAIdAfoJEAAFHAcAAt0MAR0RAAEdBBwJAAHdDBEAAR0EHBsAAd0MBBwcAAMcAR0cAAMcAR0cAAMcAd0MHAABHQIcHQABHQIcHQAB3QwCHB4AAh0eAAEdAdUMHgAB+gkB3QwaAAHdDAccAfoJAgAJHALVDAH6CQoABxwDAAHVDAgcAR0B3QwLAAccAwACHQccAd0MDAAHHAMAAd0MAR0HHA0ABxwEAAHdDAYcAR0NAAccBQAGHAEdDQAHHAUABhwB3QwNAAccBQAGHA4ABxwFAAEdBRwOAAccBQABHQUcDgAHHAUAAfoJBRwOAAccBgAEHAEdDgAHHAYABBwBHQ4AAR0FHAEdBgAEHAHdDA4AAR0FHAHVDAYAAh0BHAEdDwAB3QwFHAHdDAYAAx0B1QwQAAUcBwAC3QwBHQHdDBAABRwJAAHdDBEABRwbAAUcGwAFHBsABRwbAAUcGwABHQQcGwABHQMcAR0bAAHdDAMcAR0cAAMcAd0MHAADHB0AAdUMAhwdAAEdAhwdAAHdDAEdARweAAHVDAEcGgAB+gkHHAQAAdUMBhwCHQwABxwEAAH6CQYcAR0B3QwMAAccBQABHQUcAfoJDQAHHAUAAdUMBRwOAAccBQAB3QwEHAHVDA4ABxwGAAMcAh0OAAccBgADHAEdAd0MDgAHHAYAAxwB3QwPAAccBgABHQIcEAAHHAYAAx0QAAccBgAB3QwB1QwBHRAAAR0FHAEdBwAB+gkB3QwQAAEdBRwBHRkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAh0CHAEdGwAB+gkBHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHR4AAh0eAAHdDAH6CRsABxwFAAHdDAHVDAMcAR0B3QwB+gkMAAccBgABHQIcAR0B3QwOAAccBgAB3QwCHAEdDwAHHAcAAhwB3QwPAAEdBRwBHQcAAh0QAAEdBRwB1QwHAAIdEAAB3QwFHAHdDAcAAt0MEQAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAxwdAAMcHQABHQEcAdUMHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MnAEABhwaAAEdBRwaAAEdBRwaAAHdDAUcGwAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAEdARwBHR0AAdUMARwBHR0AAd0MAR0B3QweAAEdHwAB3QyW3AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }]),
          ruinSnowMedium1: CD("ruinSnowMedium1", {
            x: 13,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }]),
          ruinSnowMedium2: CD("ruinSnowMedium2", {
            x: 34,
            y: 21,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("gIACAA==")
          }]),
          ruinSnowSmall1: CD("ruinSnowSmall1", {
            x: 12,
            y: 7,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0MAwIC3QwEAgHdDBYAAt0MAQIB3QwBzwEBAgPdDBcAAd8MAgABzwUB0QwBzQUeAAHRBZoHAAHdDAUCAd0MAwIB3QwWAAPdDAKMBQLdDAECAd0MGQAB3wwBzwUBjAUBzQUeAAHRBZsHAAHdDAICAd0MAQIB3QwCAgHdDBgAA90MAYwFAd0MAQIB3QwcAAHOBQIAAd8MtwcAAiIH3QwaAAXdDBwAAd8MuwcAAYwFAQABIgXdDAIAAYwFFQABIwkAASMVAAGBAQkAAYEBFQABhgEfAAHeDIAHAAEiBgACIvWnAQA=")
          }]),
          ruinSnowSmall2: CD("ruinSnowSmall2", {
            x: 14,
            y: 19,
            z: 14
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C1QwBHQLdDJUHAAHdDAEdCRwBHQHdDBQAAR0B1QwHHAEdAfoJFQAB3QwFHQHVDAMdFwAB3QwBHQHVDAQdAdUMAd0MGAAB+gkC3QwDHAHdDAHfDPUGAAHdDAEdCRwBHQHdDBQAAh0HHAIdFQAB3QwCHQHVDAIdAdUMAx0B3QwVAAHfDAHdDAcdAd0MGAAD3QwDHAHdDBsAAd8MAxwB3wwdAAHPAbgGAAEdAdUMCRwB1QwB3QwTAAHdDAHVDAkcAR0VAAHdDAHVDAgdAd0MFgAEHQLVDAMdFwAD3QwEHAHVDAH6CRgAAd8MAQAEHAHdDBsAARwB3gwBHAHeDBwAAhwB3gwBHRwAAR0B3gwBHAHeDBwAAR0BHAHeDAHVDBwAAd0MAd4MAdUMAR0dAAIdAd0MHQABHQHdDB4AAd0M2QQAAh0JHAEdAd0MEwAB3QwBHQkcAR0VAAHdDAQdAdUMBB0B3QwWAALVDAUdAtUMAd8MFgAD3QwFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwACHAHMAQEcHAACHAIdHAACHAIdHAABHAEdAt0MHAACHR4AAR0B+gkeAAHdDJoEAAEdAdUMCRwBHQHdDBMAAd0MAR0JHAEdFQAB3QwFHQHVDAMdAd0MFgAC1QwCHQHVDAQdFwAB+gkC3QwFHAHdDBkAAd8MBRwbAAUcGwAEHAEdGwAEHAHVDBsABBwB3QwbAAEcAR0BHAEdHAABHAMdHAABHQHdDAEdAd0MHAABHQEAAd0MHQAB3Qy6BAABHQHVDAkcAR0B3QwTAAHdDAEdAdUMBxwCHQHfDBQAAd0MAR0B1QwBHQHVDAUdAd0MFQAB3wwB3QwDHQPVDAEdAd0MGAAC3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAABHQEcAh0cAAEdARwBHQHdDBwAAfoJAR0B3QweAAEdHwAB3Qy5BAAB1QwBHQkcAdUMAd0MEwAB+gkBHQHVDAccAtUMFQAB3QwJHQH6CRYAAd0MBx0B3QwYAALdDAHVDAMcAR0B3wwYAAHfDAEAAdUMAxwB3QwbAAHdDAEdARwBHR0AAh0B1QwdAAHdDAHVDAHdDB4AAfoJ2AUAAd0MAdUMCRwBHQHdDBQAAd0MAh0EHAQdFgADHQLVDAQdAd0MFgAB+gkB3QwEHQPdDBkAAt0MAvoJAQAB3wz2BgAC3QwBHQccAh0B3QwVAAcdAdUMAR0B3QwWAAHdDAMdAtUMAh0B+gkYAAHdDAH6CQXdDBwAAd8M+QYAA90MCB0C3QwWAAHdDAIdBd0MGQAC3Qy5lwEA")
          }]),
          ruinSnowSmall3: CD("ruinSnowSmall3", {
            x: 13,
            y: 14,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIBHQMCAh0B3QwWAAEdAdUMAR0B3QwBgQEBHQECAt0MFwABiAEBzQEEAAGIARkAAYEBBQABiAEZAAGBAQUAAYgBGQABhgEFAAGGARkAAYgBAYEBAwABgQEBiAEZAAGBAQUAAYgB9wUAAd0MAdUMAQIB1QwDAgEdAQIBHQHVDAEdFQAB1QwBAgEdAwIBHQECAh0B3QwVAAHdDAEdAd0MA+MHAd0MAR0B3QwB+gmXAQABiAEFAAGBAZcGAAHdDAcCAdUMAQICHRUAAR0GAgEdAQIBHQHdDBUAAR0B1QwF4wcB3QwBHQHdDBYAAYEBfwABiAEHAAGBAZYGAAHdDAcCAR0BAgEdAd0MFQABHQYCAdUMAQIBHRYAAR0B1QwC4wcB0QwC4wcB3QwBAgHdDBYAAYgBBwABgQEXAAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGIAQcAAYEBFwABiAEHAAGBAfYFAAHdDAECAR0HAgEdAd0MFQACHQcCAd0MFgAB1QwB3QwF4wcCHZcBAAGIAQcAAYEBlgYAAd0MAdUMBwICHRYAAd0MBwIB3QwB+gkXAAIdA+MHAdUMAR2ZAQABgQEFAAGBAZcGAAHdDAIdAQIBHQECAdUMAgIB3QwXAAH6CQHdDAECAR0BAgEdAQIBHRkAAh0B3QwBHQHdDAHVDAEdGQABiAEFAAGBARkAAYgBBQABgQEZAAGIAQUAAYEBGQABhgECAAGBAQIAAYYBGQACgQEBAAHPAQEAAYEBAYgBGQABgQEFAAGIAfgFAAMdAdUMAR0B1QwBHQHdDBgAAt0MBB0B3QwbAAHdDAMdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGIAQKBAR4AAYgB/QUAAd0MAx0B3QwcAAHVDAH6CQHdDB0AAfoJu58BAA==")
          }]),
          ruinSnowSmall4: CD("ruinSnowSmall4", {
            x: 11,
            y: 9,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXVBgAB3QwBHQHVDAMdAdUMAhwBHQEcAR0VAAHVDAIdAd0MAtUMAR0B1QwCHQHVDBUAA90MAYwFAt0MAdUMAR0BjAUBHQHdDBcAAc8FAYwFAc0FAd8MAt0MAYwFAd0MGQAB0QUDAAHVDAGMBQHVDB8AAdMF1QYAAd0MBB0B1QwBHQIcAdUMARwBHRUAAd0MAh0B3QwFHQHVDAEdFgAC3QwBzQEC3QwCHQHdDAEdAd0MFwABzwUB0QwBzQUBAALdDAECAd0MGQAB0QUDAAEdAYwFAR0fAAHTBdUGAAHdDAYdBBwB1QwVAAHdDAHVDAEdAd0MBx0VAAHfDALdDAGMBQLdDAHVDAEdAdUMAR0B3QwXAAHPBQGMBQHNBQEABN0MAd8MGAAB0QUEAAEd9wYABB0B1QwBHQQcAdUMFQAB3QwBHQHVDAYdAdUMAR0WAAXdDAQdAd0MGAABzgUBAAHfDATdDB0AAd8M+QYAAR0B1QwIHRYAAt0MBB0B1QwCHQHdDBgAB90MuAcAAdUMAR0C1QwEHQEiFwAI3QwBIhgAAd8MAgAB3wwDAAEcHwABHJkHAAXdDAEiHwABIh8AASK1rwEA")
          }]),
          ruinStoneLarge1: CD("ruinStoneLarge1", {
            x: 26,
            y: 33,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("gIACAA==")
          }]),
          ruinStoneLarge2: CD("ruinStoneLarge2", {
            x: 38,
            y: 31,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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AAEjBgABHQGBAQEAAdwBAQABgQEGAgGBAQESAhgCEgGBAQYAAdwBBwABHQGBAQHcAQEAAYEBBgIBgQEFAAGBAQ8AAR0B3AEBAAGBAQYCAYEBBQABgQEQAAEdAoEBBgIBgQEFAAGBAREAAR0BiAEFEgECAYEBAQABGAISAQABgQETAAHdAQMAAaAIAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQGBAQEAAYgBA4EBAhICGAESAYEBGQABgQEFAAGBARkAAYEBBQABgQEZAAGIAQUAAYEBGQABgQEBAAESAQABEgEAAYcBGQABhwEFAAGHARkAAYEBBQABhwEZAAGIAQUAAYEBGQABhwECEgEAAhIBgQEZAAGBAQEwAgABiAEBAAGBARkAAYEBAogBAwABiAHGAQABAgEAAQIBAAYCAQAKAgIAAQIIAAGzBwuBAQEjAwIBgQECAgEjBIEBAbMHASMGAAEcBQIBgQEFAgEjARwDgQECHAEjAYEBAwABgQEBIwYAAR0FAgGBAQUdASMCgQEBHAOBAQEjAYEBAwABgQEBIwYAAYcBBQIBHAQAAdwBAbMHAYEBAYgBAoEBAYgBAYEBASMCgQEBAAGBAQGHAQEjBgABgQEFAgEdBAAB3AEBHQKIAQGBAQGIAQKBAQEjAYcBAYEBASMCgQEBIwYAA4EBAQABiAECgQEEAAHcAQGIAQaBAQEjA4cBAoEBASMGAAEjBgABHQMAAdwBAYEBBgIBgQEChwEDgQEBIwYAAYEBBwABHQIAAdwBARwGAgWBAQGIAQEjDwABHQEAAdwBAYEBBgICgQECiAECgQEBIxEAAdwBAYEBBgIGgQEBIxEAAR0BgQEDEgEYARIBAgaBAQEjEQAB3gEB3QEFAAOBAQGIAQGABAGIAQGBAQEjEgAB3QEFAAGBAQGIAQKBAQGIBAGIAQGBAQEjEgAB3QEFAAGIAQOBAQEjAoEBASMSAAHdAQOBAQEAAoEBASMFgQEBIxIAAd4BBgABIwGzBwMAAYcBASMZAAEjAYcBAwABhwEBIxkAASMBhwEBgQEBAAKBAQEjGQABIwGBAQGIAQEjAoEBASMZAAEjAoEBAYgBAYcBAYEBASMZAAEjA4EBAYcBAYEBASMZAAEjAYEBAYgBAYcBAogBASMZAAEjAYcBBIEBASMZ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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEBhwEcAAKBAQKHARwAAYEBAocBAR0cAAKBAQGzBx0AA4EBHQABhwECgQEdAAOBAR0AA4EBHQABgQEBiAEBgQEdAAOBAR0AAYEBAocBHQABgQEBhwEBgQEdAAKIAQGBAR0AAYcBAYEBAYgBHQABhwEBgQEBiAEdAAGHAQIjHgAChwEeAAGBAQGIAR4AAYgBAYEBHgACgQEBZBwAAYcBAYgBAoEBHwABI74CAAECHQAEgQEcAAOBAQGHARwAA4EBAYcBHAAEgQEcAAOBAQGzBxwABIEBHAADgQEBiAEcAAOBAQGIARwABIEBHAADgQEBiAEcAASBARwABIEBHAADgQEBhwEcAAGBAQKIAQGHARwAAYcBAYgBAYEBAYcBHAABiAEBgQEBAAEjHwABgQEfAAGHAR8AAYgBHwABgQEcAAGIAQGHAQGIAQGBAd4CAAICHAAEgQEcAASBARwAA4EBAYcBHAAEgQEcAASBARwABIEBHAAEgQEcAAOBAQGIARwABIEBHAADgQEdAASBARwAA4EBAYgBHAAEgQEcAAGBAQKIAQGBARwAARwBiAEeAAGHAQGIAZ4BAAGBAQGIAd4CAAECAQACAhwABIEBHAAEgQEcAAOBAR0AA4EBHQADgQEdAAKBAQGIAR0AA4EBHQAEgQEcAASBARwABIEBHAAEgQEcAAKBAQISHAABgQEBiAEeAAGHAQGIAR4AAYgBAYEBvgEAAYgB4QIAAQIdAAOBAQECHAACgQEBAgEdHAADgQEdAAKBAR4AAoEBHgACgQEeAAOBAR0ABIEBHAADgQEdAASBARwAA4EBAYgBHAACEgEYARIcAAGBAQGIAR4AARwBgQHeAQABiAHfAgABAgEAAgIcAAKBAQECAbMHHAABgQECAh0AAoEBAQIdAAKBAR4AAoEBHgACgQEeAAOBAR0AA4EBHQADgQEBiAEcAASBARwABIEBHAACEgEYARIcAAKBAf4BAAGBAd8CAAECAQACAhwAAYEBAgIBswccAAGBAQECAR0dAAGBAQGzBx4AAQIfAAGBAR8AAoEBHgABgQEBiAEBgQEdAAOBAQGIARwABIEBHAAEgQEcAASBARwAARIBGAISHAADnQjeBAACAh0AAYEBAQIBswcdAAGBAQGzBx4AAQIfAAEdPwABgQEfAAGBAR8AAYEBAYgBHgABiAEDgQEcAAOBAQGIARwAA4EBAYgBHAACEgEYARIcAAGdCN8EAAICHgACAgGzBx0AAQIBswceAAEdXwABgQG/AQABGAIS/QQAAwIdAAICAbMHHQACswe+AgABEv8EAAICHgACswfeDwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEBhwEBHAGHAQEjAWQFAAKHAQSBAQGIAQsAAd0BASMBgQEBhwEBiAEChwEBIwYAAYcBBoEBCwAB3QEBIwSBAQGIAQEjBgABHQaBAQsAAd0BASMFgQEBIwcAAYEBAYgBAYcBAoEBAYgBCwAB3QEBIwEABIEBASMIAAKHAQOBAQwAASMCAAQjCAABhwECEgEYAQACEgoAASMDAAGBAQEAASMIAAGIARAAASMFAAEjCAABiAEVAAIfCAABgQEeAAFkASMeAAFkAYEBHgABZAGHAR4AAWQBgQEfAAKBAR4AAoEBAogB0wIAAQIJAAMCDgAB3AEBAAHcAQEAAYcBAR0IAAFkAYEBArMHDgAB3AEBAALcAQGBAQGHAQcAAWQDgQEBswcNAALcAQEAAdwBCgABswcDgQEOAALcAQEAAdwBAWQJAAKzBwKBAQ4AAtwBAQAB3AEKAAGzBwGBAQGIAQGBAQ4AAtwBAQAB3AEKAAKHAQOBAQGIAQwAAtwBAQAB3AEKAAGHAQGBAQGHAQOBAQwAAtwBAQAC3AEBAAFkBwABhwEFgQEMAALcAQEAAtwBCgAEgQEBiAEMAALcAQEAAtwBCgAEhwEBgQEMAAHcAQIAAtwBCwABhwEDgQEPAALcAQsAAYcBAhIBGAESGgABZAGBAR4AAWQBhwEfAAGHAR8AASMeAAFkAYEBHwABgQEfAAGIAR4AAoEBgAMAAwIaAAJkAQABgQEBswcBgQERAAFkCQACZAKBAR4AAYEBAYcBHAABZAEAAocBHgABgQEBiAEdAAFkAoEBHgABHQGBAQGIAR0AAogBAYEBGwABhwEDgQEdAAFkAocBHgACgQEeAAKBAQESHQABhwEBgQEeAAGBAQGHAR4AAoEBHgACIx4AAocBHgABiAEBhwEeAAKIAbIDAAFkCAABZAQAAYcBGwABZAEAAWQBAAGzBx8AAbMHHwABgQEfAAEcHgABgQEfAAGBAT4AAWQfAAFkQQABhwEfAAGBAR8AAYcBHwABgQEfAAEjHwABhwEfAAGBAaPjAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }]),
          ruinStoneLarge3: CD("ruinStoneLarge3", {
            x: 38,
            y: 39,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEfAAGHAR4AAocBHQACgQEBhwEdAAKBAQGIAQGBARwABIEBHAACgQEBiAEBgQEcAAKBAQEfAYEBHAAEgQEcAAKBAQGIAQGBARwAAoEBAYgBARwcAAOBAQEcHAABiAECgQEBIxwAAogBARwdAAGIAQGBAQEcHQADgQEdAAKBAQGIAR0AAYEBAogBHQACiAEBHB0AAYEBAYgBARwdAAIKARwfAAGIAR8AAYEBHwABiAEfAAGIAR4AAYYBAYgBHQABHwKIAR0AAYEBAYgBAeQHHgACAh0AARkBHAGHAR4AARwfAAEcHwABhwEfAAGHAR8AAYcBHwABgQEgAAGIAR8AARwfAAGBAR8AAYEBHwABiAEfAAGIAR8AAYgBHwABgQEfAAEcHwABgQEfAAFtHwABgQEfAAGBAR8AAYgBHwABgQEdAAITARwfAAEKnwEAAYYBHwABgQEfAAGBAR0AAQIfAAEZAocBXgABhwEfAAGHAR8AAYEBQAABiAEfAAGIAR8AARwfAAGBAR8AAYEBAWQeAAGIAR0AAhIBgQEfAAGBAR8AAYEBHwABbR8AAeIHHwABbR8AAYEBHwABgQEfAAEcHQACEwGBAR8AAQq/AQABHx8AAYEBHQABAgGsAR4AARkChwEeAAGHAQHbAR4AAYcBAdsBHgABhwEB2wEeAAGIAQHbAX8AAYgBHwABiAEfAAHiBx8AAeIHIAABZBwAARgBEgGBAQFkHAABgQEBLwEcHQABgQEBAAFtHQABgQEBAAHiBx0AAYEBAQAB4gcdAAGBAQEAAeIHHQABgQEBAAFtHQABgQEBAAGIAR0AAYEBAQABgQEdAAEZARMBgQEfAAEKXQABYx8AAWMfAAFjHwABYyEAAYYBHwABAh0AARkChwFeAAEcAdsBnwEAAYgBHwABgQEfAAGBAR8AAYEBHwABgQEdAAISAYEBHwABgQEfAAGBAR8AAW0fAAHiBx8AAW0fAAGIAR8AAYgBHwABiAEdAAIZAYEBHwABCr8BAAEfHwABgQEfAAECHQABEwGBAQGHAR4AAYcBAdsBHgABgQEB2wEeAAGIAQHbAR4AAYEBAdsBXwABHB8AAYgBHwABiAEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAW0fAAGIAR8AAYgBHwABiAEfAAGBAR0AAhkBgQEfAAEKnwEAAYYBHwABgQEfAAGBAR8AAgIcAAKBAQIcHQAChwEBHB0AA4cBHgABhwEfAAGBAR0AAdsBAQABgQEdAAHbAQEAAYEBAYgBHAACgQECiAEcAAKBAQKIARwAA4EBAYgBHAACgQEBHwGBARwABIEBHAAEgQEcAASBARwABIEBHAABiAECgQEBIxwAA4gBHQADiAEdAAKBAQGIAR0AAoEBAYgBHQABgQEBHAGBAR0AARwBgQEBHB0AAoEBARwdAAIKAYEBHwABgQEfAAGBAR8AAYEBHwABHB4AAYYBARwdAAEfAoEBHQACgQEB5Ac9AAOHAQEcfAAB2wEfAAHbAR8AAdsBIQABiAEfAAEcHwABgQEfAAGBAR8AARwfAAEcHwABHB8AARwfAAEjnQQAAYcBARwBswfdBwABAh8AAYcB/wcAAYcBHwAB3gEfAAHeAZ8HAAECHwABhwEB2wEeAAEcAdsBHgABswcfAAEcHwABhwEfAAGHAR8AAYcBHwABiAEfAAGIAR8AAYEB3wUAAbMHAdsB3icA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, sD.d)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcfAAHkB5wDAAMCAQACAgEAAgIVAAeHAQEcAYEBAYcBARwVAAGHAQEcAoEBAocBARwBgQEDHBUAC7MHFQADgQECcAHuBwJwAYcBAhwVAAOHAQFvAeUHAe4HAeUHAW8BgQEBhwEBHBUAA4cBAW8B5QcB7gcB5QcBbwOHARUAA4cBAW8B5QcB7gcB5QcBbwGBAQKHARUAA4EBAW8B5QcB7gcB5QcBbwKBAQGHARUAARwCgQEBbwHlBwHuBwHlBwFvA4EBFQABHAKBAQFvAeUHAe4HAeUHAW8DhwEVAAGBAQIfAXAB5QcB7gcB5QcBcAIfAYcBFQADgQEBhgEBcAHuBwFwAYYBA4cBFwACgQEBHwHuBwEfBIEBGAACgQEBhgEFgQEZAASBAQEaAbMHASMaAAKBAQEaAQAB5AcbAAGBAQEaHgABswcfAAHkB5sDAAICAQABAgEAAQIBAAECFwABswcBhwECswcBHAKzBwEcAbMHARwWAAHdAQGHAQcAARwB2wEWAAGzBwcAAbMHAdsBFQAB3QEBhwEHAAGHAQHbARUAAd0BAYcBBwABhwEXAAGHAQHcAQYAAYcBFwABhwEB3AEEAALcAQGHARcAAYcBAdwBBAAC3AEBgQEXAAGBAQLcAQMAAtwBAYcBFwABgQEC3AECAAPcAQGHARcAAYEBAtwBAgAD3AEBhwEXAAGBAQPcAQEAA9wBAYcBGAABFAXcAQEUAYcBGQABFAPcAQEUAVgBgQEaAAEUAdwBARQBUAEUASMaAAFYARQBWAEaHQABUAEUHgAB5AfbAwAC3AEFAALcARcAAdwBBwAB3AEXAAHcAQcAAdwBFwAB3AEHAAHcARcAAdwBHwAB3AEfAAHcAQIAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AFfAAHcAR8AAdwBjOQBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, sD.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, sD.d)("gIACAA==")
          }]),
          ruinStoneMedium1: CD("ruinStoneMedium1", {
            x: 11,
            y: 16,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQAAYgBArMHARwCIgKzBwEiARwBIgEcFAABgQECHAGzBwEiARwBswcBHAEiAbMHARwBswcUAAGBAQEiARwCIgGzBwIcASIBswcCHBQAAYEBBSIBHAIiAhwVAAGIAQMAARwCIgGzBwMiHgACIvcFAAciAQICAAICEQABHQwiArMHEQABswcLIgEcAR0TAAEdCiIBHBQACyIBHBQADCIUAAEiARwBIgEECCIYAAEcASICBAQiHAABHAEEASL1BQAJIhYAAbMHBSIDswcEIgGzBxIAAR0FIgOzBwQiAR0SAAGzBwUiArMHARwEIgEdEgABHAUiARwBswcBHAMiAR0TAAIiAQQDIgIcAbMHAyIBHBYAAiIBswcBIgEcBSIZAAciHAABHAEEAiLyBQALIgEAAwIRAAGHAQQiAbMHAYgBA7MHAYEBAyIBiAERAAGHAQQiAbMHAYgBArMHAQABiAEDIgGIAREAAR0EIgGzBwGIAQMAAYgBAyIBiAERAAGBAQUiAYEBAwABgQEDIgGIAREAAYgBAiICBAGzBwGBAQMAAYgBAyIBiAERAAGIAQUAAYEBAwABgQEDIgGBAREAAYEBBQABiAEDAAGBAQMiAYEBFwABiAEDAAGHAQMiAYgBGwABhwECHAEiAYcBGwABiAEDAAGHARsAAYEBAwABhwEbAAGIAQMAAYcBHwABhwHSBAABAgIAAgICAAMiFQABswcDIgGBAQGzBwQAArMHAiIBHREAAR0DIgYAA7MHASIBswcRAAEdAyIBiAEGAAEcAiIBHREAASIBBAGzBwEiAYcBBgABswcBIgEcFgABhwEGAAEcASIBswcWAAGIAQYAAiIBHB0AAiIBHB0AAyIcAAGHAQEiAbMHASIBhwEbAAGHAQMAAYcBOwABgQEjAAGHAdAEAAICAgABAgEAAQICAAMiAQITAAGzBwUiAYgBBAACswcCIgGzBxEAAR0DIgHPAQGIAQQAArMHAiIBHREAAbMHBCIBgQEFAAGzBwIiAbMHEQAEIgEAAYcBBQABHAEiAR0dAAEcASIBHB0AARwCIh0AAyIdAAMiHQABIgHRDAEiHAABhwEDAAGBAbAFAAICAQACAgEAAgIBAAMiBAIQAAEdBiIBswcDAAWzBxAAArMHBiIEAAOzBwEdEQABHQEiAQQBswcBHAYAAbMHARwBswcSAAEiARwKAAEcAR0eAAGzBwEcHgACHB0AASIBHAEiHQADIhwAAYEBAyIBgQEbAAGBAQEAAc8BAQABgQGxBQABAgIAAQICAAICAyIBAgIAAS8RAAKzBwQiAYEBAiIBAAGIAQOzBwGIARIAAbMHAiIBswcBIgEcAwABhwEBAAKzBwGIARIAASIBBAEiBgABhwEDAAGIAR8AAYcBHwABhwEfAAGBAR8AAYEBGwABgQEDAAGBARsAAoEBAQABhwEBgQEbAAKBAQOHAR8AAYcBHgABgQEBiAEeAAGBAdQEAAQCAQABAgIAAbMHFwABiAEEswcCIhkAAYgBAbMHAiIcAAGHAR8AAYcBgwcAAQIfAAEiARzXrwEA")
          }]),
          ruinStoneMedium10: CD("ruinStoneMedium10", {
            x: 13,
            y: 30,
            z: 28
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("SwAE3gEcAAHeAQEAAd4BHQAD3gEdAAPeAR0AA94BHQAC3gEeAALeAR4AAt4BHgAC3gEeAALeAR4AAd4B+QQAAgICAAMCAQABAgIAAQICAAICDgAC3gEBHAizBwEcAbMHAhwDswcBHAwAA94BARwBiAEBgQEBHAGzBwGBAQGIAQKzBwGBAQEcArMHAogBArMHDQAB3gEBAAEcAwABiAEB7QcBeAHtBwGBAQIAAeoHAYgBARwBgQEBHAGIAQ8AAYgBAwABiAEB7QcBeAHtBwGIAQHqBwHvBwEAAbMHARwBgQEBiAEBHA8AAYgBAe8HAQAB7wcBgQEB7QcBdQHtBwGIAQHvBwHqBwHvBwGBAQGIAQKBAQEcEgAB6gcBiAEB7QcBdQHtBwGBAQPqBwSBAQEcEQAB6gcB7wcBAAHtBwF6Ae0HAYEBAe8HAeoHAe8HBYEBFAABgQEBegOBAQHvBwOBAQEAAYEBFQADgQEB4gcDgQEB4gcBgQECAAHeARQAAYEBAWoCgQEBiAEBagKBARgAA4EBAQABgQEBiAEBgQEaAAGBAQHbAQIAAYEB8gQABAIBAAICAQAEAgMAAQIDAAECDAACswcBHAETBhkCEwMZAhMCGQGzBwwAAYcBArMHAgACDwEAAg8CAAEPAQACDwMAAYcBAt4BCgAB3QECgQECAAHdAQEPAgABDwkAAbMHAt4BDAABgQECAAHdAQ0AAYEBAt4BDwAB3QENAAEcAt4BDwAB3QENAAGBAQLeAQ8AAd0BDQABgQEC3gEPAAHdAQ0AAYEBAt4BDwAB3QENAAGBAQLeAQ8AAd0BBQABGBkAAd0BARQBGgcUGgAB3AH1BAABAgIAAgIFAAICAgACAgEAAgICAAECAQACAgYAArMHAxkBBAETARkBBAIZBBMBGQITARkBEwIZArMHARwBswcJAAEUARoBlwEBAAEPAZsBAQACDwEAAg8BAAIPBAABswcBhwEBswcBhwERAAEPAgABDwIAAQ8EAAEcA4cBHAADhwEdAAKBAQGHAR0AAYEBAQABhwEdAAKBAQGHAR0AAYgBAYEBAYcBHQADgQEUAAEYCAABgQECiAEeAAEcAoEBDgAFFAIaAxQEAAOBAQEcGwACgQEDiAEbAAGIAQSBARsAAYEBAwoBiAEbAAGBAQMAAYgBGwABgQEDAAGBARsAAYEBAwABgQEbAAKBAQEAAoEBGwAFgQEbAAUUGwABFAEAARQBAAEUGwAB5AcDAAHkB4YCAAICAgAEAgEAAwIDAAECAQABAgMAAQICAAECBwABswcCEwEZARMEBAQTARkDEwMZARMEGQGzBwYAAYcBAQACFAEaAZoBAZsBAZcBBQABDwgAAb0HAYgBAd0BAYcBBgABiAEWAAGIAQHdAQGHAQYAAYEBFwAB3QEBhwEGAAGIARcAAd0BAYcBBgABiAE4AAGBAR8AAYgBHwABgQETAAEYCAABEgIAAYEBHwABgQEfAAGBARMAAxQBGgQUAQAEgQEbAAGBAQMTAYEBGwABCgEAAdEMAQABCl0AAWMdAAGBAQEAAWMBAAGIARsAAYEBAxQBgQEbAAUUHAADFB0AARQBAAEUHQAB5AcBAAHkB+cBAAECAgACAgEAAQIBAAECAwABAgEAAQIDAAICAgABAgIAAQIGAAGzBwMTARkEBAETAb0HARMDGQMTARkCEwQZAbMHBgABswcDFAEwAcwBAgABmgEBAAmdCAEAAdEMAgAB2QEBCwGzBwYAAYEBAQAB0QwBAAEPEgAB2QEBCwGHAQYAAYgBAwABnggTAAELAYEBBgABgQEXAAELAYEBBgABgQEHAAHdAQ4AAdkBAQsBgQEGAAGBAQcAAd0BHwAB3QEPAAELAYEBDgAB3QEEAAGHAgoAAb0HAYEBDgAB3QEBGAESARgBEgEYBRIDGAESAdkBAQABiAETAAHMAQkAAdkBAQsBgQEdAAHZAQELAYEBHAABgQEBAAELAYEBFQABFAIaAhQBGgGBAQETAe4EARMBgQEbAAEKAwABClwAAWMB5QcBYx0AAWMBzwEBYxwAAYEBAxQBgQEbAAEUAwABFBsABRQdAAEUHwABFB8AAeQHHwAB5AepAQABAgIAAgIBAAECAQADAgEAAQICAAQCAgADAgcAARwBEwEZAhMBGQMEARMBGQITARkDEwEZAhMEGQETAbMHBgABHAMUARoBAAGXAQGbAQGXAQIAAhQLAAEvAbMHBgABgQEWAAGIAQEAAbMHBgABgQEYAAEcBgABgQEYAAGBAQYAARwJAAHcAQ4AAYEBBgABgQEJAAHcAQ4AAYEBEAAB3AEOAAGBARAAAdwBDgABgQEPAALcAQIAARgIAAEYAgABiAEfAAGBAR8AAYEBFwAEFAEABIEBGwABgQEDEwGBARsAAQoBAAHPAQEAAQpdAAFjHQABgQEBAAFjAQABgQEbAAGBAQMUAYEBGwACFAEAAhQcAAMUHQABFAEAARQdAAHkBwEAAeQH6AEAAwICAAECAgABAgEAAQIBAAECAQABAgEAAQIBAAUCCAABHAGzBwIZARMDBAETAxkBEwEZAhMEGQETARkDswcBHAYAArMHAhQBGgEAAZoBAZcBAQ8BAAMUAg8BAAIPBQABiAECswcHAAGBAQwAAQ8CAAEPBwABHAcAARwWAAGBAQGzBwcAAYgBFAAEgQEHAAGBARQAAoEBAhwHAAGIAQkAAd4BCgAEgQEHAAGBAQkAAt4BCQAEgQERAALeAQkAA4EBAYgBEQAC3gEBGAgAAYEBARwCgQERAALeAQkAARwBgQEBiAEBHBQABRQCGgSBAQGIARsAA4EBAogBGwABgQEBiAEBgQEBiAEBHBsAAYgBAwoBgQEbAAGBAQMAAYEBGwABgQEDAAGBARsAAYgBAwABgQEbAAGBAQGIAQEAAoEBGwAEgQEBiAEbAAUUGwABFAEAARQBAAEUGwAB5AcDAAHkB4kCAAQCAQACAgUAAQIBAAECAgACAgwAA7MHAQQCGQITARkBLwMZAhMFGQwAAbMHAhwCAAIPAQABDwIAAg8BAAIPBAAB3AELAAOIAQMAAQ8BAAEaAwABDwIAAQ8EAAHcAQsAAbMHAYcBAYgBEQAC3AEKAAEcAeIHAYEBEAABgQEC3AEKAAGBAQFtAYgBEAABgQEC3AEKAAGIAQHiBwGBARAAAYgBAtwBCgABiAEBbREAAYEBAtwBCgABgQESAAGBAQPcARQAARgHAAGBAQPcAREABRQCGgQUkQUAAgIDAAECAgADAgEAAwIQAA2zBwETARkBExAAAYcBAbMHAYEBAbMHARwBiAEBswcBiAECswcBHAGIAQGHARMAAYgBAgAB6gcBiAEB7QcBeAHtBwGHAQIAAeoHAYcBEwABiAEBAAHvBwHqBwGIAQHtBwF4Ae0HAbMHAQAB7wcB6gcBhwETAAGBAQHvBwHqBwHvBwGBAQHtBwF1Ae0HAYcBAe8HAeoHAe8HAYcBEwABgQEBAALqBwGIAQHtBwF1Ae0HARwD6gcCgQEDAAHbAQ4AAYgBAe8HAeoHAe8HAYEBAe0HAXoB7QcBgQEB7wcB6gcB7wcFgQEB2wELAAGIAQQAAe8HA4EBAXoBAAKBAQHvBwSBAQKIAQHbAQsAAYEBBgAB4gcDgQEB4gcBiAEBgQEBHAHiBwOBAQHcARQAAYgBAWoBHAKBAQFqAYgBAoEBAWoBgQEBiAEVAAKBAQEAA4EBAQABiAECgQEaAAGBAQMAAYEBnQUABbMHGwABswcCAAGBAQGIARsAAoEBAQABgQEcAAOBAR0AAoEBAeIHHQADgQEeAAOBAZwGAAUCGwACswcDHBsAAYcBAdwBAgABswcB2wEaAAGHAQHcAR4AAYcBAdwBHgABgQEB3AEeAAEUAYEBHwADFIumAQA=")
          }]),
          ruinStoneMedium11: CD("ruinStoneMedium11", {
            x: 11,
            y: 20,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwBgQEBHAGBAQEdAhwBHQGBAQEcAR0BHAKBAQEdARwBHQGIAQEdARwBHQcAAYEBAxwCgQEBHQEcAQABHAKBAQIdAgABgQEBHQEcAh0BgQEBHAIdCAACgQEBHQIcAYEBAR0DgQEBHAGBAQEcAYEBAxwBgQEBHAGIAQEcAR0BAAHbAQoAAYEBAR0DgQECHQEAAYEBARwBgQEBHAGBAQEAAR0BHAEAARwBgQECAAHbAQkAAYEBARwBiAEBHAHeAQGBAQEcAYEBAR0BgQECHAGBAQIdAYEBAR0BHAEdARwCAAHbAQsAAYEBARwBgQECAAEdAYEBAQABiAEBgQEBiAEBHQGBAQEAAYgBAYEBAYgBAoEBARwB2wEMAAEcBIEBAYgBAoEBARwFgQEBHAGIAQEcAYEBAYgBCwAEiAEBHAiBAQEcA4gBAoEBAYgBCwABiAEBgQEBHAKBAQGIAQiBAQKIAQEcAYEBAogBAYEBCwADgQEBiAEDgQEBiAEDgQEBiAEHgQEBiAECgQEKAAGBAQGIAQaBAQEAAYEBAYgBAoEBAYgBAoEBAYgBA4EBAQABgQEKAAiBAQGIAQEABIEBAYgBBIEBAcwBDAABiAEBgQEBiAECgQEBiAECgQEBAAmBARAAB4EBAQACgQECAAaBAQ8AAYEBAogBAoEBBgADgQEBiAEEgQENAAGIAQEAAYEBAQABgQEGAAGBAQEAAYgBAQABgQEBAAGBAcwDAAECAgABAgwAAgINAAJCAQACQgwAAkIBAAJCCgABQgE/AUIBOwFCAQAC3AECAAEzBgABQgE7AUIBPwFCCwABQgE7AkIBAALcAQEAAVQCMwUAAkIBOwFCCwABQgE7AUIBOwEzAUIC3AECVAIzAVQDAAFCATMBOwFCATsBQgsAAkIDMwFCAdwBAlQCMwJUAQABQgMzAUIB3AEBQg0AAUIDMwFCAlQCMwJUAUIDMwFCAQAC3AEKAAQMAUICMwFCAlQCMwJUAUIBMwEvAUICDALcAQoAAoMBAQACgwEDQgJUAjMBvQcB3AEDQgWDAQoABwwBGgJUATMBvQcBAAHcAQEaBwwKAAaBAQEaAQwCVAIzAQAB3AEBDAEaA4EBA4gBCgAGVAEMARQCVAHNAQEzAVQB3AEBFAEMBFQBAAFUDAAGFAJUAjMCVAYUDwAFVAYfBVQXAAKBARwAAYEBAVQCFAFUAYEBGQABgQEGAAGIAfIDAAEUBAACFAEAARQBAAQUAQACFBoAAtwBBgAB3AENAAHcAQkAAtwBBgAC3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBFAAB3AEJAALcARQAAdwBCQAC3AEyAAGBAUEAAYgBIAABiAEgAAGIASAAAYEBBAACgQEaAAOBAQFUAhQBVAKBAQGIARcAAYgBAwAB0QwBAAHdAQGBAfEDAAEcAQABHAcAARwBAAIcAQACHAEAAhwWAAHRDJYCAAGIASAAAYgBIAABgQEgAAGBASAAAYgBBAACgQEEAAGIARUAAoEBAYgBAVQCFAEAAYgBAYEBAYgBFwABgQEFAAHdAQGBAfUDAAECAgABAgYAAQIVAAFUAgABgwEBvQcDAAGDAQEAAYMBAb0HAYMBAVQB2wERAAGBAQgAARwBAAGBAQEAARwB2wEQAAHdAQGBAQgAAdwBAwABgQEB2wEQAAHdAQEcCAAB3AEDAAGIAQHbARAAAd0BARwIAAHcAQMAARwB2wEQAAHdAQEcCAAB3AEVAAHdAQGIAQgAAdwBAwABiAERAAHdAQGIAQgAAdwBAwABiAEOAAGBAQIAAd0BAYgBCAAB3AEDAAGBAQ4AASMBgQEBAAHdAQGBAQgAAdwBAwABgQEPAAEjAYEBAd0BAYEBCAAB3AEDAAGBARAAASMCgQEIAAHcAQMAAoEBEAABIwGBAQgAAdwBAwABgQEBIxEAASMBgQEEAAKBAQEAAdwBAgABgQEBIxMAASMCgQEBiAEBVAEvARQBVAHcAQKBAQEjFQABIwGIAQUAAd0BAYEBASOfBAAB3AEfAALcAR8AAdwBEAAB3AEOAAHcARAAAdwBDgAB3AEQAALcAQ0AAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEQAB3AEBAAHcAQsAAdwBHwAB3AEfAAHcARkAAoEBBAAB3AEWAAGBAQGIAQFUAc8BARQBVAGIAQGBAR4AAd0BAYEBmwUAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBAYEBHAABgQEBAAIUAVQBiAEBgQEfAAGBAbsHAAKBAR0AAVQCFAFUAoEBHwABgQG7BwACgQEgAAFUj7QBAA==")
          }]),
          ruinStoneMedium2: CD("ruinStoneMedium2", {
            x: 19,
            y: 15,
            z: 19
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }]),
          ruinStoneMedium3: CD("ruinStoneMedium3", {
            x: 16,
            y: 18,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }]),
          ruinStoneMedium4: CD("ruinStoneMedium4", {
            x: 20,
            y: 15,
            z: 23
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }]),
          ruinStoneMedium5: CD("ruinStoneMedium5", {
            x: 16,
            y: 24,
            z: 18
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }]),
          ruinStoneMedium6: CD("ruinStoneMedium6", {
            x: 21,
            y: 15,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }]),
          ruinStoneMedium7: CD("ruinStoneMedium7", {
            x: 16,
            y: 23,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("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")
          }]),
          ruinStoneMedium8: CD("ruinStoneMedium8", {
            x: 14,
            y: 18,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB1QgeAAHeAQHWCBwAAbMHAQAB3gEdAAGzBwEAAd4BHQABHQEAAhwcAAEdAQACHBwAAR0BAAKzBxwAAR0BAAIdHAABswcBAAIdHgACHfsEAAcCGAABZAciGQABgQEFIgGBARsAAd0BAhwcAAGzBwEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABswcBAAIdHAABHQEAAh0cAAGzBwEAAh0eAAIdHQAEHBwAAxwdAAIcnAQAAQICAAMCGgABhwEFIgGHARoABSIbAAGzBwEAAhwcAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwBzAEBAAEcugQAAQICAAMCGgAGIhoAAYgBAc4BAyIBBBsAAbMHAcwBAgABlgEbAAEdAdsBHgABHQHbAR4AAR0B2wEeAAGzBwEvArMHHAABHQHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwCAAEcugQAAQIBAAECAQABAhsAAYgBBSIbAAECAyIBBBsAAbMHAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHNoEAAICAQABAgEAAQIaAAYiGgABgQEFIhwAAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAEdAd0BArMHHAABHQHdAQKzBxwAAR0B3QECswccAAGzBwHdAQIdHAABHQHdAQIdHAABswcB3QECHR4AAh0dAAQcHgACHL0EAAICGgABZAGBAQUiAYcBGgABBAEiAQQBIgEEGwAB3AEfAAHcAR8AAbMHHwABswcfAAEdAQACHBwAAR0BAAIcHAABHQEAArMHHAABHQEAAh0cAAGzBwEAAh0eAAId/QQABQIZAAciGQABgQEBIgIEASIBBAGIARoAAdwBAQAB0QwBAAGWARsAAdwBHwAB3AEfAAGzBx8AAbMHAQACHBwAAbMHAQACHBwAAbMHAQACswccAAGzBwEAAh0cAAGzBwEAAh0eAAId+wQAAgIBAAMCGgABiAEFIgGIARoAASIBBAMiHAABlgGgBwACAhwAASIBgQEBIgGBAQEiGwABiAEBAAGBAQEAAYEBuZcBAA==")
          }]),
          ruinStoneMedium9: CD("ruinStoneMedium9", {
            x: 14,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGBAQUAAYgBHwABgQHcBgABAgIAAQIZAAGzBwETARkDEwGBARkAAYEBAgAB0QwCAAGIARkAAeIHBQABgQEfAAGBAfoGAAICAQACAgEAAgIBAAICFAABgQEBGQQTAQACgQEDHAGBARMAARwGAAOBARYAAYEBBgABiAGZBwABzQEKAAECFAABgQECAAETARkGAAGzBxQAAYEBHwABiAEfAAGIAR8AAYEBHwABgQHABgADAh0AAbMHAYEBARMHAAGBARUAAYEBARwIAAEcFQABHAGHAR4AAoEBHgABiAEBgQEfAAGBAcAGAAECBQABAgEAAQIXAAGHAQUAARMBGQGzBxYAAWQBgQEHAAGHARYAAZYBARwfAAGBAf8GAAMCAwADAhcAAYEBARkBEwEAAxMBGQGzBxcAAR0HAAGIARcAAYEBnwcABAICAAMCFwABswcFEwEZARMBswcXAAEdBAAB0QwCAAEcHwABgQGaBwAFAhgAAYcBAgAFEwGHAR4AAaAIARwfAAGBAR8AAYgB9wYAAQICAAICAgACAhcAAYcBAgACEwEZAhMBswccAAGkAQEAAc4BAYEBHwABgQEfAAGBAfcGAAQCAQACAgEAAQIXAAGzBwGHAQOzBwEdAbMHAh0ZAAGBAQMdAocBAR0ZAAGBAQGIAQGBAQLiBwEdARwbAAGBAQGIAQOBAR0AAoEBAYgB+wYAAmQfAAGWAbaXAQA=")
          }]),
          ruinStoneSmall1: CD("ruinStoneSmall1", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHRDAMAAYgBFgABZAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQYAAWQBhwEXAAGBAQcAAYcBtwYAAbMHAR0F6AcBHAGzBxUAAmRIAAFkHwABZBcAAYEBBgABZAGHAR8AAWS4BgACHQPoBwEdAbMHmQEAAYcBBQABgQEBZB4AAWS5BgABAgGzBwEAAR0BHAEdGgABiAECAAHPAQIAAYgBGQABgQEFAAGIARkAAYEBBQABiAEZAAGGAQUAAYYBGQAChwEDAAKBARkAAYcBBQABgQG7BgABswcBAgEdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGHAQGBAdmuAQA=")
          }]),
          ruinStoneSmall2: CD("ruinStoneSmall2", {
            x: 11,
            y: 8,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8BAgIBswcZAAGzBwMdAbMHAYgBAmQZAAGzBwEcAiIBiAEdAAEingcAArMHAQACAhkAAbMHAYgBAdEMAgABHQGIAQFkGAABswcBiAEDAAGzBwGBAQFkGQABgQEDAAEiAYcBGgABhgEEAAGHARoAAYcB3wYAArMHAgABswcBAhgAAWQBswcBzQEEAAEiAmQXAAEcBQABswe5BwABAgIAAbMHGgACZAEdBQABswcYAAFkAbMHBQABHBkAASKfBwABswcBAh4AAWQCswceAAGzBwEcurcBAA==")
          }]),
          ruinStoneSmall3: CD("ruinStoneSmall3", {
            x: 12,
            y: 9,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcAAWQCswcEAAGHAQGzBxcAAWQBIgGzBwUAAbMHGQABIgUAASKYBwABAgHNAQGzBwEdAgABswcXAAJkAYEBARwFAAGzBxgAAYEBBgABIhgAAYgBBgABIhgAAYYBBgABIhgAAocBHwABhwHABgABswcCAAGzBwEdAQIXAAFkAbMHAdEMBQACHRcAASIHAAEiFwABIgcAASKZBwACAgIAAbMHAQIYAAFkArMHARwDAAEcAbMHGAABHAEiBQABswcfAAEimAcAAwIDAAGzBwECGAAChwEBgQEEAAGHARkAAocBBAABiAEfAAGBAR8AAYYB/wYAAS4eAAGIAQGHAV8AAYcB9K4BAA==")
          }]),
          ruinStoneSmall4: CD("ruinStoneSmall4", {
            x: 9,
            y: 10,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMHAWQdAAHOAQEiHwABIpwHAAEuAQACAhwAAbMHAh0BHBwAARwBAAGzBx8AASKbzwEA")
          }]),
          ruinStoneSmall5: CD("ruinStoneSmall5", {
            x: 13,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMCAQAEAhUAAbMHAhUDDwMVAQ8BswcUAAHdAQEdAwABDwMAAc0BAQABHRQAAd0BAYEBBAABFQQAAR0UAAHdAQGBAQUAARUDAAGIARQAAd0BAYgBBgABDwIAAYEBHQACDwGIAR8AAYEBlQYAAQIBAAQCAQACAgEAAQIUAAFkARwCFQMPAhUBDwEVARwVAAGBAQMAARUFAAGBARUAAeIHBAABDwQAAeIHFQABiAEFAAEPAwABiAEcAAEPAgABgQEcAAG9BwEVAQ8BgQEfAAGBAR8AAYEB9QUAAgIBAAICAwABAhcAAR0BDwEVBA8CFQEPAR0VAAEdCQABHRUAAeIHCQAB4gcVAAGBAQkAAR0fAAGBARsABBUBgQEfAAGIAZUGAAcCAQABAhcAAbMHAw8BFQHMAQEPARUBDwEVAbMHFQABgQEBpAEBAAHeAQEAAQkEAAEdFQAB4gcCAAHeAQEAAQkEAAHiBxUAAYEBAgAB3gEBAAEJBAABgQEYAAHeAQEAAQkEAAGBARgAAd4BAQ8CFQEPARUBDwGIAR8AAYEBHwABgQH2BQACAgEAAwIBAAECAQABAhUAAbMHAQ8BFQMPARUBAAEVAQ8BswcVAAEdAQAB3QECAAGgCAQAAYEBFQABgQEBAAHdAQIAAaAIBAABgQEVAAGBAQEAAd0BBwABiAEXAAHdAQcAAYgBFwAB3QEBDwEVBA8BAAGBARkAAdEMAQABzwEDAAGBAZUGAAMCAgAFAhYAAbMHAQ8DFQEPBBUBHBUAAYEBBAABoAgEAAGzBxUAAYEBCQABHRcAAd0BBwABiAEXAAHdAQcAAYEBFwAB3QEBDwIVAg8CAAGIAR8AAYEBHwABgQH1BQABAgIABAICAAECFgABiAEDFQIPARUBAAEVAQ8BHRUAAR0JAAGIARUAAR0JAAGzBx8AAR0YAAHcAQYAAYEBGAAB3AEGAAGIAR8AAYgBlgYAAwIBAAECAwACAhYAAw8BAAEJAwABFQGzBxoAAQkEAAGzBxoAAQkEAAEdHwABHR8AAYEBHwABgQEfAAGBAR8AAYEB9gUAAQIfAAEVBwABFQGzBx8AAR0fAAGIAR8AAYEBHwABgQEfAAGBAb8GAAECHwABgQEfAAGIAR8AAYEBnwcAAQIfAAEdHwABgQG0nwEA")
          }]),
          ruinStoneSmall6: CD("ruinStoneSmall6", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, sD.d)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEBHwABgQEcAAEYAhIBgQEeAAHOAQGHAbcGAAICAgABAgEAAQIBAAICFgABswcBhwECAAEaAxQBGgEdFwABhwEB2wEEAAGgCAEAAYcBFwABgQEB2wEGAAGIAR0AAb0HAQABgQEXAAGBAQIAARIBGAESARgBEgGHAdcGAAECAgADAgEAAgIWAAGzBwGIAQEAARoDFAHOAQEUAbMHHAAB2QEBCwHPAQGIARwAAdkBAQsBAAGGARcAAYEBBQABCwEAAYEBFwABiAECAAISAd4EAhIBhwEfAAGHAbYGAAoCFgABswcBhwEDFAEaAxQBswcBZBYAAYcBBQABoAgBAAGBARcAAYcBBwABgQEXAAGBAQcAAYEBFwABgQECAAEYAxIBGAGHAdgGAAcCGQABhwEBGgIUARoBFAGBAR8AAYEBHwABgQEfAAGBARkAAYcBAQABGAESAhgBgQEZAAGHAQIAAdEMAgABgQG6BgACAgEAAQIbAAGHAQGzBwEaARQBGgKzBx4AAYEBAYgBHgABgQEBhgEeAAKBARoAAYcBAhIBGAGBAQGIARoAAYcBAwABgQG9BgACAhwAAWQBswcBhwEBswcBAAFkHQABgQEeAAHiBwGIAR0AAYEBAeIHAYEBHQABgQEBiAEBgQH+BgAC3AEeAALcAR0AA9wBHQAD3AEdAAPcAdmuAQA=")
          }])
        };
        var jD = aD(4707);

        function VD(DD, ED, aD) {
          const cD = new nD.d;
          for (const kD of aD) {
            const DD = cD.get(kD.chunkX, kD.chunkY, kD.chunkZ);
            if (!(0, mD.L)(DD)) throw new Error(`Duplicate chunk at ${kD.chunkX}, ${kD.chunkY}, ${kD.chunkZ}`);
            cD.set(kD.chunkX, kD.chunkY, kD.chunkZ, kD.rle)
          }
          return new vD.c(DD, {
            x: 0,
            y: 0,
            z: 0
          }, ED, cD)
        }
        const eD = {
            dungeonDraugrLarge1: VD("dungeonDraugrLarge1", {
              x: 21,
              y: 14,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, sD.d)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, sD.d)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABhwaAAgcGAAIHBgABBwCHQIcGAADfwIAAx0YAAN/AQAEHRgAA38CwgIDHRgAA38FHRkAARwBHx0ABB0cAAHCAgMdHgACHR8AAR0fAAEd3AQABhwaAAgcGAAIHBgACBwYAAJ/AR8DfwEfAR0YAAJ/AYEBA38BgQEBHRgAAn8BgQEDfwGBAQEdGAACfwEfA38BHwEdGAAHHxkAAn8BHwEdHAACfwGBAQEdHAACfwGBAQEdHAABfwG9BwEfAR0cAAMfAR3cBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/GQAHfwEdGAAHfwEdGAACfwEfAxwBHxkAA38BHRwAA38BHRwAAn8BvQcBHRwAAX8CvQcBHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/GQAHfxkAB38BHRgAAX8BvRMFfwEdGAABfwHJEwEfAQACHAEfAR0YAAN/AR0cAAN/AR0cAAN/AR0cAAJ/Ab0HAR0cAAIcAR8BHdwEAAccGQAIHBgACBwYAAccAR0YAAd/GQAHfwEdGAAHfwHCAhgAB38BHRgAAn8BHAMAAR8BHRgAA38dAAN/AR0cAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAHHAEdGAAHfwEdGAAHfwHCAhgAB38BwgIYAAd/GQACfwEcAwABHwEdGAADfx0AA38dAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAIHBgABn8BzgEBHRgAB38BwgIYAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfx0AA38BHRwAA38BHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfwEdHAADfwEdHAADfwEdHgABHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/AR0YAAd/GQACfwEfAQACHAEfGQADfwEdHAADfwEdHAADfwEdHAADfx8AAR/dBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/AR0YAAd/AR0YAAF/Ab0TBX8BwgIYAAF/AckTAR8DHAEfGQADfwHCAhwAA38BHRwAA38dAAN/HwABH90EAAccGQAIHBgACBwYAAgcGAAHfxkAB38ZAAd/AR0YAAd/AcICGAACfwEfAxwBHxkAA38BwgIcAAN/AcICHAADfx0AA38eAAEcAR/dBAAGHBoACBwYAAgcGAAIHBgAAn8BHwN/AR8ZAAJ/AYEBA38BgQEZAAJ/AYEBA38BgQEBHRgAAn8BHwN/AR8BHRgABx8ZAAJ/AR8BHRwAAn8BgQEBHRwAAn8BgQEBHRwAAn8BHx0AAx/dBAAGHBoACBwYAAgcGAAIHBgAA38BAALCAgEdGQADfwEAAR0BwgICHRgAA38FHRgAA38CHRwAARwBHz0AAR0CAAEdHAAEHRwAAR0BwgICHRwABB3cBAAGHBoABxwZAAgcGAAIHBgAA38dAAN/AR0cAAN/AR0cAAN/AR0cAAIcAR/9BQAFHBsABxwZAAgcGAAIHBgAA38BHRwAA38BHRwAA38BwgIcAAN/AcICHAACHAEf/QUAAhweAAYcGgAIHBgACBwYAAJ/AR8BHRwAAn8BgQEBHRwAAX8BvQcBgQEBHRwAAr0HAR8BHRwAAx+dBgAEHBwABxwZAAEcAx0EHBgAAsICAh0cAAEdAcICAh0cAAEdAgABHbxeAA==")
            }]),
            dungeonDraugrMedium1: VD("dungeonDraugrMedium1", {
              x: 27,
              y: 14,
              z: 27
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, sD.d)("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")
            }]),
            dungeonDraugrSmall1: VD("dungeonDraugrSmall1", {
              x: 11,
              y: 7,
              z: 11
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, sD.d)("AgAGHBoAAsICBgABHRYAAh0CwgICAAIdAQABHRUABR0BAAMdFwADHQMAAh0BwgIBHRYAAR0FAAEdAsICAR0dAAMdtwYACRwXAAEfB38BHwEdFQABHQGBAQd/AYEBAR0VAAEdAYEBB38BgQEBHRUAAR0BgQEHfwGBAQEdFQABHQGBAQd/AYEBFgABHQUfAhwCHwEdtgYACRwBHRYACX8BHRUAAR0JfwEdFQABHQG9Bwh/AcICFQABHQG9Bwh/AR0VAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYAChwBHRYACX8BHRUAAcICCX8BHRUAAcICCX8BwgIVAAEdAb0HCH8BwgIVAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYABBwDHwMcAR0WAAl/AR0WAAl/FgABwgIJfxYAAR0JfwHCAhYACX8BHRYAAR8BHAYAAR8BHbUGAAQcAx8EHBYABH8B0QwEfxcACX8XAAl/FwAJfxcACX8XAAEfBwABHLYGAAQcAx8EHBUAAR0JfwEdFQABHQl/AR0WAAl/FwAJfxcACX8XAAEfBgACHLYGAAEdCRwBHRUAAR0BzAEIfwHCAhUAAR0JfwEdFQABHQl/FwAJfwEdFgAJfwEdFgABHAQAAxwBHwEdtgYACRwBHRUAAcICCX8BwgIVAAEdCX8WAAEdCX8XAAh/Ab0HAR0WAAl/AR0WAAEfAwAEHAEfAR22BgAJHBYAAR0BHwd/AR8WAAEdAYEBB38BgQEXAAGBAQd/AYEBFwABgQEHfwGBARYAAR0BgQEHfwGBAQEdFQABHQYfARwCHwEdtwYAAx0DHBgABR0FAAEdFQADHQLCAgIAAh0ZAALCAgIABB0cAAIdAcICAR0WAAEdBQABHQLCAhcAAh0FAAMdtq4BAA==")
            }]),
            dungeonMagmaLarge1: VD("dungeonMagmaLarge1", {
              x: 40,
              y: 23,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, sD.d)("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AdMLAtcDAdMLBdcDAhwFABl/BAAdfwMAHX8CAB9/AQAffwIAHn8CAB5/AgAefwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwYAGn8KABR/xQIAChwG1wMDHATXAwYcAQAJHAHXAwEAAdEDBtMLA9cDBNMLAdcDAQAC1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHAbXAwPTCwLXAwHTCwjXAwIcAwAJfwHRDA5/AdEMAn8EABx/BAAcfwQAHn8CAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BgAafwoAB38FAAh/xQIADBwC1wMPHAEAChwB1wMCAAHXAwLTCwzXAw0cAdcDEtMLAdcDCxwB1wMT0wsB1wMLHAHXAxTTCwHXAwscFNcDAhwDABt/BAAcfwQAHH8EAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BQAbfwYAGn8KAAV/CQAGf8UCAB0cAQALHAbXAwUcBdcDDxwB1wMG0wsF1wMF0wsB1wMNHALXAwfTCwPXAwfTCwHXAwwcAdcDEtMLAdcDDRwS1wMDHAMAGn8GABp/BgAafwUAHn8CAB5/AwAdfwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwQAHH8FABt/BgALfwMADH8LAAN/CwAFf8UCAB0cAQANHALXAxwcAtcDAtMLAtcDBRwF1wMQHAHXAwTTCwLXAwMcAtcDA9MLAtcDDhwC1wME0wsG1wME0wsC1wMQHATXAwYcBNcDBRwEAA9/BAAEfwkAEH8CAAV/CAAZfwcAHX8DAB1/AwAdfwMAHX8EABx/BAAcfwQAHH8EABx/BAAcfwUADn8CAAt/BQANfwQACn8GAAp/CAAIfxoAA3/GAgAdHAEALRwC1wMdHATXAwccA9cDEhwF1wMFHATXAyUcBQANfxIADn8SAA9/EQAcfwQAHH8EABx/BAAcfwQAHH8EAA9/AgALfwQAD38DAAp/BQANfwQACn8FAA1/BAAKfwUADH8GAAl/BQAMfwYACX8HAAl/CQAHf+ACAA==")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, sD.d)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, sD.d)("AwAdHAEAnwEcBQAJfwQABBwPAA1/BBwPAA1/BBwPAA1/BBwKfwQAD38DHAp/BAAPfwMcCn8EAA9/AhwBAAp/BQANfwQACn8FAA1/BAAKfwUADX8EAAp/BQANfwQACn8GAAt/BgAJfwYAC38GAAl/BgAKfwcACX8JAAZ/CgAHf+QCABwcAQCfARwGAAF/Ac8BBX8FAAQcDwANfwQcDwANfwQcDwANfwQcCn8FAA1/BBwKfwUADX8EHAp/BQANfwEAAhwBAAp/BQANfwQACn8FAA1/BAAKfwYADH8EAAp/BgALfwUACn8GAAt/BgAJfwcACn8GAAl/CAAIfwcACX8LAAN/DAAEf+YCABwcAgCeARwIAAN/BwAEHBEAC38EHBAADH8EHBAADH8EHAp/BgAMfwQcCn8GAAx/AxwLfwYADH8BAAIcC38HAAt/AwALfwcAC38EAAp/BwALfwQACn8IAAl/BQAKfwgACX8FAAp/CQAHfwcACX8KAAZ/CAAIf4UDABscAgAeHAEAfxwSAAQcEwAHfwIABBwTAAl/BBwSAAp/AxwLfwgACn8DHAt/CAALfwIcC38IAAt/AgALfwgAC38CAAt/CQAKfwIAC38JAAl/AwALfwkACX8DAAt/CgAHfwUACn8LAAN/CQAIfxsAA3+KAwAZHAIAHhwCAH4cLAADfxwACX8XABN/DAAUfwwAFH8MABV/CwAVfwwAFH8MABN/DgAHfwIACX8PAAN/BgAHfxsABH/HAwAdHAIAfhwuAAF/HwAFfxoADn8SAA9/EQAPfxEAD38SAA1/EwANfxQAC38XAAJ/AgADf40EABscAgAeHAIAHhwBAD8cTwAEfxwACX8XAAl/FwAIfxkAB38bAAR/kAUAGhwDAB0cAQAfHAEAHxzAxgEA")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, sD.d)("BRwbAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AA38dAAN/HQADfx0AA38dAAN/HQACfx4AAn8eAAJ/ngMABBwcAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/ngMABBwcAAccGQAHHBkACBwYAAgcGAAIHHgAAX8fAAF/HwACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgABfx8AAX+/AwADHB0ABhwaAAccGQAIHBgACBwYAAgceAABfx8AAX8fAAF/HwABfx8AAX8fAAF/HwABf58EAAEcHwAGHBoABxwZAAgcGAAIHBgACBz4BgAFHBsABxwZAAccGQAIHBgACBz4BgACHB4ABBwcAAYcGgAIHBgACByYBwADHB0ABhwaAAYcGgAHHNnGAQA=")
            }])
          },
          bD = {
            treeMapleLarge1: {
              schematic: uD.treeMapleLarge1,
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
              schematic: uD.treeMapleLarge2,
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
              schematic: uD.treeSpectralLarge1,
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
              schematic: uD.treeSpectralLarge2,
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
              schematic: uD.treePineLarge1,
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
              schematic: uD.treePineLarge2,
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
              schematic: uD.treeJungleLarge1,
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
              schematic: uD.treeJungleLarge2,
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
              schematic: uD.treePalmLarge1,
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
              schematic: uD.treePalmLarge2,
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
              schematic: SD.rockSnowLarge1,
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
              schematic: SD.rockSnowLarge2,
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
              schematic: SD.rockSnowLarge3,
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
              schematic: SD.rockJungleLarge1,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 4,
                localZ: 13,
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 16,
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }, {
                localX: 22,
                localY: 4,
                localZ: 9,
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge2: {
              schematic: SD.rockJungleLarge2,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge3: {
              schematic: SD.rockJungleLarge3,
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
              schematic: SD.rockJungleLarge4,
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
              schematic: SD.rockJungleLarge5,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge6: {
              schematic: SD.rockJungleLarge6,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            ruinSnowSmall1: {
              schematic: FD.ruinSnowSmall1,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 6,
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 2,
                localZ: 6,
                mobTypeDistribution: new jD.d([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall2: {
              schematic: FD.ruinSnowSmall2,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 9,
                localZ: 8,
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 2,
                localY: 4,
                localZ: 8,
                mobTypeDistribution: new jD.d([{
                  value: "Frost Golem",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall3: {
              schematic: FD.ruinSnowSmall3,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 10,
                localY: 7,
                localZ: 5,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 2,
                localZ: 5,
                mobTypeDistribution: new jD.d([{
                  value: "Frost Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall4: {
              schematic: FD.ruinSnowSmall4,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new jD.d([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium1: {
              schematic: FD.ruinSnowMedium1,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 4,
                localZ: 21,
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 6,
                localZ: 8,
                mobTypeDistribution: new jD.d([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium2: {
              schematic: FD.ruinSnowMedium2,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 6,
                localZ: 3,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 6,
                localZ: 13,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 15,
                localY: 2,
                localZ: 8,
                mobTypeDistribution: new jD.d([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge1: {
              schematic: FD.ruinSnowLarge1,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 21,
                localY: 20,
                localZ: 27,
                qualityDistribution: new jD.d([{
                  value: mD.d.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 21,
                localY: 20,
                localZ: 14,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge2: {
              schematic: FD.ruinSnowLarge2,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 27,
                localZ: 2,
                qualityDistribution: new jD.d([{
                  value: mD.d.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 16,
                localY: 25,
                localZ: 9,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall1: {
              schematic: FD.ruinStoneSmall1,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 0,
                localZ: 4,
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 6,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall2: {
              schematic: FD.ruinStoneSmall2,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 1,
                localZ: 4,
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 6,
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall3: {
              schematic: FD.ruinStoneSmall3,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 0,
                localZ: 4,
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 1,
                localZ: 4,
                mobTypeDistribution: new jD.d([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall4: {
              schematic: FD.ruinStoneSmall4,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 0,
                localZ: 1,
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 1,
                localY: 2,
                localZ: 2,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall5: {
              schematic: FD.ruinStoneSmall5,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 7,
                localZ: 7,
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 6,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 7,
                localZ: 5,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall6: {
              schematic: FD.ruinStoneSmall6,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 8,
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 7,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium1: {
              schematic: FD.ruinStoneMedium1,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 2,
                localZ: 5,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 9,
                localZ: 13,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium2: {
              schematic: FD.ruinStoneMedium2,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 16,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 0,
                localZ: 9,
                mobTypeDistribution: new jD.d([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 7,
                localZ: 10,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium3: {
              schematic: FD.ruinStoneMedium3,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 5,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 6,
                localZ: 25,
                mobTypeDistribution: new jD.d([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium4: {
              schematic: FD.ruinStoneMedium4,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }])
              }, {
                localX: 3,
                localY: 1,
                localZ: 10,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 6,
                localZ: 19,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium5: {
              schematic: FD.ruinStoneMedium5,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 4,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium6: {
              schematic: FD.ruinStoneMedium6,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 3,
                localZ: 20,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 12,
                qualityDistribution: new jD.d([{
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 9,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 16,
                mobTypeDistribution: new jD.d([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium7: {
              schematic: FD.ruinStoneMedium7,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 18,
                localZ: 9,
                qualityDistribution: new jD.d([{
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 5,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium8: {
              schematic: FD.ruinStoneMedium8,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 6,
                localY: 14,
                localZ: 4,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 2,
                localZ: 2,
                qualityDistribution: new jD.d([{
                  value: mD.d.RARE,
                  weight: 1
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new jD.d([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium9: {
              schematic: FD.ruinStoneMedium9,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 2,
                localZ: 11,
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 1,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 2,
                localZ: 3,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 2,
                localZ: 9,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium10: {
              schematic: FD.ruinStoneMedium10,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 11,
                localZ: 13,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 23,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 19,
                localZ: 23,
                qualityDistribution: new jD.d([{
                  value: mD.d.RARE,
                  weight: 1
                }, {
                  value: mD.d.EPIC,
                  weight: 2
                }, {
                  value: mD.d.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 15,
                localZ: 23,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 20,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 3,
                localZ: 2,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium11: {
              schematic: FD.ruinStoneMedium11,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 11,
                localZ: 14,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 14,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 16,
                localZ: 15,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 1,
                localZ: 14,
                mobTypeDistribution: new jD.d([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge1: {
              schematic: FD.ruinStoneLarge1,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 13,
                localZ: 11,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 22,
                localZ: 19,
                qualityDistribution: new jD.d([{
                  value: mD.d.RARE,
                  weight: 1
                }, {
                  value: mD.d.EPIC,
                  weight: 2
                }, {
                  value: mD.d.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 18,
                qualityDistribution: new jD.d([{
                  value: mD.d.RARE,
                  weight: 1
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 22,
                localZ: 17,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 14,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 16,
                localZ: 14,
                mobTypeDistribution: new jD.d([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge2: {
              schematic: FD.ruinStoneLarge2,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 13,
                localZ: 21,
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 22,
                localZ: 22,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 23,
                localZ: 30,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 20,
                qualityDistribution: new jD.d([{
                  value: mD.d.EPIC,
                  weight: 1
                }, {
                  value: mD.d.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 11,
                localZ: 26,
                qualityDistribution: new jD.d([{
                  value: mD.d.RARE,
                  weight: 1
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 25,
                localZ: 26,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 16,
                localZ: 24,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 2,
                localZ: 26,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 7,
                localZ: 8,
                mobTypeDistribution: new jD.d([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge3: {
              schematic: FD.ruinStoneLarge3,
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
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 24,
                localZ: 31,
                qualityDistribution: new jD.d([{
                  value: mD.d.EPIC,
                  weight: 1
                }, {
                  value: mD.d.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 13,
                localZ: 5,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 15,
                localZ: 20,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 1,
                localZ: 22,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 32,
                localY: 2,
                localZ: 23,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 17,
                localY: 2,
                localZ: 13,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 30,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 15,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 25,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 24,
                localZ: 31,
                mobTypeDistribution: new jD.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrSmall1: {
              schematic: eD.dungeonDraugrSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                VE: -15,
                jE: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 1,
                localZ: 1,
                qualityDistribution: new jD.d([{
                  value: mD.d.COMMON,
                  weight: 1
                }, {
                  value: mD.d.UNCOMMON,
                  weight: 2
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new jD.d([{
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
              schematic: eD.dungeonDraugrMedium1,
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
                VE: -40,
                jE: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 1,
                localZ: 8,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 1,
                localZ: 18,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 13,
                localY: 1,
                localZ: 13,
                mobTypeDistribution: new jD.d([{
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
              schematic: eD.dungeonDraugrLarge1,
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
                VE: -60,
                jE: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 4,
                localZ: 30,
                qualityDistribution: new jD.d([{
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }, {
                  value: mD.d.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 1,
                qualityDistribution: new jD.d([{
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }, {
                  value: mD.d.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 4,
                localZ: 9,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 38,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 2
                }, {
                  value: mD.d.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 10,
                localY: 4,
                localZ: 9,
                mobTypeDistribution: new jD.d([{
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
                mobTypeDistribution: new jD.d([{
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
              schematic: eD.dungeonMagmaLarge1,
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
                VE: -70,
                jE: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 6,
                localZ: 32,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }, {
                localX: 33,
                localY: 6,
                localZ: 7,
                qualityDistribution: new jD.d([{
                  value: mD.d.UNCOMMON,
                  weight: 1
                }, {
                  value: mD.d.RARE,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 6,
                localZ: 20,
                qualityDistribution: new jD.d([{
                  value: mD.d.EPIC,
                  weight: 2
                }, {
                  value: mD.d.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 6,
                localZ: 18,
                qualityDistribution: new jD.d([{
                  value: mD.d.EPIC,
                  weight: 2
                }, {
                  value: mD.d.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 12,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new jD.d([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new jD.d([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new jD.d([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new jD.d([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }]
            }
          },
          WD = [{
            yE: "ruinStoneSmall1",
            frequency: .15
          }, {
            yE: "ruinStoneSmall2",
            frequency: .15
          }, {
            yE: "ruinStoneSmall3",
            frequency: .15
          }, {
            yE: "ruinStoneSmall4",
            frequency: .15
          }, {
            yE: "ruinStoneMedium1",
            frequency: .15
          }, {
            yE: "ruinStoneSmall5",
            frequency: .15
          }, {
            yE: "ruinStoneSmall6",
            frequency: .15
          }, {
            yE: "ruinStoneMedium2",
            frequency: .15
          }, {
            yE: "ruinStoneMedium3",
            frequency: .15
          }, {
            yE: "ruinStoneMedium4",
            frequency: .15
          }, {
            yE: "ruinStoneMedium5",
            frequency: .15
          }, {
            yE: "ruinStoneMedium6",
            frequency: .15
          }, {
            yE: "ruinStoneMedium7",
            frequency: .15
          }, {
            yE: "ruinStoneMedium8",
            frequency: .15
          }, {
            yE: "ruinStoneMedium9",
            frequency: .15
          }, {
            yE: "ruinStoneMedium10",
            frequency: .15
          }, {
            yE: "ruinStoneMedium11",
            frequency: .15
          }, {
            yE: "ruinStoneLarge1",
            frequency: .15
          }, {
            yE: "ruinStoneLarge2",
            frequency: .15
          }, {
            yE: "ruinStoneLarge3",
            frequency: .15
          }],
          wD = [{
            yE: "treeMapleLarge1",
            frequency: 1
          }, {
            yE: "treeMapleLarge2",
            frequency: 1.5
          }],
          MD = {
            ruins: [{
              yE: "ruinStoneSmall1",
              frequency: .3
            }, {
              yE: "ruinStoneSmall2",
              frequency: .3
            }, {
              yE: "ruinStoneSmall3",
              frequency: .3
            }, {
              yE: "ruinStoneSmall4",
              frequency: .3
            }, {
              yE: "ruinStoneMedium1",
              frequency: .3
            }, {
              yE: "ruinStoneSmall5",
              frequency: .3
            }, {
              yE: "ruinStoneSmall6",
              frequency: .3
            }, {
              yE: "ruinStoneMedium2",
              frequency: .3
            }, {
              yE: "ruinStoneMedium3",
              frequency: .3
            }, {
              yE: "ruinStoneMedium4",
              frequency: .3
            }, {
              yE: "ruinStoneMedium5",
              frequency: .3
            }, {
              yE: "ruinStoneMedium6",
              frequency: .3
            }, {
              yE: "ruinStoneMedium7",
              frequency: .3
            }, {
              yE: "ruinStoneMedium8",
              frequency: .3
            }, {
              yE: "ruinStoneMedium9",
              frequency: .3
            }, {
              yE: "ruinStoneMedium10",
              frequency: .3
            }, {
              yE: "ruinStoneMedium11",
              frequency: .3
            }, {
              yE: "ruinStoneLarge1",
              frequency: .3
            }, {
              yE: "ruinStoneLarge2",
              frequency: .3
            }, {
              yE: "ruinStoneLarge3",
              frequency: .3
            }],
            trees: [{
              yE: "treeMapleLarge1",
              frequency: 2
            }, {
              yE: "treeMapleLarge2",
              frequency: 3
            }]
          },
          AD = {
            ruins: MD.ruins,
            trees: [{
              yE: "treePineLarge1",
              frequency: 5
            }, {
              yE: "treePineLarge2",
              frequency: 5
            }]
          },
          PD = [{
            yE: "dungeonDraugrSmall1",
            frequency: 45
          }, {
            yE: "dungeonDraugrMedium1",
            frequency: 10
          }, {
            yE: "dungeonDraugrLarge1",
            frequency: 10
          }, {
            yE: "dungeonMagmaLarge1",
            frequency: 25
          }],
          ND = WD.map((DD => {
            let {
              yE: ED
            } = DD;
            return ED
          }));

        function GD(DD) {
          for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
          return tD(DD, aD.flat().map((DD => {
            let {
              yE: ED,
              frequency: aD
            } = DD;
            return {
              prefab: ED,
              frequency: aD
            }
          })))
        }

        function tD(DD, ED) {
          let aD = 0;
          for (const cD of ED) aD += cD.frequency;
          if (aD > 100) throw new Error(`Total frequency of prefabs exceeds 100: ${aD}`);
          return {
            density: DD,
            frequencyParams: {
              noPrefabFrequency: 100 - aD,
              prefabFrequencies: ED
            }
          }
        }
        class KD {
          constructor(DD, ED, aD, cD, mD) {
            let {
              oreGenerator: kD
            } = mD, vD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
            this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.Sy = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightmapSimplex = void 0, this.worldGenerator = void 0, this.oreGenerator = void 0, this.floraGenerator = void 0, this.maxCactusHeight = 4, this.grassChance = .0225, this.tallGrassChance = .0025, this.cornChance = 0, this.spectralGrassChance = 0, this.pineGrassChance = 0, this.pineFernChance = 0, this.jungleTallGrassChance = 0, this.catnipChance = 0, this.autumnFernChance = 0, this.maxFloraHeight = this.maxCactusHeight, this.flowerPatchDistApart = 35, this.defaultFlowerInsidePatchSpawnChance = .5, this.defaultFlowerPatchRadius = 3, this.poppyChance = 100, this.daisyChance = 100, this.pinkTulipChance = 100, this.cactusChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.bluebellChance = 0, this.alliumChance = 0, this.fallenMapleLeavesChance = 0, this.fallenCherryLeavesChance = 0, this.melonChance = 0, this.watermelonChance = 0, this.pumpkinChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cottonChance = 0, this.chiliPepperChance = 0, this.lavaChiliPepperChance = 0, this.shadowRoseChance = 0, this.fallenPineConeChance = 0, this.mapleTreeChance = 1, this.pineTreeChance = 0, this.plumTreeChance = 0, this.cedarTreeChance = 0, this.aspenTreeChance = 0, this.jungleTreeChance = 0, this.palmTreeChance = 0, this.autumnMapleTreeChance = 0, this.pearTreeChance = 0, this.cherryTreeChance = 0, this.spectralTreeChance = 0, this.mangoTreeChance = 0, this.autumnAspenTreeChance = 0, this.deadTreeChance = 0, this.fallenLogChance = 0, this.waterKept = 1, this.strataDepth = 0, this.maxSurfacePrefabRelief = null, this.key = "base", this.seed = void 0, this.tags = [], this.totalTreeChance = void 0, this.treeChances = void 0, this.prefabDataPerType = void 0, this.Sy = DD, this.blockMetadata = ED, this.seed = cD, this.topsoilBlockType = ED["Grass Block"].id, this.lowsoilBlockType = ED.Dirt.id, this.topwaterBlockType = ED.Water.id, this.worldGenerator = aD, this.oreGenerator = kD;
            const nD = Math.ceil(aD.prefabSize / 2),
              sD = {
                [TD.j.SURFACE]: vD,
                [TD.j.UNDERGROUND]: GD(TD.i.MEDIUM, PD)
              };
            this.prefabDataPerType = Object.fromEntries(Object.values(TD.j).filter((DD => Number.isInteger(DD))).map((DD => Number(DD))).map((DD => {
              const ED = sD[DD];
              if (!ED || 0 === ED.frequencyParams.prefabFrequencies.length) return [DD, null];
              const {
                density: cD,
                frequencyParams: mD
              } = ED;
              return [DD, {
                density: cD,
                distribution: new jD.d([...mD.noPrefabFrequency > 0 ? [{
                  weight: mD.noPrefabFrequency,
                  value: null
                }] : [], ...mD.prefabFrequencies.map((DD => {
                  let {
                    prefab: ED,
                    frequency: cD
                  } = DD;
                  const mD = "string" === typeof ED ? {
                      ...bD[ED],
                      name: ED
                    } : ED,
                    kD = mD.name;
                  if ("string" !== typeof ED && Object.hasOwn(bD, kD)) throw new Error(`Prefab definition "${kD}" has a built-in prefab's name`);
                  const TD = Math.floor(Math.sqrt(mD.clearingRadiusSquared));
                  if (TD > nD) throw new Error(`Prefab ${kD} has clearing radius ${TD} which is greater than the world generator's prefab radius ${nD}`);
                  if (mD.groundingRadius > aD.maxPrefabGroundingRadius) throw new Error(`Prefab ${kD} has grounding radius ${mD.groundingRadius} which is greater than the world generator's max prefab grounding radius of ${aD.maxPrefabGroundingRadius}`);
                  if ("centre" !== mD.groundingPoints && 0 === mD.groundingPoints.length) throw new Error(`Prefab ${kD} has no grounding points`);
                  const vD = mD.schematic.dimensions;
                  if (vD.x > aD.prefabSize || vD.y > aD.prefabSize || vD.z > aD.prefabSize) throw new Error(`Prefab ${kD} has dimensions ${JSON.stringify(vD)} which are too large for the world generator's prefab size of ${aD.prefabSize}`);
                  return {
                    weight: cD,
                    value: {
                      ...mD,
                      dimensionX: vD.x,
                      dimensionY: vD.y,
                      dimensionZ: vD.z
                    }
                  }
                }))])
              }]
            })))
          }
          init() {
            this.floraGenerator = new kD.b(this.blockMetadata, this.Sy, `${this.seed}flora`, this.grassChance, this.tallGrassChance, this.cornChance, this.spectralGrassChance, this.pineGrassChance, this.pineFernChance, this.jungleTallGrassChance, this.catnipChance, this.autumnFernChance, {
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
              treeType: mD.r.Maple,
              chance: this.mapleTreeChance
            }, {
              treeType: mD.r.Pine,
              chance: this.pineTreeChance
            }, {
              treeType: mD.r.Plum,
              chance: this.plumTreeChance
            }, {
              treeType: mD.r.Cedar,
              chance: this.cedarTreeChance
            }, {
              treeType: mD.r.Aspen,
              chance: this.aspenTreeChance
            }, {
              treeType: mD.r.Jungle,
              chance: this.jungleTreeChance
            }, {
              treeType: mD.r.Palm,
              chance: this.palmTreeChance
            }, {
              treeType: mD.r.AutumnMaple,
              chance: this.autumnMapleTreeChance
            }, {
              treeType: mD.r.Pear,
              chance: this.pearTreeChance
            }, {
              treeType: mD.r.Cherry,
              chance: this.cherryTreeChance
            }, {
              treeType: mD.r.Spectral,
              chance: this.spectralTreeChance
            }, {
              treeType: mD.r.Mango,
              chance: this.mangoTreeChance
            }, {
              treeType: mD.r.AutumnAspen,
              chance: this.autumnAspenTreeChance
            }, {
              treeType: mD.r.Dead,
              chance: this.deadTreeChance
            }, {
              treeType: mD.r.FallenLog,
              chance: this.fallenLogChance
            }], this.totalTreeChance = 0;
            for (const {
                chance: DD
              }
              of this.treeChances) this.totalTreeChance += DD
          }
          xzId(DD, ED) {
            return `${DD}|${ED}`
          }
          getHeightmapVal(DD, ED) {
            return this.offsettedHeight + this._heightmapSimplex.getOctaves(DD, ED)
          }
          carveGround(DD, ED, aD) {
            return null
          }
          getTopsoilBlock(DD, ED, aD) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(DD, ED, aD, cD) {
            return this.lowsoilBlockType
          }
          getStrataBlock(DD, ED, aD, cD) {
            return 0
          }
          wastelandTables() {
            return null
          }
          getDryBedBlock(DD, ED, aD) {
            return this.getTopsoilBlock(DD, ED, aD)
          }
          getTotalTreeChance() {
            return this.totalTreeChance
          }
          hasPrefabs(DD, ED) {
            const aD = this.prefabDataPerType[DD];
            return null !== aD && aD.density === ED
          }
          canPlaceSurfacePrefab(DD, ED) {
            return !0
          }
          allowsPrefab(DD, ED, aD, cD, mD) {
            return !0
          }
          getRandomPrefab(DD, ED, aD) {
            const cD = this.prefabDataPerType[ED];
            return null === cD || cD.density !== aD ? null : cD.distribution.sample(DD)
          }
        }
        class HD extends KD {
          constructor(DD, ED, aD, mD, kD) {
            super(DD, ED, aD, `${mD}Desert`, kD, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.treeMinDist = null, this.topsoilBlockType = ED.Sand.id, this.lowsoilBlockType = ED.Sand.id, this._heightmapSimplex = new cD.g([{
              amplitude: 2,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${mD}DesertBiomeHeightMap`)
          }
        }
        class QD extends HD {
          constructor() {
            super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
          }
        }
        class rD extends HD {
          constructor(DD, ED, aD, kD, vD) {
            super(DD, ED, aD, kD, vD, GD(TD.i.VERY_HIGH, [{
              yE: "treePalmLarge1",
              frequency: 45
            }, {
              yE: "treePalmLarge2",
              frequency: 45
            }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(mD.b.OASIS), this._heightmapSimplex = new cD.g([{
              amplitude: 1,
              frequency: 1 / 90
            }, {
              amplitude: .5,
              frequency: 1 / 35
            }], `${kD}OasisBiomeHeightMap`)
          }
          canPlaceSurfacePrefab(DD, ED) {
            return !(this.worldGenerator.getDistToLakeEdge(DD, ED, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
          }
        }
        class qD extends HD {
          constructor(DD, ED, aD, cD, mD) {
            super(DD, ED, aD, `${cD}RedDesert`, mD), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = ED["Red Sand"].id, this.lowsoilBlockType = ED["Red Sand"].id
          }
        }
        class BD extends KD {
          constructor(DD, ED, aD, kD, vD) {
            super(DD, ED, aD, `${kD}Plains`, vD, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : GD(TD.i.MEDIUM, WD, wD)), this.key = "plains", this.grassChance = .162, this.tallGrassChance = .016, this.flowerPatchDistApart = 20, this.forgetMeNotChance = 100, this.whiteTulipChance = 100, this.orangeTulipChance = 100, this.redTulipChance = 100, this.dandelionChance = 100, this.alliumChance = 100, this.watermelonChance = 20, this.cottonChance = 30, this.tags.push(mD.b.PLAINS), this.topsoilBlockType = ED["Grass Block"].id, this.lowsoilBlockType = ED.Dirt.id, this.treeMinDist = 75, this._heightmapSimplex = new cD.g([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${kD}PlainsBiomeHeightMap`)
          }
        }
        class JD extends BD {
          constructor() {
            super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
          }
        }
        class RD extends BD {
          constructor(DD, ED, aD, cD, mD) {
            super(DD, ED, aD, cD, mD, GD(TD.i.MEDIUM, [{
              yE: "treeMapleLarge1",
              frequency: 6
            }, {
              yE: "treeMapleLarge2",
              frequency: 9
            }])), this.key = "meadowPlains", this.grassChance = .12, this.tallGrassChance = .24, this.cornChance = 25e-5, this.flowerPatchDistApart = 5
          }
        }
        class XD extends BD {
          constructor(DD, ED, aD, cD, mD) {
            super(DD, ED, aD, cD, mD, GD(TD.i.MEDIUM, wD)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 10, this.cottonChance = 0, this.topsoilBlockType = ED.Snow.id, this.topwaterBlockType = ED.Ice.id
          }
        }
        class oD extends KD {
          constructor(DD, ED, aD, mD, kD) {
            super(DD, ED, aD, `${mD}Forest`, kD, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : GD(TD.i.MEDIUM, MD.ruins, MD.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance = 8, this.brownMushroomChance = 8, this.fatRedMushroomChance = 8, this.fatBrownMushroomChance = 8, this.melonChance = 30, this.topsoilBlockType = ED["Grass Block"].id, this.lowsoilBlockType = ED.Dirt.id, this.treeMinDist = 6, this._heightmapSimplex = new cD.g([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${mD}ForestBiomeHeightMap`)
          }
        }
        class LD extends oD {
          constructor() {
            super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
          }
        }
        class xD extends oD {
          constructor() {
            super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
          }
        }
        class iD extends oD {
          constructor(DD, ED, aD, cD, kD) {
            super(DD, ED, aD, cD, kD, GD(TD.i.MEDIUM, MD.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autumnAspenTreeChance = 1, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.tags.push(mD.b.AUTUMN)
          }
        }
        class zD extends oD {
          constructor(DD, ED, aD, cD, mD) {
            super(DD, ED, aD, cD, mD, GD(TD.i.HIGH, [{
              yE: "treeJungleLarge1",
              frequency: 20
            }, {
              yE: "treeJungleLarge2",
              frequency: 20
            }, {
              yE: "rockJungleLarge1",
              frequency: 8
            }, {
              yE: "rockJungleLarge2",
              frequency: 8
            }, {
              yE: "rockJungleLarge3",
              frequency: 8
            }, {
              yE: "rockJungleLarge4",
              frequency: 8
            }, {
              yE: "rockJungleLarge5",
              frequency: 8
            }, {
              yE: "rockJungleLarge6",
              frequency: 8
            }])), this.key = "jungleForest", this.minDistanceFromOrigin = 200, this.grassChance = .01, this.tallGrassChance = .02, this.jungleTallGrassChance = .04, this.catnipChance = .02, this.flowerPatchDistApart = 12, this.melonChance = 0, this.fatRedMushroomChance = 12, this.fatBrownMushroomChance = 12, this.aspenTreeChance = 0, this.mapleTreeChance = 0, this.jungleTreeChance = 10, this.palmTreeChance = 2, this.mangoTreeChance = 2, this.topsoilBlockType = ED["Jungle Grass Block"].id
          }
        }
        class fD extends oD {
          constructor(DD, ED, aD, cD, mD) {
            super(DD, ED, aD, cD, mD, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : GD(TD.i.MEDIUM, AD.ruins, AD.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this.pineFernChance = .01, this.flowerPatchDistApart = 15, this.melonChance = 0, this.fallenPineConeChance = 250, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.pineTreeChance = 15, this.cedarTreeChance = 1, this.cranberryChance = 1, this.topsoilBlockType = ED["Pine Grass Block"].id
          }
        }
        class lD extends fD {
          constructor(DD, ED, aD, cD, mD) {
            super(DD, ED, aD, cD, mD), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChance = 10, this.fallenPineConeChance = 5, this.pineGrassChance = .004, this.pineFernChance = .001, this.topsoilBlockType = ED.Snow.id, this.topwaterBlockType = ED.Ice.id
          }
        }
        class hD extends oD {
          constructor(DD, ED, aD, cD, mD) {
            super(DD, ED, aD, `${cD}Blue`, mD), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class YD extends oD {
          constructor(DD, ED, aD, cD, mD) {
            super(DD, ED, aD, cD, mD, GD(TD.i.MEDIUM, MD.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadius = 10, this.fallenCherryLeavesChance = 500, this.melonChance = 0, this.poppyChance = 0, this.daisyChance = 50, this.pinkTulipChance = 150, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class UD extends KD {
          constructor(DD, ED, aD, mD, kD) {
            super(DD, ED, aD, `${mD}RollingHills`, kD), this.key = "rollingHills", this.riceChance = 30, this.topsoilBlockType = ED["Grass Block"].id, this.treeMinDist = 25, this.offsettedHeight = 20, this._heightmapSimplex = new cD.g([{
              amplitude: 20,
              frequency: .005
            }, {
              amplitude: 4,
              frequency: 1 / 70
            }], `${mD}RollingHillsBiomeHeightMap`)
          }
        }
        class pD extends KD {
          constructor(DD, ED, aD, mD, kD) {
            super(DD, ED, aD, `${mD}SnowyMountains`, kD), this.key = "snowyMountains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.ridgedNoiseAmplitude = void 0, this.ridgedNoiseOctave1 = void 0, this.ridgedNoiseOctave2 = void 0, this.nonRidgedNoise = void 0, this.treeMinDist = 50, this.offsettedHeight = 0, this.ridgedNoiseOctave1 = new cD.g([{
              amplitude: 80,
              frequency: .005
            }], `${mD}SnowyMountainsBiomeRidgedNoise`), this.ridgedNoiseOctave2 = new cD.g([{
              amplitude: 20,
              frequency: 1 / 120
            }], `${mD}SnowyMountainsBiomeRidgedNoiseOctave2`), this.nonRidgedNoise = new cD.g([{
              amplitude: 8,
              frequency: 1 / 120
            }], `${mD}SnowyMountainsBiomeNonRidgedNoise`), this.ridgedNoiseAmplitude = (0, cD.x)(this.ridgedNoiseOctave1) + (0, cD.x)(this.ridgedNoiseOctave2)
          }
          getHeightmapVal(DD, ED) {
            const aD = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(DD, ED)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(DD, ED));
            return this.offsettedHeight + aD + this.nonRidgedNoise.getOctaves(DD, ED)
          }
          getTopsoilBlock(DD, ED, aD) {
            return ED > 80 ? this.blockMetadata.Snow.id : ED > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
          }
          getLowsoilBlockType(DD, ED, aD, cD) {
            return ED > 85 && ED >= cD - 2 ? this.blockMetadata.Snow.id : ED > 57 ? this.blockMetadata.Stone.id : ED > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
          }
        }
        class gD extends BD {
          constructor(DD, ED, aD, mD, kD) {
            super(DD, ED, aD, mD, kD, GD(TD.i.HIGH, [{
              yE: "treeSpectralLarge1",
              frequency: 4
            }, {
              yE: "treeSpectralLarge2",
              frequency: 4
            }, {
              yE: "rockSnowLarge1",
              frequency: 18
            }, {
              yE: "rockSnowLarge2",
              frequency: 18
            }, {
              yE: "rockSnowLarge3",
              frequency: 18
            }, {
              yE: "ruinSnowSmall1",
              frequency: 4
            }, {
              yE: "ruinSnowSmall2",
              frequency: 4
            }, {
              yE: "ruinSnowSmall3",
              frequency: 4
            }, {
              yE: "ruinSnowSmall4",
              frequency: 4
            }, {
              yE: "ruinSnowMedium1",
              frequency: 4
            }, {
              yE: "ruinSnowMedium2",
              frequency: 4
            }, {
              yE: "ruinSnowLarge1",
              frequency: 3
            }, {
              yE: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsPlains", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .02, this.spectralTreeChance = 1, this.shadowRoseChance = 8, this.topsoilBlockType = ED["Packed Snow"].id, this.lowsoilBlockType = ED.Snow.id, this.topwaterBlockType = ED.Ice.id, this._heightmapSimplex = new cD.g([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${mD}FrozenBadlandsPlainsHeightMap`)
          }
        }
        class ZD extends oD {
          constructor(DD, ED, aD, mD, kD) {
            super(DD, ED, aD, mD, kD, GD(TD.i.HIGH, [{
              yE: "treeSpectralLarge1",
              frequency: 8
            }, {
              yE: "treeSpectralLarge2",
              frequency: 8
            }, {
              yE: "rockSnowLarge1",
              frequency: 4
            }, {
              yE: "rockSnowLarge2",
              frequency: 4
            }, {
              yE: "rockSnowLarge3",
              frequency: 4
            }, {
              yE: "ruinSnowSmall1",
              frequency: 6
            }, {
              yE: "ruinSnowSmall2",
              frequency: 6
            }, {
              yE: "ruinSnowSmall3",
              frequency: 6
            }, {
              yE: "ruinSnowSmall4",
              frequency: 6
            }, {
              yE: "ruinSnowMedium1",
              frequency: 4
            }, {
              yE: "ruinSnowMedium2",
              frequency: 4
            }, {
              yE: "ruinSnowLarge1",
              frequency: 3
            }, {
              yE: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsForest", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.melonChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.brownMushroomChance = 0, this.fatBrownMushroomChance = 0, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .08, this.spectralTreeChance = 8, this.shadowRoseChance = 8, this.topsoilBlockType = ED["Packed Snow"].id, this.lowsoilBlockType = ED.Snow.id, this.topwaterBlockType = ED.Ice.id, this.treeMinDist = 7, this._heightmapSimplex = new cD.g([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${mD}FrozenBadlandsForestHeightMap`)
          }
        }
        class OD extends KD {
          constructor(DD, ED, aD, kD, TD, vD) {
            super(DD, ED, aD, `${kD}Custom_${vD.iE}_${vD.zE}`, TD), this.key = "custom", this.grassChance = 0, this.tallGrassChance = 0, this.mapleTreeChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.flowerPatchDistApart = null, this.treeMinDist = null, this.topsoilBlockType = (0, mD.G)(vD.iE, ED), this.lowsoilBlockType = (0, mD.G)(vD.zE, ED), this._heightmapSimplex = new cD.g([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${kD}CustomBiomeHeightMap`)
          }
        }
      },
      67166: (DD, ED, aD) => {
        aD.d(ED, {
          b: () => ID,
          c: () => FD,
          e: () => CD,
          h: () => yD
        });
        var cD = aD(67112),
          mD = aD(67121),
          kD = aD(67057),
          TD = aD(433),
          vD = aD(67055),
          nD = aD(4707),
          sD = aD(67107);
        class ID {
          constructor(DD, ED, aD, mD, TD, nD) {
            this.biomePointGen = void 0, this.biomeOffsetSimplex = void 0, this.biomeOffsetBound = void 0, this.veryHighSurfacePrefabCells = new WeakMap, this.baseBiome = void 0, this.biomesTotalFrequency = void 0, this.LE = void 0, this.anyStrata = void 0, this.biomeFrequencies = void 0, this.seed = void 0, this.blockMetadata = void 0, this.Sy = void 0, this.mostRecentlyAccessedPtForBiome = [0, 0], this.mostRecentlyAccessedBiome = void 0, this.biomesByPoint = new Map, this.mostRecentlyAccessedModifierPt = [0, 0], this.mostRecentlyAccessedModifier = void 0, this.lastBiomeOffsetAtX = NaN, this.lastBiomeOffsetAtZ = NaN, this.lastBiomeOffsets = [0, 0], this.lastScatteredLakeCellX = NaN, this.lastScatteredLakeCellZ = NaN, this.lastScatteredLakeCellResult = !1, this.seed = aD, this.blockMetadata = TD, this.Sy = mD, this.biomePointGen = new vD.d("biome", 150, !1, !0, aD, 3, mD), this.biomeOffsetSimplex = new kD.g([{
              amplitude: 1,
              frequency: .2
            }, {
              amplitude: 5,
              frequency: 1 / 70
            }], `${aD}BiomeOffsetSimplex`), this.biomeOffsetBound = Math.ceil((0, kD.x)(this.biomeOffsetSimplex)), this.baseBiome = new cD.l(mD, TD, DD, aD, {
              oreGenerator: ED
            }), this.baseBiome.init(), this.LE = nD, this.anyStrata = nD.some((DD => {
              let {
                biome: ED
              } = DD;
              return ED.strataDepth > 0
            })), this.biomesTotalFrequency = 0, this.biomeFrequencies = new Array(this.LE.length);
            for (let cD = 0; cD < this.LE.length; cD++) {
              const DD = this.LE[cD],
                {
                  biome: ED,
                  frequency: aD,
                  altBiome: mD
                } = DD;
              if (this.biomeFrequencies[cD] = aD, null !== mD) {
                if (mD.init(), mD.minDistanceFromOrigin > 0) throw new Error(`Alt Biomes cannot have non-zero minDistanceFromOrigin: biomeId = ${cD}`);
                let DD = !1;
                for (let ED = 0; ED < this.LE.length; ED++)
                  if (this.LE[ED].biome === mD) {
                    DD = !0;
                    break
                  } if (!DD) throw new Error(`Alt Biome not found in list of biomes: biomeId = ${cD}`)
              } else if (ED.minDistanceFromOrigin > 0) throw new Error(`Biome has non-zero minDistanceFromOrigin, but no altBiome: biomeId = ${cD}`);
              this.biomesTotalFrequency += aD, ED.init()
            }
          }
          generate(DD, ED) {
            const [aD, cD] = this.getBiomeOffsets(DD, ED), mD = this.biomePointGen.getKClosestPointsWithWeights(DD + aD, ED + cD, 60), kD = [];
            for (let TD = 0; TD < mD.length; TD++) {
              const DD = mD[TD],
                {
                  biome: ED,
                  biomeId: aD
                } = this.getBiomeForBiomePoint(DD.pt),
                cD = {
                  weight: DD.weight,
                  biome: ED,
                  biomeId: aD,
                  biomeModifiers: null
                };
              0 === TD && (cD.biomeModifiers = this.getBiomeModifiersForBiomePoint(DD.pt)), kD.push(cD)
            }
            return kD
          }
          getBiome(DD, ED) {
            const [aD, cD] = this.getBiomeOffsets(DD, ED), mD = this.biomePointGen.getClosestPoint(DD + aD, ED + cD);
            return this.getBiomeForBiomePoint(mD)
          }
          regionMayHaveScatteredLakes(DD, ED) {
            const aD = this.biomePointGen.gridSize;
            if (DD >= this.lastScatteredLakeCellX * aD + this.biomeOffsetBound && DD < (this.lastScatteredLakeCellX + 1) * aD - this.biomeOffsetBound && ED >= this.lastScatteredLakeCellZ * aD + this.biomeOffsetBound && ED < (this.lastScatteredLakeCellZ + 1) * aD - this.biomeOffsetBound) return this.lastScatteredLakeCellResult;
            const [cD, mD] = this.getBiomeOffsets(DD, ED), kD = DD + cD, TD = ED + mD, vD = this.biomePointGen.getCellCoordFromGlobalCoord(kD, TD), nD = vD[0], sD = vD[1];
            if (nD === this.lastScatteredLakeCellX && sD === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
            let ID = !1;
            for (const uD of this.biomePointGen.getPointsAroundPoint(kD, TD))
              if (this.getBiomeForBiomePoint(uD).biome.hasScatteredLakes) {
                ID = !0;
                break
              } return this.lastScatteredLakeCellX = nD, this.lastScatteredLakeCellZ = sD, this.lastScatteredLakeCellResult = ID, ID
          }
          regionMayHaveVeryHighSurfacePrefabs(DD, ED, aD, cD) {
            const kD = this.biomePointGen.gridSize,
              TD = Math.floor((DD - this.biomeOffsetBound) / kD),
              vD = Math.floor((ED - this.biomeOffsetBound) / kD),
              nD = Math.floor((aD + this.biomeOffsetBound) / kD),
              sD = Math.floor((cD + this.biomeOffsetBound) / kD);
            for (let ID = TD; ID <= nD; ID++)
              for (let DD = vD; DD <= sD; DD++) {
                const ED = this.biomePointGen.getPointsAroundPoint(ID * kD, DD * kD);
                let aD = this.veryHighSurfacePrefabCells.get(ED);
                if (void 0 === aD) {
                  aD = !1;
                  for (const DD of ED)
                    if (this.getBiomeForBiomePoint(DD).biome.hasPrefabs(mD.j.SURFACE, mD.i.VERY_HIGH)) {
                      aD = !0;
                      break
                    } this.veryHighSurfacePrefabCells.set(ED, aD)
                }
                if (aD) return !0
              }
            return !1
          }
          getBiomeOffsets(DD, ED) {
            if (DD === this.lastBiomeOffsetAtX && ED === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
            const aD = Math.floor(this.biomeOffsetSimplex.getOctaves(DD, ED)),
              cD = Math.floor(this.biomeOffsetSimplex.getOctaves(DD + 500, ED + 860));
            return this.lastBiomeOffsetAtX = DD, this.lastBiomeOffsetAtZ = ED, this.lastBiomeOffsets[0] = aD, this.lastBiomeOffsets[1] = cD, this.lastBiomeOffsets
          }
          getBiomeForBiomePoint(DD) {
            if (this.mostRecentlyAccessedBiome && DD[0] === this.mostRecentlyAccessedPtForBiome[0] && DD[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
            const ED = (0, sD.d)(DD[0], DD[1]);
            let aD = this.biomesByPoint.get(ED);
            return void 0 === aD && (aD = this.pickBiomeForBiomePoint(DD), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(ED, aD)), this.mostRecentlyAccessedBiome = aD, this.mostRecentlyAccessedPtForBiome[0] = DD[0], this.mostRecentlyAccessedPtForBiome[1] = DD[1], aD
          }
          pickBiomeForBiomePoint(DD) {
            const ED = Math.max(Math.abs(DD[0]), Math.abs(DD[1])),
              aD = new nD.f(`${DD[0]}|${DD[1]}|${this.seed}`);
            let cD = SD(this.biomeFrequencies, this.biomesTotalFrequency, aD),
              mD = this.LE[cD].biome;
            if (ED < mD.minDistanceFromOrigin) {
              mD = this.LE[cD].altBiome;
              for (let DD = 0; DD < this.LE.length; DD++)
                if (this.LE[DD].biome === mD) {
                  cD = DD;
                  break
                }
            }
            return {
              biome: mD,
              biomeId: cD
            }
          }
          getBiomeModifiersForBiomePoint(DD) {
            if (this.mostRecentlyAccessedModifier && DD[0] === this.mostRecentlyAccessedModifierPt[0] && DD[1] === this.mostRecentlyAccessedModifierPt[1]) return this.mostRecentlyAccessedModifier;
            const {
              biomeId: ED
            } = this.getBiomeForBiomePoint(DD), {
              fE: aD,
              stoneFrequencies: cD,
              stonesTotalFrequency: mD
            } = this.LE[ED], kD = {
              stoneTypeId: aD[SD(cD, mD, new nD.f(`${DD[0]}|${DD[1]}|${this.seed}Modifiers`))].stoneId
            };
            return this.mostRecentlyAccessedModifier = kD, this.mostRecentlyAccessedModifierPt[0] = DD[0], this.mostRecentlyAccessedModifierPt[1] = DD[1], kD
          }
          getBiomeInfoForChunkFill(DD, ED, aD) {
            const cD = {
              biomeIds: new kD.d(this.Sy, [DD, ED]),
              stoneTypeIds: new kD.d(this.Sy, [DD, ED])
            };
            for (let mD = DD; mD < DD + this.Sy; mD++)
              for (let DD = ED; DD < ED + this.Sy; DD++) cD.biomeIds.set(mD, DD, aD.biomeId(mD, DD)), cD.stoneTypeIds.set(mD, DD, aD.stoneTypeId(mD, DD));
            return cD
          }
          getBiomeFromId(DD) {
            return this.LE[DD].biome
          }
        }

        function uD(DD) {
          let ED = 0;
          const aD = [];
          for (const cD of DD) ED += cD.frequency, aD.push(cD.frequency);
          return {
            fE: DD,
            stoneFrequencies: aD,
            stonesTotalFrequency: ED
          }
        }

        function yD(DD) {
          return uD(function(DD) {
            return [{
              stoneId: DD.Stone.id,
              frequency: 100
            }, {
              stoneId: DD.Andesite.id,
              frequency: 4
            }, {
              stoneId: DD.Diorite.id,
              frequency: 2
            }, {
              stoneId: DD.Granite.id,
              frequency: 1
            }]
          }(DD))
        }

        function SD(DD, ED, aD) {
          const cD = aD.next() * ED;
          let mD = 0,
            kD = 0;
          for (; mD <= cD;) mD += DD[kD], kD++;
          return kD - 1
        }

        function CD(DD) {
          let {
            Sy: ED,
            blockMetadata: aD,
            worldGenerator: mD,
            seed: kD,
            biomeOpts: TD
          } = DD;
          const vD = new cD.w(ED, aD, mD, kD, TD),
            nD = new cD.G(ED, aD, mD, kD, TD),
            sD = new cD.K(ED, aD, mD, kD, TD),
            ID = new cD.Y(ED, aD, mD, kD, TD),
            uD = new cD.T(ED, aD, mD, kD, TD),
            SD = new cD.y(ED, aD, mD, kD, TD),
            CD = new cD.W(ED, aD, mD, kD, TD),
            FD = new cD.O(ED, aD, mD, kD, TD),
            jD = new cD.S(ED, aD, mD, kD, TD),
            VD = new cD.cb(ED, aD, mD, kD, TD),
            eD = new cD.F(ED, aD, mD, kD, TD),
            bD = new cD.e(ED, aD, mD, kD, TD),
            WD = new cD.Z(ED, aD, mD, kD, TD),
            wD = new cD._(ED, aD, mD, kD, TD),
            MD = new cD.n(ED, aD, mD, kD, TD),
            AD = new cD.p(ED, aD, mD, kD, TD),
            PD = new cD.fb(ED, aD, mD, kD, TD),
            ND = new cD.hb(ED, aD, mD, kD, TD),
            GD = new cD.J(ED, aD, mD, kD, TD),
            tD = new cD.B(ED, aD, mD, kD, TD),
            KD = new cD.z(ED, aD, mD, kD, TD),
            HD = yD(aD);
          return [{
            biome: eD,
            frequency: 2,
            altBiome: SD
          }, {
            biome: vD,
            frequency: 23,
            altBiome: null
          }, {
            biome: sD,
            frequency: 8,
            altBiome: null
          }, {
            biome: tD,
            frequency: 2,
            altBiome: uD
          }, {
            biome: nD,
            frequency: 1,
            altBiome: null
          }, {
            biome: ID,
            frequency: 4,
            altBiome: null
          }, {
            biome: eD,
            frequency: 6,
            altBiome: SD
          }, {
            biome: uD,
            frequency: 62,
            altBiome: null
          }, {
            biome: tD,
            frequency: 2,
            altBiome: uD
          }, {
            biome: GD,
            frequency: 4,
            altBiome: null
          }, {
            biome: ND,
            frequency: 2,
            altBiome: null
          }, {
            biome: PD,
            frequency: 4,
            altBiome: null
          }, {
            biome: SD,
            frequency: 16,
            altBiome: null
          }, {
            biome: AD,
            frequency: 4,
            altBiome: null
          }, {
            biome: FD,
            frequency: 6,
            altBiome: null
          }, {
            biome: bD,
            frequency: 6,
            altBiome: null
          }, {
            biome: CD,
            frequency: 24,
            altBiome: null
          }, {
            biome: KD,
            frequency: 2,
            altBiome: SD
          }, {
            biome: AD,
            frequency: 2,
            altBiome: null
          }, {
            biome: eD,
            frequency: 4,
            altBiome: SD
          }, {
            biome: jD,
            frequency: 12,
            altBiome: SD
          }, {
            biome: KD,
            frequency: 2,
            altBiome: SD
          }, {
            biome: VD,
            frequency: 2,
            altBiome: SD
          }, {
            biome: WD,
            frequency: 32,
            altBiome: null
          }, {
            biome: wD,
            frequency: 16,
            altBiome: null
          }, {
            biome: MD,
            frequency: 4,
            altBiome: null
          }].map((DD => ({
            ...DD,
            ...HD
          })))
        }

        function FD(DD, ED) {
          let {
            Sy: aD,
            blockMetadata: mD,
            worldGenerator: kD,
            seed: vD,
            biomeOpts: nD
          } = ED;
          if (0 === DD.length) throw new Error("buildCustomBiomes requires at least one custom biome");
          return DD.map((DD => {
            const ED = new cD.s(aD, mD, kD, vD, nD, DD),
              sD = DD.fE.map((DD => ({
                stoneId: (0, TD.G)(DD.blockName, mD),
                frequency: DD.frequency
              })));
            return {
              biome: ED,
              frequency: DD.frequency,
              altBiome: null,
              ...uD(sD)
            }
          }))
        }
      },
      67151: (DD, ED, aD) => {
        aD.d(ED, {
          d: () => VD
        });
        var cD = aD(67121),
          mD = aD(67057),
          kD = aD(2295),
          TD = aD.n(kD),
          vD = aD(433),
          nD = aD(67020),
          sD = aD.n(nD),
          ID = aD(44034),
          uD = aD(67126),
          yD = aD(67135),
          SD = aD(67137);

        function CD(DD, ED, aD) {
          const cD = new yD.d;
          for (const mD of aD) {
            const DD = cD.get(mD.chunkX, mD.chunkY, mD.chunkZ);
            if (!(0, vD.L)(DD)) throw new Error(`Duplicate chunk at ${mD.chunkX}, ${mD.chunkY}, ${mD.chunkZ}`);
            cD.set(mD.chunkX, mD.chunkY, mD.chunkZ, mD.rle)
          }
          return new uD.c(DD, {
            x: 0,
            y: 0,
            z: 0
          }, ED, cD)
        }
        const FD = {
            platformStone: CD("platformStone", {
              x: 41,
              y: 14,
              z: 41
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, SD.d)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, SD.d)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB1gjdBgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAApYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBHRoABQQBgQEfAAEf+gYABQIBgQEaAAUCAYEBGgAFAgGIARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAHVCAEfHgAB1gjbBgAFAgGBARoABQIBiAEaAAUCAYEBGgAFBAGBAR4AAZYBAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgKBARkABQICgQEZAAUCAYEBAR0ZAAUEAYEBAYgBHQADgQEdAAMfHQADHB0AAxwdAAEcAh0dAAId2gUABQICgQEZAAUCAoEBGQAFAgKBARkABB8BAgKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHQEcHgACHboFAAUcBIEBFwAFHAOBAQEfFwAFHAKBAQEfGAAFHAKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHAIdHQACHboFAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAGHAEiGQAGHJoHAAkcFwAHHAEiGAAGHAEiGQAGHJoHAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAHHBkABhyaBwAJHBcACBwYAAYcASIZAAYcmgcACRwXAAgcGAAGHAEiGQADHAIiARyaBwAFHASBARcABRwDgQEBHxcABRwCgQEBHxgAASIBHAIiARwCgQEdAAKBAQGIAR0AAx8dAAMcHQABHQIcHQACHQEcHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAQfAQICgQEdAAOBAR0AAx8dAAMcHQABHQIcHgABHAEdHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAUEAoEBHQADgQEdAAMfHQADHB0AAh0BHB4AAh35BQAFAgEdGgAFAgGIARoABQIBgQEaAAUEAYEBHgAB1QgBHx4AAdYI2wYABQIBiAEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBARoAApYBAwABHfoGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBGgAB1QgBlgEDAAEfGgAB1gjfBgA=")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, SD.d)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwBIgIcAR8GBAMAAR0BlgECAAGWAQYAAZYB9AYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYgBCwQBHwkcAR8GBA0AAZYBAdUICwABlgETAAHWCNQGAAKBAQsCCRwHAgMAAoEBCwIJHAcCAwACgQELAgkcBwIDAAEdAYgBCgQBAgEcASIHHAECBgQGAAKWAQMAAZYBAQAB1QgDgQEHAAOBAQHVCAGWARAAAdYIAx8HAAMfAdYIEgADHAcAAxwTAAMdBwADHBUAAR0HAAMcHQABHAIdHQACHaoFAA2BAQccCIEBBAAHgQEBiAEFgQEHHAiBAQQABoEBAYgBAR0FgQEHHAiBAQQAAR0BiAELgQECIgUcCIEBBwABHQYfA4EBBwADgQEFHw4AAx8HAAMfEwADHAcAAxwTAAEdAhwHAAMcEwABHQEcAR0HAAIcAR0UAAIdBwABHQEcAR0dAAIdtAUAA4EBBxwDgQETAAOBAQccAoEBAYgBEwADgQECIgIcAiIBHAKBAQEdEwADgQEHAAKBAQGIARMAAYgBAoEBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAIdARwHAAMdFAACHQcAAR3XBQABgQEHHAGBARcAAYEBBBwBIgIcAYEBFwABHwcAAR+3BwABgQEHHAGBARcAAR8HAAEfx78BAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, SD.d)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAdYI3QYABYEBGwAFgQEbAAOBAQGIAQEdGwAEgQEBiAEbAAUf+9YBAA==")
            }]),
            smp2SpawnHub: CD("smp2SpawnHub", {
              x: 64,
              y: 24,
              z: 64
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, SD.d)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, SD.d)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, SD.d)("AQQfAgEAAQQeAgIAAR0EHBUABBwDAAMcFwADHAQAAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx0AAYgBBIEBHAABzRcBgQEBzRccAASBAQGIARwAAc0XAYEBAc0XHAAFgQGZAgABBB8CAQABBB4CAgABHQQcFQAEHAMAAxwXAAMcBAAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHQABHQSBARwAAc0XAYEBAc0XHAAFgQEcAAHNFwGBAQHNFxwABYEBmQIAAQQfAgEAAQQeAgIABBwBHRUABBwDAAMcFwACHAEdBAAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHQABiAEEgQEbAAWBARsABYEBHAABzRcBgQEBzRccAAWBAZkCAAEEHwIBAAEEBQICHwEdAwIBHQwfBgICAAGIAQOBAQGIARUABBwCAAEdBIEBGwAFHx0AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx0ABR8bAAWBARsABYEBHAABzRcBgQEBzRcdAAHNFwGBAQHNFx0AAc0XAYEBAc0XHAAEgQEBiAGZAgABBB8CAQABBAUCBAQCAgwEAR8GAgEAAZYBBYEBGwABiAEEgQEbAAEfA4EBAR8cAAMcHQADHB0AAR0CHB4AAhwdAAEdAhwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAHNFwGBAQHNFx0AAc0XAYEBAc0XHQABzRcBgQEBzRccAAWBARsABIEBAYgBGwADgQEBiAEBHZkCAAEEHwIBAAEEBQIEBAICDAQBHwYCAgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAAc0XAYEBAc0XHAAFgQHZAgABBB8CAQABBAUCBAQCAgwEBB8DAgIABYEBCQABlgERAASBAQGIARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwcAAEfAxwBHxwAAc0XAYEBAc0XHQABzRcBgQEBzRcdAAHNFwGBAQHNFxwAAYgBBIEB2QIAAQQfAgEAAQQFAgQEAgIPBAEfAwICAASBAQGIARsAAYgBAoEBAYgBAR0bAAUfmwMABR8bAAOBAQGIAQEdGwABiAEDgQEBiAEbAAEdBIEBGwABHQGIAQOBAdkCAAEEHwIBAAoEAgIPBAEfAwISAAGZAQMAApYBqAcAAQQfAgEACgQCAg8EAR8DAsAHAAEEHwIBAAoEAgIPBAEfAwIQAAGZAa8HAAIEHgICAAkEAgIPBAEfAwIFAAEzAxMBGQgAAZkBEgABMwMAARkbAAEzAwABGRsAATMDAAEZAbsQGgAFMwHHELUGAAIEHgICAAQEAwIBBAMCDwQBHwMCBAABlgEBNQGsEAIAARMNAAGeAQ0AATUBrBAeAAE1HwABNQQAAesQGgAFNQH3ELUGAAIEHgICAAQEAwIBBAMCDwQBHwMCBQABMwMAARMMAAGeAQ4AATMfAAEzHwABMwQAAbsQGgAFMwHHELUGAAIEHgICAAQEAwIBBAMCDwQBHwMCBQABNQMAARMbAAE1HwABNR8AATUEAAHrEBoABTUB9xC1BgACBB4CAgAEBAMCAQQDAg8EAR8DAgUAATMDAAETGwABMx8AATMfAAEzBAABuxAaAAUzAccQtQYAAQQfAgEABQQDAgEEAwIPBAEfAwIFAAE1AwABEwgAAZYBEgABNR8AATUfAAE1BAAB6xAaAAU1AfcQtQYAAQQfAgEABQQDAgEEAwIPBAEdAwIFAAEzAawQAgABExsAATMfAAEzHwABMwQAAbsQGgAFMwHHELUGAAEEHwIBAAoEAwIOBAQCAwABrBABAAE1AxMBGRsAATUDAAEZGwABNQMAARkbAAE1AwABGQHrEBoABTUB9xC1BgABBB8CAQAKBBUCAwABrBC8BwABBB8CAQALBBQCBQACrBAeAAKsEJkHAAEEHwIBABsEAR0DAgQAA6wQHgACrBCZBwABBB8CAQAbBAEfAwIEAAKsELoHAAEEHwIBABsEAR8DAg0AAZcBsgcAAQQfAgEAGwQBHwMCDgABlwGxBwABBB8CAQAXBAgCCQABlgEOAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAEEHwIBABcECAICAAGWAQUAAZYBAwABlwEKAAGWAQWBAQMcGAAFgQEDHBgAAR8DgQEBHxwAAxwdAAMcHQACHAEdHQACHB4AAhwBHR0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARsAAYEBARwBgQEBHASBARgAAYEBBBwBgQECHBgAAYgBA4EBARwDgQEbAAGBAQQcGwAFgQGAAgACBB4CAgAWBAgCGAAFgQEDHBgABYEBAxwYAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGwAIgQEYAAiBARgACIEBGwAFgQEbAAWBAYACAAIEHgICABYECAIWAAGWAQEABYEBAxwYAAGIAQSBAQMcGAABHwOBAQEfHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHgACHB0AAR0CHB0AAxwdAAMcHQADHBwAAR8DHAEfGwABiAEBHAGBAQEcAYEBGwABgQEBHAGBAQEcBIEBGAABgQEEHAGBAQIcGAAEgQEBHAOBARsAAYEBBBwbAAGIAQSBAYACAAMEDAIGBAsCAwAMBAYAAwQIAhgAAYgBA4EBAYgBAxwYAAEdAYgBA4EBGwAFH5sDAAUfGwABHQEAAYEBAQABgQEbAAGIAQEAAYEBAQAEgQEYAAGBAQQAAYEBGgAEgQEBAAKBAQGIARsAAYgBHwABHQGIAQOBAYACAAcEBQIKBAoCBwAFBAoACgTABwAgBOAHAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, SD.d)("HwIBBB4CAQQBAAQcFQAFHAIAAxwXAAEdAhz8AwAFgQEcAAEcAYEBARwcAAEdA4EBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAUcAgADHBcAAxz8AwAFgQEcAAEcAYEBARwcAAGIAQOBAQEdHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAQcAR0CAAEdAhwXAAIcAR38AwAFgQEbAAWBARsABIEBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEBgIMHwEdAwIBHQIfBQIBBAEAAh0CHBUAAYgBA4EBAR0bAASBAQGIARsABR+bAwAFHxsABYEBGwAFgQEcAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAASBAQGIAYICAB8CAQQGAgEfDAQCAgQEBQIBBBoABIEBAYgBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxwAARwBgQEBHB0AARwBgQEBHB0AARwBgQEBHBwABYEBGwAEgQEBiAEbAAOBAQGIAQEdggIAHwIBBAYCAR8MBAICBAQFAgEEGgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAARwBgQEBHBwABYEBwgIAHgICBAMCBB8MBAICBAQEAgGBARsAAYgBBIEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAGIAQSBAcICAB4CAgQDAgEfDwQCAgQEBAIBgQENAAGWAQ0AAR0BiAEDgQEbAAGIAQOBAQGIARsABR+bAwAFHxsABIEBAR0bAAWBARsAAYgBBIEBGwABHQGIAQOBAcICAB4CAgQDAgEfDwQCAgkEHQABlgGkBwAeAgIEAwIBHw8EAgIJBMIHAB4CAgQDAgEfDwQCAgkECwABmwG2BwAeAgIEAwIBHw8EAgIJBAwAAZsBBAABlgGwBwAeAgIEAwIBHw8EAgIJBAkAAZYBuAcAHwIBBAMCAR8PBAICCgQHAAGWARYAAZYBogcAHwIBBAMCAR8PBAICCgQdAAGWAaMHAB8CAQQDAgEfDwQCAgoEwQcAHwIBBAMCAR0PBAICCgQPAAIwsAcAHwIBBAMCAR8PBAICCgQPAAIwsAcAHwIBBAMCAR0OBAMCCgQbAAGdAaUHAB4CAgQVAgkEGwABnQEBAAGdAaQHAB4CAgQUAgoEwgcAHgICBAQCCAQGAgwEwgcAHQIDBAMCAR0ZBA4AARkGEwEZGAABGQYAARkYAAEZBgABGRcAAdUQARkGAAEZAdMQFgAB4RACNAQAAjQB3xAYAAY0jgYAHQIDBAMCAR8IBAYCCwQOAAETBgABEwGWAVYAAZ0RCAABmxEWAAGpEQI3BAACNwGnERgABjeOBgAcAgQEAwIBHwgEBgIKBA8AARMGAAETVwAB1RAIAAHTEBYAAeEQAjQEAAI0Ad8QGAAGNI4GABsCBQQIAgQEBgIJBAUAAxwBHQGIAQOBAQMAARMGAAETEAABiAEDgQEBiAEbAAUfIgABnREIAAGbERYAAakRAjcEAAI3AacRGAAGN7ECAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAGwIFBAgCEwQFAAMcBYEBAwABGQYTARkNAAMcBYEBAwABGQYAARkQAAEfA4EBAR8DAAEZBgABGREAAxwDAAHVEAEZBgABGQHTEBAAAxwDAAHhEAI0BAACNAHfEBAAAxwFAAY0EgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8bAAGBAQEcAYEBARwBgQEYAASBAQEcAYEBARwBgQEYAAIcAYEBBBwBgQEYAAOBAQEcBIEBGAAEHAGBARsABIEBAYgBmwIAGwIFBAgCEwQFAAMcBYEBBAABlgELAAGWAQcAAxwFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGAAIgQEYAAiBARgACIEBGAAFgQEbAAWBAZsCABoCBgQIAhIEBgADHASBAQGIAREAAZYBBgADHAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARgABIEBARwBgQEBHAGBARgAAhwBgQEEHAGBARgAA4EBARwDgQEBiAEYAAQcAYEBGwAFgQGbAgAYAggECAIQBAgAAxwBiAECgQEBiAEBHRsABIEBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAYEBGAAEgQEBAAGBAQEAAYEBGgABgQEEAAGIARgAAR0BiAEBgQEBAAKBAQGIAQEdHAABgQEbAAWBAZsCAAoCBAQGAhYEBAAGBAgAAZwBCAABlgG6BwAgBBsAAZwBxAcA")
            }])
          },
          jD = [];
        class VD {
          constructor(DD, ED) {
            this.Sy = ED, this.chunkToFixedPointPrefabs = void 0;
            const aD = {},
              cD = ED + bD;
            for (const {
                yE: mD,
                x: kD,
                y: TD,
                z: vD
              }
              of DD) {
              const DD = FD[mD];
              if (void 0 === DD) throw new Error(`Fixed-point prefab "${mD}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
              const {
                dimensions: nD
              } = DD, sD = nD.x, ID = nD.y, uD = nD.z, yD = kD - (sD >> 1), SD = vD - (uD >> 1), CD = yD + sD - 1, jD = SD + uD - 1, VD = {
                schematic: DD,
                bottomLeftX: yD,
                bottomLeftZ: SD,
                floorY: TD,
                ceilingY: TD + ID - 1,
                topRightX: CD,
                topRightZ: jD
              }, eD = yD - cD, bD = CD + cD, WD = SD - cD, wD = jD + cD, MD = Math.floor(eD / ED) * ED, AD = Math.floor(WD / ED) * ED;
              for (let cD = MD; cD <= bD; cD += ED)
                for (let DD = AD; DD <= wD; DD += ED) {
                  const ED = this.getKeyForChunk(cD, DD);
                  aD[ED] ??= [], aD[ED].push(VD)
                }
            }
            this.chunkToFixedPointPrefabs = aD
          }
          fixedPointPrefabsForChunk(DD, ED) {
            var aD;
            return null !== (aD = this.chunkToFixedPointPrefabs[this.getKeyForChunk(DD, ED)]) && void 0 !== aD ? aD : jD
          }
          getFixedPointPrefabInfoForChunk(DD, ED) {
            const aD = this.getKeyForChunk(DD, ED),
              kD = this.chunkToFixedPointPrefabs[aD];
            if (void 0 === kD) return {
              fixedPointPrefabsForChunk: jD,
              nearestFixedPrefabInfoForChunk: null
            };
            const TD = new eD(kD);
            return {
              fixedPointPrefabsForChunk: kD,
              nearestFixedPrefabInfoForChunk: mD.n.create(this.Sy, [DD, ED], cD.g.NumFields, TD)
            }
          }
          static smoothHeightmapForFixedPointPrefab(DD, ED, aD, mD) {
            if (null === mD) return null;
            const kD = mD.getOrGenerate(DD, ED, cD.g.DistanceToNearestFixedPrefab);
            if (kD > bD) return null;
            let TD = kD / bD;
            TD *= TD;
            const vD = mD.getOrGenerate(DD, ED, cD.g.HeightOfNearestFixedPrefab);
            return Math.floor(aD * TD + (1 - TD) * vD)
          }
          static isNearFixedPointPrefab(DD, ED, aD) {
            if (null === aD) return !1;
            return aD.getOrGenerate(DD, ED, cD.g.DistanceToNearestFixedPrefab) <= bD
          }
          static isWithinFixedPointPrefab(DD, ED, aD) {
            if (null === aD) return !1;
            return 0 === aD.getOrGenerate(DD, ED, cD.g.DistanceToNearestFixedPrefab)
          }
          static getBlockFromFixedPointPrefab(DD, ED, aD, cD, mD) {
            const {
              bottomLeftX: kD,
              bottomLeftZ: TD,
              floorY: vD,
              ceilingY: nD,
              topRightX: sD,
              topRightZ: ID
            } = cD;
            if (DD < kD || sD < DD || ED < vD || nD < ED || aD < TD || ID < aD) return 0;
            const uD = DD - kD,
              yD = ED - vD,
              SD = aD - TD;
            return mD.get(uD, yD, SD)
          }
          getKeyForChunk(DD, ED) {
            return `${DD}|${ED}`
          }
          static getDecodedPrefabSchematic(DD) {
            const ED = DD.name,
              aD = VD.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(ED);
            if (!(0, vD.L)(aD)) return aD;
            const {
              dimensions: cD
            } = DD, mD = sD()(new Uint16Array(cD.x * cD.y * cD.z), [cD.x, cD.y, cD.z]);
            for (let kD = 0; kD < cD.x; kD += vD.y)
              for (let ED = 0; ED < cD.y; ED += vD.y)
                for (let aD = 0; aD < cD.z; aD += vD.y) {
                  const TD = sD()(new Uint16Array(vD.y * vD.y * vD.y), [vD.y, vD.y, vD.y]),
                    nD = DD.getRLEChunk((0, vD.U)(kD), (0, vD.U)(ED), (0, vD.U)(aD));
                  ID.decode(nD, TD.data);
                  const uD = Math.min(vD.y, cD.x - kD),
                    yD = Math.min(vD.y, cD.y - ED),
                    SD = Math.min(vD.y, cD.z - aD);
                  for (let DD = 0; DD < uD; DD++)
                    for (let cD = 0; cD < yD; cD++)
                      for (let vD = 0; vD < SD; vD++) {
                        const nD = TD.get(DD, cD, vD),
                          sD = kD + DD,
                          ID = ED + cD,
                          uD = aD + vD;
                        mD.set(sD, ID, uD, nD)
                      }
                }
            return VD.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.set(ED, mD), mD
          }
        }
        VD.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE = new(TD())({
          max: 100,
          ttl: 6e4,
          updateAgeOnGet: !0
        });
        class eD {
          constructor(DD) {
            this.fixedPointPrefabsForChunk = DD
          }
          generateAndSet(DD, ED, aD) {
            let mD = bD + 1,
              kD = 0;
            for (const cD of this.fixedPointPrefabsForChunk) {
              const {
                bottomLeftX: aD,
                bottomLeftZ: TD,
                topRightX: vD,
                topRightZ: nD
              } = cD, sD = Math.max(aD - DD, 0, DD - vD) + Math.max(TD - ED, 0, ED - nD);
              sD < mD && (mD = sD, kD = cD.floorY)
            }
            aD.set(DD, ED, cD.g.DistanceToNearestFixedPrefab, mD), aD.set(DD, ED, cD.g.HeightOfNearestFixedPrefab, kD)
          }
        }
        const bD = 12
      },
      67114: (DD, ED, aD) => {
        aD.d(ED, {
          b: () => TD
        });
        var cD = aD(67057),
          mD = aD(67055),
          kD = aD(4707);
        class TD {
          constructor(DD, ED, aD, cD, TD, vD, nD, sD, ID, uD, yD, SD, CD, FD) {
            let {
              cactusChance: jD,
              maxCactusHeight: VD
            } = CD;
            this.columnRandom = new kD.f(""), this.flowerPatchRandom = new kD.f(""), this.cactusRandom = new kD.f(""), this.blockMetadata = void 0, this.seed = void 0, this.grassChance = void 0, this.tallGrassChance = void 0, this.cornChance = void 0, this.spectralGrassChance = void 0, this.pineGrassChance = void 0, this.pineFernChance = void 0, this.jungleTallGrassChance = void 0, this.catnipChance = void 0, this.autumnFernChance = void 0, this.cactusChance = void 0, this.maxCactusHeight = void 0, this.doFlowerGen = void 0, this.flowerInfos = void 0, this.totalFlowerPatchChance = void 0, this.flowerPatchPointGen = void 0, this.Sy = void 0, this.maxPatchRadius = void 0, this.grassId = void 0, this.tallGrassId = void 0, this.tallGrassTopId = void 0, this.cornSeedsId = void 0, this.cornPlantId = void 0, this.spectralGrassId = void 0, this.pineGrassId = void 0, this.pineFernId = void 0, this.jungleTallGrassId = void 0, this.jungleTallGrassTopId = void 0, this.catnipId = void 0, this.autumnFernId = void 0, this.cactusId = void 0, this.fatCactusId = void 0, this.blockMetadata = DD, this.seed = aD, this.grassChance = cD, this.tallGrassChance = TD, this.cornChance = vD, this.spectralGrassChance = nD, this.pineGrassChance = sD, this.pineFernChance = ID, this.jungleTallGrassChance = uD, this.catnipChance = yD, this.autumnFernChance = SD, this.cactusChance = jD, this.maxCactusHeight = VD, this.Sy = ED, this.flowerInfos = [{
              flower: "Dandelion",
              patchChance: FD.dandelionChance,
              insidePatchSpawnChance: FD.defaultFlowerInsidePatchSpawnChance,
              patchRadius: FD.defaultFlowerPatchRadius
            }, {
              flower: "Poppy",
              patchChance: FD.poppyChance,
              insidePatchSpawnChance: FD.defaultFlowerInsidePatchSpawnChance,
              patchRadius: FD.defaultFlowerPatchRadius
            }, {
              flower: "Forget-me-not",
              patchChance: FD.forgetMeNotChance,
              insidePatchSpawnChance: FD.defaultFlowerInsidePatchSpawnChance,
              patchRadius: FD.defaultFlowerPatchRadius
            }, {
              flower: "Red Tulip",
              patchChance: FD.redTulipChance,
              insidePatchSpawnChance: FD.defaultFlowerInsidePatchSpawnChance,
              patchRadius: FD.defaultFlowerPatchRadius
            }, {
              flower: "Pink Tulip",
              patchChance: FD.pinkTulipChance,
              insidePatchSpawnChance: FD.defaultFlowerInsidePatchSpawnChance,
              patchRadius: FD.defaultFlowerPatchRadius
            }, {
              flower: "White Tulip",
              patchChance: FD.whiteTulipChance,
              insidePatchSpawnChance: FD.defaultFlowerInsidePatchSpawnChance,
              patchRadius: FD.defaultFlowerPatchRadius
            }, {
              flower: "Orange Tulip",
              patchChance: FD.orangeTulipChance,
              insidePatchSpawnChance: FD.defaultFlowerInsidePatchSpawnChance,
              patchRadius: FD.defaultFlowerPatchRadius
            }, {
              flower: "Daisy",
              patchChance: FD.daisyChance,
              insidePatchSpawnChance: FD.defaultFlowerInsidePatchSpawnChance,
              patchRadius: FD.defaultFlowerPatchRadius
            }, {
              flower: "Allium",
              patchChance: FD.alliumChance,
              insidePatchSpawnChance: FD.defaultFlowerInsidePatchSpawnChance,
              patchRadius: FD.defaultFlowerPatchRadius
            }, {
              flower: "Shadow Rose",
              patchChance: FD.shadowRoseChance,
              insidePatchSpawnChance: FD.defaultFlowerInsidePatchSpawnChance,
              patchRadius: FD.defaultFlowerPatchRadius
            }, {
              flower: "Bluebell",
              patchChance: FD.bluebellChance,
              insidePatchSpawnChance: .85,
              patchRadius: 8
            }, {
              flower: "Fallen Maple Leaves",
              patchChance: FD.fallenMapleLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fallen Cherry Leaves",
              patchChance: FD.fallenCherryLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Melon",
              patchChance: FD.melonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Watermelon",
              patchChance: FD.watermelonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Pumpkin",
              patchChance: FD.pumpkinChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Rice|FreshlyGrown",
              patchChance: FD.riceChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cranberries_stage2",
              patchChance: FD.cranberryChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Red Mushroom",
              patchChance: FD.redMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Brown Mushroom",
              patchChance: FD.brownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Red Mushroom",
              patchChance: FD.fatRedMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Brown Mushroom",
              patchChance: FD.fatBrownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cotton_stage3",
              patchChance: FD.cottonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 3
            }, {
              flower: "Chili Pepper Plant|FreshlyGrown",
              patchChance: FD.chiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Chili Pepper Plant|Lava|FreshlyGrown",
              patchChance: FD.lavaChiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Fallen Pine Cone",
              patchChance: FD.fallenPineConeChance,
              insidePatchSpawnChance: .4,
              patchRadius: 3
            }], this.maxPatchRadius = 0;
            for (const {
                patchRadius: mD
              }
              of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, mD);
            this.totalFlowerPatchChance = 0;
            for (const {
                patchChance: mD
              }
              of this.flowerInfos) this.totalFlowerPatchChance += mD;
            this.doFlowerGen = null !== FD.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new mD.d("flwrPtch", FD.flowerPatchDistApart, !1, !0, aD, 4, ED)), this.grassId = DD.Grass.id, this.tallGrassId = DD["Tall Grass"].id, this.tallGrassTopId = DD["Tall Grass|Top"].id, this.cornSeedsId = DD["Corn Seeds|FreshlyGrown"].id, this.cornPlantId = DD["Corn Plant|FreshlyGrown"].id, this.spectralGrassId = DD["Spectral Grass"].id, this.pineGrassId = DD["Pine Grass"].id, this.pineFernId = DD["Pine Fern"].id, this.jungleTallGrassId = DD["Jungle Tall Grass"].id, this.jungleTallGrassTopId = DD["Jungle Tall Grass|Top"].id, this.catnipId = DD.Catnip.id, this.autumnFernId = DD["Autumn Fern"].id, this.cactusId = DD.Cactus.id, this.fatCactusId = DD["Fat Cactus"].id
          }
          addBiomeFloraToColumn(DD, ED, aD, mD, kD, TD, vD) {
            if (vD + 3 >= kD && vD + 1 < kD + this.Sy) {
              const nD = this.columnRandom;
              nD.reseed(`${mD}${TD}${this.seed}flora`);
              const sD = nD.next();
              if (sD < this.grassChance) {
                const cD = vD + 1 - kD;
                0 <= cD && cD < this.Sy && DD.set(mD - ED, cD, TD - aD, this.grassId)
              } else {
                if (sD < this.grassChance + this.tallGrassChance) {
                  {
                    const cD = vD + 1 - kD;
                    0 <= cD && cD < this.Sy && DD.set(mD - ED, cD, TD - aD, this.tallGrassId)
                  } {
                    const cD = vD + 2 - kD;
                    0 <= cD && cD < this.Sy && DD.set(mD - ED, cD, TD - aD, this.tallGrassTopId)
                  }
                  return
                }
                if (sD < this.grassChance + this.tallGrassChance + this.cornChance) {
                  {
                    const cD = vD + 1 - kD;
                    0 <= cD && cD < this.Sy && DD.set(mD - ED, cD, TD - aD, this.cornSeedsId)
                  } {
                    const cD = vD + 2 - kD;
                    0 <= cD && cD < this.Sy && DD.set(mD - ED, cD, TD - aD, this.cornPlantId)
                  } {
                    const cD = vD + 3 - kD;
                    0 <= cD && cD < this.Sy && DD.set(mD - ED, cD, TD - aD, this.cornPlantId)
                  }
                  return
                }
                if (sD < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance) {
                  const cD = vD + 1 - kD;
                  0 <= cD && cD < this.Sy && DD.set(mD - ED, cD, TD - aD, this.spectralGrassId)
                } else if (sD < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance) {
                  const cD = vD + 1 - kD;
                  0 <= cD && cD < this.Sy && DD.set(mD - ED, cD, TD - aD, this.pineGrassId)
                } else if (sD < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance) {
                  const cD = vD + 1 - kD;
                  0 <= cD && cD < this.Sy && DD.set(mD - ED, cD, TD - aD, this.pineFernId)
                } else {
                  if (sD < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance) {
                    {
                      const cD = vD + 1 - kD;
                      0 <= cD && cD < this.Sy && DD.set(mD - ED, cD, TD - aD, this.jungleTallGrassId)
                    } {
                      const cD = vD + 2 - kD;
                      0 <= cD && cD < this.Sy && DD.set(mD - ED, cD, TD - aD, this.jungleTallGrassTopId)
                    }
                    return
                  }
                  if (sD < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance) {
                    const cD = vD + 1 - kD;
                    0 <= cD && cD < this.Sy && DD.set(mD - ED, cD, TD - aD, this.catnipId)
                  } else if (sD < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance + this.autumnFernChance) {
                    const cD = vD + 1 - kD;
                    0 <= cD && cD < this.Sy && DD.set(mD - ED, cD, TD - aD, this.autumnFernId)
                  }
                }
              }
              if (this.doFlowerGen && this.totalFlowerPatchChance > 0 && vD + 1 >= kD) {
                const sD = this.flowerPatchPointGen.getClosestPoint(mD, TD),
                  ID = (0, cD.z)(sD, mD, TD);
                if (ID < this.maxPatchRadius) {
                  const cD = this.flowerPatchRandom;
                  cD.reseed(`${sD[0]}${sD[1]}${this.seed}flowerpatch`);
                  const uD = Math.floor(cD.next() * this.totalFlowerPatchChance);
                  let yD = 0,
                    SD = 0;
                  for (; yD <= uD;) yD += this.flowerInfos[SD].patchChance, SD++;
                  const CD = this.flowerInfos[SD - 1];
                  if (ID < CD.patchRadius && nD.next() < CD.insidePatchSpawnChance) {
                    const cD = CD.flower;
                    DD.set(mD - ED, vD + 1 - kD, TD - aD, this.blockMetadata[cD].id)
                  }
                }
              }
            }
            if (0 !== this.cactusChance) {
              const cD = this.cactusRandom;
              cD.reseed(`${mD}${TD}${this.seed}cactus`);
              const nD = cD.next();
              if (nD < this.cactusChance) {
                const sD = Math.floor(cD.next() * (this.maxCactusHeight - 1)) + 1,
                  ID = Math.min(vD + sD + 1, kD + this.Sy),
                  uD = nD < this.cactusChance * (2 / 3);
                for (let cD = Math.max(vD + 1, kD); cD < ID; cD++) DD.set(mD - ED, cD - kD, TD - aD, uD ? this.fatCactusId : this.cactusId)
              }
            }
          }
        }
      },
      67146: (DD, ED, aD) => {
        aD.d(ED, {
          b: () => ID,
          c: () => sD,
          e: () => nD
        });
        var cD = aD(67057),
          mD = aD(67121),
          kD = aD(67039),
          TD = aD(67151),
          vD = aD(67158);

        function nD(DD) {
          return new cD.g([{
            amplitude: 11,
            frequency: 1 / 4e3
          }, {
            amplitude: 4,
            frequency: .001
          }], `${DD}GlobalHeightmapOffset`)
        }
        class sD {
          constructor(DD) {
            this.globalHeightmap = DD
          }
          getNoWaterHeightmapVal(DD, ED, aD) {
            const cD = DD,
              mD = ED;
            let kD = 0;
            for (const {
                biome: vD,
                weight: nD
              }
              of aD) kD += vD.getHeightmapVal(cD, mD) * nD;
            const TD = this.globalHeightmap.getOctaves(cD, mD);
            return Math.floor(kD) + Math.floor(TD)
          }
        }
        class ID {
          constructor(DD, ED, aD, cD, mD, kD) {
            this.closestBiomesForChunk = DD, this.nearestFixedPrefabInfoForChunk = ED, this.noWaterHeightmapGenerator = aD, this.heightmapPerturb = cD, this.waterBodyGenerator = mD, this.caveFree = kD
          }
          generateAndSet(DD, ED, aD) {
            const cD = this.closestBiomesForChunk.getOrGenerate(DD, ED),
              mD = Math.floor(this.heightmapPerturb.getOctaves(DD, ED)),
              TD = Math.floor(this.heightmapPerturb.getOctaves(DD + 200, ED + 778)),
              vD = this.waterBodyGenerator.columnMayHaveScatteredLakes(cD, DD, ED),
              nD = this.getWithWaterHeightmapVal(DD + mD, ED + TD, cD, vD);
            let {
              groundHeight: sD,
              waterHeight: ID,
              cavesAllowedBelowY: uD,
              isLake: yD
            } = nD;
            const SD = cD[0].biome.carveGround(DD, ED, sD);
            null !== SD && (sD = SD, ID = kD.t, uD = SD - kD.h, yD = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(DD, ED, mD, TD, aD, sD, ID, uD, yD)
          }
          getWithWaterHeightmapVal(DD, ED, aD, cD) {
            const mD = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(DD, ED, aD),
              {
                distFromWater: TD,
                waterRadius: vD,
                waterHeight: nD,
                waterbedHeight: sD,
                isLake: ID,
                needOutsideWaterDist: uD
              } = this.waterBodyGenerator.getInfoNeededForWaterGen(DD, ED, cD);
            let yD = 0,
              SD = kD.t,
              CD = kD.n,
              FD = 0;
            const jD = vD + uD;
            if (TD <= jD) {
              const DD = vD + 4,
                ED = nD + 2;
              if (TD <= vD) {
                let DD = TD / vD;
                ID ? (DD *= DD * DD, yD = Math.floor(sD + (nD - sD) * DD - 2)) : (DD *= DD, yD = Math.floor(sD + (nD - sD) * DD)), SD = nD, FD = ID ? 1 : 0;
                const ED = aD[0].biome.waterKept;
                ED < 1 && (SD = sD + Math.floor((nD - sD) * ED), yD >= SD && (SD = kD.t, FD = kD.l))
              } else if (TD <= DD) {
                const aD = (TD - vD) / (DD - vD);
                yD = nD + Math.ceil((ED - nD) * aD)
              } else {
                const aD = (TD - DD) / (jD - DD);
                yD = ED + Math.ceil((mD - ED) * aD)
              }
              CD = yD - kD.h
            } else yD = mD;
            return {
              groundHeight: yD,
              waterHeight: SD,
              cavesAllowedBelowY: CD,
              isLake: FD
            }
          }
          setHeightmapValuesWithFixedPrefabSmoothing(DD, ED, aD, cD, vD, nD, sD, ID, uD) {
            const yD = TD.d.smoothHeightmapForFixedPointPrefab(Math.round(DD + aD / 4), Math.round(ED + cD / 4), nD, this.nearestFixedPrefabInfoForChunk);
            null !== yD && sD > (nD = yD) && (sD = kD.t, uD = 0), vD.set(DD, ED, mD.e.GroundHeight, nD), vD.set(DD, ED, mD.e.WaterHeight, sD), vD.set(DD, ED, mD.e.CavesAllowedBelowY, ID), vD.set(DD, ED, mD.e.IsLake, uD), this.shouldCurtailCave(DD, ED, null !== yD) && vD.set(DD, ED, mD.e.CavesAllowedBelowY, nD - kD.h)
          }
          shouldCurtailCave(DD, ED, aD) {
            return aD || (0, vD.d)(this.caveFree, DD, ED)
          }
        }
      },
      67055: (DD, ED, aD) => {
        aD.d(ED, {
          d: () => ID
        });
        var cD = aD(67057),
          mD = aD(67067),
          kD = aD.n(mD),
          TD = aD(4707),
          vD = aD(67107),
          nD = aD(67060);
        const sD = new vD.b("point cells", 500, 6e4);
        class ID {
          constructor(DD, ED, aD, cD, mD, kD, TD) {
            let vD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              ID = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              uD = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : void 0;
            if (this.name = DD, this.seed = mD, this.minDist = void 0, this.variableDensitySettings = void 0, this.gridSize = void 0, this.cachedCells = sD.partition(), this._tempCellCoord = [0, 0], this.useIsPoint = void 0, this.useKthClosestPoint = void 0, this.useJitteredGrid = void 0, this.customCellGap = void 0, this.mostRecentlyAccessedCell = null, this.backend = (0, nD.gb)(), console.assert(Number.isInteger(ED)), this.minDist = ED, this.variableDensitySettings = vD, this.customCellGap = uD, this.useJitteredGrid = ID, this.gridSize = Math.floor(Math.sqrt(kD * Math.pow(ED, 2))), ID) {
              const DD = this.gridSize % ED;
              0 !== DD && (this.gridSize += ED - DD)
            } else {
              const DD = this.gridSize % TD;
              0 !== DD && (this.gridSize += TD - DD)
            }
            this.useIsPoint = aD, this.useKthClosestPoint = cD
          }
          assertReachableFromChunkCentre(DD, ED) {
            const aD = DD / 2 + ED - 1;
            if (this.gridSize < aD) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${aD} (chunkSize=${DD}, halfBox=${ED}). Points near chunk edges would be missed.`)
          }
          isPoint(DD, ED) {
            const aD = this.getCellCoordFromGlobalCoord(DD, ED),
              {
                pointsSet: cD
              } = this.getCell(aD[0], aD[1]);
            return !!cD.has((0, vD.d)(DD, ED))
          }
          getClosestPoint(DD, ED) {
            const aD = this.getCellCoordFromGlobalCoord(DD, ED),
              mD = this.getCell(aD[0], aD[1]),
              kD = this._getPointsSurroundingCell(aD, mD);
            let TD = [0, 0],
              vD = 1e4;
            for (const nD of kD) {
              const aD = (0, cD.D)(nD, DD, ED);
              aD < vD && (TD = nD, vD = aD)
            }
            return TD
          }
          getKClosestPointsWithWeights(DD, ED, aD) {
            const cD = this.getCellCoordFromGlobalCoord(DD, ED),
              mD = this.getCell(cD[0], cD[1]);
            return this._getPointsSurroundingCell(cD, mD), this._getClosestPointsForGeneratedCell(mD, DD, ED, aD)
          }
          getPointsAroundPoint(DD, ED) {
            const aD = this.getCellCoordFromGlobalCoord(DD, ED),
              cD = this.getCell(aD[0], aD[1]);
            return this._getPointsSurroundingCell(aD, cD)
          }
          _getPointsSurroundingCell(DD, ED) {
            if (!ED.surroundingPoints) {
              const kD = [...ED.points];
              for (let ED = DD[0] - 1; ED <= DD[0] + 1; ED++)
                for (let TD = DD[1] - 1; TD <= DD[1] + 1; TD++) cD = ED, mD = TD, ((aD = DD)[0] !== cD || aD[1] !== mD) && kD.push(...this.getCell(ED, TD).points);
              ED.surroundingPoints = kD
            }
            var aD, cD, mD;
            return ED.surroundingPoints
          }
          _getClosestPointsForGeneratedCell(DD, ED, aD, mD) {
            let kD = [0, 0],
              TD = 1e5;
            for (const sD of DD.surroundingPoints) {
              const DD = (0, cD.D)(sD, ED, aD);
              DD < TD && (kD = sD, TD = DD)
            }
            const vD = [{
              pt: kD,
              distDiffFromFirstPt: 0,
              weight: 0
            }];
            let nD = mD;
            for (let sD = 0; sD < DD.surroundingPoints.length; sD++) {
              const ID = DD.surroundingPoints[sD];
              if (ID[0] === kD[0] && ID[1] === kD[1]) continue;
              const uD = (0, cD.D)(ID, ED, aD) - TD;
              uD < mD && (vD.push({
                pt: ID,
                distDiffFromFirstPt: uD,
                weight: 0
              }), nD += mD - uD)
            }
            for (const cD of vD) cD.weight = (mD - cD.distDiffFromFirstPt) / nD;
            return vD
          }
          getCellCoordFromGlobalCoord(DD, ED) {
            return this._tempCellCoord[0] = Math.floor(DD / this.gridSize), this._tempCellCoord[1] = Math.floor(ED / this.gridSize), this._tempCellCoord
          }
          getCell(DD, ED) {
            if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === DD && this.mostRecentlyAccessedCell.coord[1] === ED) return this.mostRecentlyAccessedCell;
            const aD = this.cachedCells.get(DD, ED);
            if (aD) return this.mostRecentlyAccessedCell = aD, aD;
            const {
              points: cD,
              pointsSet: mD
            } = this.generateRandomPointsForCell(DD, ED), kD = {
              coord: [DD, ED],
              points: cD,
              pointsSet: mD,
              surroundingPoints: null
            };
            return this.cachedCells.set(DD, ED, kD), this.mostRecentlyAccessedCell = kD, kD
          }
          generateRandomPointsForCell(DD, ED) {
            const aD = DD * this.gridSize,
              cD = ED * this.gridSize;
            let mD;
            const nD = this.useJitteredGrid ? null : this.poissonCell(DD, ED, aD, cD),
              sD = null === nD ? null : this.backendPoints(nD, aD, cD);
            if (null !== sD) {
              mD = [];
              for (let DD = 0; DD + 1 < sD.length; DD += 2) mD.push([sD[DD], sD[DD + 1]])
            } else if (null !== nD) {
              const DD = new TD.f(nD.seed),
                ED = () => DD.next();
              let vD;
              const {
                shapeSize: sD,
                variable: ID
              } = nD;
              vD = null === ID ? new(kD())({
                shape: [sD, sD],
                minDistance: this.minDist,
                maxDistance: this.minDist,
                tries: 40
              }, ED) : new(kD())({
                shape: [sD, sD],
                minDistance: ID.min,
                maxDistance: ID.max,
                tries: 10,
                distanceFunction: DD => ID.Pv(DD[0], DD[1])
              }, ED);
              mD = vD.fill().map((DD => [Math.floor(aD + DD[0]), Math.floor(cD + DD[1])]))
            } else {
              const kD = new TD.f(`${DD}${ED}${this.seed}jitter`);
              mD = [];
              const vD = aD + this.gridSize,
                nD = cD + this.gridSize;
              for (let DD = aD; DD < vD; DD += this.minDist)
                for (let ED = cD; ED < nD; ED += this.minDist) {
                  const aD = DD + Math.floor(kD.next() * this.minDist),
                    cD = ED + Math.floor(kD.next() * this.minDist);
                  mD.push([aD, cD])
                }
            }
            let ID;
            if (this.useIsPoint) {
              ID = new Set;
              for (const DD of mD) ID.add((0, vD.d)(DD[0], DD[1]))
            }
            return {
              pointsSet: ID,
              points: this.useKthClosestPoint ? mD : null
            }
          }
          poissonCell(DD, ED, aD, cD) {
            const mD = `${DD}${ED}${this.seed}pts`,
              kD = this.gridSize - (this.customCellGap || this.minDist);
            if (null === this.variableDensitySettings) return {
              seed: mD,
              shapeSize: kD,
              variable: null
            };
            const {
              func: TD,
              min: vD,
              max: nD
            } = this.variableDensitySettings, sD = nD - vD;
            return {
              seed: mD,
              shapeSize: kD,
              variable: {
                min: vD,
                max: nD,
                Pv: (DD, ED) => (TD([DD + aD, ED + cD]) - vD) / sD
              }
            }
          }
          backendPoints(DD, ED, aD) {
            let {
              seed: cD,
              shapeSize: mD,
              variable: kD
            } = DD;
            const TD = this.backend;
            return null === TD ? null : null === kD ? TD.poissonCell(cD, ED, aD, mD, this.minDist) : TD.poissonCellVariable(cD, ED, aD, mD, kD.min, kD.max, kD.Pv)
          }
        }
      },
      67174: (DD, ED, aD) => {
        aD.r(ED), aD.d(ED, {
          WorldGenerator: () => Gc
        });
        var cD = aD(67057),
          mD = aD(67055),
          kD = aD(67121),
          TD = aD(67039),
          vD = aD(44034),
          nD = aD(433),
          sD = aD(4707);
        class ID {
          constructor(DD, ED, aD, cD) {
            this.Sy = DD, this.pointsGenerator = ED, this.seed = cD, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * aD / this.Sy) + 1
          }
          getChunkCoordFromGlobalCoord(DD, ED) {
            return this.tempChunkCoord[0] = Math.floor(DD / this.Sy), this.tempChunkCoord[1] = Math.floor(ED / this.Sy), this.tempChunkCoord
          }
          getSurroundingFeatures(DD, ED) {
            const aD = this.getChunkCoordFromGlobalCoord(DD, ED),
              cD = [];
            for (let mD = aD[0] - this.chunkSearchRadius; mD <= aD[0] + this.chunkSearchRadius; mD++)
              for (let DD = aD[1] - this.chunkSearchRadius; DD <= aD[1] + this.chunkSearchRadius; DD++) this.pointsGenerator.isPoint(mD, DD) && cD.push(this.getRandomPointInChunk(mD, DD));
            return cD
          }
          getRandomPointInChunk(DD, ED) {
            const aD = DD * this.Sy,
              cD = ED * this.Sy,
              mD = new sD.f(`${DD}|${ED}|${this.seed}`);
            return [aD + Math.floor(mD.next() * this.Sy), cD + Math.floor(mD.next() * this.Sy)]
          }
        }
        var uD = aD(67107),
          yD = aD(67060);
        class SD {
          constructor(DD, ED, aD, cD) {
            this.numCaveTypes = DD, this.caveTypeToBlockIds = ED, this.caveTypePrioritization = aD, this.Sy = cD
          }
        }
        class CD extends SD {
          constructor(DD, ED, aD, cD, mD) {
            super(DD, ED, aD, cD), this.data = mD
          }
          getOrGenerate(DD, ED, aD, cD) {
            return this.data.getOrGenerate(DD, ED, aD, cD)
          }
          viewJustInnerChunk() {
            return new FD(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.Sy, this.data.viewJustInnerChunk())
          }
        }
        class FD extends SD {
          constructor(DD, ED, aD, cD, mD) {
            super(DD, ED, aD, cD), this.data = mD
          }
          getOrGenerate(DD, ED, aD, cD) {
            return this.data.get(DD, ED, aD, cD)
          }
          int16DataAt(DD, ED) {
            var aD, cD, mD;
            return null !== (aD = null === (cD = (mD = this.data).int16DataAt) || void 0 === cD ? void 0 : cD.call(mD, DD, ED)) && void 0 !== aD ? aD : null
          }
        }

        function jD(DD) {
          const ED = DD.high - DD.low;
          return {
            low: DD.low,
            high: DD.high,
            midpoint: (DD.low + DD.high) / 2,
            width: ED,
            halfWidth: ED / 2
          }
        }
        const VD = new Float64Array(2 * nD.y * nD.y);
        class eD {
          constructor(DD, ED, aD, cD) {
            this.Sy = ED, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new AD(DD, ED, aD, cD), this.native = ED === nD.y && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, yD.V)(DD) : null
          }
          get nativeCaves() {
            return this.native
          }
          static isInCave(DD, ED, aD, cD) {
            for (let mD = 0; mD < cD.numCaveTypes; mD++) {
              const TD = cD.getOrGenerate(DD, aD, mD, kD.c.FloorY),
                vD = cD.getOrGenerate(DD, aD, mD, kD.c.CeilingY);
              if (TD <= ED && ED <= vD) return !0
            }
            return !1
          }
          static addCavesToChunk(DD, ED, aD, cD, mD, vD) {
            const nD = new sD.f(`caveBlocks${ED}|${aD}|${cD}`);
            for (let sD = ED; sD < ED + vD.Sy; sD++)
              for (let ID = cD; ID < cD + vD.Sy; ID++) {
                const uD = mD.get(sD, ID, kD.e.GroundHeight);
                for (const mD of vD.caveTypePrioritization) {
                  const yD = vD.getOrGenerate(sD, ID, mD, kD.c.FloorY);
                  if (yD === TD.p) continue;
                  const SD = vD.getOrGenerate(sD, ID, mD, kD.c.CeilingY),
                    CD = Math.min(SD + 1, aD + vD.Sy, uD + 1),
                    FD = vD.caveTypeToBlockIds[mD];
                  for (let mD = Math.max(yD, aD); mD < CD; mD++) {
                    const kD = "number" === typeof FD ? FD : FD.sample(nD);
                    DD.set(sD - ED, mD - aD, ID - cD, kD)
                  }
                }
              }
          }
          getCaveHeightmapVals(DD, ED, aD) {
            const mD = null === this.native ? null : eD.nativeChunk(this.native, DD, ED, aD);
            if (null !== mD) return this.getCaveHeightmapValsFromInner(DD, ED, aD, mD);
            const TD = new WD(this.caveMetadataForChunkCache, aD, this.Sy),
              {
                numCaveTypes: vD,
                caveTypeToBlockId: nD,
                caveTypePrioritization: sD
              } = this.caveMetadataForChunkCache,
              ID = cD.c.create(this.Sy, [DD, ED], vD, kD.c.NumFields, TD);
            return new CD(vD, nD, sD, this.Sy, ID)
          }
          getCaveHeightmapValsFromInner(DD, ED, aD, mD) {
            const TD = new WD(this.caveMetadataForChunkCache, aD, this.Sy),
              {
                numCaveTypes: vD,
                caveTypeToBlockId: nD,
                caveTypePrioritization: sD
              } = this.caveMetadataForChunkCache,
              ID = null === this.native ? TD : new bD(this.native, aD, TD),
              uD = cD.c.fromInner(mD, this.Sy, [DD, ED], vD, kD.c.NumFields, ID);
            return new CD(vD, nD, sD, this.Sy, uD)
          }
          static nativeChunk(DD, ED, aD, cD) {
            const mD = VD,
              TD = nD.y * nD.y;
            let vD = 0;
            for (let sD = ED; sD < ED + nD.y; sD++)
              for (let DD = aD; DD < aD + nD.y; DD++) mD[vD] = cD.getOrGenerate(sD, DD, kD.e.GroundHeight), mD[TD + vD] = cD.getOrGenerate(sD, DD, kD.e.CavesAllowedBelowY), vD++;
            return DD.chunk(ED, aD, mD)
          }
        }
        class bD {
          constructor(DD, ED, aD) {
            this.native = DD, this.heightmapVals = ED, this.js = aD
          }
          generateAndSet(DD, ED, aD) {
            const cD = this.heightmapVals.getOrGenerate(DD, ED, kD.e.GroundHeight),
              mD = this.heightmapVals.getOrGenerate(DD, ED, kD.e.CavesAllowedBelowY),
              TD = this.native.column(DD, ED, cD, mD);
            if (null !== TD)
              for (let vD = 0; vD < 16; vD++) aD.set(DD, ED, vD, kD.c.FloorY, TD[2 * vD]), aD.set(DD, ED, vD, kD.c.CeilingY, TD[2 * vD + 1]);
            else this.js.generateAndSet(DD, ED, aD)
          }
        }
        class WD {
          constructor(DD, ED, aD) {
            if (this.caveMetadataForChunkCache = DD, this.heightmapVals = ED, this.caveGeneratorsPerChunk = [], aD !== nD.y) throw new Error(`Cave generation is not supported for chunk sizes other than ${nD.y}`)
          }
          generateAndSet(DD, ED, aD) {
            const cD = (0, nD.U)(DD),
              mD = (0, nD.U)(ED);
            this.getOrCreateCaveGeneratorForChunk(cD, mD).generateAndSet(DD, ED, aD)
          }
          getOrCreateCaveGeneratorForChunk(DD, ED) {
            return void 0 === this.caveGeneratorsPerChunk[DD] && (this.caveGeneratorsPerChunk[DD] = []), void 0 === this.caveGeneratorsPerChunk[DD][ED] && (this.caveGeneratorsPerChunk[DD][ED] = this.caveMetadataForChunkCache.getOrCreateCaveGeneratorForChunk(DD, ED, this.heightmapVals)), this.caveGeneratorsPerChunk[DD][ED]
          }
        }
        class wD {
          constructor(DD, ED, aD, cD, mD, kD) {
            this.heightmapVals = DD, this.spaghettiCaveMetadataForChunk = ED, this.pitCaveMetadataForChunk = aD, this.ravineCaveMetadataForChunk = cD, this.sphereCaveMetadataForChunk = mD, this.numCaveTypes = kD
          }
          generateAndSet(DD, ED, aD) {
            this.setDefaultCaves(DD, ED, aD), this.generateAndSetSpaghettiCaves(DD, ED, aD), this.generateAndSetPitCaves(DD, ED, aD), this.generateAndSetRavineCaves(DD, ED, aD), this.generateAndSetSphereCaves(DD, ED, aD), this.removeCavesNearWater(DD, ED, aD)
          }
          setDefaultCaves(DD, ED, aD) {
            for (let cD = 0; cD < this.numCaveTypes; cD++) aD.set(DD, ED, cD, kD.c.FloorY, TD.p), aD.set(DD, ED, cD, kD.c.CeilingY, TD.p)
          }
          generateAndSetSpaghettiCaves(DD, ED, aD) {
            for (const cD of this.spaghettiCaveMetadataForChunk) {
              const mD = cD.caveEdgeNoiseGenerator.getOctaves(DD, ED);
              if (mD >= wD.SPAGHETTI_CAVE_EDGE_CUTOFF) continue;
              const vD = cD.caveHeightNoiseGenerator.getOctaves(DD, ED);
              if (vD === TD.e) continue;
              if (!(cD.caveHeightThreshold.low < vD && vD < cD.caveHeightThreshold.high)) continue;
              let nD;
              {
                let DD = 1 - Math.abs(vD - cD.caveHeightThreshold.midpoint) / cD.caveHeightThreshold.halfWidth;
                DD = Math.min(cD.caveHeightPercentageUpperBound, DD), nD = cD.caveHeightMax * DD
              }
              mD > 0 && (nD *= (wD.SPAGHETTI_CAVE_EDGE_CUTOFF - mD) / wD.SPAGHETTI_CAVE_EDGE_CUTOFF);
              const sD = cD.caveXZPerturbNoiseGenerator.getOctaves(DD, ED),
                ID = cD.caveXZPerturbNoiseGenerator.getOctaves(DD + 980, ED - 370),
                uD = cD.caveYPerturbNoiseGenerator.getOctaves(DD + sD, ED + ID),
                yD = Math.floor(cD.caveCentreY + uD - nD);
              let SD = Math.floor(cD.caveCentreY + uD + nD);
              SD + 1 === this.heightmapVals.getOrGenerate(DD, ED, kD.e.GroundHeight) && SD++, aD.set(DD, ED, cD.caveType, kD.c.FloorY, yD), aD.set(DD, ED, cD.caveType, kD.c.CeilingY, SD)
            }
          }
          generateAndSetPitCaves(DD, ED, aD) {
            for (const cD of this.pitCaveMetadataForChunk) {
              const mD = cD.pitMinX,
                TD = cD.pitMaxX,
                vD = cD.pitMinZ,
                nD = cD.pitMaxZ;
              if (DD < cD.reachMinX || DD > cD.reachMaxX || ED < cD.reachMinZ || ED > cD.reachMaxZ) continue;
              const sD = DD + cD.pitXZPerturbNoiseGenerator.getOctaves(DD, ED),
                ID = ED + cD.pitXZPerturbNoiseGenerator.getOctaves(DD + 430, ED - 330);
              if (sD < mD || sD > TD || ID < vD || ID > nD) continue;
              const uD = null === cD.pitHeightPerturbNoiseGenerator,
                yD = cD.pitFloorYPerturbNoiseGenerator.getOctaves(DD, ED),
                SD = uD ? 0 : cD.pitHeightPerturbNoiseGenerator.getOctaves(DD, ED);
              let CD = cD.pitFloorY + yD,
                FD = cD.pitFloorY + cD.pitHeight + SD;
              const jD = 4,
                VD = Math.min(sD - mD, TD - sD),
                eD = Math.min(ID - vD, nD - ID),
                bD = Math.min(VD, eD);
              if (bD < jD) {
                const aD = 1 - bD / jD;
                CD += (5 + cD.pitMidpointYPerturbNoiseGenerator.getOctaves(DD, ED)) * aD, uD || (FD -= (FD - CD) * aD)
              }
              CD = Math.floor(CD), FD = Math.floor(FD), (uD || FD + 1 === this.heightmapVals.getOrGenerate(DD, ED, kD.e.GroundHeight)) && FD++;
              let WD = cD.caveType;
              null !== cD.wallType && (VD <= .9 || eD <= .9) ? WD = cD.wallType : cD.pitCeilingThickness > 0 && (FD -= cD.pitCeilingThickness, aD.set(DD, ED, cD.ceilingType, kD.c.FloorY, FD), aD.set(DD, ED, cD.ceilingType, kD.c.CeilingY, FD + cD.pitCeilingThickness)), aD.set(DD, ED, WD, kD.c.FloorY, CD), aD.set(DD, ED, WD, kD.c.CeilingY, FD)
            }
          }
          generateAndSetRavineCaves(DD, ED, aD) {
            for (const mD of this.ravineCaveMetadataForChunk) {
              const TD = mD.ravineCentre,
                vD = mD.ravineWidth,
                nD = mD.ravineLength,
                sD = DD - TD[0],
                ID = ED - TD[1];
              if (sD * sD + ID * ID > mD.reachDistanceSquared) continue;
              if (Math.abs(sD * mD.axisNormalX + ID * mD.axisNormalZ) > mD.reachFromAxis) continue;
              const uD = DD + mD.ravineXZPerturbNoiseGenerator.getOctaves(DD, ED),
                yD = ED + mD.ravineXZPerturbNoiseGenerator.getOctaves(DD + 430, ED - 330),
                SD = (0, cD.D)(TD, uD, yD);
              if (SD > nD) continue;
              const CD = [uD, yD],
                FD = TD,
                jD = [TD[0] + mD.ravineDirection[0], TD[1] + mD.ravineDirection[1]],
                VD = (0, cD.v)(CD, FD, jD),
                eD = vD * (1 - SD / nD);
              if (VD > eD) continue;
              const bD = mD.ravineYPerturbNoiseGenerator.getOctaves(DD, ED);
              let WD = mD.ravineFloorY + bD,
                wD = mD.ravineFloorY + mD.ravineHeight + bD;
              const MD = 3,
                AD = eD - VD;
              if (AD < MD) {
                const DD = 1 - AD / MD;
                WD += mD.ravineHeight * DD
              }
              WD = Math.floor(WD), wD = Math.floor(wD), wD + 1 === this.heightmapVals.getOrGenerate(DD, ED, kD.e.GroundHeight) && wD++, aD.set(DD, ED, mD.caveType, kD.c.FloorY, WD), aD.set(DD, ED, mD.caveType, kD.c.CeilingY, wD)
            }
          }
          generateAndSetSphereCaves(DD, ED, aD) {
            for (const cD of this.sphereCaveMetadataForChunk) {
              const mD = DD - cD.sphereCentreX,
                TD = ED - cD.sphereCentreZ;
              if (mD * mD + TD * TD > cD.reachDistanceSquared) continue;
              const vD = DD + cD.sphereXZPerturbNoiseGenerator.getOctaves(DD, ED),
                nD = ED + cD.sphereXZPerturbNoiseGenerator.getOctaves(DD + 430, ED - 330),
                sD = cD.sphereCentreX - vD,
                ID = cD.sphereCentreZ - nD,
                uD = sD * sD + ID * ID;
              if (uD > cD.sphereRadiusSquared) continue;
              const yD = Math.sqrt(cD.sphereRadiusSquared - uD),
                SD = Math.floor(cD.sphereCentreY - yD);
              let CD = Math.floor(cD.sphereCentreY + yD);
              CD + 1 === this.heightmapVals.getOrGenerate(DD, ED, kD.e.GroundHeight) && CD++, aD.set(DD, ED, cD.caveType, kD.c.FloorY, SD), aD.set(DD, ED, cD.caveType, kD.c.CeilingY, CD)
            }
          }
          removeCavesNearWater(DD, ED, aD) {
            const cD = this.heightmapVals.getOrGenerate(DD, ED, kD.e.CavesAllowedBelowY);
            if (cD !== TD.n)
              for (let mD = 0; mD < this.numCaveTypes; mD++) {
                if (aD.get(DD, ED, mD, kD.c.CeilingY) <= cD) continue;
                aD.get(DD, ED, mD, kD.c.FloorY) <= cD ? aD.set(DD, ED, mD, kD.c.CeilingY, cD) : (aD.set(DD, ED, mD, kD.c.FloorY, TD.p), aD.set(DD, ED, mD, kD.c.CeilingY, TD.p))
              }
          }
        }
        wD.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
        const MD = new uD.b("cave chunk metadata", 100, 6e4);
        class AD {
          constructor(DD, ED, aD, kD) {
            this.seed = DD, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCache = MD.partition();
            let TD = 0;
            const vD = [],
              uD = [];
            {
              const {
                spaghettiCaveMetadata: ED,
                nextCaveType: aD
              } = function(DD, ED) {
                const aD = {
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
                  mD = [...[{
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
                  }].map((DD => ({
                    ...aD,
                    ...DD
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
                  kD = [];
                for (let TD = 0; TD < mD.length; TD++) {
                  const aD = mD[TD];
                  let vD = 0;
                  for (const DD of aD.caveYPerturbNoiseParams) vD += DD.amplitude;
                  for (let mD = 0; mD < aD.count; mD++) kD.push({
                    caveType: ED++,
                    caveEdgeNoiseGenerator: new cD.g(aD.caveEdgeNoiseParams, `${DD}CaveCutoff${TD}${mD}`),
                    caveHeightNoiseGenerator: new cD.j(aD.caveHeightNoiseParams, aD.caveHeightNoiseThresholdParams, `${DD}Cave${TD}${mD}`),
                    caveHeightThreshold: jD(aD.caveHeightNoiseThresholdParams),
                    caveHeightMax: aD.caveHeightMax,
                    caveHeightPercentageUpperBound: aD.caveHeightPercentageUpperBound,
                    caveXZPerturbNoiseGenerator: new cD.g(aD.caveXZPerturbNoiseParams, `${DD}CaveHeightPerturb${TD}${mD}`),
                    caveYPerturbNoiseGenerator: new cD.g(aD.caveYPerturbNoiseParams, `${DD}CaveHeightNoise${TD}${mD}`),
                    caveCentreY: aD.caveCentreYMin + vD
                  })
                }
                return {
                  spaghettiCaveMetadata: kD,
                  nextCaveType: ED
                }
              }(DD, TD);
              this.spaghettiCaveMetadata = ED, TD = aD
            } {
              const {
                pitCaveMetadata: yD,
                nextCaveType: SD
              } = function(DD, ED, aD, kD, TD, vD, uD) {
                const yD = [{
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
                    fillBlockId: (0, nD.G)(kD, aD),
                    wallBlockIds: new sD.d([{
                      value: aD.Stone.id,
                      weight: 3
                    }, {
                      value: aD["Compressed Messy Stone"].id,
                      weight: 5
                    }, {
                      value: aD.Magma.id,
                      weight: 1
                    }]),
                    ceilingParams: {
                      blockIds: 0,
                      minThickness: 2,
                      maxThickness: 5
                    },
                    numChunksBetweenPits: 2
                  }],
                  SD = [];
                for (const nD of yD) {
                  let aD = 0;
                  for (const DD of nD.pitXZPerturbNoiseParams) aD += DD.amplitude;
                  for (let kD = 0; kD < nD.count; kD++) {
                    const kD = SD.length,
                      yD = new cD.g(nD.pitXZPerturbNoiseParams, `${DD}DistPitPerturb${kD}`),
                      CD = `${DD}PitGen${kD}`,
                      FD = new mD.d("cavePit", nD.numChunksBetweenPits, !0, !1, CD, 100, ED),
                      jD = new ID(ED, FD, nD.pitMaxWidth + 2 * aD, CD);
                    console.assert(jD.chunkSearchRadius <= nD.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${jD.chunkSearchRadius} ${nD.numChunksBetweenPits/2}`);
                    const VD = new sD.h(nD.pitMinWidth, nD.pitMaxWidth),
                      eD = new sD.h(nD.pitMinFloorY, nD.pitMaxFloorY),
                      bD = new sD.h(nD.pitMinHeight, nD.pitMaxHeight),
                      WD = new cD.g(nD.pitFloorYPerturbNoiseParams, `${DD}yPitPerturb${kD}`);
                    let wD = null;
                    null !== nD.pitHeightPerturbNoiseParams && (wD = new cD.g(nD.pitHeightPerturbNoiseParams, `${DD}heightPitPerturb${kD}`));
                    const MD = new cD.g(nD.pitMidpointNoiseParams, `${DD}edgesPitPerturb${kD}`),
                      AD = TD++;
                    vD[AD] = nD.fillBlockId;
                    let PD = null;
                    null !== nD.wallBlockIds && (PD = TD++, vD[PD] = nD.wallBlockIds);
                    let ND = null,
                      GD = null;
                    null !== nD.ceilingParams && (ND = TD++, GD = new sD.h(nD.ceilingParams.minThickness, nD.ceilingParams.maxThickness), vD[ND] = nD.ceilingParams.blockIds), void 0 !== nD.priority && (uD[AD] = nD.priority, null !== PD && (uD[PD] = nD.priority), null !== ND && (uD[ND] = nD.priority)), SD.push({
                      caveType: AD,
                      wallType: PD,
                      ceilingType: ND,
                      pitCeilingThicknessDistribution: GD,
                      pitPointGenerator: jD,
                      pitXZPerturbNoiseGenerator: yD,
                      pitWidthDistribution: VD,
                      pitLengthDistribution: VD,
                      pitFloorYDistribution: eD,
                      pitHeightDistribution: bD,
                      pitFloorYPerturbNoiseGenerator: WD,
                      pitHeightPerturbNoiseGenerator: wD,
                      pitMidpointYPerturbNoiseGenerator: MD
                    })
                  }
                }
                return {
                  pitCaveMetadata: SD,
                  nextCaveType: TD
                }
              }(DD, ED, aD, kD, TD, vD, uD);
              this.pitCaveMetadata = yD, TD = SD
            } {
              const {
                ravineCaveMetadata: aD,
                nextCaveType: kD
              } = function(DD, ED, aD) {
                const kD = {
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
                  TD = [];
                for (let vD = 0; vD < kD.count; vD++) {
                  const nD = kD,
                    uD = new cD.g(nD.ravineXZPerturbNoiseParams, `${DD}DistRavPerturb${vD}`);
                  let yD = 0;
                  for (const DD of nD.ravineXZPerturbNoiseParams) yD += DD.amplitude;
                  const SD = new cD.g(nD.ravineYPerturbNoiseParams, `${DD}yRavinePerturb${vD}`),
                    CD = `${DD}RavineGen${vD}`,
                    FD = new mD.d("caveRav", nD.numChunksBetweenRavines, !0, !1, CD, 100, ED),
                    jD = new ID(ED, FD, Math.max(nD.ravineMaxLength, nD.ravineMaxWidth) + 2 * yD, CD);
                  console.assert(jD.chunkSearchRadius <= nD.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${jD.chunkSearchRadius} ${nD.numChunksBetweenRavines/2}`);
                  const VD = new sD.h(nD.ravineMinWidth, nD.ravineMaxWidth),
                    eD = new sD.h(nD.ravineMinLength, nD.ravineMaxLength),
                    bD = new sD.h(nD.ravineMinFloorY, nD.ravineMaxFloorY, !0),
                    WD = new sD.h(nD.ravineMinHeight, nD.ravineMaxHeight),
                    wD = new sD.j(-1, 1);
                  TD.push({
                    caveType: aD++,
                    ravinePointGenerator: jD,
                    ravineXZPerturbNoiseGenerator: uD,
                    ravineYPerturbNoiseGenerator: SD,
                    ravineWidthDistribution: VD,
                    ravineLengthDistribution: eD,
                    ravineFloorYDistribution: bD,
                    ravineHeightDistribution: WD,
                    ravineXZDirectionDistribution: wD
                  })
                }
                return {
                  ravineCaveMetadata: TD,
                  nextCaveType: aD
                }
              }(DD, ED, TD);
              this.ravineCaveMetadata = aD, TD = kD
            } {
              const {
                sphereCaveMetadata: aD,
                nextCaveType: kD
              } = function(DD, ED, aD) {
                const kD = {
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
                  TD = [];
                for (let vD = 0; vD < kD.count; vD++) {
                  const nD = kD,
                    uD = new cD.g(nD.sphereXZPerturbNoiseParams, `${DD}DistSpherePerturb${vD}`);
                  let yD = 0;
                  for (const DD of nD.sphereXZPerturbNoiseParams) yD += DD.amplitude;
                  const SD = `${DD}SphereGen${vD}`,
                    CD = new mD.d("caveSph", nD.numChunksBetweenSpheres, !0, !1, SD, 100, ED),
                    FD = new ID(ED, CD, 2 * (nD.sphereMaxRadius + yD), SD);
                  console.assert(FD.chunkSearchRadius <= nD.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${FD.chunkSearchRadius} ${nD.numChunksBetweenSpheres/2}`);
                  const jD = new sD.h(nD.sphereMinRadius, nD.sphereMaxRadius, !0),
                    VD = new sD.h(nD.sphereMinCentreY, nD.sphereMaxCentreY);
                  TD.push({
                    caveType: aD,
                    spherePointGenerator: FD,
                    sphereXZPerturbNoiseGenerator: uD,
                    sphereRadiusDistribution: jD,
                    sphereCentreYDistribution: VD
                  })
                }
                return {
                  sphereCaveMetadata: TD,
                  nextCaveType: aD
                }
              }(DD, ED, TD);
              this.sphereCaveMetadata = aD, TD = kD
            }
            this.numCaveTypes = TD;
            for (let cD = 0; cD < this.numCaveTypes; cD++) void 0 === vD[cD] && (vD[cD] = 0), void 0 === uD[cD] && (uD[cD] = 0);
            this.caveTypeToBlockId = vD, this.caveTypePrioritization = uD.map(((DD, ED) => ({
              caveType: ED,
              priority: DD
            }))).sort(((DD, ED) => DD.priority - ED.priority)).map((DD => {
              let {
                caveType: ED
              } = DD;
              return ED
            }))
          }
          getOrCreateCaveGeneratorForChunk(DD, ED, aD) {
            const cD = this.getOrBuildCaveMetadataForChunk(DD, ED);
            return new wD(aD, cD.spaghettiCaveMetadataForChunk, cD.pitCaveMetadataForChunk, cD.ravineCaveMetadataForChunk, cD.sphereCaveMetadataForChunk, this.numCaveTypes)
          }
          getOrBuildCaveMetadataForChunk(DD, ED) {
            const aD = this.perChunkCache.get(DD, ED);
            if (!(0, nD.L)(aD)) return aD;
            const cD = [(0, nD.u)(DD), (0, nD.u)(ED)],
              mD = {
                spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
                pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(cD),
                ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(cD),
                sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(cD)
              };
            return this.perChunkCache.set(DD, ED, mD), mD
          }
          buildPitCaveMetadataForChunk(DD) {
            const ED = [];
            for (let mD = 0; mD < this.pitCaveMetadata.length; mD++) {
              const kD = this.pitCaveMetadata[mD],
                TD = kD.pitPointGenerator.getSurroundingFeatures(DD[0], DD[1]);
              for (const DD of TD) {
                var aD, cD;
                const TD = DD[0],
                  vD = DD[1],
                  nD = new sD.f(`pit${TD}|${vD}|${mD}${this.seed}`),
                  ID = kD.pitWidthDistribution.sample(nD) >> 1,
                  uD = kD.pitLengthDistribution.sample(nD) >> 1,
                  yD = TD - ID,
                  SD = TD + ID,
                  CD = vD - uD,
                  FD = vD + uD,
                  jD = kD.pitXZPerturbNoiseGenerator.maxMagnitude(),
                  VD = kD.pitFloorYDistribution.sample(nD),
                  eD = kD.pitHeightDistribution.sample(nD),
                  bD = null !== (aD = null === (cD = kD.pitCeilingThicknessDistribution) || void 0 === cD ? void 0 : cD.sample(nD)) && void 0 !== aD ? aD : 0;
                ED.push({
                  caveType: kD.caveType,
                  wallType: kD.wallType,
                  ceilingType: kD.ceilingType,
                  pitCeilingThickness: bD,
                  pitMinX: yD,
                  pitMaxX: SD,
                  pitMinZ: CD,
                  pitMaxZ: FD,
                  reachMinX: yD - jD,
                  reachMaxX: SD + jD,
                  reachMinZ: CD - jD,
                  reachMaxZ: FD + jD,
                  pitFloorY: VD,
                  pitHeight: eD,
                  pitXZPerturbNoiseGenerator: kD.pitXZPerturbNoiseGenerator,
                  pitFloorYPerturbNoiseGenerator: kD.pitFloorYPerturbNoiseGenerator,
                  pitHeightPerturbNoiseGenerator: kD.pitHeightPerturbNoiseGenerator,
                  pitMidpointYPerturbNoiseGenerator: kD.pitMidpointYPerturbNoiseGenerator
                })
              }
            }
            return ED
          }
          buildRavineCaveMetadataForChunk(DD) {
            const ED = [];
            for (let aD = 0; aD < this.ravineCaveMetadata.length; aD++) {
              const mD = this.ravineCaveMetadata[aD],
                kD = mD.ravinePointGenerator.getSurroundingFeatures(DD[0], DD[1]);
              for (const DD of kD) {
                const kD = DD[0],
                  TD = DD[1],
                  vD = new sD.f(`rav${kD}|${TD}|${aD}${this.seed}`),
                  nD = mD.ravineWidthDistribution.sample(vD),
                  ID = mD.ravineLengthDistribution.sample(vD),
                  uD = mD.ravineFloorYDistribution.sample(vD),
                  yD = mD.ravineHeightDistribution.sample(vD),
                  SD = [mD.ravineXZDirectionDistribution.sample(vD), mD.ravineXZDirectionDistribution.sample(vD)];
                (0, cD.C)(SD);
                const CD = Math.SQRT2 * mD.ravineXZPerturbNoiseGenerator.maxMagnitude(),
                  FD = ID + CD,
                  jD = Math.hypot(SD[0], SD[1]);
                ED.push({
                  caveType: mD.caveType,
                  ravineCentre: DD,
                  ravineWidth: nD,
                  ravineLength: ID,
                  ravineFloorY: uD,
                  ravineHeight: yD,
                  ravineDirection: SD,
                  reachDistanceSquared: FD * FD,
                  axisNormalX: -SD[1] / jD,
                  axisNormalZ: SD[0] / jD,
                  reachFromAxis: Math.max(nD, 0) + CD,
                  ravineXZPerturbNoiseGenerator: mD.ravineXZPerturbNoiseGenerator,
                  ravineYPerturbNoiseGenerator: mD.ravineYPerturbNoiseGenerator
                })
              }
            }
            return ED
          }
          buildSphereCaveMetadataForChunk(DD) {
            const ED = [];
            for (let aD = 0; aD < this.sphereCaveMetadata.length; aD++) {
              const cD = this.sphereCaveMetadata[aD],
                mD = cD.spherePointGenerator.getSurroundingFeatures(DD[0], DD[1]);
              for (const DD of mD) {
                const mD = DD[0],
                  kD = DD[1],
                  TD = new sD.f(`sph${mD}|${kD}|${aD}${this.seed}`),
                  vD = cD.sphereRadiusDistribution.sample(TD),
                  nD = vD * vD,
                  ID = cD.sphereCentreYDistribution.sample(TD),
                  uD = vD + Math.SQRT2 * cD.sphereXZPerturbNoiseGenerator.maxMagnitude();
                ED.push({
                  caveType: cD.caveType,
                  sphereRadiusSquared: nD,
                  sphereCentreX: mD,
                  sphereCentreY: ID,
                  sphereCentreZ: kD,
                  reachDistanceSquared: uD * uD,
                  sphereXZPerturbNoiseGenerator: cD.sphereXZPerturbNoiseGenerator
                })
              }
            }
            return ED
          }
        }
        var PD = aD(402),
          ND = aD(67135);
        class GD {
          constructor(DD) {
            this.itemMetadata = DD
          }
          getPossibleEnchantmentsForItem(DD) {
            var ED, aD;
            if (!Object.hasOwn(this.itemMetadata, DD)) return [];
            const cD = this.itemMetadata[DD].name;
            return null !== (ED = null !== (aD = tD[cD]) && void 0 !== aD ? aD : tD[cD.slice(cD.lastIndexOf(" ") + 1)]) && void 0 !== ED ? ED : []
          }
          chooseRandomEnchantmentAttributes(DD, ED, aD, cD) {
            const mD = [...aD],
              kD = {
                enchantments: {},
                enchantmentTier: ED,
                id: cD
              },
              TD = KD[ED];
            for (let nD = 0; nD < TD; nD++) {
              var vD;
              if (0 === mD.length) {
                console.warn("Ran out of enchantments to choose from");
                break
              }
              const {
                enchantments: ED
              } = kD, aD = mD[Math.floor(DD.next() * mD.length)];
              ED[aD] = (null !== (vD = ED[aD]) && void 0 !== vD ? vD : 0) + 1, ED[aD] >= HD && mD.splice(mD.indexOf(aD), 1)
            }
            return kD
          }
        }
        const tD = {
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
          KD = {
            "Tier 1": 1,
            "Tier 2": 2,
            "Tier 3": 3,
            "Tier 4": 4,
            "Tier 5": 5
          },
          HD = 3;
        const QD = [0, 90, 180, 270],
          rD = /^(meta\|rot\d)\|([lrud]+)$/,
          qD = "nesw",
          BD = /^meta\|([nesw]*)\|?(Stacked)?$/,
          JD = ["nx", "px", "ny", "py", "nz", "pz"],
          RD = [
            [-1, 0, 0],
            [1, 0, 0],
            [0, -1, 0],
            [0, 1, 0],
            [0, 0, -1],
            [0, 0, 1]
          ],
          XD = /^meta\|conn\|([a-z_]+)$/;

        function oD(DD, ED, aD) {
          const cD = new Set(DD.split("_").map((DD => {
            const [cD, mD, kD] = RD[JD.indexOf(DD)];
            let [TD, vD] = [cD, kD];
            aD && ([TD, vD] = [vD, TD]);
            for (let aD = 0; aD < ED; aD++)[TD, vD] = [-vD, TD];
            return RD.findIndex((DD => DD[0] === TD && DD[1] === mD && DD[2] === vD))
          })));
          return JD.filter(((DD, ED) => cD.has(ED))).join("_")
        }
        const LD = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
          xD = /(?:^| )Glass Pane$/,
          iD = /^Patterned .+ Glass Pane$/,
          zD = /^meta\|([xz])(?:\|([a-z_]+))?$/,
          fD = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
          lD = {
            x: "ny_py_nz_pz",
            z: "nx_px_ny_py"
          };

        function hD(DD) {
          const ED = DD.split("_").filter((DD => !DD.endsWith("y")));
          return 2 !== ED.length ? void 0 : ED[0][0] === ED[1][0] ? "z" : "x"
        }
        const YD = function(DD) {
          const ED = new WeakMap;
          return (aD, cD) => {
            let mD = ED.get(aD);
            return void 0 === mD && (mD = DD(aD, cD), ED.set(aD, mD)), mD
          }
        }((DD => new UD(DD)));
        class UD {
          constructor(DD) {
            this.blockMetadata = DD, this.blockIdMappings = new Map, this.maxBlockId = void 0;
            const ED = new Set(Object.keys(DD).map((ED => DD[ED].id)));
            ED.add(0), this.maxBlockId = Math.max(...ED)
          }
          static
          for (DD) {
            return YD(DD)
          }
          getBlockIdMapping(DD, ED) {
            const aD = this.getBlockIdMappingKey(DD, ED);
            let cD = this.blockIdMappings.get(aD);
            return void 0 === cD && QD.includes(DD) && (cD = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, DD, ED), this.blockIdMappings.set(aD, cD)), cD
          }
          turnBlockId(DD, ED, aD) {
            return this.mapBlockId(this.blockMetadata[DD], ED, this.getRotationMapping(ED, aD), aD)
          }
          getBlockIdMappingKey(DD, ED) {
            return `r${DD}|m${Number(ED)}`
          }
          createBlockIdMapping(DD, ED, aD, cD) {
            const mD = new Uint16Array(ED + 1),
              kD = this.getRotationMapping(aD, cD);
            for (const TD in DD) {
              const ED = DD[TD];
              mD[ED.id] = this.mapBlockId(ED, aD, kD, cD)
            }
            return mD
          }
          getRotationMapping(DD, ED) {
            const aD = Math.round(DD / 90),
              cD = new Uint8Array(4);
            for (let mD = 0; mD < 4; mD++) cD[mD] = (4 + mD - aD) % 4;
            if (ED) {
              let DD = cD[0];
              cD[0] = cD[1], cD[1] = DD, DD = cD[2], cD[2] = cD[3], cD[3] = DD
            }
            return cD
          }
          mapBlockId(DD, ED, aD, cD) {
            var mD, kD, TD, vD;
            const {
              blockMetadata: nD
            } = this, sD = Math.round(ED / 90), {
              id: ID,
              meta: uD
            } = DD, {
              rot: yD,
              rootName: SD,
              metaStr: CD
            } = uD;
            let FD;
            const [, jD, VD] = null !== (mD = BD.exec(CD)) && void 0 !== mD ? mD : [], eD = !0 === (null === (kD = nD[SD]) || void 0 === kD ? void 0 : kD.connectedTexture) ? null === (TD = XD.exec(CD)) || void 0 === TD ? void 0 : TD[1] : void 0, bD = !0 === (null === (vD = nD[SD]) || void 0 === vD ? void 0 : vD.connectedTexture) ? LD.exec(CD) : null;
            if (null !== bD) {
              var WD, wD, MD;
              const [, DD, mD] = bD, kD = `${SD}|${DD}`, TD = nD[SD], vD = null !== (WD = nD[kD]) && void 0 !== WD ? WD : TD.rootMetaDesc === kD ? TD : void 0, uD = void 0 === vD ? void 0 : nD[this.mapBlockId(vD, ED, aD, cD)], yD = null === uD || void 0 === uD ? void 0 : uD.name;
              FD = null !== (wD = null === (MD = nD[`${void 0===yD||yD.includes("|meta|")?yD:`${yD}|meta|rot1`}|conn|${oD(mD,sD,cD)}`]) || void 0 === MD ? void 0 : MD.id) && void 0 !== wD ? wD : ID
            } else if (xD.test(SD)) {
              var AD, PD;
              FD = null !== (AD = null === (PD = nD[function(DD, ED, aD, cD) {
                var mD, kD;
                const TD = DD => (Number(cD) + aD) % 2 === 0 ? DD : "x" === DD ? "z" : "x",
                  [, vD, nD] = null !== (mD = fD.exec(ED)) && void 0 !== mD ? mD : [];
                if (void 0 !== vD) {
                  const ED = oD(vD, aD, cD),
                    mD = null !== nD && void 0 !== nD ? nD : hD(vD),
                    kD = mD && TD(mD);
                  return `${DD}|meta|arms|${ED}${kD===hD(ED)?"":`|${kD}`}`
                }
                const [, sD = "z", ID] = null !== (kD = zD.exec(ED)) && void 0 !== kD ? kD : [], uD = TD(sD);
                if (iD.test(DD)) return "z" === uD ? DD : `${DD}|meta|x`;
                const yD = null !== ID && void 0 !== ID ? ID : lD[sD],
                  SD = "none" === yD ? "" : oD(yD, aD, cD);
                return "z" === uD && SD === lD.z ? DD : `${DD}|meta|${uD}|${""===SD?"none":SD}`
              }(SD, CD, sD, cD)]) || void 0 === PD ? void 0 : PD.id) && void 0 !== AD ? AD : ID
            } else if (void 0 !== eD) {
              var ND, GD;
              FD = null !== (ND = null === (GD = nD[`${SD}|meta|conn|${oD(eD,sD,cD)}`]) || void 0 === GD ? void 0 : GD.id) && void 0 !== ND ? ND : ID
            } else if (void 0 !== jD) {
              var tD, KD;
              FD = null !== (tD = null === (KD = nD[`${SD}|meta|${[qD.split("").filter(((DD,ED)=>jD.split("").some((DD=>{const aD=qD.indexOf(DD);return((cD?3-aD:aD)+sD)%4===ED})))).join(""),VD].filter(Boolean).join("|")}`]) || void 0 === KD ? void 0 : KD.id) && void 0 !== tD ? tD : ID
            } else if (null === yD) FD = ID;
            else {
              var HD, QD, JD;
              const DD = aD[yD - 1] + 1;
              let ED = CD.replace(`rot${yD}`, `rot${DD}`);
              cD && uD.stairsCorner && (ED = ED.replace(/(Left|Right)$/, (DD => "Left" === DD ? "Right" : "Left"))), cD && "Chest" === SD && (ED = ED.replace(/\|(left|right)$/, ((DD, ED) => "left" === ED ? "|right" : "|left"))), cD && "door" === (null === (HD = nD[SD]) || void 0 === HD ? void 0 : HD.model) && (ED = ED.endsWith("|right") ? ED.slice(0, -6) : `${ED}|right`);
              const mD = rD.exec(ED);
              if (cD && null !== mD) {
                const DD = "lrud".split("").filter((DD => mD[2].includes("l" === DD ? "r" : "r" === DD ? "l" : DD)));
                ED = `${mD[1]}|${DD.join("")}`
              }
              const kD = `${SD}|${ED}`;
              if (FD = null !== (QD = null === (JD = nD[kD]) || void 0 === JD ? void 0 : JD.id) && void 0 !== QD ? QD : null, null === FD) {
                const DD = nD[SD];
                FD = DD.rootMetaDesc === kD ? DD.id : ID
              }
            }
            return FD
          }
        }
        var pD = aD(67020),
          gD = aD.n(pD);
        let ZD = (DD, ED, aD) => {
            let cD = (2 << Math.log(DD.length - 1) / Math.LN2) - 1,
              mD = -~(1.6 * cD * ED / DD.length);
            return function() {
              let kD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ED,
                TD = "";
              for (;;) {
                let ED = aD(mD),
                  vD = 0 | mD;
                for (; vD--;)
                  if (TD += DD[ED[vD] & cD] || "", TD.length === kD) return TD
              }
            }
          },
          OD = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
        var dD = aD(67151),
          DE = aD(67046),
          EE = aD(67166);
        const aE = [0, -1, 0],
          cE = [0, 1, 0],
          mE = [-1, 0, 0],
          kE = [1, 0, 0],
          TE = [0, 0, -1],
          vE = [0, 0, 1];

        function nE(DD, ED) {
          const {
            KE: aD,
            RE: cD,
            shallowClusterY: mD,
            deepClusterY: kD
          } = DD;
          if (void 0 === cD || void 0 === mD || void 0 === kD) return aD;
          return aD + (cD - aD) * Math.max(0, Math.min(1, (mD - ED) / (mD - kD)))
        }

        function sE(DD, ED, aD) {
          const cD = [];
          return aD.NE && cD.push({
            offset: aE,
            Ln: DD[ED].id
          }), aD.GE && cD.push({
            offset: mE,
            Ln: DD[`${ED}|meta|rot2|side`].id
          }, {
            offset: kE,
            Ln: DD[`${ED}|meta|rot4|side`].id
          }, {
            offset: TE,
            Ln: DD[`${ED}|meta|rot1|side`].id
          }, {
            offset: vE,
            Ln: DD[`${ED}|meta|rot3|side`].id
          }), aD.tE && cD.push({
            offset: cE,
            Ln: DD[`${ED}|meta|rot1|top`].id
          }), cD
        }

        function IE(DD, ED) {
          return null === ED ? function(DD) {
            return [{
              seedPrefix: "crystal",
              anchorOptions: sE(DD, "Crystal", {
                NE: !0,
                GE: !0,
                tE: !0
              }),
              clusterBoxSize: 4,
              QE: .8,
              rE: 0,
              KE: .12,
              RE: .25,
              shallowClusterY: -20,
              deepClusterY: -85
            }, {
              seedPrefix: "mushroom",
              anchorOptions: sE(DD, "Glowing Mushroom", {
                NE: !0,
                GE: !0,
                tE: !1
              }),
              clusterBoxSize: 4,
              QE: .7,
              rE: 2,
              KE: .58
            }]
          }(DD) : ED.map((ED => function(DD, ED) {
            const aD = ED.qE;
            return {
              seedPrefix: ED.blockName,
              anchorOptions: sE(DD, ED.blockName, {
                NE: ED.NE,
                GE: ED.GE,
                tE: ED.tE
              }),
              clusterBoxSize: 4,
              QE: ED.QE,
              rE: ED.rE,
              KE: ED.KE,
              RE: null === aD || void 0 === aD ? void 0 : aD.RE,
              shallowClusterY: null === aD || void 0 === aD ? void 0 : aD.XE,
              deepClusterY: null === aD || void 0 === aD ? void 0 : aD.oE
            }
          }(DD, ED)))
        }

        function uE(DD, ED, aD, cD, mD) {
          for (let vD = 0; vD < aD.numCaveTypes; vD++) {
            if (cD && 0 !== aD.caveTypeToBlockIds[vD]) continue;
            const nD = aD.getOrGenerate(DD, ED, vD, kD.c.FloorY);
            if (nD === TD.p) continue;
            SE(mD, nD, aD.getOrGenerate(DD, ED, vD, kD.c.CeilingY))
          }
        }

        function yE(DD, ED, aD, cD) {
          const mD = [];
          return uE(DD, ED, aD, cD, mD), mD
        }

        function SE(DD, ED, aD) {
          let cD = 0;
          for (; cD < DD.length;) {
            const mD = DD[cD];
            if (ED > mD.ceilingY) break;
            aD < mD.floorY ? cD++ : (ED = Math.min(mD.floorY, ED), aD = Math.max(mD.ceilingY, aD), DD.splice(cD, 1))
          }
          DD.splice(cD, 0, {
            floorY: ED,
            ceilingY: aD
          })
        }
        class CE {
          constructor(DD) {
            this.caveHeightmapVals = DD
          }
          generate(DD, ED) {
            return yE(DD, ED, this.caveHeightmapVals, !1)
          }
        }
        class FE {
          constructor(DD, ED, aD, cD) {
            this.caveHeightmapVals = DD, this.heightmapVals = ED, this.surfaceMargin = aD, this.minCaveHeight = cD
          }
          generate(DD, ED) {
            const aD = yE(DD, ED, this.caveHeightmapVals, !0);
            if (0 === aD.length) return aD;
            const cD = this.heightmapVals.getOrGenerate(DD, ED, kD.e.GroundHeight) - this.surfaceMargin,
              {
                minCaveHeight: mD
              } = this,
              TD = [];
            for (const kD of aD) {
              const DD = Math.min(kD.ceilingY, cD);
              DD - kD.floorY + 1 < mD || TD.push(DD === kD.ceilingY ? kD : {
                floorY: kD.floorY,
                ceilingY: DD
              })
            }
            return TD
          }
        }
        class jE {
          constructor(DD, ED, aD, mD) {
            this.heightmapVals = DD, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new cD.k(new CE(ED)), this.decoratableCavesCache = new cD.k(new FE(ED, DD, aD, mD))
          }
          getAllCaves(DD, ED) {
            return this.allCavesCache.getOrGenerate(DD, ED)
          }
          getGroundHeight(DD, ED) {
            return this.heightmapVals.getOrGenerate(DD, ED, kD.e.GroundHeight)
          }
          getDecoratableCaves(DD, ED) {
            return this.decoratableCavesCache.getOrGenerate(DD, ED)
          }
        }

        function VE(DD, ED, aD, cD) {
          if (ED > cD.getGroundHeight(DD, aD)) return !1;
          const mD = cD.getAllCaves(DD, aD);
          for (const kD of mD)
            if (ED >= kD.floorY && ED <= kD.ceilingY) return !1;
          return !0
        }

        function eE(DD, ED, aD, cD, mD, kD) {
          let TD = null;
          const vD = [];
          for (const nD of cD) {
            VE(DD + nD.offset[0], ED + nD.offset[1], aD + nD.offset[2], kD) && (nD.offset === aE ? TD = nD : vD.push(nD))
          }
          return null !== TD ? TD : 0 === vD.length ? null : vD[Math.floor(mD * vD.length)]
        }
        class bE {
          constructor(DD, ED, aD) {
            let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            this.Sy = ED, this.seed = aD, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
            const kD = IE(DD, cD);
            let TD = 0,
              vD = 0;
            for (const mD of kD) {
              var nD;
              if (!Number.isInteger(mD.clusterBoxSize) || mD.clusterBoxSize < 2 || mD.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${mD.seedPrefix}" has invalid clusterBoxSize (${mD.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs at least one cell per axis).`);
              const DD = mD.clusterBoxSize >> 1;
              DD > TD && (TD = DD), vD += Math.max(mD.KE, null !== (nD = mD.RE) && void 0 !== nD ? nD : mD.KE)
            }
            if (vD > 1) throw new Error(`Cave decoration cluster chances sum to ${vD} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
            this.pointsGen = new mD.d("caveDeco", 10, !1, !0, aD, 4, ED, null, !0), this.pointsGen.assertReachableFromChunkCentre(ED, TD), this.configs = kD, this.maxHalfBox = TD
          }
          getDecorationsForChunkColumn(DD, ED, aD, cD) {
            const mD = [],
              kD = this.Sy,
              TD = DD + kD,
              vD = ED + kD,
              nD = new jE(aD, cD, 4, 3),
              sD = DD + (kD >> 1),
              ID = ED + (kD >> 1),
              uD = this.pointsGen.getPointsAroundPoint(sD, ID),
              yD = this.maxHalfBox;
            for (const SD of uD) {
              const aD = SD[0],
                cD = SD[1];
              aD + yD <= DD || aD - yD >= TD || cD + yD <= ED || cD - yD >= vD || this.collectClusterPlacements(aD, cD, DD, TD, ED, vD, nD, mD)
            }
            return mD
          }
          static addCaveDecorationsToChunk(DD, ED, aD, cD, mD, kD) {
            const TD = aD + mD;
            for (const vD of kD) vD.y >= aD && vD.y < TD && DD.set(vD.x - ED, vD.y - aD, vD.z - cD, vD.Ln)
          }
          collectClusterPlacements(DD, ED, aD, cD, mD, kD, TD, vD) {
            const nD = TD.getDecoratableCaves(DD, ED);
            if (0 === nD.length) return;
            const ID = new sD.f(`${this.seed}|${DD}|${ED}|cluster`),
              uD = ID.next(),
              yD = ID.next(),
              SD = ID.next(),
              CD = nD[Math.floor(uD * nD.length)],
              FD = CD.floorY + Math.floor(yD * (CD.ceilingY - CD.floorY + 1));
            let jD = 0,
              VD = null;
            for (const sD of this.configs)
              if (jD += nE(sD, FD), SD < jD) {
                VD = sD;
                break
              } if (null === VD) return;
            const eD = [];
            if (this.scatterClusterCells(DD, FD, ED, VD, TD, ID, eD), !(eD.length < VD.rE))
              for (const sD of eD) sD.x >= aD && sD.x < cD && sD.z >= mD && sD.z < kD && vD.push(sD)
          }
          scatterClusterCells(DD, ED, aD, cD, mD, kD, TD) {
            const {
              clusterBoxSize: vD,
              QE: nD,
              anchorOptions: sD
            } = cD, ID = vD >> 1, uD = DD - ID, yD = ED - ID, SD = aD - ID;
            for (let CD = 0; CD < ID; CD++)
              for (let DD = 0; DD < ID; DD++)
                for (let ED = 0; ED < ID; ED++) {
                  const aD = kD.next(),
                    cD = kD.next(),
                    vD = kD.next();
                  if (aD >= nD) continue;
                  const ID = Math.floor(8 * cD),
                    FD = uD + 2 * CD + (1 & ID),
                    jD = yD + 2 * DD + (ID >> 1 & 1),
                    VD = SD + 2 * ED + (ID >> 2 & 1);
                  if (!WE(FD, jD, VD, mD)) continue;
                  const eD = eE(FD, jD, VD, sD, vD, mD);
                  null !== eD && TD.push({
                    x: FD,
                    y: jD,
                    z: VD,
                    Ln: eD.Ln
                  })
                }
          }
        }

        function WE(DD, ED, aD, cD) {
          const mD = cD.getDecoratableCaves(DD, aD);
          for (const kD of mD)
            if (ED >= kD.floorY && ED <= kD.ceilingY) return !0;
          return !1
        }
        var wE = aD(67114),
          ME = aD(67044);
        const AE = [{
          blockName: "Moonstone Ore",
          radius: 2,
          UE: 40,
          jE: -85,
          VE: -85,
          pE: .5
        }, {
          blockName: "Diamond Ore",
          radius: 2,
          UE: 13,
          jE: -100,
          VE: -85,
          pE: .28
        }, {
          blockName: "Gold Ore",
          radius: 2,
          UE: 10,
          jE: -100,
          VE: -75,
          pE: .4
        }, {
          blockName: "Iron Ore",
          radius: 2,
          UE: 5,
          jE: -80,
          VE: 15,
          pE: .5
        }, {
          blockName: "Coal Ore",
          radius: 3,
          UE: 4,
          jE: -60,
          VE: 40,
          pE: .5
        }];
        class PE {
          constructor(DD, ED, aD, cD) {
            this.seed = ED, this.Sy = aD, this.hE = void 0, this.hE = cD.map((cD => {
              const kD = new mD.d("ore", cD.UE, !1, !0, `${ED}${cD.blockName}`, 20, aD, null, !0);
              return kD.assertReachableFromChunkCentre(aD, cD.radius), {
                Ln: (0, nD.G)(cD.blockName, DD),
                radius: cD.radius,
                UE: cD.UE,
                jE: cD.jE,
                VE: cD.VE,
                pE: cD.pE,
                pointGenerator: kD
              }
            }))
          }
          getOreBlocksForChunk(DD, ED) {
            const aD = [],
              mD = new sD.f(`${DD}${ED}${this.seed}oreExists`);
            for (const kD of this.hE) {
              const TD = kD.pointGenerator.getPointsAroundPoint(DD + this.Sy / 2, ED + this.Sy / 2),
                vD = DD + this.Sy + kD.radius,
                nD = DD - kD.radius - 1,
                ID = ED + this.Sy + kD.radius,
                uD = ED - kD.radius - 1;
              for (const yD of TD) {
                if (yD[0] >= vD || yD[0] <= nD || yD[1] >= ID || yD[1] <= uD) continue;
                const TD = new sD.f(`${yD[0]}${yD[1]}${this.seed}ore`),
                  SD = Math.floor(TD.next() * (kD.VE + 1 - kD.jE)) + kD.jE,
                  CD = Math.max(DD, yD[0] - kD.radius),
                  FD = Math.min(DD + this.Sy - 1, yD[0] + kD.radius),
                  jD = Math.max(ED, yD[1] - kD.radius),
                  VD = Math.min(ED + this.Sy - 1, yD[1] + kD.radius);
                for (let DD = CD; DD <= FD; DD++)
                  for (let ED = jD; ED <= VD; ED++) {
                    (0, cD.z)(yD, DD, ED) > kD.radius || (mD.next() >= kD.pE || aD.push(DD, SD, ED, kD.Ln))
                  }
              }
            }
            return new Int32Array(aD)
          }
          addOresToChunk(DD, ED, aD, cD, mD, TD, vD) {
            const nD = aD + this.Sy,
              sD = vD.length;
            for (let ID = 0; ID < sD; ID += 4) {
              const sD = vD[ID + 1];
              if (sD < aD || sD >= nD) continue;
              const uD = vD[ID],
                yD = vD[ID + 2];
              if (sD < TD.get(uD, yD, kD.e.GroundHeight) - mD) {
                const mD = vD[ID + 3];
                DD.set(uD - ED, sD - aD, yD - cD, mD)
              }
            }
          }
        }
        class NE {
          constructor() {
            this.blocks = [], this.startY = 0
          }
          set(DD, ED, aD, cD) {
            return this.blocks.push(DD, this.startY + ED, aD, cD), cD
          }
        }
        class GE {
          constructor(DD, ED, aD, cD) {
            this.Sy = DD, this.biomeSelector = ED, this.seed = aD, this.random = new sD.f(""), this.lilyPadId = void 0, this.lilyPadId = cD["Lily Pad"].id
          }
          getInfoForChunkColumn(DD, ED, aD, cD, mD, vD) {
            const nD = [],
              sD = [],
              ID = [],
              uD = new NE;
            let yD = 1 / 0,
              SD = -1 / 0,
              CD = !1;
            for (let FD = DD; FD < DD + this.Sy; FD++)
              for (let jD = ED; jD < ED + this.Sy; jD++) {
                const VD = this.biomeSelector.getBiomeFromId(mD.biomeIds.get(FD, jD)),
                  bD = aD.getOrGenerate(FD, jD, kD.e.GroundHeight),
                  WD = aD.getOrGenerate(FD, jD, kD.e.WaterHeight);
                yD = Math.min(yD, bD), SD = Math.max(SD, bD);
                const wD = FD - DD,
                  MD = jD - ED;
                if (WD !== TD.t) {
                  CD = !0, bD < WD && nD.push(wD, MD, bD + 1, WD, VD.topwaterBlockType), VD.hasScatteredLakes && 1 === aD.getOrGenerate(FD, jD, kD.e.IsLake) && (this.random.reseed(`${FD}|${jD}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(FD, jD, aD) && ID.push(wD, WD + 1, MD, this.lilyPadId));
                  continue
                }
                let AD = VD.floraGenerator;
                if (VD.hasScatteredLakes && this.isBesideLake(FD, jD, aD) && (this.random.reseed(`${FD}|${jD}|${this.seed}oasisShore`), this.random.next() < .85 && (sD.push(wD, bD, MD), AD = this.biomeSelector.baseBiome.floraGenerator)), !eD.isInCave(FD, bD, jD, cD) && !dD.d.isWithinFixedPointPrefab(FD, jD, vD))
                  for (let aD = bD + 1; aD <= bD + VD.maxFloraHeight; aD += this.Sy) uD.startY = aD, AD.addBiomeFloraToColumn(uD, DD, ED, FD, aD, jD, bD)
              }
            return {
              minTerrainHeight: yD,
              maxTerrainHeight: SD,
              hasWater: CD,
              water: new Int32Array(nD),
              banks: new Int32Array(sD),
              flora: new Int32Array(uD.blocks),
              lilyPads: new Int32Array(ID)
            }
          }
          static hasFloraAt(DD, ED, aD, cD) {
            let {
              flora: mD
            } = DD;
            for (let kD = 0; kD < mD.length; kD += 4)
              if (mD[kD] === ED && mD[kD + 2] === aD && cD.has(mD[kD + 3])) return !0;
            return !1
          }
          isInsideWater(DD, ED, aD) {
            return aD.getOrGenerate(DD + 1, ED, kD.e.WaterHeight) !== TD.t && aD.getOrGenerate(DD - 1, ED, kD.e.WaterHeight) !== TD.t && aD.getOrGenerate(DD, ED + 1, kD.e.WaterHeight) !== TD.t && aD.getOrGenerate(DD, ED - 1, kD.e.WaterHeight) !== TD.t
          }
          isBesideLake(DD, ED, aD) {
            return this.isLakeWater(DD + 1, ED, aD) || this.isLakeWater(DD - 1, ED, aD) || this.isLakeWater(DD, ED + 1, aD) || this.isLakeWater(DD, ED - 1, aD)
          }
          isLakeWater(DD, ED, aD) {
            return aD.getOrGenerate(DD, ED, kD.e.WaterHeight) !== TD.t && 1 === aD.getOrGenerate(DD, ED, kD.e.IsLake)
          }
        }
        const tE = 32,
          KE = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];

        function HE(DD) {
          return 65535 & DD
        }

        function QE(DD, ED, aD) {
          return "object" === typeof DD && null !== DD && DD.constructor === ED && aD.every((aD => DD[aD] === ED.prototype[aD]))
        }

        function rE(DD) {
          return 0 | DD
        }

        function qE(DD) {
          const ED = [];
          for (const aD of DD) {
            const DD = (0, DE.c)(aD);
            if (null === DD) return null;
            ED.push(DD)
          }
          return ED
        }

        function BE(DD) {
          if (!QE(DD, mD.d, KE)) return null;
          const ED = DD,
            aD = (0, DE.c)(ED.gridSize),
            cD = (0, DE.c)(ED.minDist);
          return ED.useJitteredGrid && ED.useKthClosestPoint && "string" === typeof ED.seed && null !== aD && null !== cD ? {
            seed: ED.seed,
            gridSize: aD,
            minDistance: cD
          } : null
        }

        function JE(DD) {
          const ED = [];
          for (const uD of DD.anchorOptions) {
            const DD = qE([uD.offset[0], uD.offset[1], uD.offset[2], uD.Ln]);
            if (null === DD) return null;
            const [aD, cD, mD, kD] = DD;
            ED.push({
              offset: [aD, cD, mD],
              Ln: kD,
              below: uD.offset === aE
            })
          }
          const aD = qE([DD.clusterBoxSize, DD.QE, DD.rE, DD.KE]);
          if (null === aD) return null;
          const [cD, mD, kD, TD] = aD, {
            RE: vD,
            shallowClusterY: nD,
            deepClusterY: sD
          } = DD;
          let ID = null;
          if (void 0 !== vD && void 0 !== nD && void 0 !== sD) {
            const DD = qE([vD, nD, sD]);
            if (null === DD) return null;
            ID = [DD[0], DD[1], DD[2]]
          }
          return {
            anchors: ED,
            clusterBoxSize: cD,
            QE: mD,
            rE: kD,
            KE: TD,
            ramp: ID
          }
        }

        function RE(DD) {
          if (!QE(DD, wE.b, ["addBiomeFloraToColumn"])) return null;
          const ED = DD,
            aD = qE([ED.grassChance, ED.tallGrassChance, ED.cornChance, ED.spectralGrassChance, ED.pineGrassChance, ED.pineFernChance, ED.jungleTallGrassChance, ED.catnipChance, ED.autumnFernChance]),
            cD = qE([ED.cactusChance, ED.maxCactusHeight]),
            kD = function(DD) {
              const ED = (0, DE.c)(DD.totalFlowerPatchChance);
              if (null === ED) return;
              if (!DD.doFlowerGen || !(ED > 0)) return null;
              const aD = DD.flowerPatchPointGen,
                cD = QE(aD, mD.d, KE) ? (0, DE.j)(aD) : null,
                kD = (0, DE.c)(DD.maxPatchRadius);
              if (null === cD || null === kD || !Array.isArray(DD.flowerInfos)) return;
              const TD = [];
              for (const mD of DD.flowerInfos) {
                var vD, nD;
                const ED = qE([null === mD || void 0 === mD ? void 0 : mD.patchChance, null === mD || void 0 === mD ? void 0 : mD.insidePatchSpawnChance, null === mD || void 0 === mD ? void 0 : mD.patchRadius]),
                  aD = (0, DE.c)(null === (vD = DD.blockMetadata) || void 0 === vD || null === (nD = vD[null === mD || void 0 === mD ? void 0 : mD.flower]) || void 0 === nD ? void 0 : nD.id);
                if (null === ED || null === aD) return;
                const [cD, kD, sD] = ED;
                TD.push({
                  patchChance: cD,
                  insidePatchSpawnChance: kD,
                  patchRadius: sD,
                  Ln: rE(aD)
                })
              }
              return {
                points: cD,
                flowers: TD,
                maxPatchRadius: kD,
                totalPatchChance: ED
              }
            }(ED);
          if (ED.Sy !== tE || "string" !== typeof ED.seed || null === aD || null === cD || void 0 === kD) return null;
          const TD = [ED.grassId, ED.tallGrassId, ED.tallGrassTopId, ED.cornSeedsId, ED.cornPlantId, ED.spectralGrassId, ED.pineGrassId, ED.pineFernId, ED.jungleTallGrassId, ED.jungleTallGrassTopId, ED.catnipId, ED.autumnFernId, ED.cactusId, ED.fatCactusId].map(rE);
          return {
            seed: ED.seed,
            chances: aD,
            ids: TD,
            cactusChance: cD[0],
            maxCactusHeight: cD[1],
            flowers: kD
          }
        }

        function XE(DD) {
          const {
            biomeSelector: ED,
            surfaceGenerator: aD,
            caveDecorationGenerator: cD,
            chunkFiller: mD
          } = DD, kD = mD.oreGenerator;
          if (DD.Sy !== tE || !QE(ED, EE.b, ["getBiomeFromId"]) || !QE(aD, GE, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || aD.Sy !== tE || aD.biomeSelector !== ED || "string" !== typeof aD.seed || kD.seed !== aD.seed || cD.seed !== aD.seed) return null;
          const TD = function(DD) {
              if (!QE(DD, PE, ["getOreBlocksForChunk"]) || DD.Sy !== tE) return null;
              const ED = [];
              for (const aD of DD.hE) {
                const DD = BE(aD.pointGenerator),
                  cD = qE([aD.radius, aD.jE, aD.VE, aD.pE]);
                if (null === DD || null === cD) return null;
                const [mD, kD, TD, vD] = cD;
                ED.push({
                  Ln: rE(aD.Ln),
                  radius: mD,
                  jE: kD,
                  VE: TD,
                  pE: vD,
                  points: DD
                })
              }
              return ED
            }(kD),
            vD = function(DD, ED) {
              if (!QE(DD, bE, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || DD.Sy !== tE) return null;
              const aD = BE(DD.pointsGen),
                cD = (0, DE.c)(DD.maxHalfBox),
                {
                  numCaveTypes: mD,
                  caveTypeToBlockId: kD
                } = ED.caveMetadataForChunkCache;
              if (null === aD || null === cD || 16 !== mD) return null;
              const TD = [];
              for (const nD of DD.configs) {
                const DD = JE(nD);
                if (null === DD) return null;
                TD.push(DD)
              }
              const vD = [];
              for (let nD = 0; nD < 16; nD++) vD.push(0 === kD[nD]);
              return {
                points: aD,
                configs: TD,
                maxHalfBox: cD,
                air: vD
              }
            }(cD, DD.caveGenerator);
          if (null === TD || null === vD) return null;
          const nD = [],
            sD = [],
            ID = DD => {
              let ED = nD.indexOf(DD);
              if (-1 === ED) {
                const aD = RE(DD);
                if (null === aD) return -1;
                ED = nD.length, nD.push(DD), sD.push(aD)
              }
              return ED
            },
            uD = ID(ED.baseBiome.floraGenerator);
          if (-1 === uD) return null;
          const yD = [];
          for (const {
              biome: SD
            }
            of ED.LE) {
            const DD = SD.wastelandTables(),
              ED = null === DD ? ID(SD.floraGenerator) : (0, ME.j)(DD),
              aD = (0, DE.c)(SD.maxFloraHeight);
            if (SD.oreGenerator !== kD || -1 === ED || null === ED || null === aD) return null;
            yD.push({
              topwaterBlock: rE(SD.topwaterBlockType),
              hasScatteredLakes: Boolean(SD.hasScatteredLakes),
              maxFloraHeight: aD,
              flora: ED
            })
          }
          return {
            seed: aD.seed,
            hE: TD,
            AE: vD,
            floras: sD,
            LE: yD,
            baseFlora: uD,
            lilyPadId: rE(aD.lilyPadId)
          }
        }
        var oE = aD(67112);
        let LE = null;
        class xE {
          constructor(DD, ED, aD, kD, TD, vD, nD, sD) {
            this.biomeSelector = DD, this.noWaterHeightmapGenerator = ED, this.hydrology = aD, this.lakeRadiusNoiseModifier = kD, this.seed = TD, this.needOutsideWaterDist = nD, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, this.pointGenerator = void 0, this.lakes = void 0, this.lakeRadiusNoiseAmplitude = void 0, LE || (LE = new uD.b("scattered lakes", sD ? 4e3 : 500, 6e4)), this.lakes = LE.partition(), this.pointGenerator = new mD.d("oasisLake", this.distApart, !1, !0, `${TD}oasisLake`, 6, vD), this.lakeRadiusNoiseAmplitude = (0, cD.x)(kD)
          }
          getWaterGenInfo(DD, ED, aD) {
            const mD = this.maxRadius + aD,
              kD = mD * mD;
            let TD, vD = null,
              nD = 0,
              sD = 0,
              ID = 1e4;
            for (const uD of this.pointGenerator.getPointsAroundPoint(DD, ED)) {
              if ((0, cD.H)(uD, DD, ED) > kD) continue;
              const aD = this.getLakeAtOrigin(uD);
              if (null === aD) continue;
              void 0 === TD && (TD = this.lakeRadiusNoiseModifier.getOctaves(DD, ED) + this.lakeRadiusNoiseAmplitude);
              const mD = (0, cD.D)(aD.origin, DD, ED),
                yD = TD * (aD.radius / this.maxRadius),
                SD = aD.radius - yD,
                CD = mD - SD;
              CD >= ID || (ID = CD, vD = aD, nD = mD, sD = SD)
            }
            return null === vD ? null : {
              distFromWater: nD,
              waterRadius: sD,
              waterHeight: vD.waterHeight,
              waterbedHeight: vD.bedHeight,
              isLake: !0,
              needOutsideWaterDist: this.needOutsideWaterDist
            }
          }
          getLakeAtOrigin(DD) {
            const ED = this.lakes.get(DD[0], DD[1]);
            if (!(0, nD.L)(ED)) return ED.lake;
            const aD = this.buildLake(DD);
            return this.lakes.set(DD[0], DD[1], {
              lake: aD
            }), aD
          }
          buildLake(DD) {
            const ED = this.biomeSelector.generate(DD[0], DD[1]);
            if (!ED[0].biome.hasScatteredLakes) return null;
            const {
              minRadius: aD,
              maxRadius: cD,
              minGapFromHydrologyWater: mD
            } = this, kD = new sD.f(`${DD[0]}|${DD[1]}${this.seed}oasisLake`), TD = this.hydrology.getHydrologyWaterGenInfo(DD[0], DD[1]), vD = Math.floor(TD.distFromWater - TD.waterRadius - mD);
            if (vD < aD) return null;
            const nD = Math.min(aD + Math.floor(kD.next() * (cD - aD + 1)), vD),
              ID = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(DD[0], DD[1], ED) - 7);
            return {
              origin: [DD[0], DD[1]],
              radius: nD,
              waterHeight: ID,
              bedHeight: Math.floor(ID - (4 + .35 * nD))
            }
          }
        }
        class iE {
          constructor() {
            this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
          }
        }
        let zE = null;
        class fE {
          constructor(DD, ED, aD, mD, kD, TD, vD, nD) {
            this.biomeSelector = DD, this.noWaterHeightmapGenerator = ED, this.needOutsideWaterBodyDist = TD, this.bE = nD, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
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
            }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, zE || (zE = new uD.b("water cells", vD ? 800 : 60, 6e4)), this.waterBodyInfos = zE.partition();
            const sD = Math.max(this.lakeSettings.maxRadius, this.maxRiverSettings.width / 2 + this.widthOffset) + TD + kD;
            this.cellCenterMaxOffset = this.gridSize / 2 - sD, this.seed = aD, this.lakeRadiusNoiseModifier = new cD.g([{
              amplitude: 10,
              frequency: 1 / 55
            }, {
              amplitude: 4,
              frequency: .04
            }], `${aD}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, cD.x)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new xE(DD, ED, this, this.lakeRadiusNoiseModifier, aD, mD, TD, vD)
          }
          getInfoNeededForWaterGen(DD, ED) {
            let aD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (!this.bE) return hE(this.needOutsideWaterBodyDist);
            const cD = this.getHydrologyWaterGenInfo(DD, ED);
            if (!aD) return cD;
            const mD = this.scatteredLakes.getWaterGenInfo(DD, ED, this.needOutsideWaterBodyDist);
            return null === mD || lE(cD) <= lE(mD) ? cD : mD
          }
          columnMayHaveScatteredLakes(DD, ED, aD) {
            for (const {
                biome: cD
              }
              of DD)
              if (cD.hasScatteredLakes) return !0;
            return this.biomeSelector.regionMayHaveScatteredLakes(ED, aD)
          }
          getDistToScatteredLakeEdge(DD, ED, aD) {
            const cD = this.scatteredLakes.getWaterGenInfo(DD, ED, aD);
            return null === cD ? 1e4 : lE(cD)
          }
          getHydrologyWaterGenInfo(DD, ED) {
            const aD = [DD, ED],
              mD = this.getWaterInfo(DD, ED, !0);
            let kD = 1e4,
              TD = 0,
              vD = 0,
              nD = 0,
              sD = 0,
              ID = 0,
              uD = 0;
            if (mD.downhill) {
              const {
                Pv: DD,
                fracAlong: ED,
                lineSegmentLength: yD
              } = (0, cD.w)(aD, mD.origin, mD.downhill.origin);
              TD = Math.floor(DD);
              let SD = mD.incomingFlux;
              if (SD += ED * mD.selfFlux, nD = Math.min(1, SD / this.maxRiverSettings.atFlux), vD = Math.max(1, Math.ceil(nD * this.maxRiverSettings.width)), kD = TD - vD / 2, ID = mD.originNoWaterHeight + -3, mD.downhill.lakeInfo.hasLake) {
                uD = mD.downhill.lakeInfo.lakeWaterHeight;
                const DD = yD - mD.downhill.lakeInfo.lakeRadius,
                  aD = yD * ED;
                sD = Math.min(1, aD / DD)
              } else uD = mD.downhill.originNoWaterHeight + -3, sD = ED
            }
            for (const yD of mD.uphills) {
              const {
                Pv: DD,
                fracAlong: ED,
                lineSegmentLength: SD
              } = (0, cD.w)(aD, yD.origin, mD.origin), CD = Math.floor(DD);
              let FD = yD.incomingFlux;
              FD += ED * yD.selfFlux;
              const jD = Math.min(1, FD / this.maxRiverSettings.atFlux),
                VD = Math.max(1, Math.ceil(jD * this.maxRiverSettings.width)),
                eD = CD - VD / 2;
              if (eD < kD)
                if (kD = eD, TD = CD, nD = jD, vD = VD, ID = yD.originNoWaterHeight + -3, mD.lakeInfo.hasLake) {
                  uD = mD.lakeInfo.lakeWaterHeight;
                  const DD = SD - mD.lakeInfo.lakeRadius,
                    aD = SD * ED;
                  sD = Math.min(1, aD / DD)
                } else uD = mD.originNoWaterHeight + -3, sD = ED
            }
            if (1e4 !== kD) {
              let aD = 1e4,
                yD = 0;
              if (mD.lakeInfo.hasLake) {
                const kD = mD.lakeInfo;
                let TD = this.lakeRadiusNoiseModifier.getOctaves(DD, ED);
                TD += this.lakeRadiusNoiseAmplitude;
                TD *= kD.lakeRadius / this.lakeSettings.maxRadius, yD = kD.lakeRadius - TD, aD = (0, cD.D)(mD.origin, DD, ED) - yD
              }
              const SD = Math.floor(uD + (ID - uD) * (1 - sD)),
                CD = SD - (Math.ceil(10 * nD) + 2);
              if (kD < aD) {
                return {
                  distFromWater: TD,
                  waterRadius: (vD + this.widthOffset) / 2,
                  waterHeight: SD,
                  waterbedHeight: CD,
                  isLake: !1,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              } {
                const aD = (0, cD.D)(mD.origin, DD, ED),
                  kD = mD.lakeInfo;
                return {
                  distFromWater: aD,
                  waterRadius: yD,
                  waterHeight: kD.lakeWaterHeight,
                  waterbedHeight: kD.lakeBedHeight,
                  isLake: !0,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              }
            }
            return hE(this.needOutsideWaterBodyDist)
          }
          getWaterInfo(DD, ED, aD) {
            const cD = Math.floor(DD / this.gridSize),
              mD = Math.floor(ED / this.gridSize),
              kD = this.getCellInfo(cD, mD);
            if (kD.uphills || this.fillInUphillInfo(cD, mD, kD), kD.downhill || kD.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(kD), kD.lakeInfo.lakeCreationHasBeenAttempted = !0), aD && kD.downhill) {
              const DD = this.getWaterInfo(kD.downhill.origin[0], kD.downhill.origin[1], !1);
              kD.downhill.lakeInfo = DD.lakeInfo
            }
            return kD
          }
          getCellInfo(DD, ED) {
            if (DD === this.lastReadInfo.cellX && ED === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
            const aD = this.waterBodyInfos.get(DD, ED);
            if (!(0, nD.L)(aD)) return this.lastReadInfo.cellX = DD, this.lastReadInfo.cellZ = ED, this.lastReadInfo.info = aD, aD;
            const cD = this.getCellOrigin(DD, ED),
              mD = this.biomeSelector.generate(cD[0], cD[1]),
              kD = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(cD[0], cD[1], mD),
              TD = {
                origin: cD,
                originNoWaterHeight: kD,
                downhill: this.getDownhillFromCell(DD, ED, kD),
                uphills: null,
                incomingFlux: null,
                selfFlux: this.getRainfall(cD[0], cD[1]),
                lakeInfo: new iE
              };
            return this.lastReadInfo.cellX = DD, this.lastReadInfo.cellZ = ED, this.lastReadInfo.info = TD, this.waterBodyInfos.set(DD, ED, TD), TD
          }
          fillInUphillInfo(DD, ED, aD) {
            const cD = this.getUphillsFromCell(DD, ED);
            let mD = 0;
            for (const {
                incomingFlux: kD,
                selfFlux: TD
              }
              of cD) mD += kD + TD;
            aD.uphills = cD, aD.incomingFlux = mD
          }
          getUphillsFromCell(DD, ED) {
            const aD = [];
            for (let kD = -1; kD <= 1; kD++)
              for (let TD = -1; TD <= 1; TD++) {
                var cD, mD;
                const vD = DD + kD,
                  nD = ED + TD,
                  sD = Math.abs(kD) + Math.abs(TD);
                if (2 === sD || 0 === sD) continue;
                const ID = this.getCellInfo(vD, nD);
                (null === (cD = ID.downhill) || void 0 === cD ? void 0 : cD.cell[0]) === DD && (null === (mD = ID.downhill) || void 0 === mD ? void 0 : mD.cell[1]) === ED && (ID.uphills || this.fillInUphillInfo(vD, nD, ID), aD.push({
                  incomingFlux: ID.incomingFlux,
                  selfFlux: ID.selfFlux,
                  origin: ID.origin,
                  originNoWaterHeight: ID.originNoWaterHeight
                }))
              }
            return aD
          }
          getDownhillFromCell(DD, ED, aD) {
            const cD = {
              cell: [0, 0],
              origin: null,
              originNoWaterHeight: 0,
              lakeInfo: new iE
            };
            let mD = -1;
            for (let kD = -1; kD <= 1; kD++)
              for (let TD = -1; TD <= 1; TD++) {
                const vD = DD + kD,
                  nD = ED + TD,
                  sD = Math.abs(kD) + Math.abs(TD);
                if (2 === sD || 0 === sD) continue;
                const ID = this.getCellOrigin(vD, nD),
                  uD = this.biomeSelector.generate(ID[0], ID[1]),
                  yD = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(ID[0], ID[1], uD),
                  SD = aD - yD;
                SD > 0 && SD > mD && (mD = SD, cD.cell[0] = vD, cD.cell[1] = nD, cD.origin = ID, cD.originNoWaterHeight = yD)
              }
            return -1 !== mD ? cD : null
          }
          getCellOrigin(DD, ED) {
            const aD = DD * this.gridSize + this.gridSize / 2,
              cD = ED * this.gridSize + this.gridSize / 2,
              mD = new sD.f(`${DD}${ED}${this.seed}riverCell`);
            return [aD + Math.floor(mD.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), cD + Math.floor(mD.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
          }
          fillInLakeInfo(DD) {
            const ED = DD.lakeInfo,
              aD = DD.incomingFlux + DD.selfFlux;
            if (aD < this.lakeSettings.noLakeFluxCutoff) return;
            ED.hasLake = !0;
            const cD = aD / this.lakeSettings.maxRadiusAtFlux,
              mD = this.lakeSettings.minRadius + Math.ceil(cD * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
            ED.lakeRadius = mD, ED.lakeWaterHeight = Math.floor(DD.originNoWaterHeight - 7);
            const kD = 4 + .35 * mD;
            ED.lakeBedHeight = Math.floor(ED.lakeWaterHeight - kD)
          }
          getRainfall(DD, ED) {
            return 100
          }
        }

        function lE(DD) {
          let {
            distFromWater: ED,
            waterRadius: aD
          } = DD;
          return ED - aD
        }

        function hE(DD) {
          return {
            distFromWater: 1e4,
            waterRadius: 0,
            waterHeight: 0,
            waterbedHeight: 0,
            isLake: !1,
            needOutsideWaterDist: DD
          }
        }
        const YE = [0, 90, 180, 270];

        function UE(DD) {
          var ED;
          return null === DD ? null : null !== (ED = (0, DE.c)(DD)) && void 0 !== ED ? ED : void 0
        }

        function pE(DD) {
          if (!QE(DD, sD.d, ["sample"])) return null;
          const ED = DD.distribution;
          if (!Array.isArray(ED) || 0 === ED.length) return null;
          const aD = [],
            cD = [];
          for (const mD of ED) {
            const DD = (0, DE.c)(mD.cumulativeProbability);
            if (null === DD) return null;
            aD.push(DD), cD.push(mD.value)
          }
          return {
            spec: {
              cumulative: aD
            },
            values: cD
          }
        }

        function gE(DD, ED) {
          if (!Array.isArray(DD)) return null;
          const aD = [];
          for (const cD of DD) {
            const DD = (0, DE.c)(cD.localX),
              mD = (0, DE.c)(cD.localY),
              kD = (0, DE.c)(cD.localZ),
              TD = pE(cD[ED]);
            if (null === DD || null === mD || null === kD || null === TD) return null;
            aD.push({
              local: [DD, mD, kD],
              Pv: TD.spec
            })
          }
          return aD
        }

        function ZE(DD, ED) {
          if (null === DD) return null;
          if ("object" !== typeof DD || void 0 === DD) return;
          const {
            density: aD,
            distribution: cD
          } = DD, mD = (0, DE.c)(aD), kD = pE(cD);
          if (null === mD || null === kD) return;
          const TD = [];
          for (const vD of kD.values) {
            const DD = null === vD ? -1 : ED(vD);
            if (-2 === DD) return;
            TD.push(DD)
          }
          return {
            density: mD,
            Pv: kD.spec,
            prefabs: TD
          }
        }

        function OE(DD) {
          var ED, aD, cD;
          const {
            biomeSelector: TD,
            treeGenerator: vD,
            prefabGenerator: sD
          } = DD, ID = sD, uD = vD;
          if (32 !== DD.Sy || 32 !== ID.Sy || !QE(DD, Gc, ["getDistToLakeEdge"]) || !QE(DD.waterBodyGenerator, fE, ["getDistToScatteredLakeEdge"]) || !QE(sD, qa, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getCaveGroundingInfoFromGroundingPoints", "prefabAtPoint"]) || !QE(TD, EE.b, ["getBiome", "regionMayHaveVeryHighSurfacePrefabs", "getBiomeForBiomePoint", "getBiomeOffsets", "getBiomeFromId"]) || "string" !== typeof ID.seed) return null;
          const SD = ID.seed,
            CD = (0, DE.c)(ID.prefabRadius),
            FD = pE(ka),
            jD = pE(Ta);
          if (null === CD || null === FD || null === jD || !FD.values.every((DD => YE.includes(DD))) || !jD.values.every((DD => "boolean" === typeof DD))) return null;
          const VD = [],
            eD = ID.prefabCentrePointGeneratorPerDensityPerType;
          for (const mD in eD) {
            const DD = eD[mD];
            for (const ED in DD) {
              const aD = DD[ED];
              if (null === aD) continue;
              const cD = BE(aD);
              if (null === cD) return null;
              VD.push({
                prefabType: Number(mD),
                density: Number(ED),
                points: cD
              })
            }
          }
          const bD = [],
            WD = [],
            wD = DD => {
              let ED = bD.indexOf(DD);
              if (-1 === ED) {
                const aD = "object" === typeof DD && null !== DD ? function(DD) {
                  const ED = [(0, DE.c)(DD.dimensionX), (0, DE.c)(DD.dimensionY), (0, DE.c)(DD.dimensionZ)],
                    aD = (0, DE.c)(DD.groundingRadius),
                    cD = (0, DE.c)(DD.yOffset),
                    mD = (0, DE.c)(DD.clearingRadiusSquared);
                  if (ED.includes(null) || null === aD || null === cD || null === mD) return null;
                  const kD = "centre" === DD.groundingPoints,
                    TD = [];
                  if (!kD) {
                    if (!Array.isArray(DD.groundingPoints)) return null;
                    for (const ED of DD.groundingPoints) {
                      const DD = (0, DE.c)(ED.localX),
                        aD = (0, DE.c)(ED.localZ);
                      if (null === DD || null === aD) return null;
                      TD.push([DD, aD])
                    }
                  }
                  const vD = DD.undergroundYInterval;
                  let nD = null;
                  if (null !== vD) {
                    if ("object" !== typeof vD || void 0 === vD) return null;
                    const {
                      jE: DD,
                      VE: ED
                    } = vD, aD = (0, DE.c)(DD), cD = (0, DE.c)(ED);
                    if (null === aD || null === cD) return null;
                    nD = [aD, cD]
                  }
                  const sD = gE(DD.chestLocations, "qualityDistribution"),
                    ID = gE(DD.spawnerBlockLocations, "mobTypeDistribution");
                  return null === sD || null === ID ? null : {
                    dims: ED,
                    centreGrounding: kD,
                    groundingPoints: TD,
                    groundingRadius: aD,
                    underground: nD,
                    yOffset: cD,
                    transformations: Boolean(DD.transformationsEnabled),
                    clearingRadiusSq: mD,
                    chests: sD,
                    spawners: ID
                  }
                }(DD) : null;
                if (null === aD) return -2;
                ED = bD.length, bD.push(DD), WD.push(aD)
              }
              return ED
            };
          let MD = !0;
          const AD = QE(vD, la, ["getTreesForChunk", "getRandTreeInfo"]) && uD.seed === SD ? function(DD) {
              const ED = DD.variableDensitySettings;
              if (!QE(DD, mD.d, [...KE, "isPoint", "poissonCell", "backendPoints"]) || DD.useJitteredGrid || !DD.useIsPoint || null === ED || "string" !== typeof DD.seed) return null;
              const aD = (0, DE.c)(DD.gridSize),
                cD = (0, DE.c)(DD.minDist),
                kD = (0, DE.c)(DD.gridSize - (DD.customCellGap || DD.minDist)),
                TD = (0, DE.c)(ED.min),
                vD = (0, DE.c)(ED.max);
              return null === aD || null === cD || null === kD || null === TD || null === vD ? null : {
                cells: {
                  seed: DD.seed,
                  gridSize: aD,
                  minDistance: cD,
                  shapeSize: kD
                },
                min: TD,
                max: vD
              }
            }(uD.treePointGen) : null,
            PD = (0, DE.c)(uD.maxTreeRadius);
          null !== AD && null !== PD || (MD = !1);
          const ND = null !== (ED = null === AD || void 0 === AD ? void 0 : AD.max) && void 0 !== ED ? ED : 0,
            GD = function(DD) {
              const ED = (0, DE.c)(DD.minTreeHeight),
                aD = (0, DE.c)(DD.maxTreeHeight);
              if (null === ED || null === aD || "object" !== typeof DD.treeInfos || null === DD.treeInfos) return null;
              const cD = {};
              for (const mD of Object.keys(DD.treeInfos)) {
                const kD = DD.treeInfos[mD],
                  TD = Number(mD);
                if (void 0 === kD || !Number.isInteger(TD) || TD < 0 || TD > 255) return null;
                const vD = void 0 === kD.minHeight || null === kD.minHeight ? ED : (0, DE.c)(kD.minHeight),
                  nD = void 0 === kD.maxHeight || null === kD.maxHeight ? aD : (0, DE.c)(kD.maxHeight),
                  sD = (0, DE.c)(kD.vineProbability);
                if (null === vD || null === nD || null === sD) return null;
                cD[TD] = {
                  minHeight: vD,
                  maxHeight: nD,
                  vineProbability: sD
                }
              }
              return cD
            }(uD);
          null === GD && (MD = !1);
          const tD = [];
          for (const {
              biome: mD
            }
            of TD.LE) {
            const ED = (0, ME.f)(mD);
            if (mD.getRandomPrefab !== oE.l.prototype.getRandomPrefab || mD.hasPrefabs !== oE.l.prototype.hasPrefabs || !ED && mD.allowsPrefab !== oE.l.prototype.allowsPrefab) return null;
            let aD = null;
            if (mD.canPlaceSurfacePrefab !== oE.l.prototype.canPlaceSurfacePrefab) {
              const ED = mD;
              if (aD = (0, DE.c)(ED.maxPrefabDistFromLakeEdge), !(mD instanceof oE.K) || mD.canPlaceSurfacePrefab !== oE.K.prototype.canPlaceSurfacePrefab || ED.worldGenerator !== DD || null === aD) return null
            }
            const cD = mD.prefabDataPerType,
              TD = ZE(cD[kD.j.SURFACE], wD),
              vD = ZE(cD[kD.j.UNDERGROUND], wD),
              nD = UE(mD.maxSurfacePrefabRelief);
            if (void 0 === TD || void 0 === vD || void 0 === nD) return null;
            const sD = UE(mD.treeMinDist),
              ID = [];
            let uD = 0;
            if (void 0 !== sD && mD.getTotalTreeChance === oE.l.prototype.getTotalTreeChance && Array.isArray(mD.treeChances)) {
              const DD = (0, DE.c)(mD.getTotalTreeChance());
              uD = null !== DD && void 0 !== DD ? DD : 0;
              for (const ED of mD.treeChances) {
                const DD = (0, DE.c)(ED.treeType),
                  aD = (0, DE.c)(ED.chance);
                if (null === DD || null === aD || null !== GD && void 0 === GD[DD]) {
                  MD = !1;
                  break
                }
                ID.push([DD, aD])
              }
              null === sD || null !== DD && Number.isFinite(DD) && DD > 0 || (MD = !1)
            } else MD = !1;
            tD.push({
              tables: [TD, vD],
              lakeEdgeMax: aD,
              maxRelief: nD,
              clearsSinkholes: ED,
              treeMinDist: null !== sD && void 0 !== sD ? sD : null,
              densityDist: (null !== sD && void 0 !== sD ? sD : 0) || ND,
              treeChances: ID,
              totalTreeChance: uD
            })
          }
          const KD = {
              seed: SD,
              prefabRadius: CD,
              lK: VD,
              rotation: FD.spec,
              mirror: jD.spec,
              rotationValues: FD.values,
              mirrorValues: jD.values,
              prefabs: WD,
              LE: tD,
              treePoints: null !== (aD = null === AD || void 0 === AD ? void 0 : AD.cells) && void 0 !== aD ? aD : {
                seed: SD,
                gridSize: 128,
                minDistance: 6,
                shapeSize: 126
              },
              treeMin: null !== (cD = null === AD || void 0 === AD ? void 0 : AD.min) && void 0 !== cD ? cD : 0,
              treeMax: ND,
              maxTreeRadius: null !== PD && void 0 !== PD ? PD : 0,
              treeInfos: dE(GD),
              fallenLogType: nD.r.FallenLog
            },
            HD = {
              prefabs: bD,
              rotationValues: FD.values,
              mirrorValues: jD.values
            };
          return !tD.some((DD => {
            let {
              treeMinDist: ED
            } = DD;
            return null !== ED
          })) || null === AD || AD.max > AD.min || (MD = !1), {
            spec: KD,
            live: HD,
            stages: yD.M | (MD ? yD.O : 0)
          }
        }

        function dE(DD) {
          const ED = [];
          if (null === DD) return ED;
          const aD = Math.max(-1, ...Object.keys(DD).map(Number));
          for (let mD = 0; mD <= aD; mD++) {
            var cD;
            ED.push(null !== (cD = DD[mD]) && void 0 !== cD ? cD : {
              minHeight: 0,
              maxHeight: 0,
              vineProbability: 0
            })
          }
          return ED
        }

        function Da(DD) {
          return JSON.stringify(DD).slice(1, -1)
        }

        function Ea(DD) {
          if (!QE(DD, sD.h, ["sample"])) return null;
          const ED = DD.uniformRealDistribution;
          if (!QE(ED, sD.j, ["sample"])) return null;
          const {
            multiplier: aD,
            offset: cD
          } = ED, mD = (0, DE.c)(aD), kD = (0, DE.c)(cD);
          return null !== mD && null !== kD && Number.isFinite(mD) && Number.isFinite(kD) ? {
            multiplier: mD,
            offset: kD
          } : null
        }

        function aa(DD, ED) {
          if ("object" !== typeof DD || null === DD) return null;
          const {
            name: aD,
            amountDistribution: cD,
            attributesDistribution: mD
          } = DD;
          if ("string" !== typeof aD) return null;
          const kD = null === cD ? null : Ea(cD);
          if (null !== cD && null === kD) return null;
          let TD = null;
          if (null !== mD) {
            if (!QE(mD, ua, ["sample"])) return null;
            const DD = mD.mobType;
            if ("string" !== typeof DD) return null;
            TD = Da(DD)
          }
          const vD = ED.getPossibleEnchantmentsForItem(aD);
          return Array.isArray(vD) && new Set(vD).size === vD.length && vD.every((DD => "string" === typeof DD && ! function(DD) {
            return /^(0|[1-9][0-9]*)$/.test(DD) && Number(DD) < 2 ** 32 - 1
          }(DD))) ? {
            name: Da(aD),
            amount: kD,
            mob: TD,
            perks: vD.map(Da)
          } : null
        }

        function ca(DD, ED) {
          if (!QE(DD, ya, ["sample", "getEnchantmentAttributesForItem"])) return null;
          const {
            itemCategoryDistributions: aD,
            shouldEnchantDistribution: cD,
            enchantmentTier: mD
          } = DD;
          if (!Array.isArray(aD) || !QE(cD, sD.c, ["sample"]) || "string" !== typeof mD) return null;
          const kD = (0, DE.c)(cD.probability),
            TD = Object.hasOwn(KD, mD) ? (0, DE.c)(KD[mD]) : null;
          if (null === kD || null === TD) return null;
          const vD = [];
          for (const nD of aD) {
            const DD = Ea(nD.numItemsDistribution),
              aD = pE(nD.itemDistribution);
            if (null === DD || null === aD) return null;
            const cD = [];
            for (const mD of aD.values) {
              const DD = aa(mD, ED);
              if (null === DD) return null;
              cD.push(DD)
            }
            vD.push({
              numItems: DD,
              Pv: aD.spec,
              items: cD
            })
          }
          return {
            categories: vD,
            enchantProbability: kD,
            tier: Da(mD),
            enchantments: TD
          }
        }

        function ma() {
          const DD = sa();
          if (void 0 === DD || !QE(DD, GD, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== HD || ! function() {
              let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZD;
              const ED = [],
                aD = Uint8Array.from({
                  length: 34
                }, ((DD, ED) => 7 * ED + 3)),
                cD = DD(OD, 21, (DD => (ED.push(DD), aD.slice(0, DD))))();
              let mD = "";
              for (let kD = 33; kD >= 13; kD--) mD += OD[63 & aD[kD]];
              return 1 === ED.length && 34 === ED[0] && cD === mD
            }()) return null;
          const ED = [];
          for (const cD of [nD.d.COMMON, nD.d.UNCOMMON, nD.d.RARE, nD.d.EPIC, nD.d.LEGENDARY]) {
            if (cD !== ED.length) return null;
            const aD = ca(Ha[cD], DD);
            if (null === aD) return null;
            ED.push(aD)
          }
          const aD = pE(Ia);
          return null !== aD && aD.values.every((DD => "string" === typeof DD)) ? {
            slots: nD.e,
            qualities: ED,
            adjectives: aD.spec,
            adjectiveNames: aD.values.map(Da),
            alphabet: OD
          } : null
        }
        const ka = new sD.d([{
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
          Ta = new sD.d([{
            value: !1,
            weight: 1
          }, {
            value: !0,
            weight: 1
          }]);
        let va, na = function(DD) {
          return DD[DD.GUARANTEED_AIR = -1] = "GUARANTEED_AIR", DD
        }({});

        function sa() {
          return va
        }
        const Ia = new sD.d(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Otherworldly", "Runic", "Fabled", "Primordial", "Cosmic", "Enkindled"].map((DD => ({
          value: DD,
          weight: 1
        }))));
        class ua {
          constructor(DD) {
            this.mobType = DD
          }
          sample(DD) {
            const ED = `${Ia.sample(DD)} ${this.mobType}`;
            return {
              customDisplayName: ED,
              customAttributes: {
                mobSettings: {
                  name: ED
                }
              }
            }
          }
        }
        class ya {
          constructor(DD) {
            this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
            const ED = [];
            for (const cD of DD.itemCategories) {
              const DD = new sD.h(cD.minItems, cD.maxItems + 1),
                mD = [];
              for (const ED of cD.items) {
                var aD;
                const DD = ED.amount ? new sD.h(ED.amount.min, ED.amount.max + 1) : null,
                  cD = null !== (aD = ED.itemAttributesDistribution) && void 0 !== aD ? aD : null;
                mD.push({
                  weight: ED.frequency,
                  value: {
                    name: ED.name,
                    amountDistribution: DD,
                    attributesDistribution: cD
                  }
                })
              }
              const kD = new sD.d(mD);
              ED.push({
                numItemsDistribution: DD,
                itemDistribution: kD
              })
            }
            this.itemCategoryDistributions = ED, this.shouldEnchantDistribution = new sD.c(DD.enchantmentProbability), this.enchantmentTier = DD.enchantmentTier
          }
          sample(DD, ED) {
            const aD = Array(nD.e).fill(null);
            let cD = 0;
            for (const nD of this.itemCategoryDistributions) {
              const sD = nD.numItemsDistribution.sample(DD);
              for (let yD = 0; yD < sD; yD++, cD++) {
                var mD, kD, TD, vD, ID, uD;
                const sD = nD.itemDistribution.sample(DD),
                  yD = sD.name,
                  SD = null !== (mD = null === (kD = sD.amountDistribution) || void 0 === kD ? void 0 : kD.sample(DD)) && void 0 !== mD ? mD : null,
                  CD = null !== (TD = null === (vD = sD.attributesDistribution) || void 0 === vD ? void 0 : vD.sample(DD)) && void 0 !== TD ? TD : {},
                  FD = null !== (ID = this.getEnchantmentAttributesForItem(DD, ED, yD)) && void 0 !== ID ? ID : {};
                aD[cD] = {
                  name: yD,
                  amount: SD,
                  attributes: {
                    ...CD,
                    customAttributes: {
                      ...null !== (uD = CD.customAttributes) && void 0 !== uD ? uD : {},
                      ...FD
                    }
                  }
                }
              }
            }
            return (0, sD.m)(aD, DD), aD
          }
          getEnchantmentAttributesForItem(DD, ED, aD) {
            if (!this.shouldEnchantDistribution.sample(DD)) return null;
            const cD = va.getPossibleEnchantmentsForItem(aD);
            return 0 === cD.length ? null : va.chooseRandomEnchantmentAttributes(DD, this.enchantmentTier, cD, ED())
          }
        }

        function Sa(DD, ED) {
          let aD = 0;
          for (const kD of DD) aD += kD.frequency;
          const cD = ED / aD,
            mD = [];
          for (const kD of DD) mD.push({
            ...kD,
            frequency: kD.frequency * cD
          });
          return mD
        }
        var Ca = function(DD) {
          return DD.WOOD = "Wood", DD.STONE = "Stone", DD.IRON = "Iron", DD.GOLD = "Gold", DD.DIAMOND = "Diamond", DD
        }(Ca || {});
        const Fa = {
            name: "Coal",
            frequency: 1,
            amount: {
              min: 5,
              max: 15
            }
          },
          ja = {
            name: "Iron Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          Va = {
            name: "Gold Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          ea = {
            name: "Diamond",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          },
          ba = {
            name: "Spirit Saddle",
            frequency: .5,
            amount: null
          };

        function Wa(DD) {
          return Sa([{
            name: "Aura XP Potion",
            frequency: 4,
            amount: null
          }, {
            name: "Aura XP Potion II",
            frequency: 1,
            amount: null
          }], DD)
        }

        function wa(DD) {
          return Sa([...Sa([{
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
          }], 4), ...Sa([{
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
          }], 2), ...Sa([{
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
          }], 1), ...Sa([{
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
          }], 2)], DD)
        }

        function Ma(DD) {
          const ED = {
              min: 2,
              max: 4
            },
            aD = [{
              name: "Carrot",
              frequency: 1,
              amount: ED
            }, {
              name: "Raw Potato",
              frequency: 1,
              amount: ED
            }, {
              name: "Beetroot",
              frequency: 1,
              amount: ED
            }];
          return Sa([...Sa([{
            name: "Apple",
            frequency: 1,
            amount: ED
          }, {
            name: "Bowl of Rice",
            frequency: 1,
            amount: null
          }, {
            name: "Bread",
            frequency: 1,
            amount: ED
          }, {
            name: "Cherry",
            frequency: 1,
            amount: ED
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
            amount: ED
          }, {
            name: "Plum",
            frequency: 1,
            amount: ED
          }, {
            name: "Pumpkin Pie",
            frequency: 1,
            amount: ED
          }], 2), ...Sa(aD, 1)], DD)
        }

        function Aa(DD) {
          return Sa([{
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
          }], DD)
        }

        function Pa(DD) {
          const ED = [
              ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Red Concrete", "Black Concrete"],
              ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
              ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned Cyan Glass", "Patterned Light Blue Glass", "Patterned Blue Glass", "Patterned Purple Glass", "Patterned Magenta Glass", "Patterned Pink Glass"],
              ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Clay", "Green Baked Clay", "Red Baked Clay", "Black Baked Clay"],
              ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "Black Ceramic"],
              ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone", "Engraved Red Sandstone", "Marked Red Sandstone", "Red Sandstone Bricks", "Engraved Diorite", "Diorite Bricks", "Engraved Andesite", "Andesite Bricks", "Engraved Granite", "Granite Bricks", "Ice Bricks", "Dark Red Stone", "Dark Red Brick"],
              ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
            ],
            aD = [];
          for (const kD of ED) {
            const DD = [];
            for (const ED of kD) DD.push({
              name: ED,
              frequency: 1,
              amount: {
                min: 10,
                max: 25
              }
            });
            aD.push(...Sa(DD, 1))
          }
          const cD = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
            mD = [];
          for (const kD of cD) mD.push({
            name: kD,
            frequency: 1,
            amount: {
              min: 1,
              max: 1
            }
          });
          return [...Sa(aD, .999 * DD), ...Sa(mD, .001 * DD)]
        }

        function Na(DD, ED) {
          return Sa([{
            name: `${DD} Pickaxe`,
            frequency: 1,
            amount: null
          }, {
            name: `${DD} Axe`,
            frequency: .9,
            amount: null
          }, {
            name: `${DD} Spade`,
            frequency: .7,
            amount: null
          }, {
            name: `${DD} Hoe`,
            frequency: .2,
            amount: null
          }], ED)
        }

        function Ga(DD, ED) {
          if (ED < 0 || ED > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${ED}`);
          const aD = [{
              name: "Arrow",
              frequency: 1 - ED,
              amount: {
                min: 15,
                max: 25
              }
            }],
            cD = ["Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Instant Damage"],
            mD = [];
          for (const kD of cD) mD.push({
            name: kD,
            frequency: 1,
            amount: {
              min: 10,
              max: 15
            }
          });
          return aD.push(...Sa(mD, ED)), Sa(aD, DD)
        }

        function ta(DD, ED) {
          return Sa([{
            name: `${DD} Sword`,
            frequency: .75,
            amount: null
          }, {
            name: `${DD} Bow`,
            frequency: .6,
            amount: null
          }, {
            name: `${DD} Crossbow`,
            frequency: .15,
            amount: null
          }, ...Ga(1, {
            [Ca.WOOD]: .05,
            [Ca.STONE]: .1,
            [Ca.IRON]: .3,
            [Ca.GOLD]: .5,
            [Ca.DIAMOND]: .7
          } [DD])], ED)
        }

        function Ka(DD, ED) {
          if (DD === Ca.STONE) throw new Error(`${DD} armour is not supported`);
          const aD = [{
              name: `${DD} Helmet`,
              frequency: 1,
              amount: null
            }, {
              name: `${DD} Chestplate`,
              frequency: 1,
              amount: null
            }, {
              name: `${DD} Gauntlets`,
              frequency: 1,
              amount: null
            }, {
              name: `${DD} Leggings`,
              frequency: 1,
              amount: null
            }, {
              name: `${DD} Boots`,
              frequency: 1,
              amount: null
            }],
            cD = [...ta(DD, 1), ...Sa(aD, 1.5)];
          return Sa(cD, ED)
        }
        const Ha = {
          [nD.d.COMMON]: new ya({
            enchantmentTier: "Tier 1",
            enchantmentProbability: 1,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: Wa(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: wa(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Ma(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: Aa(1)
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...Na(Ca.WOOD, 1), ...Na(Ca.STONE, 1), ...Ka(Ca.WOOD, 1), ...ta(Ca.STONE, 1)]
            }, {
              minItems: 1,
              maxItems: 2,
              items: [Fa]
            }]
          }),
          [nD.d.UNCOMMON]: new ya({
            enchantmentTier: "Tier 2",
            enchantmentProbability: .9,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: Wa(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: wa(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Ma(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...Aa(2), ...Pa(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...Na(Ca.STONE, 1), ...Na(Ca.IRON, 1), ...ta(Ca.STONE, 1), ...Ka(Ca.IRON, 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [Fa, ja]
            }]
          }),
          [nD.d.RARE]: new ya({
            enchantmentTier: "Tier 3",
            enchantmentProbability: .75,
            itemCategories: [{
              minItems: 2,
              maxItems: 3,
              items: Wa(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: wa(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Ma(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...Pa(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...Na(Ca.IRON, 1), ...Na(Ca.GOLD, 1), ...Ka(Ca.IRON, 1), ...Ka(Ca.GOLD, 1)]
            }, {
              minItems: 2,
              maxItems: 4,
              items: [Fa, ja, Va, ba]
            }]
          }),
          [nD.d.EPIC]: new ya({
            enchantmentTier: "Tier 4",
            enchantmentProbability: .6,
            itemCategories: [{
              minItems: 3,
              maxItems: 4,
              items: Wa(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: wa(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Ma(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...Pa(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...Na(Ca.GOLD, 1), ...Na(Ca.DIAMOND, 1), ...Ka(Ca.GOLD, 1), ...Ka(Ca.DIAMOND, 1), ...Sa([{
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
              items: [Va, ea, ba]
            }]
          }),
          [nD.d.LEGENDARY]: new ya({
            enchantmentTier: "Tier 5",
            enchantmentProbability: .5,
            itemCategories: [{
              minItems: 4,
              maxItems: 5,
              items: Wa(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...Pa(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...Na(Ca.DIAMOND, 1), ...Ka(Ca.DIAMOND, 2), ...Sa([{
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
              items: [Va, ea, {
                name: "Moonstone",
                frequency: 1,
                amount: {
                  min: 2,
                  max: 4
                }
              }, ba]
            }, {
              minItems: 1,
              maxItems: 1,
              items: (Qa = 1, Sa([{
                name: "Caught Mob Spirit_Golem Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new ua("Spirit Golem")
              }, {
                name: "Caught Mob Spirit_Wolf Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new ua("Spirit Wolf")
              }, {
                name: "Caught Mob Spirit_Bear Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new ua("Spirit Bear")
              }, {
                name: "Caught Mob Spirit_Stag Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new ua("Spirit Stag")
              }, {
                name: "Caught Mob Spirit_Gorilla Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new ua("Spirit Gorilla")
              }], Qa))
            }, {
              minItems: 2,
              maxItems: 3,
              items: function(DD) {
                return Sa([{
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
                }], DD)
              }(1)
            }]
          })
        };
        var Qa;
        class ra {
          constructor(DD, ED, aD, cD, mD, kD, TD) {
            this.lootChestBlockId = DD, this.seed = ED, this.x = aD, this.y = cD, this.z = mD, this.chestQuality = kD, this.nativeLoot = TD, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = Ha[kD]
          }
          getBlockId() {
            return this.lootChestBlockId
          }
          generate() {
            var DD, ED;
            return {
              data: {
                persisted: {
                  chestStr: null !== (DD = null === (ED = this.nativeLoot) || void 0 === ED ? void 0 : ED.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== DD ? DD : this.jsChestStr(),
                  lootQuality: this.chestQuality
                }
              },
              persisted: !0
            }
          }
          jsChestStr() {
            const DD = `${this.seed}|${this.x}|${this.y}|${this.z}`,
              ED = new sD.f(`${DD}|lootChestIds`),
              aD = ZD(OD, 21, (DD => Uint8Array.from({
                length: DD
              }, (() => Math.floor(256 * ED.next()))))),
              cD = this.lootChestInventoryDistribution.sample(new sD.f(`${DD}|lootChest`), aD);
            return (0, nD.C)(cD)
          }
        }
        class qa {
          constructor(DD) {
            this.seed = void 0, this.Sy = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot = void 0, this.prefabCentrePointGeneratorPerDensityPerType = void 0;
            const {
              seed: ED,
              Sy: aD,
              blockMetadata: cD,
              itemMetadata: TD,
              prefabSize: vD,
              typeSettings: nD
            } = DD;
            qa.BLOCK_ID_MAPPINGS || (qa.BLOCK_ID_MAPPINGS = new UD(cD)), va || (va = new GD(TD)), this.seed = ED, this.Sy = aD, this.nativeLoot = yD.D ? (0, yD.Z)((() => function(DD) {
              const ED = ma();
              return null === ED ? null : {
                seed: DD,
                ...ED
              }
            }(ED))) : null, this.invisibleSolidBlockId = cD["Invisible Solid"].id, this.emptySpawnerBlockId = cD["Empty Spawner Block"].id, this.chestToLootChestBlockId = new PD.e({
              [cD.Chest.id]: cD["Loot Chest"].id,
              [cD["Chest|meta|rot2"].id]: cD["Loot Chest|meta|rot2"].id,
              [cD["Chest|meta|rot3"].id]: cD["Loot Chest|meta|rot3"].id,
              [cD["Chest|meta|rot4"].id]: cD["Loot Chest|meta|rot4"].id
            }, "number");
            const sD = {};
            for (const mD of kD.m) sD[mD] = cD[`${mD} Spawner Block`].id;
            this.mobTypeToSpawnerBlockId = sD, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[qa.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(vD / 2);
            const ID = {};
            for (const kD in nD) {
              const DD = Number(kD);
              ID[DD] = {};
              const {
                densitySettings: cD
              } = nD[DD];
              for (const kD in cD) {
                const TD = Number(kD),
                  vD = cD[TD];
                let nD = null;
                if (null !== vD) {
                  const cD = Math.ceil(400 / vD.minDistanceBetweenPrefabs);
                  nD = new mD.d(`prefab|${DD}|${TD}`, vD.minDistanceBetweenPrefabs, !1, !0, ED, cD, aD, null, !0)
                }
                ID[DD][TD] = nD
              }
            }
            this.prefabCentrePointGeneratorPerDensityPerType = ID
          }
          static isWithinPrefabClearing(DD, ED, aD) {
            for (const cD of aD) {
              if ((DD - cD.centreX) ** 2 + (ED - cD.centreZ) ** 2 < cD.prefab.clearingRadiusSquared) return !0
            }
            return !1
          }
          prefabRandomAt(DD, ED) {
            return new sD.f(`${DD}|${ED}|${this.seed}|prefabGenerator`)
          }
          getLootPrefabCentres(DD, ED, aD, cD, mD) {
            const kD = [];
            for (const TD in this.prefabCentrePointGeneratorPerDensityPerType) {
              const vD = Number(TD),
                nD = this.prefabCentrePointGeneratorPerDensityPerType[vD];
              for (const TD in nD) {
                const sD = Number(TD),
                  ID = nD[sD];
                if (null === ID) continue;
                const uD = ID.gridSize;
                for (let TD = Math.floor(DD / uD); TD <= Math.floor((aD - 1) / uD); TD++)
                  for (let nD = Math.floor(ED / uD); nD <= Math.floor((cD - 1) / uD); nD++)
                    for (const [uD, yD] of ID.getCell(TD, nD).points) {
                      if (uD < DD || uD >= aD || yD < ED || yD >= cD) continue;
                      const TD = mD.generate(uD, yD)[0].biome.getRandomPrefab(this.prefabRandomAt(uD, yD), vD, sD);
                      null !== TD && TD.chestLocations.length > 0 && kD.push({
                        x: uD,
                        z: yD,
                        prefab: TD
                      })
                    }
              }
            }
            return kD
          }
          getPrefabsForChunk(DD, ED, aD, cD, mD, TD, vD) {
            const nD = [],
              sD = this.Sy >> 1,
              ID = DD - this.prefabRadius,
              uD = DD + this.Sy + this.prefabRadius,
              yD = ED - this.prefabRadius,
              SD = ED + this.Sy + this.prefabRadius;
            for (const CD in this.prefabCentrePointGeneratorPerDensityPerType) {
              const FD = Number(CD),
                jD = this.prefabCentrePointGeneratorPerDensityPerType[FD];
              for (const CD in jD) {
                const VD = Number(CD),
                  eD = jD[VD];
                if (null === eD) continue;
                if (FD === kD.j.SURFACE && VD === kD.i.VERY_HIGH && !vD.regionMayHaveVeryHighSurfacePrefabs(ID, yD, uD, SD)) continue;
                const bD = eD.getPointsAroundPoint(DD + sD, ED + sD);
                for (const DD of bD) {
                  const ED = DD[0],
                    vD = DD[1];
                  if (ED < ID || ED >= uD || vD < yD || vD >= SD) continue;
                  const sD = cD.biome(ED, vD),
                    CD = this.prefabRandomAt(ED, vD),
                    jD = sD.getRandomPrefab(CD, FD, VD);
                  if (null === jD) continue;
                  if (FD === kD.j.SURFACE && !sD.canPlaceSurfacePrefab(ED, vD)) continue;
                  const eD = jD.transformationsEnabled ? ka.sample(CD) : 0,
                    bD = !!jD.transformationsEnabled && Ta.sample(CD),
                    WD = Ra(jD, ED, vD, eD, bD),
                    {
                      anchorY: wD,
                      isOnSolidGround: MD
                    } = this.getPrefabGroundingInfo(WD, CD, aD, mD, TD);
                  if (!MD) continue;
                  if (FD === kD.j.SURFACE && null !== sD.maxSurfacePrefabRelief) {
                    const DD = WD.shouldSwapXZ ? jD.dimensionZ : jD.dimensionX,
                      cD = WD.shouldSwapXZ ? jD.dimensionX : jD.dimensionZ;
                    if (qa.footprintRelief(ED, vD, DD, cD, aD) > sD.maxSurfacePrefabRelief) continue
                  }
                  const AD = Math.ceil(Math.sqrt(jD.dimensionX * jD.dimensionX + jD.dimensionZ * jD.dimensionZ) / 2);
                  if (!sD.allowsPrefab(ED, vD, AD, wD, wD + jD.dimensionY - 1)) continue;
                  const PD = [];
                  for (const DD of jD.chestLocations) PD.push(DD.qualityDistribution.sample(CD));
                  const ND = [];
                  for (const DD of jD.spawnerBlockLocations) ND.push(DD.mobTypeDistribution.sample(CD));
                  nD.push(this.prefabAtPoint(WD, eD, bD, wD, PD, ND))
                }
              }
            }
            return nD
          }
          prefabAtPoint(DD, ED, aD, cD, mD, kD) {
            const TD = DD.prefab,
              vD = new ND.d;
            for (let ID = 0; ID < TD.chestLocations.length; ID++) {
              const ED = TD.chestLocations[ID],
                aD = oa(DD, ED.localX, ED.localZ),
                kD = La(DD, ED.localX, ED.localZ),
                nD = cD + ED.localY;
              vD.set(aD, nD, kD, mD[ID])
            }
            const nD = new ND.d;
            for (let ID = 0; ID < TD.spawnerBlockLocations.length; ID++) {
              const ED = TD.spawnerBlockLocations[ID],
                aD = oa(DD, ED.localX, ED.localZ),
                mD = La(DD, ED.localX, ED.localZ),
                vD = cD + ED.localY,
                sD = this.mobTypeToSpawnerBlockId[kD[ID]];
              nD.set(aD, vD, mD, sD)
            }
            let sD = null;
            return (0 !== ED || aD) && (sD = qa.BLOCK_ID_MAPPINGS.getBlockIdMapping(ED, aD)), {
              ...DD,
              anchorY: cD,
              chestLocationToQuality: vD,
              spawnerBlockLocationToBlockId: nD,
              blockIdMapping: sD,
              worldBox: Xa(DD, cD)
            }
          }
          static footprintRelief(DD, ED, aD, cD, mD) {
            let TD = 1 / 0,
              vD = -1 / 0;
            const nD = aD >> 1,
              sD = cD >> 1;
            for (let ID = -nD; ID <= nD; ID += Math.max(1, nD))
              for (let aD = -sD; aD <= sD; aD += Math.max(1, sD)) {
                const cD = mD.getOrGenerate(DD + ID, ED + aD, kD.e.GroundHeight);
                TD = Math.min(TD, cD), vD = Math.max(vD, cD)
              }
            return vD - TD
          }
          getPrefabGroundingInfo(DD, ED, aD, cD, mD) {
            const kD = DD.prefab,
              TD = DD.centreX,
              vD = DD.centreZ,
              nD = [];
            if ("centre" === kD.groundingPoints) nD.push([TD, vD]);
            else
              for (const uD of kD.groundingPoints) {
                const ED = oa(DD, uD.localX, uD.localZ),
                  aD = La(DD, uD.localX, uD.localZ);
                nD.push([ED, aD])
              }
            let sD;
            const ID = kD.undergroundYInterval;
            if (null !== ID) {
              const {
                jE: DD,
                VE: aD
              } = ID;
              sD = this.getCaveGroundingInfoFromGroundingPoints(nD, kD.groundingRadius, ED, DD, aD, cD)
            } else sD = this.getSurfaceGroundingInfoFromGroundingPoints(nD, kD.groundingRadius, aD, cD, mD);
            return sD.anchorY += kD.yOffset, sD
          }
          getSurfaceGroundingInfoFromGroundingPoints(DD, ED, aD, cD, mD) {
            let vD = 1e4;
            for (const nD of DD) {
              const DD = nD[0],
                sD = nD[1];
              for (let nD = DD - ED; nD < DD + ED; nD++)
                for (let DD = sD - ED; DD < sD + ED; DD++) {
                  if (aD.getOrGenerate(nD, DD, kD.e.WaterHeight) !== TD.t) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  const ED = aD.getOrGenerate(nD, DD, kD.e.GroundHeight);
                  if (eD.isInCave(nD, ED, DD, cD)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  if (dD.d.isNearFixedPointPrefab(nD, DD, mD)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  vD = Math.min(vD, ED)
                }
            }
            return {
              anchorY: vD,
              isOnSolidGround: !0
            }
          }
          getCaveGroundingInfoFromGroundingPoints(DD, ED, aD, cD, mD, kD) {
            const TD = [];
            for (const nD of DD) {
              const DD = nD[0],
                aD = nD[1];
              for (let cD = DD - ED; cD < DD + ED; cD++)
                for (let DD = aD - ED; DD < aD + ED; DD++) uE(cD, DD, kD, !1, TD)
            }

            function vD(DD, ED) {
              return Math.floor(aD.next() * (ED - DD + 1)) + DD
            }
            if (0 === TD.length) return {
              anchorY: vD(cD, mD),
              isOnSolidGround: !0
            };
            if (function(DD, ED, aD) {
                for (let cD = 0; cD < DD.length; cD++) {
                  const mD = DD[cD];
                  (mD.floorY < ED || mD.floorY > aD) && (DD.splice(cD, 1), cD--)
                }
              }(TD, cD, mD), 0 === TD.length) return {
              anchorY: -1e4,
              isOnSolidGround: !1
            };
            return {
              anchorY: TD[vD(0, TD.length - 1)].floorY,
              isOnSolidGround: !0
            }
          }
          specialBlockIds() {
            return [this.invisibleSolidBlockId, this.emptySpawnerBlockId, this.defaultSpawnerBlockId, ...this.chestToLootChestBlockId.entries().flat()]
          }
          isLootChest(DD) {
            return void 0 !== this.chestToLootChestBlockId.reverseGet(DD)
          }
          lootChestData(DD, ED, aD, cD) {
            return new ra(0, this.seed, DD, ED, aD, cD, this.nativeLoot).generate()
          }
          getBlockFromPrefabAtPoint(DD, ED, aD, cD, mD, kD) {
            var TD, vD;
            let nD = this.getPrefabBlock(DD, ED, aD, cD, mD);
            if (0 === nD) return nD;
            var sD;
            if (nD === this.emptySpawnerBlockId && (nD = null !== (sD = cD.spawnerBlockLocationToBlockId.get(DD, ED, aD)) && void 0 !== sD ? sD : this.defaultSpawnerBlockId), nD < 0) return nD;
            if (nD = null !== (TD = null === (vD = cD.blockIdMapping) || void 0 === vD ? void 0 : vD[nD]) && void 0 !== TD ? TD : nD, this.isLootChest(nD)) {
              var ID;
              const mD = null !== (ID = cD.chestLocationToQuality.get(DD, ED, aD)) && void 0 !== ID ? ID : qa.DEFAULT_CHEST_QUALITY,
                TD = new ra(nD, this.seed, DD, ED, aD, mD, this.nativeLoot);
              kD.set(DD, ED, aD, TD)
            }
            return nD
          }
          getPrefabBlock(DD, ED, aD, cD, mD) {
            const kD = cD.prefab,
              TD = ED - cD.anchorY;
            if (TD < 0 || TD >= kD.dimensionY) return 0;
            const vD = function(DD, ED, aD) {
                if (DD.shouldSwapXZ) return Ja(DD, aD);
                return Ba(DD, ED)
              }(cD, DD, aD),
              nD = function(DD, ED, aD) {
                if (DD.shouldSwapXZ) return Ba(DD, ED);
                return Ja(DD, aD)
              }(cD, DD, aD);
            return vD < 0 || vD >= kD.dimensionX || nD < 0 || nD >= kD.dimensionZ ? 0 : mD.get(vD, TD, nD)
          }
          getDecodedPrefabSchematic(DD) {
            const ED = qa.DECODED_PREFAB_SCHEMATIC_CACHE.get(DD.schematic);
            if (void 0 !== ED) return ED;
            const {
              dimensionX: aD,
              dimensionY: cD,
              dimensionZ: mD
            } = DD, kD = gD()(new Int32Array(aD * cD * mD), [aD, cD, mD]), TD = new ND.d;
            for (const vD of DD.chestLocations) TD.set(vD.localX, vD.localY, vD.localZ, !0);
            const sD = new ND.d;
            for (const vD of DD.spawnerBlockLocations) sD.set(vD.localX, vD.localY, vD.localZ, !0);
            for (let ID = 0; ID < aD; ID += nD.y)
              for (let ED = 0; ED < cD; ED += nD.y)
                for (let uD = 0; uD < mD; uD += nD.y) {
                  const yD = gD()(new Uint16Array(nD.y * nD.y * nD.y), [nD.y, nD.y, nD.y]),
                    SD = DD.schematic.getRLEChunk((0, nD.U)(ID), (0, nD.U)(ED), (0, nD.U)(uD));
                  vD.decode(SD, yD.data);
                  const CD = Math.min(nD.y, aD - ID),
                    FD = Math.min(nD.y, cD - ED),
                    jD = Math.min(nD.y, mD - uD);
                  for (let aD = 0; aD < CD; aD++)
                    for (let cD = 0; cD < FD; cD++)
                      for (let mD = 0; mD < jD; mD++) {
                        let vD = yD.get(aD, cD, mD);
                        const nD = ID + aD,
                          SD = ED + cD,
                          CD = uD + mD;
                        if (this.invisibleSolidBlockId === vD) vD = na.GUARANTEED_AIR;
                        else if (this.emptySpawnerBlockId === vD) sD.get(nD, SD, CD) || console.error(`Empty spawner block found in prefab ${DD.schematic.name} at (${nD}, ${SD}, ${CD}) with no mob type specified. Defaulting to "${qa.DEFAULT_MOB_TYPE}" mob type.`);
                        else {
                          const ED = this.chestToLootChestBlockId.get(vD);
                          void 0 !== ED && (TD.get(nD, SD, CD) || console.error(`Chest found in prefab ${DD.schematic.name} at (${nD}, ${SD}, ${CD}) with no quality specified. Defaulting to "${qa.DEFAULT_CHEST_QUALITY}" quality.`), vD = ED)
                        }
                        kD.set(nD, SD, CD, vD)
                      }
                }
            return qa.DECODED_PREFAB_SCHEMATIC_CACHE.set(DD.schematic, kD), kD
          }
        }

        function Ba(DD, ED) {
          let aD = ED - DD.anchorX;
          return null !== DD.xRotationOffset && (aD = DD.xRotationOffset - aD), aD
        }

        function Ja(DD, ED) {
          let aD = ED - DD.anchorZ;
          return null !== DD.zRotationOffset && (aD = DD.zRotationOffset - aD), aD
        }

        function Ra(DD, ED, aD, cD, mD) {
          let kD = null,
            TD = null,
            vD = mD;
          switch (cD) {
            case 0:
              break;
            case 90:
              kD = DD.dimensionX - 1, vD = !vD;
              break;
            case 180:
              kD = DD.dimensionX - 1, TD = DD.dimensionZ - 1;
              break;
            case 270:
              TD = DD.dimensionZ - 1, vD = !vD;
              break;
            default:
              console.error(`Invalid prefab rotation: ${cD}`)
          }
          return {
            centreX: ED,
            centreZ: aD,
            anchorX: ED - (DD.dimensionX >> 1),
            anchorZ: aD - (DD.dimensionZ >> 1),
            prefab: DD,
            xRotationOffset: kD,
            zRotationOffset: TD,
            shouldSwapXZ: vD
          }
        }

        function Xa(DD, ED) {
          const {
            prefab: aD
          } = DD, cD = aD.dimensionX - 1, mD = aD.dimensionZ - 1, kD = oa(DD, 0, 0), TD = oa(DD, cD, mD), vD = La(DD, 0, 0), nD = La(DD, cD, mD);
          return {
            minX: Math.min(kD, TD),
            maxX: Math.max(kD, TD),
            jE: ED,
            VE: ED + aD.dimensionY - 1,
            minZ: Math.min(vD, nD),
            maxZ: Math.max(vD, nD)
          }
        }

        function oa(DD, ED, aD) {
          return function(DD, ED) {
            null !== DD.xRotationOffset && (ED = DD.xRotationOffset - ED);
            return ED + DD.anchorX
          }(DD, DD.shouldSwapXZ ? aD : ED)
        }

        function La(DD, ED, aD) {
          return function(DD, ED) {
            null !== DD.zRotationOffset && (ED = DD.zRotationOffset - ED);
            return ED + DD.anchorZ
          }(DD, DD.shouldSwapXZ ? ED : aD)
        }
        qa.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, qa.BLOCK_ID_MAPPINGS = void 0, qa.DEFAULT_MOB_TYPE = "Draugr Zombie", qa.DEFAULT_CHEST_QUALITY = nD.d.COMMON;
        var xa = function(DD) {
            return DD[DD.STANDARD = 0] = "STANDARD", DD[DD.FRILLED = 1] = "FRILLED", DD[DD.TALL = 2] = "TALL", DD[DD.FLAT = 3] = "FLAT", DD[DD.DROOPY = 4] = "DROOPY", DD
          }(xa || {}),
          ia = function(DD) {
            return DD[DD.TOP = 0] = "TOP", DD[DD.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", DD[DD.MIDDLE = 2] = "MIDDLE", DD[DD.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", DD[DD.BOTTOM = 4] = "BOTTOM", DD
          }(ia || {}),
          za = function(DD) {
            return DD[DD.CIRCLE = 0] = "CIRCLE", DD[DD.DIAMOND = 1] = "DIAMOND", DD
          }(za || {}),
          fa = function(DD) {
            return DD[DD.ALWAYS = 0] = "ALWAYS", DD[DD.SOMETIMES = 1] = "SOMETIMES", DD[DD.NEVER = 2] = "NEVER", DD
          }(fa || {});
        class la {
          static initCanopyGenerationSchemaByShape(DD, ED, aD, cD) {
            return this.initCanopyGenerationSchemaByFunction(aD, ((aD, mD) => {
              const kD = cD === za.CIRCLE ? Math.sqrt(aD * aD + mD * mD) : Math.max(Math.abs(aD - mD), Math.abs(aD + mD));
              return kD < DD ? fa.ALWAYS : kD < ED ? fa.SOMETIMES : fa.NEVER
            }))
          }
          static initCanopyGenerationSchemaByFunction(DD, ED) {
            const aD = new cD.d(2 * DD + 1, [-DD, -DD]);
            for (let cD = -DD; cD <= DD; cD++)
              for (let mD = -DD; mD <= DD; mD++) {
                const DD = ED(cD, mD);
                aD.set(cD, mD, DD)
              }
            return aD
          }
          constructor(DD, ED, aD, cD, kD) {
            this.Sy = aD, this.seed = cD, this.blockMetadata = kD, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
            const TD = 1 / 30;
            if (this.treeInfos = {
                [nD.r.Maple]: {
                  trunkBlockId: kD["Maple Log"].id,
                  trunkBaseId: kD["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: kD["Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: kD["Fruity Maple Leaves"].id,
                  canopyType: xa.STANDARD,
                  vineProbability: TD
                },
                [nD.r.Pine]: {
                  trunkBlockId: kD["Pine Log"].id,
                  trunkBaseId: kD["Pine Log|TreeBase|Pine"].id,
                  canopyLeavesId: kD["Pine Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: kD["Pine Cone Leaves"].id,
                  canopyType: xa.FRILLED,
                  vineProbability: 0,
                  minHeight: 5,
                  maxHeight: 7
                },
                [nD.r.Plum]: {
                  trunkBlockId: kD["Plum Log"].id,
                  trunkBaseId: kD["Plum Log|TreeBase|Plum"].id,
                  canopyLeavesId: kD["Plum Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: kD["Fruity Plum Leaves"].id,
                  canopyType: xa.STANDARD,
                  vineProbability: TD
                },
                [nD.r.Cedar]: {
                  trunkBlockId: kD["Cedar Log"].id,
                  trunkBaseId: kD["Cedar Log|TreeBase|Cedar"].id,
                  canopyLeavesId: kD["Cedar Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: xa.STANDARD,
                  vineProbability: TD
                },
                [nD.r.Aspen]: {
                  trunkBlockId: kD["Aspen Log"].id,
                  trunkBaseId: kD["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: kD["Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: xa.FRILLED,
                  vineProbability: TD,
                  minHeight: 5,
                  maxHeight: 6
                },
                [nD.r.Jungle]: {
                  trunkBlockId: kD["Jungle Log"].id,
                  trunkBaseId: kD["Jungle Log|TreeBase|Jungle"].id,
                  canopyLeavesId: kD["Jungle Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: xa.FLAT,
                  vineProbability: .5,
                  minHeight: 2,
                  maxHeight: 7
                },
                [nD.r.Palm]: {
                  trunkBlockId: kD["Palm Log"].id,
                  trunkBaseId: kD["Palm Log|TreeBase|Palm"].id,
                  canopyLeavesId: kD["Palm Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: kD["Fruity Palm Leaves"].id,
                  canopyType: xa.DROOPY,
                  vineProbability: 1 / 3,
                  minHeight: 4,
                  maxHeight: 6
                },
                [nD.r.AutumnMaple]: {
                  trunkBlockId: kD["Maple Log"].id,
                  trunkBaseId: kD["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: kD["Autumn Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: xa.STANDARD,
                  vineProbability: TD
                },
                [nD.r.Pear]: {
                  trunkBlockId: kD["Pear Log"].id,
                  trunkBaseId: kD["Pear Log|TreeBase|Pear"].id,
                  canopyLeavesId: kD["Pear Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: kD["Fruity Pear Leaves"].id,
                  canopyType: xa.TALL,
                  vineProbability: TD,
                  minHeight: 3,
                  maxHeight: 5
                },
                [nD.r.Cherry]: {
                  trunkBlockId: kD["Cherry Log"].id,
                  trunkBaseId: kD["Cherry Log|TreeBase|Cherry"].id,
                  canopyLeavesId: kD["Cherry Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: kD["Fruity Cherry Leaves"].id,
                  canopyType: xa.DROOPY,
                  vineProbability: 0,
                  minHeight: 4,
                  maxHeight: 6
                },
                [nD.r.Spectral]: {
                  trunkBlockId: kD["Spectral Log"].id,
                  trunkBaseId: kD["Spectral Log|TreeBase|Spectral"].id,
                  canopyLeavesId: kD["Spectral Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: xa.STANDARD,
                  vineProbability: 0
                },
                [nD.r.Mango]: {
                  trunkBlockId: kD["Mango Log"].id,
                  trunkBaseId: kD["Mango Log|TreeBase|Mango"].id,
                  canopyLeavesId: kD["Mango Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: kD["Fruity Mango Leaves"].id,
                  canopyType: xa.TALL,
                  vineProbability: .2,
                  minHeight: 3,
                  maxHeight: 6
                },
                [nD.r.AutumnAspen]: {
                  trunkBlockId: kD["Aspen Log"].id,
                  trunkBaseId: kD["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: kD["Autumn Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: xa.FRILLED,
                  vineProbability: TD,
                  minHeight: 5,
                  maxHeight: 6
                },
                [nD.r.Dead]: {
                  trunkBlockId: kD["Barkless Maple Log"].id,
                  trunkBaseId: kD["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: xa.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 7
                },
                [nD.r.FallenLog]: {
                  trunkBlockId: kD["Barkless Maple Log"].id,
                  trunkBaseId: kD["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: xa.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 6
                }
              }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((DD => kD[DD].id)), this.maxTreeRadius = DD.maxTreeRadius, this.Sy <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk size");
            if (this.Sy <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
            this.canopyInfos = {
              [xa.STANDARD]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [ia.TOP]: la.initCanopyGenerationSchemaByShape(.2, 1.1, 2, za.CIRCLE),
                  [ia.UPPER_MIDDLE]: null,
                  [ia.MIDDLE]: la.initCanopyGenerationSchemaByShape(1.2, 1.7, 2, za.CIRCLE),
                  [ia.LOWER_MIDDLE]: null,
                  [ia.BOTTOM]: la.initCanopyGenerationSchemaByShape(2.8, 3, 2, za.CIRCLE)
                }
              },
              [xa.FRILLED]: {
                canopyBottomOffset: -3,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [ia.TOP]: la.initCanopyGenerationSchemaByShape(.1, .1, 2, za.CIRCLE),
                  [ia.UPPER_MIDDLE]: la.initCanopyGenerationSchemaByShape(2, 2, 2, za.DIAMOND),
                  [ia.MIDDLE]: null,
                  [ia.LOWER_MIDDLE]: la.initCanopyGenerationSchemaByShape(3, 3, 2, za.DIAMOND),
                  [ia.BOTTOM]: la.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, za.CIRCLE)
                }
              },
              [xa.TALL]: {
                canopyBottomOffset: -1,
                canopyTopOffset: 2,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [ia.TOP]: la.initCanopyGenerationSchemaByShape(.8, 2, 2, za.DIAMOND),
                  [ia.UPPER_MIDDLE]: la.initCanopyGenerationSchemaByShape(1.7, 1.7, 2, za.CIRCLE),
                  [ia.MIDDLE]: null,
                  [ia.LOWER_MIDDLE]: la.initCanopyGenerationSchemaByShape(1.7, 2.2, 2, za.CIRCLE),
                  [ia.BOTTOM]: la.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, za.CIRCLE)
                }
              },
              [xa.FLAT]: {
                canopyBottomOffset: 0,
                canopyTopOffset: 1,
                radius: 3,
                canopyLevelToGenerationSchema: {
                  [ia.TOP]: la.initCanopyGenerationSchemaByShape(2.2, 2.5, 3, za.CIRCLE),
                  [ia.UPPER_MIDDLE]: la.initCanopyGenerationSchemaByFunction(3, ((DD, ED) => {
                    if (Math.sqrt(DD * DD + ED * ED) > 3.2) return fa.NEVER;
                    const aD = Math.abs(DD),
                      cD = Math.abs(ED);
                    return 1 === aD && 3 === cD || 3 === aD && 1 === cD ? fa.SOMETIMES : fa.ALWAYS
                  })),
                  [ia.MIDDLE]: null,
                  [ia.LOWER_MIDDLE]: null,
                  [ia.BOTTOM]: null
                }
              },
              [xa.DROOPY]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [ia.TOP]: la.initCanopyGenerationSchemaByShape(2, 2, 2, za.CIRCLE),
                  [ia.UPPER_MIDDLE]: la.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, za.CIRCLE),
                  [ia.MIDDLE]: null,
                  [ia.LOWER_MIDDLE]: la.initCanopyGenerationSchemaByFunction(2, ((DD, ED) => 2 === Math.abs(DD) && 2 === Math.abs(ED) ? fa.SOMETIMES : fa.ALWAYS)),
                  [ia.BOTTOM]: la.initCanopyGenerationSchemaByFunction(2, ((DD, ED) => {
                    const aD = Math.abs(DD),
                      cD = Math.abs(ED);
                    return 2 === aD && 2 === cD || 0 === aD && 1 === cD || 1 === aD && 0 === cD ? fa.ALWAYS : fa.NEVER
                  }))
                }
              }
            };
            for (const mD in this.canopyInfos) {
              const DD = this.canopyInfos[mD];
              if (DD.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${DD.radius} for canopy type "${mD}" is larger than tree radius ${this.maxTreeRadius}`)
            }
            let vD = 1e5,
              sD = 0;
            for (const mD of DD.biomeSelector.LE) mD.biome.treeMinDist && (vD = Math.min(vD, mD.biome.treeMinDist), sD = Math.max(sD, mD.biome.treeMinDist));
            this.treePointGen = new mD.d("tree", 6, !0, !1, cD, 300, aD, {
              func: DD => ED.getBiome(DD[0], DD[1]).biome.treeMinDist || sD,
              min: vD,
              max: sD
            }, !1, 2)
          }
          getTreesForChunk(DD, ED, aD, cD, mD, vD, ID) {
            const uD = [];
            for (let yD = DD - this.maxTreeRadius; yD < DD + this.Sy + this.maxTreeRadius; yD++)
              for (let DD = ED - this.maxTreeRadius; DD < ED + this.Sy + this.maxTreeRadius; DD++) {
                if (!this.treePointGen.isPoint(yD, DD)) continue;
                const ED = cD.biome(yD, DD);
                if (null !== ED.treeMinDist) {
                  if (ED.getTotalTreeChance() <= 0 && console.error("Biome", ED, "has 0 total tree chance"), aD.getOrGenerate(yD, DD, kD.e.WaterHeight) !== TD.t) continue;
                  const cD = aD.getOrGenerate(yD, DD, kD.e.GroundHeight);
                  if (eD.isInCave(yD, cD, DD, mD)) continue;
                  if (qa.isWithinPrefabClearing(yD, DD, vD)) continue;
                  if (dD.d.isNearFixedPointPrefab(yD, DD, ID)) continue;
                  const SD = new sD.f(`${yD}${DD}${this.seed}treeHeight`),
                    CD = la.getTreeTypeFromBiome(ED, SD);
                  let {
                    height: FD,
                    vineDir: jD
                  } = this.getRandTreeInfo(SD, CD);
                  if (CD === nD.r.FallenLog) {
                    jD = SD.next() < .5 ? 0 : 1;
                    for (let ED = -1; ED < FD - 1; ED++) {
                      if (aD.getOrGenerate(0 === jD ? yD + ED : yD, 0 === jD ? DD : DD + ED, kD.e.GroundHeight) !== cD) {
                        FD = 1;
                        break
                      }
                    }
                  }
                  uD.push({
                    treeX: yD,
                    treeZ: DD,
                    trunkBase: cD + 1,
                    height: FD,
                    vineDir: jD,
                    treeType: CD
                  })
                }
              }
            return uD
          }
          getRandTreeInfo(DD, ED) {
            var aD, cD;
            const mD = this.treeInfos[ED],
              kD = null !== (aD = mD.minHeight) && void 0 !== aD ? aD : this.minTreeHeight,
              TD = null !== (cD = mD.maxHeight) && void 0 !== cD ? cD : this.maxTreeHeight;
            return {
              height: Math.floor(DD.next() * (TD - kD)) + kD,
              vineDir: DD.next() < mD.vineProbability ? Math.floor(4 * DD.next()) : -1
            }
          }
          static getTreeTypeFromBiome(DD, ED) {
            const aD = Math.floor(ED.next() * DD.getTotalTreeChance());
            let cD = 0,
              mD = 0;
            for (; cD <= aD;) cD += DD.treeChances[mD].chance, mD++;
            return DD.treeChances[mD - 1].treeType
          }
          addTreesToChunk(DD, ED, aD, cD, mD) {
            for (const kD of mD) {
              const mD = new sD.f(`${kD.treeX}|${kD.treeZ}|${kD.trunkBase}|tree`);
              if (kD.treeType === nD.r.Dead || kD.treeType === nD.r.FallenLog) {
                this.addDeadTreeToChunk(DD, ED, aD, cD, kD, mD);
                continue
              }
              const TD = this.addTreeCanopyToChunk(DD, ED, aD, cD, kD, mD);
              this.addTreeTrunkToChunk(DD, ED, aD, cD, kD, TD)
            }
          }
          addDeadTreeToChunk(DD, ED, aD, cD, mD, kD) {
            const TD = this.deadWoodIds[Math.floor(kD.next() * this.deadWoodIds.length)],
              {
                treeX: vD,
                treeZ: sD,
                trunkBase: ID,
                height: uD
              } = mD,
              yD = (mD, kD, vD) => {
                mD >= ED && mD < ED + this.Sy && kD >= aD && kD < aD + this.Sy && vD >= cD && vD < cD + this.Sy && DD.set(mD - ED, kD - aD, vD - cD, TD)
              };
            if (mD.treeType === nD.r.FallenLog) {
              if (uD <= 1) return void yD(vD, ID, sD);
              for (let DD = -1; DD < uD - 1; DD++) yD(0 === mD.vineDir ? vD + DD : vD, ID, 0 === mD.vineDir ? sD : sD + DD);
              return
            }
            for (let nD = ID; nD < ID + uD; nD++) yD(vD, nD, sD);
            const SD = uD <= 3 ? 1 : 1 + Math.floor(3 * kD.next()),
              CD = ID + (uD >> 1);
            for (let nD = 0; nD < SD; nD++) {
              const DD = CD + Math.floor(kD.next() * (ID + uD - CD)),
                ED = Math.floor(4 * kD.next()),
                aD = 0 === ED ? 1 : 1 === ED ? -1 : 0,
                cD = 2 === ED ? 1 : 3 === ED ? -1 : 0;
              yD(vD + aD, DD, sD + cD), kD.next() < .5 && yD(vD + 2 * aD, DD + (kD.next() < .6 ? 1 : 0), sD + 2 * cD)
            }
            kD.next() < .35 && yD(vD, ID + uD, sD)
          }
          addTreeCanopyToChunk(DD, ED, aD, cD, mD, kD) {
            const TD = mD.treeX,
              vD = mD.treeZ,
              nD = mD.trunkBase,
              sD = nD + mD.height - 1,
              ID = this.treeInfos[mD.treeType],
              uD = this.canopyInfos[ID.canopyType],
              yD = nD + mD.height + uD.canopyBottomOffset,
              SD = nD + mD.height + uD.canopyTopOffset,
              CD = Math.max(yD, aD),
              FD = Math.min(SD, aD + this.Sy - 1);
            if (FD < CD) return yD;
            const jD = Math.max(TD - uD.radius, ED),
              VD = Math.min(TD + uD.radius, ED + this.Sy - 1);
            if (jD > VD) return yD;
            const eD = Math.max(vD - uD.radius, cD),
              bD = Math.min(vD + uD.radius, cD + this.Sy - 1);
            if (eD > bD) return yD;
            const WD = ID.canopyLeavesId,
              wD = ID.canopyLeavesWithDropId;
            return ID.canopyType === xa.FRILLED ? this.addFrilledCanopyToChunk(DD, ED, aD, cD, TD, vD, jD, VD, eD, bD, sD, WD, wD, CD, FD, SD, uD.canopyLevelToGenerationSchema, kD) : ID.canopyType === xa.TALL || ID.canopyType === xa.DROOPY ? this.addTallOrDroopyCanopyToChunk(DD, ED, aD, cD, TD, vD, jD, VD, eD, bD, sD, WD, wD, CD, FD, SD, uD.canopyLevelToGenerationSchema, kD) : ID.canopyType === xa.FLAT ? this.addFlatCanopyToChunk(DD, ED, aD, cD, TD, vD, jD, VD, eD, bD, sD, WD, wD, CD, FD, SD, uD.canopyLevelToGenerationSchema, kD) : this.addStandardCanopyToChunk(DD, ED, aD, cD, TD, vD, jD, VD, eD, bD, sD, WD, wD, CD, FD, SD, uD.canopyLevelToGenerationSchema, kD), yD
          }
          addStandardCanopyToChunk(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD, SD, CD, FD, jD, VD) {
            for (let eD = TD; eD <= vD; eD++) {
              const TD = eD - mD;
              for (let mD = SD; mD <= CD; mD++) {
                let vD;
                vD = mD === FD ? ia.TOP : mD === FD - 1 ? ia.MIDDLE : ia.BOTTOM;
                const SD = jD[vD];
                for (let CD = nD; CD <= sD; CD++) {
                  const vD = CD - kD;
                  this.applyCanopyGenerationSchema(DD, ED, aD, cD, eD, mD, CD, ID, uD, yD, TD, vD, SD, VD)
                }
              }
            }
          }
          addFrilledCanopyToChunk(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD, SD, CD, FD, jD, VD) {
            const eD = VD.next() < .7;
            for (let bD = TD; bD <= vD; bD++) {
              const TD = bD - mD;
              for (let mD = SD; mD <= CD; mD++) {
                const vD = FD - mD;
                let SD;
                if (0 === vD) SD = ia.TOP;
                else if (2 === vD) {
                  if (!eD) continue;
                  SD = ia.LOWER_MIDDLE
                } else SD = 4 === vD ? ia.BOTTOM : ia.UPPER_MIDDLE;
                const CD = jD[SD];
                for (let FD = nD; FD <= sD; FD++) {
                  const vD = FD - kD;
                  this.applyCanopyGenerationSchema(DD, ED, aD, cD, bD, mD, FD, ID, uD, yD, TD, vD, CD, VD)
                }
              }
            }
          }
          addTallOrDroopyCanopyToChunk(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD, SD, CD, FD, jD, VD) {
            for (let eD = TD; eD <= vD; eD++) {
              const TD = eD - mD;
              for (let mD = SD; mD <= CD; mD++) {
                let vD;
                vD = mD === FD ? ia.TOP : mD === FD - 1 ? ia.UPPER_MIDDLE : mD === FD - 2 ? ia.LOWER_MIDDLE : ia.BOTTOM;
                const SD = jD[vD];
                for (let CD = nD; CD <= sD; CD++) {
                  const vD = CD - kD;
                  this.applyCanopyGenerationSchema(DD, ED, aD, cD, eD, mD, CD, ID, uD, yD, TD, vD, SD, VD)
                }
              }
            }
          }
          addFlatCanopyToChunk(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD, SD, CD, FD, jD, VD) {
            for (let eD = TD; eD <= vD; eD++) {
              const TD = eD - mD;
              for (let mD = SD; mD <= CD; mD++) {
                let vD;
                mD === FD ? vD = ia.TOP : mD === FD - 1 && (vD = ia.UPPER_MIDDLE);
                const SD = jD[vD];
                for (let CD = nD; CD <= sD; CD++) {
                  const vD = CD - kD;
                  this.applyCanopyGenerationSchema(DD, ED, aD, cD, eD, mD, CD, ID, uD, yD, TD, vD, SD, VD)
                }
              }
            }
          }
          applyCanopyGenerationSchema(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD, SD) {
            if (kD <= vD && 0 === ID && 0 === uD) return;
            let CD;
            const FD = yD.get(ID, uD);
            if (FD === fa.ALWAYS) CD = nD;
            else {
              if (FD === fa.NEVER) return;
              if (FD !== fa.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${FD}`);
              if (!(SD.next() < .8)) return;
              CD = nD
            }
            null !== sD && SD.next() < 1 / 15 && (CD = sD), DD.set(mD - ED, kD - aD, TD - cD, CD)
          }
          addTreeTrunkToChunk(DD, ED, aD, cD, mD, kD) {
            const TD = ED + this.Sy,
              vD = aD + this.Sy,
              nD = cD + this.Sy,
              sD = mD.treeX,
              ID = mD.trunkBase,
              uD = mD.treeZ,
              yD = this.treeInfos[mD.treeType],
              SD = ED <= sD && sD < TD && cD <= uD && uD < nD,
              CD = aD <= ID && ID < vD,
              FD = Math.max(ID + 1, aD),
              jD = Math.min(ID + mD.height, vD) - 1;
            if (kD = Math.min(kD, vD), SD) {
              CD && DD.set(sD - ED, ID - aD, uD - cD, yD.trunkBaseId);
              for (let mD = FD; mD <= jD; mD++) DD.set(sD - ED, mD - aD, uD - cD, yD.trunkBlockId)
            }
            const VD = mD.vineDir;
            if (-1 === VD) return;
            let eD, bD = 0,
              WD = 0;
            0 === VD ? (bD = -1, eD = this.blockMetadata["Vines|meta|rot4"].id) : 1 === VD ? (WD = 1, eD = this.blockMetadata.Vines.id) : 2 === VD ? (bD = 1, eD = this.blockMetadata["Vines|meta|rot2"].id) : 3 === VD && (WD = -1, eD = this.blockMetadata["Vines|meta|rot3"].id);
            const wD = sD + bD,
              MD = uD + WD;
            if (!(wD < ED || wD >= TD || MD < cD || MD >= nD)) {
              CD && DD.set(wD - ED, ID - aD, MD - cD, eD);
              for (let mD = FD; mD < kD; mD++) DD.set(wD - ED, mD - aD, MD - cD, eD)
            }
          }
          getAllBlocksForTree(DD) {
            const ED = this.Sy >> 1,
              aD = DD.treeX - ED,
              cD = DD.trunkBase,
              mD = DD.treeZ - ED,
              kD = [],
              TD = new ha(kD, aD, cD, mD);
            return this.addTreesToChunk(TD, aD, cD, mD, [DD]), kD
          }
        }
        class ha {
          constructor(DD, ED, aD, cD) {
            this.treeBlocks = DD, this.startX = ED, this.startY = aD, this.startZ = cD
          }
          set(DD, ED, aD, cD) {
            this.treeBlocks.push({
              x: DD + this.startX,
              y: ED + this.startY,
              z: aD + this.startZ,
              id: cD
            })
          }
        }
        class Ya {
          constructor(DD, ED, aD, cD, kD, TD, vD, nD) {
            this.prefabGenerator = cD, this.seed = void 0, this.Sy = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, this.spanWaterId = void 0, this.stillWaterId = void 0, this.sandId = void 0, this.clayId = void 0, this.chalkId = void 0, this.grassBlockId = void 0, this.dirtId = void 0, this.seed = vD, this.Sy = DD, this.biomeSelector = ED, this.treeGenerator = aD, this.blockMetadata = kD, this.oreGenerator = TD, this.bedrockId = kD.Bedrock.id, this.stillWaterId = kD.Water.id, this.spanWaterId = nD ? kD["River Water"].id : this.stillWaterId, this.sandId = kD.Sand.id, this.clayId = kD.Clay.id, this.chalkId = kD.Chalk.id, this.grassBlockId = kD["Grass Block"].id, this.dirtId = kD.Dirt.id, this.riverbedFeatureGenerator = new mD.d("clay", 50, !1, !0, vD, 4, DD, null, !0)
          }
          fillChunk(DD, ED, aD, cD, mD) {
            var kD, vD;
            if (aD + this.Sy <= TD.u.bedrockLevel) return {
              specialBlocks: []
            };
            const nD = null !== (kD = null === (vD = this.nativeFill) || void 0 === vD ? void 0 : vD.fill(DD, ED, aD, cD, mD)) && void 0 !== kD ? kD : "none";
            if ("object" === typeof nD) return {
              specialBlocks: nD
            };
            "none" === nD && this.fillBaseJs(DD, ED, aD, cD, mD);
            const sD = new ND.d;
            this.fillPrefabsJs(DD, ED, aD, cD, mD.chunkPrefabs, sD), this.fillOverlaysJs(DD, ED, aD, cD, mD), this.fillFixedPointPrefabsJs(DD, ED, aD, cD, mD.fixedPointPrefabsForChunk);
            const ID = [];
            for (const TD of sD) {
              const mD = TD.val;
              if (DD.get(TD.x - ED, TD.y - aD, TD.z - cD) !== mD.getBlockId()) continue;
              const kD = mD.generate(),
                vD = [TD.x, TD.y, TD.z];
              ID.push({
                pos: vD,
                ...kD
              })
            }
            return {
              specialBlocks: ID
            }
          }
          fillBaseJs(DD, ED, aD, cD, mD) {
            const {
              heightmapVals: vD,
              caveHeightmapVals: nD,
              chunkOres: sD,
              biomeInfos: ID,
              caveDecorations: uD,
              surface: yD
            } = mD, SD = yD.minTerrainHeight, CD = yD.maxTerrainHeight;
            if (CD >= aD && SD < aD + this.Sy)
              for (let jD = ED; jD < ED + this.Sy; jD++)
                for (let mD = cD; mD < cD + this.Sy; mD++) {
                  const nD = ID.biomeIds.get(jD, mD),
                    sD = this.biomeSelector.getBiomeFromId(nD),
                    uD = vD.get(jD, mD, kD.e.GroundHeight);
                  if (uD >= aD && uD < aD + this.Sy) {
                    const nD = vD.get(jD, mD, kD.e.IsLake) === TD.l ? sD.getDryBedBlock(jD, uD, mD) : sD.getTopsoilBlock(jD, uD, mD);
                    DD.set(jD - ED, uD - aD, mD - cD, nD)
                  }
                }
            if (CD + 1 >= aD && SD - 4 < aD + this.Sy)
              for (let TD = ED; TD < ED + this.Sy; TD++)
                for (let mD = cD; mD < cD + this.Sy; mD++) {
                  const nD = ID.biomeIds.get(TD, mD),
                    sD = this.biomeSelector.getBiomeFromId(nD),
                    uD = vD.get(TD, mD, kD.e.GroundHeight),
                    yD = Math.min(uD, aD + this.Sy);
                  for (let kD = Math.max(uD - 4, aD); kD < yD; kD++) DD.set(TD - ED, kD - aD, mD - cD, sD.getLowsoilBlockType(TD, kD, mD, uD))
                }
            const FD = yD.banks;
            for (let kD = 0; kD < FD.length; kD += 3) {
              const ED = FD[kD],
                cD = FD[kD + 1] - aD,
                mD = FD[kD + 2];
              for (let aD = Math.max(cD - 4, 0); aD < Math.min(cD, this.Sy); aD++) DD.set(ED, aD, mD, this.dirtId);
              cD >= 0 && cD < this.Sy && DD.set(ED, cD, mD, this.grassBlockId)
            }
            if (CD - 4 >= aD) {
              const mD = this.biomeSelector.anyStrata;
              for (let TD = ED; TD < ED + this.Sy; TD++)
                for (let nD = cD; nD < cD + this.Sy; nD++) {
                  const sD = ID.stoneTypeIds.get(TD, nD),
                    uD = vD.get(TD, nD, kD.e.GroundHeight),
                    yD = Math.min(uD - 4, aD + this.Sy),
                    SD = mD ? this.biomeSelector.getBiomeFromId(ID.biomeIds.get(TD, nD)) : null,
                    CD = null !== SD && SD.strataDepth > 0 ? uD - 4 - SD.strataDepth : yD;
                  for (let mD = aD; mD < yD; mD++) {
                    const kD = mD >= CD ? SD.getStrataBlock(TD, mD, nD, uD) : 0;
                    DD.set(TD - ED, mD - aD, nD - cD, 0 !== kD ? kD : sD)
                  }
                }
            }
            if (CD - 4 >= aD && this.oreGenerator.addOresToChunk(DD, ED, aD, cD, 4, vD, sD), CD >= aD && (eD.addCavesToChunk(DD, ED, aD, cD, vD, nD), bE.addCaveDecorationsToChunk(DD, ED, aD, cD, this.Sy, uD)), TD.u.bedrockLevel >= aD && TD.u.bedrockLevel < aD + this.Sy)
              for (let kD = ED; kD < ED + this.Sy; kD++)
                for (let mD = cD; mD < cD + this.Sy; mD++) DD.set(kD - ED, TD.u.bedrockLevel - aD, mD - cD, this.bedrockId);
            this.addSurfaceBlocks(DD, aD, yD.flora)
          }
          fillPrefabsJs(DD, ED, aD, cD, mD, kD) {
            for (const TD of mD) {
              const mD = TD.worldBox,
                vD = Math.min(ED + this.Sy - 1, mD.maxX),
                nD = Math.min(aD + this.Sy - 1, mD.VE),
                sD = Math.min(cD + this.Sy - 1, mD.maxZ),
                ID = this.prefabGenerator.getDecodedPrefabSchematic(TD.prefab);
              for (let uD = Math.max(ED, mD.minX); uD <= vD; uD++)
                for (let vD = Math.max(aD, mD.jE); vD <= nD; vD++)
                  for (let nD = Math.max(cD, mD.minZ); nD <= sD; nD++) {
                    const mD = this.prefabGenerator.getBlockFromPrefabAtPoint(uD, vD, nD, TD, ID, kD);
                    0 !== mD && DD.set(uD - ED, vD - aD, nD - cD, mD === na.GUARANTEED_AIR ? 0 : mD)
                  }
            }
          }
          fillOverlaysJs(DD, ED, aD, mD, vD) {
            const {
              heightmapVals: nD,
              treesForChunk: ID,
              biomeInfos: uD,
              surface: yD
            } = vD, SD = yD.minTerrainHeight, CD = yD.maxTerrainHeight, FD = yD.hasWater;
            CD + this.treeGenerator.maxTreeHeight >= aD && this.treeGenerator.addTreesToChunk(DD, ED, aD, mD, ID);
            const jD = yD.water;
            for (let cD = 0; cD < jD.length; cD += 5) {
              const ED = jD[cD],
                mD = jD[cD + 1],
                kD = jD[cD + 2] - aD,
                TD = jD[cD + 3] - aD;
              for (let aD = Math.max(kD, 0); aD < Math.min(TD, this.Sy); aD++) DD.set(ED, aD, mD, this.spanWaterId);
              if (TD >= 0 && TD < this.Sy) {
                const aD = jD[cD + 4];
                DD.set(ED, TD, mD, aD === this.stillWaterId ? this.spanWaterId : aD)
              }
            }
            let VD, eD, bD;
            if (this.addSurfaceBlocks(DD, aD, yD.lilyPads), FD && CD >= aD && SD < aD + this.Sy)
              for (let WD = ED; WD < ED + this.Sy; WD++)
                for (let vD = mD; vD < mD + this.Sy; vD++) {
                  const ID = nD.get(WD, vD, kD.e.WaterHeight),
                    yD = nD.get(WD, vD, kD.e.GroundHeight);
                  if (ID !== TD.t && yD >= aD && yD < aD + this.Sy)
                    if (ID === yD) DD.set(WD - ED, yD - aD, vD - mD, this.sandId);
                    else {
                      const kD = this.riverbedFeatureGenerator.getClosestPoint(WD, vD);
                      if ((0, cD.H)(kD, WD, vD) < 100) VD === kD[0] && eD === kD[1] || (VD = kD[0], eD = kD[1], bD = new sD.f(`${this.seed}${VD}${eD}`).next() < .3 ? this.chalkId : this.clayId), DD.set(WD - ED, yD - aD, vD - mD, bD), yD - 1 >= aD && DD.set(WD - ED, yD - 1 - aD, vD - mD, bD), yD - 2 >= aD && DD.set(WD - ED, yD - 2 - aD, vD - mD, bD);
                      else {
                        const cD = uD.biomeIds.get(WD, vD),
                          kD = this.biomeSelector.getBiomeFromId(cD);
                        DD.set(WD - ED, yD - aD, vD - mD, kD.getLowsoilBlockType(WD, yD, vD, yD))
                      }
                    }
                }
          }
          fillFixedPointPrefabsJs(DD, ED, aD, cD, mD) {
            for (const kD of mD) {
              const mD = dD.d.getDecodedPrefabSchematic(kD.schematic);
              for (let TD = ED; TD < ED + this.Sy; TD++)
                for (let vD = aD; vD < aD + this.Sy; vD++)
                  for (let nD = cD; nD < cD + this.Sy; nD++) {
                    const sD = dD.d.getBlockFromFixedPointPrefab(TD, vD, nD, kD, mD);
                    0 !== sD && DD.set(TD - ED, vD - aD, nD - cD, sD)
                  }
            }
          }
          addSurfaceBlocks(DD, ED, aD) {
            for (let cD = 0; cD < aD.length; cD += 4) {
              const mD = aD[cD + 1] - ED;
              mD >= 0 && mD < this.Sy && DD.set(aD[cD], mD, aD[cD + 2], aD[cD + 3])
            }
          }
        }
        var Ua = aD(67146);
        class pa {
          constructor(DD) {
            this.closest = DD
          }
          biome(DD, ED) {
            return this.closest.getOrGenerate(DD, ED)[0].biome
          }
          biomeId(DD, ED) {
            return this.closest.getOrGenerate(DD, ED)[0].biomeId
          }
          stoneTypeId(DD, ED) {
            return this.closest.getOrGenerate(DD, ED)[0].biomeModifiers.stoneTypeId
          }
        }
        class ga {
          constructor(DD, ED, aD, cD, mD) {
            this.native = DD, this.chunkX = ED, this.chunkZ = aD, this.fixed = cD, this.caveFree = mD, this.columns = []
          }
          get(DD, ED) {
            const aD = this.columns[DD] ??= [];
            let cD = aD[ED];
            if (void 0 === cD) {
              const mD = this.native.column(this.chunkX, this.chunkZ, DD, ED, this.fixed, this.caveFree);
              cD = null === mD ? null : Float64Array.from(mD), aD[ED] = cD
            }
            return cD
          }
        }
        const Za = kD.e.NumFields,
          Oa = kD.e.NumFields + 1;
        class da {
          constructor(DD, ED) {
            this.outer = DD, this.makeJs = ED, this.js = null
          }
          generateAndSet(DD, ED, aD) {
            const cD = this.outer.get(DD, ED);
            if (null === cD) return this.js ??= this.makeJs(), void this.js.generateAndSet(DD, ED, aD);
            aD.set(DD, ED, kD.e.GroundHeight, cD[kD.e.GroundHeight]), aD.set(DD, ED, kD.e.WaterHeight, cD[kD.e.WaterHeight]), aD.set(DD, ED, kD.e.CavesAllowedBelowY, cD[kD.e.CavesAllowedBelowY]), aD.set(DD, ED, kD.e.IsLake, cD[kD.e.IsLake])
          }
        }
        class Dc {
          constructor(DD, ED, aD, cD, mD, kD, TD, vD) {
            this.biomeSelector = DD, this.chunkX = ED, this.chunkZ = aD, this.Sy = cD, this.biomeIds = mD, this.stoneIds = kD, this.outer = TD, this.js = vD
          }
          inner(DD, ED) {
            return DD >= this.chunkX && DD < this.chunkX + this.Sy && ED >= this.chunkZ && ED < this.chunkZ + this.Sy
          }
          biome(DD, ED) {
            if (this.inner(DD, ED)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(DD, ED));
            const aD = this.outer.get(DD, ED);
            return null === aD ? this.js.getOrGenerate(DD, ED)[0].biome : this.biomeSelector.getBiomeFromId(aD[Za])
          }
          biomeId(DD, ED) {
            if (this.inner(DD, ED)) return this.biomeIds.get(DD, ED);
            const aD = this.outer.get(DD, ED);
            return null === aD ? this.js.getOrGenerate(DD, ED)[0].biomeId : aD[Za]
          }
          stoneTypeId(DD, ED) {
            if (this.inner(DD, ED)) return this.stoneIds.get(DD, ED);
            const aD = this.outer.get(DD, ED);
            return null === aD ? this.js.getOrGenerate(DD, ED)[0].biomeModifiers.stoneTypeId : aD[Oa]
          }
        }
        class Ec {
          constructor(DD, ED) {
            this.native = DD, this.parts = ED
          }
          make(DD, ED) {
            const {
              parts: aD
            } = this, mD = aD.fixedPointPrefabTracker.fixedPointPrefabsForChunk(DD, ED);
            if (mD.length > yD.A) return null;
            const TD = aD.caveFreeCentre(DD, ED),
              vD = this.native.chunk(DD, ED, mD, TD);
            if (null === vD) return null;
            const nD = vD.heightmap.slice(),
              sD = new cD.d(aD.Sy, [DD, ED], vD.biomeIds.slice()),
              ID = new cD.d(aD.Sy, [DD, ED], vD.stoneIds.slice()),
              uD = null === vD.WE ? null : vD.WE.slice(),
              SD = (this.native.hasSurface ? yD.J : 0) | (null === this.native.placement ? 0 : yD.F & this.native.placement.stages),
              CD = null !== uD && 0 !== SD ? this.native.surface(DD, ED, SD) : null,
              {
                nearestFixedPrefabInfoForChunk: FD,
                fixedPointPrefabsForChunk: jD
              } = aD.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(DD, ED),
              VD = new ga(this.native, DD, ED, mD, TD),
              eD = new cD.k(aD.biomeSelector),
              bD = new da(VD, (() => aD.heightmapGenerator(eD, FD, TD))),
              WD = cD.n.fromInner(nD, aD.Sy, [DD, ED], kD.e.NumFields, bD),
              wD = null === uD ? aD.caveGenerator.getCaveHeightmapVals(DD, ED, WD) : aD.caveGenerator.getCaveHeightmapValsFromInner(DD, ED, WD, uD);
            return {
              mainBiomes: new Dc(aD.biomeSelector, DD, ED, aD.Sy, sD, ID, VD, eD),
              nearestFixedPrefabInfoForChunk: FD,
              fixedPointPrefabsForChunk: jD,
              heightmapVals: WD,
              caveHeightmapVals: wD,
              biomeInfos: () => ({
                biomeIds: sD,
                stoneTypeIds: ID
              }),
              native: CD
            }
          }
        }

        function ac(DD) {
          for (const ED in DD)
            if (null === (0, DE.c)(DD[ED])) return null;
          return DD
        }

        function cc(DD, ED) {
          if (null === ED && DD.carveGround !== oE.l.prototype.carveGround) return null;
          let aD = null;
          if (null !== ED) {
            const cD = (0, ME.h)(DD, ED);
            aD = null === cD ? null : {
              kind: "wasteland",
              tables: cD
            }
          } else if (DD.getHeightmapVal === oE.l.prototype.getHeightmapVal) {
            const ED = (0, DE.f)(DD._heightmapSimplex);
            aD = null === ED ? null : {
              kind: "octaves",
              octaves: ED
            }
          } else if (DD instanceof oE._ && DD.getHeightmapVal === oE._.prototype.getHeightmapVal) {
            const ED = (0, DE.c)(DD.ridgedNoiseAmplitude),
              cD = (0, DE.f)(DD.ridgedNoiseOctave1),
              mD = (0, DE.f)(DD.ridgedNoiseOctave2),
              kD = (0, DE.f)(DD.nonRidgedNoise);
            null !== ED && null !== cD && null !== mD && null !== kD && (aD = {
              kind: "snowyMountains",
              ridgedAmplitude: ED,
              ridged1: cD,
              ridged2: mD,
              nonRidged: kD
            })
          }
          const cD = (0, DE.c)(DD.offsettedHeight),
            mD = (0, DE.c)(DD.minDistanceFromOrigin),
            kD = (0, DE.c)(DD.waterKept);
          return null === aD || null === cD || null === mD || null === kD ? null : {
            height: aD,
            offsettedHeight: cD,
            hasScatteredLakes: Boolean(DD.hasScatteredLakes),
            minDistanceFromOrigin: mD,
            waterKept: kD
          }
        }

        function mc(DD) {
          const {
            biomeSelector: ED,
            noWaterHeightmapGenerator: aD,
            waterBodyGenerator: cD
          } = DD;
          if (32 !== DD.Sy || ED.constructor !== EE.b || 32 !== ED.Sy || aD.getNoWaterHeightmapVal !== Ua.c.prototype.getNoWaterHeightmapVal || "string" !== typeof ED.seed) return null;
          const mD = [],
            kD = [],
            TD = [];
          let vD = null;
          const nD = ED.LE;
          for (let eD = 0; eD < nD.length; eD++) {
            const {
              biome: DD,
              altBiome: aD,
              fE: cD,
              stoneFrequencies: sD
            } = nD[eD];
            let ID = mD.indexOf(DD);
            if (-1 === ID) {
              const ED = DD.wastelandTables(),
                aD = cc(DD, ED);
              if (null === aD) return null;
              if (null !== ED) {
                if (null !== vD && vD !== ED.shared) return null;
                vD = ED.shared
              }
              ID = mD.length, mD.push(DD), kD.push(aD)
            }
            let uD = -1;
            if (null !== aD && (uD = nD.findIndex((DD => DD.biome === aD)), -1 === uD)) return null;
            const yD = (0, DE.c)(ED.biomeFrequencies[eD]),
              SD = (0, DE.c)(nD[eD].stonesTotalFrequency),
              CD = cD.map((DD => {
                let {
                  stoneId: ED
                } = DD;
                return (0, DE.c)(ED)
              })),
              FD = sD.map(DE.c);
            if (null === yD || null === SD || CD.length !== FD.length || [...CD, ...FD].some((DD => null === DD))) return null;
            TD.push({
              biome: ID,
              frequency: yD,
              altEntry: uD,
              stoneIds: CD,
              stoneFrequencies: FD,
              stonesTotalFrequency: SD
            })
          }
          const sD = null === vD ? null : (0, ME.k)(vD, ED.blockMetadata),
            ID = (0, DE.j)(ED.biomePointGen),
            uD = (0, DE.f)(ED.biomeOffsetSimplex),
            yD = (0, DE.f)(aD.globalHeightmap),
            SD = (0, DE.f)(DD.heightmapPerturb),
            CD = function(DD) {
              const ED = (0, DE.f)(DD.lakeRadiusNoiseModifier),
                aD = ac({
                  gridSize: DD.gridSize,
                  cellCenterMaxOffset: DD.cellCenterMaxOffset,
                  riverMaxWidth: DD.maxRiverSettings.width,
                  riverMaxWidthAtFlux: DD.maxRiverSettings.atFlux,
                  lakeMinRadius: DD.lakeSettings.minRadius,
                  lakeMaxRadius: DD.lakeSettings.maxRadius,
                  lakeMaxRadiusAtFlux: DD.lakeSettings.maxRadiusAtFlux,
                  noLakeFluxCutoff: DD.lakeSettings.noLakeFluxCutoff,
                  widthOffset: DD.widthOffset,
                  needOutsideWaterDist: DD.needOutsideWaterBodyDist,
                  lakeRadiusNoiseAmplitude: DD.lakeRadiusNoiseAmplitude
                });
              if (DD.constructor !== fE || null === ED || "string" !== typeof DD.seed || null === aD) return null;
              const {
                lakeRadiusNoiseAmplitude: cD,
                ...mD
              } = aD;
              return {
                seed: DD.seed,
                ...mD,
                lakeRadiusNoise: ED,
                lakeRadiusNoiseAmplitude: cD
              }
            }(cD),
            FD = function(DD) {
              const ED = (0, DE.j)(DD.pointGenerator),
                aD = (0, DE.f)(DD.lakeRadiusNoiseModifier),
                cD = ac({
                  minRadius: DD.minRadius,
                  maxRadius: DD.maxRadius,
                  minGapFromHydrologyWater: DD.minGapFromHydrologyWater,
                  needOutsideWaterDist: DD.needOutsideWaterDist,
                  lakeRadiusNoiseAmplitude: DD.lakeRadiusNoiseAmplitude
                });
              if (DD.constructor !== xE || null === ED || null === aD || "string" !== typeof DD.seed || null === cD) return null;
              const {
                lakeRadiusNoiseAmplitude: mD,
                ...kD
              } = cD;
              return {
                seed: DD.seed,
                points: ED,
                ...kD,
                lakeRadiusNoise: aD,
                lakeRadiusNoiseAmplitude: mD
              }
            }(cD.scatteredLakes),
            jD = (0, DE.c)(ED.biomesTotalFrequency),
            VD = (0, DE.c)(ED.biomeOffsetBound);
          return null === ID || null === uD || null === yD || null === SD || null === CD || null === FD || null === jD || null === VD || null !== vD && null === sD ? null : {
            seed: ED.seed,
            LE: kD,
            entries: TD,
            biomesTotalFrequency: jD,
            biomePoints: ID,
            biomeOffset: uD,
            biomeOffsetBound: VD,
            globalOffset: yD,
            perturb: SD,
            bE: Boolean(cD.bE),
            water: CD,
            scatteredLakes: FD,
            wasteland: sD
          }
        }
        const kc = ["Vines|meta|rot4", "Vines", "Vines|meta|rot2", "Vines|meta|rot3"],
          Tc = ["addTreesToChunk", "addDeadTreeToChunk", "addTreeCanopyToChunk", "addTreeTrunkToChunk", "addStandardCanopyToChunk", "addFrilledCanopyToChunk", "addTallOrDroopyCanopyToChunk", "addFlatCanopyToChunk", "applyCanopyGenerationSchema"];

        function vc(DD) {
          const {
            seed: ED,
            spanWaterId: aD,
            stillWaterId: cD,
            sandId: mD,
            clayId: kD,
            chalkId: TD
          } = DD, vD = function(DD) {
            const ED = DD;
            if (!QE(DD, la, Tc) || ED.Sy !== tE || !Array.isArray(ED.deadWoodIds)) return null;
            const aD = [];
            for (let TD = 0; TD < 5; TD++) {
              const DD = ED.canopyInfos[TD];
              if (void 0 === DD) return null;
              const {
                canopyBottomOffset: mD,
                canopyTopOffset: kD,
                radius: vD,
                canopyLevelToGenerationSchema: nD
              } = DD;
              if (![vD, mD, kD].every(Number.isInteger)) return null;
              const sD = [];
              for (let ED = 0; ED < 5; ED++) {
                var cD;
                const DD = null !== (cD = nD[ED]) && void 0 !== cD ? cD : null,
                  aD = [];
                if (null !== DD)
                  for (let ED = -vD; ED <= vD; ED++)
                    for (let cD = -vD; cD <= vD; cD++) aD.push(DD.get(ED, cD));
                sD.push(null === DD ? null : aD)
              }
              aD.push({
                bottomOffset: mD,
                topOffset: kD,
                radius: vD,
                levels: sD
              })
            }
            const mD = [];
            for (const TD of Object.keys(ED.treeInfos)) {
              const {
                trunkBlockId: DD,
                trunkBaseId: cD,
                canopyLeavesId: kD,
                canopyLeavesWithDropId: vD,
                canopyType: nD
              } = ED.treeInfos[TD], sD = Number(TD);
              if (!Number.isInteger(sD) || sD < 0 || sD > 255 || !aD[nD] || void 0 === vD) return null;
              for (; mD.length <= sD;) mD.push(null);
              mD[sD] = {
                trunk: HE(DD),
                trunkBase: HE(cD),
                leaves: HE(kD),
                leavesWithDrop: null === vD ? null : HE(vD),
                canopy: nD
              }
            }
            const kD = [];
            for (const TD of kc) {
              const DD = ED.blockMetadata[TD];
              if (void 0 === DD || null === DD) return null;
              kD.push(HE(DD.id))
            }
            return {
              maxHeight: DD.maxTreeHeight,
              types: mD,
              canopies: aD,
              dead: nD.r.Dead,
              fallenLog: nD.r.FallenLog,
              deadWoods: ED.deadWoodIds.map(HE),
              vines: kD
            }
          }(DD.treeGenerator), sD = BE(DD.riverbedFeatureGenerator);
          return null !== vD && null !== sD && QE(DD, Ya, ["fillOverlaysJs", "fillPrefabsJs", "fillFixedPointPrefabsJs"]) && QE(DD.prefabGenerator, qa, ["getBlockFromPrefabAtPoint", "getPrefabBlock", "getDecodedPrefabSchematic"]) && "string" === typeof ED && (0 | cD) === cD ? {
            trees: vD,
            seed: ED,
            riverbed: sD,
            spanWater: HE(aD),
            stillWater: cD,
            sand: HE(mD),
            clay: HE(kD),
            chalk: HE(TD)
          } : null
        }
        const nc = new WeakMap;

        function sc(DD, ED, aD) {
          let cD = nc.get(DD);
          void 0 === cD && (cD = new WeakMap, nc.set(DD, cD));
          let mD = cD.get(aD);
          return void 0 === mD && (mD = new yD.b(DD, (() => {
            const DD = function(DD) {
                const {
                  dimensions: ED
                } = DD, aD = [], cD = [];
                let mD = 0;
                for (let TD = 0; TD < ED.x; TD += nD.y)
                  for (let kD = 0; kD < ED.y; kD += nD.y)
                    for (let vD = 0; vD < ED.z; vD += nD.y) {
                      const ED = DD.getRLEChunk((0, nD.U)(TD), (0, nD.U)(kD), (0, nD.U)(vD));
                      if (!(ED instanceof Uint8Array)) return null;
                      aD.push(ED), mD += ED.length, cD.push(mD)
                    }
                const kD = new Uint8Array(mD);
                return aD.forEach(((DD, ED) => {
                  kD.set(DD, cD[ED] - DD.length)
                })), {
                  bytes: kD,
                  ends: Uint32Array.from(cD)
                }
              }(aD),
              {
                x: cD,
                y: mD,
                z: kD
              } = aD.dimensions;
            return null === DD ? -1 : ED.addSchematic(cD, mD, kD, DD.bytes, DD.ends)
          })), cD.set(aD, mD)), mD.idNow()
        }
        const Ic = new Uint16Array(0),
          uc = "fixed",
          yc = new WeakMap;

        function Sc(DD, ED) {
          let aD = yc.get(DD);
          void 0 === aD && (aD = new Map, yc.set(DD, aD));
          const cD = ED.join();
          let mD = aD.get(cD);
          return void 0 === mD && (mD = new WeakMap, aD.set(cD, mD)), mD
        }
        class Cc {
          constructor(DD, ED, aD) {
            var cD;
            this.methods = ED, this.prefabGenerator = aD, this.shared = null, this.backend = void 0, this.backend = null !== (cD = DD.prefabOwner) && void 0 !== cD ? cD : DD
          }
          lookIndex(DD, ED) {
            if (null === this.shared) {
              const DD = Uint16Array.from(this.prefabGenerator.specialBlockIds());
              this.shared = {
                special: DD,
                looks: Sc(this.backend, DD)
              }
            }
            const {
              shared: aD
            } = this;
            let cD = aD.looks.get(DD);
            void 0 === cD && (cD = new Map, aD.looks.set(DD, cD));
            let mD = cD.get(ED);
            if (void 0 === mD) {
              const {
                backend: kD,
                methods: TD
              } = this, vD = ED === uc ? Ic : aD.special, nD = ED === uc || null === ED ? Ic : ED;
              mD = new yD.b(kD, (() => {
                const ED = sc(kD, TD, DD);
                return -1 === ED ? -1 : TD.addLook(ED, vD, nD)
              })), cD.set(ED, mD)
            }
            return mD.idNow()
          }
          columnValues(DD, ED, aD, cD) {
            const mD = [],
              kD = (aD, cD, mD, kD) => aD < DD + tE && cD >= DD && mD < ED + tE && kD >= ED;
            for (const vD of aD) {
              const {
                prefab: DD,
                worldBox: ED,
                blockIdMapping: aD,
                chestLocationToQuality: cD,
                spawnerBlockLocationToBlockId: TD
              } = vD;
              if (!kD(ED.minX, ED.maxX, ED.minZ, ED.maxZ)) continue;
              const {
                x: nD,
                y: sD,
                z: ID
              } = DD.schematic.dimensions, uD = this.lookIndex(DD.schematic, aD);
              if (-1 === uD || nD !== DD.dimensionX || sD !== DD.dimensionY || ID !== DD.dimensionZ) return null;
              const yD = (vD.shouldSwapXZ ? 1 : 0) | (null === vD.xRotationOffset ? 0 : 2) | (null === vD.zRotationOffset ? 0 : 4);
              mD.push(uD, ED.minX, ED.jE, ED.minZ, yD, cD.getNumItems(), TD.getNumItems()), cD.forEachUnordered(((DD, ED, aD, cD) => {
                mD.push(DD, ED, aD, cD)
              }));
              let SD = !1;
              if (TD.forEachUnordered(((DD, ED, cD, kD) => {
                  var TD;
                  const vD = null !== (TD = null === aD || void 0 === aD ? void 0 : aD[kD]) && void 0 !== TD ? TD : kD;
                  SD ||= this.prefabGenerator.isLootChest(vD), mD.push(DD, ED, cD, vD)
                })), SD) return null
            }
            for (const {
                schematic: vD,
                bottomLeftX: nD,
                bottomLeftZ: sD,
                floorY: ID,
                topRightX: uD,
                topRightZ: yD
              }
              of cD) {
              if (!kD(nD, uD, sD, yD)) continue;
              const DD = this.lookIndex(vD, uc);
              if (-1 === DD) return null;
              mD.push(DD, nD, ID, sD, 8, 0, 0)
            }
            const TD = Int32Array.from(mD);
            return TD.every(((DD, ED) => DD === mD[ED])) ? TD : null
          }
        }
        const Fc = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];

        function jc(DD) {
          if (!(DD instanceof oE.l)) return null;
          if ((0, ME.f)(DD)) return {
            wasteland: !0
          };
          const ED = oE.l.prototype;
          if (Fc.every((aD => DD[aD] === ED[aD]))) return {
            snowy: !1,
            topsoil: HE(DD.topsoilBlockType),
            lowsoil: HE(DD.lowsoilBlockType)
          };
          const aD = oE._.prototype;
          if (DD.getTopsoilBlock !== aD.getTopsoilBlock || DD.getLowsoilBlockType !== aD.getLowsoilBlockType || DD.getDryBedBlock !== ED.getDryBedBlock || DD.getStrataBlock !== ED.getStrataBlock) return null;
          const cD = [];
          for (const ID of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
            var mD;
            const ED = null === (mD = DD.blockMetadata) || void 0 === mD ? void 0 : mD[ID];
            if (void 0 === ED || null === ED) return null;
            cD.push(HE(ED.id))
          }
          const [kD, TD, vD, nD, sD] = cD;
          return {
            snowy: !0,
            snow: kD,
            stone: TD,
            grass: vD,
            rockyDirt: nD,
            dirt: sD
          }
        }

        function Vc(DD, ED, aD) {
          return (0 | DD) === DD && (0 | ED) === ED && (0 | aD) === aD
        }
        class ec {
          constructor(DD, ED, aD, cD, mD) {
            this.methods = ED, this.tables = aD, this.prefabGenerator = cD, this.caveFreeCentre = mD, this.registration = void 0, this.prefabs = void 0, this.isWasteland = void 0, this.prefabs = null === aD.spec.overlays ? null : new Cc(DD, ED, cD), this.isWasteland = aD.spec.LE.some((DD => "wasteland" in DD)), this.registration = new yD.b(DD, (() => ED.addFill(aD.spec)))
          }
          idNow() {
            return this.registration.idNow()
          }
          get isWhole() {
            return null !== this.prefabs
          }
          prefabValues(DD, ED, aD, cD) {
            var mD, kD;
            return null !== (mD = null === (kD = this.prefabs) || void 0 === kD ? void 0 : kD.columnValues(DD, ED, aD, cD)) && void 0 !== mD ? mD : null
          }
          out() {
            return this.methods.fillOut()
          }
          fill(DD, ED, aD, cD, mD) {
            var kD;
            const TD = DD.data;
            if (this.isWasteland || !(TD instanceof Uint16Array) || 32768 !== TD.length || 0 !== DD.offset || 1024 !== DD.stride[0] || 32 !== DD.stride[1] || 1 !== DD.stride[2] || !Vc(ED, aD, cD)) return "none";
            const {
              methods: vD
            } = this, nD = this.registration.idNow(), sD = this.caveFreeCentre(ED, cD);
            let ID = vD.fillChunk(nD, ED, aD, cD, sD);
            if (ID === yD.x) {
              const DD = this.prefabValues(ED, cD, mD.chunkPrefabs, mD.fixedPointPrefabsForChunk),
                kD = function(DD, ED, aD, cD, mD) {
                  var kD, TD;
                  const {
                    heightmapVals: vD,
                    biomeInfos: nD,
                    caveHeightmapVals: sD,
                    chunkOres: ID,
                    caveDecorations: uD,
                    surface: yD,
                    treesForChunk: SD
                  } = cD;
                  if (16 !== sD.numCaveTypes || sD.Sy !== tE || sD.caveTypeToBlockIds !== DD.caveTypeToBlockIds || sD.caveTypePrioritization !== DD.caveTypePrioritization || !(ID instanceof Int32Array) || !(yD.banks instanceof Int32Array) || !(yD.flora instanceof Int32Array) || !(yD.water instanceof Int32Array) || !(yD.lilyPads instanceof Int32Array)) return null;
                  const CD = null !== (kD = null === (TD = vD.int16DataAt) || void 0 === TD ? void 0 : TD.call(vD, ED, aD)) && void 0 !== kD ? kD : null,
                    FD = nD.biomeIds.int16DataAt(ED, aD),
                    jD = nD.stoneTypeIds.int16DataAt(ED, aD),
                    VD = sD.int16DataAt(ED, aD);
                  if (null === CD || null === FD || null === jD || null === VD) return null;
                  const eD = new Float64Array(4 * uD.length);
                  uD.forEach(((DD, ED) => {
                    eD[4 * ED] = DD.x, eD[4 * ED + 1] = DD.y, eD[4 * ED + 2] = DD.z, eD[4 * ED + 3] = DD.Ln
                  }));
                  const bD = null === mD ? [] : SD,
                    WD = new Int32Array(6 * bD.length);
                  let wD = 0;
                  for (const {
                      treeX: MD,
                      treeZ: AD,
                      trunkBase: PD,
                      height: ND,
                      vineDir: GD,
                      treeType: tD
                    }
                    of bD)
                    for (const DD of [MD, AD, PD, ND, GD, tD])
                      if (WD[wD] = DD, WD[wD++] !== DD) return null;
                  return {
                    heightmap: CD,
                    biomeIds: FD,
                    stoneIds: jD,
                    WE: VD,
                    hE: ID,
                    AE: eD,
                    banks: yD.banks,
                    flora: yD.flora,
                    trees: WD,
                    water: yD.water,
                    lilyPads: yD.lilyPads,
                    hasWater: yD.hasWater,
                    prefabs: mD,
                    minTerrainHeight: yD.minTerrainHeight,
                    maxTerrainHeight: yD.maxTerrainHeight
                  }
                }(this.tables, ED, cD, mD, DD);
              if (null === kD || !vD.fillColumn(nD, ED, cD, sD, kD)) return "none";
              ID = vD.fillChunk(nD, ED, aD, cD, sD)
            }
            if (ID === yD.g) return [];
            const uD = ID === yD.o ? "base" : null !== (kD = this.specialBlocksOf(ID)) && void 0 !== kD ? kD : "none";
            return "none" !== uD && TD.set(vD.fillOut()), uD
          }
          specialBlocksOf(DD) {
            return DD === yD.g ? [] : (DD & yD.k) === yD.u ? this.lootChests(DD >> yD.s) : null
          }
          lootChests(DD) {
            if (0 === DD) return [];
            const ED = this.methods.fillChests(DD).slice();
            return Array.from({
              length: DD
            }, ((DD, aD) => {
              const [cD, mD, kD, TD] = ED.subarray(4 * aD);
              return {
                pos: [cD, mD, kD],
                ...this.prefabGenerator.lootChestData(cD, mD, kD, TD)
              }
            }))
          }
        }

        function bc(DD, ED, aD) {
          const cD = [];
          let mD = 0;
          for (; mD < DD.length;) {
            if (mD + wc > DD.length) return null;
            const kD = ED.prefabs[DD[mD]],
              TD = DD[mD + 6],
              vD = DD[mD + 7],
              nD = mD + wc + TD + vD;
            if (void 0 === kD || TD !== kD.chestLocations.length || vD !== kD.spawnerBlockLocations.length || nD > DD.length) return null;
            const sD = kD.transformationsEnabled ? ED.rotationValues[DD[mD + 3]] : 0,
              ID = !!kD.transformationsEnabled && ED.mirrorValues[DD[mD + 4]];
            if (void 0 === sD || void 0 === ID) return null;
            const uD = [];
            for (let ED = 0; ED < TD; ED++) {
              const aD = Wc(kD.chestLocations[ED].qualityDistribution, DD[mD + wc + ED]);
              if (void 0 === aD) return null;
              uD.push(aD)
            }
            const yD = [];
            for (let ED = 0; ED < vD; ED++) {
              const aD = Wc(kD.spawnerBlockLocations[ED].mobTypeDistribution, DD[mD + wc + TD + ED]);
              if (void 0 === aD) return null;
              yD.push(aD)
            }
            const SD = Ra(kD, DD[mD + 1], DD[mD + 2], sD, ID);
            cD.push(aD.prefabAtPoint(SD, sD, ID, DD[mD + 5], uD, yD)), mD = nD
          }
          return cD
        }

        function Wc(DD, ED) {
          var aD;
          return null === (aD = DD.distribution[ED]) || void 0 === aD ? void 0 : aD.value
        }
        const wc = 8,
          Mc = 6;
        class Ac {
          constructor(DD, ED, aD, cD, mD, kD) {
            this.methods = DD, this.terrain = ED, this.fill = aD, this.parts = cD, this.live = mD, this.prefabGenerator = kD
          }
          make(DD, ED, aD) {
            if (!Vc(DD, ED, aD)) return null;
            const {
              methods: cD,
              parts: mD
            } = this, kD = mD.fixedPointPrefabTracker.fixedPointPrefabsForChunk(DD, aD);
            if (kD.length > yD.A) return null;
            const TD = this.fill.idNow();
            let vD = cD.makeChunk(this.terrain.idNow(), TD, DD, ED, aD, kD, mD.caveFreeCentre(DD, aD));
            if (vD === yD.f) {
              const mD = bc(cD.chunkPrefabs(), this.live, this.prefabGenerator),
                nD = null === mD ? null : this.fill.prefabValues(DD, aD, mD, kD);
              if (null === nD) return null;
              vD = cD.finishChunk(TD, DD, ED, aD, nD)
            }
            const nD = this.fill.specialBlocksOf(vD);
            return null === nD ? null : {
              blocks: this.fill.out(),
              specialBlocks: nD
            }
          }
        }
        var Pc = aD(67158);
        let Nc = null;
        class Gc {
          constructor(DD, ED, aD, mD, TD, vD, nD, sD, ID, SD, CD) {
            var FD, jD, VD, bD, WD, wD, MD, AD, PD;
            if (this.Sy = DD, this.hashChunkContents = ID, this.Ea = CD, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSelector = void 0, this.fixedPointPrefabTracker = void 0, this.noWaterHeightmapGenerator = void 0, this.heightmapPerturb = void 0, this.waterBodyGenerator = void 0, this.needOutsideWaterDist = 15, this.mostRecentlyAccessedChunkColumnPos = [0, 0], this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = void 0, this.chunkFiller = void 0, this.surfaceGenerator = void 0, this.terrainParts = void 0, this.nativeColumnTerrain = void 0, this.nativePlacementLive = void 0, this.nativeChunks = void 0, this.cactusIds = void 0, !Nc) {
              const DD = TD ? 1750 : 125;
              Nc = new uD.b("chunk columns", DD, 4e4)
            }
            this.chunkColumnInfos = Nc.partition(), this.cactusIds = new Set([ED.Cactus.id, ED["Fat Cactus"].id]), this.caveGenerator = new eD(mD, DD, ED, null !== (FD = null === nD || void 0 === nD ? void 0 : nD.WE.ME) && void 0 !== FD ? FD : "Lava");
            const ND = new PE(ED, mD, DD, null !== (jD = null === nD || void 0 === nD ? void 0 : nD.hE) && void 0 !== jD ? jD : [...AE, ...null !== (VD = null === sD || void 0 === sD ? void 0 : sD.Da) && void 0 !== VD ? VD : []]),
              GD = {
                Sy: DD,
                blockMetadata: ED,
                worldGenerator: this,
                seed: mD,
                biomeOpts: {
                  oreGenerator: ND
                }
              },
              tD = null !== (bD = null === nD || void 0 === nD ? void 0 : nD.LE) && void 0 !== bD ? bD : null,
              KD = null !== (WD = null === sD || void 0 === sD ? void 0 : sD.buildBiomes) && void 0 !== WD ? WD : null,
              HD = null !== tD ? (0, EE.c)(tD, GD) : null !== KD ? this.buildTerrainBiomes(KD, GD) : (0, EE.e)(GD);
            this.biomeSelector = new EE.b(this, ND, mD, DD, ED, HD), this.treeGenerator = new la(this, this.biomeSelector, DD, mD, ED), this.fixedPointPrefabTracker = new dD.d(vD, DD), this.prefabGenerator = new qa({
              seed: mD,
              Sy: DD,
              blockMetadata: ED,
              itemMetadata: aD,
              typeSettings: {
                [kD.j.SURFACE]: {
                  densitySettings: {
                    [kD.i.MEDIUM]: {
                      minDistanceBetweenPrefabs: 100
                    },
                    [kD.i.HIGH]: {
                      minDistanceBetweenPrefabs: 50
                    },
                    [kD.i.VERY_HIGH]: {
                      minDistanceBetweenPrefabs: 25
                    }
                  }
                },
                [kD.j.UNDERGROUND]: {
                  densitySettings: {
                    [kD.i.MEDIUM]: {
                      minDistanceBetweenPrefabs: 80
                    },
                    [kD.i.HIGH]: null,
                    [kD.i.VERY_HIGH]: null
                  }
                }
              },
              prefabSize: this.prefabSize
            }), this.noWaterHeightmapGenerator = new Ua.c((0, Ua.e)(mD)), this.heightmapPerturb = new cD.g([{
              amplitude: 1,
              frequency: 1 / 14
            }, {
              amplitude: 5,
              frequency: 1 / 65
            }, {
              amplitude: 20,
              frequency: .004
            }], `${mD}HeightmapPerturb`);
            let QD = 0;
            for (const {
                amplitude: cD
              }
              of this.heightmapPerturb.customOctaves) QD += cD;
            this.waterBodyGenerator = new fE(this.biomeSelector, this.noWaterHeightmapGenerator, mD, DD, QD, this.needOutsideWaterDist, TD, null === (wD = null === nD || void 0 === nD ? void 0 : nD.bE) || void 0 === wD || wD), this.caveDecorationGenerator = new bE(ED, DD, mD, null !== (MD = null === nD || void 0 === nD ? void 0 : nD.WE.AE) && void 0 !== MD ? MD : null), this.surfaceGenerator = new GE(DD, this.biomeSelector, mD, ED), this.chunkFiller = new Ya(DD, this.biomeSelector, this.treeGenerator, this.prefabGenerator, ED, ND, mD, SD), this.terrainParts = {
              Sy: DD,
              biomeSelector: this.biomeSelector,
              caveGenerator: this.caveGenerator,
              fixedPointPrefabTracker: this.fixedPointPrefabTracker,
              closestBiomesForChunk: (DD, ED) => this.getClosestBiomesForChunk(DD, ED),
              heightmapGenerator: (DD, ED, aD) => new Ua.b(DD, ED, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator, aD),
              caveFreeCentre: (ED, aD) => (0, Pc.c)(ED, aD, DD, this.Ea)
            };
            const rD = (0, yD.cb)((() => mc(this)), this.caveGenerator.nativeCaves, (() => XE(this)), (() => OE(this)));
            this.nativeColumnTerrain = null === rD ? null : new Ec(rD, this.terrainParts), this.nativePlacementLive = null !== (AD = null === rD || void 0 === rD || null === (PD = rD.placement) || void 0 === PD ? void 0 : PD.live) && void 0 !== AD ? AD : null, this.chunkFiller.nativeFill = function(DD, ED, aD) {
              const cD = (0, yD.gb)(),
                mD = null === cD || void 0 === cD ? void 0 : cD.fill;
              if (!yD.C || void 0 === mD) return null;
              const kD = DD();
              return null === kD ? null : new ec(cD, mD, kD, ED, aD)
            }((() => function(DD) {
              const {
                biomeSelector: ED,
                chunkFiller: aD,
                caveGenerator: cD
              } = DD;
              if (DD.Sy !== tE || !QE(aD, Ya, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || aD.Sy !== tE || aD.biomeSelector !== ED || !QE(ED, EE.b, ["getBiomeFromId"]) || !QE(aD.oreGenerator, PE, ["addOresToChunk"]) || aD.oreGenerator.Sy !== tE) return null;
              const mD = [];
              for (const SD of ED.LE) {
                const DD = jc(null === SD || void 0 === SD ? void 0 : SD.biome);
                if (null === DD) return null;
                if (SD.biome.strataDepth > 0 && !("wasteland" in DD)) return null;
                mD.push(DD)
              }
              const {
                numCaveTypes: kD,
                caveTypeToBlockId: TD,
                caveTypePrioritization: vD
              } = cD.caveMetadataForChunkCache;
              if (16 !== kD || !Array.isArray(TD) || !Array.isArray(vD)) return null;
              const nD = [];
              for (const SD of vD) {
                if (!Number.isInteger(SD) || SD < 0 || SD >= 16) return null;
                nD.push(SD)
              }
              const sD = [];
              for (let SD = 0; SD < 16; SD++) {
                const DD = TD[SD];
                if ("number" === typeof DD) sD.push({
                  block: HE(DD)
                });
                else if (nD.includes(SD)) {
                  const ED = pE(DD);
                  if (null === ED) return null;
                  sD.push({
                    Pv: ED.spec,
                    values: ED.values.map(HE)
                  })
                } else sD.push({
                  block: 0
                })
              }
              const {
                bedrockId: ID,
                dirtId: uD,
                grassBlockId: yD
              } = aD;
              return {
                spec: {
                  LE: mD,
                  WE: sD,
                  priority: nD,
                  bedrock: HE(ID),
                  dirt: HE(uD),
                  grass: HE(yD),
                  overlays: vc(aD)
                },
                caveTypeToBlockIds: TD,
                caveTypePrioritization: vD
              }
            }(this)), this.prefabGenerator, this.terrainParts.caveFreeCentre), this.nativeChunks = function(DD, ED, aD, cD) {
              var mD, kD;
              const TD = null === (mD = (0, yD.gb)()) || void 0 === mD ? void 0 : mD.chunk,
                vD = null !== (kD = null === DD || void 0 === DD ? void 0 : DD.placement) && void 0 !== kD ? kD : null;
              return void 0 !== TD && null !== DD && DD.hasSurface && null !== vD && (vD.stages & yD.F) === yD.F && null !== ED && ED.isWhole ? new Ac(TD, DD, ED, aD, vD.live, cD) : null
            }(rD, this.chunkFiller.nativeFill, this.terrainParts, this.prefabGenerator)
          }
          setCaveFreeStarts(DD) {
            this.Ea = DD, this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = Nc.partition()
          }
          getChunk(DD, ED, aD, cD) {
            try {
              var mD;
              const {
                blocks: kD,
                specialBlocks: TD
              } = null !== (mD = this.nativeChunk(ED, aD, cD)) && void 0 !== mD ? mD : {
                blocks: DD.data,
                ...this.getChunkInternal(DD, ED, aD, cD)
              };
              return {
                hash: this.hashChunkContents(kD, JSON.stringify(TD)),
                specialBlocks: TD
              }
            } catch (kD) {
              return console.log(kD.stack), void console.error(kD.stack)
            }
          }
          getDistToLakeEdge(DD, ED, aD) {
            return this.waterBodyGenerator.getDistToScatteredLakeEdge(DD, ED, aD)
          }
          getOresForChunkColumn(DD, ED) {
            const aD = this.Sy,
              cD = Math.floor(DD / aD) * aD,
              mD = Math.floor(ED / aD) * aD,
              kD = Math.floor(aD / 2);
            return this.getClosestBiomesForChunk(cD, mD).getOrGenerate(cD + kD, mD + kD)[0].biome.oreGenerator.getOreBlocksForChunk(cD, mD)
          }
          getGroundColumn(DD, ED) {
            const aD = Math.floor(DD / this.Sy) * this.Sy,
              cD = Math.floor(ED / this.Sy) * this.Sy,
              {
                heightmapVals: mD,
                caveHeightmapVals: TD,
                treesForChunk: vD,
                chunkPrefabs: nD,
                surface: sD
              } = this.getInfoForChunkColumn(aD, cD),
              ID = mD.get(DD, ED, kD.e.GroundHeight);
            return {
              eE: ID,
              hasWater: mD.get(DD, ED, kD.e.WaterHeight) > ID,
              hasCaveOpening: eD.isInCave(DD, ID, ED, TD),
              isOccupied: vD.some((aD => {
                let {
                  treeX: cD,
                  treeZ: mD
                } = aD;
                return cD === DD && mD === ED
              })) || nD.some((aD => {
                let {
                  worldBox: cD
                } = aD;
                return cD.minX <= DD && DD <= cD.maxX && cD.minZ <= ED && ED <= cD.maxZ && cD.VE > ID
              })) || GE.hasFloraAt(sD, DD - aD, ED - cD, this.cactusIds)
            }
          }
          buildTerrainBiomes(DD, ED) {
            const aD = DD({
              ...ED,
              biomeAt: (DD, ED) => this.biomeSelector.getBiome(DD, ED).biome
            });
            if (0 === aD.length) throw new Error("A world-gen terrain must build at least one biome");
            const cD = new Map;
            for (const {
                biome: kD
              }
              of aD) {
              var mD;
              if ((null !== (mD = cD.get(kD.key)) && void 0 !== mD ? mD : kD) !== kD) throw new Error(`A world-gen terrain built two biomes keyed "${kD.key}"`);
              cD.set(kD.key, kD)
            }
            return [...aD]
          }
          getPrefabLootChests(DD, ED, aD, cD, mD) {
            const kD = new Map;
            for (const nD of this.prefabGenerator.getLootPrefabCentres(DD, ED, aD, cD, this.biomeSelector)) {
              var TD;
              if (void 0 !== mD && nD.prefab.name !== mD) continue;
              const DD = `${Math.floor(nD.x/this.Sy)}|${Math.floor(nD.z/this.Sy)}`,
                ED = null !== (TD = kD.get(DD)) && void 0 !== TD ? TD : [];
              ED.push(nD), kD.set(DD, ED)
            }
            const vD = [];
            for (const nD of kD.values()) {
              const DD = Math.floor(nD[0].x / this.Sy) * this.Sy,
                ED = Math.floor(nD[0].z / this.Sy) * this.Sy,
                {
                  mainBiomes: aD,
                  nearestFixedPrefabInfoForChunk: cD,
                  heightmapVals: mD,
                  caveHeightmapVals: kD
                } = this.getColumnTerrain(DD, ED),
                TD = this.prefabGenerator.getPrefabsForChunk(DD, ED, mD, aD, kD, cD, this.biomeSelector);
              for (const sD of TD) {
                if (!nD.some((DD => DD.x === sD.centreX && DD.z === sD.centreZ && DD.prefab === sD.prefab))) continue;
                const DD = null !== sD.prefab.undergroundYInterval;
                for (const {
                    x: ED,
                    y: aD,
                    z: cD
                  }
                  of sD.chestLocationToQuality.entries()) vD.push({
                  x: ED,
                  y: aD,
                  z: cD,
                  underground: DD,
                  yE: sD.prefab.name
                })
              }
            }
            return vD
          }
          nativeChunk(DD, ED, aD) {
            return null === this.nativeChunks || void 0 !== this.chunkColumnInfos.get(DD, aD) ? null : this.nativeChunks.make(DD, ED, aD)
          }
          getChunkInternal(DD, ED, aD, cD) {
            return this.chunkFiller.fillChunk(DD, ED, aD, cD, this.getInfoForChunkColumn(ED, cD))
          }
          getInfoForChunkColumn(DD, ED) {
            var aD, cD, mD;
            if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === DD && this.mostRecentlyAccessedChunkColumnPos[1] === ED) return this.mostRecentlyAccessedChunkColumn;
            const kD = this.chunkColumnInfos.get(DD, ED);
            if (kD) return this.mostRecentlyAccessedChunkColumnPos[0] = DD, this.mostRecentlyAccessedChunkColumnPos[1] = ED, this.mostRecentlyAccessedChunkColumn = kD, kD;
            const TD = this.getColumnTerrain(DD, ED),
              {
                mainBiomes: vD,
                nearestFixedPrefabInfoForChunk: nD,
                fixedPointPrefabsForChunk: sD,
                heightmapVals: ID,
                caveHeightmapVals: uD,
                native: yD
              } = TD,
              SD = null !== yD && void 0 !== yD && yD.prefabs && null !== this.nativePlacementLive ? bc(yD.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
              CD = null !== SD && void 0 !== SD ? SD : this.prefabGenerator.getPrefabsForChunk(DD, ED, ID, vD, uD, nD, this.biomeSelector),
              FD = null !== yD && void 0 !== yD && yD.trees ? function(DD) {
                const ED = [];
                for (let aD = 0; aD + Mc <= DD.length; aD += Mc) ED.push({
                  treeX: DD[aD],
                  treeZ: DD[aD + 1],
                  trunkBase: DD[aD + 2],
                  height: DD[aD + 3],
                  vineDir: DD[aD + 4],
                  treeType: DD[aD + 5]
                });
                return ED
              }(yD.trees) : this.treeGenerator.getTreesForChunk(DD, ED, ID, vD, uD, CD, nD);
            let jD = null !== (aD = null === yD || void 0 === yD ? void 0 : yD.hE) && void 0 !== aD ? aD : null;
            if (null === jD) {
              jD = vD.biome(DD + Math.floor(this.Sy / 2), ED + Math.floor(this.Sy / 2)).oreGenerator.getOreBlocksForChunk(DD, ED)
            }
            const VD = null !== (cD = null === yD || void 0 === yD ? void 0 : yD.AE) && void 0 !== cD ? cD : this.caveDecorationGenerator.getDecorationsForChunkColumn(DD, ED, ID, uD),
              eD = TD.biomeInfos(),
              bD = null !== (mD = null === yD || void 0 === yD ? void 0 : yD.surface) && void 0 !== mD ? mD : this.surfaceGenerator.getInfoForChunkColumn(DD, ED, ID, uD, eD, nD),
              WD = {
                biomeInfos: eD,
                heightmapVals: ID.viewJustInnerChunk(),
                caveHeightmapVals: uD.viewJustInnerChunk(),
                treesForChunk: FD,
                chunkPrefabs: CD,
                chunkOres: jD,
                fixedPointPrefabsForChunk: sD,
                caveDecorations: VD,
                surface: bD
              };
            return this.mostRecentlyAccessedChunkColumnPos[0] = DD, this.mostRecentlyAccessedChunkColumnPos[1] = ED, this.mostRecentlyAccessedChunkColumn = WD, this.chunkColumnInfos.set(DD, ED, WD), WD
          }
          getColumnTerrain(DD, ED) {
            var aD, mD;
            return null !== (aD = null === (mD = this.nativeColumnTerrain) || void 0 === mD ? void 0 : mD.make(DD, ED)) && void 0 !== aD ? aD : function(DD, ED, aD) {
              const mD = DD.closestBiomesForChunk(ED, aD),
                {
                  nearestFixedPrefabInfoForChunk: TD,
                  fixedPointPrefabsForChunk: vD
                } = DD.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(ED, aD),
                nD = DD.heightmapGenerator(mD, TD, DD.caveFreeCentre(ED, aD)),
                sD = cD.n.create(DD.Sy, [ED, aD], kD.e.NumFields, nD),
                ID = DD.caveGenerator.getCaveHeightmapVals(ED, aD, sD),
                uD = new pa(mD);
              return {
                mainBiomes: uD,
                nearestFixedPrefabInfoForChunk: TD,
                fixedPointPrefabsForChunk: vD,
                heightmapVals: sD,
                caveHeightmapVals: ID,
                biomeInfos: () => DD.biomeSelector.getBiomeInfoForChunkFill(ED, aD, uD),
                native: null
              }
            }(this.terrainParts, DD, ED)
          }
          getClosestBiomesForChunk(DD, ED) {
            return cD.r.create(this.Sy, [DD, ED], this.biomeSelector)
          }
        }
      },
      67158: (DD, ED, aD) => {
        aD.d(ED, {
          c: () => TD,
          d: () => vD
        });
        const cD = 50,
          mD = {
            x: 0,
            z: 0
          };

        function kD(DD) {
          return 1e3 * Math.round((DD - 300) / 1e3) + 300
        }

        function TD(DD, ED, aD, cD) {
          const TD = DD + aD / 2,
            vD = ED + aD / 2,
            nD = Math.max(Math.abs(TD), Math.abs(vD));
          if (null === cD) {
            if (nD < 5e3) return mD;
            const DD = kD(TD),
              ED = kD(vD);
            return Math.max(Math.abs(DD), Math.abs(ED)) > 1e4 ? {
              x: DD,
              z: ED
            } : null
          }
          let sD = mD,
            ID = nD;
          for (const mD of cD) {
            const DD = Math.max(Math.abs(mD.x - TD), Math.abs(mD.z - vD));
            DD < ID && (sD = mD, ID = DD)
          }
          return sD
        }

        function vD(DD, ED, aD) {
          return null !== DD && Math.abs(ED - DD.x) < cD && Math.abs(aD - DD.z) < cD
        }
      },
      67046: (DD, ED, aD) => {
        aD.d(ED, {
          c: () => kD,
          f: () => TD,
          j: () => vD
        });
        var cD = aD(67055),
          mD = aD(67057);

        function kD(DD) {
          return "number" === typeof DD ? DD : null
        }

        function TD(DD) {
          if (!(DD instanceof mD.g) || DD.getOctaves !== mD.g.prototype.getOctaves) return null;
          const ED = [],
            aD = [],
            cD = [],
            TD = DD.customOctaves;
          for (let mD = 0; mD < TD.length; mD++) {
            const vD = kD(TD[mD].amplitude),
              nD = kD(TD[mD].frequency);
            if (null === vD || null === nD) return null;
            ED.push(`${DD.seed}${mD}`), aD.push(vD), cD.push(nD)
          }
          return {
            seeds: ED,
            amplitudes: aD,
            frequencies: cD
          }
        }

        function vD(DD) {
          if (DD.constructor !== cD.d || DD.useJitteredGrid || null !== DD.variableDensitySettings || !DD.useKthClosestPoint || "string" !== typeof DD.seed) return null;
          const ED = kD(DD.gridSize - (DD.customCellGap || DD.minDist)),
            aD = kD(DD.gridSize),
            mD = kD(DD.minDist);
          return null === ED || null === aD || null === mD ? null : {
            seed: DD.seed,
            gridSize: aD,
            minDistance: mD,
            shapeSize: ED
          }
        }
      },
      67044: (DD, ED, aD) => {
        aD.d(ED, {
          b: () => TD,
          f: () => sD,
          h: () => uD,
          j: () => yD,
          k: () => SD
        });
        var cD = aD(67046);
        const mD = ["dustFlats", "scorchedMesa", "shatteredHighlands", "ruinFields", "saltFlats", "survivorGrove"],
          kD = ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore", "Dead Bush", "Dry Fat Cactus", "Bone Block", "Grass", "Tall Grass", "Tall Grass|Top"],
          TD = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"],
          vD = 65535;

        function nD(DD) {
          return Number.isInteger(DD) && DD >= 0 && DD <= vD
        }

        function sD(DD) {
          return null !== DD.wastelandTables()
        }

        function ID(DD) {
          const ED = [];
          for (const aD of DD) {
            const DD = (0, cD.f)(aD);
            if (null === DD) return null;
            ED.push(DD)
          }
          return ED
        }

        function uD(DD, ED) {
          const aD = mD.indexOf(ED.look),
            kD = ID(ED.heights),
            {
              lowsoilBlockType: TD,
              strataDepth: vD
            } = DD,
            sD = (0, cD.c)(ED.canyonCut),
            uD = (0, cD.c)(ED.outcropChance);
          return -1 !== aD && null !== kD && null !== sD && null !== uD && nD(TD) && nD(vD) ? {
            look: aD,
            heights: kD,
            canyonCut: sD,
            outcropChance: uD,
            lowsoil: TD,
            strataDepth: vD
          } : null
        }

        function yD(DD) {
          let {
            floraSalt: ED,
            floraChances: aD,
            outcropChance: mD
          } = DD;
          const kD = TD.map((DD => {
            var ED;
            return null !== (ED = aD[DD]) && void 0 !== ED ? ED : 0
          }));
          return [ED, mD, ...kD].map(cD.c).includes(null) ? null : {
            salt: 0 | ED,
            chances: kD,
            outcropChance: mD
          }
        }

        function SD(DD, ED) {
          const aD = ID([DD.globalHeight, DD.canyon, DD.canyonWarp, DD.canyonMask, DD.patch, DD.fine]),
            mD = kD.map((DD => {
              var aD;
              return null === (aD = ED[DD]) || void 0 === aD ? void 0 : aD.id
            }));
          if (null === (0, cD.c)(DD.salt) || null === aD || !mD.every(nD)) return null;
          const [TD, vD, sD, uD, yD, SD] = aD;
          return {
            salt: 0 | DD.salt,
            globalHeight: TD,
            canyon: vD,
            canyonWarp: sD,
            canyonMask: uD,
            patch: yD,
            fine: SD,
            blocks: mD
          }
        }
      },
      67060: (DD, ED, aD) => {
        aD.d(ED, {
          A: () => cD,
          C: () => yD,
          D: () => uD,
          F: () => ID,
          J: () => vD,
          M: () => nD,
          O: () => sD,
          P: () => kD,
          R: () => mD,
          S: () => TD,
          V: () => tD,
          Z: () => rD,
          b: () => AD,
          bb: () => ND,
          cb: () => HD,
          f: () => VD,
          g: () => FD,
          gb: () => MD,
          ib: () => wD,
          k: () => bD,
          o: () => jD,
          s: () => eD,
          u: () => SD,
          x: () => CD
        });
        const cD = 16,
          mD = 1,
          kD = 2,
          TD = 4,
          vD = mD | kD | TD,
          nD = 8,
          sD = 16,
          ID = nD | sD,
          uD = !0,
          yD = !0,
          SD = 1,
          CD = 2,
          FD = 4,
          jD = 5,
          VD = 6,
          eD = 8,
          bD = (1 << eD) - 1;
        let WD = null;

        function wD(DD, ED) {
          const aD = WD;
          WD = DD;
          try {
            return ED()
          } finally {
            WD = aD
          }
        }

        function MD() {
          return WD
        }
        class AD {
          constructor(DD, ED) {
            this.backend = DD, this.add = ED, this.id = 0, this.generation = 0, this.register()
          }
          idNow() {
            return this.generation !== this.backend.generation.value && this.register(), this.id
          }
          register() {
            const DD = this.backend.generation.value;
            this.id = this.add(), this.generation = DD
          }
        }
        class PD {
          constructor(DD, ED, aD, cD, mD) {
            this.backend = DD, this.registration = void 0, this.registration = new AD(DD, (() => void 0 === mD ? DD.addOctaves(ED, aD, cD) : DD.addThreshold(ED, aD, cD, mD.remaining, mD.low, mD.high)))
          }
          getOctaves(DD, ED) {
            return this.backend.octaves(this.registration.idNow(), DD, ED)
          }
        }

        function ND(DD, ED, aD) {
          const cD = WD;
          if (null === cD) return null;
          const mD = ED.map(((ED, aD) => `${DD}${aD}`)),
            kD = ED.map((DD => {
              let {
                amplitude: ED
              } = DD;
              return ED
            })),
            TD = ED.map((DD => {
              let {
                frequency: ED
              } = DD;
              return ED
            }));
          return new PD(cD, mD, kD, TD, aD)
        }
        class GD {
          constructor(DD, ED) {
            this.backend = DD, this.registration = void 0, this.registration = new AD(DD, (() => DD.addCaves(ED)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(DD, ED, aD) {
            return this.backend.cavesChunk(this.registration.idNow(), DD, ED, aD)
          }
          column(DD, ED, aD, cD) {
            return this.backend.cavesColumn(this.registration.idNow(), DD, ED, aD, cD)
          }
        }

        function tD(DD) {
          return null === WD ? null : new GD(WD, DD)
        }
        class KD {
          constructor(DD, ED, aD, cD, mD) {
            this.backend = DD, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== cD, this.placement = mD, this.registration = new AD(DD, (() => DD.addTerrain(ED, null === aD ? null : aD.idNow(), cD, null === mD ? null : mD.spec)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(DD, ED, aD, cD) {
            return this.backend.terrainChunk(this.registration.idNow(), DD, ED, aD, cD)
          }
          column(DD, ED, aD, cD, mD, kD) {
            return this.backend.terrainColumn(this.registration.idNow(), DD, ED, aD, cD, mD, kD)
          }
          surface(DD, ED, aD) {
            return this.backend.terrainSurface(this.registration.idNow(), DD, ED, aD)
          }
        }

        function HD(DD, ED, aD, cD) {
          const mD = WD;
          if (null === mD) return null;
          const kD = DD();
          return null === kD ? null : new KD(mD, kD, ED, null === ED ? null : aD(), null === ED ? null : cD())
        }
        class QD {
          constructor(DD, ED) {
            this.backend = DD, this.registration = void 0, this.registration = new AD(DD, (() => DD.addLoot(ED)))
          }
          chest(DD, ED, aD, cD) {
            return this.backend.lootChest(this.registration.idNow(), DD, ED, aD, cD)
          }
        }

        function rD(DD) {
          const ED = WD;
          if (null === ED) return null;
          const aD = DD();
          return null === aD ? null : new QD(ED, aD)
        }
      },
      67057: (DD, ED, aD) => {
        aD.d(ED, {
          c: () => iD,
          d: () => GD,
          g: () => PD,
          j: () => ND,
          k: () => rD,
          n: () => XD,
          r: () => QD,
          v: () => wD,
          w: () => WD,
          x: () => AD,
          z: () => jD,
          C: () => MD,
          D: () => bD,
          H: () => eD
        });
        var cD = aD(67020),
          mD = aD.n(cD);
        const kD = .5 * (Math.sqrt(3) - 1),
          TD = (3 - Math.sqrt(3)) / 6,
          vD = 1 / 3,
          nD = 1 / 6,
          sD = (Math.sqrt(5) - 1) / 4,
          ID = (5 - Math.sqrt(5)) / 20,
          uD = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
          yD = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
        const SD = class {
          constructor() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
            const ED = "function" == typeof DD ? DD : function(DD) {
              let ED = 0,
                aD = 0,
                cD = 0,
                mD = 1;
              const kD = function() {
                let DD = 4022871197;
                return function(ED) {
                  ED = ED.toString();
                  for (let aD = 0; aD < ED.length; aD++) {
                    DD += ED.charCodeAt(aD);
                    let cD = .02519603282416938 * DD;
                    DD = cD >>> 0, cD -= DD, cD *= DD, DD = cD >>> 0, cD -= DD, DD += 4294967296 * cD
                  }
                  return 2.3283064365386963e-10 * (DD >>> 0)
                }
              }();
              ED = kD(" "), aD = kD(" "), cD = kD(" "), ED -= kD(DD), ED < 0 && (ED += 1);
              aD -= kD(DD), aD < 0 && (aD += 1);
              cD -= kD(DD), cD < 0 && (cD += 1);
              return function() {
                const DD = 2091639 * ED + 2.3283064365386963e-10 * mD;
                return ED = aD, aD = cD, cD = DD - (mD = 0 | DD)
              }
            }(DD);
            this.p = function(DD) {
              const ED = new Uint8Array(256);
              for (let aD = 0; aD < 256; aD++) ED[aD] = aD;
              for (let aD = 0; aD < 255; aD++) {
                const cD = aD + ~~(DD() * (256 - aD)),
                  mD = ED[aD];
                ED[aD] = ED[cD], ED[cD] = mD
              }
              return ED
            }(ED), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
            for (let aD = 0; aD < 512; aD++) this.perm[aD] = this.p[255 & aD], this.permMod12[aD] = this.perm[aD] % 12
          }
          noise2D(DD, ED) {
            const aD = this.permMod12,
              cD = this.perm;
            let mD = 0,
              vD = 0,
              nD = 0;
            const sD = (DD + ED) * kD,
              ID = Math.floor(DD + sD),
              yD = Math.floor(ED + sD),
              SD = (ID + yD) * TD,
              CD = DD - (ID - SD),
              FD = ED - (yD - SD);
            let jD, VD;
            CD > FD ? (jD = 1, VD = 0) : (jD = 0, VD = 1);
            const eD = CD - jD + TD,
              bD = FD - VD + TD,
              WD = CD - 1 + 2 * TD,
              wD = FD - 1 + 2 * TD,
              MD = 255 & ID,
              AD = 255 & yD;
            let PD = .5 - CD * CD - FD * FD;
            if (PD >= 0) {
              const DD = 3 * aD[MD + cD[AD]];
              PD *= PD, mD = PD * PD * (uD[DD] * CD + uD[DD + 1] * FD)
            }
            let ND = .5 - eD * eD - bD * bD;
            if (ND >= 0) {
              const DD = 3 * aD[MD + jD + cD[AD + VD]];
              ND *= ND, vD = ND * ND * (uD[DD] * eD + uD[DD + 1] * bD)
            }
            let GD = .5 - WD * WD - wD * wD;
            if (GD >= 0) {
              const DD = 3 * aD[MD + 1 + cD[AD + 1]];
              GD *= GD, nD = GD * GD * (uD[DD] * WD + uD[DD + 1] * wD)
            }
            return 70 * (mD + vD + nD)
          }
          noise3D(DD, ED, aD) {
            const cD = this.permMod12,
              mD = this.perm;
            let kD, TD, sD, ID;
            const yD = (DD + ED + aD) * vD,
              SD = Math.floor(DD + yD),
              CD = Math.floor(ED + yD),
              FD = Math.floor(aD + yD),
              jD = (SD + CD + FD) * nD,
              VD = DD - (SD - jD),
              eD = ED - (CD - jD),
              bD = aD - (FD - jD);
            let WD, wD, MD, AD, PD, ND;
            VD >= eD ? eD >= bD ? (WD = 1, wD = 0, MD = 0, AD = 1, PD = 1, ND = 0) : VD >= bD ? (WD = 1, wD = 0, MD = 0, AD = 1, PD = 0, ND = 1) : (WD = 0, wD = 0, MD = 1, AD = 1, PD = 0, ND = 1) : eD < bD ? (WD = 0, wD = 0, MD = 1, AD = 0, PD = 1, ND = 1) : VD < bD ? (WD = 0, wD = 1, MD = 0, AD = 0, PD = 1, ND = 1) : (WD = 0, wD = 1, MD = 0, AD = 1, PD = 1, ND = 0);
            const GD = VD - WD + nD,
              tD = eD - wD + nD,
              KD = bD - MD + nD,
              HD = VD - AD + 2 * nD,
              QD = eD - PD + 2 * nD,
              rD = bD - ND + 2 * nD,
              qD = VD - 1 + .5,
              BD = eD - 1 + .5,
              JD = bD - 1 + .5,
              RD = 255 & SD,
              XD = 255 & CD,
              oD = 255 & FD;
            let LD = .6 - VD * VD - eD * eD - bD * bD;
            if (LD < 0) kD = 0;
            else {
              const DD = 3 * cD[RD + mD[XD + mD[oD]]];
              LD *= LD, kD = LD * LD * (uD[DD] * VD + uD[DD + 1] * eD + uD[DD + 2] * bD)
            }
            let xD = .6 - GD * GD - tD * tD - KD * KD;
            if (xD < 0) TD = 0;
            else {
              const DD = 3 * cD[RD + WD + mD[XD + wD + mD[oD + MD]]];
              xD *= xD, TD = xD * xD * (uD[DD] * GD + uD[DD + 1] * tD + uD[DD + 2] * KD)
            }
            let iD = .6 - HD * HD - QD * QD - rD * rD;
            if (iD < 0) sD = 0;
            else {
              const DD = 3 * cD[RD + AD + mD[XD + PD + mD[oD + ND]]];
              iD *= iD, sD = iD * iD * (uD[DD] * HD + uD[DD + 1] * QD + uD[DD + 2] * rD)
            }
            let zD = .6 - qD * qD - BD * BD - JD * JD;
            if (zD < 0) ID = 0;
            else {
              const DD = 3 * cD[RD + 1 + mD[XD + 1 + mD[oD + 1]]];
              zD *= zD, ID = zD * zD * (uD[DD] * qD + uD[DD + 1] * BD + uD[DD + 2] * JD)
            }
            return 32 * (kD + TD + sD + ID)
          }
          noise4D(DD, ED, aD, cD) {
            const mD = this.perm;
            let kD, TD, vD, nD, uD;
            const SD = (DD + ED + aD + cD) * sD,
              CD = Math.floor(DD + SD),
              FD = Math.floor(ED + SD),
              jD = Math.floor(aD + SD),
              VD = Math.floor(cD + SD),
              eD = (CD + FD + jD + VD) * ID,
              bD = DD - (CD - eD),
              WD = ED - (FD - eD),
              wD = aD - (jD - eD),
              MD = cD - (VD - eD);
            let AD = 0,
              PD = 0,
              ND = 0,
              GD = 0;
            bD > WD ? AD++ : PD++, bD > wD ? AD++ : ND++, bD > MD ? AD++ : GD++, WD > wD ? PD++ : ND++, WD > MD ? PD++ : GD++, wD > MD ? ND++ : GD++;
            const tD = AD >= 3 ? 1 : 0,
              KD = PD >= 3 ? 1 : 0,
              HD = ND >= 3 ? 1 : 0,
              QD = GD >= 3 ? 1 : 0,
              rD = AD >= 2 ? 1 : 0,
              qD = PD >= 2 ? 1 : 0,
              BD = ND >= 2 ? 1 : 0,
              JD = GD >= 2 ? 1 : 0,
              RD = AD >= 1 ? 1 : 0,
              XD = PD >= 1 ? 1 : 0,
              oD = ND >= 1 ? 1 : 0,
              LD = GD >= 1 ? 1 : 0,
              xD = bD - tD + ID,
              iD = WD - KD + ID,
              zD = wD - HD + ID,
              fD = MD - QD + ID,
              lD = bD - rD + 2 * ID,
              hD = WD - qD + 2 * ID,
              YD = wD - BD + 2 * ID,
              UD = MD - JD + 2 * ID,
              pD = bD - RD + 3 * ID,
              gD = WD - XD + 3 * ID,
              ZD = wD - oD + 3 * ID,
              OD = MD - LD + 3 * ID,
              dD = bD - 1 + 4 * ID,
              DE = WD - 1 + 4 * ID,
              EE = wD - 1 + 4 * ID,
              aE = MD - 1 + 4 * ID,
              cE = 255 & CD,
              mE = 255 & FD,
              kE = 255 & jD,
              TE = 255 & VD;
            let vE = .6 - bD * bD - WD * WD - wD * wD - MD * MD;
            if (vE < 0) kD = 0;
            else {
              const DD = mD[cE + mD[mE + mD[kE + mD[TE]]]] % 32 * 4;
              vE *= vE, kD = vE * vE * (yD[DD] * bD + yD[DD + 1] * WD + yD[DD + 2] * wD + yD[DD + 3] * MD)
            }
            let nE = .6 - xD * xD - iD * iD - zD * zD - fD * fD;
            if (nE < 0) TD = 0;
            else {
              const DD = mD[cE + tD + mD[mE + KD + mD[kE + HD + mD[TE + QD]]]] % 32 * 4;
              nE *= nE, TD = nE * nE * (yD[DD] * xD + yD[DD + 1] * iD + yD[DD + 2] * zD + yD[DD + 3] * fD)
            }
            let sE = .6 - lD * lD - hD * hD - YD * YD - UD * UD;
            if (sE < 0) vD = 0;
            else {
              const DD = mD[cE + rD + mD[mE + qD + mD[kE + BD + mD[TE + JD]]]] % 32 * 4;
              sE *= sE, vD = sE * sE * (yD[DD] * lD + yD[DD + 1] * hD + yD[DD + 2] * YD + yD[DD + 3] * UD)
            }
            let IE = .6 - pD * pD - gD * gD - ZD * ZD - OD * OD;
            if (IE < 0) nD = 0;
            else {
              const DD = mD[cE + RD + mD[mE + XD + mD[kE + oD + mD[TE + LD]]]] % 32 * 4;
              IE *= IE, nD = IE * IE * (yD[DD] * pD + yD[DD + 1] * gD + yD[DD + 2] * ZD + yD[DD + 3] * OD)
            }
            let uE = .6 - dD * dD - DE * DE - EE * EE - aE * aE;
            if (uE < 0) uD = 0;
            else {
              const DD = mD[cE + 1 + mD[mE + 1 + mD[kE + 1 + mD[TE + 1]]]] % 32 * 4;
              uE *= uE, uD = uE * uE * (yD[DD] * dD + yD[DD + 1] * DE + yD[DD + 2] * EE + yD[DD + 3] * aE)
            }
            return 27 * (kD + TD + vD + nD + uD)
          }
        };
        var CD = aD(67039),
          FD = aD(67060);

        function jD(DD, ED, aD) {
          return Math.abs(DD[0] - ED) + Math.abs(DD[1] - aD)
        }

        function VD(DD, ED) {
          const aD = DD[0] - ED[0],
            cD = DD[1] - ED[1];
          return aD * aD + cD * cD
        }

        function eD(DD, ED, aD) {
          const cD = DD[0] - ED,
            mD = DD[1] - aD;
          return cD * cD + mD * mD
        }

        function bD(DD, ED, aD) {
          const cD = DD[0] - ED,
            mD = DD[1] - aD;
          return Math.sqrt(cD * cD + mD * mD)
        }

        function WD(DD, ED, aD) {
          const cD = VD(ED, aD),
            mD = ((DD[0] - ED[0]) * (aD[0] - ED[0]) + (DD[1] - ED[1]) * (aD[1] - ED[1])) / cD;
          let kD, TD, vD;
          return mD < 0 ? (kD = ED[0], TD = ED[1], vD = 0) : mD > 1 ? (kD = aD[0], TD = aD[1], vD = 1) : (kD = ED[0] + mD * (aD[0] - ED[0]), TD = ED[1] + mD * (aD[1] - ED[1]), vD = mD), {
            Pv: bD(DD, kD, TD),
            fracAlong: vD,
            lineSegmentLength: Math.sqrt(cD)
          }
        }

        function wD(DD, ED, aD) {
          const cD = VD(ED, aD),
            mD = ((DD[0] - ED[0]) * (aD[0] - ED[0]) + (DD[1] - ED[1]) * (aD[1] - ED[1])) / cD;
          return bD(DD, ED[0] + mD * (aD[0] - ED[0]), ED[1] + mD * (aD[1] - ED[1]))
        }

        function MD(DD) {
          if (Math.abs(DD[0]) < 1e-4) DD[0] = 0, DD[1] = 1;
          else {
            const ED = Math.sqrt(DD[0] * DD[0] + DD[1] * DD[1]);
            DD[0] = DD[0] / ED, DD[1] = DD[1] / ED
          }
        }

        function AD(DD) {
          let ED = 0;
          for (const {
              amplitude: aD
            }
            of DD.customOctaves) ED += aD;
          return ED
        }
        class PD {
          constructor(DD, ED) {
            if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== ED, "Seed must be defined"), this.customOctaves = DD, this.seed = ED, this.native = (0, FD.bb)(ED, DD), null === this.native)
              for (let aD = 0; aD < DD.length; aD++) this._simplexes.push(new SD(`${ED}${aD}`))
          }
          maxMagnitude() {
            let DD = 1;
            for (const {
                amplitude: ED
              }
              of this.customOctaves) DD += Math.abs(ED);
            return DD
          }
          getOctaves(DD, ED) {
            if (null !== this.native) return this.native.getOctaves(DD, ED);
            let aD = 0;
            for (let cD = 0; cD < this.customOctaves.length; cD++) {
              const {
                amplitude: mD,
                frequency: kD
              } = this.customOctaves[cD];
              aD += this._simplexes[cD].noise2D(DD * kD, ED * kD) * mD
            }
            return aD
          }
        }
        class ND {
          constructor(DD, ED, aD) {
            this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== aD, "Seed must be defined"), this.customOctaves = DD, this.threshold = ED, this.remainingAmplitudes = new Array(DD.length);
            let cD = 0;
            for (let mD = this.remainingAmplitudes.length - 1; mD >= 0; mD--) cD += this.customOctaves[mD].amplitude, this.remainingAmplitudes[mD] = cD;
            if (this.native = (0, FD.bb)(aD, DD, {
                remaining: this.remainingAmplitudes,
                low: ED.low,
                high: ED.high
              }), null === this.native)
              for (let mD = 0; mD < DD.length; mD++) this._simplexes.push(new SD(`${aD}${mD}`))
          }
          getOctaves(DD, ED) {
            if (null !== this.native) return this.native.getOctaves(DD, ED);
            let aD = 0;
            for (let cD = 0; cD < this.customOctaves.length; cD++) {
              if (aD - this.remainingAmplitudes[cD] > this.threshold.high || aD + this.remainingAmplitudes[cD] < this.threshold.low) return CD.e;
              const {
                amplitude: mD,
                frequency: kD
              } = this.customOctaves[cD];
              aD += this._simplexes[cD].noise2D(DD * kD, ED * kD) * mD
            }
            return aD
          }
        }
        class GD {
          constructor(DD, ED) {
            let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(DD * DD);
            this.chunkBottomLeft = ED, this.array = void 0, this.array = mD()(aD, [DD, DD])
          }
          set(DD, ED, aD) {
            this.array.set(DD - this.chunkBottomLeft[0], ED - this.chunkBottomLeft[1], aD)
          }
          get(DD, ED) {
            return this.array.get(DD - this.chunkBottomLeft[0], ED - this.chunkBottomLeft[1])
          }
          int16DataAt(DD, ED) {
            return this.chunkBottomLeft[0] === DD && this.chunkBottomLeft[1] === ED ? this.array.data : null
          }
        }
        class tD {
          constructor(DD, ED, aD, cD) {
            let kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(DD * DD * aD * cD);
            if (this.chunkBottomLeft = ED, this.chunkTopRight = void 0, this.array = void 0, kD.length !== DD * DD * aD * cD) throw new Error(`Int16FourDArray data holds ${kD.length} values, not ${DD*DD*aD*cD}`);
            this.chunkTopRight = [this.chunkBottomLeft[0] + DD - 1, this.chunkBottomLeft[1] + DD - 1], this.array = mD()(kD, [DD, DD, aD, cD])
          }
          isInBounds(DD, ED) {
            return DD >= this.chunkBottomLeft[0] && DD <= this.chunkTopRight[0] && ED >= this.chunkBottomLeft[1] && ED <= this.chunkTopRight[1]
          }
          set(DD, ED, aD, cD, mD) {
            this.array.set(DD - this.chunkBottomLeft[0], ED - this.chunkBottomLeft[1], aD, cD, mD)
          }
          get(DD, ED, aD, cD) {
            return this.array.get(DD - this.chunkBottomLeft[0], ED - this.chunkBottomLeft[1], aD, cD)
          }
          int16DataAt(DD, ED) {
            return this.chunkBottomLeft[0] === DD && this.chunkBottomLeft[1] === ED ? this.array.data : null
          }
          fill(DD) {
            for (let ED = 0; ED < this.array.shape[0]; ED++)
              for (let aD = 0; aD < this.array.shape[1]; aD++)
                for (let cD = 0; cD < this.array.shape[2]; cD++)
                  for (let mD = 0; mD < this.array.shape[3]; mD++) this.array.set(ED, aD, cD, mD, DD)
          }
        }
        class KD {
          constructor(DD, ED, aD) {
            let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(DD * DD * aD);
            this.chunkBottomLeft = ED, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + DD - 1, this.chunkBottomLeft[1] + DD - 1], this.array = mD()(cD, [DD, DD, aD])
          }
          isInBounds(DD, ED) {
            return DD >= this.chunkBottomLeft[0] && DD <= this.chunkTopRight[0] && ED >= this.chunkBottomLeft[1] && ED <= this.chunkTopRight[1]
          }
          set(DD, ED, aD, cD) {
            this.array.set(DD - this.chunkBottomLeft[0], ED - this.chunkBottomLeft[1], aD, cD)
          }
          get(DD, ED, aD) {
            return this.array.get(DD - this.chunkBottomLeft[0], ED - this.chunkBottomLeft[1], aD)
          }
          int16DataAt(DD, ED) {
            return this.chunkBottomLeft[0] === DD && this.chunkBottomLeft[1] === ED ? this.array.data : null
          }
        }
        class HD {
          constructor(DD, ED) {
            let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.chunkBottomLeft = ED, this.needOutsideChunkDist = aD, this.chunkTopRight = void 0, this.array = void 0;
            const cD = DD + 2 * aD,
              kD = new Array(cD * cD);
            this.chunkTopRight = [this.chunkBottomLeft[0] + DD - 1, this.chunkBottomLeft[1] + DD - 1], this.array = mD()(kD, [cD, cD])
          }
          isInBounds(DD, ED) {
            return DD >= this.chunkBottomLeft[0] && DD <= this.chunkTopRight[0] && ED >= this.chunkBottomLeft[1] && ED <= this.chunkTopRight[1]
          }
          set(DD, ED, aD) {
            this.array.set(DD - this.chunkBottomLeft[0] + this.needOutsideChunkDist, ED - this.chunkBottomLeft[1] + this.needOutsideChunkDist, aD)
          }
          get(DD, ED) {
            return this.array.get(DD - this.chunkBottomLeft[0] + this.needOutsideChunkDist, ED - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
          }
        }
        class QD {
          constructor(DD, ED) {
            this.innerContiguousArray = DD, this.generator = ED, this.outerSparseArray = []
          }
          static create(DD, ED, aD) {
            const cD = new HD(DD, ED);
            for (let mD = ED[0]; mD < ED[0] + DD; mD++)
              for (let kD = ED[1]; kD < ED[1] + DD; kD++) {
                const DD = aD.generate(mD, kD);
                cD.set(mD, kD, DD)
              }
            return new QD(cD, aD)
          }
          getOrGenerate(DD, ED) {
            var aD;
            if (this.innerContiguousArray.isInBounds(DD, ED)) return this.innerContiguousArray.get(DD, ED);
            let cD = null === (aD = this.outerSparseArray[DD]) || void 0 === aD ? void 0 : aD[ED];
            return void 0 !== cD || (cD = this.generator.generate(DD, ED), this.outerSparseArray[DD] || (this.outerSparseArray[DD] = []), this.outerSparseArray[DD][ED] = cD), cD
          }
        }
        class rD {
          constructor(DD) {
            this.generator = DD, this.cache = new Map
          }
          getOrGenerate(DD, ED) {
            let aD = this.cache.get(DD);
            if (void 0 !== aD) {
              const DD = aD.get(ED);
              if (void 0 !== DD) return DD
            } else aD = new Map, this.cache.set(DD, aD);
            const cD = this.generator.generate(DD, ED);
            return aD.set(ED, cD), cD
          }
        }
        class qD {
          constructor() {
            this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
          }
          get(DD, ED) {
            if (DD !== this.lastX || ED !== this.lastZ) {
              var aD;
              const cD = null === (aD = this.columns[DD]) || void 0 === aD ? void 0 : aD[ED];
              if (void 0 === cD) return;
              this.keep(DD, ED, cD)
            }
            return this.lastColumn
          }
          getOrCreate(DD, ED) {
            return DD === this.lastX && ED === this.lastZ || this.keep(DD, ED, (this.columns[DD] ??= [])[ED] ??= []), this.lastColumn
          }
          keep(DD, ED, aD) {
            this.lastX = DD, this.lastZ = ED, this.lastColumn = aD
          }
        }
        class BD {
          constructor() {
            this.columns = new qD
          }
          get(DD, ED, aD) {
            var cD;
            return null === (cD = this.columns.get(DD, ED)) || void 0 === cD ? void 0 : cD[aD]
          }
          set(DD, ED, aD, cD) {
            this.columns.getOrCreate(DD, ED)[aD] = cD
          }
        }
        class JD {
          constructor(DD, ED) {
            this.outerSparseArray = DD, this.innerContiguousArray = ED
          }
          get(DD, ED, aD) {
            if (this.innerContiguousArray.isInBounds(DD, ED)) return this.innerContiguousArray.get(DD, ED, aD);
            const cD = this.outerSparseArray.get(DD, ED, aD);
            if (void 0 === cD) throw new Error(`Number not found for x=${DD}, z=${ED}, thirdIndex=${aD}`);
            return cD
          }
          int16DataAt(DD, ED) {
            return this.innerContiguousArray.int16DataAt(DD, ED)
          }
        }
        const RD = new class {
          get(DD, ED, aD) {}
        };
        class XD {
          constructor(DD, ED) {
            this.innerContiguousArray = DD, this.generator = ED, this.outerSparseArray = new BD
          }
          static create(DD, ED, aD, cD) {
            const mD = new KD(DD, ED, aD);
            for (let kD = ED[0]; kD < ED[0] + DD; kD++)
              for (let aD = ED[1]; aD < ED[1] + DD; aD++) cD.generateAndSet(kD, aD, mD);
            return new XD(mD, cD)
          }
          static fromInner(DD, ED, aD, cD, mD) {
            return new XD(new KD(ED, aD, cD, DD), mD)
          }
          getOrGenerate(DD, ED, aD) {
            if (this.innerContiguousArray.isInBounds(DD, ED)) return this.innerContiguousArray.get(DD, ED, aD);
            {
              const cD = this.outerSparseArray.get(DD, ED, aD);
              if (void 0 !== cD) return cD
            }
            return this.generator.generateAndSet(DD, ED, this.outerSparseArray), this.outerSparseArray.get(DD, ED, aD)
          }
          viewJustInnerChunk() {
            return new JD(RD, this.innerContiguousArray)
          }
        }
        class oD {
          constructor() {
            this.columns = new qD
          }
          get(DD, ED, aD, cD) {
            var mD, kD;
            return null === (mD = this.columns.get(DD, ED)) || void 0 === mD || null === (kD = mD[aD]) || void 0 === kD ? void 0 : kD[cD]
          }
          set(DD, ED, aD, cD, mD) {
            const kD = this.columns.getOrCreate(DD, ED);
            kD[aD] || (kD[aD] = []), kD[aD][cD] = mD
          }
        }
        class LD {
          constructor(DD, ED) {
            this.outerSparseArray = DD, this.innerContiguousArray = ED
          }
          get(DD, ED, aD, cD) {
            if (this.innerContiguousArray.isInBounds(DD, ED)) return this.innerContiguousArray.get(DD, ED, aD, cD);
            const mD = this.outerSparseArray.get(DD, ED, aD, cD);
            if (void 0 === mD) throw new Error(`Number not found for x=${DD}, z=${ED}, thirdIndex=${aD}, fourthIndex=${cD}`);
            return mD
          }
          int16DataAt(DD, ED) {
            return this.innerContiguousArray.int16DataAt(DD, ED)
          }
        }
        const xD = new class {
          get(DD, ED, aD, cD) {}
        };
        class iD {
          constructor(DD, ED) {
            this.innerContiguousArray = DD, this.generator = ED, this.outerSparseArray = new oD
          }
          static create(DD, ED, aD, cD, mD) {
            const kD = new tD(DD, ED, aD, cD);
            for (let TD = ED[0]; TD < ED[0] + DD; TD++)
              for (let aD = ED[1]; aD < ED[1] + DD; aD++) mD.generateAndSet(TD, aD, kD);
            return new iD(kD, mD)
          }
          static fromInner(DD, ED, aD, cD, mD, kD) {
            const TD = new tD(ED, aD, cD, mD, DD);
            return new iD(TD, kD)
          }
          getOrGenerate(DD, ED, aD, cD) {
            if (this.innerContiguousArray.isInBounds(DD, ED)) return this.innerContiguousArray.get(DD, ED, aD, cD);
            {
              const mD = this.outerSparseArray.get(DD, ED, aD, cD);
              if (void 0 !== mD) return mD
            }
            return this.generator.generateAndSet(DD, ED, this.outerSparseArray), this.outerSparseArray.get(DD, ED, aD, cD)
          }
          viewJustInnerChunk() {
            return new LD(xD, this.innerContiguousArray)
          }
        }
      },
      67039: (DD, ED, aD) => {
        aD.d(ED, {
          e: () => nD,
          h: () => TD,
          l: () => sD,
          n: () => kD,
          p: () => vD,
          t: () => mD,
          u: () => cD
        });
        const cD = {
            seaLevel: 0,
            bedrockLevel: -100
          },
          mD = -1e4,
          kD = 1e4,
          TD = 15,
          vD = -1e4,
          nD = -1e4,
          sD = 2
      },
      67121: (DD, ED, aD) => {
        aD.d(ED, {
          c: () => mD,
          e: () => cD,
          g: () => nD,
          i: () => vD,
          j: () => TD,
          m: () => kD
        });
        let cD = function(DD) {
            return DD[DD.GroundHeight = 0] = "GroundHeight", DD[DD.WaterHeight = 1] = "WaterHeight", DD[DD.CavesAllowedBelowY = 2] = "CavesAllowedBelowY", DD[DD.IsLake = 3] = "IsLake", DD[DD.NumFields = 4] = "NumFields", DD
          }({}),
          mD = function(DD) {
            return DD[DD.FloorY = 0] = "FloorY", DD[DD.CeilingY = 1] = "CeilingY", DD[DD.NumFields = 2] = "NumFields", DD
          }({});
        const kD = ["Cave Golem", "Draugr Zombie", "Draugr Skeleton", "Frost Golem", "Frost Zombie", "Frost Skeleton", "Draugr Knight", "Draugr Huntress", "Magma Golem"];
        let TD = function(DD) {
            return DD[DD.SURFACE = 0] = "SURFACE", DD[DD.UNDERGROUND = 1] = "UNDERGROUND", DD
          }({}),
          vD = function(DD) {
            return DD[DD.HIGH = 0] = "HIGH", DD[DD.MEDIUM = 1] = "MEDIUM", DD[DD.VERY_HIGH = 2] = "VERY_HIGH", DD
          }({}),
          nD = function(DD) {
            return DD[DD.DistanceToNearestFixedPrefab = 0] = "DistanceToNearestFixedPrefab", DD[DD.HeightOfNearestFixedPrefab = 1] = "HeightOfNearestFixedPrefab", DD[DD.NumFields = 2] = "NumFields", DD
          }({})
      },
      4707: (DD, ED, aD) => {
        aD.d(ED, {
          c: () => nD,
          d: () => kD,
          f: () => cD,
          h: () => vD,
          j: () => TD,
          m: () => mD
        });
        class cD {
          constructor(DD) {
            this.a = void 0, this.reseed(DD)
          }
          reseed(DD) {
            let ED = 2166136261;
            for (let aD = 0; aD < DD.length; aD++) ED = Math.imul(ED ^ DD.charCodeAt(aD), 16777619);
            this.a = ED
          }
          next() {
            let DD = this.a += 1831565813;
            return DD = Math.imul(DD ^ DD >>> 15, 1 | DD), DD ^= DD + Math.imul(DD ^ DD >>> 7, 61 | DD), ((DD ^ DD >>> 14) >>> 0) / 4294967296
          }
        }

        function mD(DD, ED) {
          for (let aD = 0; aD < DD.length; aD++) {
            const cD = aD + Math.floor(ED.next() * (DD.length - aD));
            [DD[aD], DD[cD]] = [DD[cD], DD[aD]]
          }
          return DD
        }
        class kD {
          constructor(DD) {
            if (this.distribution = void 0, DD.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(DD)}`);
            const ED = new Set;
            let aD = 0;
            for (const mD of DD) {
              const cD = mD.value;
              if (ED.has(cD)) throw new Error(`Values must be unique: ${JSON.stringify(DD)}`);
              ED.add(cD);
              const kD = mD.weight;
              if (kD <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(DD)}`);
              aD += kD
            }
            let cD = 0;
            this.distribution = DD.map((DD => {
              let {
                weight: ED,
                value: mD
              } = DD;
              return cD += ED / aD, {
                cumulativeProbability: cD,
                value: mD
              }
            }))
          }
          sample(DD) {
            const ED = DD.next();
            for (const aD of this.distribution)
              if (ED < aD.cumulativeProbability) return aD.value;
            return this.distribution[this.distribution.length - 1].value
          }
        }
        class TD {
          constructor(DD, ED) {
            let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.offset = void 0, this.multiplier = void 0, DD > ED) throw new Error(`Min must be less than or equal to Max, but Min=${DD} and Max=${ED}`);
            aD ? (this.multiplier = DD - ED, this.offset = ED) : (this.multiplier = ED - DD, this.offset = DD)
          }
          sample(DD) {
            return DD.next() * this.multiplier + this.offset
          }
        }
        class vD {
          constructor(DD, ED) {
            let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new TD(DD, ED, aD), !Number.isInteger(DD) || !Number.isInteger(ED)) throw new Error(`Min and Max must be integers, but Min=${DD} and Max=${ED}`)
          }
          sample(DD) {
            const ED = this.uniformRealDistribution.sample(DD);
            return Math.floor(ED)
          }
        }
        class nD {
          constructor(DD) {
            this.probability = DD
          }
          sample(DD) {
            return DD.next() < this.probability
          }
        }
      },
      433: (DD, ED, aD) => {
        aD.d(ED, {
          C: () => CD,
          G: () => FD,
          I: () => nD,
          L: () => sD,
          U: () => yD,
          b: () => vD,
          d: () => TD,
          e: () => mD,
          r: () => kD,
          u: () => SD,
          y: () => ID
        });
        var cD = aD(436);
        const mD = 36;
        let kD = function(DD) {
            return DD[DD.Maple = 0] = "Maple", DD[DD.Pine = 1] = "Pine", DD[DD.Plum = 2] = "Plum", DD[DD.Cedar = 4] = "Cedar", DD[DD.Aspen = 5] = "Aspen", DD[DD.Jungle = 6] = "Jungle", DD[DD.Palm = 7] = "Palm", DD[DD.AutumnMaple = 8] = "AutumnMaple", DD[DD.Pear = 9] = "Pear", DD[DD.Cherry = 10] = "Cherry", DD[DD.Spectral = 11] = "Spectral", DD[DD.Mango = 12] = "Mango", DD[DD.AutumnAspen = 13] = "AutumnAspen", DD[DD.Dead = 14] = "Dead", DD[DD.FallenLog = 15] = "FallenLog", DD
          }({}),
          TD = function(DD) {
            return DD[DD.COMMON = 0] = "COMMON", DD[DD.UNCOMMON = 1] = "UNCOMMON", DD[DD.RARE = 2] = "RARE", DD[DD.EPIC = 3] = "EPIC", DD[DD.LEGENDARY = 4] = "LEGENDARY", DD
          }({}),
          vD = function(DD) {
            return DD[DD.PLAINS = 0] = "PLAINS", DD[DD.AUTUMN = 1] = "AUTUMN", DD[DD.OASIS = 2] = "OASIS", DD
          }({});

        function nD(DD) {
          return Boolean(DD.treeMinDist && DD.treeMinDist <= 10 && !DD.spectralTreeChance && !DD.pineTreeChance && !DD.jungleTreeChance && !DD.autumnMapleTreeChance)
        }

        function sD(DD) {
          return void 0 === DD || null === DD
        }
        const ID = 32,
          uD = 0 | Math.log2(ID);

        function yD(DD) {
          return DD >> uD
        }

        function SD(DD) {
          return DD << uD
        }

        function CD(DD) {
          return JSON.stringify(DD)
        }
        CD(new Array(mD).fill(null));
        cD.d, Number(atob("NQ==")), Number(atob("MTM="));

        function FD(DD, ED) {
          if ("Air" === DD) return 0;
          const aD = ED[DD];
          return null === aD || void 0 === aD ? void 0 : aD.id
        }
      },
      436: (DD, ED, aD) => {
        aD.d(ED, {
          d: () => cD
        });
        const cD = 900
      },
      713: DD => {
        function ED(DD) {
          var ED = new Error("Cannot find module '" + DD + "'");
          throw ED.code = "MODULE_NOT_FOUND", ED
        }
        ED.keys = () => [], ED.resolve = ED, ED.id = 713, DD.exports = ED
      }
    },
    ED = {};

  function aD(cD) {
    var mD = ED[cD];
    if (void 0 !== mD) return mD.exports;
    var kD = ED[cD] = {
      exports: {}
    };
    return DD[cD](kD, kD.exports, aD), kD.exports
  }
  aD.m = DD, aD.n = DD => {
    var ED = DD && DD.__esModule ? () => DD.default : () => DD;
    return aD.d(ED, {
      a: ED
    }), ED
  }, aD.d = (DD, ED) => {
    for (var cD in ED) aD.o(ED, cD) && !aD.o(DD, cD) && Object.defineProperty(DD, cD, {
      enumerable: !0,
      get: ED[cD]
    })
  }, aD.f = {}, aD.e = DD => Promise.all(Object.keys(aD.f).reduce(((ED, cD) => (aD.f[cD](DD, ED), ED)), [])), aD.u = DD => "static/js/1snwdh." + (97 === DD ? "worldgenTables" : DD) + "." + {
    97: "52d57217",
    101: "7c606e93",
    102: "8af01b0b",
    103: "6c760398",
    104: "df37df02",
    105: "ce5eef48",
    106: "2ba4ca3f"
  } [DD] + ".chunk.js", aD.miniCssF = DD => {}, aD.o = (DD, ED) => Object.prototype.hasOwnProperty.call(DD, ED), aD.r = DD => {
    "undefined" !== typeof Symbol && Symbol.toStringTag && Object.defineProperty(DD, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(DD, "__esModule", {
      value: !0
    })
  }, aD.j = 98, aD.p = "/", (() => {
    var DD = aD.u,
      ED = aD.e,
      cD = {},
      mD = {};
    aD.u = function(ED) {
      return DD(ED) + (cD.hasOwnProperty(ED) ? "?" + cD[ED] : "")
    }, aD.e = function(kD) {
      return ED(kD).catch((function(ED) {
        var TD = mD.hasOwnProperty(kD) ? mD[kD] : 4;
        if (TD < 1) {
          var vD = DD(kD);
          if (ED.message = "Loading chunk " + kD + " failed after 4 retries.\n(" + vD + ")", ED.request = vD, cD[kD] = "cache-bust=" + Date.now(), setTimeout((function() {
              delete mD[kD]
            }), 0), "CSS_CHUNK_LOAD_FAILED" === ED.code) {
            var nD = aD.miniCssF(kD);
            ED.message = ED.message.replace("Loading chunk", "Loading CSS chunk").replace(vD, nD), ED.request = nD, "function" === typeof reportError ? reportError(ED) : console.error(ED);
            var sD = [];
            return aD.f.j(kD, sD), Promise.all(sD)
          }
          throw ED
        }
        return new Promise((function(DD) {
          var ED = 4 - TD + 1;
          setTimeout((function() {
            var ED = "cache-bust=" + Date.now();
            cD[kD] = ED, mD[kD] = TD - 1, DD(aD.e(kD))
          }), function(DD) {
            return 500 * Math.pow(2, DD)
          }(ED))
        }))
      }))
    }
  })(), (() => {
    var DD = {
        98: 0
      },
      ED = ED => {
        var cD, mD, kD = ED.ids,
          TD = ED.modules,
          vD = ED.runtime,
          nD = 0;
        for (cD in TD) aD.o(TD, cD) && (aD.m[cD] = TD[cD]);
        for (vD && vD(aD); nD < kD.length; nD++) mD = kD[nD], aD.o(DD, mD) && DD[mD] && DD[mD][0](), DD[kD[nD]] = 0
      };
    aD.f.j = (cD, mD) => {
      var kD = aD.o(DD, cD) ? DD[cD] : void 0;
      if (0 !== kD)
        if (kD) mD.push(kD[1]);
        else {
          var TD = import("../../" + aD.u(cD)).then(ED, (ED => {
            throw 0 !== DD[cD] && (DD[cD] = void 0), ED
          }));
          TD = Promise.race([TD, new Promise((ED => kD = DD[cD] = [ED]))]);
          mD.push(kD[1] = TD)
        }
    }
  })();
  var cD = {};

  function mD(DD, ED, aD) {
    ED in DD || Object.defineProperty(DD, ED, {
      value: aD,
      writable: !0,
      configurable: !0
    })
  }

  function kD(DD) {
    const ED = Math.trunc(DD) || 0,
      aD = ED < 0 ? this.length + ED : ED;
    return aD < 0 || aD >= this.length ? void 0 : this[aD]
  }

  function TD(DD, ED) {
    for (let aD = this.length - 1; aD >= 0; aD--)
      if (DD.call(ED, this[aD], aD, this)) return aD;
    return -1
  }

  function vD(DD, ED) {
    const aD = TD.call(this, DD, ED);
    return -1 === aD ? void 0 : this[aD]
  }
  aD.r(cD), aD.d(cD, {
    gy: () => yD,
    Zy: () => SD,
    Oy: () => gE,
    FD: () => CD,
    default: () => pE,
    initSync: () => UE,
    HD: () => FD,
    DS: () => jD,
    aS: () => VD,
    cS: () => eD,
    mS: () => bD,
    kS: () => WD,
    TS: () => wD,
    vS: () => MD,
    nS: () => AD,
    sS: () => PD,
    uS: () => ND,
    yS: () => GD,
    CS: () => tD,
    FS: () => KD,
    jS: () => HD,
    VS: () => QD,
    eS: () => rD,
    bS: () => qD,
    wS: () => BD,
    NS: () => JD,
    tS: () => RD,
    KS: () => XD,
    HS: () => oD,
    QS: () => LD,
    rS: () => xD,
    qS: () => iD,
    XS: () => zD,
    oS: () => fD,
    xS: () => lD,
    iS: () => hD,
    zS: () => YD,
    fS: () => UD,
    lS: () => pD,
    hS: () => gD,
    YS: () => ZD,
    pS: () => OD,
    gS: () => dD,
    ZS: () => DE,
    OS: () => EE,
    dS: () => aE,
    DC: () => cE,
    aC: () => mE,
    cC: () => kE,
    mC: () => TE,
    kC: () => vE,
    vC: () => nE,
    nC: () => sE,
    sC: () => IE,
    IC: () => uE,
    uC: () => yE
  }), mD(Object, "hasOwn", ((DD, ED) => Object.prototype.hasOwnProperty.call(DD, ED)));
  const nD = Object.getPrototypeOf(Uint8Array.prototype);
  for (const Zc of [Array.prototype, nD]) mD(Zc, "at", kD), mD(Zc, "findLast", vD), mD(Zc, "findLastIndex", TD);
  mD(String.prototype, "at", kD), mD(String.prototype, "toWellFormed", (function() {
    return String(this).replace(/[\uD800-\uDFFF]/gu, "\ufffd")
  }));
  var sD = aD(67020),
    ID = aD.n(sD);

  function uD(DD, ED, aD) {
    const cD = function(DD) {
      return DD instanceof WebAssembly.RuntimeError ? /unreachable/i.test(DD.message) ? "unreachable" : /out of bounds/i.test(DD.message) ? "out_of_bounds" : "runtime_error" : (DD instanceof RangeError || DD instanceof Error && "InternalError" === DD.name) && /call stack|recursion/i.test(DD.message) ? "stack_overflow" : "js_error"
    }(DD);
    if ("unreachable" !== cD) return {
      kind: cD,
      panic: null,
      refusedBytes: 0
    };
    const mD = ED(),
      kD = aD();
    return {
      kind: cD,
      panic: kD > 0 ? null : mD,
      refusedBytes: kD
    }
  }
  class yD {
    __destroy_into_raw() {
      this.__wbg_generation !== CE && jE("gy");
      const DD = this.__wbg_ptr;
      return this.__wbg_ptr = 0, VE.unregister(this), DD
    }
    free() {
      if (this.__wbg_generation !== CE) return void(this.__wbg_ptr = 0);
      const DD = this.__destroy_into_raw();
      lE.Nhic(DD, 0)
    }
    encode(DD) {
      this.__wbg_generation !== CE && jE("gy");
      const ED = JE(DD, lE.eBX4, lE.b9GD),
        aD = hE;
      lE.b0Fu(this.__wbg_ptr, ED, aD)
    }
    eC(DD) {
      this.__wbg_generation !== CE && jE("gy");
      const ED = JE(DD, lE.eBX4, lE.b9GD),
        aD = hE;
      lE.wvCu(this.__wbg_ptr, ED, aD)
    }
    bC() {
      this.__wbg_generation !== CE && jE("gy");
      return lE.kK7X(this.__wbg_ptr) >>> 0
    }
    constructor() {
      const DD = lE.ulyG();
      return this.__wbg_ptr = DD, this.__wbg_generation = CE, VE.register(this, this.__wbg_ptr, this), this
    }
    WC() {
      this.__wbg_generation !== CE && jE("gy");
      return lE.j6dv(this.__wbg_ptr) >>> 0
    }
    wC() {
      this.__wbg_generation !== CE && jE("gy");
      return lE.ht8r(this.__wbg_ptr) >>> 0
    }
    jC() {
      this.__wbg_generation !== CE && jE("gy");
      return lE.VEyL(this.__wbg_ptr) >>> 0
    }
  }
  Symbol.dispose && (yD.prototype[Symbol.dispose] = yD.prototype.free);
  class SD {
    __destroy_into_raw() {
      this.__wbg_generation !== CE && jE("Zy");
      const DD = this.__wbg_ptr;
      return this.__wbg_ptr = 0, eE.unregister(this), DD
    }
    free() {
      if (this.__wbg_generation !== CE) return void(this.__wbg_ptr = 0);
      const DD = this.__destroy_into_raw();
      lE.X8x9(DD, 0)
    }
    init(DD) {
      this.__wbg_generation !== CE && jE("Zy");
      return lE.jYGk(this.__wbg_ptr, DD) >>> 0
    }
    AC(DD) {
      this.__wbg_generation !== CE && jE("Zy");
      return lE.zjDU(this.__wbg_ptr, DD) >>> 0
    }
    constructor(DD) {
      const ED = lE.c7Ew(void 0 === (aD = DD) || null === aD ? Number.MAX_SAFE_INTEGER : DD >>> 0);
      var aD;
      return this.__wbg_ptr = ED, this.__wbg_generation = CE, eE.register(this, this.__wbg_ptr, this), this
    }
    PC() {
      this.__wbg_generation !== CE && jE("Zy");
      return lE.sKfJ(this.__wbg_ptr) >>> 0
    }
    tC() {
      this.__wbg_generation !== CE && jE("Zy");
      return lE.huqF(this.__wbg_ptr) >>> 0
    }
    run(DD) {
      this.__wbg_generation !== CE && jE("Zy");
      return lE.Bby6(this.__wbg_ptr, DD) >>> 0
    }
  }

  function CD(DD, ED) {
    const aD = JE(DD, lE.eBX4, lE.b9GD),
      cD = hE,
      mD = lE.xSqg(aD, cD, ED);
    if (mD[1]) throw XE(mD[0])
  }

  function FD() {
    lE.G377()
  }

  function jD() {
    return lE.Uv9O() >>> 0
  }

  function VD(DD) {
    return 0 !== lE.WaoQ(DD)
  }

  function eD(DD) {
    return 0 !== lE.iaAb(DD)
  }

  function bD(DD) {
    lE.sZrJ(DD)
  }

  function WD() {
    return lE.iI08() >>> 0
  }

  function wD() {
    return lE.Iqtb() >>> 0
  }

  function MD() {
    return 0 !== lE.I97f()
  }

  function AD() {
    return lE.zXG9() >>> 0
  }

  function PD() {
    let DD, ED;
    try {
      const aD = lE.C26R();
      return DD = aD[0], ED = aD[1], AE(aD[0], aD[1])
    } finally {
      lE.cBYe(DD, ED, 1)
    }
  }

  function ND(DD) {
    lE.t4Gp(bE(DD))
  }

  function GD(DD) {
    const ED = rE(DD, lE.eBX4),
      aD = hE;
    return lE.uF1v(ED, aD) >>> 0
  }

  function tD(DD, ED, aD) {
    return lE.FxkM(DD, ED, aD) >>> 0
  }

  function KD() {
    return lE.LkR6() >>> 0
  }

  function HD(DD, ED, aD, cD, mD) {
    return lE.ROUI(DD, ED, aD, cD, mD) >>> 0
  }

  function QD() {
    return lE.dJHb() >>> 0
  }

  function rD() {
    return lE.OLNj() >>> 0
  }

  function qD(DD, ED, aD, cD, mD) {
    const kD = qE(mD, lE.eBX4),
      TD = hE;
    return lE.CU5J(DD, ED, aD, cD, kD, TD) >>> 0
  }

  function BD(DD, ED, aD, cD, mD, kD, TD, vD) {
    return lE.JJvz(DD, ED, aD, cD, mD, kD, TD, vD) >>> 0
  }

  function JD() {
    return lE.Dier() >>> 0
  }

  function RD() {
    return lE.Grsx() >>> 0
  }

  function XD(DD, ED) {
    const aD = BE(DD, lE.eBX4),
      cD = hE,
      mD = rE(ED, lE.eBX4),
      kD = hE;
    return lE.vc54(aD, cD, mD, kD) >>> 0
  }

  function oD() {
    return lE.JFHF() >>> 0
  }

  function LD(DD, ED, aD, cD, mD, kD) {
    return lE.CCLu(DD, ED, aD, cD, mD, kD) >>> 0
  }

  function xD(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD, SD, CD, FD, jD, VD, eD, bD, WD) {
    const wD = rE(cD, lE.eBX4),
      MD = hE,
      AD = rE(mD, lE.eBX4),
      PD = hE,
      ND = rE(kD, lE.eBX4),
      GD = hE,
      tD = rE(TD, lE.eBX4),
      KD = hE,
      HD = qE(vD, lE.eBX4),
      QD = hE,
      rD = BE(nD, lE.eBX4),
      qD = hE,
      BD = qE(sD, lE.eBX4),
      JD = hE,
      RD = qE(ID, lE.eBX4),
      XD = hE,
      oD = qE(uD, lE.eBX4),
      LD = hE,
      xD = qE(yD, lE.eBX4),
      iD = hE,
      zD = qE(SD, lE.eBX4),
      fD = hE,
      lD = qE(FD, lE.eBX4),
      hD = hE;
    return lE.CQ2D(DD, ED, aD, wD, MD, AD, PD, ND, GD, tD, KD, HD, QD, rD, qD, BD, JD, RD, XD, oD, LD, xD, iD, zD, fD, CD, lD, hD, jD, VD, eD, bD, WD) >>> 0
  }

  function iD(DD, ED, aD) {
    const cD = rE(ED, lE.eBX4),
      mD = hE,
      kD = rE(aD, lE.eBX4),
      TD = hE;
    return lE.r41r(DD, cD, mD, kD, TD)
  }

  function zD() {
    return lE.wJSV() >>> 0
  }

  function fD(DD, ED, aD, cD, mD) {
    const kD = function(DD, ED) {
        const aD = ED(1 * DD.length, 1) >>> 0;
        return tE().set(DD, aD / 1), hE = DD.length, aD
      }(cD, lE.eBX4),
      TD = hE,
      vD = qE(mD, lE.eBX4),
      nD = hE;
    return lE.qU89(DD, ED, aD, kD, TD, vD, nD)
  }

  function lD(DD, ED, aD, cD, mD) {
    const kD = qE(DD, lE.eBX4),
      TD = hE,
      vD = qE(ED, lE.eBX4),
      nD = hE,
      sD = qE(aD, lE.eBX4),
      ID = hE,
      uD = qE(cD, lE.eBX4),
      yD = hE,
      SD = qE(mD, lE.eBX4),
      CD = hE;
    lE.fOeB(kD, TD, vD, nD, sD, ID, uD, yD, SD, CD)
  }

  function hD(DD, ED, aD, cD) {
    lE.kKJZ(DD, ED, aD, cD)
  }

  function YD(DD, ED) {
    const aD = BE(DD, lE.eBX4),
      cD = hE,
      mD = rE(ED, lE.eBX4),
      kD = hE;
    return lE.LJNz(aD, cD, mD, kD) >>> 0
  }

  function UD(DD, ED, aD, cD, mD) {
    return lE.bEu9(DD, ED, aD, cD, mD) >>> 0
  }

  function pD() {
    return lE.ukny() >>> 0
  }

  function gD(DD, ED, aD, cD) {
    const mD = rE(DD, lE.eBX4),
      kD = hE,
      TD = qE(ED, lE.eBX4),
      vD = hE,
      nD = BE(aD, lE.eBX4),
      sD = hE,
      ID = BE(cD, lE.eBX4),
      uD = hE;
    return lE.RPih(mD, kD, TD, vD, nD, sD, ID, uD) >>> 0
  }

  function ZD(DD, ED, aD, cD, mD, kD, TD) {
    const vD = rE(DD, lE.eBX4),
      nD = hE,
      sD = qE(ED, lE.eBX4),
      ID = hE,
      uD = BE(aD, lE.eBX4),
      yD = hE,
      SD = BE(cD, lE.eBX4),
      CD = hE,
      FD = BE(mD, lE.eBX4),
      jD = hE;
    return lE.fafI(vD, nD, sD, ID, uD, yD, SD, CD, FD, jD, kD, TD) >>> 0
  }

  function OD(DD, ED, aD) {
    return lE.vyvy(DD, ED, aD)
  }

  function dD() {
    lE.NkcF()
  }

  function DE(DD, ED, aD, cD, mD) {
    const kD = rE(DD, lE.eBX4),
      TD = hE,
      vD = lE.a0ng(kD, TD, ED, aD, cD, mD);
    let nD;
    return 0 !== vD[0] && (nD = WE(vD[0], vD[1]).slice(), lE.cBYe(vD[0], 8 * vD[1], 8)), nD
  }

  function EE(DD, ED, aD, cD, mD, kD, TD) {
    try {
      const vD = rE(DD, lE.eBX4),
        nD = hE,
        sD = lE.jBs6(vD, nD, ED, aD, cD, mD, kD, function(DD) {
          if (1 == RE) throw new Error("out of js stack");
          return HE[--RE] = DD, RE
        }(TD));
      let ID;
      return 0 !== sD[0] && (ID = WE(sD[0], sD[1]).slice(), lE.cBYe(sD[0], 8 * sD[1], 8)), ID
    } finally {
      HE[RE++] = void 0
    }
  }

  function aE(DD, ED, aD, cD, mD, kD, TD) {
    const vD = BE(DD, lE.eBX4),
      nD = hE,
      sD = rE(ED, lE.eBX4),
      ID = hE,
      uD = BE(cD, lE.eBX4),
      yD = hE,
      SD = rE(mD, lE.eBX4),
      CD = hE,
      FD = BE(kD, lE.eBX4),
      jD = hE,
      VD = rE(TD, lE.eBX4),
      eD = hE;
    return lE.pkET(vD, nD, sD, ID, aD, uD, yD, SD, CD, FD, jD, VD, eD) >>> 0
  }

  function cE() {
    return lE.eWed() >>> 0
  }

  function mE() {
    return lE.vcpM() >>> 0
  }

  function kE(DD, ED, aD, cD, mD, kD) {
    return lE.ar8u(DD, ED, aD, cD, mD, kD) >>> 0
  }

  function TE(DD, ED, aD, cD, mD, kD, TD, vD) {
    return lE.EELR(DD, ED, aD, cD, mD, kD, TD, vD) >>> 0
  }

  function vE() {
    return lE.f673() >>> 0
  }

  function nE() {
    return lE.LTAa() >>> 0
  }

  function sE() {
    return lE.sIVJ() >>> 0
  }

  function IE() {
    return lE.NZdw() >>> 0
  }

  function uE(DD, ED, aD, cD) {
    return lE.yEqt(DD, ED, aD, cD) >>> 0
  }

  function yE() {
    return lE.UmLA() >>> 0
  }

  function SE() {
    return {
      __proto__: null,
      fLsA: {
        __proto__: null,
        Q2sZ: function(DD, ED) {
          return bE(Error(AE(DD, ED)))
        },
        ev3q: function(DD, ED) {
          throw new Error(AE(DD, ED))
        },
        OjUZ: function(DD, ED, aD, cD) {
          return KE(DD).call(KE(ED), aD, cD)
        },
        UtxH: function(DD) {
          KE(DD).call()
        },
        sTQa: function(DD, ED) {
          console.error(AE(DD, ED))
        },
        VkzT: function(DD) {
          XE(DD)
        }
      }
    }
  }
  Symbol.dispose && (SD.prototype[Symbol.dispose] = SD.prototype.free);
  let CE = 0;

  function FE(DD) {
    if ("undefined" === typeof FinalizationRegistry) return {
      register: () => {},
      unregister: () => {}
    };
    const ED = CE;
    return new FinalizationRegistry((aD => {
      ED === CE && void 0 !== lE && DD(aD)
    }))
  }

  function jE(DD) {
    throw new Error(`@bloxd/wasm: bloxd_wasm_workers's ${DD} was used after its instance was recycled (__wbg_reset)`)
  }
  let VE = FE((DD => lE.Nhic(DD, 1))),
    eE = FE((DD => lE.X8x9(DD, 1)));

  function bE(DD) {
    QE === HE.length && HE.push(HE.length + 1);
    const ED = QE;
    return QE = HE[ED], HE[ED] = DD, ED
  }

  function WE(DD, ED) {
    return DD >>>= 0, ME().subarray(DD / 8, DD / 8 + ED)
  }
  let wE = null;

  function ME() {
    return null !== wE && 0 !== wE.byteLength || (wE = new Float64Array(lE.memory.buffer)), wE
  }

  function AE(DD, ED) {
    return function(DD, ED) {
      xE += ED, xE >= LE && (oE = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), oE.decode(), xE = ED);
      return oE.decode(tE().subarray(DD, DD + ED))
    }(DD >>> 0, ED)
  }
  let PE = null;
  let NE = null;
  let GE = null;

  function tE() {
    return null !== GE && 0 !== GE.byteLength || (GE = new Uint8Array(lE.memory.buffer)), GE
  }

  function KE(DD) {
    return HE[DD]
  }
  let HE = new Array(1024).fill(void 0);
  HE.push(void 0, null, !0, !1);
  let QE = HE.length;

  function rE(DD, ED) {
    const aD = ED(2 * DD.length, 2) >>> 0;
    return (null !== PE && 0 !== PE.byteLength || (PE = new Uint16Array(lE.memory.buffer)), PE).set(DD, aD / 2), hE = DD.length, aD
  }

  function qE(DD, ED) {
    const aD = ED(4 * DD.length, 4) >>> 0;
    return (null !== NE && 0 !== NE.byteLength || (NE = new Uint32Array(lE.memory.buffer)), NE).set(DD, aD / 4), hE = DD.length, aD
  }

  function BE(DD, ED) {
    const aD = ED(8 * DD.length, 8) >>> 0;
    return ME().set(DD, aD / 8), hE = DD.length, aD
  }

  function JE(DD, ED, aD) {
    if (void 0 === aD) {
      const aD = iE.encode(DD),
        cD = ED(aD.length, 1) >>> 0;
      return tE().subarray(cD, cD + aD.length).set(aD), hE = aD.length, cD
    }
    let cD = DD.length,
      mD = ED(cD, 1) >>> 0;
    const kD = tE();
    let TD = 0;
    for (; TD < cD; TD++) {
      const ED = DD.charCodeAt(TD);
      if (ED > 127) break;
      kD[mD + TD] = ED
    }
    if (TD !== cD) {
      0 !== TD && (DD = DD.slice(TD)), mD = aD(mD, cD, cD = TD + 3 * DD.length, 1) >>> 0;
      const ED = tE().subarray(mD + TD, mD + cD);
      TD += iE.encodeInto(DD, ED).written, mD = aD(mD, cD, TD, 1) >>> 0
    }
    return hE = TD, mD
  }
  let RE = 1024;

  function XE(DD) {
    const ED = KE(DD);
    return function(DD) {
      DD < 1028 || (HE[DD] = QE, QE = DD)
    }(DD), ED
  }
  let oE = new TextDecoder("utf-8", {
    ignoreBOM: !0,
    fatal: !0
  });
  oE.decode();
  const LE = 2146435072;
  let xE = 0;
  const iE = new TextEncoder;
  "encodeInto" in iE || (iE.encodeInto = function(DD, ED) {
    const aD = iE.encode(DD);
    return ED.set(aD), {
      read: DD.length,
      written: aD.length
    }
  });
  let zE, fE, lE, hE = 0;

  function YE(DD, ED) {
    return fE = DD, lE = DD.exports, zE = ED, wE = null, PE = null, NE = null, GE = null, lE.PXm8(), lE
  }

  function UE(DD) {
    if (void 0 !== lE) return lE;
    void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
      module: DD
    } = DD) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
    const ED = SE();
    DD instanceof WebAssembly.Module || (DD = new WebAssembly.Module(DD));
    return YE(new WebAssembly.Instance(DD, ED), DD)
  }
  async function pE(DD) {
    if (void 0 !== lE) return lE;
    void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
      module_or_path: DD
    } = DD) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
    const ED = SE();
    ("string" === typeof DD || "function" === typeof Request && DD instanceof Request || "function" === typeof URL && DD instanceof URL) && (DD = fetch(DD));
    const {
      instance: aD,
      module: cD
    } = await async function(DD, ED) {
      if ("function" === typeof Response && DD instanceof Response) {
        if (!DD.ok) throw new Error(`failed to fetch Wasm: ${DD.status} ${DD.statusText} fetching '${DD.url}'`);
        if ("function" === typeof WebAssembly.instantiateStreaming) try {
          return await WebAssembly.instantiateStreaming(DD, ED)
        } catch (aD) {
          if (! function(DD) {
              switch (DD) {
                case "basic":
                case "cors":
                case "default":
                  return !0
              }
              return !1
            }(DD.type) || "application/wasm" === DD.headers.get("Content-Type")) throw aD;
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", aD)
        }
        const cD = await DD.arrayBuffer();
        return await WebAssembly.instantiate(cD, ED)
      } {
        const aD = await WebAssembly.instantiate(DD, ED);
        return aD instanceof WebAssembly.Instance ? {
          instance: aD,
          module: DD
        } : aD
      }
    }(await DD, ED);
    return YE(aD, cD)
  }

  function gE() {
    lE = void 0, fE = void 0, wE = null, PE = null, NE = null, GE = null, HE = new Array(1024).fill(void 0), HE.push(void 0, null, !0, !1), QE = HE.length, CE++, VE = FE((DD => lE.Nhic(DD, 1))), eE = FE((DD => lE.X8x9(DD, 1)))
  }
  class ZE extends Error {
    retryable;
    constructor(DD, ED, aD) {
      super(DD, aD), this.retryable = ED
    }
  }
  class OE extends ZE {
    linkAlive;
    constructor(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      super(DD, ED), this.linkAlive = aD
    }
  }
  class dE extends Error {}
  globalThis.crypto, globalThis.isSecureContext, Reflect.apply, Object.defineProperty, "undefined" === typeof Response || Response.prototype.arrayBuffer, Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get, "undefined" === typeof Response || Response.prototype.clone, "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "body"), "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "type"), "undefined" === typeof ReadableStream || ReadableStream.prototype.getReader, "undefined" === typeof ReadableStreamDefaultReader || ReadableStreamDefaultReader.prototype.read, Uint8Array.prototype.set, "undefined" === typeof fetch || fetch, "undefined" === typeof WebAssembly || WebAssembly, Array.from({
    length: 256
  }, ((DD, ED) => ED.toString(16).padStart(2, "0"))), new Set;
  let Da = "unloaded",
    Ea = null,
    aa = null,
    ca = !1,
    ma = null,
    ka = null;
  const Ta = new Set;
  new Set;
  let va = null,
    na = null,
    sa = null,
    Ia = !1,
    ua = 0;

  function ya() {
    return "ready" === Da
  }

  function Sa() {
    return Da
  }

  function Ca() {
    return null === Ea ? "not failed" : `${Ea}: ${(DD=aa)instanceof Error?`${DD.name}: ${DD.message}`:String(DD)}`;
    var DD
  }

  function Fa() {
    if (!ya()) throw new Error(`Bloxd wasm is not ready (${Sa()}): check isBloxdWasmReady() first`);
    return va
  }

  function ja() {
    return sa
  }

  function Va() {
    if (!ka || 0 === ua) return 0;
    const DD = new Uint32Array(ka.buffer, ua, 1),
      ED = DD[0] ?? 0;
    return DD[0] = 0, ED
  }

  function ea() {
    if (!ka) throw new Error("Bloxd wasm has not been instantiated");
    return ka
  }

  function ba(DD, ED) {
    let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (Wa()) {
      let mD;
      try {
        mD = DD()
      } catch (cD) {
        return Ma(cD, function(DD) {
          return DD instanceof dE ? "integrity" : DD instanceof OE ? "timeout" : DD instanceof ZE ? "fetch" : "compile"
        }(cD)), !1
      }
      try {
        wa(aD, ED, mD, ED.initSync({
          module: mD
        }))
      } catch (cD) {
        Ma(cD, "instantiate")
      }
    }
    return ya()
  }

  function Wa() {
    return "unloaded" === Da && (Da = "loading", !0)
  }

  function wa(DD, ED, aD, cD) {
    na = DD, va = ED, ma = aD, ka = cD.memory;
    const {
      nS: mD
    } = ED;
    ua = "function" === typeof mD ? mD() : 0, Da = "ready",
      function() {
        if (Ia) return;
        Ia = !0;
        const DD = console.error;
        console.error = function() {
          for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
          const [mD] = aD;
          "string" === typeof mD && mD.startsWith("panicked at") && (sa = mD, Va()), DD.apply(console, aD)
        }
      }()
  }

  function Ma(DD, ED) {
    Da = "failed", Ea = ED, aa = DD, ca = !1, console.error(`Bloxd wasm failed (${ED}):`, DD);
    const aD = [...Ta];
    Ta.clear();
    for (const cD of aD) Aa(cD)
  }

  function Aa(DD) {
    try {
      DD()
    } catch (ED) {
      console.error("A Bloxd wasm failure listener threw:", ED)
    }
  }

  function Pa() {
    return function(DD, ED) {
      if (!ya()) throw new Error(`Bloxd wasm is not ready (${Sa()}): check isBloxdWasmReady() first`);
      if (va !== DD) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${ED}`)
    }(cD, "the workers' module's exports"), cD
  }
  const Na = ["none", "idle", "now"];

  function Ga() {
    const DD = () => Fa();
    return {
      memoryBytes: () => ea().buffer.byteLength,
      reserveUpFront: ED => DD().cS(ED),
      reserveAhead: ED => DD().aS(ED),
      setCeiling: ED => {
        DD().mS(ED)
      },
      lowWater: () => Na[DD().DS()] ?? "none",
      stats: () => function(DD) {
        const ED = new Uint32Array(ea().buffer, DD, 17),
          aD = DD => ED[DD] ?? 0,
          cD = DD => ({
            upFront: aD(DD),
            ahead: aD(DD + 1),
            onDemandInFrame: aD(DD + 2),
            onDemand: aD(DD + 3)
          });
        return {
          memoryBytes: aD(0),
          initialBytes: aD(1),
          liveBytes: aD(2),
          peakLiveBytes: aD(3),
          headroomBytes: aD(4),
          unusedBytes: aD(5),
          ceilingBytes: aD(6),
          reservesRefused: aD(7),
          grows: cD(8),
          grownBytes: cD(12),
          allocationsRefused: aD(16)
        }
      }(DD().kS()),
      takeBallast: () => DD().TS(),
      takePressure: () => DD().vS()
    }
  }

  function ta(DD, ED, aD) {
    return new DD(ea().buffer, ED, aD)
  }
  class Ka {
    type;
    ptr;
    length;
    currentView;
    constructor(DD, ED, aD) {
      this.type = DD, this.ptr = ED, this.length = aD, this.currentView = ta(DD, ED, aD)
    }
    view() {
      return this.currentView.length !== this.length && (this.currentView = ta(this.type, this.ptr, this.length)), this.currentView
    }
  }
  var Ha = aD(67060),
    Qa = aD(433);
  const ra = {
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
    qa = new Set(["plains", "meadowPlains", "snowyPlains", "tallGrassPlains", "desert", "manyCactusDesert", "oasis", "redDesert"]);
  var Ba = function(DD) {
    return DD[DD.Other = 0] = "Other", DD[DD.Forest = 1] = "Forest", DD[DD.Open = 2] = "Open", DD
  }(Ba || {});

  function Ja(DD) {
    return (0, Qa.I)(DD) ? Ba.Forest : qa.has(DD.key) ? Ba.Open : Ba.Other
  }
  const Ra = Math.ceil((ra.searchRadius + ra.surroundingsRadius) / ra.sampleStep),
    Xa = 2 * Ra + 1;

  function oa(DD) {
    const ED = Math.floor(DD / ra.sampleStep),
      aD = [];
    for (let cD = -ED; cD <= ED; cD++)
      for (let mD = -ED; mD <= ED; mD++) {
        const ED = Math.hypot(cD, mD) * ra.sampleStep;
        ED <= DD && aD.push({
          i: cD,
          k: mD,
          Pv: ED
        })
      }
    return aD.sort(((DD, ED) => DD.Pv - ED.Pv))
  }

  function La(DD) {
    return Int32Array.from(DD, (DD => {
      let {
        i: ED,
        k: aD
      } = DD;
      return ED * Xa + aD
    }))
  }

  function xa(DD) {
    let ED = null;
    return () => (ED ??= DD(), ED)
  }
  const ia = xa((() => oa(ra.searchRadius))),
    za = xa((() => {
      const DD = oa(ra.maxForestDist);
      return {
        surroundings: La(oa(ra.surroundingsRadius)),
        build: La(oa(ra.buildRadius)),
        nearForest: La(DD),
        firstFarEnough: DD.findIndex((DD => {
          let {
            Pv: ED
          } = DD;
          return ED >= ra.minForestDist
        }))
      }
    }));
  class fa {
    constructor(DD, ED, aD) {
      this.biomeAt = DD, this.pointX = ED, this.pointZ = aD, this.lands = new Uint8Array(Xa * Xa).fill(255), this.offsets = za()
    }
    isOpenBesideForest(DD, ED) {
      const aD = la(DD, ED);
      if (this.landAt(aD) !== Ba.Open) return !1;
      const {
        nearForest: cD,
        firstFarEnough: mD
      } = this.offsets;
      for (let kD = 0; kD < cD.length; kD++)
        if (this.landAt(aD + cD[kD]) === Ba.Forest) return kD >= mD;
      return !1
    }* hasEnoughOfBothSteps(DD, ED) {
      const aD = la(DD, ED),
        {
          surroundings: cD
        } = this.offsets;
      let mD = 0,
        kD = 0;
      for (let TD = 0; TD < cD.length; TD++) {
        TD % 64 === 0 && (yield);
        const DD = this.landAt(aD + cD[TD]);
        DD === Ba.Forest ? mD++ : DD === Ba.Open && kD++
      }
      return mD / cD.length >= ra.minForestShare && kD / cD.length >= ra.minOpenShare
    }* hasRoomToBuildSteps(DD, ED, aD) {
      const cD = la(DD, ED),
        {
          build: mD
        } = this.offsets;
      let kD = 0;
      for (let TD = 0; TD < mD.length; TD++) this.landAt(cD + mD[TD]) === Ba.Open && (yield, aD(this.worldX(cD + mD[TD]), this.worldZ(cD + mD[TD])) && kD++);
      return kD / mD.length >= ra.minBuildShare
    }
    landAt(DD) {
      return 255 === this.lands[DD] && (this.lands[DD] = Ja(this.biomeAt(this.worldX(DD), this.worldZ(DD)))), this.lands[DD]
    }
    worldX(DD) {
      return this.pointX + (Math.floor(DD / Xa) - Ra) * ra.sampleStep
    }
    worldZ(DD) {
      return this.pointZ + (DD % Xa - Ra) * ra.sampleStep
    }
  }

  function la(DD, ED) {
    return (DD + Ra) * Xa + ED + Ra
  }

  function* ha(DD, ED, aD) {
    if (!(yield* function*(DD, ED, aD) {
        const cD = ra.searchRadius + ra.surroundingsRadius;
        let mD = !1,
          kD = !1;
        for (let TD = -cD; TD <= cD; TD += 30) {
          yield;
          for (let vD = -cD; vD <= cD; vD += 30) {
            const cD = Ja(DD(ED + TD, aD + vD));
            if (mD ||= cD === Ba.Forest, kD ||= cD === Ba.Open, mD && kD) return !0
          }
        }
        return !1
      }(DD, ED, aD))) return null;
    const cD = new fa(DD, ED, aD);
    return yield* function*(DD, ED) {
      const {
        sampleStep: aD,
        groundCheckSpacing: cD,
        maxGroundChecks: mD
      } = ra, kD = ia(), TD = [];
      for (let vD = 0; vD < kD.length; vD++) {
        vD % 8 === 0 && (yield);
        const nD = kD[vD];
        if (DD.isOpenBesideForest(nD.i, nD.k) && (yield* DD.hasEnoughOfBothSteps(nD.i, nD.k)) && !TD.some((DD => {
            let {
              i: ED,
              k: mD
            } = DD;
            return Math.hypot(nD.i - ED, nD.k - mD) * aD < cD
          }))) {
          if (yield* ED(nD.i, nD.k)) return [DD.pointX + nD.i * aD, DD.pointZ + nD.k * aD];
          if (TD.push(nD), TD.length >= mD) return null
        }
      }
      return null
    }(cD, ((DD, ED) => cD.hasRoomToBuildSteps(DD, ED, (() => !0))))
  }
  var Ya = function(DD) {
    return DD[DD.Water = 1] = "Water", DD[DD.CaveOpening = 2] = "CaveOpening", DD[DD.Occupied = 4] = "Occupied", DD
  }(Ya || {});
  class Ua {
    constructor(DD, ED, cD, mD, kD, TD, vD, nD, sD) {
      var ID, uD, yD;
      let SD = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {
        ca: !1
      };
      this.defaultGenerator = void 0, this.layerEntries = void 0;
      const {
        ca: CD
      } = SD, FD = null !== (ID = null === vD || void 0 === vD ? void 0 : vD.Ea) && void 0 !== ID ? ID : null, {
        WorldGenerator: jD
      } = aD(67174), VD = function(DD, ED, aD) {
        if (null === DD) return null;
        for (const vD of DD.Da) Dc(vD, aD);
        const cD = DD.terrain;
        if (null === cD) return {
          Da: DD.Da,
          buildBiomes: null
        };
        const mD = Object.hasOwn(ED, cD.name) ? ED[cD.name] : void 0;
        if (void 0 === mD) {
          const DD = Object.keys(ED);
          throw new Error(`Custom world-gen terrain "${cD.name}" is not in this generator's catalogue (${DD.length>0?DD.join(", "):"empty"})`)
        }
        const kD = mD(),
          TD = function(DD, ED) {
            if (!ED.parseOptions) {
              if (null !== DD.dE) throw new Error(`Custom world-gen terrain "${DD.name}" takes no options`);
              return null
            }
            let aD = null;
            if (null !== DD.dE) try {
              aD = JSON.parse(DD.dE)
            } catch (cD) {
              throw new Error(`Custom world-gen terrain "${DD.name}" has invalid optionsJson: ${String(cD)}`, {
                cause: cD
              })
            }
            return ED.parseOptions(aD)
          }(cD, kD);
        return {
          Da: DD.Da,
          buildBiomes: DD => kD.buildBiomes(DD, TD)
        }
      }(null !== (uD = null === vD || void 0 === vD ? void 0 : vD.gE) && void 0 !== uD ? uD : null, nD, ED);
      this.defaultGenerator = new jD(DD, ED, cD, mD, kD, TD, null, VD, sD, CD, FD);
      const eD = null !== (yD = null === vD || void 0 === vD ? void 0 : vD.layers) && void 0 !== yD ? yD : [];
      ! function(DD, ED) {
        for (const cD of DD) pa(cD, ED);
        const aD = [...DD].sort(((DD, ED) => DD.jE - ED.jE));
        for (let cD = 1; cD < aD.length; cD++)
          if (aD[cD].jE < aD[cD - 1].VE) throw new Error(`Custom world-gen layers overlap: [${aD[cD-1].jE}, ${aD[cD-1].VE}) and [${aD[cD].jE}, ${aD[cD].VE})`)
      }(eD, ED), this.layerEntries = eD.map((aD => ({
        layer: aD,
        generator: new jD(DD, ED, cD, mD, kD, TD, aD, null, sD, CD, FD)
      })))
    }
    getChunk(DD, ED, aD, cD) {
      for (const {
          layer: mD,
          generator: kD
        }
        of this.layerEntries)
        if (aD >= mD.jE && aD < mD.VE) return kD.getChunk(DD, ED, aD - mD.eE, cD);
      return this.defaultGenerator.getChunk(DD, ED, aD, cD)
    }
    setCaveFreeStarts(DD) {
      this.defaultGenerator.setCaveFreeStarts(DD);
      for (const {
          generator: ED
        }
        of this.layerEntries) ED.setCaveFreeStarts(DD)
    }
    getBiomeSelector() {
      return this.defaultGenerator.biomeSelector
    }
    getPrefabLootChests(DD, ED, aD, cD, mD) {
      return this.defaultGenerator.getPrefabLootChests(DD, ED, aD, cD, mD)
    }
    getGroundColumn(DD, ED) {
      return this.defaultGenerator.getGroundColumn(DD, ED)
    }
    getGroundColumns(DD, ED) {
      return function(DD) {
        const ED = new Int16Array(Qa.y * Qa.y * 2);
        let aD = 0;
        for (let cD = 0; cD < Qa.y; cD++)
          for (let mD = 0; mD < Qa.y; mD++) {
            const {
              eE: kD,
              hasWater: TD,
              hasCaveOpening: vD,
              isOccupied: nD
            } = DD(cD, mD);
            ED[aD++] = kD, ED[aD++] = (TD ? Ya.Water : 0) | (vD ? Ya.CaveOpening : 0) | (nD ? Ya.Occupied : 0)
          }
        return ED
      }(((aD, cD) => this.getGroundColumn(DD + aD, ED + cD)))
    }
    getBiomeForestEdge(DD, ED) {
      const aD = ha(((DD, ED) => this.getBiomeSelector().getBiome(DD, ED).biome), DD, ED);
      for (;;) {
        const DD = aD.next();
        if (!0 === DD.done) return DD.value
      }
    }
    getTreeGenerator() {
      return this.defaultGenerator.treeGenerator
    }
    getOresForChunkColumn(DD, ED) {
      return this.defaultGenerator.getOresForChunkColumn(DD, ED)
    }
  }

  function pa(DD, ED) {
    if (DD.jE >= DD.VE) throw new Error(`Custom world-gen layer has minY (${DD.jE}) >= maxY (${DD.VE})`);
    if (DD.jE % Qa.y !== 0 || DD.VE % Qa.y !== 0 || DD.eE % Qa.y !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${Qa.y}); got minY=${DD.jE}, maxY=${DD.VE}, groundY=${DD.eE}`);
    if (function(DD, ED) {
        if (void 0 === (0, Qa.G)(DD.ME, ED)) throw new Error(`Custom world-gen caves lavaPitBlock "${DD.ME}" not found in blockMetadata`);
        if (DD.AE)
          for (const aD of DD.AE) ga(aD, ED)
      }(DD.WE, ED), 0 === DD.LE.length) throw new Error("Custom world-gen layer must have at least one biome");
    let aD = 0;
    for (const cD of DD.LE) da(cD, ED), aD += cD.frequency;
    if (aD <= 0) throw new Error("Custom world-gen layer biome frequencies must sum to > 0");
    for (const cD of DD.hE) Dc(cD, ED)
  }

  function ga(DD, ED) {
    const {
      blockName: aD,
      NE: cD,
      GE: mD,
      tE: kD
    } = DD;
    if (void 0 === (0, Qa.G)(aD, ED)) throw new Error(`Custom world-gen cave decoration blockName "${aD}" not found in blockMetadata`);
    if (!cD && !mD && !kD) throw new Error(`Custom world-gen cave decoration "${aD}" must allow at least one of floor/walls/ceiling anchoring`);
    if (mD)
      for (const TD of ["meta|rot1|side", "meta|rot2|side", "meta|rot3|side", "meta|rot4|side"]) Za(aD, TD, ED);
    if (kD && Za(aD, "meta|rot1|top", ED), Oa(DD.KE, aD, "KE"), Oa(DD.QE, aD, "QE"), !Number.isInteger(DD.rE) || DD.rE < 0) throw new Error(`Custom world-gen cave decoration "${aD}" minPlacements must be a non-negative integer, got ${DD.rE}`);
    if (!(0, Qa.L)(DD.qE) && (Oa(DD.qE.RE, aD, "depthRamp.deepClusterChance"), DD.qE.XE <= DD.qE.oE)) throw new Error(`Custom world-gen cave decoration "${aD}" deepY must be strictly smaller than shallowY, but ${DD.qE.XE} <= ${DD.qE.oE} `)
  }

  function Za(DD, ED, aD) {
    const cD = `${DD}|${ED}`;
    if (void 0 === (0, Qa.G)(cD, aD)) throw new Error(`Custom world-gen cave decoration "${DD}" is missing directional variant "${cD}" required for wall/ceiling anchoring`)
  }

  function Oa(DD, ED, aD) {
    if (DD < 0 || DD > 1) throw new Error(`Custom world-gen cave decoration "${ED}" ${aD} must be in [0, 1], got ${DD}`)
  }

  function da(DD, ED) {
    if (DD.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${DD.frequency}`);
    if (void 0 === (0, Qa.G)(DD.iE, ED)) throw new Error(`Custom world-gen biome topsoilBlock "${DD.iE}" not found in blockMetadata`);
    if (void 0 === (0, Qa.G)(DD.zE, ED)) throw new Error(`Custom world-gen biome lowsoilBlock "${DD.zE}" not found in blockMetadata`);
    if (0 === DD.fE.length) throw new Error("Custom world-gen biome must have at least one stoneType");
    for (const aD of DD.fE) {
      if (aD.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${aD.frequency}`);
      if (void 0 === (0, Qa.G)(aD.blockName, ED)) throw new Error(`Custom world-gen biome stoneType blockName "${aD.blockName}" not found in blockMetadata`)
    }
  }

  function Dc(DD, ED) {
    if (void 0 === (0, Qa.G)(DD.blockName, ED)) throw new Error(`Custom world-gen ore blockName "${DD.blockName}" not found in blockMetadata`);
    if (DD.radius < 0) throw new Error(`Custom world-gen ore "${DD.blockName}" radius must be >= 0, got ${DD.radius}`);
    if (DD.UE <= 0) throw new Error(`Custom world-gen ore "${DD.blockName}" minDistBetweenDeposits must be > 0, got ${DD.UE}`);
    if (DD.jE > DD.VE) throw new Error(`Custom world-gen ore "${DD.blockName}" minY (${DD.jE}) must be <= maxY (${DD.VE})`);
    if (DD.pE < 0 || DD.pE > 1) throw new Error(`Custom world-gen ore "${DD.blockName}" spawnChance must be in [0, 1], got ${DD.pE}`)
  }
  class Ec {
    constructor() {
      this.numbers = [], this.units = []
    }
    f() {
      for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
      for (const cD of ED) this.numbers.push(cD)
    }
    bool(DD) {
      this.numbers.push(DD ? 1 : 0)
    }
    opt(DD) {
      this.bool(null !== DD), null !== DD && this.f(DD)
    }
    str(DD) {
      this.numbers.push(DD.length);
      for (let ED = 0; ED < DD.length; ED++) this.units.push(DD.charCodeAt(ED))
    }
    octaves(DD) {
      this.numbers.push(DD.seeds.length), DD.seeds.forEach(((ED, aD) => {
        this.str(ED), this.f(DD.amplitudes[aD], DD.frequencies[aD])
      }))
    }
    points(DD) {
      this.str(DD.seed), this.f(DD.gridSize, DD.minDistance, DD.shapeSize)
    }
    jitter(DD) {
      this.str(DD.seed), this.f(DD.gridSize, DD.minDistance)
    }
    Pv(DD) {
      this.f(DD.cumulative.length, ...DD.cumulative)
    }
    encoded() {
      return [Float64Array.from(this.numbers), Uint16Array.from(this.units)]
    }
  }
  const ac = new Int32Array(0);

  function cc(DD, ED) {
    const aD = new Error(ED);
    throw DD(aD), aD
  }

  function mc(DD) {
    return ED => {
      try {
        return ED()
      } catch (aD) {
        throw DD(aD), aD
      }
    }
  }

  function kc(DD, ED, aD) {
    let {
      wasmView: cD,
      WasmBufferView: mD
    } = ED;
    const kD = DD.QS;
    let TD = null;
    const vD = DD => cc(aD, `world-gen fill has no fill ${DD}`),
      nD = mc(aD);
    return {
      addFill: ED => {
        const [aD, cD] = function(DD) {
          const ED = new Ec;
          ED.f(DD.LE.length);
          for (const aD of DD.LE) "wasteland" in aD ? ED.f(2) : "snow" in aD ? ED.f(1, aD.snow, aD.stone, aD.grass, aD.rockyDirt, aD.dirt) : ED.f(0, aD.topsoil, aD.lowsoil);
          ED.f(DD.WE.length);
          for (const aD of DD.WE) "Pv" in aD ? (ED.bool(!0), ED.Pv(aD.Pv), ED.f(...aD.values)) : (ED.bool(!1), ED.f(aD.block));
          return ED.f(DD.priority.length, ...DD.priority), ED.f(DD.bedrock, DD.dirt, DD.grass), ED.bool(null !== DD.overlays), null !== DD.overlays && function(DD, ED) {
            const {
              trees: aD
            } = ED;
            DD.f(aD.maxHeight, aD.types.length);
            for (const cD of aD.types) DD.bool(null !== cD), null !== cD && (DD.f(cD.trunk, cD.trunkBase, cD.leaves), DD.bool(null !== cD.leavesWithDrop), null !== cD.leavesWithDrop && DD.f(cD.leavesWithDrop), DD.f(cD.canopy));
            for (const {
                bottomOffset: cD,
                topOffset: mD,
                radius: kD,
                levels: TD
              }
              of aD.canopies) {
              DD.f(cD, mD, kD);
              for (const ED of TD) DD.bool(null !== ED), null !== ED && DD.f(ED.length, ...ED)
            }
            DD.f(aD.dead, aD.fallenLog, aD.deadWoods.length, ...aD.deadWoods, ...aD.vines), DD.str(ED.seed), DD.jitter(ED.riverbed), DD.f(ED.spanWater, ED.stillWater, ED.sand, ED.clay, ED.chalk)
          }(ED, DD.overlays), ED.encoded()
        }(ED);
        return nD((() => DD.KS(aD, cD)))
      },
      addSchematic: (ED, aD, cD, mD, kD) => nD((() => DD.oS(ED, aD, cD, mD, kD))),
      addLook: (ED, aD, cD) => nD((() => DD.qS(ED, aD, cD))),
      fillColumn: (ED, aD, cD, mD, kD) => {
        const TD = nD((() => {
          var TD, vD, nD;
          return DD.rS(ED, aD, cD, kD.heightmap, kD.biomeIds, kD.stoneIds, kD.WE, kD.hE, kD.AE, kD.banks, kD.flora, kD.trees, kD.water, kD.lilyPads, kD.hasWater, null !== (TD = kD.prefabs) && void 0 !== TD ? TD : ac, null !== kD.prefabs, kD.minTerrainHeight, kD.maxTerrainHeight, null !== (vD = null === mD || void 0 === mD ? void 0 : mD.x) && void 0 !== vD ? vD : NaN, null !== (nD = null === mD || void 0 === mD ? void 0 : mD.z) && void 0 !== nD ? nD : NaN)
        }));
        return 3 === TD && vD(ED), TD === Ha.u
      },
      fillChunk: (DD, ED, cD, mD, TD) => {
        let nD;
        try {
          var sD, ID;
          nD = kD(DD, ED, cD, mD, null !== (sD = null === TD || void 0 === TD ? void 0 : TD.x) && void 0 !== sD ? sD : NaN, null !== (ID = null === TD || void 0 === TD ? void 0 : TD.z) && void 0 !== ID ? ID : NaN)
        } catch (uD) {
          throw aD(uD), uD
        }
        return 3 === nD ? vD(DD) : nD
      },
      fillOut: () => nD((() => (TD ??= new mD(Uint16Array, DD.XS(), 32768), TD.view()))),
      fillChests: ED => nD((() => cD(Int32Array, DD.HS(), 4 * ED)))
    }
  }

  function Tc(DD, ED, aD, cD) {
    let {
      wasmView: mD
    } = ED;
    const kD = mc(aD),
      TD = (DD, ED) => 3 === DD ? cc(aD, `world-gen has no ${ED}`) : DD;
    return {
      makeChunk: (ED, aD, mD, vD, nD, sD, ID) => {
        const uD = kD((() => {
          var kD, TD;
          return 0 !== sD.length && cD(sD), DD.wS(ED, aD, mD, vD, nD, sD.length, null !== (kD = null === ID || void 0 === ID ? void 0 : ID.x) && void 0 !== kD ? kD : NaN, null !== (TD = null === ID || void 0 === ID ? void 0 : ID.z) && void 0 !== TD ? TD : NaN)
        }));
        return TD(uD, `terrain ${ED} or fill ${aD}`)
      },
      chunkPrefabs: () => kD((() => mD(Float64Array, DD.tS(), DD.NS()).slice())),
      finishChunk: (ED, aD, cD, mD, vD) => {
        const nD = kD((() => DD.bS(ED, aD, cD, mD, vD)));
        return TD(nD, `fill ${ED}`)
      }
    }
  }

  function vc(DD, ED) {
    DD.f(ED.multiplier, ED.offset)
  }

  function nc(DD) {
    const ED = new Ec;
    return ED.str(DD.seed),
      function(DD, ED) {
        DD.f(ED.slots, ED.qualities.length);
        for (const aD of ED.qualities) {
          DD.f(aD.categories.length);
          for (const ED of aD.categories) {
            vc(DD, ED.numItems), DD.Pv(ED.Pv), DD.f(ED.items.length);
            for (const aD of ED.items) {
              DD.str(aD.name), DD.bool(null !== aD.amount), null !== aD.amount && vc(DD, aD.amount), DD.bool(null !== aD.mob), null !== aD.mob && DD.str(aD.mob), DD.f(aD.perks.length);
              for (const ED of aD.perks) DD.str(ED)
            }
          }
          DD.f(aD.enchantProbability), DD.str(aD.tier), DD.f(aD.enchantments)
        }
        DD.Pv(ED.adjectives), DD.f(ED.adjectiveNames.length);
        for (const aD of ED.adjectiveNames) DD.str(aD);
        DD.str(ED.alphabet)
      }(ED, DD), ED.encoded()
  }
  const sc = new Float64Array(0),
    Ic = new Uint16Array(0);
  const uc = new WeakMap;

  function yc(DD, ED, aD) {
    var cD;
    const {
      wasmView: mD,
      WasmBufferView: kD
    } = ED, TD = DD.pS, vD = DD.jS;
    let nD = null;
    const sD = () => (nD ??= {
        heights: new kD(Float64Array, DD.eS(), 2048),
        chunk: new kD(Int16Array, DD.FS(), 32768),
        column: new kD(Float64Array, DD.VS(), 32)
      }, nD),
      ID = (DD, ED) => 1 === DD || 0 !== DD && cc(aD, `world-gen caves has no generator ${ED}`);
    let uD = null;
    const yD = () => (uD ??= {
        fixed: new kD(Float64Array, DD.vC(), 5 * Ha.A),
        heightmap: new kD(Int16Array, DD.nC(), 4096),
        biomeIds: new kD(Int16Array, DD.DC(), 1024),
        stoneIds: new kD(Int16Array, DD.sC(), 1024),
        WE: new kD(Int16Array, DD.aC(), 32768),
        column: new kD(Float64Array, DD.kC(), 6)
      }, uD),
      SD = (DD, ED) => {
        if (0 === ED.length) return;
        const aD = DD.fixed.view();
        ED.forEach(((DD, ED) => {
          const cD = 5 * ED;
          aD[cD] = DD.bottomLeftX, aD[cD + 1] = DD.bottomLeftZ, aD[cD + 2] = DD.topRightX, aD[cD + 3] = DD.topRightZ, aD[cD + 4] = DD.floorY
        }))
      },
      CD = DD => cc(aD, `world-gen terrain has no generator ${DD}`),
      FD = (DD, ED) => 1 === DD || 3 === DD || 0 === DD ? DD : CD(ED),
      jD = DD.mC,
      VD = DD.IC;
    let eD = null,
      bD = null;
    const WD = new TextDecoder,
      wD = mc(aD),
      MD = DD.gS,
      AD = null !== (cD = uc.get(MD)) && void 0 !== cD ? cD : {
        value: 0
      };
    return uc.set(MD, AD), {
      fill: kc(DD, ED, aD),
      chunk: Tc(DD, ED, aD, (DD => {
        SD(yD(), DD)
      })),
      generation: AD,
      reset: () => {
        AD.value++, wD((() => {
          MD()
        }))
      },
      addOctaves: (ED, aD, cD) => {
        const [mD, kD] = Cc(ED);
        return wD((() => DD.hS(mD, kD, Float64Array.from(aD), Float64Array.from(cD))))
      },
      addThreshold: (ED, aD, cD, mD, kD, TD) => {
        const [vD, nD] = Cc(ED);
        return wD((() => DD.YS(vD, nD, Float64Array.from(aD), Float64Array.from(cD), Float64Array.from(mD), kD, TD)))
      },
      octaves: (DD, ED, cD) => {
        let mD;
        try {
          mD = TD(DD, ED, cD)
        } catch (kD) {
          throw aD(kD), kD
        }
        return mD !== mD && ED - ED === 0 && cD - cD === 0 ? cc(aD, `world-gen noise has no octaves ${DD}`) : mD
      },
      poissonCell: (ED, aD, cD, mD, kD) => {
        var TD;
        const vD = Sc(ED);
        return null !== (TD = wD((() => DD.ZS(vD, aD, cD, mD, kD)))) && void 0 !== TD ? TD : null
      },
      poissonCellVariable: (ED, aD, cD, mD, kD, TD, vD) => {
        const nD = Sc(ED),
          sD = {
            threw: !1,
            error: void 0
          },
          ID = (DD, ED) => {
            try {
              return vD(DD, ED)
            } catch (aD) {
              return sD.threw = !0, sD.error = aD, NaN
            }
          },
          uD = wD((() => DD.OS(nD, aD, cD, mD, kD, TD, ID)));
        if (sD.threw) throw sD.error;
        return null !== uD && void 0 !== uD ? uD : null
      },
      addCaves: ED => {
        const aD = Sc(ED);
        return wD((() => DD.yS(aD)))
      },
      cavesChunk: (ED, aD, cD, mD) => {
        const kD = wD((() => (sD().heights.view().set(mD), DD.CS(ED, aD, cD))));
        return ID(kD, ED) ? sD().chunk.view().slice() : null
      },
      cavesColumn: (DD, ED, cD, mD, kD) => {
        let TD, nD;
        try {
          nD = sD().column, TD = vD(DD, ED, cD, mD, kD)
        } catch (uD) {
          throw aD(uD), uD
        }
        return ID(TD, DD) ? nD.view() : null
      },
      addTerrain: (ED, aD, cD, mD) => {
        const [kD, TD] = function(DD) {
          const ED = new Ec;
          ED.str(DD.seed), ED.f(DD.LE.length);
          for (const kD of DD.LE) {
            const {
              height: DD
            } = kD;
            if ("octaves" === DD.kind) ED.f(0), ED.octaves(DD.octaves);
            else if ("wasteland" === DD.kind) {
              const {
                tables: aD
              } = DD;
              ED.f(2, aD.look, aD.heights.length);
              for (const DD of aD.heights) ED.octaves(DD);
              ED.f(aD.canyonCut, aD.outcropChance, aD.lowsoil, aD.strataDepth)
            } else ED.f(1, DD.ridgedAmplitude), ED.octaves(DD.ridged1), ED.octaves(DD.ridged2), ED.octaves(DD.nonRidged);
            ED.f(kD.offsettedHeight), ED.bool(kD.hasScatteredLakes), ED.f(kD.minDistanceFromOrigin, kD.waterKept)
          }
          ED.f(DD.entries.length);
          for (const kD of DD.entries) ED.f(kD.biome, kD.frequency, kD.altEntry, kD.stoneIds.length, ...kD.stoneIds, ...kD.stoneFrequencies, kD.stonesTotalFrequency);
          ED.f(DD.biomesTotalFrequency), ED.points(DD.biomePoints), ED.octaves(DD.biomeOffset), ED.f(DD.biomeOffsetBound), ED.octaves(DD.globalOffset), ED.octaves(DD.perturb), ED.bool(DD.bE);
          const {
            water: aD
          } = DD;
          ED.str(aD.seed), ED.f(aD.gridSize, aD.cellCenterMaxOffset, aD.riverMaxWidth, aD.riverMaxWidthAtFlux, aD.lakeMinRadius, aD.lakeMaxRadius, aD.lakeMaxRadiusAtFlux, aD.noLakeFluxCutoff, aD.widthOffset, aD.needOutsideWaterDist), ED.octaves(aD.lakeRadiusNoise), ED.f(aD.lakeRadiusNoiseAmplitude);
          const cD = DD.scatteredLakes;
          ED.str(cD.seed), ED.points(cD.points), ED.f(cD.minRadius, cD.maxRadius, cD.minGapFromHydrologyWater, cD.needOutsideWaterDist), ED.octaves(cD.lakeRadiusNoise), ED.f(cD.lakeRadiusNoiseAmplitude);
          const {
            wasteland: mD
          } = DD;
          if (ED.bool(null !== mD), null !== mD) {
            ED.f(mD.salt);
            for (const DD of [mD.globalHeight, mD.canyon, mD.canyonWarp, mD.canyonMask, mD.patch, mD.fine]) ED.octaves(DD);
            ED.f(...mD.blocks)
          }
          return ED.encoded()
        }(ED), [vD, nD] = null === cD ? [sc, Ic] : function(DD) {
          const ED = new Ec;
          ED.str(DD.seed), ED.f(DD.hE.length);
          for (const cD of DD.hE) ED.f(cD.Ln, cD.radius, cD.jE, cD.VE, cD.pE), ED.jitter(cD.points);
          const {
            AE: aD
          } = DD;
          ED.jitter(aD.points), ED.f(aD.configs.length);
          for (const cD of aD.configs) {
            ED.f(cD.anchors.length);
            for (const DD of cD.anchors) ED.f(...DD.offset, DD.Ln), ED.bool(DD.below);
            ED.f(cD.clusterBoxSize, cD.QE, cD.rE, cD.KE), ED.bool(null !== cD.ramp), null !== cD.ramp && ED.f(...cD.ramp)
          }
          ED.f(aD.maxHalfBox, aD.air.length);
          for (const cD of aD.air) ED.bool(cD);
          ED.f(DD.floras.length);
          for (const cD of DD.floras) {
            ED.str(cD.seed), ED.f(...cD.chances, ...cD.ids, cD.cactusChance, cD.maxCactusHeight);
            const {
              flowers: DD
            } = cD;
            if (ED.bool(null !== DD), null !== DD) {
              ED.points(DD.points), ED.f(DD.flowers.length);
              for (const aD of DD.flowers) ED.f(aD.patchChance, aD.insidePatchSpawnChance, aD.patchRadius, aD.Ln);
              ED.f(DD.maxPatchRadius, DD.totalPatchChance)
            }
          }
          ED.f(DD.LE.length);
          for (const cD of DD.LE) {
            ED.f(cD.topwaterBlock), ED.bool(cD.hasScatteredLakes), ED.f(cD.maxFloraHeight);
            const {
              flora: DD
            } = cD;
            ED.bool("number" !== typeof DD), "number" === typeof DD ? ED.f(DD) : ED.f(DD.salt, ...DD.chances, DD.outcropChance)
          }
          return ED.f(DD.baseFlora, DD.lilyPadId), ED.encoded()
        }(cD), [sD, ID] = null === mD ? [sc, Ic] : function(DD) {
          const ED = new Ec;
          ED.str(DD.seed), ED.f(DD.prefabRadius, DD.lK.length);
          for (const aD of DD.lK) ED.f(aD.prefabType, aD.density), ED.jitter(aD.points);
          ED.Pv(DD.rotation), ED.Pv(DD.mirror), ED.f(DD.rotationValues.length, ...DD.rotationValues), ED.f(DD.mirrorValues.length);
          for (const aD of DD.mirrorValues) ED.bool(aD);
          ED.f(DD.prefabs.length);
          for (const aD of DD.prefabs) {
            ED.f(...aD.dims), ED.bool(aD.centreGrounding), ED.f(aD.groundingPoints.length);
            for (const DD of aD.groundingPoints) ED.f(...DD);
            ED.f(aD.groundingRadius), ED.bool(null !== aD.underground), null !== aD.underground && ED.f(...aD.underground), ED.f(aD.yOffset), ED.bool(aD.transformations), ED.f(aD.clearingRadiusSq);
            for (const DD of [aD.chests, aD.spawners]) {
              ED.f(DD.length);
              for (const aD of DD) ED.f(...aD.local), ED.Pv(aD.Pv)
            }
          }
          ED.f(DD.LE.length);
          for (const aD of DD.LE) {
            for (const DD of aD.tables) ED.bool(null !== DD), null !== DD && (ED.f(DD.density), ED.Pv(DD.Pv), ED.f(DD.prefabs.length, ...DD.prefabs));
            ED.opt(aD.lakeEdgeMax), ED.opt(aD.maxRelief), ED.bool(aD.clearsSinkholes), ED.opt(aD.treeMinDist), ED.f(aD.densityDist, aD.treeChances.length);
            for (const DD of aD.treeChances) ED.f(...DD);
            ED.f(aD.totalTreeChance)
          }
          ED.points(DD.treePoints), ED.f(DD.treeMin, DD.treeMax, DD.maxTreeRadius, DD.treeInfos.length);
          for (const aD of DD.treeInfos) ED.f(aD.minHeight, aD.maxHeight, aD.vineProbability);
          return ED.f(DD.fallenLogType), ED.encoded()
        }(mD);
        return wD((() => DD.dS(kD, TD, null !== aD && void 0 !== aD ? aD : 4294967295, vD, nD, sD, ID)))
      },
      terrainChunk: (ED, aD, cD, mD, kD) => {
        const TD = wD(yD),
          vD = wD((() => {
            var vD, nD;
            return SD(TD, mD), DD.cC(ED, aD, cD, mD.length, null !== (vD = null === kD || void 0 === kD ? void 0 : kD.x) && void 0 !== vD ? vD : NaN, null !== (nD = null === kD || void 0 === kD ? void 0 : kD.z) && void 0 !== nD ? nD : NaN)
          }));
        return 0 === FD(vD, ED) ? null : {
          heightmap: TD.heightmap.view(),
          biomeIds: TD.biomeIds.view(),
          stoneIds: TD.stoneIds.view(),
          WE: 1 === vD ? TD.WE.view() : null
        }
      },
      terrainColumn: (DD, ED, cD, mD, kD, TD, vD) => {
        let nD, sD;
        try {
          var ID, uD;
          const aD = yD();
          sD = aD.column, SD(aD, TD), nD = jD(DD, ED, cD, mD, kD, TD.length, null !== (ID = null === vD || void 0 === vD ? void 0 : vD.x) && void 0 !== ID ? ID : NaN, null !== (uD = null === vD || void 0 === vD ? void 0 : vD.z) && void 0 !== uD ? uD : NaN)
        } catch (CD) {
          throw aD(CD), CD
        }
        return 1 === FD(nD, DD) ? sD.view() : null
      },
      terrainSurface: (ED, aD, cD, TD) => 1 !== ((DD, ED) => 1 === DD || 0 === DD ? DD : CD(ED))(wD((() => VD(ED, aD, cD, TD))), ED) ? null : wD((() => (eD ??= new kD(Float64Array, DD.uC(), 15), function(DD, ED, aD) {
        const [cD, mD, kD, TD, vD, nD, sD, ID] = ED, uD = ED[8], yD = ED[9], SD = 1 === ED[10], CD = DD(Int32Array, cD, kD + TD + vD + nD + sD);
        let FD = 0;
        const jD = DD => {
            const ED = CD.slice(FD, FD + DD);
            return FD += DD, ED
          },
          VD = jD(kD),
          eD = jD(TD),
          bD = jD(vD),
          WD = jD(nD),
          wD = jD(sD);
        let MD = null;
        if (aD & Ha.P) {
          const ED = DD(Float64Array, mD, ID);
          MD = [];
          for (let DD = 0; DD + 3 < ED.length; DD += 4) MD.push({
            x: ED[DD],
            y: ED[DD + 1],
            z: ED[DD + 2],
            Ln: ED[DD + 3]
          })
        }
        const [AD, PD, ND, GD] = ED.subarray(11, 15), tD = 0 === GD ? null : DD(Float64Array, AD, PD + ND);
        return {
          hE: aD & Ha.R ? VD : null,
          AE: MD,
          surface: aD & Ha.S ? {
            minTerrainHeight: uD,
            maxTerrainHeight: yD,
            hasWater: SD,
            water: eD,
            banks: bD,
            flora: WD,
            lilyPads: wD
          } : null,
          prefabs: null !== tD && GD & Ha.M ? tD.slice(0, PD) : null,
          trees: null !== tD && GD & Ha.O ? tD.slice(PD, PD + ND) : null
        }
      }(mD, eD.view(), TD)))),
      addLoot: ED => {
        const [aD, cD] = nc(ED);
        return wD((() => DD.zS(aD, cD)))
      },
      lootChest: (ED, cD, TD, vD, nD) => {
        let sD, ID = null;
        try {
          if (sD = DD.fS(ED, cD, TD, vD, nD), 1 === sD) {
            bD ??= new kD(Float64Array, DD.lS(), 2);
            const [ED, aD] = bD.view();
            ID = WD.decode(mD(Uint8Array, ED, aD))
          }
        } catch (uD) {
          throw aD(uD), uD
        }
        return 1 === sD || 0 === sD ? ID : cc(aD, `world-gen loot has no generator ${ED}`)
      }
    }
  }

  function Sc(DD) {
    const ED = new Uint16Array(DD.length);
    return Fc(DD, ED, 0), ED
  }

  function Cc(DD) {
    let ED = 0;
    for (const kD of DD) ED += kD.length;
    const aD = new Uint16Array(ED),
      cD = new Uint32Array(DD.length);
    let mD = 0;
    return DD.forEach(((DD, ED) => {
      mD = Fc(DD, aD, mD), cD[ED] = DD.length
    })), [aD, cD]
  }

  function Fc(DD, ED, aD) {
    for (let cD = 0; cD < DD.length; cD++) ED[aD + cD] = DD.charCodeAt(cD);
    return aD + DD.length
  }
  const jc = "buildAFactory2/wasteland",
    Vc = {
      blockName: "Uranium Ore",
      radius: 2,
      UE: 10,
      jE: -98,
      VE: -78,
      pE: .4
    },
    ec = [{
      blockName: "Copper Ore",
      radius: 2,
      UE: 6,
      jE: -40,
      VE: 20,
      pE: .6
    }, {
      blockName: "Voltite Ore",
      radius: 2,
      UE: 10,
      jE: -75,
      VE: -55,
      pE: .4
    }],
    bc = {
      name: jc,
      dE: null
    };
  const Wc = {
    [jc]: () => aD(67037).c
  };
  Math.round(29.999999999999996);
  const wc = 0,
    Mc = 1,
    Ac = 2,
    Pc = 32;
  const Nc = "1336701983750492191";

  function Gc() {
    {
      if ("undefined" === typeof window) return !1;
      const DD = window.location.hostname;
      return DD.includes("preprod") || DD.includes(Nc)
    }
  }
  const tc = [8, 11, 15, 16, 17, 18, 19],
    Kc = [];
  for (let Zc = 0; Zc <= 30; Zc++) tc.includes(Zc) || Kc.push(10 * Zc);
  const Hc = Kc;
  Hc.filter((DD => 0 !== DD));
  const Qc = function(DD) {
      if (void 0 === DD || "" === DD) return 0;
      const ED = Number(DD);
      if (!Hc.includes(ED)) throw new Error(`Invalid port offset "${DD}". Must be one of: ${Hc.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
      return ED
    }("0"),
    rc = 4500;

  function qc(DD, ED) {
    const aD = {};
    for (const cD of Object.keys(DD)) aD[cD] = DD[cD] + ED;
    return aD
  }
  const Bc = {
      1: 6585,
      2: 6586,
      3: 6587
    },
    Jc = {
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
    Rc = {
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
  ! function(DD) {
    const ED = Gc() ? Bc : Jc;
    qc(ED, DD), qc(Rc, DD)
  }(Qc);
  const Xc = {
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
  !0 === Xc.offlineMode && (console.log("Booting in offline mode..."), !1 === Xc.useLocalDatabase && console.log("useLocalDatabase is false in offline mode. Setting useLocalDatabase to true."), Xc.useLocalDatabase = !0, !0 === Xc.greenlightChecksEnabled && console.log("greenlightChecksEnabled is true in offline mode. Setting greenlightChecksEnabled to false."), Xc.greenlightChecksEnabled = !1, Xc.useBillingSandbox = !0);
  const oc = 10,
    Lc = 3,
    xc = (Xc.greenlightChecksEnabled, Xc.greenlightChecksEnabled, {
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
      }
    });
  atob("I0lW");
  const ic = new Set;
  for (const Zc in xc) {
    const DD = xc[Zc].code;
    if (ic.has(DD)) throw new Error(`Duplicate leave code: ${DD}`);
    ic.add(DD)
  }! function() {
    const DD = fc(oc + 1, Lc + 1);
    let ED = DD;
    for (; zc(ED) < DD;) ED++
  }();

  function zc(DD) {
    return DD - Math.floor(DD / 6)
  }

  function fc(DD, ED) {
    const aD = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && ED >= 2 && DD >= 2.5,
      cD = Math.max(DD, ED);
    let mD = 0;
    for (let kD = -cD; kD <= cD; kD++)
      for (let TD = -cD; TD <= cD; TD++)
        for (let vD = -cD; vD <= cD; vD++) lc(DD, ED, kD, aD && 1 === Math.abs(TD) ? 0 : TD, vD) && mD++;
    return mD
  }

  function lc(DD, ED, aD, cD, mD) {
    const kD = aD * aD + mD * mD;
    return DD === ED ? kD + cD * cD <= DD * DD : DD > ED ? Math.abs(cD) <= ED && kD + cD * cD <= DD * DD : kD <= DD * DD && kD + cD * cD <= ED * ED
  }
  const hc = 65536;
  ! function(DD) {
    const ED = 6815744 + (aD = DD, Math.floor(33554432 * aD / 6144)) + 135680 * DD;
    var aD;
    Math.ceil((85983232 + ED) / hc)
  }(6144);
  const Yc = 67108864;
  const Uc = "the block and item tables did not load";

  function pc(DD) {
    return function(DD) {
      return ba((() => DD), cD)
    }(DD)
  }
  const gc = globalThis.WorkerGlobalScope;
  if (void 0 !== gc && globalThis instanceof gc) {
    const DD = Promise.all([aD.e(103), aD.e(102), aD.e(105), aD.e(104), aD.e(106), aD.e(101), aD.e(97)]).then((() => aD(68950))).then((DD => {
      let {
        worldGenMetadata: ED
      } = DD;
      return ED
    }));
    DD.catch((() => {})),
      function(DD, ED) {
        let {
          initWasm: aD = pc,
          terrains: cD,
          loadTables: mD,
          now: kD,
          loadNoise: TD = Pa
        } = ED, vD = 0, nD = null, sD = null, yD = null, SD = null, CD = new Uint16Array(0), FD = !1, jD = null;
        const VD = DD => (jD ??= function(DD) {
            return {
              ...uD(DD, ja, Va),
              memoryBytes: ea().buffer.byteLength
            }
          }(DD), jD),
          eD = function(DD, ED, aD) {
            let cD = 0,
              mD = -1,
              kD = !1;
            const TD = () => {
              if (kD) return;
              let TD;
              cD = 0;
              try {
                TD = DD.stats()
              } catch (vD) {
                return kD = !0, void aD(vD)
              }
              mD = TD.memoryBytes, ED(TD)
            };
            return {
              now: TD,
              afterJob: () => {
                cD++, (cD >= 64 || DD.memoryBytes() !== mD) && TD()
              }
            }
          }(Ga(), (ED => {
            DD.postMessage({
              type: "memory",
              stats: ED
            })
          }), (ED => {
            sD = null, DD.postMessage({
              type: "lost",
              reason: `its memory stats trapped (${String(ED)})`,
              trap: VD(ED)
            })
          })),
          bD = (DD, ED) => {
            if (!sD) throw new Error("no encoder");
            try {
              var aD, cD;
              if (DD !== CD && DD === (null === (aD = yD) || void 0 === aD || null === (cD = aD.fill) || void 0 === cD ? void 0 : cD.fillOut())) sD.eC(ED);
              else {
                const aD = sD.jC();
                new Uint16Array(ea().buffer, aD, DD.length).set(DD), sD.encode(ED)
              }
              const mD = function(DD) {
                return String.fromCharCode(...new Uint8Array(ea().buffer, DD.bC(), 32))
              }(sD);
              return FD = !0, mD
            } catch (mD) {
              throw VD(mD), mD
            }
          };
        DD.onmessage = ED => {
          let {
            data: uD
          } = ED;
          switch (uD.type) {
            case "start":
              vD = uD.Sy, CD = new Uint16Array(vD * vD * vD),
                function(ED) {
                  if (32 === vD)
                    if (aD(ED)) {
                      try {
                        Ga().setCeiling(Yc)
                      } catch (cD) {
                        return void DD.postMessage({
                          type: "lost",
                          reason: `the memory ceiling was not set (${String(cD)})`
                        })
                      }
                      try {
                        yD = yc(TD(), {
                          wasmView: ta,
                          WasmBufferView: Ka
                        }, VD)
                      } catch (cD) {
                        return void DD.postMessage({
                          type: "lost",
                          reason: `world-gen noise did not start (${String(cD)})`
                        })
                      }
                      try {
                        sD = new(Pa().gy)
                      } catch (cD) {
                        return void DD.postMessage({
                          type: "lost",
                          reason: `GeneratedChunkEncoder did not start (${String(cD)})`
                        })
                      }
                      mD().then((ED => {
                        nD = ED, DD.postMessage({
                          type: "started"
                        }), eD.now()
                      }), (ED => {
                        DD.postMessage({
                          type: "lost",
                          reason: `${Uc} (${String(ED)})`
                        })
                      }))
                    } else DD.postMessage({
                      type: "lost",
                      reason: `wasm did not start (${Ca()})`
                    });
                  else DD.postMessage({
                    type: "lost",
                    reason: `chunk size ${vD} is not the encoder's 32`
                  })
                }(uD.module);
              break;
            case "seed": {
              const {
                settings: DD
              } = uD;
              if (SD = null, null === DD) break;
              if (null === nD || null === yD) throw new Error("a map's seed before the worker started");
              try {
                yD.reset();
                const ED = nD;
                SD = (0, Ha.ib)(yD, (() => new Ua(vD, ED.blockMetadata, ED.itemMetadata, DD.IE, !1, DD.uE, DD.SE, cD, bD, {
                  ca: DD.ca
                })))
              } catch (WD) {
                console.error("[bloxd-wasm-client] the map's world generator did not start", WD)
              }
              break
            }
            case "generate":
              ! function(ED, aD, cD, mD, TD) {
                var nD;
                if (null !== jD || !sD) return void DD.postMessage({
                  type: "result",
                  ticket: ED,
                  status: Ac,
                  workerUs: 0,
                  bytes: TD,
                  len: 0,
                  trap: null !== (nD = jD) && void 0 !== nD ? nD : VD(new Error("no encoder"))
                }, [TD]);
                FD = !1;
                const uD = kD();
                let bD = !1;
                if (SD && yD) {
                  CD.fill(0);
                  const DD = SD;
                  bD = void 0 !== (0, Ha.ib)(yD, (() => DD.getChunk(ID()(CD, [vD, vD, vD]), aD, cD, mD)))
                }
                const wD = (MD = uD, AD = kD(), Math.min(4294967295, Math.max(0, Math.round(1e3 * (AD - MD)))));
                var MD, AD;
                let PD = null;
                if (null === jD && bD && FD) try {
                  PD = function(DD, ED) {
                    const aD = DD.WC(),
                      cD = Pc + aD,
                      mD = ED.byteLength >= cD ? ED : new ArrayBuffer(cD),
                      kD = ea().buffer,
                      TD = new Uint8Array(mD, 0, cD);
                    return TD.set(new Uint8Array(kD, DD.bC(), Pc)), TD.set(new Uint8Array(kD, DD.wC(), aD), Pc), {
                      bytes: mD,
                      len: cD
                    }
                  }(sD, TD)
                } catch (WD) {
                  VD(WD)
                }
                null !== jD ? (sD = null, DD.postMessage({
                  type: "result",
                  ticket: ED,
                  status: Ac,
                  workerUs: wD,
                  bytes: TD,
                  len: 0,
                  trap: jD
                }, [TD])) : null === PD ? DD.postMessage({
                  type: "result",
                  ticket: ED,
                  status: Mc,
                  workerUs: wD,
                  bytes: TD,
                  len: 0
                }, [TD]) : PD.bytes === TD ? DD.postMessage({
                  type: "result",
                  ticket: ED,
                  status: wc,
                  workerUs: wD,
                  bytes: TD,
                  len: PD.len
                }, [TD]) : DD.postMessage({
                  type: "result",
                  ticket: ED,
                  status: wc,
                  workerUs: wD,
                  bytes: PD.bytes,
                  len: PD.len,
                  spare: TD
                }, [PD.bytes, TD]), null === jD && eD.afterJob()
              }(uD.ticket, uD.x, uD.y, uD.z, uD.bytes)
          }
        }
      }(globalThis, {
        terrains: Wc,
        loadTables: () => DD,
        now: () => performance.now()
      })
  }
})();