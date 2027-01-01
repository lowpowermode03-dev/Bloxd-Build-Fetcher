/*! For license information please see uvb2m.worldgenWorker.2fbc6f3a.chunk.js.LICENSE.txt */
(() => {
  var CC = {
      2279: CC => {
        const FC = "object" === typeof performance && performance && "function" === typeof performance.now ? performance : Date,
          zC = () => FC.now(),
          IC = CC => CC && CC === Math.floor(CC) && CC > 0 && isFinite(CC),
          wC = CC => CC === 1 / 0 || IC(CC);
        class cC {
          constructor() {
            let {
              max: CC = 1 / 0,
              ttl: FC,
              updateAgeOnGet: zC = !1,
              checkAgeOnGet: IC = !1,
              noUpdateTTL: cC = !1,
              dispose: gC,
              noDisposeOnSet: yC = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== FC && !wC(FC)) throw new TypeError("ttl must be positive integer or Infinity if set");
            if (!wC(CC)) throw new TypeError("max must be positive integer or Infinity");
            if (this.ttl = FC, this.max = CC, this.updateAgeOnGet = !!zC, this.checkAgeOnGet = !!IC, this.noUpdateTTL = !!cC, this.noDisposeOnSet = !!yC, void 0 !== gC) {
              if ("function" !== typeof gC) throw new TypeError("dispose must be function if set");
              this.dispose = gC
            }
            this.timer = void 0, this.timerExpiration = void 0
          }
          setTimer(CC, FC) {
            if (this.timerExpiration < CC) return;
            this.timer && clearTimeout(this.timer);
            const IC = setTimeout((() => {
              this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
              for (const CC in this.expirations) {
                this.setTimer(CC, Math.max(0, CC - zC()));
                break
              }
            }), FC);
            IC.unref && IC.unref(), this.timerExpiration = CC, this.timer = IC
          }
          cancelTimer() {
            this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
          }
          cancelTimers() {
            return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
          }
          clear() {
            const CC = this.dispose !== cC.prototype.dispose ? [...this] : [];
            this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
            for (const [FC, zC] of CC) this.dispose(zC, FC, "delete")
          }
          setTTL(CC) {
            let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
            const IC = this.expirationMap.get(CC);
            if (void 0 !== IC) {
              const FC = this.expirations[IC];
              !FC || FC.length <= 1 ? delete this.expirations[IC] : this.expirations[IC] = FC.filter((FC => FC !== CC))
            }
            if (FC !== 1 / 0) {
              const IC = Math.floor(zC() + FC);
              this.expirationMap.set(CC, IC), this.expirations[IC] || (this.expirations[IC] = [], this.setTimer(IC, FC)), this.expirations[IC].push(CC)
            } else this.expirationMap.set(CC, 1 / 0)
          }
          set(CC, FC) {
            let {
              ttl: zC = this.ttl,
              noUpdateTTL: IC = this.noUpdateTTL,
              noDisposeOnSet: cC = this.noDisposeOnSet
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (!wC(zC)) throw new TypeError("ttl must be positive integer or Infinity");
            if (this.expirationMap.has(CC)) {
              IC || this.setTTL(CC, zC);
              const wC = this.data.get(CC);
              wC !== FC && (this.data.set(CC, FC), cC || this.dispose(wC, CC, "set"))
            } else this.setTTL(CC, zC), this.data.set(CC, FC);
            for (; this.size > this.max;) this.purgeToCapacity();
            return this
          }
          has(CC) {
            return this.data.has(CC)
          }
          getRemainingTTL(CC) {
            const FC = this.expirationMap.get(CC);
            return FC === 1 / 0 ? FC : void 0 !== FC ? Math.max(0, Math.ceil(FC - zC())) : 0
          }
          get(CC) {
            let {
              updateAgeOnGet: FC = this.updateAgeOnGet,
              ttl: zC = this.ttl,
              checkAgeOnGet: IC = this.checkAgeOnGet
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const wC = this.data.get(CC);
            if (!IC || 0 !== this.getRemainingTTL(CC)) return FC && this.setTTL(CC, zC), wC;
            this.delete(CC)
          }
          dispose(CC, FC) {}
          delete(CC) {
            const FC = this.expirationMap.get(CC);
            if (void 0 !== FC) {
              const zC = this.data.get(CC);
              this.data.delete(CC), this.expirationMap.delete(CC);
              const IC = this.expirations[FC];
              return IC && (IC.length <= 1 ? delete this.expirations[FC] : this.expirations[FC] = IC.filter((FC => FC !== CC))), this.dispose(zC, CC, "delete"), 0 === this.size && this.cancelTimer(), !0
            }
            return !1
          }
          purgeToCapacity() {
            for (const CC in this.expirations) {
              const FC = this.expirations[CC];
              if (!(this.size - FC.length >= this.max)) {
                const CC = this.size - this.max,
                  zC = [];
                for (const IC of FC.splice(0, CC)) zC.push([IC, this.data.get(IC)]), this.data.delete(IC), this.expirationMap.delete(IC);
                for (const [FC, IC] of zC) this.dispose(IC, FC, "evict");
                return
              } {
                delete this.expirations[CC];
                const zC = [];
                for (const CC of FC) zC.push([CC, this.data.get(CC)]), this.data.delete(CC), this.expirationMap.delete(CC);
                for (const [CC, FC] of zC) this.dispose(FC, CC, "evict")
              }
            }
          }
          get size() {
            return this.data.size
          }
          purgeStale() {
            const CC = Math.ceil(zC());
            for (const FC in this.expirations) {
              if ("Infinity" === FC || FC > CC) return;
              const zC = [...this.expirations[FC] || []],
                IC = [];
              delete this.expirations[FC];
              for (const CC of zC) IC.push([CC, this.data.get(CC)]), this.data.delete(CC), this.expirationMap.delete(CC);
              for (const [CC, FC] of IC) this.dispose(FC, CC, "stale")
            }
            0 === this.size && this.cancelTimer()
          }* entries() {
            for (const CC in this.expirations)
              for (const FC of this.expirations[CC]) yield [FC, this.data.get(FC)]
          }* keys() {
            for (const CC in this.expirations)
              for (const FC of this.expirations[CC]) yield FC
          }* values() {
            for (const CC in this.expirations)
              for (const FC of this.expirations[CC]) yield this.data.get(FC)
          } [Symbol.iterator]() {
            return this.entries()
          }
        }
        CC.exports = cC
      },
      66737: CC => {
        CC.exports = function(CC) {
          for (var FC = new Array(CC), zC = 0; zC < CC; ++zC) FC[zC] = zC;
          return FC
        }
      },
      66742: CC => {
        function FC(CC) {
          return !!CC.constructor && "function" === typeof CC.constructor.isBuffer && CC.constructor.isBuffer(CC)
        }

        function zC(CC) {
          return "function" === typeof CC.readFloatLE && "function" === typeof CC.slice && FC(CC.slice(0, 0))
        }
        CC.exports = function(CC) {
          return null != CC && (FC(CC) || zC(CC) || !!CC._isBuffer)
        }
      },
      66802: CC => {
        CC.exports = function(CC, FC) {
          FC = FC || 2;
          for (var zC = 2 * (CC = CC || 1) + 1, IC = Math.pow(zC, FC) - 1, wC = new Array(IC), cC = 0; cC < IC; cC++)
            for (var gC = wC[cC] = new Array(FC), yC = cC < IC / 2 ? cC : cC + 1, kC = 1; kC <= FC; kC++) {
              var GC = yC % Math.pow(zC, kC);
              gC[kC - 1] = GC / Math.pow(zC, kC - 1) - CC, yC -= GC
            }
          return wC
        }
      },
      66734: (CC, FC, zC) => {
        var IC = zC(66737),
          wC = zC(66742),
          cC = "undefined" !== typeof Float64Array;

        function gC(CC, FC) {
          return CC[0] - FC[0]
        }

        function yC() {
          var CC, FC = this.stride,
            zC = new Array(FC.length);
          for (CC = 0; CC < zC.length; ++CC) zC[CC] = [Math.abs(FC[CC]), CC];
          zC.sort(gC);
          var IC = new Array(zC.length);
          for (CC = 0; CC < IC.length; ++CC) IC[CC] = zC[CC][1];
          return IC
        }

        function kC(CC, FC) {
          var zC = ["View", FC, "d", CC].join("");
          FC < 0 && (zC = "View_Nil" + CC);
          var wC = "generic" === CC;
          if (-1 === FC) {
            var cC = "function " + zC + "(a){this.data=a;};var proto=" + zC + ".prototype;proto.dtype='" + CC + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + zC + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + zC + "(a){return new " + zC + "(a);}";
            return new Function(cC)()
          }
          if (0 === FC) {
            cC = "function " + zC + "(a,d) {this.data = a;this.offset = d};var proto=" + zC + ".prototype;proto.dtype='" + CC + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + zC + "_copy() {return new " + zC + "(this.data,this.offset)};proto.pick=function " + zC + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + zC + "_get(){return " + (wC ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + zC + "_set(v){return " + (wC ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + zC + "(a,b,c,d){return new " + zC + "(a,d)}";
            return new Function("TrivialArray", cC)(vC[CC][0])
          }
          cC = ["'use strict'"];
          var gC = IC(FC),
            kC = gC.map((function(CC) {
              return "i" + CC
            })),
            GC = "this.offset+" + gC.map((function(CC) {
              return "this.stride[" + CC + "]*i" + CC
            })).join("+"),
            pC = gC.map((function(CC) {
              return "b" + CC
            })).join(","),
            nC = gC.map((function(CC) {
              return "c" + CC
            })).join(",");
          cC.push("function " + zC + "(a," + pC + "," + nC + ",d){this.data=a", "this.shape=[" + pC + "]", "this.stride=[" + nC + "]", "this.offset=d|0}", "var proto=" + zC + ".prototype", "proto.dtype='" + CC + "'", "proto.dimension=" + FC), cC.push("Object.defineProperty(proto,'size',{get:function " + zC + "_size(){return " + gC.map((function(CC) {
            return "this.shape[" + CC + "]"
          })).join("*"), "}})"), 1 === FC ? cC.push("proto.order=[0]") : (cC.push("Object.defineProperty(proto,'order',{get:"), FC < 4 ? (cC.push("function " + zC + "_order(){"), 2 === FC ? cC.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === FC && cC.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : cC.push("ORDER})")), cC.push("proto.set=function " + zC + "_set(" + kC.join(",") + ",v){"), wC ? cC.push("return this.data.set(" + GC + ",v)}") : cC.push("return this.data[" + GC + "]=v}"), cC.push("proto.get=function " + zC + "_get(" + kC.join(",") + "){"), wC ? cC.push("return this.data.get(" + GC + ")}") : cC.push("return this.data[" + GC + "]}"), cC.push("proto.index=function " + zC + "_index(", kC.join(), "){return " + GC + "}"), cC.push("proto.hi=function " + zC + "_hi(" + kC.join(",") + "){return new " + zC + "(this.data," + gC.map((function(CC) {
            return ["(typeof i", CC, "!=='number'||i", CC, "<0)?this.shape[", CC, "]:i", CC, "|0"].join("")
          })).join(",") + "," + gC.map((function(CC) {
            return "this.stride[" + CC + "]"
          })).join(",") + ",this.offset)}");
          var MC = gC.map((function(CC) {
              return "a" + CC + "=this.shape[" + CC + "]"
            })),
            NC = gC.map((function(CC) {
              return "c" + CC + "=this.stride[" + CC + "]"
            }));
          cC.push("proto.lo=function " + zC + "_lo(" + kC.join(",") + "){var b=this.offset,d=0," + MC.join(",") + "," + NC.join(","));
          for (var iC = 0; iC < FC; ++iC) cC.push("if(typeof i" + iC + "==='number'&&i" + iC + ">=0){d=i" + iC + "|0;b+=c" + iC + "*d;a" + iC + "-=d}");
          cC.push("return new " + zC + "(this.data," + gC.map((function(CC) {
            return "a" + CC
          })).join(",") + "," + gC.map((function(CC) {
            return "c" + CC
          })).join(",") + ",b)}"), cC.push("proto.step=function " + zC + "_step(" + kC.join(",") + "){var " + gC.map((function(CC) {
            return "a" + CC + "=this.shape[" + CC + "]"
          })).join(",") + "," + gC.map((function(CC) {
            return "b" + CC + "=this.stride[" + CC + "]"
          })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
          for (iC = 0; iC < FC; ++iC) cC.push("if(typeof i" + iC + "==='number'){d=i" + iC + "|0;if(d<0){c+=b" + iC + "*(a" + iC + "-1);a" + iC + "=ceil(-a" + iC + "/d)}else{a" + iC + "=ceil(a" + iC + "/d)}b" + iC + "*=d}");
          cC.push("return new " + zC + "(this.data," + gC.map((function(CC) {
            return "a" + CC
          })).join(",") + "," + gC.map((function(CC) {
            return "b" + CC
          })).join(",") + ",c)}");
          var tC = new Array(FC),
            JC = new Array(FC);
          for (iC = 0; iC < FC; ++iC) tC[iC] = "a[i" + iC + "]", JC[iC] = "b[i" + iC + "]";
          cC.push("proto.transpose=function " + zC + "_transpose(" + kC + "){" + kC.map((function(CC, FC) {
            return CC + "=(" + CC + "===undefined?" + FC + ":" + CC + "|0)"
          })).join(";"), "var a=this.shape,b=this.stride;return new " + zC + "(this.data," + tC.join(",") + "," + JC.join(",") + ",this.offset)}"), cC.push("proto.pick=function " + zC + "_pick(" + kC + "){var a=[],b=[],c=this.offset");
          for (iC = 0; iC < FC; ++iC) cC.push("if(typeof i" + iC + "==='number'&&i" + iC + ">=0){c=(c+this.stride[" + iC + "]*i" + iC + ")|0}else{a.push(this.shape[" + iC + "]);b.push(this.stride[" + iC + "])}");
          return cC.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), cC.push("return function construct_" + zC + "(data,shape,stride,offset){return new " + zC + "(data," + gC.map((function(CC) {
            return "shape[" + CC + "]"
          })).join(",") + "," + gC.map((function(CC) {
            return "stride[" + CC + "]"
          })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", cC.join("\n"))(vC[CC], yC)
        }

        function GC(CC) {
          if (wC(CC)) return "buffer";
          if (cC) switch (Object.prototype.toString.call(CC)) {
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
          return Array.isArray(CC) ? "array" : "generic"
        }
        var vC = {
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
        CC.exports = function(CC, FC, zC, IC) {
          if (void 0 === CC) return (0, vC.array[0])([]);
          "number" === typeof CC && (CC = [CC]), void 0 === FC && (FC = [CC.length]);
          var wC = FC.length;
          if (void 0 === zC) {
            zC = new Array(wC);
            for (var cC = wC - 1, gC = 1; cC >= 0; --cC) zC[cC] = gC, gC *= FC[cC]
          }
          if (void 0 === IC) {
            IC = 0;
            for (cC = 0; cC < wC; ++cC) zC[cC] < 0 && (IC -= (FC[cC] - 1) * zC[cC])
          }
          for (var yC = GC(CC), pC = vC[yC]; pC.length <= wC + 1;) pC.push(kC(yC, pC.length - 1));
          return (0, pC[wC + 1])(CC, FC, zC, IC)
        }
      },
      66780: (CC, FC, zC) => {
        var IC = zC(66784).integer,
          wC = zC(66787),
          cC = zC(66794);

        function gC(CC, FC) {
          for (var zC = 0, IC = 0; IC < CC.length; IC++) zC += Math.pow(CC[IC] - FC[IC], 2);
          return zC
        }

        function yC(CC, FC) {
          if ("function" === typeof CC.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
          this.shape = CC.shape, this.minDistance = CC.minDistance, this.maxDistance = CC.maxDistance || 2 * CC.minDistance, this.maxTries = Math.ceil(Math.max(1, CC.tries || 30)), this.rng = FC || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.minDistance * this.minDistance, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.minDistance / Math.sqrt(this.dimension), this.neighbourhood = cC(this.dimension), this.currentPoint = null, this.processList = [], this.samplePoints = [], this.gridShape = [];
          for (var zC = 0; zC < this.dimension; zC++) this.gridShape.push(Math.ceil(this.shape[zC] / this.cellSize));
          this.grid = IC(this.gridShape)
        }
        yC.prototype.shape = null, yC.prototype.dimension = null, yC.prototype.minDistance = null, yC.prototype.maxDistance = null, yC.prototype.minDistancePlusEpsilon = null, yC.prototype.squaredMinDistance = null, yC.prototype.deltaDistance = null, yC.prototype.cellSize = null, yC.prototype.maxTries = null, yC.prototype.rng = null, yC.prototype.neighbourhood = null, yC.prototype.currentPoint = null, yC.prototype.processList = null, yC.prototype.samplePoints = null, yC.prototype.gridShape = null, yC.prototype.grid = null, yC.prototype.addRandomPoint = function() {
          for (var CC = new Array(this.dimension), FC = 0; FC < this.dimension; FC++) CC[FC] = this.rng() * this.shape[FC];
          return this.directAddPoint(CC)
        }, yC.prototype.addPoint = function(CC) {
          var FC, zC = !0;
          if (CC.length === this.dimension)
            for (FC = 0; FC < this.dimension && zC; FC++) zC = CC[FC] >= 0 && CC[FC] <= this.shape[FC];
          else zC = !1;
          return zC ? this.directAddPoint(CC) : null
        }, yC.prototype.directAddPoint = function(CC) {
          var FC, zC = 0,
            IC = this.grid.stride;
          for (this.processList.push(CC), this.samplePoints.push(CC), FC = 0; FC < this.dimension; FC++) zC += (CC[FC] / this.cellSize | 0) * IC[FC];
          return this.grid.data[zC] = this.samplePoints.length, CC
        }, yC.prototype.inNeighbourhood = function(CC) {
          var FC, zC, IC, wC, cC = this.dimension,
            yC = this.grid.stride;
          for (FC = 0; FC < this.neighbourhood.length; FC++) {
            for (zC = 0, IC = 0; IC < cC; IC++) {
              if ((wC = (CC[IC] / this.cellSize | 0) + this.neighbourhood[FC][IC]) < 0 || wC >= this.gridShape[IC]) {
                zC = -1;
                break
              }
              zC += wC * yC[IC]
            }
            if (-1 !== zC && 0 !== this.grid.data[zC] && gC(CC, this.samplePoints[this.grid.data[zC] - 1]) < this.squaredMinDistance) return !0
          }
          return !1
        }, yC.prototype.next = function() {
          for (var CC, FC, zC, IC, cC, gC, yC; this.processList.length > 0;) {
            for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), IC = this.currentPoint, CC = 0; CC < this.maxTries; CC++) {
              for (gC = !0, zC = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (FC = this.rng() * Math.PI * 2, cC = [Math.cos(FC), Math.sin(FC)]) : cC = wC(this.dimension, this.rng), yC = 0; gC && yC < this.dimension; yC++) cC[yC] = IC[yC] + cC[yC] * zC, gC = cC[yC] >= 0 && cC[yC] < this.shape[yC];
              if (gC && !this.inNeighbourhood(cC)) return this.directAddPoint(cC)
            }
            CC === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, yC.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, yC.prototype.getAllPoints = function() {
          return this.samplePoints
        }, yC.prototype.getAllPointsWithDistance = function() {
          throw new Error("PoissonDiskSampling: getAllPointsWithDistance() is not available in fixed-density implementation")
        }, yC.prototype.reset = function() {
          var CC = this.grid.data,
            FC = 0;
          for (FC = 0; FC < CC.length; FC++) CC[FC] = 0;
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, CC.exports = yC
      },
      66809: (CC, FC, zC) => {
        var IC = zC(66784).array,
          wC = zC(66787),
          cC = zC(66794);

        function gC(CC, FC) {
          for (var zC = 0, IC = 0; IC < CC.length; IC++) zC += Math.pow(CC[IC] - FC[IC], 2);
          return Math.sqrt(zC)
        }

        function yC(CC, FC) {
          if ("function" !== typeof CC.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
          this.shape = CC.shape, this.minDistance = CC.minDistance, this.maxDistance = CC.maxDistance || 2 * CC.minDistance, this.maxTries = Math.ceil(Math.max(1, CC.tries || 30)), this.distanceFunction = CC.distanceFunction, this.bias = Math.max(0, Math.min(1, CC.bias || 0)), this.rng = FC || Math.random, this.dimension = this.shape.length, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.maxDistance / Math.sqrt(this.dimension), this.neighbourhood = cC(this.dimension), this.currentPoint = null, this.currentDistance = 0, this.processList = [], this.samplePoints = [], this.sampleDistance = [], this.gridShape = [];
          for (var zC = 0; zC < this.dimension; zC++) this.gridShape.push(Math.ceil(this.shape[zC] / this.cellSize));
          this.grid = IC(this.gridShape)
        }
        yC.prototype.shape = null, yC.prototype.dimension = null, yC.prototype.minDistance = null, yC.prototype.maxDistance = null, yC.prototype.minDistancePlusEpsilon = null, yC.prototype.deltaDistance = null, yC.prototype.cellSize = null, yC.prototype.maxTries = null, yC.prototype.distanceFunction = null, yC.prototype.bias = null, yC.prototype.rng = null, yC.prototype.neighbourhood = null, yC.prototype.currentPoint = null, yC.prototype.currentDistance = null, yC.prototype.processList = null, yC.prototype.samplePoints = null, yC.prototype.sampleDistance = null, yC.prototype.gridShape = null, yC.prototype.grid = null, yC.prototype.addRandomPoint = function() {
          for (var CC = new Array(this.dimension), FC = 0; FC < this.dimension; FC++) CC[FC] = this.rng() * this.shape[FC];
          return this.directAddPoint(CC)
        }, yC.prototype.addPoint = function(CC) {
          var FC, zC = !0;
          if (CC.length === this.dimension)
            for (FC = 0; FC < this.dimension && zC; FC++) zC = CC[FC] >= 0 && CC[FC] <= this.shape[FC];
          else zC = !1;
          return zC ? this.directAddPoint(CC) : null
        }, yC.prototype.directAddPoint = function(CC) {
          var FC, zC = 0,
            IC = this.grid.stride,
            wC = this.samplePoints.length;
          for (this.processList.push(wC), this.samplePoints.push(CC), this.sampleDistance.push(this.distanceFunction(CC)), FC = 0; FC < this.dimension; FC++) zC += (CC[FC] / this.cellSize | 0) * IC[FC];
          return this.grid.data[zC].push(wC), CC
        }, yC.prototype.inNeighbourhood = function(CC) {
          var FC, zC, IC, wC, cC, yC, kC = this.dimension,
            GC = this.grid.stride,
            vC = this.distanceFunction(CC);
          for (FC = 0; FC < this.neighbourhood.length; FC++) {
            for (zC = 0, IC = 0; IC < kC; IC++) {
              if ((wC = (CC[IC] / this.cellSize | 0) + this.neighbourhood[FC][IC]) < 0 || wC >= this.gridShape[IC]) {
                zC = -1;
                break
              }
              zC += wC * GC[IC]
            }
            if (-1 !== zC && this.grid.data[zC].length > 0)
              for (var pC = 0; pC < this.grid.data[zC].length; pC++) {
                cC = this.samplePoints[this.grid.data[zC][pC]], yC = this.sampleDistance[this.grid.data[zC][pC]];
                var nC = Math.min(yC, vC),
                  MC = nC + (Math.max(yC, vC) - nC) * this.bias;
                if (gC(CC, cC) < this.minDistance + this.deltaDistance * MC) return !0
              }
          }
          return !1
        }, yC.prototype.next = function() {
          for (var CC, FC, zC, IC, cC, gC, yC, kC; this.processList.length > 0;) {
            if (null === this.currentPoint) {
              var GC = this.processList.shift();
              this.currentPoint = this.samplePoints[GC], this.currentDistance = this.sampleDistance[GC]
            }
            for (IC = this.currentPoint, cC = this.currentDistance, CC = 0; CC < this.maxTries; CC++) {
              for (yC = !0, zC = this.minDistancePlusEpsilon + this.deltaDistance * (cC + (1 - cC) * this.bias), 2 === this.dimension ? (FC = this.rng() * Math.PI * 2, gC = [Math.cos(FC), Math.sin(FC)]) : gC = wC(this.dimension, this.rng), kC = 0; yC && kC < this.dimension; kC++) gC[kC] = IC[kC] + gC[kC] * zC, yC = gC[kC] >= 0 && gC[kC] < this.shape[kC];
              if (yC && !this.inNeighbourhood(gC)) return this.directAddPoint(gC)
            }
            CC === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, yC.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, yC.prototype.getAllPoints = function() {
          return this.samplePoints
        }, yC.prototype.getAllPointsWithDistance = function() {
          var CC, FC = new Array(this.samplePoints.length),
            zC = 0,
            IC = 0;
          for (zC = 0; zC < this.samplePoints.length; zC++) {
            for (CC = new Array(this.dimension + 1), IC = 0; IC < this.dimension; IC++) CC[IC] = this.samplePoints[zC][IC];
            CC[this.dimension] = this.sampleDistance[zC], FC[zC] = CC
          }
          return FC
        }, yC.prototype.reset = function() {
          var CC = this.grid.data,
            FC = 0;
          for (FC = 0; FC < CC.length; FC++) CC[FC] = [];
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, CC.exports = yC
      },
      66794: (CC, FC, zC) => {
        var IC = zC(66802);

        function wC(CC) {
          var FC, zC = IC(2, CC),
            wC = [];
          for (zC = zC.filter((function(FC) {
              for (var zC = 0, IC = 0; IC < CC; IC++) zC += Math.pow(Math.max(0, Math.abs(FC[IC]) - 1), 2);
              return zC < CC
            })), FC = 0; FC < CC; FC++) wC.push(0);
          return zC.push(wC), zC.sort((function(FC, zC) {
            var IC, wC = 0,
              cC = 0;
            for (IC = 0; IC < CC; IC++) wC += Math.pow(FC[IC], 2), cC += Math.pow(zC[IC], 2);
            return wC < cC ? -1 : wC > cC ? 1 : 0
          })), zC
        }
        var cC = {};
        CC.exports = function(CC) {
          return cC[CC] || (cC[CC] = wC(CC)), cC[CC]
        }
      },
      66773: (CC, FC, zC) => {
        var IC = zC(66780),
          wC = zC(66809);

        function cC(CC, FC) {
          this.shape = CC.shape, "function" === typeof CC.distanceFunction ? this.implementation = new wC(CC, FC) : this.implementation = new IC(CC, FC)
        }
        cC.prototype.implementation = null, cC.prototype.addRandomPoint = function() {
          return this.implementation.addRandomPoint()
        }, cC.prototype.addPoint = function(CC) {
          return this.implementation.addPoint(CC)
        }, cC.prototype.next = function() {
          return this.implementation.next()
        }, cC.prototype.fill = function() {
          return this.implementation.fill()
        }, cC.prototype.getAllPoints = function() {
          return this.implementation.getAllPoints()
        }, cC.prototype.getAllPointsWithDistance = function() {
          return this.implementation.getAllPointsWithDistance()
        }, cC.prototype.reset = function() {
          this.implementation.reset()
        }, CC.exports = cC
      },
      66787: CC => {
        CC.exports = function(CC, FC) {
          var zC, IC, wC, cC, gC, yC = new Array(CC),
            kC = Math.floor(CC / 2) << 1,
            GC = 0;
          for (gC = 0; gC < kC; gC += 2) zC = -2 * Math.log(FC()), IC = Math.sqrt(zC), wC = 2 * Math.PI * FC(), GC += zC, yC[gC] = IC * Math.cos(wC), yC[gC + 1] = IC * Math.sin(wC);
          if (CC % 2) {
            var vC = Math.sqrt(-2 * Math.log(FC())) * Math.cos(2 * Math.PI * FC());
            yC[CC - 1] = vC, GC += Math.pow(vC, 2)
          }
          for (cC = 1 / Math.sqrt(GC), gC = 0; gC < CC; ++gC) yC[gC] *= cC;
          return yC
        }
      },
      66784: CC => {
        CC.exports = {
          integer: function(CC) {
            var FC, zC = CC.length,
              IC = 1,
              wC = new Array(zC);
            for (FC = zC; FC > 0; FC--) wC[FC - 1] = IC, IC *= CC[FC - 1];
            return {
              stride: wC,
              data: new Uint32Array(IC)
            }
          },
          array: function(CC) {
            var FC, zC, IC = CC.length,
              wC = 1,
              cC = new Array(IC),
              gC = [];
            for (FC = IC; FC > 0; FC--) cC[FC - 1] = wC, wC *= CC[FC - 1];
            for (zC = 0; zC < wC; zC++) gC.push([]);
            return {
              stride: cC,
              data: gC
            }
          }
        }
      },
      44036: (CC, FC, zC) => {
        var IC = zC(44041);

        function wC(CC) {
          for (var FC, zC, wC = 0, cC = CC.length, gC = 0; gC < CC.length;) {
            for (FC = CC[gC], zC = 0; gC < cC && CC[gC] === FC;) ++gC, ++zC;
            wC += IC.log2(zC) / 7 | 0, wC += IC.log2(FC >>> 0) / 7 | 0, wC += 2
          }
          return wC
        }
        FC.size = wC, FC.encode = function(CC, FC) {
          FC || (FC = new Uint8Array(wC(CC)));
          for (var zC, IC, cC = 0, gC = FC.length, yC = 0; yC < CC.length;) {
            for (zC = CC[yC], IC = 0; yC < CC.length && CC[yC] === zC;) ++yC, ++IC;
            for (; cC < gC && IC >= 128;) FC[cC++] = 128 + (127 & IC), IC >>>= 7;
            if (cC >= gC) throw new Error("RLE buffer overflow");
            for (FC[cC++] = IC, zC >>>= 0; cC < gC && zC >= 128;) FC[cC++] = 128 + (127 & zC), zC >>>= 7;
            if (cC >= gC) throw new Error("RLE buffer overflow");
            FC[cC++] = zC
          }
          return FC
        }, FC.decode = function(CC, FC) {
          for (var zC, IC, wC, cC, gC = FC.length, yC = CC.length, kC = 0, GC = 0; GC < yC;) {
            for (zC = 0, IC = 0; GC < yC && CC[GC] >= 128;) zC += (127 & CC[GC++]) << IC, IC += 7;
            if (zC += CC[GC++] << IC, GC >= yC) throw new Error("RLE buffer underrun");
            if (kC + zC > gC) throw new Error("Chunk buffer overflow");
            for (wC = 0, IC = 0; GC < yC && CC[GC] >= 128;) wC += (127 & CC[GC++]) << IC, IC += 7;
            if (GC >= yC) throw new Error("RLE buffer underrun");
            for (wC += CC[GC++] << IC, cC = 0; cC < zC; ++cC) FC[kC++] = wC
          }
          return FC
        }
      },
      44041: (CC, FC) => {
        function zC(CC) {
          var FC = 32;
          return (CC &= -CC) && FC--, 65535 & CC && (FC -= 16), 16711935 & CC && (FC -= 8), 252645135 & CC && (FC -= 4), 858993459 & CC && (FC -= 2), 1431655765 & CC && (FC -= 1), FC
        }
        FC.INT_BITS = 32, FC.INT_MAX = 2147483647, FC.INT_MIN = -1 << 31, FC.sign = function(CC) {
          return (CC > 0) - (CC < 0)
        }, FC.abs = function(CC) {
          var FC = CC >> 31;
          return (CC ^ FC) - FC
        }, FC.min = function(CC, FC) {
          return FC ^ (CC ^ FC) & -(CC < FC)
        }, FC.max = function(CC, FC) {
          return CC ^ (CC ^ FC) & -(CC < FC)
        }, FC.isPow2 = function(CC) {
          return !(CC & CC - 1) && !!CC
        }, FC.log2 = function(CC) {
          var FC, zC;
          return FC = (CC > 65535) << 4, FC |= zC = ((CC >>>= FC) > 255) << 3, FC |= zC = ((CC >>>= zC) > 15) << 2, (FC |= zC = ((CC >>>= zC) > 3) << 1) | (CC >>>= zC) >> 1
        }, FC.log10 = function(CC) {
          return CC >= 1e9 ? 9 : CC >= 1e8 ? 8 : CC >= 1e7 ? 7 : CC >= 1e6 ? 6 : CC >= 1e5 ? 5 : CC >= 1e4 ? 4 : CC >= 1e3 ? 3 : CC >= 100 ? 2 : CC >= 10 ? 1 : 0
        }, FC.popCount = function(CC) {
          return 16843009 * ((CC = (858993459 & (CC -= CC >>> 1 & 1431655765)) + (CC >>> 2 & 858993459)) + (CC >>> 4) & 252645135) >>> 24
        }, FC.countTrailingZeros = zC, FC.nextPow2 = function(CC) {
          return CC += 0 === CC, --CC, CC |= CC >>> 1, CC |= CC >>> 2, CC |= CC >>> 4, CC |= CC >>> 8, (CC |= CC >>> 16) + 1
        }, FC.prevPow2 = function(CC) {
          return CC |= CC >>> 1, CC |= CC >>> 2, CC |= CC >>> 4, CC |= CC >>> 8, (CC |= CC >>> 16) - (CC >>> 1)
        }, FC.parity = function(CC) {
          return CC ^= CC >>> 16, CC ^= CC >>> 8, CC ^= CC >>> 4, 27030 >>> (CC &= 15) & 1
        };
        var IC = new Array(256);
        ! function(CC) {
          for (var FC = 0; FC < 256; ++FC) {
            var zC = FC,
              IC = FC,
              wC = 7;
            for (zC >>>= 1; zC; zC >>>= 1) IC <<= 1, IC |= 1 & zC, --wC;
            CC[FC] = IC << wC & 255
          }
        }(IC), FC.reverse = function(CC) {
          return IC[255 & CC] << 24 | IC[CC >>> 8 & 255] << 16 | IC[CC >>> 16 & 255] << 8 | IC[CC >>> 24 & 255]
        }, FC.interleave2 = function(CC, FC) {
          return (CC = 1431655765 & ((CC = 858993459 & ((CC = 252645135 & ((CC = 16711935 & ((CC &= 65535) | CC << 8)) | CC << 4)) | CC << 2)) | CC << 1)) | (FC = 1431655765 & ((FC = 858993459 & ((FC = 252645135 & ((FC = 16711935 & ((FC &= 65535) | FC << 8)) | FC << 4)) | FC << 2)) | FC << 1)) << 1
        }, FC.deinterleave2 = function(CC, FC) {
          return (CC = 65535 & ((CC = 16711935 & ((CC = 252645135 & ((CC = 858993459 & ((CC = CC >>> FC & 1431655765) | CC >>> 1)) | CC >>> 2)) | CC >>> 4)) | CC >>> 16)) << 16 >> 16
        }, FC.interleave3 = function(CC, FC, zC) {
          return CC = 1227133513 & ((CC = 3272356035 & ((CC = 251719695 & ((CC = 4278190335 & ((CC &= 1023) | CC << 16)) | CC << 8)) | CC << 4)) | CC << 2), (CC |= (FC = 1227133513 & ((FC = 3272356035 & ((FC = 251719695 & ((FC = 4278190335 & ((FC &= 1023) | FC << 16)) | FC << 8)) | FC << 4)) | FC << 2)) << 1) | (zC = 1227133513 & ((zC = 3272356035 & ((zC = 251719695 & ((zC = 4278190335 & ((zC &= 1023) | zC << 16)) | zC << 8)) | zC << 4)) | zC << 2)) << 2
        }, FC.deinterleave3 = function(CC, FC) {
          return (CC = 1023 & ((CC = 4278190335 & ((CC = 251719695 & ((CC = 3272356035 & ((CC = CC >>> FC & 1227133513) | CC >>> 2)) | CC >>> 4)) | CC >>> 8)) | CC >>> 16)) << 22 >> 22
        }, FC.nextCombination = function(CC) {
          var FC = CC | CC - 1;
          return FC + 1 | (~FC & -~FC) - 1 >>> zC(CC) + 1
        }
      },
      66746: (CC, FC, zC) => {
        zC.d(FC, {
          d: () => iF
        });
        var IC = zC(66832),
          wC = zC(66768),
          cC = zC(66869);

        function gC(CC) {
          let FC = 2166136261;
          for (let zC = 0; zC < CC.length; zC++) FC = Math.imul(FC ^ CC.charCodeAt(zC), 16777619);
          return FC
        }

        function yC(CC) {
          return gC(`${CC}Wasteland`)
        }

        function kC(CC, FC, zC) {
          let IC = Math.imul(CC, 668265261) ^ Math.imul(FC, 374761393) ^ zC;
          return IC = Math.imul(IC ^ IC >>> 15, 2246822507), IC = Math.imul(IC ^ IC >>> 13, 3266489909), IC ^= IC >>> 16, (IC >>> 0) / 4294967296
        }

        function GC(CC, FC, zC, IC) {
          return kC(CC, zC, IC ^ Math.imul(FC, 1540483477))
        }
        const vC = {
          dustFlats: 30,
          scorchedMesa: 18,
          shatteredHighlands: 14,
          ruinFields: 12,
          saltFlats: 7,
          survivorGrove: 5
        };
        const pC = .3,
          nC = 528734635,
          MC = {
            dustFlats: .75,
            scorchedMesa: pC,
            shatteredHighlands: pC,
            ruinFields: pC,
            saltFlats: pC,
            survivorGrove: 0
          };

        function NC(CC, FC, zC) {
          return kC(CC, FC, zC ^ nC)
        }

        function iC(CC, FC, zC, IC) {
          return 36 * (1 === IC ? CC : FC) + 2 + Math.floor(32 * kC(CC, FC, zC ^ nC ^ IC))
        }

        function tC(CC, FC, zC, IC) {
          const wC = Math.floor(CC / 36),
            cC = Math.floor(FC / 36);
          return NC(wC, cC, zC) >= IC ? 1 / 0 : Math.abs(CC - iC(wC, cC, zC, 1)) + Math.abs(FC - iC(wC, cC, zC, 2))
        }

        function JC(CC, FC, zC, IC) {
          return GC(CC, FC, zC, IC ^ nC) < .85
        }

        function fC(CC, FC, zC, IC) {
          return 0 === IC || 1 === IC && kC(CC, FC, zC ^ nC ^ 3) < .5 ? 2 - IC : 0
        }

        function UC(CC, FC, zC, IC, wC) {
          const cC = 1013904242 ^ IC;
          if ((7 & FC) !== (7 & cC) || GC(CC >> 3, FC, zC >> 3, cC) >= .5) return !1;
          const gC = wC(CC, zC);
          return gC > .05 && gC < .95 && GC(CC, FC, zC, cC) < .75
        }

        function SC(CC, FC, zC, IC, wC, cC, gC) {
          const yC = 1541459225 ^ IC;
          return wC > .15 && FC >= gC - 16 && kC(cC, 1, yC) < .25 && GC(CC, FC, zC, yC) < .06
        }

        function PC(CC, FC, zC, IC) {
          if (FC <= 40 || FC % 3 !== 0) return null;
          const wC = 2600822924 ^ IC,
            cC = kC(FC, 0, wC),
            gC = cC < .4 ? "Coal Ore" : cC < .7 ? "Iron Ore" : null;
          return null === gC || GC(CC >> 2, FC, zC >> 2, wC) >= .25 ? null : GC(CC, FC, zC, wC) < .65 ? gC : null
        }
        var WC = zC(66753);
        const VC = 160,
          aC = 10,
          HC = 3 * (Math.ceil(50 / 6) + 1) + 2 + aC,
          RC = .9238795325112867,
          OC = .7071067811865476,
          bC = .3826834323650898,
          xC = [
            [1, 0],
            [RC, bC],
            [OC, OC],
            [bC, RC]
          ].flatMap((CC => {
            let [FC, zC] = CC;
            return [
              [FC, zC],
              [-zC, FC],
              [-FC, -zC],
              [zC, -FC]
            ]
          }));

        function ZC(CC, FC, zC) {
          let {
            salt: IC,
            globalHeight: wC
          } = CC;
          const cC = 625341585 ^ IC,
            gC = VC - 2 * HC,
            yC = FC * VC + HC + Math.floor(kC(FC, zC, 1 ^ cC) * gC),
            GC = zC * VC + HC + Math.floor(kC(FC, zC, 2 ^ cC) * gC),
            vC = Math.round(-8 + wC.getOctaves(yC, GC)),
            pC = -46 + Math.floor(7 * kC(FC, zC, 3 ^ cC)),
            nC = vC - pC;
          if (nC < 20 || nC > 50) return null;
          const MC = Math.ceil(nC / 6);
          return {
            x: yC,
            z: GC,
            topY: vC,
            floorY: pC,
            turns: MC,
            pitch: nC / MC,
            radius: 3 * (MC + 1) + 2
          }
        }

        function EC(CC, FC, zC, IC) {
          const wC = ZC(CC, FC, zC);
          if (!wC || "saltFlats" !== IC(wC.x, wC.z)) return null;
          const cC = wC.radius + aC + 2;
          for (const [gC, yC] of xC)
            for (const CC of [cC, cC / 2])
              if ("saltFlats" !== IC(Math.round(wC.x + gC * CC), Math.round(wC.z + yC * CC))) return null;
          return wC
        }

        function QC(CC, FC) {
          const zC = Math.abs(CC),
            IC = Math.abs(FC);
          if (0 === zC && 0 === IC) return 0;
          const wC = Math.min(zC, IC) / Math.max(zC, IC);
          let cC = wC * (Math.PI / 4 + .273 * (1 - wC)) / (2 * Math.PI);
          return IC > zC && (cC = .25 - cC), CC < 0 && (cC = .5 - cC), FC < 0 ? 1 - cC : cC
        }

        function DC(CC, FC, zC, IC) {
          const wC = FC - CC.x,
            cC = zC - CC.z,
            gC = Math.sqrt(wC * wC + cC * cC);
          if (gC >= CC.radius + aC) return null;
          if (gC >= CC.radius) {
            const FC = gC - CC.radius,
              zC = Math.floor(FC),
              wC = Math.min(Math.max(IC, CC.topY - zC), CC.topY + zC);
            return wC + Math.round((IC - wC) * FC / aC)
          }
          const yC = QC(wC, cC),
            kC = (CC.radius - gC) / 3 - yC,
            GC = Math.floor(kC);
          if (GC < 0) return CC.topY;
          if (GC >= CC.turns) return CC.floorY;
          const vC = 3 * (kC - GC) >= 2 ? 1 : 0;
          return Math.round(CC.topY - CC.pitch * (GC + yC)) + vC
        }

        function uC(CC, FC, zC) {
          const IC = CC.radius + aC,
            wC = FC - CC.x,
            cC = zC - CC.z;
          return wC * wC + cC * cC < IC * IC
        }
        const qC = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
          dC = ["Chalk", "Sand", "Clay"],
          hC = -40,
          TC = -20,
          BC = .05;
        class XC {
          constructor(CC, FC, zC, IC) {
            this.source = CC, this.fine = zC, this.lookAt = IC, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0;
            const wC = CC => FC[CC].id;
            this.upperBandIds = dC.map(wC), this.bandIds = qC.map(wC), this.copperId = wC("Copper Ore"), this.clayId = wC("Clay"), this.gravelId = wC("Gravel")
          }
          carveGround(CC, FC, zC) {
            const IC = this.cellHole(CC, FC);
            return IC ? DC(IC, CC, FC, zC) : null
          }
          taking(CC, FC) {
            const zC = this.cellHole(CC, FC);
            return zC && uC(zC, CC, FC) ? zC : null
          }
          clearsPrefab(CC, FC, zC, IC, wC) {
            const cC = zC + HC;
            for (let gC = Math.floor((CC - cC) / VC); gC <= Math.floor((CC + cC) / VC); gC++)
              for (let yC = Math.floor((FC - cC) / VC); yC <= Math.floor((FC + cC) / VC); yC++) {
                const cC = this.holeIn(gC, yC);
                if (cC && wC >= cC.floorY - WC.c && IC <= cC.topY + aC) {
                  const IC = cC.radius + aC + zC;
                  if ((cC.x - CC) ** 2 + (cC.z - FC) ** 2 < IC * IC) return !1
                }
              }
            return !0
          }
          wallBlock(CC, FC, zC, IC) {
            const wC = this.taking(CC, zC);
            if (!wC || IC >= wC.topY) return 0;
            if (FC === IC && FC <= wC.floorY) return this.fine(CC, zC) > .2 ? this.clayId : this.gravelId;
            if (FC >= hC && FC <= TC && GC(CC, FC, zC, 1779033703 ^ this.source.salt) < BC) return this.copperId;
            const cC = Math.floor((-10 - FC - Math.round(this.fine(CC, zC))) / 3);
            return cC < 0 ? this.upperBandIds[-cC % this.upperBandIds.length] : this.bandIds[Math.min(cC, this.bandIds.length - 1)]
          }
          cellHole(CC, FC) {
            return this.holeIn(Math.floor(CC / VC), Math.floor(FC / VC))
          }
          holeIn(CC, FC) {
            if (CC === this.lastCellX && FC === this.lastCellZ) return this.lastHole;
            const zC = 65536 * CC + FC;
            let IC = this.cells.get(zC);
            return void 0 === IC && (this.cells.size >= 4096 && this.cells.clear(), IC = EC(this.source, CC, FC, this.lookAt), this.cells.set(zC, IC)), this.lastCellX = CC, this.lastCellZ = FC, this.lastHole = IC, IC
          }
        }
        var mC = zC(66822),
          LC = zC(66755);
        const lC = new Set(["rock", "rubble", "dryCactus", "bone"]);
        class eC {
          constructor(CC, FC, zC, IC, wC, cC) {
            this.yn = FC, this.chances = wC, this.mound = cC, this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = zC.salt ^ gC(IC), this.sinkholes = zC.sinkholes;
            const yC = FC => CC[FC].id;
            this.ids = {
              deadBush: yC("Dead Bush"),
              rock1: yC("Andesite"),
              rock2: yC("Stone"),
              rock3: yC("Messy Stone"),
              rubble1: yC("Mossy Messy Stone"),
              rubble2: yC("Cracked Stone Bricks"),
              rubble3: yC("Messy Stone"),
              dryCactus: yC("Dry Fat Cactus"),
              bone: yC("Bone Block"),
              grass: yC("Grass"),
              tallGrass: yC("Tall Grass"),
              tallGrassTop: yC("Tall Grass|Top")
            }
          }
          addBiomeFloraToColumn(CC, FC, zC, IC, wC, cC, gC) {
            const yC = this.mound(IC, cC);
            if (yC) {
              const kC = gC + 1 - wC;
              for (let wC = 0; wC < yC.height && kC + wC < this.yn; wC++) kC + wC >= 0 && CC.set(IC - FC, kC + wC, cC - zC, yC.block);
              return
            }
            const GC = kC(IC, cC, this.salt);
            let vC = 0;
            for (const nC of LC.c) {
              var pC;
              if (vC += null !== (pC = this.chances[nC]) && void 0 !== pC ? pC : 0, GC < vC) return void(lC.has(nC) && this.sinkholes.taking(IC, cC) || this.place(CC, IC - FC, gC + 1 - wC, cC - zC, nC, kC(IC, cC, 1540483477 ^ this.salt)))
            }
          }
          place(CC, FC, zC, IC, wC, cC) {
            const gC = (wC, cC) => {
                zC + wC >= 0 && zC + wC < this.yn && CC.set(FC, zC + wC, IC, cC)
              },
              yC = this.ids;
            if ("rock" === wC) {
              const CC = cC < .5 ? yC.rock1 : cC < .8 ? yC.rock2 : yC.rock3;
              gC(0, CC), cC < .3 && gC(1, CC)
            } else "rubble" === wC ? gC(0, cC < .55 ? yC.rubble1 : cC < .75 ? yC.rubble2 : yC.rubble3) : "dryCactus" === wC ? (gC(0, yC.dryCactus), cC < .5 && gC(1, yC.dryCactus)) : "tallGrass" === wC ? (gC(0, yC.tallGrass), gC(1, yC.tallGrassTop)) : gC(0, yC[wC])
          }
        }
        class sC extends mC.h {
          constructor(CC, FC, zC, IC, wC, cC) {
            super(CC, FC, zC, IC, wC, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = cC, this.key = void 0, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = null, this.maxFloraHeight = 3, this.waterKept = .25, this.maxSurfacePrefabRelief = 6, this.floraChances = void 0, this.canyonStrength = 1, this.canyonDepth = 26, this.outcropChance = void 0, this.ids = void 0, this.floraSalt = 0;
            const gC = {};
            for (const yC of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore"]) gC[yC] = FC[yC].id;
            this.ids = gC, this.lowsoilBlockType = gC.Dirt
          }
          init() {
            super.init();
            const CC = new eC(this.blockMetadata, this.yn, this.noise, this.seed, this.floraChances, ((CC, FC) => this.mound(CC, FC)));
            this.floraGenerator = CC, this.floraSalt = CC.salt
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
          getHeightmapVal(CC, FC) {
            const zC = this.getGroundHeight(CC, FC);
            return this.canyonStrength > 0 ? zC - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(CC, FC) : zC
          }
          carveGround(CC, FC, zC) {
            return this.noise.sinkholes.carveGround(CC, FC, zC)
          }
          allowsPrefab(CC, FC, zC, IC, wC) {
            return this.noise.sinkholes.clearsPrefab(CC, FC, zC, IC, wC)
          }
          getTopsoilBlock(CC, FC, zC) {
            const IC = this.noise.sinkholes.wallBlock(CC, FC, zC, FC);
            return IC || (this.outcropDistance(CC, zC) <= 2 ? JC(CC, FC, zC, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(CC, FC, zC))
          }
          soilTop(CC, FC, zC) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(CC, FC, zC, IC) {
            const wC = this.noise.sinkholes.wallBlock(CC, FC, zC, IC);
            return wC || (FC >= IC - 2 && this.outcropDistance(CC, zC) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(CC, FC, zC, IC))
          }
          soilBelow(CC, FC, zC, IC) {
            return this.copperSeam(CC, FC, zC) || this.lowsoilBlockType
          }
          outcropDistance(CC, FC) {
            const zC = tC(CC, FC, this.noise.salt, this.outcropChance);
            return zC <= 2 && this.noise.sinkholes.taking(CC, FC) ? 1 / 0 : zC
          }
          mound(CC, FC) {
            const zC = fC(CC, FC, this.noise.salt, this.outcropDistance(CC, FC));
            return zC > 0 ? {
              block: this.ids["Copper Ore"],
              height: zC
            } : null
          }
          copperSeam(CC, FC, zC) {
            return UC(CC, FC, zC, this.noise.salt, ((CC, FC) => this.noise.canyonDepth(CC, FC))) ? this.ids["Copper Ore"] : 0
          }
          getDryBedBlock(CC, FC, zC) {
            const IC = this.noise.patch(CC + 900, zC);
            return IC > .45 ? this.ids.Sand : IC < -.6 ? this.ids.Clay : this.ids.Gravel
          }
        }
        var jC = zC(66852);

        function KC(CC) {
          return CC < 0 ? 0 : CC > 1 ? 1 : CC
        }
        class YC {
          constructor(CC, FC, zC) {
            this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.shared = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = yC(CC);
            const IC = (0, jC.f)(CC);
            this.sinkholes = new XC({
              salt: this.salt,
              globalHeight: IC
            }, FC, ((CC, FC) => this.fine(CC, FC)), ((CC, FC) => {
              return IC = zC(CC, FC), Object.hasOwn(vC, IC.key) ? IC.key : null;
              var IC
            })), this.canyon = new wC.e([{
              amplitude: 1,
              frequency: 1 / 260
            }], `${CC}WastelandCanyon`), this.canyonWarp = new wC.e([{
              amplitude: 28,
              frequency: 1 / 90
            }], `${CC}WastelandCanyonWarp`), this.canyonMask = new wC.e([{
              amplitude: 1,
              frequency: 1 / 650
            }], `${CC}WastelandCanyonMask`), this.patchNoise = new wC.e([{
              amplitude: 1,
              frequency: 1 / 48
            }, {
              amplitude: .4,
              frequency: 1 / 14
            }], `${CC}WastelandPatch`), this.fineNoise = new wC.e([{
              amplitude: .75,
              frequency: 1 / 16
            }, {
              amplitude: .25,
              frequency: .2
            }], `${CC}WastelandFine`), this.shared = {
              salt: this.salt,
              globalHeight: IC,
              canyon: this.canyon,
              canyonWarp: this.canyonWarp,
              canyonMask: this.canyonMask,
              patch: this.patchNoise,
              fine: this.fineNoise
            }
          }
          canyonDepth(CC, FC) {
            if (CC === this.canyonAtX && FC === this.canyonAtZ) return this.canyonAt;
            let zC = 0;
            const IC = KC(2.5 * (this.canyonMask.getOctaves(CC, FC) + .15));
            if (IC > 0) {
              const wC = Math.abs(this.canyon.getOctaves(CC + this.canyonWarp.getOctaves(CC, FC), FC + this.canyonWarp.getOctaves(CC + 311, FC - 173))),
                cC = .09 * IC;
              if (wC < cC) {
                const CC = KC((cC - wC) / (.45 * cC));
                zC = CC * CC * (3 - 2 * CC)
              }
            }
            return this.canyonAtX = CC, this.canyonAtZ = FC, this.canyonAt = zC, zC
          }
          patch(CC, FC) {
            return this.patchNoise.getOctaves(CC, FC)
          }
          fine(CC, FC) {
            return this.fineNoise.getOctaves(CC, FC)
          }
        }
        var rC = zC(4837),
          AC = zC(467),
          oC = zC(66843),
          CF = zC(66839);
        const FF = "oldWorks";

        function zF(CC) {
          return Uint8Array.from(atob(CC), (CC => CC.charCodeAt(0)))
        }

        function IF() {
          const CC = new oC.e;
          return CC.set(0, 0, 0, zF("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")), CC.set(0, 1, 0, zF("isgBAAOAAR0AA4ABHQADgAEdAAOAAR0AAYABAlYdAAJWAYABHQADVh4AAYABngYAAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AVYdAAFWAX8BgAEdAAFWAX8eAAFWAX8BVp0GAAOAAR0AA4ABHQADgAEdAAOAAR0AA1YdAAGAAQJWHQADgAEeAAFWlCYA")), new CF.c(FF, {
            x: 0,
            y: 0,
            z: 0
          }, {
            x: 29,
            y: 40,
            z: 29
          }, CC)
        }
        let wF = null;
        const cF = 3,
          gF = 6,
          yF = {
            name: FF,
            get schematic() {
              return wF ??= IF(), wF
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
              qualityDistribution: new rC.f([{
                value: AC.g.UNCOMMON,
                weight: 1
              }, {
                value: AC.g.RARE,
                weight: 2
              }, {
                value: AC.g.EPIC,
                weight: 1
              }])
            }],
            spawnerBlockLocations: [{
              localX: 10,
              localY: 2,
              localZ: 16,
              mobTypeDistribution: new rC.f([{
                value: "Draugr Zombie",
                weight: 1
              }])
            }]
          };

        function kF(CC, FC, zC) {
          return (0, mC.fb)(CC, [{
            prefab: yF,
            frequency: zC
          }, ...mC.g.map((CC => ({
            prefab: CC,
            frequency: FC
          })))])
        }
        class GF extends sC {
          constructor(CC, FC, zC, cC, gC, yC) {
            super(CC, FC, zC, `${cC}DustFlats`, gC, yC, kF(IC.i.MEDIUM, 1.25, cF)), this.key = "dustFlats", this.floraChances = {
              deadBush: .012,
              rock: .0015,
              bone: 2e-4
            }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = MC.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new wC.e([{
              amplitude: 5,
              frequency: 1 / 90
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${cC}DustFlatsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(CC, FC) {
            return -2 + this.height.getOctaves(CC, FC)
          }
          soilTop(CC, FC, zC) {
            const IC = this.noise.patch(CC, zC);
            if (IC > .45) return this.ids.Gravel;
            if (IC < -.55) return this.ids.Sand;
            const wC = this.noise.fine(CC, zC);
            return wC > .3 ? this.ids["Messy Dirt"] : wC < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
        }
        class vF extends sC {
          constructor(CC, FC, zC, IC, cC, gC) {
            super(CC, FC, zC, `${IC}ScorchedMesa`, cC, gC), this.key = "scorchedMesa", this.floraChances = {
              deadBush: .015,
              dryCactus: .0012,
              rock: 8e-4
            }, this.outcropChance = MC.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids["Orange Baked Clay"], this.height = new wC.e([{
              amplitude: 40,
              frequency: 1 / 300
            }, {
              amplitude: 12,
              frequency: 1 / 80
            }], `${IC}ScorchedMesaHeight`);
            const yC = this.ids;
            this.bandPalette = [yC["Orange Baked Clay"], yC["Baked Clay"], yC["Orange Baked Clay"], yC["Brown Baked Clay"], yC["Red Baked Clay"], yC["Orange Baked Clay"], yC["Yellow Baked Clay"], yC["Baked Clay"], yC["Light Gray Baked Clay"], yC["Red Baked Clay"], yC["White Baked Clay"], yC["Brown Baked Clay"]]
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(CC, FC) {
            const zC = this.height.getOctaves(CC, FC) + 8;
            if (zC <= 6) return .6 * zC;
            const IC = (zC - 6) / 9,
              wC = Math.floor(IC);
            return 3.6 + 9 * (wC + KC((IC - wC - .7) / .3)) * 1.5
          }
          soilTop(CC, FC, zC) {
            return FC >= 12 ? this.ids["Red Sand"] : this.noise.fine(CC, zC) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
          }
          soilBelow(CC, FC, zC, IC) {
            return FC >= IC - 1 ? this.ids["Red Sand"] : this.getStrataBlock(CC, FC, zC, IC) || this.lowsoilBlockType
          }
          getStrataBlock(CC, FC, zC, IC) {
            if (FC < -8) return 0;
            const wC = this.noise.patch(.25 * CC, .25 * zC),
              cC = Math.floor((FC + 4 * wC) / 3);
            return SC(CC, FC, zC, this.noise.salt, wC, cC, IC) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(kC(cC, 0, this.noise.salt) * this.bandPalette.length)]
          }
          getDryBedBlock(CC, FC, zC) {
            return this.ids["Red Sand"]
          }
        }
        class pF extends sC {
          constructor(CC, FC, zC, IC, cC, gC) {
            super(CC, FC, zC, `${IC}ShatteredHighlands`, cC, gC), this.key = "shatteredHighlands", this.floraChances = {
              deadBush: .006,
              rock: .004
            }, this.outcropChance = MC.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids["Rocky Dirt"], this.ridge1 = new wC.e([{
              amplitude: 60,
              frequency: 1 / 240
            }], `${IC}HighlandsRidge1`), this.ridge2 = new wC.e([{
              amplitude: 25,
              frequency: 1 / 110
            }], `${IC}HighlandsRidge2`), this.bumps = new wC.e([{
              amplitude: 6,
              frequency: .02
            }], `${IC}HighlandsBumps`)
          }
          heightNoises() {
            return [this.ridge1, this.ridge2, this.bumps]
          }
          getGroundHeight(CC, FC) {
            return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(CC, FC)) - Math.abs(this.ridge2.getOctaves(CC, FC))) - 25 + this.bumps.getOctaves(CC, FC)
          }
          soilTop(CC, FC, zC) {
            const IC = this.noise.fine(CC, zC);
            return FC > 58 ? IC > .35 ? this.ids.Gravel : IC < -.4 ? this.ids.Andesite : this.ids.Stone : FC > 36 ? IC > .25 ? this.ids.Gravel : IC < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : IC > .3 ? this.ids["Messy Dirt"] : IC < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
          soilBelow(CC, FC, zC, IC) {
            const wC = this.peakSeam(CC, FC, zC);
            return 0 !== wC ? wC : FC > 50 ? this.ids.Stone : FC > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
          }
          getStrataBlock(CC, FC, zC, IC) {
            return this.peakSeam(CC, FC, zC)
          }
          peakSeam(CC, FC, zC) {
            const IC = PC(CC, FC, zC, this.noise.salt);
            return IC ? this.ids[IC] : 0
          }
        }
        class nF extends sC {
          constructor(CC, FC, zC, cC, gC, yC) {
            super(CC, FC, zC, `${cC}RuinFields`, gC, yC, kF(IC.i.HIGH, 2.25, gF)), this.key = "ruinFields", this.floraChances = {
              deadBush: .02,
              rubble: .008,
              rock: .001,
              bone: 3e-4
            }, this.outcropChance = MC.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new wC.e([{
              amplitude: 3,
              frequency: 1 / 80
            }, {
              amplitude: 1.5,
              frequency: .04
            }], `${cC}RuinFieldsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(CC, FC) {
            return -3 + this.height.getOctaves(CC, FC)
          }
          soilTop(CC, FC, zC) {
            const IC = kC(CC, zC, 461845907 ^ this.noise.salt);
            return IC < .05 ? this.ids["Mossy Messy Stone"] : IC < .08 ? this.ids["Messy Stone"] : IC < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(CC, zC) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
          }
        }
        class MF extends sC {
          constructor(CC, FC, zC, IC, cC, gC) {
            super(CC, FC, zC, `${IC}SaltFlats`, cC, gC), this.key = "saltFlats", this.floraChances = {
              deadBush: .002,
              bone: 6e-4
            }, this.outcropChance = MC.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new wC.e([{
              amplitude: 1.5,
              frequency: 1 / 120
            }, {
              amplitude: .6,
              frequency: .05
            }], `${IC}SaltFlatsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(CC, FC) {
            return -8 + this.height.getOctaves(CC, FC)
          }
          soilTop(CC, FC, zC) {
            const IC = this.noise.patch(CC, zC);
            return IC > .5 ? this.ids.Sand : IC < -.55 ? this.ids.Clay : this.ids.Chalk
          }
          soilBelow(CC, FC, zC, IC) {
            return FC >= IC - 2 ? this.ids.Sand : this.ids.Clay
          }
          getStrataBlock(CC, FC, zC, IC) {
            return this.noise.sinkholes.wallBlock(CC, FC, zC, IC)
          }
        }
        class NF extends sC {
          constructor(CC, FC, zC, IC, cC, gC) {
            super(CC, FC, zC, `${IC}SurvivorGrove`, cC, gC), this.key = "survivorGrove", this.floraChances = {
              grass: .12,
              tallGrass: .015,
              deadBush: .004
            }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = MC.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new wC.e([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${IC}SurvivorGroveHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(CC, FC) {
            return -3 + this.height.getOctaves(CC, FC)
          }
          soilTop(CC, FC, zC) {
            return this.noise.fine(CC, zC) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
          }
          getDryBedBlock(CC, FC, zC) {
            return this.ids.Dirt
          }
        }
        const iF = {
          buildBiomes: function(CC) {
            let {
              yn: FC,
              blockMetadata: zC,
              worldGenerator: IC,
              seed: wC,
              biomeOpts: gC,
              biomeAt: yC
            } = CC;
            const kC = [FC, zC, IC, wC, gC, new YC(wC, zC, yC)],
              GC = {
                dustFlats: new GF(...kC),
                scorchedMesa: new vF(...kC),
                shatteredHighlands: new pF(...kC),
                ruinFields: new nF(...kC),
                saltFlats: new MF(...kC),
                survivorGrove: new NF(...kC)
              },
              pC = (0, cC.l)(zC);
            return Object.keys(vC).map((CC => ({
              biome: GC[CC],
              frequency: vC[CC],
              altBiome: null,
              ...pC
            })))
          }
        }
      },
      442: (CC, FC, zC) => {
        zC.d(FC, {
          d: () => IC
        });
        class IC {
          constructor(CC, FC) {
            this.keyToValueTable = CC, this.valueToKeyTable = void 0;
            const zC = {};
            for (const IC in this.keyToValueTable) {
              const CC = this.keyToValueTable[IC];
              if (void 0 !== zC[CC]) throw new Error(`Duplicate value found in bi-directional table: ${String(CC)}`);
              zC[CC] = "string" === FC ? IC : Number(IC)
            }
            this.valueToKeyTable = zC
          }
          get(CC) {
            return this.keyToValueTable[CC]
          }
          entries() {
            return Object.keys(this.keyToValueTable).map((CC => {
              const FC = this.keyToValueTable[CC];
              return [this.valueToKeyTable[FC], FC]
            }))
          }
          reverseGet(CC) {
            return this.valueToKeyTable[CC]
          }
        }
      },
      66839: (CC, FC, zC) => {
        zC.d(FC, {
          c: () => wC
        });
        var IC = zC(66843);
        class wC {
          constructor(CC, FC, zC, wC) {
            let cC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new IC.e,
              gC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
                x: 0,
                y: 0,
                z: 0
              },
              yC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              kC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
            this.name = CC, this.startOffset = FC, this.dimensions = zC, this.rleChunkStorage = wC, this.blockData = cC, this.pasteOffset = gC, this.lobbyCode = yC, this.disjoint = kC
          }
          getRLEChunk(CC, FC, zC) {
            return this.rleChunkStorage.get(CC, FC, zC)
          }
          getNumRLEChunks() {
            return this.rleChunkStorage.getNumItems()
          }* getRLECoords() {
            const CC = [0, 0, 0];
            for (const {
                x: FC,
                y: zC,
                z: IC
              }
              of this.rleChunkStorage) CC[0] = FC, CC[1] = zC, CC[2] = IC, yield CC
          }
        }
      },
      66843: (CC, FC, zC) => {
        zC.d(FC, {
          e: () => IC
        });
        class IC {
          constructor() {
            this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
          }
          set(CC, FC, zC, IC) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const wC = 1023 & CC | (1023 & FC) << 10 | (1023 & zC) << 20;
            let cC = IC;
            if (kC(CC) && kC(FC) && kC(zC) || (cC = new GC(CC, FC, zC, IC), this.hasBoxes = !0), Math.abs(CC) < 512 && Math.abs(FC) < 512 && Math.abs(zC) < 512) {
              const CC = this.unbox(this.zeroStorage.get(wC));
              return this.zeroStorage.has(wC) || this.itemCount++, this.zeroStorage.set(wC, cC), CC
            }
            const gC = CC >> 10 & 1023 | (FC >> 10 & 1023) << 10 | (zC >> 10 & 1023) << 20;
            let yC = this.storage.get(gC);
            yC || (yC = new Map, this.storage.set(gC, yC));
            const vC = this.unbox(yC.get(wC));
            return yC.has(wC) || this.itemCount++, yC.set(wC, cC), vC
          }
          get(CC, FC, zC) {
            var IC;
            const wC = 1023 & CC | (1023 & FC) << 10 | (1023 & zC) << 20;
            if (Math.abs(CC) < 512 && Math.abs(FC) < 512 && Math.abs(zC) < 512) return this.unbox(this.zeroStorage.get(wC));
            const cC = CC >> 10 & 1023 | (FC >> 10 & 1023) << 10 | (zC >> 10 & 1023) << 20;
            return this.unbox(null === (IC = this.storage.get(cC)) || void 0 === IC ? void 0 : IC.get(wC))
          }
          remove(CC, FC, zC) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const IC = 1023 & CC | (1023 & FC) << 10 | (1023 & zC) << 20;
            if (Math.abs(CC) < 512 && Math.abs(FC) < 512 && Math.abs(zC) < 512) return void(this.zeroStorage.delete(IC) && this.itemCount--);
            const wC = CC >> 10 & 1023 | (FC >> 10 & 1023) << 10 | (zC >> 10 & 1023) << 20,
              cC = this.storage.get(wC);
            cC && cC.delete(IC) && this.itemCount--
          }
          removeBy(CC) {
            for (const {
                x: FC,
                y: zC,
                z: IC,
                val: wC
              }
              of this.iterate(!0)) {
              CC(FC, zC, IC, wC) && this.remove(FC, zC, IC)
            }
          }
          unbox(CC) {
            return this.hasBoxes && pC(CC) ? CC.val : CC
          }* iterate(CC) {
            let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MC;
            const zC = this.mutationCount;
            for (const IC of FC(this.zeroStorage)) {
              if (!this.zeroStorage.has(IC)) continue;
              const FC = this.zeroStorage.get(IC);
              if (this.hasBoxes && pC(FC) ? yield {
                  x: FC.x,
                  y: FC.y,
                  z: FC.z,
                  val: FC.val
                } : yield {
                  x: wC(IC),
                  y: cC(IC),
                  z: gC(IC),
                  val: FC
                }, !CC && zC !== this.mutationCount) throw new NC
            }
            for (const IC of FC(this.storage)) {
              const wC = this.storage.get(IC);
              if (wC)
                for (const cC of FC(wC)) {
                  if (!wC.has(cC)) continue;
                  const FC = wC.get(cC);
                  if (this.hasBoxes && pC(FC) ? yield {
                      x: FC.x,
                      y: FC.y,
                      z: FC.z,
                      val: FC.val
                    } : yield {
                      x: yC(IC, cC, 0),
                      y: yC(IC, cC, 10),
                      z: yC(IC, cC, 20),
                      val: FC
                    }, !CC && zC !== this.mutationCount) throw new NC
                }
            }
          }
          entries() {
            return Array.from(this.iterate(!0))
          }
          iterateUnorderedAllowingMutation() {
            return this.iterate(!0, nC)
          }
          forEachUnordered(CC) {
            this.zeroStorage.forEach(((FC, zC) => {
              this.hasBoxes && pC(FC) ? CC(FC.x, FC.y, FC.z, FC.val) : CC(wC(zC), cC(zC), gC(zC), FC)
            })), this.storage.forEach(((FC, zC) => {
              FC.forEach(((FC, IC) => {
                this.hasBoxes && pC(FC) ? CC(FC.x, FC.y, FC.z, FC.val) : CC(yC(zC, IC, 0), yC(zC, IC, 10), yC(zC, IC, 20), FC)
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
            let CC = 0;
            for (const FC of this.storage.values()) CC += FC.size;
            return CC += this.zeroStorage.size, CC
          }
        }

        function wC(CC) {
          return CC << 22 >> 22
        }

        function cC(CC) {
          return CC << 12 >> 22
        }

        function gC(CC) {
          return CC << 2 >> 22
        }

        function yC(CC, FC, zC) {
          return ((CC >> zC & 1023) << 10 | FC >> zC & 1023) << 12 >> 12
        }

        function kC(CC) {
          return CC << 12 >> 12 === CC && (0 !== CC || 1 / CC > 0)
        }
        class GC {
          constructor(CC, FC, zC, IC) {
            this.x = CC, this.y = FC, this.z = zC, this.val = IC, vC.add(this)
          }
        }
        const vC = new WeakSet;

        function pC(CC) {
          return "object" === typeof CC && null !== CC && vC.has(CC)
        }

        function nC(CC) {
          return CC.keys()
        }

        function MC(CC) {
          return Array.from(CC.keys()).sort(((CC, FC) => CC - FC))
        }
        class NC extends Error {
          constructor() {
            super(`${IC.name} has been mutated during iteration`)
          }
        }
      },
      66813: (CC, FC, zC) => {
        zC.d(FC, {
          c: () => IC,
          d: () => gC
        });
        class IC {
          constructor(CC, FC, zC) {
            var IC;
            this.name = CC, this.max = FC, this.mD = zC, this.head = new yC(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
            const wC = setInterval((() => {
              this.dropIdleEntriesIfDue(Date.now())
            }), zC);
            null === (IC = wC.unref) || void 0 === IC || IC.call(wC)
          }
          setMax(CC) {
            for (this.max = CC; this.size > CC;) this.drop(this.head.prev)
          }
          partition() {
            return new wC(this)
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
          recordLookup(CC) {
            if (void 0 !== CC) return this.hits++, CC.epoch = this.epoch, this.head.next !== CC && (kC(CC), this.linkFirst(CC)), CC.value;
            this.misses++
          }
          add(CC) {
            this.dropIdleEntriesIfDue(Date.now()), CC.epoch = this.epoch, this.linkFirst(CC), this.size++, this.size > this.max && this.drop(this.head.prev)
          }
          replace(CC, FC) {
            kC(CC), this.size--, this.add(FC)
          }
          dropIdleEntriesIfDue(CC) {
            CC - this.epochStartMs >= this.mD && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = CC)
          }
          dropEntriesIdleSince(CC) {
            for (; this.size > 0 && this.head.prev.epoch < CC;) this.drop(this.head.prev)
          }
          drop(CC) {
            kC(CC), CC.entries.delete(CC.key), this.size--
          }
          linkFirst(CC) {
            const FC = this.head.next;
            CC.prev = this.head, CC.next = FC, FC.prev = CC, this.head.next = CC
          }
        }
        class wC {
          constructor(CC) {
            this.partitioner = CC, this.entries = new Map
          }
          get(CC, FC) {
            return this.partitioner.recordLookup(this.entries.get(gC(CC, FC)))
          }
          set(CC, FC, zC) {
            const IC = gC(CC, FC),
              wC = new yC(IC, zC, this.entries),
              cC = this.entries.get(IC);
            this.entries.set(IC, wC), void 0 === cC ? this.partitioner.add(wC) : this.partitioner.replace(cC, wC)
          }
        }
        const cC = 2 ** 25;

        function gC(CC, FC) {
          return CC > -cC && CC < cC && FC > -cC && FC < cC ? CC * (2 * cC) + FC : `${CC}|${FC}`
        }
        class yC {
          constructor(CC, FC, zC) {
            this.key = CC, this.value = FC, this.entries = zC, this.prev = this, this.next = this, this.epoch = 0
          }
        }

        function kC(CC) {
          CC.prev.next = CC.next, CC.next.prev = CC.prev
        }
      },
      66849: (CC, FC, zC) => {
        function IC(CC) {
          const FC = atob(CC),
            zC = new Uint8Array(FC.length);
          for (let IC = 0; IC < FC.length; IC++) zC[IC] = FC.charCodeAt(IC);
          return zC
        }
        zC.d(FC, {
          c: () => IC
        })
      },
      66822: (CC, FC, zC) => {
        zC.d(FC, {
          d: () => XC,
          g: () => HC,
          h: () => bC,
          l: () => eC,
          n: () => sC,
          o: () => AC,
          p: () => xC,
          r: () => hC,
          s: () => rC,
          w: () => YC,
          x: () => mC,
          z: () => ZC,
          C: () => qC,
          G: () => EC,
          H: () => BC,
          L: () => LC,
          P: () => DC,
          S: () => TC,
          U: () => QC,
          X: () => jC,
          Y: () => KC,
          ab: () => lC,
          bb: () => dC,
          eb: () => uC,
          fb: () => OC
        });
        var IC = zC(66768),
          wC = zC(467),
          cC = zC(66828),
          gC = zC(66832),
          yC = zC(66839),
          kC = zC(66843),
          GC = zC(66849);

        function vC(CC, FC, zC) {
          const IC = new kC.e;
          for (const cC of zC) {
            const CC = IC.get(cC.chunkX, cC.chunkY, cC.chunkZ);
            if (!(0, wC.C)(CC)) throw new Error(`Duplicate chunk at ${cC.chunkX}, ${cC.chunkY}, ${cC.chunkZ}`);
            IC.set(cC.chunkX, cC.chunkY, cC.chunkZ, cC.rle)
          }
          return new yC.c(CC, {
            x: 0,
            y: 0,
            z: 0
          }, FC, IC)
        }
        const pC = {
          treeJungleLarge1: vC("treeJungleLarge1", {
            x: 31,
            y: 33,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("gIACAA==")
          }]),
          treeJungleLarge2: vC("treeJungleLarge2", {
            x: 28,
            y: 35,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("gIACAA==")
          }]),
          treeMapleLarge1: vC("treeMapleLarge1", {
            x: 24,
            y: 27,
            z: 24
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }]),
          treeMapleLarge2: vC("treeMapleLarge2", {
            x: 32,
            y: 34,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0AAdIBAgAB0gEYAAHSAQEAAdIBAQAE0gEXAAjSARMAAtIBAgAB0gECAAHSAQQAAtIBEgAB0gEBAAHSAQMAA9IBAwAB0gETAAHSAQoAAdIBDAAD0gECAAHSAQEAAdIBGAAD0gEBAATSARkAAtIBAeMPAdIBAQAD0gEWAAHSAQEAAtIBBQAB4w8YAAHjDwHSAQEAAdIBHwAB0gEBAAHSAaoFAAHSAQIAAdIBAQAB0gEOAAHSAQYAAdIBAwAB0gECAALSAQHjDw0AAdIBBAAC0gEEAAHSAQIAA9IBAQAC0gENAAHSAQQAAeMPAQAB0gEBAAfSARQABNIBAQAC0gEBAAPSAQEAAtIBFAAC0gECAAPSAQEAAdIBAQAB0gEMAAHSAQEAAdIBAeMPAdIBAwAB0gEBAAHSAQMAAdIBEQAB0gECAAHSAQHjDwEAAtIBFgAD0gEBAAHSAQMAAtIBFgAB0gECAALSAQEAAdIBGQAB0gEFAALSAQEAAdIBHAAD0gEdAAHSAR8AAdIB3QQAAdIBAQAB0gEGAAHSAQUAAQkDAAHSAQwAA9IBBAAB0gEBAALSAQMAAdIBAQAB0gEBAAHSAQ4AAtIBBAAB0gEBAAHSAQMAAuMPAQAB0gEB4w8B0gEB4w8MAAHSAQUAAdIBAQAB0gECAAHSAQEABdIBFAAB0gEBAAHSAQMABdIBAgAB4w8UAAHSAQIAAtIBAQAD0gEPAAHjDwcAAdIBBAAC0gEQAALSAQEAAtIBAQAB0gEXAAHjDwEABdIBAQAB0gEYAAHSAQHjDwHSAQEAAtIBAQAC0gEWAAXSAQIAAdIBGgAC0gEfAAHSAQIAAdIBAQAB0gEdAAHSAb0DAAHSAQIAAdIBHQAB0gF9AALSAQEAAdIBBgAC0gEBAAHSAQEAAQkBAAHSAQ0AAdIBAgABCQHSAQQAAtIBAQAB0gEBAAHSAQMAAtIBDgAC0gEGAALSAQIAAtIBAgAB0gENAAHSAQEAAdIBAQAB0gECAAEJAtIBAQAB0gECAAHSAQEAAtIBAQAB0gEMAAHSAQcAAdIBAwAG0gEVAAHSAQQAA9IBAQAB4w8B0gEcAAHjDwLSAQ4AAtIBAeMPAQAB0gEBCQIAAtIBFgAE0gEBAAHSAQEAA9IBFwAB0gEBAAPSAQEAAdIBAQAB0gEWAALSAQEABNIBGQAB0gEBAAXSARkAAdIBAQAC0gEBAAPSARsAAdIBAgAB4w+9AwAC0gEdAAPSAQEAAdIBHAAB0gFgAALSAQMAAQkB0gEBAAHSAQIAAgkDAAHSAQsAAdIBAQkB0gEBCQYABtIBAQABCQEAA9IBCQAB0gEBAAXSAQQABNIBAeMPBAAB4w8B0gEMAAHjDwHSAQEAAtIBAgkD0gEDAAHSAQYAAdIBCwAB0gEFAAHSAQEJBAAC0gEBAAHSAQQAAdIBEQAD0gEDAAPSAREAAtIBAQkDAAHSAQEAAdIBBQAC0gENAAHSAQEAAtIBAgABCQHSAQEAAdIBFgAB0gEB4w8G0gEBAAHSAQEAAdIBFQAC0gECAAPSAQEAAdIBFwAC0gEBAATSARkAAtIBAQAG0gEYAAHSAQEABNIBGwAB4w8BAAHSAQEAAdIBvAMAAdIBAQAD0gEbAAPSAR4AAtIBAeMPSQAB0gERAALSAQIJBAABCQMAAgkB4w8DAAHSAQwAAtIBAQkB0gEBAAHSAQEJBAAB0gEDAALSAQIAAeMPAdIBDgAD0gEBCQMAAdIBAwAC0gECAAHSAQEAAtIBCgAB0gEBAATSAQIAA9IBAgAC0gEB4w8BAAHSAQEABNIBCwAB0gELAAHSAQIAAdIBAgAB4w8C0gERAAHjDwLSAQMAAdIBAgAB0gEBAALSAQ0AAdIBAQkBAAHjDwIAAdIBAeMPAwAB4w8B0gEQAALSAQEABdIBAeMPAQAB0gEVAALSAQMABdIBGgAC0gEB4w8B0gECAAHSARUAAdIBAwAB0gEBAALSARkAAeMPAdIBAeMPAdIBAQAB0gEcAAXSARsABNIBHgAB4w+eAwAB0gEBCQHSAR0AAdIBAQAC0gEbAALSAQEAAdIBHQAB0gEFAAEJHwADCQQAAdIBEQAB0gEBAAEJBwABCQEAAdIBAQAB0gEQAAPSAQEAAdIBAQkHAAHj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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("gIACAA==")
          }]),
          treePalmLarge1: vC("treePalmLarge1", {
            x: 11,
            y: 14,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
          }]),
          treePalmLarge2: vC("treePalmLarge2", {
            x: 13,
            y: 16,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcAAeYP+aQBAA==")
          }]),
          treePineLarge1: vC("treePineLarge1", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4AAtABHgAB0AEfAAHQAb0GAAHQAQEAAagNAdABGgAD0AEB5A8E0AEaAAHQAQEKA9ABHAAD0AG7BwAG0AEcAAHQAQEAAdABj4cBAA==")
          }]),
          treePineLarge2: vC("treePineLarge2", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoAAdABAwoB0AEcAAHQAQEKAdABHQAB0AEB5A8B0AEdAALQAZwGAAfQARwAAdABHAAC0AEB5A8F0AEZAALQAQEKAdABAeQPAtABGgAB0AEB5A8BCgHQAR0AAtAB2wYAB9ABOgAC0AEB5A8C0AEdAAHQAQHkDwLQAR0AAdAB/QYAA9ABAeQP8ncA")
          }]),
          treeSpectralLarge1: vC("treeSpectralLarge1", {
            x: 37,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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AuAMAv8MAwAD/wwTAAH/DAEAA+AMBQAC4AwB/wwTAAH/DAEAA+AMBAAF/wwHAAL/DAkAAv8MAuAMAf8MAQAB/wwCAAH/DAHgDAEAAeAMCAAD/wwDAAHgDAQAAf8MAgAB4AwFAAT/DAgABP8MAQAD4AwDAAH/DAEAAf8MAQAB/wwEAAHdDALgDAH/DAcABv8MA+AMAwAB/wwBAAHgDAH/DAEAAeAMBwAB/wwFAALgDAP/DAMAAuAMCAAB/wwLAAH/DAEAAf8MAuAMBQAB/wwXAAHgDAL/DBsAAf8MAgAB/wwB4AwB/wwGAATgDAQAAf8MDgAB4AwBAAH/DAYABOAMBAAB/wwSAAPgDAMABv8MAQAB/wwNAAH/DAHgDAIAA+AMAf8MAgAH/wwBAAH/DMcDAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAC/wwB4AwB/wwUAALgDAH/DAUAAf8MAuAMAv8MEgAE4AwFAAb/DBEAA+AMAQAB/wwFAAHgDAb/DAMAAv8MCAAB/wwD4AwD/wwDAAHgDAMAAf8MAwAC4AwCAAP/DAMAAuAMAgAD4AwBAAHgDAH/DAHgDAQAAf8MBgAC/wwC4AwD/wwB4AwCAATgDAEAAf8MAwAB/wwLAAP/DAEAAuAMBQAD4AwCAAH/DAMAAf8MDgAB4AwD/wwFAAHgDBcAAf8MAeAMAf8MBgAB4AwUAAH/DAHgDAH/DAcAA+AMDAAB/wwIAAHgDAQAAeAMAf8MAQAB3QwD4AwCAAH/DAgAAf8MAwAB/wwIAAPgDAIAAd0MA/8MAQAB/wwIAAH/DAMAAf8MAwAB/wwB4AwB/wwCAALgDAL/DAEABv8MiQUAAuAMFAAC4AwGAAL/DAPgDAEAAf8MDwAD4AwIAAT/DALgDA4AB+AMBAAB/wwBAAL/DAEAAv8MAuAMAf8MAQAC4AwBAAHgDAMABuAMAv8MAQAB/wwBAAH/DAQAAf8MAeAMAwAC4AwBAAbgDAEABuAMAQAB/wwOAAL/DAEAA+AMAQAH4AwDAAH/DBEAAf8MAuAMAf8MBQAB4AwFAAP/DAEAAf8MDQAB/wwGAAPgDAQAA/8MAQAB/wwMAAL/DAUABOAMBAAD/wwBAAH/DAwAAf8MAwAB/wwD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/wwCAAL/DAHgDAH/DAkAAv8MAgAB/wwDAAL/DAEAAf8MAuAMAQAB/wwBAAHgDAEAAeAMAf8MAeAMAf8MCQAD/wwFAAHgDAEAAv8MAQAC4AwB/wwB4AwB/wwCAAHgDAL/DAwAAv8MBAAB/wwB4AwD/wwBAAL/DAEAAf8MAQAD/wwJAAL/DAHdDAYAAf8MAQAB3QwBAALgDAL/DAEAA/8MVgAH4AwaAAXgDPgDAAHgDB8AAuAMIAAB4AwyAAH/DAEAAf8MHwAB4AwdAAH/DAEAAv8MAQAB/wwbAAP/DAHgDAoAAuAMEAAB4AwBAAH/DAgAAv8MBOAMBQAB/wwUAAH/DAEAAf8MBuAMAf8MAgAB/wwSAAn/DAHgDAEAA+AMEgAB/wwBAAL/DAHgDAEAAf8MAeAMAQAC/wwB3QwUAAH/DAMAAd0MAf8MAd0MAf8MAQAB3QwB/wxYAAXgDJAEAAH/DB8AAf8MEgAB/wwMAAH/DBIAAf8MDAAB/wwKAAH/DAcAAf8MCwAB/wwB4AwKAAH/DAcAAf8MCwAB4AwB/wwBAAH/DAgAAf8MBwAB/wwLAAL/DAoAAf8MBwAB/wwOAAH/DAgAAf8MAeAMBgAB/wwNAAH/DAcAAf8MAQAG4AwB/wwB4AwB/wwYAAH/DAfgDBcAAeAMAv8MA+AMAv8MAQAC/wwVAAHgDAH/DAEAA/8MAQAD/wwYAAL/DAHdDAH/DAHgDJkGAAH/DBMAAf8MAQAB4AwJAAH/DBMAAeAMCwAB/wwfAAL/DAMAA+AMAf8MFAAC4AwBAAP/DAbgDAH/DBMAAv8MAQAC4AwD/wwD4AwC/wwUAAv/DBkAA/8MAd0MAf8MAeAMAf8M2gUAAf8MHwAB/wwCAAH/DBMAAf8MCAAB/wwCAAH/DAIAAf8MEAAB/wwIAAH/DAIAAf8MAgAB/wwQAAH/DAcAAf8MAeAMAgAB/wwCAAH/DBAAAf8MAQAD/wwHAAH/DAEAAv8MDwAB/wwC4AwD/wwB4AwBAAH/DAEAAf8MAQAD4AwBAAH/DA8ABv8MAuAMAgAB/wwB4AwB/wwC4AwC/wwRAAH/DAEAAv8MAeAMAf8MAeAMBP8MAeAMAQAB4AwB/wwRAAHdDAL/DAHdDAIAAd0MAf8MAt0MAQAD/wyvBgAB/wwfAAH/DAMAA/8MAwAB/wwVAAH/DAIABf8MAgAB/wwEAAH/DBAAAf8MAQAB4AwF/wwB4AwBAAH/DAIAAf8MAgAB/wwQAAf/DALgDAH/DAHgDAX/DBEAAf8MAQAD/wwC4AwD/wwCAAHdDAH/DAHdDBIABf8MAgAB3QzZBQAB/wwfAAH/DB8AAf8MCwAB/wwTAAH/DAsAAf8MEgAB4AwD/wwJAAH/DBEABv8MCAAB4AwQAAH/DAHgDAX/DALgDAQAAv8MAeAMEAAH/wwF4AwBAAHgDAH/DBEAAd0MBv8MA+AMAf8MBAAB/wwRAAHdDAH/DALdDAL/DAHdDAL/DEgA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHgDAIAAf8MHAAD4AwB/wwcAAHgDAP/DJwFAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MXwAB/wwfAAHgDAH/DB4AAf8MHwAC/wwBAAHgDBwABP8MnAYAAf8MfwAB/wwfAAH/DB8AAf8MAeAMAf8MHQAB/wygDwAB/wwfAAH/DB8AAf8MHwAB/wzeDgAB/ww/AAH/DL8IAAH/DB8AAf8M3wYAAf8MHwAB/wwfAAHgDP8wAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAC/wwB4AwBAAHgDAQAAd0MAuAMEwAB4AwD/wwB4AwB/wwFAAL/DBUAAf8MAQAB3QwB/wwGAAH/DBQAAf8MAd0M/QYAAf8MAeAMA/8MAwAD/wwC4AwB/wwB4AwQAAH/DAEABP8MBAAC/wwB4AwC/wwRAAb/DAQABP8MFAAC/wwJAAHdDBQAAv8M/QYAAeAMBf8MBAAC4AwTAAf/DAMAAuAMA/8MEQAH/wwDAAHdDAIAAf8MEwAE/wwB3QwcAAHdDPwGAAH/DALgDAX/DAEAAeAMBP8MAQAC4AwPAAL/DAHgDAX/DAIAAv8MAt0MAf8MEQAB/wwB4AwG/wwKAAH/DA8AAf8MAd0MA/8MCwAB/wwPAAH/DA8AAf8M5gYAAv8MBgAC4AwF/wwB4AwBAAX/DAsAAf8MBQAB/wwBAAHgDAX/DAMAAv8MAd0MDAAB3QwFAAHgDAEABv8MEAAB/wwIAAH/DAHdDAEAAf8MAd0MAf8MGgAB/wz2BgAB/wwHAAH/DALgDAEAA/8MAQAH/wwDAAH/DAQAAv8MAuAMBAAC/wwB4AwB/wwBAAP/DAEAAv8MAd0MA/8MBAAB/wwEAAH/DAHgDAHdDAL/DAIAA/8MAuAMAQAD/wwLAAH/DAQAAv8MBwAB4AwB/wwB3QwBAAH/DAwAAv8MHwAB/wzmBgAB4AwBAAL/DAMAAf8MAuAMAf8MAeAMAgAI/wwJAAL/DALgDAQABP8MAwAH/wwKAAP/DAQAAv8MAeAMAf8MBQAB3QwC/wwEAAL/DALgDAYAAf8MBQAC4AwD/wwMAAPgDA0AAd0MEAAC3QzpBgAC4AwB/wwBAAH/DAEAAeAMAf8MAwAH/wwBAAH/DAsAAeAMAf8MAQAB/wwBAAL/DAHgDAH/DAMABf8MAwAB/wwB4AwB/wwIAAP/DAMAAf8MAd0MAv8MBAAD/wwB3QwB/wwCAALgDAEAAf8MBwAC/wwDAAH/DAIAAt0MCAAB/wwDAAH/DAEAAf8MHwAB/wziBgAB/wwDAAH/DAEAAf8MAQAD/wwDAAH/DAHdDAH/DAEABv8MAQAB4AwGAAL/DAIAAv8MAQAE/wwB4AwB/wwB4AwB/wwDAAb/DAIAAuAMBAAC/wwCAAf/DAHdDAP/DAQACP8MBgAB/wwBAAL/DAkAAf8MCAAB3QwC/wwIAAP/DBMAAv8MCQAB/wwB3QwUAAH/DAHdDMwGAAX/DAEAAv8MAeAMAwAE/wwE4AwBAAH/DAMAAf8MAeAMAf8MBOAMBf8MAuAMAf8MBAAE/wwCAALgDAQAAf8MAQAB/wwC4AwI/wwBAAHdDAH/DAUAAd0MAv8MAQAC4AwB/wwB4AwEAAb/DAIAA/8MCgAD/wwB4AwC/wwGAAX/DBEAAf8MAd0MAeAMAQAC/wwEAAHdDAEAA/8MEwAB3QwIAAL/DBYAAf8MpgYAAf8MAQAE4AwF/wwBAAH/DAEAAf8MBgAF4AwBAAL/DAIAAeAMAf8MBOAMBv8MAQAC4AwGAAH/DAEABeAMBQAE4AwH/wwJAAH/DAEAAf8MAQAE4AwCAAHgDAH/DAPgDAL/DAHdDAH/DAHdDAL/DAoAAf8MAgAC/wwBAAHgDAH/DAMAAv8MAQAB/wwBAAH/DBAAAv8MAQAC/wwB4AwBAAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAF/wwEAAHdDAH/DBUAAv8MAd0MqAYAA+AMBf8MCQAB/wwE4AwBAAH/DAEAAf8MAwAB/wwBAATgDAX/DAkAAeAMBP8MA+AMAf8MAgAC/wwC4AwBAAf/DAkAAd0MBP8MA+AMAgAB/wwCAAH/DAHgDAL/DAHgDAHdDAL/DAHdDAsAAf8MAeAMA/8MA+AMAQAB3QwBAAT/DAHgDAH/DBAAAd0MAQAB/wwBAAP/DAIAAv8MAwAC/wwRAAH/DAHdDAIAAf8MAeAMBAAB/wwC3QwVAAL/DKgGAAH/DAPgDAf/DAcACP8MBgAH/wwBAAP/DAYABv8MAQAC4AwEAAL/DAMABP8MCwAC/wwB3QwB/wwE4AwDAAb/DBIAAf8MBOAMBAAB4AwB/wwBAAHgDAL/DBEAAeAMAf8MAuAMAf8MBAAB/wwB3QwC/wwB3QwSAAL/DAHgDAH/DAcAAd0MFQAC/wwB3QwB/wypBgAB/wwB3QwB/wwBAAX/DAcABP8MAQAB4AwB/wwGAAL/DAUABf8MBgAB/wwB3QwB/wwB4AwCAAHgDAgAAv8MBQAB/wwB3QwB/wwKAAL/DAPgDAYAA/8MEgAC/wwD4AwGAAHgDAH/DBMAAf8MAeAMA/8MBgAC/wwTAAHdDAP/DB4AAv8MqgYAAd0MAgAG/wwIAAHgDAEAAeAMAf8MAeAMAf8MDQAD/wwB3QwB/wwIAAP/DAEAAuAMDgAC/wwLAAL/DAPgDBwAAf8MA+AMHAAD/wweAAHdDAH/DAHdDMwGAAb/DAcAAv8MAgAB/wwQAAL/DAoAAd0MAv8MAQAB/wwB4AwOAAHdDA0AAv8MAuAMHQAC/wwB4AwcAAH/DAHdDAH/DAHgDB4AAv8MzgYAAv8MAd0MCQAB/wwBAAH/DCIAAeAMHgAC4AwdAAL/DAHgDBwAAf8MAQAC/wweAAHdDP8GAAL/DB8AAeAMHQAC/wwB4AwfAAHgDP4GAAH/DB8AAf8MHwAB4AwgAAH/DB4AAv8M3wcAAf8MgD8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GC.c)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8MAd0MAf8MAd0MHAAB/wwfAAH/DD8AAf8M3wYAAf8MAeAMAv8MHAAB4AwC/wxdAAH/DP8GAAH/DAIAAf8MHAAD/wwdAAHgDAH/DAHdDB0AAeAMHwAB/wwfAAHdDOAGAAH/DB4AAv8MHgAB4AwB/wwfAAH/DB4AAf8MHwAB/wzgBgAB/wweAAL/DB4AAeAMAv8MHQAC/wwfAAH/DB4AAd0MgAcAAf8MPgAC/wweAAH/DL8HAAH/DB8AAf8MAQAB/wweAAH/DP4GAAH/DB8AAf8MHwAB/wwgAAH/DB4AAf8M/z4A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/DBwABP8MAgAB4AwdAAH/DAEAAf8MAeAMHgAB3QwB/wzYBAAB/wwcAAH/DAIAAf8MHAAB/wwCAAH/DBwAAf8MAgAB/wwcAAH/DAIAAf8MHAAC/wwB4AwB/wwcAAH/DALgDAL/DBsABv8MGgAB/wwB4AwG/wwXAAHgDAH/DAHdDAEAAf8MAwAC4AwXAAH/DAYAAv8MAeAMHAAD/wwB3QwB4AwfAAH/DB8AAf8MlwYAAuAMHAAC/wwD4AwBAAH/DBoABP8MAuAMGgAB3QwC/wwBAAL/DALgDAH/DBgAAf8MAeAMAwAC4AwB/wwdAAHdDAH/DAHdDAHgDB8AAf8MvgUAAf8MFgAB/wwIAAH/DBYAAf8MCAAB/wwWAAH/DAgAAf8MFgAB/wwBAAHgDAL/DAQAAf8MFgAB/wwB4AwB/wwBAAL/DAMAAf8MFwAB/wwC4AwB/wwB4AwC/wwBAAH/DBgAAf8MAeAMAf8MAQAB4AwD/wwZAAHdDAIAAd0MAf8MAd0MqtkBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }]),
          treeSpectralLarge2: vC("treeSpectralLarge2", {
            x: 34,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/DBwAAf8MwAUAAf8MHwAB/wwfAAH/DB4AAv8MHgAD/wwdAAP/DB0AA/8MHQAC/wweAAP/DB0AAv8MHgAD/wz/BQAB/wwfAAL/DBwABP8MHAAC/wwB3QwdAAL/DB4AAv8MHgAB/wwfAAHgDAH/DB4AAv8MoAYAAuAMHAAD/wwdAAL/DB4AAf8MAd0MHgAB/wwfAAH/DB8AAf8MHwAB/wyBBgAB/wwfAAL/DBwAA+AMHgAB4AweAAH/DL8HAAH/DAEAAf8MHQAC/wy+WQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GC.c)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }])
        };

        function nC(CC, FC, zC) {
          const IC = new kC.e;
          for (const cC of zC) {
            const CC = IC.get(cC.chunkX, cC.chunkY, cC.chunkZ);
            if (!(0, wC.C)(CC)) throw new Error(`Duplicate chunk at ${cC.chunkX}, ${cC.chunkY}, ${cC.chunkZ}`);
            IC.set(cC.chunkX, cC.chunkY, cC.chunkZ, cC.rle)
          }
          return new yC.c(CC, {
            x: 0,
            y: 0,
            z: 0
          }, FC, IC)
        }
        const MC = {
          rockJungleLarge1: nC("rockJungleLarge1", {
            x: 30,
            y: 19,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }]),
          rockJungleLarge2: nC("rockJungleLarge2", {
            x: 29,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }]),
          rockJungleLarge3: nC("rockJungleLarge3", {
            x: 29,
            y: 22,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("iwkAAWcdAAVnAgABZxMAAWcDAAtnEQAFZwEAA2cBAAVnEgADZwcAA2f5BQAIAhgAAaMPAQIBow8DAgKjDxgAAQ4Bow8BAAOjDxoAAQ4EAAEOGQABZwEOAWcDAAEOGAAFZwEAAWcBDgFnAQABZwMAAWcOAAFnAgAPZwwABWcBAANnAQAFZwEAA2cNAAVnAQAIZxMAA2cDAANn2AUADRwCAhEABwIFHAICAaMPEQANAgGjDxIAB6MPBQIBow8TAAEOBAABZwEABaMPFAABDgIABWcCAAFnBAABZw8AAWcBDgFnAQAPZwwABWcBAANnAQAKZwwABWcBAAhnAgADZw4AA2cCAAVnHAADZ7cFABAcAgIOAAcCCBwCAgGjDw4ACAIGHAICAaMPDwAHow8CAgMcAwIBow8BDhEAAZYBAQABZwIAAaMPBgIBow8BAAEOEwAEZwGjDwMCAqMPAQABZwEOAWcPAAFnAwADZwEAA6MPB2cMAAVnAgABZwEOAWcBAANnAQAFZwwABWcBAAVnBQADZw4AA2cCAAVnHAADZ7YFAAYcAQILHAECDQAHAgscAQINAAYCAQYBAgkcAQIBow8NAAajDwF+AQIIHAICFQABow8BAgYcAgIBow8WAAMCARwEAgGjDwFnDgABZwMAAWcDAAGjDwYCAaMPBGcMAAVnAwABZwKjDwECA6MPBWcNAANnAgAFZwGjDwGWAQMAA2cTAAVnHAADZ7UFAAUcAwIMHAECCwAIAgscAQIBow8LAAUCAwYKHAICDAAFow8DfgECCRwBAgGjDw4AA5YBAwABAgkcAaMPFQABow8HHAICAgABZwkAAWcDAAFnBgABAgUcAwIDZwkABWcEAAFnAQAHAgKjDwJnCwADZwUAAmcBow8FAgGjDwEAAZYBFgACZwWjDx8AAZYBAQABZwMAAWcbAAVnHAADZxIAAWcDAAFnGwAFZxwAA2eWBAADHAUCDBwBAgsACAILHAECAaMPCwADAgUGCxwBAgwAA6MPBX4KHAECAaMPFAAKHAECAWcDAAFnEAAJHAECAaMPBWcIAAFnBwABAggcAQICAANnBwAFZwUAAgIFHAICAaMPDAAFZwUACQIOAANnBgACow8FAgKjDxkABaMPAwABZxkAAZYBAwAFZxsABWcTAAFnCAADZxIABWcbAAVnHAADZ/YDAAMcBQIMHAECCwAIAgwcAaMPCwADAgUGCxwBAgwAA6MPBX4LHAECDAABDgcACxwBow8BAAFnCgABDgcAChwBAgVnBwABZwEOAWcGAAocAQIFZwYABWcFAAkcAQIBow8BAANnBwAFZwUAAQIHHAICAQ4MAANnBgAJAgGjDwEOFQABow8HAgGjDwFnAQ4BZxQAAQ4How8FZxMAAQ4GAAGWAQVnEgABZwEOAWcHAANnEgAFZxsABWccAANnAgABZwMAAWcbAAVnHAADZ7ADAAECAhwFAgwcAgIKAAgCDBwCow8KAAGjDwICBgYLHAEAAQ4LAAKjDwZ+ChwBAgEAAQ4TAAocAQIBZwEOAWcRAAscAaMPBGcIAAFnBwAKHAECBWcGAAVnBQAKHAECAQADZwcABWcFAAECCBwBAgGjDwwAA2cGAAICBRwDAhYAAaMPCAIBow8BZxUAAZYBAaMPBQICow8EZxUABaMPAQAFZxMAAWcIAANnEgAFZxsABWccAANnBAABZx0ABWcbAAVnHAADZ5ADAAECAhwFAgwcAgIKAAgCDBwBAgGjDwoAAaMPAgIHBgocAaMPDAACow8HfgocDgABlgEHAAkcAQIBAAFnCAABZwMAAWcGAAocAQIEZwYABWcFAAscAaMPBGcGAAVnBQAKHAECAQADZwgAA2cGAAocAQIVAAECBxwCAgGjDxUAAgIFHAMCAgABZxMAAaMPBwICow8DZxQAAaMPBQIBow8BAANnEgABZwMABaMPFwAFZwMAAQ4YAANnBAABDh4AAWcBDgFnHAAFZxsABWccAANnkAMAAQIBHAYCDRwBAgoACAINHAGjDwoAAaMPAQIIBgocAQILAAGWAQGjDwh+A7oNASgGHAECDAABlgEIAAO6DQEoBhwBow8CAAFnCAABZwkAChwEZwYABWcHAAkcAQIDZwcABWcFAAocAgILAANnBgAKHAECAaMPFAAJHAECAaMPFQABAgccAgIWAAQCARwEAgGjDxYAAaMPBwIBow8YAAOjDwECA6MPGQABlgECAAGjDx8AAZYBIQABZx0ABWcbAAVnHAADZ5ADAAECARwGAg4cCgAIAg4cCgABow8BAggGCxwBAgoAAQ4Bow8IfgO6DQEoBhwCAgoAAQ4GAAF+AgADug0BKAYcAQIBow8JAAFnAQ4BZwUAAX4CAAO6DQccAaMPCQAFZwQAAX4CAAocCgAFZwQAAX4LHAECCwADZwUAAn4JHAICFAAJHAICAaMPFAABAgccAgIBow8BlgEUAAMCAxwDAgGjDxYAAaMPBwIBow8YAAKjDwMCAqMPGwADow8+AAFnAwABZxsABWccAANnsAMAAQIBHAYCDhwKAAgCDhwKAAGjDwECCAYMHAsAAaMPCH4Dug0BKAccAQIRAAF+AgADug0BKAccAQIKAAFnBgABfgIAA7oNBxwBAgGjDwgABWcEAAF+AgAKHAECAZYBCAAFZwQAAX4LHAECAaMPCgADZwUAAn4JHAICFAAJHAICAaMPAwABZxAAAQIHHAICAaMPBWcQAAICBRwCAgGjDwIAA2cRAAGjDwcCAaMPFwABlgEBow8FAgGjDxoABaMPGwABlgECAAGWAZIEAAECAhwFAg4cCgAIAg4cCgABow8CAgcGDBwLAAKjDwd+A7oNASgIHBEAAX4CAAO6DQEoBxwBAggAAWcDAAFnBAABfgIAA7oNBxwCAggABWcEAAF+AgAJHAICAaMPCQADZwUAAX4KHAICAaMPEgACfgkcAQIBow8UAAgcAgIBow8CAAFnEgABAgccAgIBAAVnEAADAgMcAgICow8BAAVnEAABow8HAgQAA2cSAAKjDwMCAqMPGwADow8eAAGWAZMEAAECAhwFAg4cCgAIAg4cCgABow8CAgcGDBwLAAKjDwd+A7oNASgIHAgAAWcDAAFnBwADug0BKAccAQIIAAVnBwAJHAMCCQADZwYAChwDAgGjDxIAChwBAgKjDwEOEgAKHAGjDwIAAQ4SAAgcAgICAAFnAQ4BZxEAAQIHHAICAQAFZxAABAIBHAMCAqMPAQAFZxAAAaMPBwIEAANnEgADow8BAgOjDxYAAWcDAAFnAQABow8ZAAVnHAADZ/YDAAECAxwEAg4cCgABow8HAg4cCgABlgEDAgYGDBwLAAOjDwZ+CxwBAgoAAWcJAAocAgIIAAVnBgAJHAMCAaMPCAAFZwUAChwCAgGjDwGWAQkAA2cGAAocAqMPFAAJHAECFgABAgccAgIDAAFnEgACAgUcAgIBow8BAAVnEAABow8HAgGjDwIABWcQAAGWAQGjDwUCAaMPBAADZxMABaMPGQABZwUAAWcDAAFnEwAFZwMABWcTAAVnBAADZxUAA2fWAwACAgIcBAIOHAoAAaMPBwIOHAoAAQ4Bow8CAgUGDBwBAgoAAQ4BAAKjDwV+CxwCAgkAAWcBDgFnAQABlgEFAAocAgIBow8IAAVnBQAKHAICAaMPCQAFZwUAChwBAgGjDwsAA2cGAAkcAQIBow8VAAkcAQIBlgEVAAICBRwCAgGjDwEAAWcDAAFnEAAJAgIABWcQAAKjDwUCAqMPAwADZxEAAQ4BAAWjDxkAAQ4eAAFnAQ4BZwYAAWcVAAVnAwAFZxMABWcDAAVnFAADZwUAA2fQAwADHAMCDhwMAAYCDRwBAgwAAwIDBgwcAgIMAAOjDwN+DBwBAgGjDwoAAWcHAAscAQIBow8BlgEIAAVnBQAKHAICCgAFZwMAAWcBAAocAQIBow8LAAhnAQAJHAECAaMPEAADZwIAAQIIHAECFgAJAgGjDxYAAaMPCAIYAAijDxwAAZYBAgABDh8AAQ4XAAFnBgABZwEOAWcUAAVnAwAFZxMABWcDAAVnFAADZwUAA2fQAwABAhIcAQIMAAGjDwQCDRwCAg0ABQIMHAECAaMPDQAEow8BAgscAQIBow8JAAFnAwABZwIAAZYBAQABow8KHAICCgAFZwUAChwBAgGjDwsAA2cCAAFnAwAJHAECAaMPAgABZwwABWcBAAICBxwBAgRnDAAFZwEACQIBow8DZw4ABGcBAAKjDwcCFQAEZwejDxYAA2cBAAGWAVoAAWcDAAFnBQABZxUABWcDAAVnFAADZwQABWccAANn0QMAAQIQHAICDQABow8CAgwcAwIBow8NAAGWAQMCCxwCAgGjDwGWAQ4AAqMPAgIJHAECAqMPEAABDgEAAaMPAgIIHAECEgABDgIAAaMPAQIIHAGjDxEAAWcBDgFnAgABow8BAgYcAQICAAFnDgAFZwIACAIFZwwABWcCAAGjDwYCAaMPBWcNAANnAgABZwEABqMPAWcBAANnEQAFZwEABWcVAAVnAgADZxcAA2dEAAFnAwABZxsABWccAANn8gMAAQIPHAECDwABow8BAgwcAgIBow8QAAICChwDAhEAAaMPAgIJHAECAqMPEQABlgEBow8CAgccAQIBow8BAAEOEwABow8EAgQcAQICAAEOEAABZwMAAaMPBwIBow8BAAFnAQ4BZw0ABWcBAAEOA6MPBAIBAAVnDAAFZwEAAQ4DAASjDwEABWcNAANnAQABZwEOAWcEAAFnAwADZxEABWcBAAVnFQAFZwEABWcWAANnAwADZ/UEAAICCxwCAhEAAaMPAgIJHAICAaMPEgABow8CAgccAgIBow8UAAGjDwMCBBwCAgGjDwGWARQAAWcBow8HAgGjDxYAAmcCow8EAgGjDxIAAWcDAAFnAQADZwSjDwQAAWcOAAVnBAABlgECAAEOAgAFZw0AA2cIAAEOAgAFZxIAAWcEAAFnAQ4BZwIAA2cRAAVnAQAFZxUABWcBAAVnFgADZwMAA2f3BAACAgccAgIVAAGjDwICBRwCAgGjDxYAAaMPBwIBow8YAAGjDwUCAaMPGQABZwWjDxgABWcCAAGWARgABWcFAAFnAwABZxIAA2cGAAVnHAADZxEAAWcDAAFnAwABZxcABWcBAAVnFgADZwIABWccAANn+QQABwIZAAKjDwMCAqMPGQABDgEAA6MPGwABDgIAAZYBGwABZwEOAWccAAVnGwAFZxwAA2dBAAFnAwABZxsABWccAANnmQYAAWcdAAVnGwAFZxwAA2ecBwABZwMAAWcbAAVnHAADZ7IuAA==")
          }]),
          rockJungleLarge4: nC("rockJungleLarge4", {
            x: 29,
            y: 24,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }]),
          rockJungleLarge5: nC("rockJungleLarge5", {
            x: 32,
            y: 25,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }]),
          rockJungleLarge6: nC("rockJungleLarge6", {
            x: 30,
            y: 28,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("zhIAAWcDAAFnGwAFZxwAA2ciAAFnAwABZxsABWccAANnkgQAAQIFHAECAQABAgUcAQIRAAGjDwECAxwCAgEAAgIDHAICEgABAgMcAQIDAAECAxwBAhMAAaMPAwIBow8DAAGjDwMCAaMPDgABZwMAAWcBAAMCBQADAgGWAQ4ABWcBAAOjDwUAA6MPEAADZwQAAZYBBQABlgF7AAFnHQAFZxsABWccAANnBAABZxIAAWcDAAFnBgAFZxAABmcDAAFnAQAFZxEAA2cBAAVnAgADZxcAA2fXAwABAg8cAQIPAAECDxwBAg8AAaMPDxwBow8QAAECDRwBAgGWAQ4AAWcBAAECBhwBAgYcAQINAARnAaMPBRwDAgUcAaMPDQAFZwECBBwBAgGjDwECBBwBAgFnAwABZwoAA2cBAAICAxwBow8BAAGjDwQcAQIFZw4AAaMPBAIBDgIABAIBow8BAANnEAABow8DAgEOAgAEAhYAA6MPAQ4BZwEABKMPFwAFZwMAAQ4XAAVnAwABDhgAA2cDAAFnAQ4BZxMAAWcIAAVnEAAFZwIAAWcDAAVnEAAKZwIAA2cSAANnAQAFZxwAA2cfAAFnAwABZxsABWccAANn0wIAAQIRHAECDQABow8RHAECDQABDhEcDgABDhAcAQINAAFnAQ4QHAECDAADZwECDxwBow8MAANnAQIPHAEAAWcMAAJnAaMPAQINHAECBGcNAAECDRwBAgRnDQABow8DAgkcAQIBow8DZw8ABgIGHAECEwADow8JAgGjDxMAAQ4CAAOjDwYCFAABDgMAAmcGow8TAAFnAQ4BZwMAAQ4DAAVnEAAFZwEAAWcBDgFnAgAFZxAACmcCAANnEgADZwEABWccAANnIQABZx0ABWcbAAVnHAADZ7ICAAGjDwIcDgIDHA0AAxwMAgMcAQINAAQcCwIDHAECDQASHAGjDw0AEhwBDgsAAmcSHAEOCwACZxEcAQIBDgFnCwABZwICDxwBAgNnCwACAg8cAaMPA2cLAAKjDw4cAQIDZw4ADhwBAhEADhwBow8RAAECDBwBAhIAAgILHAECAWcRAAGjDwwCAaMPAWcQAAJnAaMPCwIBZxEAA2cLow8TAANnAQAFZwEOAgABZwMAAWcUAANnAQABDgIABWcXAAFnAQ4BZwIAA2cXAAVnGwAFZxwAA2exAgACow8BHA8CAxwNAAEcDwIDHA0AAxwNAgMcDQAEHAUCAxwDAgMcAQILAAFnAQASHAECCwACZxIcAaMPDAABZxIcAWcNABEcAQIDZwsAAQIQHAECA2cHAAFnAwABAhAcAaMPA2cHAARnAaMPEBwDZwkAA2cBAA8cAQIQAA8cAQIQAAICDRwBow8QAAMCBRwDAgMcAQIRAAKjDw0CEgABZwGjDwUCA6MPAwIBow8UAAWjDwFnAgADow8BAAFnDQABZwMAAWcLAAVnCwAFZwgAAWcCAAVnDAADZwIAAWcDAAZnAQADZxIACmcXAANnAgADZ7ACAAKjDwIcEAICHAwAAhwPAgMcDAAEHA0CAxwMAAUcBQIDHAMCAxwBAgwAAQISHAECDAABAhIcAaMPDAABow8SHAIAAWcLABIcA2cLAAYcAc0BAQAJHAECAmcKAAFnAQABAgUcAgAJHAECA2cHAARnAQIFHAIACRwBow8DZwUAAWcBAARnAaMPEBwDZwYABmcBAA8cAQIKAANnAwACAg0cAQIQAAMCBRwDAgMcAQIBow8QAAKjDw0CAQ4SAAGjDwUCA6MPAwIBow8BDhMABaMPAQAClgEDow8BZwEOAWcOAAFnDQAFZwsABWcGAAFnAwAGZwsABWcDAAFnAgAFZwEAA2cNAANnAgAFZwEAA2cXAAVnswIAAqMPAhwRAgIcCwACHBECAhwLAAUcDgICHAsABhwFAgMcBQIBHAECCwABAhMcAQIFAAFnAwABZwEAAQITHAGjDwUABWcBAAGjDxMcAQ4GAANnAgABDhMcAQ4LAAEOBxwCAAocAQ4BZwkAAWcBDgECBRwDAAocA2cHAANnAQIFHAQACBwBAgNnBwADZwGjDxEcAQICZwYABmcRHAGjDwgABWcBAAMCDhwKAANnAgAEAgUcAwIFHA8AA6MPDgIPAAEOAgABow8FAgOjDwUCDwABDgMABaMPAgABlgEFow8OAAFnAQ4BZwQAAQ4FAAGWAQEABWcLAAVnAwABDgcABWcLAAVnAgABZwEOAWcHAANnDQADZwIABWcbAAVnsgIAAQIDHBMCARwIAAGjDwMcEgICHAkABxwOAgIcCQANHAECAhwFAgEcAQIJAA0cAQIIHAECBwABZwEADRwBAggcAaMPBQAEZwECFRwGAARnAQIJHAMACRwHAANnAaMPAQIHHAQACRwBZwkAAQ4CAgQcBgAJHANnBwABZwGjDwECBBwGAAkcA2cGAANnAaMPExwCZwYABWcSHAECCAAFZwQCDhwBAgkAA2cBAA0CBRwBow8NAASjDw4CCQABZwMAAWcEAAmjDwUCCQAFZwYAApYBAQABlgEDAAWjDwEAAWcIAANnAgABZw0ABWcLAAVnDAADZwEAAWcKAAVnAwABZwgABWcLAANnAgAFZwcAA2cRAAVnsQIAAQICHAkCBBwDAgEcAwICHAECBgABAgIcCAIFHAMCARwDAgIcAQIGAAGjDw8cAwIBHAMCAhwBAgYAAQ4BAg4cAQIBHAECARwDAgIcBwABDgECDhwBAggcBgABZwEOAaMPCBwHfgccAQIFAARnCBwHfgIcAQIDHAICAwABZwEABGcBAgccB34CHAECAxwBAgGjDwRnAgADZwECBxwHfgIcAaMPAxwBow8BAANnBgABow8HHAd+AhwBAAMcBGcHAAFnBxwHfgccAmcIAAFnBxwHfgccCAADZwccB34HHAgAA2cHAgd+BhwBAgkAAmcHAgd+AQIFHAECCwAHow8HfgYCAaMPCgABZwUAAZYBAgABfgEAAX4BAAF+AQABow8FAgkABWcNAAWjDwkABWcDAAFnGAAIZw4AAWcNAANnAgABZwMAAWcGAAVnEAAFZwYABWcRAANnCAADZ6YCAAECAxwHAgccBwICHAECBAABow8DHAYCCBwHAgIcAQIFABIcBgICHAYAAQIMHAMCAhwBAgYcAQIGAAECCxwEAgIcAQIGHAECBgABow8JHAd+ARwBAgYcAaMPBAADZwkcB34BHAECBhwBAAFnAwADZwECCBwHfgEcAQIFHAECBGcCAAJnAQIIHAd+ARwBAgUcAQIEZwQAAaMPCBwHfgEcAQIFHAGjDwNnBgAIHAd+ARwBAAUcCAABZwEAAQIHHAd+BxwIAAJnAQIGHAECB34HHAkAAWcBow8HAgd+AQIGHAoAAQ4GAgGjDwd+BwIKAAEOBqMPAZYBB34Bow8GAgkAAWcBDgFnDQABlgEGow8IAAVnEAABlgEBAAEOCAAFZxIAAQ4JAANnEgABZwEOAWcRAAFnAQADZwYABWcRAARnBgAFZxIAAmcIAANnpgIAAxwHAgkcBgICHAECBAABAgIcBwIJHAYCAhwBAgQAAQICHAUCCxwGAgIcAQIEAAGjDwkcBwIKHAECBQAJHAh+CRwBDgMAAWcBAAkcCH4JHAEOAwACZwECCBwIAAECBxwBAgEOAWcDAAFnAQIIHAgAAQIHHAECA2cDAAGjDwgcCAABow8HHAGjDwNnBAABAgccCQAHHANnBQABAgccCQAHHAgAAaMPBxwJAAYcAQIJAAccCQAGHAECCQAFHAICCQAGHAGjDwkABwIDAAHgDwUABgIKAAUCAqMPAwAB4A8FAAYCCgAFow8BlgEEAAHgDwUABqMPCAAFZwcAAeAPEwAFZwcAAeAPFAADZwgAAeAPAwABZwMAAWcCAAFnFAAOZxIABGcBAANnAQAFZxwAA2emAgADHAYCChwGAgMcBAADHAYCChwGAgMcBAADHAUCAxwEAgQcBgIDHAQAAQIDHAICBBwHAgQcAwIDHAECBAABAgkcCH4JHAECBAABow8JHAgACRwBow8FAAkcCAAJHAFnBQABAggcCAABAgccAQIDZwMAAQIHHAECCAABAgccAQIDZwEAAmcBow8HHAECCAABow8HHAGjDwJnAgADZwccAaMPBQAB4A8DAAccCAABAgYcAZYBBQAB4A8DAAYcAQIIAAECBhwGAAHgDwMABhwBAgIAAWcFAAGjDwUcAQIGAAHgDwMABhwBow8DZwYAAQICHAMCBgAB4A8DAAICAxwBAgNnBwAFAgGjDwYAAeAPAwAGAggAAWcBAAGjDwICAqMPBwAB4A8DAAKjDwMCAaMPCAADZwKjDwkAAeAPBQADow8KAANnCgAB4A8fAAHgDwMAAWcCAAFnAwABZwcAAWcDAAFnBwANZwcABWcHAAhnAQADZwkAA2cMAANnqwIAAxwGAgocBgIDHAQAAxwGAgocBgIDHAQAAxwFAgMcBgICHAYCAxwEAAECAxwCAgQcCAIDHAMCAxwBAgQAAQIJHAh+CRwBAgQAAaMPCRwIAAkcAaMPBQAJHAgACRwCAAFnAwAJHAgACRwDZwIAAWcBAgccAQIIAAECBxwBAgJnAgACZwECBxwBAggAAQIHHAECBAACZwGjDwccAaMPCAABow8HHAGjDwQAA2cBAgYcCgAGHAECCAABAgYcCgAGHAECAWcHAAGjDwUcAQIKAAYcAaMPA2cFAAGWAQECAhwDAgoAAgIDHAECBGcGAAUCAaMPCgAGAgNnBwABow8CAgKjDwsAAqMPAwIBow8LAAKjDwGWAQwAAQ4BAAOjDw0AAZYBDQABDh4AAWcBDgFnDwABZwwABWcMAAVnCQAGZwwABWcLAANnqwIAAxwFAgscBgIDHAQAAxwFAgscBgIDHAQABBwEAgMcBgICHAYCAxwEAAECAxwCAgQcCAIDHAMCAxwBAgQAAQIJHAh+CRwBAgQAAaMPCRwIAAkcAaMPBAABDgkcCAAJHAGWAQQAAQ4BAggcCAABAgccAQIEAAFnAQ4BAgccAQIIAAECBxwBAgEAAWcCAAJnAaMPBxwBAggAAaMPBxwBow8CZwIAA2cHHAGjDwkABxwCZwMAA2cBAgUcAQIKAAYcAQIBDgcAAQIFHAECCgAGHAECAQ4BZwYAAaMPAQIEHAGjDwoABhwBow8DZwYAAQICHAICAZYBCgACAgMcAQIEZwUAAWcBow8EAgsABgIDZwYAAmcCAgKjDwsAAqMPAwIBow8BZwkAAWcCow8PAAOjDwJnCgABDhEAA2cLAAEODgABZw8AAWcBDgFnCwAFZwwABWcKAAVnDAAFZwsAA2erAgADHAUCDBwFAgIcAQIEAAECAxwDAg0cBAIDHAECBAABAgQcAQIEHAcCAxwEAgMcAQIEAAGjDwkcCAIJHAECBQAJHAh+CRwGAAkcCAAJHAYAAQIIHAgAAQIHHAECBgABAgccAQIIAAECBxwBAgUAAWcBow8HHAECCAABow8HHAGjDwQAA2cBAgYcAaMPCQABAgUcAQIDZwIAA2cBAgUcAQIKAAECBRwBAgNnAgADZwGjDwUcAQIJAAFnAaMPBRwBow8CZwcAAQIDHAECAaMPCQACZwQcAQIBAAFnCAACAgEcAgIBlgEIAAHgDwEAAWcEHAECBGcGAAGjDwMCAaMPCQAB4A8CAAQCAaMPBGcHAAGjDwECAaMPCgAB4A8CAAQCAQADZwYAA2cBow8BZwoAAeAPAgAEow8KAAVnCgAB4A8CAAGWAQVnCQADZwsAAeAPAwAFZxcAAWcDAARnCwABZwwABWcMAAVnCwADZw0ABWe5AgABAhkcAgIEAAGjDxkcAgIFAAkcBwIJHAECBgABAgccCQIIHAECBgABAgccAQIIfgECBxwBAgYAAaMPBxwBow8IAAECBxwBAgYAAWcHHAkAAaMPBxwBDgYAAWcBAgYcCgABAgUcAQIBDgcAAQIFHAECCgABAgUcAQIBDgFnAwADZwGjDwECAxwCAgoAAaMPAQIDHAECAaMPA2cCAANnAQABAgMcAQIBow8LAAECAxwBAgRnBgABow8DAgGjDwGWAQsAAaMPAwIBow8DZwcAAZYBAwILAANnAwIBZwMAAWcHAAOjDwsAA2cDow8FZwcAAQ4OAANnAQABDgEAA2cHAAFnAQ4BZxEAAQ4KAAVnDwABZwEOAWcJAAVnDgAFZwkAA2cPAAVnHAADZwkAAWcDAAFnGwAFZxwAA2e7AgABAhccAgIGAAECFxwCAgYAAaMPCBwHAggcAgIHAAECBRwLAgYcAQIIAAECBRwCAgh+AgIFHAECCAABow8FHAKjDwgAAaMPAQIFHAECCQABAgMcAQIBlgEKAAGjDwECAxwBAggAAmcCAgEcAgILAAGWAQICARwCAggAAmcBow8DAgGjDwwAAaMPAwIBow8BAAFnBwACZwGjDwECAaMPCwAB4A8BAAEOAaMPAQIBow8FZwgAAaMPDAAB4A8BAAEOAQABow8BAAVnCAABlgEMAAHgDwFnAQ4BZwMAA2cWAAVnGwAFZxwAA2cOAAFnHQAFZxAAAWcKAAVnDgAFZwkAA2cPAAVnHAADZ4kDAAECFhwBAggAAaMPAQIUHAICCQABAgMcDQIEHAECCgABow8UAgGjDwoAAQ4DAgGjDwt+AaMPBAILAAEOA6MPDQAEow8KAAFnAQ4BZxAAAZYBAQABlgEJAAVnGwAFZxIAAWcDAAFnBQADZxMABWccAANnGAABZx0ABWcbAAVnHAADZwwAAWcDAAFnGwAFZw4AAWcDAAFnCQADZw8ABWccAANnqgMAAaMPAQIRHAECDQABow8BAg8cAgIOABECAaMPDgABow8PAgGjDxAAAqMPBn4Cow8DfgKjDxoAAZYBBAABlgEOAAFnHQAFZxsABWccAANnTQABZwMAAWcbAAVnHAADZ84EAAECEBwCAg0AAaMPAgINHAICAaMPDgAQAgGjDwGWAQ4AAqMPDQIBow8SAAOjDwN+BaMPAX4Bow8VAAGWARcAAWcDAAFnBgABZwMAAWcQAAVnBgAFZwIAAWcOAANnCAAHZxwAA2fRBQABow8BAg8cAgIOAAMCDBwCAgGjDw4AAaMPDwIBow8QAAKjDwwCAaMPEwAMow8BlgEPAAFnAwABZwMAAWcXAAlnAQABZxYAA2cBAAlnGgAIZxkAB2ccAANnsQUAAaMPAgINHAICAaMPDgAGAgMcAwIBHAQCDwACow8NAgKjDxEABKMPAwIDow8BAgKjDxcAA6MPAQ4BlgEBAAGjDxQAAWcDAAFnAwABDgIAAQ4SAApnAQ4BZwEAAQ4SAA1nAQ4BZxIAA2cBAAtnGQAHZxwAA2eyBQABow8KAgMcAwIBow8PAA8CAaMPEAAKow8DAgKjDxEAAQ4DAAEOBQADow8TAAEOAwABDgcAAZYBEgABZwEOAWcBAAFnAQ4BZxgACWcBAAFnFQAOZxMAA2cBAAtnGQAHZxwAA2ezBQACow8EAgGjDwgCAaMPEgAEow8BAAKjDwUCAaMPGgAFow9SAAFnAwABZxkACWcDAAFnEwANZwIAAWcRAANnAQADZwEAB2ccAANn2wUAAqMPAwIdAAOjD3EAAWcDAAFnAwABZxcACWcYAANnAQADZ5MmAA==")
          }]),
          rockSnowLarge1: nC("rockSnowLarge1", {
            x: 36,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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AR0LHBQAAR0KHAEdFAAB3QwBHQkcAdUMFQACHQHVDAccAd0MFQAB3QwDHQYcFwAC3QwBHQYcGQAB3QwFHAEdGgABHQQcAdUMGgACHQIcAdUMAd0MGgAB3QwBHQEcAdUMAR0SABMcBh0GHAEAExwE3QwCHQYcAQATHAQAAt0MBhwBAAEdERwBHQYABhwBAAEdERwBHQYABhwBAAHdDBEcAd0MBgAGHAIAERwHAAYcAgARHAcABhwCABEcBwABHQUcAgABHQ8cAdUMBwABHQUcAgABHQ8cAR0HAAHdDAUcAgAB3QwPHAHdDAgABRwDAA8cCQAFHAMADxwJAAUcAwAPHAkAAR0EHAMAAdUMDRwBHQkAAdUMBBwDAAEdDRwBHQkAAd0MBBwDAAHdDA0cAd0MCgADHAHVDAQADRwLAAIcAh0EAA0cCwACHAEdAd0MBAABHQwcCwABHAEdAd0MBQABHQwcCwACHQYAAd0MDBwLAAEdAd0MBwAMHAsAAd0MCAABHQocAR0UAAEdChwBHRQAAd0MAR0JHAHdDBUAAdUMCRwWAAHdDAEdBxwBHRcAAh0GHAEdFwAB3QwBHQYcAd0MGAAB3QwB1QwEHAEdEgATHAMdAdUMAh0GHAEAExwF3QwB1QwGHAEAExwFAAHdDAYcAQATHAYABhwBAAEdERwBHQYABhwBAAHVDBEcAR0GAAYcAQAB3QwRHAHdDAYABhwCABEcBwABHQUcAgARHAcAAR0FHAIAERwHAAHdDAUcAgARHAgABRwCAAEdDxwB1QwIAAUcAgAB1QwPHAEdCAAFHAIAAd0MDxwB3QwIAAUcAwAPHAkAAdUMAxwBHQMADxwJAAEdAxwBHQMAAR0NHAHVDAkAAd0MAxwB3QwDAAEdDRwB1QwKAAMcBAAB3QwNHAHdDAoAAdUMARwB1QwFAA0cCwABHQHVDAEdBQANHAsAAd0MAR0B3QwFAAEdDBwMAAHdDAYAAR0MHBMAAd0MDBwUAAscAR0UAAEdChwBHRQAAR0KHAHdDBQAAd0MAR0JHBYAAR0IHAHVDBYAAd0MAdUMBxwBHRcAAdUMBhwBHQHdDBcAAd0MBhwBHRIAExwB3QwBHQLVDAIdBhwBABMcAQAE3QwBHQYcAQATHAUAAd0MAR0FHAEAExwGAAEdBRwBABMcBgAB3QwFHAEAAR0RHAEdBwAFHAEAAR0RHAEdBwAFHAEAAd0MERwB3QwHAAUcAgARHAgABRwCABEcCAAFHAIAAR0QHAgAAR0DHAEdAgABHQ8cAR0IAAEdAxwBHQIAAd0MDxwBHQgAAd0MAxwB3QwDAA8cAd0MCQADHAQADxwKAAHVDAEcAR0EAA8cCgABHQEcAdUMBAAPHAoAAd0MAdUMAd0MBAABHQ0cAR0LAAEdBQABHQ0cAR0LAAHdDAUAAd0MDRwB3QwSAA0cEwANHBMAAR0LHAEdEwABHQscAR0TAAHdDAEdChwB3QwUAAEdChwVAAHdDAocFgABHQkcFgABHQgcAR0WAAHdDAgcAR0XAAccAR0B3QwXAAHVDAYcAR0SABMcAR0B3QwCHQHVDAEdBhwBABMcAd0MAQAE3QwBHQUcAQATHAYAAh0DHAEdAQATHAYAAd0MAR0DHAEdAQABHREcAR0HAAHdDAMcAd0MAQAB1QwRHAEdCAADHAIAAd0MERwB3QwIAAMcAwARHAkAAR0BHAEdAwARHAkAAx0DAAEdEBwJAAHdDAEdAd0MAwABHRAcCgAB3QwEAAHdDA8cAR0QAA8cAR0QAA8cAd0MEAAPHBEADxwRAAEdDRwB1QwRAAEdDRwB1QwRAAHdDA0cAd0MEgABHQwcEwABHQwcEwAB3QwLHAEdFAALHAEdFAAB1QwKHAHdDBQAAdUMChwVAAHdDAEdCBwBHRYAAR0IHAHVDBYAAd0MCBwB3QwXAAgcGAAHHAEdGAABHQYcAR0YAAEdBRwBHQHdDBIAAR0SHAcdBRwBAAHdDBIcAh0E3QwFHQEcAgASHALdDAQAAd0MAx0B1QwBHQIAERwB1QwHAATdDAEdAgARHAEdCwAB3QwCABEcAd0MDgARHA8AERwPAAEdEBwPAAEdDxwBHQ8AAd0MDxwBHRAADxwB3QwQAAEdDhwRAAEdDhwRAAHdDA4cEgANHAEdEgANHAEdEgAB1QwMHAHdDBIAAR0MHBMAAd0MDBwUAAscAR0UAAscAR0UAAIdCRwB3QwUAAIdCRwVAALdDAgcAR0XAAgcAR0XAAEdBxwB3QwXAAEdBxwYAAHdDAYcAR0ZAAYcAR0ZAAUcAR0B3QwZAAEdBBwBHRMAAd0MFBwFHQHVDAQcAgAUHAXdDAEdBBwCABIcAR0B1QwFAAHdDAEdAxwCABIcAR0B1QwGAAEdAxwCABIcAt0MBgAB3QwDHAIAAR0RHAkAAxwCAAHVDBEcCQADHAIAAd0MERwJAAMcAwAPHAHVDAEcCQABHQIcAwABHQ4cAdUMARwJAAEdAhwDAAEdDhwB3QwBHAkAAd0MAh0DAAHdDA4cAQABHQoAAh0EAA4cAQAB1QwKAALdDAQADRwB1QwBAAHdDBAAAR0MHAEdEgABHQwcAd0MEgAB3QwMHBQADBwUAAscAR0UAAMdCBwBHRQAAx0IHAHdDBQAA90MCBwYAAccAR0YAAccAR0YAAEdBhwB3QwYAAEdBhwZAAHdDAUcAR0aAAUcAR0aAAQcAdUMAd0MGgAEHAHVDBsAAR0CHAEdAd0MGwABHQEcAh0VABQcAdUMBR0EHAIAFBwBHQXdDAQcAgAUHAHdDAUABBwCAAEdEhwBHQYABBwCAAEdEhwB1QwGAAQcAgAB3QwBHQ4cAR0CHAHdDAYABBwDAAEdDhwBHQIcBwABHQMcAwAB3QwOHAHdDAIcBwABHQMcBAAOHAEAAhwHAAHdDAMcBAABHQ0cAQACHAgAAxwEAAIdDBwBAAEcAR0IAAEdARwBHQQAAd0MAdUMCxwBHQEAARwBHQgAAR0BHAHVDAUAAd0MCxwBHQEAARwB3QwIAAHdDAHVDAHdDAYACxwB3QwBAAEcCgABHQcACxwCAAEcCgAB3QwHAAscAgABHBIAChwBHQIAAdUMEgABHQkcAdUMAgABHRIAAh0IHAHdDAIAAd0MEgAB3QwB1QwBHQccFwAB3QwBHQYcAdUMGAAB3QwBHQUcAR0ZAAEdBRwB3QwZAAHdDAQcAR0bAAQcAR0bAAMcAR0B3QwbAAEdAhwB1QwcAAEdARwBHQHdDBwAAd0MARwBHR4AAR0B3QweAAEdHwAB3QwWAAHVDBQcBB0B1QwEHAIAAR0THAIdBN0MBBwCAAHdDBMcAR0B3QwEAAQcAwATHAHdDAUABBwDAAEdEhwGAAQcAwABHRIcBgAEHAMAAd0MEhwGAAQcBAAB1QwMHAEdAxwB1QwGAAEdAxwEAAEdDBwB1QwDHAHVDAYAAR0DHAQAAd0MAR0LHAHdDAMcAd0MBgAB3QwDHAUAAR0LHAEAAxwIAAMcBQAB3QwLHAEAAxwIAAMcBgABHQkcAR0BAAMcCAABHQEcAdUMBgACHQgcAR0BAAMcCAABHQEcAR0GAAHdDAHVDAgcAd0MAQACHAEdCAAB3QwBHQHdDAcAAd0MCBwCAAIcAR0JAAEdCQAHHAEdAgACHAHdDAkAAd0MCQABHQYcAR0CAAIcFAAB1QwBHQUcAd0MAgACHBQAAd0MAh0EHAMAARwBHRUAAd0MAR0DHAEdAwABHAEdFgAB3QwDHAEdAwABHAHdDBcAAx0B3QwDAAEcGAABHQLVDAQAAR0YAAPdDAQAAR0fAAHdDM8BAAHdDBUcAdUMAx0EHAMAAR0SHAEdAdUMAR0C3QwBHQQcAwABHRIcAh0B3QwCAAHdDAQcAwAB3QwNHAEdBBwC3QwEAAQcBAABHQwcAR0EHAYABBwEAAHVDAwcAd0MBBwGAAEdAxwEAAHdDAwcAQAEHAYAAR0DHAUAAR0LHAEABBwGAAHdDAMcBQABHQocAR0BAAMcAR0HAAMcBQAB3QwKHAEdAQADHAEdBwADHAYAAR0JHAHdDAEAAxwB3QwHAAHVDAEcAR0GAAHVDAkcAgADHAgAAR0BHAEdBgAB3QwBHQccAR0CAAMcCAAB3QwBHQHdDAcAAR0HHAEdAgADHAkAAR0IAAHdDAccAd0MAgADHAkAAd0MCQABHQYcAwADHBMAAR0FHAHVDAMAAhwB1QwTAAHdDAHVDAQcAR0DAAIcAdUMFAABHQHVDAIcAR0B3QwDAAIcAd0MFAAB3QwB1QwCHAEdBAACHBYAAd0MAh0B3QwEAAEcAR0XAAIdBQABHAEdFwAC3QwFAAEcAd0MHgABHR8AAR0fAAHdDNABAAHdDBUcBB0DHAQAAR0SHAIdAt0MAh0DHAQAAR0RHAMdAgAC3QwDHAQAAd0MCxwB1QwFHAEdAt0MBAADHAUAAR0KHAEdBRwB3QwGAAMcBQABHQocAd0MBRwHAAEdAhwFAAHdDAocAQAFHAcAAR0BHAEdBgAJHAIdBRwHAAHdDAIdBgABHQgcAh0EHAEdCAABHQHdDAYAAR0IHALdDAQcAR0IAAHdDAcAAd0MAR0HHAIABBwB3QwRAAEdBhwBHQIABBwSAAHdDAEdBRwBHQIABBwTAAEdBBwB1QwB3QwCAAQcEwAB3QwB1QwDHAEdAwADHAEdFAABHQIcAR0B3QwDAAMcAR0UAAHdDAMdBAADHAHdDBUAAh0B3QwEAAMcFgAC3QwFAAMcHQACHAEdHQABHQHVDAEdHQACHQHdDB0AAt0MsgIAFxwCAAIcBQAXHAIAAR0BHAUAAR0WHAIAAh0FAAEdFRwBHQIAAd0MAR0FAAHdDBUcAR0DAAHdDAYAAdUMFBwB3QwKAAEdDxwB1QwDHAEdCwAB3QwBHQYcAh0FHAHVDAEdAhwCHQwAAR0FHAEdAdUMAR0FHAEdAd0MAtUMAR0B3QwMAAHdDAEdAxwC1QwC3QwFHAHdDAEAAh0B3QwOAAEdAxwBHQHdDAIABBwBHQIAAt0MDwAB3QwB1QwCHQHdDAMAAR0DHAEdFAADHQQAAR0DHAHdDBQAA90MBAAB3QwDHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MswMAAR0OHAEABxwB1QwCHAYAAd0MFhwB3QwCHAcAAR0VHAEAAhwHAAHVDAEdExwBHQEAAh0HAAHdDAIdARwEHQ0cAR0BAAIdCAAB3QwDHQLVDAIdDBwB3QwBAALdDAkAAd0MAR0E3QwBHQwcDgAB3QwEAAHdDAEdBBwB1QwGHBQAAR0C1QwEHQUcFAAB3QwBHQLVDAEdAd0MAdUMBRwVAATdDAEAAd0MBRwbAAUcGwAB1QwEHBsAAR0EHBsAAd0MBBwcAAQcHAAEHBwAAR0CHAEdHAABHQIcAR0cAAHdDAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AARwfAAEcHwABHR8AAR0fAAHdDKsBAAEdGRwGAAEdGRwGAAHdDAHVDBgcBwADHRMcAR0CHAcAAd0MAx0B1QwCHQ8cAdUMAhwIAALdDAEdAtUMAR0B1QwOHAHdDAIcCgAE3QwBHQHVDAwcAR0BAAIcDgAB3QwB1QwMHAEdAQABHQEcDwAB3QwEHAIdAdUMBRwB3QwBAAEdARwQAAEdAxwDHQUcAgAB3QwBHRAAAR0DHAPdDAUcAwAB1QwQAAHdDAMcAwAFHAMAAd0MEQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwBHQHdDAMABRwWAAEdBAAFHBYAAd0MBAAFHBsAAR0EHBsAAdUMBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwB1QwcAAEdAhwBHRwAAd0MAR0BHAHdDB0AAR0BHB4AAd0MARwfAAEdHwABHR8AAd0MSAAB3QwcHAQAHBwEAAQcAR0XHAQABBwCHRYcBAADHAEdAd0MAdUMAR0VHAQAAR0BHALVDAEAAd0MAdUMEhwBHQIcBAABHQEcAR0B3QwCAAHdDAMcAdUMAR0NHAEdAhwEAAHdDAEdAd0MBAABHQEcAdUMAh0FHAEdBhwBHQHdDAIcBQAB1QwFAAEdARwB1QwC3QwFHAEdBhwBHQEAAhwFAAHdDAUAAd0MAR0B3QwCAAUcAd0MBhwB3QwBAAHVDAEcDAABHQMABRwBAAEdBRwCAALVDAwAAd0MAwAFHAEAAR0FHAIAAd0MAR0QAAEdAxwBHQEAAd0MBRwDAAHdDBAAAR0DHAEdAgAFHBQAAd0MAxwB3QwCAAUcFQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwB1QwB3QwDAAUcFgABHQQABRwWAAHdDAQAAR0DHAHVDBsAAdUMAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MiQEAHRwDAB0cAwAFHAIdFhwDAAUcAdUMAR0THAHVDAIcAwAFHALdDAEdEhwB1QwCHAMAAR0DHAEdAgABHRIcAd0MAhwDAAEdAxwBHQIAAd0MAxwCHQUcAR0GHAHVDAEAAhwDAAHdDAMcAd0MAwADHALVDAUcAR0GHAHVDAEAAR0BHAQAAxwEAAMcAt0MBRwB3QwBHQUcAd0MAQABHQEcBAADHAQAAR0BHAEdAgAFHAEAAR0FHAIAAd0MAdUMBAAB1QwBHAEdBAADHQIABRwBAAHdDAUcAwABHQQAAR0BHAEdBAAB3QwBHQHdDAIABRwCAAUcAwAB3QwEAAHdDAEdAd0MBQAB3QwDAAUcAgAFHAkAAR0KAAEdAxwB1QwCAAUcCQAB3QwKAAEdAxwBHQIABRwUAAHdDAMcAd0MAgAFHBUAAxwDAAUcFQABHQEcAdUMAwABHQMcAR0VAAMdAwAB1QwDHAHVDBUAAd0MAR0B3QwDAAHdDAMcAd0MFgAB3QwFAAMcHQADHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MqQEAHRwDAB0cAwAFHAEdAdUMFhwDAAUcAdUMAR0THAIdARwDAAUcAt0MAR0DHAEdDRwEHQMABRwCAAEdAxwBHQYcAh0FHAEdAt0MAdUMAwAFHAIAAd0MAxwB3QwBHQUcAh0FHAHdDAIAAd0MAwABHQMcAR0DAAMcAQABHQUcAt0MBRwHAAHVDAMcAdUMAwABHQEcAR0BAAHdDAUcAgAFHAcAAd0MAxwB3QwDAAMdAgAFHAIABRwIAAMcBAAB3QwB1QwB3QwCAAUcAgAFHAgAAxwFAAHdDAMABRwCAAQcAR0IAAEdAhwJAAEdAxwB1QwCAAEdAxwB1QwIAAHVDAIcCQAB1QwDHAHVDAIAAR0DHAHdDAgAAd0MARwBHQkAAd0MAxwB3QwCAAHdDAMcCgABHAHVDAoAAdUMARwBHQQAAxwKAAEdAd0MCgABHQEcAR0EAAMcCgAB1QwLAAHdDAEdAd0MBAABHQEcAR0KAAHdDAwAAR0FAAEdARwBHRcAAd0MBQAB3QwBHQHdDB4AAR0fAAHdDMkCAB0cAwAdHAMABhwBHRQcAR0B1QwDAAUcAx0DHAHVDAEdDBwB1QwDHQMABRwBHQHdDAHVDAEdAdUMAx0FHAEdAdUMBBwB1QwCHQLdDAMAAR0DHAEdAd0MAQAB3QwC1QwBHQLdDAUcAx0DHAEdAt0MBQABHQMcAR0DAAPdDAIABRwC3QwBHQMcAd0MBwAB3QwDHAHdDAgABRwCAAHdDAMcCQADHAkAAR0DHAEdAwAB1QwBHAEdCQADHAkAAR0DHAEdAwABHQEcAdUMCQAC1QwBHAkAAd0MAxwB3QwDAAHdDAEdAd0MCQAC1QwBHAoAAxwFAAEdCgAC3QwBHQoAAdUMARwBHQUAAd0MDAAB1QwKAAHVDAIdEgAB3QwKAAHdDAEdAd0MHgAB3QyQBAAB3QwGHAIAFBwEAAYcAR0BAAEdCxwBHQccBAAFHAIdAdUMAx0B1QwHHAEdAtUMBhwEAAQcAh0D3QwE1QwEHAMdAd0MAdUMBRwBHQQABBwB1QwB3QwDAAPdDAEdBBwCHQHdDAEAAd0MAh0DHAEdBAAB1QwDHAHdDAcAAd0MAR0BHAIdAt0MAwAB1QwBHQIcAdUMAd0MBAAB1QwCHAHVDAkABB0FAALdDAEdARwBHQUAAd0MAdUMARwBHQkAAd0MAdUMAt0MBwACHQHdDAYAAR0BHAHdDAoAAd0MCQAB3QwBHQcAAd0MARwWAAHdDAgAAR0fAAEdHwAB3Qz+BAAFHAEdDRwBHQccBQAFHAHdDAUcAR0B1QwBHQUcAR0HHAUABRwBAAQcAR0B1QwCHQHVDAIcAh0B3QwHHAUABBwBHQEAAxwB1QwBHQPdDAIdAdUMAh0BAAEdBhwFAAEdAxwBHQEAAxwBHQHdDAMAAd0MAdUMAR0C3QwBAAEdBhwFAAEdAxwB3QwBAAMcAd0MBQAC3QwDAAHdDAYcBQAB3QwDHAIAAdUMARwBHQwABhwGAAHVDAEcAR0CAAMdDAAB1QwFHAYAAR0BHAEdAgAB3QwB1QwB3QwMAAHVDAUcBgAB3QwB1QwB3QwDAAHdDA0AAd0MBRwHAAEdEwAFHAcAAd0MEwAFHBsAAR0DHAEdGwABHQMcAdUMGwAB3QwBHQEcAR0B3QwcAAMdHQAB3QwBHQHdDB4AAd0MxwMACxwCHQ4cBQAKHAEdAdUMAx0MHAUAChwB1QwC3QwB1QwBHQwcBQAKHAHdDAIAAt0MAR0LHAUAAR0DHAEdBRwFAAEdCxwFAAEdAxwB1QwFHAUAAd0MAR0KHAUAAd0MAxwB3QwB1QwDHAEdBgABHQocBgADHAEAAR0DHAHVDAYAAd0MAR0CHAEdBhwGAAMcAQAB3QwDHAHdDAcAAh0BHAEdBhwGAAEdARwBHQIAAxwIAAHdDAHVDAEdAd0MBhwGAAMdAgABHQEcAR0JAAHdDAEdAQAGHAYAAd0MAR0B3QwCAAEdARwBHQoAAd0MAQAGHAcAAd0MAwAB3QwBHQHdDAwABhwMAAEdDQABHQUcDAAB3QwNAAHVDAUcGgAB3QwFHBsABRwbAAUcGwABHQMcAR0bAAHVDAMcAdUMGwAB3QwBHQEcAR0B3QwcAAEdAdUMAR0dAAHdDAHVDAHdDB4AAd0MhwIACxwDHQ0cBQAKHAEdAdUMAh0B1QwMHAUAChwBHQPdDAEdDBwFAAEdCRwB3QwDAAHdDAwcBQAB1QwDHAHVDAUcBQAB1QwLHAUAAd0MAxwB1QwFHAUAAR0LHAYAAxwB3QwFHAUAAd0MCxwGAAEdARwBHQEAAdUMAxwBHQYACxwGAAMdAQABHQMcAR0GAAscBgAB3QwB1QwB3QwBAAHdDAMcAd0MBgALHAcAAd0MAwADHAcAAdUMChwLAAEdAhwHAAEdChwLAAEdARwBHQcAAd0MAhwCHQYcCwAB3QwCHQgAAhwB1QwBHQYcDAABHQHdDAgAAR0BHALdDAYcDAAB3QwJAAEdARwCAAYcFgAB3QwBHQIABhwXAAEdAgAGHBcAAd0MAgABHQUcGgABHQUcGgAB3QwEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAR0BHAEdHQACHQHVDB0AAd0MAR0B3QweAAHdDGYAAd0MAdUMChwCHQHVDAEdDBwFAAHdDAMcAR0FHAIdAdUMAd0MAdUMDBwGAAMcAR0FHAEdAt0MAQAB3QwMHAYAAR0BHAEdAd0MBRwB3QwEAAwcBgADHQEABRwFAAwcBgAB3QwBHQHdDAEAAR0DHAEdBQAMHAcAAd0MAgABHQMcAdUMBQAEHAEdBxwKAAHdDAMcAd0MBQABHQMcAR0HHAsAAxwGAAEdAxwB3QwHHAsAAR0CHAYAAd0MAxwBAAccCwABHQEcAR0HAAscCwAB3QwCHQcACxwMAAHVDAHdDAcACxwMAAHdDAgAAxwBHQccFQAB1QwCHAIdBhwVAAEdAhwB3QwBHQYcFQAB3QwCHAEAAd0MBhwWAAIcAgAGHBYAAhwCAAYcFgABHQEcAgAGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwB1QwbAAHVDAMcAd0MGwAB3QwBHQEcAR0dAALVDAEdHQAB3QwBHQHdDB4AAd0MJgAC3QwBAAPdDAEdBxwBHQHVDAwcCgABHQYcAR0C3QwMHAoAAd0MBhwBHQIADBwLAAYcAd0MAgAMHAsABhwDAAwcCwABHQEcAR0CHAEdAwAMHAsAAR0BHAHVDAIcAR0DAAwcCwAB3QwBHQHdDAIdAd0MAwAMHAwAAR0BAAIdBAABHQscDAAB3QwBAALdDAQAAR0LHBQAAd0MCxwVAAMcAR0HHBUAAxwBHQccFQADHAHdDAccFQADHAEABxwVAAMcAQABHQYcFQABHQIcAQABHQYcFQABHQIcAQAB3QwGHBUAAd0MAhwCAAYcFgACHAIABhwWAAEdARwCAAYcFgAB1QwBHAIAAdUMBRwWAAHdDAEcAgABHQUcFwABHQIAAd0MBRwXAAHVDAMABRwXAAHdDAMABBwBHRsAAR0DHAHVDBsAAR0DHAHdDBsAAd0MAR0BHAEdHQADHR0AAd0MAR0B3QweAAHdDAMAAt0MAR0DHAEdAwABHQYcAt0MDBwDAAHdDAMcAd0MAwAB3QwGHAIADBwEAAMcBQABHQUcAgAMHAQAAxwFAAEdBRwCAAwcBAADHAUAAd0MBRwCAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAAB3QwB1QwB3QwGAAHdDAMcAd0MAgABHQscBQABHQgAAxwDAAEdCxwFAAHdDAgAAxwDAAHdDAscDgABHQEcAR0EAAMcAR0HHA4AAR0BHAEdBAADHAEdBxwOAAHdDAEdAd0MBAADHAHdDAccDwABHQUAAxwBAAccDwAB3QwFAAEdAhwBAAccFQAB1QwCHAEABxwVAAHdDAIcAQAHHBYAAhwBAAEdBhwWAAIcAQABHQYcFgABHQEcAQAB3QwGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwBHRsAAR0DHAHdDBsAAd0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MIgAC3QwB1QwFHAMAAR0GHALdDAwcAgAB3QwFHAMAAdUMBhwCAAwcAwAFHAMAAd0MAR0FHAIAAR0LHAMABRwEAAHVDAUcAgABHQscAwAFHAQAAd0MBRwCAAHdDAMcAR0HHAMAAdUMAxwBHQUABRwDAAMcAdUMBxwDAAEdAxwBHQUABRwDAAMcAd0MBxwDAAHdDAMcAd0MBQAEHAEdAwADHAEABxwEAAMcBgAEHAHVDAMAAxwBAAccBAADHAYABBwB3QwDAAMcAQAHHAQAAdUMARwBHQYAAR0DHAQAAR0CHAEABxwEAAEdARwBHQYAAR0DHAQAAR0CHAEABxwEAAHdDAEcAd0MBgAB3QwBHQEcAR0EAAHdDAIcAQAHHAUAAR0IAAEdARwBHQUAAhwBAAccBQABHQgAAd0MAR0B3QwFAAEdARwBAAccBQAB3QwJAAEdBgABHQEcAQAHHA8AAd0MBgAB3QwBHQEAAR0GHBcAAR0BAAEdBhwXAAHdDAEAAd0MAR0FHBoAAR0EHAEdGgAB3QwEHAHVDBsABBwB3QwbAAEdAxwcAAEdAxwcAAHdDAIcAR0dAAMdHQACHQHdDB0AAt0MggEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("gCgAARwfAAEcHwAB1QwfAAEdHwAB3Qz/BgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8FAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB3QzfBQABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAR0dAAEcAdUMAR0dAAEdAdUMAd0MHQABHQHdDB4AAd0M/wYAAhwBHQHdDBwAAhwB1QwdAAHVDAEdAd0MHQACHR4AAt0M/gYAAhwBHQHdDBwAARwBHQHVDB0AAh0B3QwdAAEdAd0MHgAB3Qz/BgABHAEdAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8EAAEcAdUMAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/BAACHAEdAd0MHAABHAIdHQABHAEdAd0MHQABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MvwUAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAEdAd0MHgAB3QzfBgACHAEdAd0MHAABHAIdHQAB1QwBHQHdDB0AAdUMAd0MHgAB3Qz/BgACHAHdDB0AARwBHR4AAR0B1QweAAEdAd0MHgAB3Qz/BgABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M3wUAAhwB3QwdAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MnwUAARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8GAAEdHwAB1QwfAAHdDL8HAAEcAd0MHgAB1QwfAAEdHwAB3QyfBwABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAdUMHwAB3Qz/BQACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwAB1QwfAAHdDJ8EAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3QyfAwADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDP8CAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAHVDB0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwB1QweAAEcAd0MHgABHB8AAR0fAAEdHwAB3QzfAgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAHVDB0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB1QwfAAEdHwAB3QyfAgADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3Qz/AQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0MHQABHQHdDB4AAd0MnAYAAd0MAdUMBBwBHRoAAh0CHAEdAd0MGgAB3QwCHQEcAR0cAAHdDALVDAHdDB0AAd0MAR0fAAHdDNwGAAMdARwBHQHdDBoAAd0MAx0B1QwcAALdDAEdAd0MHgAB3QydBwAB3QwCHQHdDB0AAR0B3QweAAHdDLWfAQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB3QwGHAMAAdUMAxwGAAHVDAEdAhwGAAHdDAEdAQAGHAMAAdUMAxwGAAHdDAEdARwBHQcAAd0MAQAGHAMAAd0MAR0BHAEdBwAB3QwCHQkABhwEAAEdARwBHQgAAR0B3QwJAAYcBAAB3QwBHQHdDAgAAd0MCgAGHAUAAdUMFAAGHAUAAd0MFAAGHBoABhwaAAIdBBwaAAEdAdUMBBwaAALdDAEdARwBHQEcHAADHQEcHAAB3QwBHQHdDAHVDB0AAd0MAQAB1QwfAAHdDOIBAAHdDAUcAd0MAQAB3QwB1QwGHAcAAR0GHAMABRwDAAIdBRwHAAHVDAYcAwAFHAMAAd0MAR0EHAEdBwAB3QwGHAMABRwEAAHdDAQcAR0IAAYcAwAFHAUAAdUMAxwB3QwIAAYcAwAEHAEdBQABHQMcCQAGHAMABBwB1QwFAAHdDAMcCQAGHAMABBwB3QwGAAMcCQABHQUcAwAEHAcAAxwJAAEdBRwDAAEdAxwHAAIcAR0JAAHdDAUcAwABHQIcAR0HAAHVDAIdCgAFHAMAAd0MAhwBHQcAAh0B3QwKAAUcBAABHAEdAd0MBwAC3QwLAAUcBAABHAEdFQAFHAQAARwB3QwVAAUcBAABHRYABRwEAAHVDBYAAdUMBBwEAAHdDBYAAR0BHAHVDAIcGwAB3QwCHQIcHAABHQHdDAIcHAAB3QwBAAEdARweAAHVDAEdHgAB3QwBHR8AAd0MggIAAd0MBRwB3QwBAALdDAMdAd0MCgAB3QwFHAMAAR0DHAEdBAADHQwABRwDAAEdAxwBHQQAA90MDAAFHAMAAd0MAxwB3QwTAAUcBAADHBQAAR0EHAQAAxwUAAHVDAQcBAADHBQAAd0MBBwEAAMcFQABHQMcBAACHAEdFQABHQMcBAACHAEdFQAB3QwDHQQAAhwB3QwWAAMdBAABHAEdFwAD3QwEAAIdHgABHQHdDB4AAd0MvgQAAt0MAR0B1QwBHQMAA90MFwAB3QwC1QweAALdDLjnAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("AxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AARwB1QweAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M/wEAAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwAB1QwfAAHVDB8AAd0MnwUAARwfAAEdHwAB1QwfAAHdDJ/vAQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }]),
          rockSnowLarge2: nC("rockSnowLarge2", {
            x: 36,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwEAAccAd0MBAAB3QwDHAYAAR0FHAQAAR0GHAYAAxwGAAHdDAUcBAABHQYcBgADHAcABRwEAAHdDAUcAR0GAAMcBwAEHAEdBQADHAEdARwB1QwGAAHVDAIcBwAEHAEdBQABHQEcAh0BHAHdDAYAAdUMAhwHAAQcAd0MBQADHQHdDAEdBwAB3QwCHAcAAR0DHAYAAfoJAR0B3QwBAAEdCAACHAcAAR0DHAcAAd0MAgAB+gkIAAIcBwAB+gkBHQEcAR0TAAEdARwIAAMdEwAB1QwBHQgAAd0MAR0B3QwTAAHdDAEdCQAB3QwVAAHdDOYEAAHdDAUcAwAIHAHdDAQAAd0MAxwHAAUcAwAB1QwHHAYAAxwHAAUcAwABHQccBgADHAcABRwDAAHdDAccBgADHAcABRwEAAccBgADHAcABRwEAAccBgADHAcAAdUMAxwBHQQABhwBHQYAAR0CHAcAAR0DHAHVDAQAAR0DHAMdBgABHQIcBwAB3QwDHAHdDAQAAR0DHAIdAd0MBgAB3QwCHAgAAxwFAAHdDAMcAt0MCAACHAgAAdUMARwBHQYAAxwKAAEdARwIAAEdARwBHQYAAxwKAAEdARwIAAHdDAEdAd0MBgADHAoAAd0MAR0JAAHVDAcAAxwLAAEdCQAB+gkHAAMcCwAB3QwRAAMcCwAB3gwRAAMcCwAB3gwRAAIcAR0LAAHeDBEAARwCHR0AARwBHQH6CR0AAR0B3QweAAEdHwAB+gmvAgAB3QwFAAUcAwAIHAHdDAUAAxwHAAUcAwAIHAYAAxwHAAUcAwAIHAYAAxwHAAUcAwAHHAEdBgADHAcAAR0DHAEdAwAHHAEdBgABHQIcBwABHQMcAR0DAAHVDAUcAR0B3QwGAAEdAhwHAAHdDAMcAd0MAwABHQUcAR0HAAHdDAIcCAADHAQAAd0MBRwB3QwIAAIcCAADHAUABRwJAAIcCAABHQEcAR0FAAUcCQABHQEcCAACHQHVDAUABRwJAAIdCAAB3QwBHQHdDAUAAR0BHAEtAhwJAAHdDAEdCQAB3QwGAAEdARwBLQIcCgAB3QwQAAHdDAEcAS0CHBwAAxwBHRwAAxwBHRwAARwBHQHVDAHdDBwAAx0dAAHVDALdDB0AAd0MjgMAAR0BHAEdAd0MAwABHQMcAR0BAALdDAccAd0MBgABHQIcAdUMARwB1QwEAAHdDAMcAd0MAwAHHAcAAd0MAhwB3QwBHQHdDAUAAxwEAAccCAACHAEAAR0GAAMcBAAHHAgAAhwBAAH6CQYAAdUMARwBHQQABxwIAAEdARwIAAEdARwBHQQABxwIAAEdARwIAAHdDAEdAd0MBAABHQUcAR0IAAHdDAHVDAkAAR0FAAEdBRwBHQkAAR0JAAHdDAUAAd0MBRwB3QwJAAHdDBAABRwbAAUcGwAFHBsAAR0DHAHVDBsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAHVDAEcAdUMHQAC1QwBHR0AAd0MAR0B3QweAAHdDI0DAAUcAR0DAAHdDAEAAd0MAR0BHAEdBxwCAAH6CQEAAd0MBAAB+gkFHAHdDAYAAh0B1QwHHAoAAR0EHAcAAd0MAdUMAd0MBxwKAAEdBBwIAAHdDAEABxwKAAHdDAEcAR0BHAEdCgAHHAsAAh0BHAHVDAoAAR0FHAHVDAsAAR0B3QwBHQH6CQoAAR0FHAHVDAsAAd0MAQAB1QwLAAHdDAUcAd0MDQAB3QwMAAUcGwAFHBsABRwbAAHVDAMcAR0bAAEdAxwB1QwbAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAR0B+gkeAAHdDK0DAAEdBRwDAA0cAgAB3QwB1QwBHAEdBAABHQUcAwAFHAIdBRwBHQMAAdUMARwB1QwEAAH6CQUcAwAFHAIdBRwB1QwDAAHdDAEdAd0MBQAFHAMAAR0DHAEdAt0MBRwB3QwEAAEdBgABHQMcAR0DAAEdAxwBHQIABRwFAAHdDAYAAdUMAxwB1QwDAAHdDAMcAd0MAgAFHAwAAd0MAxwB3QwEAAMcAwAFHA0AAxwFAAMcAwAB1QwDHAEdDQADHAUAAxwDAAEdAxwBHQ0AAR0BHAEdBQADHAMAAd0MAxwB3QwNAAEdARwBHQUAAR0CHAQAAxwOAAH6CQEdAd0MBQABHQIcBAABHQEcAdUMDwABHQYAAd0MAhwEAAMdDwAB3QwHAAIcBAAB3QwBHQHdDBcAAhwFAAHdDBgAAhweAAIcHgACHB4AAR0BHB4AAR0BHB4AAd0MAR0fAAEdHwAB+gmzAgAB3QwFHAHdDAEABxwBAAUcAfoJAQAB1QwEHAHdDAIcAdUMAQAFHAIABxwBAAEdAxwBHQIAAh0DHAEAAR0C1QwBAAUcAgAHHAEAAR0DHAEdAgAB3QwB1QwCHAEdAQAB1QwBHQHdDAEABRwCAAEdBRwBHQEAAd0MAxwB+gkDAAHdDAIcAR0BAALdDAIABRwCAAEdBRwBHQIAAxwFAAIdAd0MBQAFHAIAAd0MBRwB3QwCAAHVDAEcAR0FAAEdAdUMBgAB1QwDHAEdAwAFHAMAAx0FAALdDAYAAR0DHAEdAwAFHAMAAd0MAdUMAd0MDQAB+gkDHAHdDAMABRwEAAHdDA8AAxwEAAUcFAADHAQABRwUAAMcBAAFHBQAAxwEAAHVDAMcAR0UAAEdARwBHQQAAR0DHAEdFAABHQEcAR0EAAHdDAMcAd0MFAAB3QwBHAHdDAUAAxwWAAEcBgADHBYAAdUMBgADHBYAAR0GAAMcFgAB3QwGAAEdAhwdAAIdARwdAAHdDAHVDAEcHgAB3QwBHB8AAR0fAAEdHwAB3QzUAQAFHAIABxwDAAHdDAH6CQIAAd0MCRwBAAUcAgAHHAgAAh0GHAHVDAEABRwCAAccCAACHQYcAdUMAQAFHAIABxwIAALdDAYcAd0MAQABHQMcAR0CAAccCgAGHAIAAR0DHAEdAgAHHAoAAR0BHAEdAhwB1QwCAAHdDAMcAd0MAgAHHAoAAdUMAx0BHAEdAwADHAMABxwKAAHdDAEdAd0MAR0B1QwB3QwDAAMcAwAHHAsAAd0MAQAB3QwBHQQAAxwDAAEdBRwB1QwOAAHdDAQAAxwDAAEdBRwBHRMAAxwDAAHdDAUcAd0MEwADHAQABRwUAAMcBAAFHBQAAR0BHAEdBAAFHBQAAR0BHAEdBAAFHBQAAd0MAR0B3QwEAAUcFQABHQUAAdUMBBwVAAHdDAUAAR0EHBUAAd4MBQAB3QwEHBUAAd4MBgAEHBUAAd4MBgADHAEdHAADHAEdHAABHQEcAdUMAd0MHAABHQEcAR0dAAHdDAHVDAHdDB4AAd0MtgEAAxwDAAccAd0MBwAJHAIAAxwDAAccCAABHQccAR0CAAMcAwAHHAgAAdUMBxwBHQIAAxwDAAccCAAB3QwHHAHdDAIAAR0BHAEdAwAHHAkABhwBHQMAAR0BHAEdAwAHHAkABhwBHQMAAd0MAR0B3QwDAAccCQAFHAEdAd0MBAABHQQABxwJAAHVDAMcAtUMBQAB3QwEAAccCQAB1QwDHAEdAd0MCgAHHAkAAd0MAxwB3QwLAAEdBRwB1QwKAAMcDAABHQUcAR0KAAEdARwBHQwAAd0MBRwB3QwKAAEdAtUMDQAFHAsAAd0MAR0B3QwNAAUcDAAB3QwOAAUcGwAFHBsABRwbAAEdBBwbAAHVDAQcGwAB+gkDHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQAB3QwBHAEdHgABHQHVDB4AAR0B3QweAAH6CXwABxwBAAHdDAYACBwB3QwIAAccCAAHHAEdCQAHHAgABxwBHQkABxwIAAccAd0MCQAHHAgABxwKAAccCAAB1QwFHAEdCgAHHAgAAdUMBRwBHQoABxwIAAHdDAUcAd0MCgAHHAkABRwLAAEdBRwBHQkABRwLAAEdBRwB1QwJAAUcCwAB3QwFHAHdDAkAAR0DHAEdDAAFHAoAAR0DHAHVDAwABRwKAAHdDAMcAd0MDAAFHAsAAxwNAAUcCwAB1QwCHA0ABRwLAAEdAdUMAR0NAAEdBBwLAAHdDAIdDQABHQMcAR0MAALdDA0AAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQEcAdUMHQAB3QwBHQHdDB4AAR0fAAHdDJkBAAH6CQMABhwB1QwCHAQAAd0MBxwB3QwJAAccAR0BHAEdBQAHHAoABxwB3QwCHQUABxwKAAEdBRwBHQEAAR0B3QwFAAccCgAB1QwFHAEdAQAB3QwGAAccCgAB3QwFHAHdDAgABxwLAAUcCQABHQUcAR0LAAUcCQABHQUcAR0LAAUcCQAB3QwFHAHdDAsABRwKAAUcDAAFHAoABRwMAAUcCgAFHAwAAR0DHAHVDAoAAR0DHAHVDAwAAR0DHAEdCgABHQMcAR0MAAHdDAMcAd0MCgAB3QwDHAHdDA0AAxwMAAMcDgADHAwAAR0CHA4AAR0CHAwAAdUMAhwOAAMdDAAB3QwCHA4AAd0MAtUMDQACHA8AAt0MDQABHQEcHgACHR4AAd0MAR0fAAHdDI0CAAscAR0CAAccCwAFHAEdBRwBHQIABxwLAAUcAR0FHAHdDAIABxwLAAEdAxwBHQHdDAUcAwAHHAsAAR0DHAEdAQAFHAMABxwLAAHdDAMcAd0MAQABHQMcAR0DAAEdBRwBHQwAAxwCAAHVDAMcAR0DAAEdBRwBHQwAAxwCAAHdDAMcAd0MAwAB3QwFHAHdDAwAAxwDAAEdARwBHQUABRwNAAHVDAEcAR0DAAMdBQAFHA0AAR0B1QwBHQMAAd0MAR0B3QwFAAUcDQAB3QwBHQHdDAQAAd0MBgABHQQcDgAB3QwMAAEdBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwBHRwAAR0CHAEdHAAB3QwCHAHdDB0AAhweAAIcHgABHQEcHgAB1QwBHB4AAd0MAR0eAAHeDAEdHgAB3gwB+gkeAAHeDKsBAAH6CQIAAd0MDBwBAAccAfoJCwAMHAEAAdUMBRwBHQwAAR0BHAIdBxwBHQEAAR0FHAEdDAABHQEcAh0HHAEdAQAB3QwFHAHdDAwAAd0MAR0C3QwHHAHdDAIABRwOAAHVDAIABxwDAAUcDgAB3QwCAAccAwAFHBEABxwDAAEdBBwRAAccAwABHQQcEQABHQUcAdUMAwAB3QwEHBEAAR0FHAEdBAAEHBEAAd0MBRwB3QwEAAQcEgAFHAUABBwSAAUcBQABHQMcEgAEHAEdBQABHQMcEgAEHAEdBQAB3QwBHQEcAR0SAAQcAd0MBgAB1QwBHAHVDBIAARwB1QwBHAEdBwAB3QwBHAHdDBIAARwBHQHVDAEdCAABHBMAARwB+gkBHQHdDAgAAR0TAAEdAQAB3QwJAAEdEwABHQsAAd0MEwAB+gm6AgABHQscAdUMAQAFHAIAARwKAAEdCxwB1QwBAAHVDAMcAR0CAAEcCgAB3QwBHQocAd0MAQABHQMcAR0CAAEcCwACHQkcAgAB3QwDHAHdDAIAAR0LAAHdDAEdCRwDAAMcAwABHQwAAd0MCRwDAAHVDAEcAdUMAwAB3QwNAAkcAwACHQHVDBEACRwDAAHdDAEdAd0MEQAJHAQAAd0MEgAB1QwHHAEdFwABHQccAdUMFwAB3QwHHAHdDBgABxwZAAccGQAHHBkABxwZAAYcAR0ZAAYcAR0ZAAYcAd0MGQABHQUcGgABHQUcGgAB3QwB1QwDHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAdUMAd0MHgAB3QxyAAHdDAEdAd0MAwAB+gkMHAHdDAEAAfoJAd0MBAABHAUAAR0FAAEdCxwIAAEcBQAB3QwFAAEdCxwIAAEcCwAB3QwLHAgAARwMAAscCAABHAwAAR0JHAEdCAABHAwAAdUMCRwB1QwIAAEcDAAB3QwJHAHdDAgAARwNAAkcCQABHA0ACRwJAAEdDQAJHAkAAR0NAAkcCQAB3QwNAAkcFwAJHBcAAR0HHAHVDBcAAdUMBxwBHRcAAd0MBxwB3QwYAAccGQAHHBkABxwZAAccGQABHQUcAdUMGQAB1QwFHAHVDBkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAEdBBwbAAIdAxwbAAHdDAEdAdUMAhwbAAHeDAHdDAMdHQAB3QwCHRAABRwCAAHdDAwcAR0GAAEcBAAB1QwDHAEdAwAMHAEdBgABHAQAAdUMAxwBHQMACxwBHQHdDAYAARwEAAHdDAMcAd0MAwALHAEdBwABHAUAAxwEAAscAd0MBwABHAUAAR0BHAEdBAALHAgAARwFAAMdBAALHAgAARwFAAHdDAHVDAHdDAQACxwIAAEcBgAB3QwFAAEdCRwBHQgAARwMAAEdCRwBHQgAARwMAAHdDAkcAd0MCAABHQ0ACRwJAAEdDQAJHAkAAd0MDQAJHBcACRwXAAkcFwAJHBcAAR0HHAEdFwABHQccAR0XAAHdDAccAd0MGAAHHBkABxwZAAccGQAHHBkABxwZAAEdBhwZAAEdBhwZAAHdDAYcGgAGHBoABhwaAAEdAxwBHQEcGgAB1QwDHAEdAdUMDgAHHAEAAd0MDRwB3QwDAAH6CQHdDAEcAwABHQUcAR0CAA0cBgABHAMAAR0FHAEdAgAMHAHVDAYAARwDAAHdDAUcAd0MAgAMHAHVDAYAARwEAAUcAwALHAEdAd0MBgABHAQABRwDAAscAdUMBwABHAQABRwDAAscAd0MBwABHAQAAR0DHAHVDAMACxwIAAEcBAAB1QwDHAEdAwALHAgAARwEAAHdDAMcAd0MAwABHQkcAR0IAAEdBQADHAQAAR0JHAEdCAAB1QwFAAEdARwBHQQAAd0MCRwB3QwIAAHdDAUAAR0B1QwBHQUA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AR0EAAEdBRwQAAUcAR0EAAHdDAEdBBwQAAEdBBwB3QwFAAEdBBwQAAHVDAMcAR0GAAHdDAQcEAAB3QwDHAHVDAcABBwRAAMcAd0MBwAEHBEAAhwBHQgAAR0CHAEdEQADHQgAAR0CHAEdEQAB1QwBHQH6CQgAAd0MARwB1QwB3QwRAAHdDAH6CQoAAdUMAR0eAAEdAd0MHgAB3Qz7AgABHQccBQAB3QwB1QwB3QwGAAccAgABHAHdDAccBgAB3QwHAAHVDAUcAR0CAAEdAQAHHA4AAR0FHAEdAgABHQEABxwOAAHdDAUcAfoJAgAB3QwBAAccDwAFHAUABxwPAAUcBQAHHA8ABRwFAAccDwABHQQcBQAHHA8AAdUMBBwFAAHVDAUcAR0PAAHdDAQcBQABHQUcAR0QAAEdAxwFAAHdDAUcAd0MEAACHQHVDAEcBgAFHBEAAd0MAh0BHAYABRwSAALdDAHVDAYABRwUAAEdBgAB1QwEHBQAAd0MBgABHQQcGwAB3QwEHBwAAxwB1QwcAAMcAR0cAAMcAd0MHAAB1QwCHB0AAdUMAhwdAAHdDAEcAR0eAAIdHgABHQHdDB4AAd0MuwEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0BHB4AAd0MARwfAAHVDB8AAR0fAAH6Cb0GAAEcAd0MAR0B3QwcAAEdAQAB3QwdAAEdAQAB3gwdAAHdDB8AAd4MHwAB3gwfAAHeDLBeAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("AR0HHA8ABRwB3QwDAAEdBxwPAAEdAxwBHQQAAd0MBxwPAAHVDAMcAR0FAAccDwAB+gkDHAHdDAUABxwQAAMcBgAHHBAAAR0CHAYABxwQAALVDAEcBgAHHBAAAd0MAR0BHAYABxwRAAHdDAEdBgABHQYcEgABHQYAAR0FHAEdEgAB3QwGAAHdDAUcAdUMGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAEdBBwbAAEdAxwBHRsAAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAEdAhwdAAEdARwBHR0AAd0MARwBHR4AAR0B3QweAAEdAd4MHgAB3QwB3gwfAAHeDDoAAR0HHBgAAd0MBxwZAAccGQAHHBkABxwZAAccGQAHHBkABxwZAAccGQABHQUcAR0ZAAEdBRwB1QwZAAHdDAUcAd0MGgAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAdUMARwBHR0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDJsBAAHdDAccGQAHHBkABxwZAAEdBRwBHRkAAR0FHAEdGQAB3QwFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAEdARwBHR0AAx0dAAHdDAHVDAHdDB4AAd0M/QIABRwB3QwaAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAMcHQADHB0AAdUMAhwdAAEdAhwdAAHdDAIcHgACHB4AAhweAAHVDAEdHgAB1QwBHR4AAt0M2uMBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("AhwBHQHdDBwAAhwB1QwdAAIcAd0MHQACHB4AAhweAAIdHgAC1QweAAHdDAH6CZ8GAALdDP33AQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }]),
          rockSnowLarge3: nC("rockSnowLarge3", {
            x: 38,
            y: 40,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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AR0ZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAh0DHBsAAh0DHBsAAt0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MjAEAAd0MChwBHQHVDAwcCAABHQHVDAEdBBwCHQHVDAIdDBwIAAMdAdUMARwEHQHVDALdDAwcCAAD3QwBHQHVDAIdA90MAgAMHAsAAd0MAR0C3QwFAAscAdUMDAAB3QwHAAEdChwBHRQAAdUMChwB3QwUAAHdDAocFgAKHBYACRwBHRYACRwBHRYACRwB3QwWAAHVDAgcFwABHQgcFwAB3QwIHBgACBwYAAccAdUMGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAdUMBBwB1QwaAAEdBBwB1QwaAAHdDAEdAxwB3QwbAAEdAxwcAAHdDAIcAdUMHQABHQEcAR0dAAEdAdUMAd0MHQAB3QwBHQ8AAR0HHAIdDBwKAAHVDAEdBhwCHQwcCgAB3QwBHQYcAt0MDBwLAAHdDAUcAR0CAAwcDAAEHAIdAgAMHAwAAhwBHQHVDAEdAd0MAgABHQscDAAEHQHdDAMAAR0KHAEdDAABHQHVDALdDAQAAd0MChwBHQwAAt0MBwAKHAHdDBUACRwBHRYACRwBHRYACRwB3QwWAAkcFwABHQgcFwABHQgcFwAB3QwIHBgACBwYAAgcGAAHHAEdGAAHHAHVDBgAAR0GHAHdDBgAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAR0EHAEdGgABHQQcAR0aAAHdDAQcAd0MGwABHQMcHAABHQMcHAAB3QwCHAEdHQABHQEcAR0OAAEdBxwCHQwcCgAB3QwHHALdDAwcCwAHHAIADBwLAAccAgAMHAsAAR0FHAEdAgAMHAsAAR0EHAIdAgAB1QwLHAsAAd0MAdUMAR0BHAIdAd0MAgAB1QwKHAHVDAwABB0B3QwDAAHdDAocAR0MAALdDAEdAd0MBQAKHAHdDA4AAd0MBgAKHBYAChwWAAkcAR0WAAEdCBwBHRYAAR0IHAHdDBYAAd0MCBwYAAgcGAAIHBgACBwYAAgcGAABHQccGAABHQYcAR0YAAHdDAYcAdUMGQAGHAHdDBkAAR0FHBoAAR0EHAEdGgAB3QwEHAEdGwAEHAHdDBsAAR0DHBwAAR0DHBwAAd0MAR0BHAHVDB0AAR0BHAHVDB0AAd0MAR0B3QwNAAIdBxwCHQwcCQAB3QwBHQccAt0MDBwKAAHdDAccAgAMHAsABxwCAAEdCxwLAAEdBhwCAAHVDAscCwABHQUcAR0CAAHdDAscCwAB3QwB1QwDHALVDAMAChwBHQwAAh0CHAEdAd0MAwAKHAEdDAAB3QwBHQEcAR0B3QwEAAocAd0MDQAB3QwBHAEdBQAKHA8AARwB3QwFAAEdCBwBHQ8AAdUMBgABHQgcAR0PAAEdBgAB3QwIHAHdDA8AAd0MBwAIHBgACBwYAAHVDAccGAABHQccGAAB3QwHHBkABhwBHRkABhwB1QwZAAYcAd0MGQABHQUcGgAB1QwEHAEdGgAB3QwBHQMcAR0bAAEdAxwB3QwbAAHdDAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAR0B3QweAAHVDB8AAd0MLQACHQgcAR0B1QwMHAgAAd0MAh0HHALdDAwcCQAB3QwBHQccAgAB1QwLHAoAAd0MBxwCAAEdCxwLAAccAgAB3QwKHAEdCwABHQUcAdUMAwAKHAEdCwABHQUcAR0DAAHVDAkcAd0MCwAB3QwB1QwDHAEdAd0MAwAB1QwJHA0AAR0DHAEdBAAB3QwJHA0AAd0MAxwB3QwFAAgcAdUMDgADHAYACBwBHQ4AAdUMARwBHQYAAR0HHAHdDA4AAh0B1QwGAAEdBxwPAAHdDAEdAd0MBgAB3QwHHBAAAd0MCAAHHBkABxwZAAEdBhwZAAEdBRwB1QwZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAR0EHBsAAh0CHAEdGwAB3QwB1QwCHAEdHAAB3QwCHQHdDB0AAh0eAALdDKcBAAHVDA4cAh0LHAHVDAMAAd0MDhwC3QwLHAHdDAQABRwC1QwGHAHVDAIAAdUMChwFAAEdBBwBHQHVDAYcAR0CAAHVDAEdCRwFAAHVDAMcAR0C3QwGHAHdDAIAAd0MAdUMCRwFAAHdDAEdAhwB1QwCAAYcBAAB3QwJHAYAAdUMAR0B1QwB3QwCAAEdBBwBHQUACBwBHQYAAd0MAdUMAR0DAAEdBBwBHQUACBwBHQcAAt0MAwAB3QwBHQMcAd0MBQABHQccAd0MDQABHQMcBgAB1QwGHAEdDgAB3QwBHQEcAR0GAAHdDAYcAdUMDwAC1QwBHQcAAdUMBRwB3QwPAAHdDAEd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CxwB3QwMAAEdAxwBHQMACxwNAAHdDAEdARwB1QwB3QwDAAscDgAB1QwCHQQACxwOAAHdDAHVDAHdDAQACxwPAAHdDAUACxwVAAscFQABHQkcAR0VAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwAJHBcAAdUMCBwXAAEdCBwXAAHdDAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBRwBHRoABRwBHRoAAR0EHAHdDBYADRwBAAccAx0GHAEdAQANHAEAAR0GHAPdDAYcAR0BAA0cAQAB1QwBHQQcAR0DAAYcAd0MAQANHAEAAd0MAdUMBBwB1QwDAAYcAgANHAIAAd0MBBwB3QwDAAYcAgANHAMABBwEAAEdBRwCAAEdCxwBHQMAAxwBHQQAAR0FHAIAAR0LHAEdAwADHAEdBAAB3QwFHAIAAd0MCxwB3QwDAAEdARwBHQHdDAUABRwDAAscBAADHQYAAR0DHAEdAwALHAQAAd0MAR0B3QwGAAHVDAMcAR0DAAscBQAB3QwHAAHdDAEdARwBHQHdDAMACxwOAAHVDAIdBAALHA4AAd0MAR0B3QwEAAscDwAB3QwFAAEdCRwB1QwVAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwABHQgcFwABHQccAdUMFwAB3QwHHAEdGAABHQYcAd0MGAACHQUcGQAB3QwBHQUcGgAB3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwXAA0cAQAHHAMdBhwBHQEADBwB1QwBAAEdBhwD3QwGHAHdDAEADBwBHQEAAR0GHAMABhwCAAEdCxwB3QwBAAHdDAUcAR0DAAYcAgABHQscAwAFHAEdAwABHQUcAgAB3QwLHAMABRwB3QwDAAEdBRwDAAscAwAFHAQAAd0MBRwDAAscAwAFHAUABRwDAAscAwABHQIcAh0FAAEdAxwB1QwDAAscAwABHQIcAdUMAR0FAAEdAxwB1QwDAAscAwAB3QwBHQHVDALdDAUAAd0MAR0BHAHVDAHdDAMAChwBHQQAAR0B1QwIAAMdBAAKHAEdBAAC3QwIAAHdDAEdAd0MBAAB1QwJHAHdDA8AAd0MBQABHQkcFgAB3QwJHBcACRwXAAkcFwABHQccAR0XAAHVDAccAdUMFwAB3QwHHAHdDBgABhwBHRkAAx0DHAEdGQADHQMcAd0MGQAD3QwDHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAR0BHB4AAh0YAAEdCxwDHQYcAR0B3QwBAAYcAgAB3QwLHALdDAEdBhwB3QwBAAHdDAYcAwALHAIAAd0MBhwDAAEdBRwDAAscAwAGHAMAAdUMBRwDAAscAwAFHAEdAwAB3QwFHAMAAR0KHAMABRwBHQQABBwBHQMAAR0KHAMABRwB3QwEAAEdAxwBHQMAAd0MChwDAAQcAR0FAAEdAxwB3QwEAAocAwAEHAEdBQAB3QwBHQEcAdUMBQAJHAEdAwABHQIcAR0B3QwGAAMdBQAJHAHVDAMAAR0B1QwBHAHVDAcAAd0MAR0B3QwFAAkcAd0MAwAB3QwBHQEcAd0MCAAB3QwGAAgcAR0FAAHdDAHVDBAACBwB1QwGAAEdEAAIHAHdDAYAAd0MEAAIHBgAAdUMBxwYAAEdBxwYAAHdDAYcAR0ZAAEdBRwB1QwZAAMdAxwB3QwZAAHdDAIdAhwBHRsAAt0MAhwBHR0AAdUMAR0B3QwdAAIdHgAC3QzZAQALHAEAAd0MAR0HHAMABBwEAAEdCRwBHQIAAd0MBxwDAAQcBAABHQkcAR0DAAEdBhwDAAEdAxwEAAHdDAkcAd0MAwABHQQcAR0BHAMAAR0DHAUACRwEAAHdDAQcAR0B3QwDAAIdARwBHQUACRwFAAQcAd0MBAAEHQUACRwFAAQcBQABHQHdDAHVDAHdDAUAAR0IHAUAAxwBHQUAAd0MAQAB3QwGAAEdCBwFAAIcAh0OAAHdDAgcBQACHAHVDAHdDA8ABxwBHQUAAhwB3QwQAAccAdUMBQABHAEdEQAB1QwFHAEdAd0MBQABHAEdEQABHQUcAR0GAAEdAd0MEQAB3QwFHAHdDAYAAR0TAAUcBwAB3QwTAAUcGwAFHBsAAh0CHAEdGwACHQIcAR0bAALdDAIcAd0MHQABHQEcHgAB1QwBHR4AAd0MAdUMHwAB3Qz6AQAB1QwIHAMAAd0MAR0JHAEAAx0FAAEdCBwEAAEdCRwBAAPdDAUAAd0MCBwEAAHdDAHVDAIcAR0B3QwEHAoABxwBHQUAAR0CHAHdDAEABBwKAAccAdUMBQAB3QwCHAIABBwKAAccAd0MBgACHAIABBwKAAccBwACHAIABBwKAAccBwAB1QwBHQIABBwKAAccBwAB1QwBHQIABBwKAAEdBRwBHQcAAt0MAgAEHAoAAR0FHAEdCwABHQMcCgAB3QwCHQMcAd0MCwABHQMcCwAB1QwBHQMcDAAB3QwDHAsAAt0MAhwBHQ0AAxwNAAIcAdUMDQADHA0AARwBHQHdDA0AAxwNAAIdDgADHA0AAR0B3QwOAAMcDQAB3QwPAAMcHQACHAEdHQABHQEcAR0dAALVDAHdDB0AAd0MAR0fAAHdDIgCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("gHAAARwfAAHVDB8AAR0fAAHdDJ8HAAEcHwABHB8AAdUMHwABHR8AAd0M/wYAARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wYAARwfAAEcHwABHR8AAdUMHwAB3Qz/BgABHR8AAR0fAAHdDL9vAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0MngYAAxwB1QwcAAEdAhwBHRwAAR0CHAHdDBwAAd0MARwBHR4AAh0eAAEdAd0MHgAB3Qy/BgAB3QwB1QwfAAHdDNgfAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("AwABHQUcAR0EAAHdDAIdAdUMAx0EHAoAAd0MBRwB3QwFAALdDAQdBBwLAAHVDAQcCAAE3QwEHAsAAR0DHAHVDAwABBwLAAHdDAQdDAAEHAwAAdUMAh0B3QwMAAQcDAAD3QwNAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwB1QwdAAHVDAEcAd0MHQACHR4AAd0MAR0fAAHdDLYBAAHdDAUcAR0EHBYABRwB1QwEHBYAAR0DHAEdAd0MBBwWAAEdAxwBHQEABBwWAAHdDAMcAd0MAQAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAhwBHQIAAR0DHBcAAR0BHAHVDAIAAR0DHBcAAdUMARwB3QwCAAHdDAMcFwAB3QwBHQQAAxwYAAEdBAADHBgAAd0MBAADHB0AAhwB1QwdAAIcAR0dAAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AAR0fAAEdHwAB3Qz2AQABHQUcAR0EHBUAAd0MBRwB3QwEHBYABRwBAAQcFgAFHAEAAR0DHBYABRwBAAEdAxwWAAUcAQAB3QwDHBYABRwCAAMcFgAFHAIAAxwWAAUcAgACHAEdFgAEHAHVDAIAAhwBHRYABBwBHQIAARwBHQHdDBYABBwB3QwCAAIdFwAEHAMAAR0B3QwXAAQcAwAB3QwYAAEdAxwcAAHVDAMcHAAB3QwDHB0AAxwdAAMcHQADHB0AAR0CHB0AAR0BHAEdHQAB3QwBHAEdHgABHQHdDB4AAR0fAAHdDNsBAAHdDAEdBRwEHQEcFQAB3QwFHATdDBcABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwcAAQcHAAEHBwABBwcAAEdAxwcAAEdAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAR0BHAHVDB0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDHsAAd0MAR0FHAMdAd0MFgAB3QwFHAPdDBgABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsABBwcAAQcHAAEHBwABBwcAAQcHAAB1QwDHBwAAR0DHBwAAd0MAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHQABHQEcAdUMHQAB3QwBHAEdHgAB1QwB3QweAAEdHwAB3QybAQAC3QwFHAHVDAHdDBkABRwB3QwaAAEdAxwB1QwbAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAR0BHAHVDB0AAR0B1QwB3QwdAAHdDAEdHwAB3Qyu1AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }])
        };

        function NC(CC, FC, zC) {
          const IC = new kC.e;
          for (const cC of zC) {
            const CC = IC.get(cC.chunkX, cC.chunkY, cC.chunkZ);
            if (!(0, wC.C)(CC)) throw new Error(`Duplicate chunk at ${cC.chunkX}, ${cC.chunkY}, ${cC.chunkZ}`);
            IC.set(cC.chunkX, cC.chunkY, cC.chunkZ, cC.rle)
          }
          return new yC.c(CC, {
            x: 0,
            y: 0,
            z: 0
          }, FC, IC)
        }
        const iC = {
          ruinSnowLarge1: NC("ruinSnowLarge1", {
            x: 37,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIcAh0cAAIcAR0B+gkcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0MnwQAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIeAAQcAR0bAAQcAdUMGwAEHAHdDBsAAxwBHRwAAhwCHRwAAhwB1QwB3QwcAAEcAR0B3QwdAAIdHgABHQHdDB4AAd0MvwMAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4ABRwB3QwaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAhwCHRwAAhwBHQHVDBwAAtUMAt0MHAACHR4AAt0M/gIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAyIeAAIiHgACIh4AASIB3QweAAEiHgAFHAEdGgAFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAAEHRwAAR0B1QwBHQHdDBwAA90M/QIAASIfAAIiHgACIh4AAiIeAAMiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAGHBoABhwaAAUcAR0aAAUcAR0aAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAABHAMdHAABHAEdAdUMAd0MHAAB1QwC3QwdAAEdHwAB3QyfAQABIh8AASIfAAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIfAAEiHwABIh8AASIeAAIiHQAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAEHAEdAd0MGgAEHAEdGwADHAEdAd0MGwADHAEdHAABHAHVDAEdAd0MHAABHAIdHQABHQLdDB0AAR0fAAHdDH8AASIfAAIiHgACIh4AAiIeAAIiHgADIh4AAiIeAAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAEHAHVDAH6CRoABBwBHRsAAxwBHQHdDBsAAhwC1QwcAAEcAh0B3QwcAAIdAd0MHQABHQHdDB4AAd0MfwABIh8AAiIeAAIiHgACIh4AAyIdAAHdDAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwB1QwaAAUcAfoJGgAEHAEdGwADHAIdGwADHAEdAfoJGwACHAEdAd0MHAABHAIdHQABHAHVDAHdDB0AAR0B3QweAAEdHwAB3QxfAAIiHgADIh0AAyIdAAMiHQAB3QwCIh4AAd0MAiIeAAIiHgACIh4AAiIeAAIiHgACIh8AASIfAAHdDDwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAFHAHdDBoABBwBHRsABBwBHRsAAxwBHQH6CRsAAxwBHRwAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAHVDAHdDB4AAd0MPwACIh4AAyIdAAMiHQADIh0AAd0MAyIdAAHdDAIiHgACIh4AAd0MASIfAAEiHwABIh8AAd0MfAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAACHAHVDAHdDBwAAhwBHR0AASIBHAHdDB0AASIBHB4AAiIeAAIiHgADIh0AAyIdAAEiAd0MAiIcAALdDAIiHgACIh4AAiIeAAHdDAEiHwABIh8AASIfAAHdDJwBAAYcGgAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAFHAHdDBoABRwbAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAASIBHAHVDAHdDBwAAiIBHR0AAiIB3QwdAAIiHgACIh4AAyIdAAQiHAAEIhwAAt0MAiIeAAIiHgAB3QwBIh8AASIfAAEiHwABIh8AAd0MnAEABhwaAAYcGgAGHBoABhwaAAUcAdUMGgAFHAEdGgAFHAHdDBoABBwBHRsABBwBHRsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAABIgEcAR0dAAIiAR0dAAIiAd0MHQABHAEiHgABHAIiHQABHAIiHQABHQMiHAABHQMiHAAB3QwDIh0AAt0MASIfAAEiHwABIh8AASIfAAIiHgAC3QybAQAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAH6CRwAAhwBHR0AASIBHAHVDB0AAiIB3QwdAAIiHgADIh0AAyIdAAMiHQAEIhwAAd0MAyIdAALdDAEiHwABIh8AASIfAAEiHwACIh4AAiIeAAEiAd0MHgAB3QxcAAYcGgAGHBoABRwBHRoABRwBHRoABRwB+gkaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAAxwB3QwcAAIcAR0dAAIcAR0dAAEiARwB3QwdAAIiHgACIh4AAiIeAAMiHQADIh0AAyIdAAQiHAAC3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AASIB3QweAAHdDDwABhwaAAUcAR0aAAUcAR0aAAUcAd0MGgAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAADHAEdHAADHAHVDBwAAxwB3QwcAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAEiARweAAIiHgACIh4AAiIeAAMiHQADIh0ABCIcAAHdDAMiHQAB3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AAiIeAAEiAd0MGwAFHAEdGgAFHAHVDBoABRwB3QwaAAQcAdUMGwAEHAHVDBsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAADHB0AAxwdAAIcAR0dAAIcAR0dAAEcAR0B+gkdAAEcAR0eAAEcAd0MHgABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQAEIhwABCIdAAMiHgACIh4AAiIfAAEiHwABIh8AAiIeAAEiAd0MHgABIhwABRwBHRoABRwB1QwaAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAADHAHdDBwAAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AARwBHR4AARwBHR4AARwB3QweAAEiHwABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQADIh0AASIBAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAR0cAAMcAd0MHAACHAHVDB0AAhwB1QwdAAIcAd0MHQACHB4AAhweAAEcAR0eAAEcAR0eAAHVDAHdDB4AAR0fAAHdDD8AASIfAAEiHwACIh4AAyIdAAMiHQADIh0AAyIeAAIiHwACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAEHAEdGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAHdDBwAAhwB1QwdAAIcAR0dAAIcAfoJHQABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHR8AAdUMHwAB3Qx/AAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAEHAEdGwAEHAH6CRsAAxwB1QwcAAMcAR0cAAIcAR0B3QwcAAIcAR0dAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0M3wEAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIfAAEiHwACIh4AAiIeAAIiHQADIh0ABBwBHRsAAxwBHQHdDBsAAhwCHRwAAhwB1QwB3QwcAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgADHAEdHAACHAIdHAACHAEdAd0MHAABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDL8DAAEiHwABIh8AASIfAAEiHwABIh8AASIfAAEiHwABIh8AAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AARwBHR4AARwB3QweAAEdHwABHR8AAd0MnwYAAhwB3QwdAAEcAR0eAAEcAR0eAAEdAd0MHgAB1QwfAAHdDN8GAAEcAd0MHgAB1QwfAAEdHwAB+gmfBwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("DgAC3QwJIgLdDBUACd0M0wcAAd0MDyIB3QwQAA8iEQAC3QwLIgLdDBMAC90MoAcABCIPABAiAd0MDwAPIgHdDBAAA90MCSID3QwUAAciAt0MFwAH3QzRBgACIhIAAyIJAAHdDAIiEAADIgHdDAoAAd0MAyILAAUiAd0MDAAB3QwRIgHdDA4AAt0MBiID3QwEIgLdDBEADd0MzQYAAd0MAiITAAIiCQADIhEAAyIJAAHdDAMiDwADIgHdDAoAAd0MBiICAAsiAd0MDAAC3QwBIgPdDAIiB90MAiIC3QwPAAXdDAEiCd0MEwAL3QyuBgACIhUAAiIHAAMiEwADIgcAAd0MAyIRAAMiAd0MCAAB3QwHIgcAByIB3QwKAAHdDAIiBN0MByIF3QwBIgHdDAwAB90MASIL3QwPAA/dDKsGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAHdDAYiCwAGIgHdDAgAAd0MAyIC3QwLIgTdDAEiAd0MCgAC3QwBIgXdDAEiDN0MDQAR3QwVAAXdDI8GAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwCIhUAAiIHAAQiEAAFIgcAAd0MByIJAAMiAt0MAiIB3QwIAALdDAIiA90MCSIH3QwLABPdDBEAC90MjAYAAiIeAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwDIhIABCIHAAHdDAYiCwADIgHdDAIiAd0MCAAB3QwCIgPdDAsiBN0MASIB3QwKABXdDA8ADd0MiwYAAiIeAAIiHgAB3QwCIhcAASIGAAUiEgADIgYAAd0MASID3QwBIg8ABSIHAAXdDAMiCQADIgLdDAEiAt0MCQAG3QwJIgbdDA4AD90MiQYAAiIeAAHdDAIiHgADIhcAASIFAAHdDAQiEwADIgYABN0MAiIPAAIiAt0MASIHAAXdDAIiCwACIgXdDAgABt0MCyIG3QwMABHdDIgGAAIiHgADIh0AAd0MAiIeAAQiFQACIgUAAd0MASIC3QwCIhEAAiIC3QwGAAXdDAIiDQACIgTdDAcABt0MBCIFAAQiBt0MCwAG3QwFAAbdDIcGAAMiHQAB3QwCIh4AAyIdAAHdDAQiFQACIgUAAd0MASIC3QwBIhMAASIC3QwGAATdDAIiDwACIgPdDAcABd0MBCIHAAQiBd0MCAAI3QwHAAXdDIcGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGAABIgUAAd0MBCITAAIiAd0MBgAE3QwCIg8AAiID3QwHAAXdDAMiCQADIgXdDAgAB90MCQAF3QyGBgACIh4AAiIeAAHdDAIiHgADIhgAASIEAAHdDAUiEwADIgUAAd0MAyIB3QwCIg8AAiID3QwGAALdDAEiA90MAiILAAIiBd0MCAAG3QwLAAXdDIUGAAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAEiHwACIh4AAyIdAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAHdDAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MBCIVAAIiBQAB3QwCIgHdDAIiEQACIgLdDAYABd0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAIiHgACIh4AAyIdAAHdDAIiGQABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAIiEQACIgLdDAYABd0MAyILAAMiBN0MBwAH3QwLAAXdDIUGAAIiHgACIh4AAd0MAiIeAAMiGAABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAMiDwADIgLdDAYABt0MAiILAAIiBd0MBwAH3QwLAAXdDIUGAAIiHgAB3QwCIh4AAiIeAAMiGAABIgQAAd0MBSITAAIiAd0MBQAB3QwBIgPdDAIiDwACIgPdDAYABt0MAyIJAAMiBd0MCgAF3QwJAAXdDIcGAAIiHgACIh4AAyIdAAHdDAMiFgACIgUAAd0MBSIRAAIiAt0MBgAB3QwBIgPdDAIiDQACIgTdDAcABt0MDSIG3QwKABPdDIcGAAHdDAIiHgACIh4AAyIXAAEiBQAB3QwCIhUAAyIGAAHdDAUiDwACIgLdDAEiBwAB3QwBIgPdDAMiCQADIgXdDAgAB90MCSIH3QwMABHdDIkGAAMiFwABIgUAAyIXAAEiBQAB3QwDIhUAAiIGAAHdDAIiEwAEIgcAByIMAAIiA90MASIHAAHdDAEiBd0MDCIG3QwIABfdDKcGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAQiDwAGIgcAAd0MCyICAAUiBt0MCAAB3QwBIgndDAIiA90MAiIF3QwKABXdDKkGAAMiEwADIgcABCIRAAQiBwAB3QwEIg8ABCIB3QwIAAoiAwAKIgkAAt0MAiIF3QwKIgTdDAsAAd0MASIF3QwJIgPdDA4AEd0MrAYABiILAAYiCQAB3QwIIgUACCIB3QwKABUiCwAB3QwTIgHdDAwAAt0MASID3QwLIgLdDA8AD90M0AYAESIB3QwOABEiDwAC3QwNIgLdDBEAAd0MCyIB3QwUAAvdDOcGAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GC.c)("gDAAASIfAAHdDN8HAAEiAd0MHgABIh8AAd0MvwcAAiIeAAEiAd0MHgABIh8AAd0MnwcAAiIeAAIiHgABIgHdDB4AASIfAAHdDIAHAAIiHQACIgHdDB0AAiIeAAEiAd0MHgAB3QyABwACIh0AAyIdAAIiAd0MHQACIh4AASIB3QweAAHdDOAGAAIiAd0MHQACIh0AAyIdAAIiAd0MHQABIgHdDB4AAd0M4QYAASIB3QwdAAIiHgACIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh8AASIeAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh4AAiIdAAMiHQACIgHdDB0AAt0MHgAB3QyABwACIh0AAyIdAAHdDAEiAd0MHQAC3QweAAHdDIAHAAIiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAASIfAAEiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAAiIeAAEiAd0MHAADIh0AA90MHQAC3QweAAHdDOEGAAIiHgACIhwAAyIB3QwcAAPdDB0AAt0MHgAB3QzCBgABIh4AAiIeAAIiHAADIgHdDBwAA90MHQAC3QweAAHdDMEGAAIiHgACIh0AAyIcAAMiAd0MHAAB3QwBIgHdDB0AAt0MHgAB3QzBBgACIh4AAiIdAAIiAd0MHAADIh0AAiIB3QwdAAEiAd0MHgAB3QzBBgACIh0AAiIB3QwdAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzABgACIh4AAiIdAAMiHQACIgHdDB0AASIB3QweAAHdDN8GAAIiAd0MHQACIh4AAiIeAAEiAd0MHgAB3Qz/BgACIh4AAiIeAAEiAd0MHgAB3QyfBwABIh8AAd0M3x8A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("BwACHRYcAR0HAAHdDAEdFRwCHQgAAd0MFRwB1QwB3QwJAAEdExwBHQHdDAoAAdUMAR0B1QwRHAHVDAsAAd0MAx0PHAEdAd0MDAAC3QwBHQHVDA0cAh0PAAHdDAIdCxwBHQHVDAHdDBAAAd0MAdUMChwBHQHVDAHdDBIAAd0MAh0GHAMdAfoJFAADHQHVDAMcAh0B1QwB+gkVAALdDAMdAhwBHQLdDBgAAt0MAx0B3QwcAAHdDAIdHgAC3QyaAQAHIhYADSITAA4iEgAPIhEAAyIB3QwBAAPdDAciEQABIgLdDAUAAd0MByIQAAHdDAkAAd0MBSIZAAciFwAIIgHdDBYACSIWAAoiFAAMIhEADiIB3QwLAAH6CQEdFRwB1QwB3QwIAAHdDAEdExwCHQoAAR0B1QwBHRAcAdUMAR0B3QwKAAHdDAHVDAIdDxwBHQHdDAwAAt0MAh0NHAEdAfoJDwAB+gkCHQkcBB0RAAHdDAIdAdUMBxwCHQHVDAHdDBIAAd0MAx0FHAEdA90MFAAC3QwFHQHVDAEdGQAB3QwEHQHVDAHdDBoABd0MugIABSIaAAciGQAJIhcACiIWAAPdDAciGQAB3QwGIhoAAd0MBSIaAAUiAd0MGQAEIgLdDBoABCIcAAMiAd0MHAAB3QwBIgHdDBMAAh0RHAIdAfoJCgAC3QwCHQ4cAdUMAR0B3QwNAAEdAdUMAh0KHAMdAd0MDgAC3QwC1QwBHQgcAx0B3QwRAALdDAIdBhwBHQHVDALdDBQAAd0MAdUMBRwCHQHdDBcAAd0MAx0BHAHVDAEdAd0MGQABHQHVDAIdAdUMAd0MGgAB+gkC3QwB1QwB3QweAAHdDNYFAALVDAIdCxwCHQ8AA90MAh0IHAMdAd0MEgAB3QwCHQUcBB0B3QwUAAHdDAIdAdUMAhwDHQLdDBYAAd0MBR0C3QwZAALdDAIdAd0MHQAC3Qy4BgAB3QwDHQHVDAMcBB0B3QwUAAH6CQHdDAgdAd0MFwAC3QwDHQPdDBoAAvoJAd0Mi98BAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("Ad0M/wcAAfoJ//cBAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("DQANIgHdDBIAAd0MCyIB3QwUAAsiFQAL3QybBwAB3Qzr9wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }]),
          ruinSnowLarge2: NC("ruinSnowLarge2", {
            x: 37,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wMAAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAH6CR4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8DAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDN8DAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8EAAIcHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQABHB8AAR0fAAEdHwAB+gmfBwAB+gn/BwABHAEdAfoJHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDJ8GAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDP8DAAQcHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8CAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAEcAdUMHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDL8CAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAMcAR0cAAMcAR0cAAMcAfoJHAADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgABHAHVDB4AARwB1QweAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MPwAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAEcAR0eAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAHVDB8AAR0fAAHdDD8ABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAH6CR0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AAR0fAAEdHwAB3QxfAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgAB1QwB3QweAAEdHwAB3Qz/AQADHAEdHAADHAEdHAACHAEdAd0MHAACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAAhwBHQH6CRwAAhwBHR0AARwB1QwB3QwdAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/AwABHAEdAfoJHQABHAHdDB4AAR0fAAEdHwAB3Qz/FgA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYAAd0MAyINAAEiAd0MDgAEIgEtCwAB3QwPAAkiFwAC3QwMIhQAAt0MCSIB3QwWAAndDNIGAAMiDgACIg0ABCICAAEtCgABIgHdDA0AAd0MBiIBLQkAAd0MDwAB3QwJIgQAASISAALdDAwiFAAC3QwHIgPdDBYAB90MswYAAiIPAAIiDQADIg4AASIB3QwNAAHdDAUiAS0KAAHdDA8AAd0MBiIaAALdDAwiFAAC3QwJIgHdDBYACd0MsQYAASIRAAEiAd0MDAACIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAEiAd0MEAAC3QwNIhMAAd0MCiIC3QwUAArdDLAGAAHdDAEiEQABIgHdDAwAAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCQACIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QyvBgAB3QwBIhEAASIB3QwMAAIiDwACIg0AAd0MBCIMAAEiAd0MDgAB3QwFIgkAAiIQAALdDA0iAd0MEgAB3QwLIgHdDBQAC90MrwYAAiIRAAEiAd0MCwAB3QwCIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAIiEAAC3QwNIgHdDBIAAd0MCyIB3QwUAAvdDK8GAAIiEQABIgHdDAsAAd0MAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCAADIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QywBgACIg8AAiIJAAHdDAMAAiIPAAIiDQAB3QwEIgsAAiIB3QwOAAHdDAUiBQAGIhAAAt0MDSIB3QwSAAHdDAoiAt0MFAAK3QyxBgACIg8AAiIHAAHdDAMdAgAB3QwCIg4AASIB3QwIAAMdAwAEIgsAAiIJAAH6CQLdDAMAAd0MByIBAAciAd0MEAAC3QwNIhMABN0MByIC3QwXAAfdDLEGAAHdDAIiDgABIgHdDAcAAd0MAhwB3QwDAAIiDQACIgkAAR0BHAQAAd0MAyIJAAQiCQACHQUAAt0MDSIB3QwJAAHdDAHVDAcAAd0MCyIB3QwLAAHdDAgAC90M0QYAAd0MASIB3QwMAAIiCQAB1QwBHQUAAd0MDQACIgkAAR0B3QwRAAMiAd0MCQAB3QwLAAkiAd0MFgAC3QwGIgHdDBkABt0M1AYAAt0MCgACIh0AAyIXAAgiAd0MFwAHIgHdDBgAB90M9gYAAt0MAyIDAAQiFgAC3QwHIgHdDBgABiIB3QwZAAbdDJgHAAgiGAAC3QwFIgHdDBoABd0MsB8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUMDgAFHAYAAR0EHAEdAd0MDgAFHAYAAd0MAxwCHQ8ABRwHAAIdARwBHQHdDA8ABRwHAAHVDAIdAfoJEAAFHAcAAt0MAR0RAAEdBBwJAAHdDBEAAR0EHBsAAd0MBBwcAAMcAR0cAAMcAR0cAAMcAd0MHAABHQIcHQABHQIcHQAB3QwCHB4AAh0eAAEdAdUMHgAB+gkB3QwaAAHdDAccAfoJAgAJHALVDAH6CQoABxwDAAHVDAgcAR0B3QwLAAccAwACHQccAd0MDAAHHAMAAd0MAR0HHA0ABxwEAAHdDAYcAR0NAAccBQAGHAEdDQAHHAUABhwB3QwNAAccBQAGHA4ABxwFAAEdBRwOAAccBQABHQUcDgAHHAUAAfoJBRwOAAccBgAEHAEdDgAHHAYABBwBHQ4AAR0FHAEdBgAEHAHdDA4AAR0FHAHVDAYAAh0BHAEdDwAB3QwFHAHdDAYAAx0B1QwQAAUcBwAC3QwBHQHdDBAABRwJAAHdDBEABRwbAAUcGwAFHBsABRwbAAUcGwABHQQcGwABHQMcAR0bAAHdDAMcAR0cAAMcAd0MHAADHB0AAdUMAhwdAAEdAhwdAAHdDAEdARweAAHVDAEcGgAB+gkHHAQAAdUMBhwCHQwABxwEAAH6CQYcAR0B3QwMAAccBQABHQUcAfoJDQAHHAUAAdUMBRwOAAccBQAB3QwEHAHVDA4ABxwGAAMcAh0OAAccBgADHAEdAd0MDgAHHAYAAxwB3QwPAAccBgABHQIcEAAHHAYAAx0QAAccBgAB3QwB1QwBHRAAAR0FHAEdBwAB+gkB3QwQAAEdBRwBHRkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAh0CHAEdGwAB+gkBHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHR4AAh0eAAHdDAH6CRsABxwFAAHdDAHVDAMcAR0B3QwB+gkMAAccBgABHQIcAR0B3QwOAAccBgAB3QwCHAEdDwAHHAcAAhwB3QwPAAEdBRwBHQcAAh0QAAEdBRwB1QwHAAIdEAAB3QwFHAHdDAcAAt0MEQAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAxwdAAMcHQABHQEcAdUMHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MnAEABhwaAAEdBRwaAAEdBRwaAAHdDAUcGwAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAEdARwBHR0AAdUMARwBHR0AAd0MAR0B3QweAAEdHwAB3QyW3AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }]),
          ruinSnowMedium1: NC("ruinSnowMedium1", {
            x: 13,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }]),
          ruinSnowMedium2: NC("ruinSnowMedium2", {
            x: 34,
            y: 21,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("gIACAA==")
          }]),
          ruinSnowSmall1: NC("ruinSnowSmall1", {
            x: 12,
            y: 7,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0MAwIC3QwEAgHdDBYAAt0MAQIB3QwBzwEBAgPdDBcAAd8MAgABzwUB0QwBzQUeAAHRBZoHAAHdDAUCAd0MAwIB3QwWAAPdDAKMBQLdDAECAd0MGQAB3wwBzwUBjAUBzQUeAAHRBZsHAAHdDAICAd0MAQIB3QwCAgHdDBgAA90MAYwFAd0MAQIB3QwcAAHOBQIAAd8MtwcAAiIH3QwaAAXdDBwAAd8MuwcAAYwFAQABIgXdDAIAAYwFFQABIwkAASMVAAGBAQkAAYEBFQABhgEfAAHeDIAHAAEiBgACIvWnAQA=")
          }]),
          ruinSnowSmall2: NC("ruinSnowSmall2", {
            x: 14,
            y: 19,
            z: 14
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C1QwBHQLdDJUHAAHdDAEdCRwBHQHdDBQAAR0B1QwHHAEdAfoJFQAB3QwFHQHVDAMdFwAB3QwBHQHVDAQdAdUMAd0MGAAB+gkC3QwDHAHdDAHfDPUGAAHdDAEdCRwBHQHdDBQAAh0HHAIdFQAB3QwCHQHVDAIdAdUMAx0B3QwVAAHfDAHdDAcdAd0MGAAD3QwDHAHdDBsAAd8MAxwB3wwdAAHPAbgGAAEdAdUMCRwB1QwB3QwTAAHdDAHVDAkcAR0VAAHdDAHVDAgdAd0MFgAEHQLVDAMdFwAD3QwEHAHVDAH6CRgAAd8MAQAEHAHdDBsAARwB3gwBHAHeDBwAAhwB3gwBHRwAAR0B3gwBHAHeDBwAAR0BHAHeDAHVDBwAAd0MAd4MAdUMAR0dAAIdAd0MHQABHQHdDB4AAd0M2QQAAh0JHAEdAd0MEwAB3QwBHQkcAR0VAAHdDAQdAdUMBB0B3QwWAALVDAUdAtUMAd8MFgAD3QwFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwACHAHMAQEcHAACHAIdHAACHAIdHAABHAEdAt0MHAACHR4AAR0B+gkeAAHdDJoEAAEdAdUMCRwBHQHdDBMAAd0MAR0JHAEdFQAB3QwFHQHVDAMdAd0MFgAC1QwCHQHVDAQdFwAB+gkC3QwFHAHdDBkAAd8MBRwbAAUcGwAEHAEdGwAEHAHVDBsABBwB3QwbAAEcAR0BHAEdHAABHAMdHAABHQHdDAEdAd0MHAABHQEAAd0MHQAB3Qy6BAABHQHVDAkcAR0B3QwTAAHdDAEdAdUMBxwCHQHfDBQAAd0MAR0B1QwBHQHVDAUdAd0MFQAB3wwB3QwDHQPVDAEdAd0MGAAC3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAABHQEcAh0cAAEdARwBHQHdDBwAAfoJAR0B3QweAAEdHwAB3Qy5BAAB1QwBHQkcAdUMAd0MEwAB+gkBHQHVDAccAtUMFQAB3QwJHQH6CRYAAd0MBx0B3QwYAALdDAHVDAMcAR0B3wwYAAHfDAEAAdUMAxwB3QwbAAHdDAEdARwBHR0AAh0B1QwdAAHdDAHVDAHdDB4AAfoJ2AUAAd0MAdUMCRwBHQHdDBQAAd0MAh0EHAQdFgADHQLVDAQdAd0MFgAB+gkB3QwEHQPdDBkAAt0MAvoJAQAB3wz2BgAC3QwBHQccAh0B3QwVAAcdAdUMAR0B3QwWAAHdDAMdAtUMAh0B+gkYAAHdDAH6CQXdDBwAAd8M+QYAA90MCB0C3QwWAAHdDAIdBd0MGQAC3Qy5lwEA")
          }]),
          ruinSnowSmall3: NC("ruinSnowSmall3", {
            x: 13,
            y: 14,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIBHQMCAh0B3QwWAAEdAdUMAR0B3QwBgQEBHQECAt0MFwABiAEBzQEEAAGIARkAAYEBBQABiAEZAAGBAQUAAYgBGQABhgEFAAGGARkAAYgBAYEBAwABgQEBiAEZAAGBAQUAAYgB9wUAAd0MAdUMAQIB1QwDAgEdAQIBHQHVDAEdFQAB1QwBAgEdAwIBHQECAh0B3QwVAAHdDAEdAd0MA+MHAd0MAR0B3QwB+gmXAQABiAEFAAGBAZcGAAHdDAcCAdUMAQICHRUAAR0GAgEdAQIBHQHdDBUAAR0B1QwF4wcB3QwBHQHdDBYAAYEBfwABiAEHAAGBAZYGAAHdDAcCAR0BAgEdAd0MFQABHQYCAdUMAQIBHRYAAR0B1QwC4wcB0QwC4wcB3QwBAgHdDBYAAYgBBwABgQEXAAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGIAQcAAYEBFwABiAEHAAGBAfYFAAHdDAECAR0HAgEdAd0MFQACHQcCAd0MFgAB1QwB3QwF4wcCHZcBAAGIAQcAAYEBlgYAAd0MAdUMBwICHRYAAd0MBwIB3QwB+gkXAAIdA+MHAdUMAR2ZAQABgQEFAAGBAZcGAAHdDAIdAQIBHQECAdUMAgIB3QwXAAH6CQHdDAECAR0BAgEdAQIBHRkAAh0B3QwBHQHdDAHVDAEdGQABiAEFAAGBARkAAYgBBQABgQEZAAGIAQUAAYEBGQABhgECAAGBAQIAAYYBGQACgQEBAAHPAQEAAYEBAYgBGQABgQEFAAGIAfgFAAMdAdUMAR0B1QwBHQHdDBgAAt0MBB0B3QwbAAHdDAMdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGIAQKBAR4AAYgB/QUAAd0MAx0B3QwcAAHVDAH6CQHdDB0AAfoJu58BAA==")
          }]),
          ruinSnowSmall4: NC("ruinSnowSmall4", {
            x: 11,
            y: 9,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXVBgAB3QwBHQHVDAMdAdUMAhwBHQEcAR0VAAHVDAIdAd0MAtUMAR0B1QwCHQHVDBUAA90MAYwFAt0MAdUMAR0BjAUBHQHdDBcAAc8FAYwFAc0FAd8MAt0MAYwFAd0MGQAB0QUDAAHVDAGMBQHVDB8AAdMF1QYAAd0MBB0B1QwBHQIcAdUMARwBHRUAAd0MAh0B3QwFHQHVDAEdFgAC3QwBzQEC3QwCHQHdDAEdAd0MFwABzwUB0QwBzQUBAALdDAECAd0MGQAB0QUDAAEdAYwFAR0fAAHTBdUGAAHdDAYdBBwB1QwVAAHdDAHVDAEdAd0MBx0VAAHfDALdDAGMBQLdDAHVDAEdAdUMAR0B3QwXAAHPBQGMBQHNBQEABN0MAd8MGAAB0QUEAAEd9wYABB0B1QwBHQQcAdUMFQAB3QwBHQHVDAYdAdUMAR0WAAXdDAQdAd0MGAABzgUBAAHfDATdDB0AAd8M+QYAAR0B1QwIHRYAAt0MBB0B1QwCHQHdDBgAB90MuAcAAdUMAR0C1QwEHQEiFwAI3QwBIhgAAd8MAgAB3wwDAAEcHwABHJkHAAXdDAEiHwABIh8AASK1rwEA")
          }]),
          ruinStoneLarge1: NC("ruinStoneLarge1", {
            x: 26,
            y: 33,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("gIACAA==")
          }]),
          ruinStoneLarge2: NC("ruinStoneLarge2", {
            x: 38,
            y: 31,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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AAEjBgABHQGBAQEAAdwBAQABgQEGAgGBAQESAhgCEgGBAQYAAdwBBwABHQGBAQHcAQEAAYEBBgIBgQEFAAGBAQ8AAR0B3AEBAAGBAQYCAYEBBQABgQEQAAEdAoEBBgIBgQEFAAGBAREAAR0BiAEFEgECAYEBAQABGAISAQABgQETAAHdAQMAAaAIAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQGBAQEAAYgBA4EBAhICGAESAYEBGQABgQEFAAGBARkAAYEBBQABgQEZAAGIAQUAAYEBGQABgQEBAAESAQABEgEAAYcBGQABhwEFAAGHARkAAYEBBQABhwEZAAGIAQUAAYEBGQABhwECEgEAAhIBgQEZAAGBAQEwAgABiAEBAAGBARkAAYEBAogBAwABiAHGAQABAgEAAQIBAAYCAQAKAgIAAQIIAAGzBwuBAQEjAwIBgQECAgEjBIEBAbMHASMGAAEcBQIBgQEFAgEjARwDgQECHAEjAYEBAwABgQEBIwYAAR0FAgGBAQUdASMCgQEBHAOBAQEjAYEBAwABgQEBIwYAAYcBBQIBHAQAAdwBAbMHAYEBAYgBAoEBAYgBAYEBASMCgQEBAAGBAQGHAQEjBgABgQEFAgEdBAAB3AEBHQKIAQGBAQGIAQKBAQEjAYcBAYEBASMCgQEBIwYAA4EBAQABiAECgQEEAAHcAQGIAQaBAQEjA4cBAoEBASMGAAEjBgABHQMAAdwBAYEBBgIBgQEChwEDgQEBIwYAAYEBBwABHQIAAdwBARwGAgWBAQGIAQEjDwABHQEAAdwBAYEBBgICgQECiAECgQEBIxEAAdwBAYEBBgIGgQEBIxEAAR0BgQEDEgEYARIBAgaBAQEjEQAB3gEB3QEFAAOBAQGIAQGABAGIAQGBAQEjEgAB3QEFAAGBAQGIAQKBAQGIBAGIAQGBAQEjEgAB3QEFAAGIAQOBAQEjAoEBASMSAAHdAQOBAQEAAoEBASMFgQEBIxIAAd4BBgABIwGzBwMAAYcBASMZAAEjAYcBAwABhwEBIxkAASMBhwEBgQEBAAKBAQEjGQABIwGBAQGIAQEjAoEBASMZAAEjAoEBAYgBAYcBAYEBASMZAAEjA4EBAYcBAYEBASMZAAEjAYEBAYgBAYcBAogBASMZAAEjAYcBBIEBASMZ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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEBhwEcAAKBAQKHARwAAYEBAocBAR0cAAKBAQGzBx0AA4EBHQABhwECgQEdAAOBAR0AA4EBHQABgQEBiAEBgQEdAAOBAR0AAYEBAocBHQABgQEBhwEBgQEdAAKIAQGBAR0AAYcBAYEBAYgBHQABhwEBgQEBiAEdAAGHAQIjHgAChwEeAAGBAQGIAR4AAYgBAYEBHgACgQEBZBwAAYcBAYgBAoEBHwABI74CAAECHQAEgQEcAAOBAQGHARwAA4EBAYcBHAAEgQEcAAOBAQGzBxwABIEBHAADgQEBiAEcAAOBAQGIARwABIEBHAADgQEBiAEcAASBARwABIEBHAADgQEBhwEcAAGBAQKIAQGHARwAAYcBAYgBAYEBAYcBHAABiAEBgQEBAAEjHwABgQEfAAGHAR8AAYgBHwABgQEcAAGIAQGHAQGIAQGBAd4CAAICHAAEgQEcAASBARwAA4EBAYcBHAAEgQEcAASBARwABIEBHAAEgQEcAAOBAQGIARwABIEBHAADgQEdAASBARwAA4EBAYgBHAAEgQEcAAGBAQKIAQGBARwAARwBiAEeAAGHAQGIAZ4BAAGBAQGIAd4CAAECAQACAhwABIEBHAAEgQEcAAOBAR0AA4EBHQADgQEdAAKBAQGIAR0AA4EBHQAEgQEcAASBARwABIEBHAAEgQEcAAKBAQISHAABgQEBiAEeAAGHAQGIAR4AAYgBAYEBvgEAAYgB4QIAAQIdAAOBAQECHAACgQEBAgEdHAADgQEdAAKBAR4AAoEBHgACgQEeAAOBAR0ABIEBHAADgQEdAASBARwAA4EBAYgBHAACEgEYARIcAAGBAQGIAR4AARwBgQHeAQABiAHfAgABAgEAAgIcAAKBAQECAbMHHAABgQECAh0AAoEBAQIdAAKBAR4AAoEBHgACgQEeAAOBAR0AA4EBHQADgQEBiAEcAASBARwABIEBHAACEgEYARIcAAKBAf4BAAGBAd8CAAECAQACAhwAAYEBAgIBswccAAGBAQECAR0dAAGBAQGzBx4AAQIfAAGBAR8AAoEBHgABgQEBiAEBgQEdAAOBAQGIARwABIEBHAAEgQEcAASBARwAARIBGAISHAADnQjeBAACAh0AAYEBAQIBswcdAAGBAQGzBx4AAQIfAAEdPwABgQEfAAGBAR8AAYEBAYgBHgABiAEDgQEcAAOBAQGIARwAA4EBAYgBHAACEgEYARIcAAGdCN8EAAICHgACAgGzBx0AAQIBswceAAEdXwABgQG/AQABGAIS/QQAAwIdAAICAbMHHQACswe+AgABEv8EAAICHgACswfeDwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEBhwEBHAGHAQEjAWQFAAKHAQSBAQGIAQsAAd0BASMBgQEBhwEBiAEChwEBIwYAAYcBBoEBCwAB3QEBIwSBAQGIAQEjBgABHQaBAQsAAd0BASMFgQEBIwcAAYEBAYgBAYcBAoEBAYgBCwAB3QEBIwEABIEBASMIAAKHAQOBAQwAASMCAAQjCAABhwECEgEYAQACEgoAASMDAAGBAQEAASMIAAGIARAAASMFAAEjCAABiAEVAAIfCAABgQEeAAFkASMeAAFkAYEBHgABZAGHAR4AAWQBgQEfAAKBAR4AAoEBAogB0wIAAQIJAAMCDgAB3AEBAAHcAQEAAYcBAR0IAAFkAYEBArMHDgAB3AEBAALcAQGBAQGHAQcAAWQDgQEBswcNAALcAQEAAdwBCgABswcDgQEOAALcAQEAAdwBAWQJAAKzBwKBAQ4AAtwBAQAB3AEKAAGzBwGBAQGIAQGBAQ4AAtwBAQAB3AEKAAKHAQOBAQGIAQwAAtwBAQAB3AEKAAGHAQGBAQGHAQOBAQwAAtwBAQAC3AEBAAFkBwABhwEFgQEMAALcAQEAAtwBCgAEgQEBiAEMAALcAQEAAtwBCgAEhwEBgQEMAAHcAQIAAtwBCwABhwEDgQEPAALcAQsAAYcBAhIBGAESGgABZAGBAR4AAWQBhwEfAAGHAR8AASMeAAFkAYEBHwABgQEfAAGIAR4AAoEBgAMAAwIaAAJkAQABgQEBswcBgQERAAFkCQACZAKBAR4AAYEBAYcBHAABZAEAAocBHgABgQEBiAEdAAFkAoEBHgABHQGBAQGIAR0AAogBAYEBGwABhwEDgQEdAAFkAocBHgACgQEeAAKBAQESHQABhwEBgQEeAAGBAQGHAR4AAoEBHgACIx4AAocBHgABiAEBhwEeAAKIAbIDAAFkCAABZAQAAYcBGwABZAEAAWQBAAGzBx8AAbMHHwABgQEfAAEcHgABgQEfAAGBAT4AAWQfAAFkQQABhwEfAAGBAR8AAYcBHwABgQEfAAEjHwABhwEfAAGBAaPjAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }]),
          ruinStoneLarge3: NC("ruinStoneLarge3", {
            x: 38,
            y: 39,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEfAAGHAR4AAocBHQACgQEBhwEdAAKBAQGIAQGBARwABIEBHAACgQEBiAEBgQEcAAKBAQEfAYEBHAAEgQEcAAKBAQGIAQGBARwAAoEBAYgBARwcAAOBAQEcHAABiAECgQEBIxwAAogBARwdAAGIAQGBAQEcHQADgQEdAAKBAQGIAR0AAYEBAogBHQACiAEBHB0AAYEBAYgBARwdAAIKARwfAAGIAR8AAYEBHwABiAEfAAGIAR4AAYYBAYgBHQABHwKIAR0AAYEBAYgBAeQHHgACAh0AARkBHAGHAR4AARwfAAEcHwABhwEfAAGHAR8AAYcBHwABgQEgAAGIAR8AARwfAAGBAR8AAYEBHwABiAEfAAGIAR8AAYgBHwABgQEfAAEcHwABgQEfAAFtHwABgQEfAAGBAR8AAYgBHwABgQEdAAITARwfAAEKnwEAAYYBHwABgQEfAAGBAR0AAQIfAAEZAocBXgABhwEfAAGHAR8AAYEBQAABiAEfAAGIAR8AARwfAAGBAR8AAYEBAWQeAAGIAR0AAhIBgQEfAAGBAR8AAYEBHwABbR8AAeIHHwABbR8AAYEBHwABgQEfAAEcHQACEwGBAR8AAQq/AQABHx8AAYEBHQABAgGsAR4AARkChwEeAAGHAQHbAR4AAYcBAdsBHgABhwEB2wEeAAGIAQHbAX8AAYgBHwABiAEfAAHiBx8AAeIHIAABZBwAARgBEgGBAQFkHAABgQEBLwEcHQABgQEBAAFtHQABgQEBAAHiBx0AAYEBAQAB4gcdAAGBAQEAAeIHHQABgQEBAAFtHQABgQEBAAGIAR0AAYEBAQABgQEdAAEZARMBgQEfAAEKXQABYx8AAWMfAAFjHwABYyEAAYYBHwABAh0AARkChwFeAAEcAdsBnwEAAYgBHwABgQEfAAGBAR8AAYEBHwABgQEdAAISAYEBHwABgQEfAAGBAR8AAW0fAAHiBx8AAW0fAAGIAR8AAYgBHwABiAEdAAIZAYEBHwABCr8BAAEfHwABgQEfAAECHQABEwGBAQGHAR4AAYcBAdsBHgABgQEB2wEeAAGIAQHbAR4AAYEBAdsBXwABHB8AAYgBHwABiAEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAW0fAAGIAR8AAYgBHwABiAEfAAGBAR0AAhkBgQEfAAEKnwEAAYYBHwABgQEfAAGBAR8AAgIcAAKBAQIcHQAChwEBHB0AA4cBHgABhwEfAAGBAR0AAdsBAQABgQEdAAHbAQEAAYEBAYgBHAACgQECiAEcAAKBAQKIARwAA4EBAYgBHAACgQEBHwGBARwABIEBHAAEgQEcAASBARwABIEBHAABiAECgQEBIxwAA4gBHQADiAEdAAKBAQGIAR0AAoEBAYgBHQABgQEBHAGBAR0AARwBgQEBHB0AAoEBARwdAAIKAYEBHwABgQEfAAGBAR8AAYEBHwABHB4AAYYBARwdAAEfAoEBHQACgQEB5Ac9AAOHAQEcfAAB2wEfAAHbAR8AAdsBIQABiAEfAAEcHwABgQEfAAGBAR8AARwfAAEcHwABHB8AARwfAAEjnQQAAYcBARwBswfdBwABAh8AAYcB/wcAAYcBHwAB3gEfAAHeAZ8HAAECHwABhwEB2wEeAAEcAdsBHgABswcfAAEcHwABhwEfAAGHAR8AAYcBHwABiAEfAAGIAR8AAYEB3wUAAbMHAdsB3icA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GC.c)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcfAAHkB5wDAAMCAQACAgEAAgIVAAeHAQEcAYEBAYcBARwVAAGHAQEcAoEBAocBARwBgQEDHBUAC7MHFQADgQECcAHuBwJwAYcBAhwVAAOHAQFvAeUHAe4HAeUHAW8BgQEBhwEBHBUAA4cBAW8B5QcB7gcB5QcBbwOHARUAA4cBAW8B5QcB7gcB5QcBbwGBAQKHARUAA4EBAW8B5QcB7gcB5QcBbwKBAQGHARUAARwCgQEBbwHlBwHuBwHlBwFvA4EBFQABHAKBAQFvAeUHAe4HAeUHAW8DhwEVAAGBAQIfAXAB5QcB7gcB5QcBcAIfAYcBFQADgQEBhgEBcAHuBwFwAYYBA4cBFwACgQEBHwHuBwEfBIEBGAACgQEBhgEFgQEZAASBAQEaAbMHASMaAAKBAQEaAQAB5AcbAAGBAQEaHgABswcfAAHkB5sDAAICAQABAgEAAQIBAAECFwABswcBhwECswcBHAKzBwEcAbMHARwWAAHdAQGHAQcAARwB2wEWAAGzBwcAAbMHAdsBFQAB3QEBhwEHAAGHAQHbARUAAd0BAYcBBwABhwEXAAGHAQHcAQYAAYcBFwABhwEB3AEEAALcAQGHARcAAYcBAdwBBAAC3AEBgQEXAAGBAQLcAQMAAtwBAYcBFwABgQEC3AECAAPcAQGHARcAAYEBAtwBAgAD3AEBhwEXAAGBAQPcAQEAA9wBAYcBGAABFAXcAQEUAYcBGQABFAPcAQEUAVgBgQEaAAEUAdwBARQBUAEUASMaAAFYARQBWAEaHQABUAEUHgAB5AfbAwAC3AEFAALcARcAAdwBBwAB3AEXAAHcAQcAAdwBFwAB3AEHAAHcARcAAdwBHwAB3AEfAAHcAQIAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AFfAAHcAR8AAdwBjOQBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GC.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GC.c)("gIACAA==")
          }]),
          ruinStoneMedium1: NC("ruinStoneMedium1", {
            x: 11,
            y: 16,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQAAYgBArMHARwCIgKzBwEiARwBIgEcFAABgQECHAGzBwEiARwBswcBHAEiAbMHARwBswcUAAGBAQEiARwCIgGzBwIcASIBswcCHBQAAYEBBSIBHAIiAhwVAAGIAQMAARwCIgGzBwMiHgACIvcFAAciAQICAAICEQABHQwiArMHEQABswcLIgEcAR0TAAEdCiIBHBQACyIBHBQADCIUAAEiARwBIgEECCIYAAEcASICBAQiHAABHAEEASL1BQAJIhYAAbMHBSIDswcEIgGzBxIAAR0FIgOzBwQiAR0SAAGzBwUiArMHARwEIgEdEgABHAUiARwBswcBHAMiAR0TAAIiAQQDIgIcAbMHAyIBHBYAAiIBswcBIgEcBSIZAAciHAABHAEEAiLyBQALIgEAAwIRAAGHAQQiAbMHAYgBA7MHAYEBAyIBiAERAAGHAQQiAbMHAYgBArMHAQABiAEDIgGIAREAAR0EIgGzBwGIAQMAAYgBAyIBiAERAAGBAQUiAYEBAwABgQEDIgGIAREAAYgBAiICBAGzBwGBAQMAAYgBAyIBiAERAAGIAQUAAYEBAwABgQEDIgGBAREAAYEBBQABiAEDAAGBAQMiAYEBFwABiAEDAAGHAQMiAYgBGwABhwECHAEiAYcBGwABiAEDAAGHARsAAYEBAwABhwEbAAGIAQMAAYcBHwABhwHSBAABAgIAAgICAAMiFQABswcDIgGBAQGzBwQAArMHAiIBHREAAR0DIgYAA7MHASIBswcRAAEdAyIBiAEGAAEcAiIBHREAASIBBAGzBwEiAYcBBgABswcBIgEcFgABhwEGAAEcASIBswcWAAGIAQYAAiIBHB0AAiIBHB0AAyIcAAGHAQEiAbMHASIBhwEbAAGHAQMAAYcBOwABgQEjAAGHAdAEAAICAgABAgEAAQICAAMiAQITAAGzBwUiAYgBBAACswcCIgGzBxEAAR0DIgHPAQGIAQQAArMHAiIBHREAAbMHBCIBgQEFAAGzBwIiAbMHEQAEIgEAAYcBBQABHAEiAR0dAAEcASIBHB0AARwCIh0AAyIdAAMiHQABIgHRDAEiHAABhwEDAAGBAbAFAAICAQACAgEAAgIBAAMiBAIQAAEdBiIBswcDAAWzBxAAArMHBiIEAAOzBwEdEQABHQEiAQQBswcBHAYAAbMHARwBswcSAAEiARwKAAEcAR0eAAGzBwEcHgACHB0AASIBHAEiHQADIhwAAYEBAyIBgQEbAAGBAQEAAc8BAQABgQGxBQABAgIAAQICAAICAyIBAgIAAS8RAAKzBwQiAYEBAiIBAAGIAQOzBwGIARIAAbMHAiIBswcBIgEcAwABhwEBAAKzBwGIARIAASIBBAEiBgABhwEDAAGIAR8AAYcBHwABhwEfAAGBAR8AAYEBGwABgQEDAAGBARsAAoEBAQABhwEBgQEbAAKBAQOHAR8AAYcBHgABgQEBiAEeAAGBAdQEAAQCAQABAgIAAbMHFwABiAEEswcCIhkAAYgBAbMHAiIcAAGHAR8AAYcBgwcAAQIfAAEiARzXrwEA")
          }]),
          ruinStoneMedium10: NC("ruinStoneMedium10", {
            x: 13,
            y: 30,
            z: 28
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("SwAE3gEcAAHeAQEAAd4BHQAD3gEdAAPeAR0AA94BHQAC3gEeAALeAR4AAt4BHgAC3gEeAALeAR4AAd4B+QQAAgICAAMCAQABAgIAAQICAAICDgAC3gEBHAizBwEcAbMHAhwDswcBHAwAA94BARwBiAEBgQEBHAGzBwGBAQGIAQKzBwGBAQEcArMHAogBArMHDQAB3gEBAAEcAwABiAEB7QcBeAHtBwGBAQIAAeoHAYgBARwBgQEBHAGIAQ8AAYgBAwABiAEB7QcBeAHtBwGIAQHqBwHvBwEAAbMHARwBgQEBiAEBHA8AAYgBAe8HAQAB7wcBgQEB7QcBdQHtBwGIAQHvBwHqBwHvBwGBAQGIAQKBAQEcEgAB6gcBiAEB7QcBdQHtBwGBAQPqBwSBAQEcEQAB6gcB7wcBAAHtBwF6Ae0HAYEBAe8HAeoHAe8HBYEBFAABgQEBegOBAQHvBwOBAQEAAYEBFQADgQEB4gcDgQEB4gcBgQECAAHeARQAAYEBAWoCgQEBiAEBagKBARgAA4EBAQABgQEBiAEBgQEaAAGBAQHbAQIAAYEB8gQABAIBAAICAQAEAgMAAQIDAAECDAACswcBHAETBhkCEwMZAhMCGQGzBwwAAYcBArMHAgACDwEAAg8CAAEPAQACDwMAAYcBAt4BCgAB3QECgQECAAHdAQEPAgABDwkAAbMHAt4BDAABgQECAAHdAQ0AAYEBAt4BDwAB3QENAAEcAt4BDwAB3QENAAGBAQLeAQ8AAd0BDQABgQEC3gEPAAHdAQ0AAYEBAt4BDwAB3QENAAGBAQLeAQ8AAd0BBQABGBkAAd0BARQBGgcUGgAB3AH1BAABAgIAAgIFAAICAgACAgEAAgICAAECAQACAgYAArMHAxkBBAETARkBBAIZBBMBGQITARkBEwIZArMHARwBswcJAAEUARoBlwEBAAEPAZsBAQACDwEAAg8BAAIPBAABswcBhwEBswcBhwERAAEPAgABDwIAAQ8EAAEcA4cBHAADhwEdAAKBAQGHAR0AAYEBAQABhwEdAAKBAQGHAR0AAYgBAYEBAYcBHQADgQEUAAEYCAABgQECiAEeAAEcAoEBDgAFFAIaAxQEAAOBAQEcGwACgQEDiAEbAAGIAQSBARsAAYEBAwoBiAEbAAGBAQMAAYgBGwABgQEDAAGBARsAAYEBAwABgQEbAAKBAQEAAoEBGwAFgQEbAAUUGwABFAEAARQBAAEUGwAB5AcDAAHkB4YCAAICAgAEAgEAAwIDAAECAQABAgMAAQICAAECBwABswcCEwEZARMEBAQTARkDEwMZARMEGQGzBwYAAYcBAQACFAEaAZoBAZsBAZcBBQABDwgAAb0HAYgBAd0BAYcBBgABiAEWAAGIAQHdAQGHAQYAAYEBFwAB3QEBhwEGAAGIARcAAd0BAYcBBgABiAE4AAGBAR8AAYgBHwABgQETAAEYCAABEgIAAYEBHwABgQEfAAGBARMAAxQBGgQUAQAEgQEbAAGBAQMTAYEBGwABCgEAAdEMAQABCl0AAWMdAAGBAQEAAWMBAAGIARsAAYEBAxQBgQEbAAUUHAADFB0AARQBAAEUHQAB5AcBAAHkB+cBAAECAgACAgEAAQIBAAECAwABAgEAAQIDAAICAgABAgIAAQIGAAGzBwMTARkEBAETAb0HARMDGQMTARkCEwQZAbMHBgABswcDFAEwAcwBAgABmgEBAAmdCAEAAdEMAgAB2QEBCwGzBwYAAYEBAQAB0QwBAAEPEgAB2QEBCwGHAQYAAYgBAwABnggTAAELAYEBBgABgQEXAAELAYEBBgABgQEHAAHdAQ4AAdkBAQsBgQEGAAGBAQcAAd0BHwAB3QEPAAELAYEBDgAB3QEEAAGHAgoAAb0HAYEBDgAB3QEBGAESARgBEgEYBRIDGAESAdkBAQABiAETAAHMAQkAAdkBAQsBgQEdAAHZAQELAYEBHAABgQEBAAELAYEBFQABFAIaAhQBGgGBAQETAe4EARMBgQEbAAEKAwABClwAAWMB5QcBYx0AAWMBzwEBYxwAAYEBAxQBgQEbAAEUAwABFBsABRQdAAEUHwABFB8AAeQHHwAB5AepAQABAgIAAgIBAAECAQADAgEAAQICAAQCAgADAgcAARwBEwEZAhMBGQMEARMBGQITARkDEwEZAhMEGQETAbMHBgABHAMUARoBAAGXAQGbAQGXAQIAAhQLAAEvAbMHBgABgQEWAAGIAQEAAbMHBgABgQEYAAEcBgABgQEYAAGBAQYAARwJAAHcAQ4AAYEBBgABgQEJAAHcAQ4AAYEBEAAB3AEOAAGBARAAAdwBDgABgQEPAALcAQIAARgIAAEYAgABiAEfAAGBAR8AAYEBFwAEFAEABIEBGwABgQEDEwGBARsAAQoBAAHPAQEAAQpdAAFjHQABgQEBAAFjAQABgQEbAAGBAQMUAYEBGwACFAEAAhQcAAMUHQABFAEAARQdAAHkBwEAAeQH6AEAAwICAAECAgABAgEAAQIBAAECAQABAgEAAQIBAAUCCAABHAGzBwIZARMDBAETAxkBEwEZAhMEGQETARkDswcBHAYAArMHAhQBGgEAAZoBAZcBAQ8BAAMUAg8BAAIPBQABiAECswcHAAGBAQwAAQ8CAAEPBwABHAcAARwWAAGBAQGzBwcAAYgBFAAEgQEHAAGBARQAAoEBAhwHAAGIAQkAAd4BCgAEgQEHAAGBAQkAAt4BCQAEgQERAALeAQkAA4EBAYgBEQAC3gEBGAgAAYEBARwCgQERAALeAQkAARwBgQEBiAEBHBQABRQCGgSBAQGIARsAA4EBAogBGwABgQEBiAEBgQEBiAEBHBsAAYgBAwoBgQEbAAGBAQMAAYEBGwABgQEDAAGBARsAAYgBAwABgQEbAAGBAQGIAQEAAoEBGwAEgQEBiAEbAAUUGwABFAEAARQBAAEUGwAB5AcDAAHkB4kCAAQCAQACAgUAAQIBAAECAgACAgwAA7MHAQQCGQITARkBLwMZAhMFGQwAAbMHAhwCAAIPAQABDwIAAg8BAAIPBAAB3AELAAOIAQMAAQ8BAAEaAwABDwIAAQ8EAAHcAQsAAbMHAYcBAYgBEQAC3AEKAAEcAeIHAYEBEAABgQEC3AEKAAGBAQFtAYgBEAABgQEC3AEKAAGIAQHiBwGBARAAAYgBAtwBCgABiAEBbREAAYEBAtwBCgABgQESAAGBAQPcARQAARgHAAGBAQPcAREABRQCGgQUkQUAAgIDAAECAgADAgEAAwIQAA2zBwETARkBExAAAYcBAbMHAYEBAbMHARwBiAEBswcBiAECswcBHAGIAQGHARMAAYgBAgAB6gcBiAEB7QcBeAHtBwGHAQIAAeoHAYcBEwABiAEBAAHvBwHqBwGIAQHtBwF4Ae0HAbMHAQAB7wcB6gcBhwETAAGBAQHvBwHqBwHvBwGBAQHtBwF1Ae0HAYcBAe8HAeoHAe8HAYcBEwABgQEBAALqBwGIAQHtBwF1Ae0HARwD6gcCgQEDAAHbAQ4AAYgBAe8HAeoHAe8HAYEBAe0HAXoB7QcBgQEB7wcB6gcB7wcFgQEB2wELAAGIAQQAAe8HA4EBAXoBAAKBAQHvBwSBAQKIAQHbAQsAAYEBBgAB4gcDgQEB4gcBiAEBgQEBHAHiBwOBAQHcARQAAYgBAWoBHAKBAQFqAYgBAoEBAWoBgQEBiAEVAAKBAQEAA4EBAQABiAECgQEaAAGBAQMAAYEBnQUABbMHGwABswcCAAGBAQGIARsAAoEBAQABgQEcAAOBAR0AAoEBAeIHHQADgQEeAAOBAZwGAAUCGwACswcDHBsAAYcBAdwBAgABswcB2wEaAAGHAQHcAR4AAYcBAdwBHgABgQEB3AEeAAEUAYEBHwADFIumAQA=")
          }]),
          ruinStoneMedium11: NC("ruinStoneMedium11", {
            x: 11,
            y: 20,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwBgQEBHAGBAQEdAhwBHQGBAQEcAR0BHAKBAQEdARwBHQGIAQEdARwBHQcAAYEBAxwCgQEBHQEcAQABHAKBAQIdAgABgQEBHQEcAh0BgQEBHAIdCAACgQEBHQIcAYEBAR0DgQEBHAGBAQEcAYEBAxwBgQEBHAGIAQEcAR0BAAHbAQoAAYEBAR0DgQECHQEAAYEBARwBgQEBHAGBAQEAAR0BHAEAARwBgQECAAHbAQkAAYEBARwBiAEBHAHeAQGBAQEcAYEBAR0BgQECHAGBAQIdAYEBAR0BHAEdARwCAAHbAQsAAYEBARwBgQECAAEdAYEBAQABiAEBgQEBiAEBHQGBAQEAAYgBAYEBAYgBAoEBARwB2wEMAAEcBIEBAYgBAoEBARwFgQEBHAGIAQEcAYEBAYgBCwAEiAEBHAiBAQEcA4gBAoEBAYgBCwABiAEBgQEBHAKBAQGIAQiBAQKIAQEcAYEBAogBAYEBCwADgQEBiAEDgQEBiAEDgQEBiAEHgQEBiAECgQEKAAGBAQGIAQaBAQEAAYEBAYgBAoEBAYgBAoEBAYgBA4EBAQABgQEKAAiBAQGIAQEABIEBAYgBBIEBAcwBDAABiAEBgQEBiAECgQEBiAECgQEBAAmBARAAB4EBAQACgQECAAaBAQ8AAYEBAogBAoEBBgADgQEBiAEEgQENAAGIAQEAAYEBAQABgQEGAAGBAQEAAYgBAQABgQEBAAGBAcwDAAECAgABAgwAAgINAAJCAQACQgwAAkIBAAJCCgABQgE/AUIBOwFCAQAC3AECAAEzBgABQgE7AUIBPwFCCwABQgE7AkIBAALcAQEAAVQCMwUAAkIBOwFCCwABQgE7AUIBOwEzAUIC3AECVAIzAVQDAAFCATMBOwFCATsBQgsAAkIDMwFCAdwBAlQCMwJUAQABQgMzAUIB3AEBQg0AAUIDMwFCAlQCMwJUAUIDMwFCAQAC3AEKAAQMAUICMwFCAlQCMwJUAUIBMwEvAUICDALcAQoAAoMBAQACgwEDQgJUAjMBvQcB3AEDQgWDAQoABwwBGgJUATMBvQcBAAHcAQEaBwwKAAaBAQEaAQwCVAIzAQAB3AEBDAEaA4EBA4gBCgAGVAEMARQCVAHNAQEzAVQB3AEBFAEMBFQBAAFUDAAGFAJUAjMCVAYUDwAFVAYfBVQXAAKBARwAAYEBAVQCFAFUAYEBGQABgQEGAAGIAfIDAAEUBAACFAEAARQBAAQUAQACFBoAAtwBBgAB3AENAAHcAQkAAtwBBgAC3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBFAAB3AEJAALcARQAAdwBCQAC3AEyAAGBAUEAAYgBIAABiAEgAAGIASAAAYEBBAACgQEaAAOBAQFUAhQBVAKBAQGIARcAAYgBAwAB0QwBAAHdAQGBAfEDAAEcAQABHAcAARwBAAIcAQACHAEAAhwWAAHRDJYCAAGIASAAAYgBIAABgQEgAAGBASAAAYgBBAACgQEEAAGIARUAAoEBAYgBAVQCFAEAAYgBAYEBAYgBFwABgQEFAAHdAQGBAfUDAAECAgABAgYAAQIVAAFUAgABgwEBvQcDAAGDAQEAAYMBAb0HAYMBAVQB2wERAAGBAQgAARwBAAGBAQEAARwB2wEQAAHdAQGBAQgAAdwBAwABgQEB2wEQAAHdAQEcCAAB3AEDAAGIAQHbARAAAd0BARwIAAHcAQMAARwB2wEQAAHdAQEcCAAB3AEVAAHdAQGIAQgAAdwBAwABiAERAAHdAQGIAQgAAdwBAwABiAEOAAGBAQIAAd0BAYgBCAAB3AEDAAGBAQ4AASMBgQEBAAHdAQGBAQgAAdwBAwABgQEPAAEjAYEBAd0BAYEBCAAB3AEDAAGBARAAASMCgQEIAAHcAQMAAoEBEAABIwGBAQgAAdwBAwABgQEBIxEAASMBgQEEAAKBAQEAAdwBAgABgQEBIxMAASMCgQEBiAEBVAEvARQBVAHcAQKBAQEjFQABIwGIAQUAAd0BAYEBASOfBAAB3AEfAALcAR8AAdwBEAAB3AEOAAHcARAAAdwBDgAB3AEQAALcAQ0AAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEQAB3AEBAAHcAQsAAdwBHwAB3AEfAAHcARkAAoEBBAAB3AEWAAGBAQGIAQFUAc8BARQBVAGIAQGBAR4AAd0BAYEBmwUAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBAYEBHAABgQEBAAIUAVQBiAEBgQEfAAGBAbsHAAKBAR0AAVQCFAFUAoEBHwABgQG7BwACgQEgAAFUj7QBAA==")
          }]),
          ruinStoneMedium2: NC("ruinStoneMedium2", {
            x: 19,
            y: 15,
            z: 19
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }]),
          ruinStoneMedium3: NC("ruinStoneMedium3", {
            x: 16,
            y: 18,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }]),
          ruinStoneMedium4: NC("ruinStoneMedium4", {
            x: 20,
            y: 15,
            z: 23
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("NQABZAsAAd4BHwAB3gEfAAHeAQMAAWQbAAHeAQIAAWQcAAHeAQIAAWQcAAHeAZ8GAAECAQACAgEvAwADAgEAAwIBAAICDQAB3QEBiAEBswcBHAGzBwGIAQMAAYgBAbMHARwBswcBiAEBswcBHAGzBwGIAQEdARwBHQGIAQFkCQAB3QEBiAEDAAGBAQMAAYEBAwABiAEDAAGBAQMAAYgBCgAB3QEBgQEDAAGBAQMAAYEBAwABiAEDAAGIAQMAAYEBCgAB3QEBgQEDAAGBAQMAAYEBAwABgQEDAAGBAQMAAYEBCgAB3QEBhgEBgQEBAAGBAQGGAQGBAQEAAYEBAYYBAYEBAQABgQEBhgEBgQEBAAGBAQGGAQGBAQEAAYEBAYYBCgAB3QEVgQEKAAHdAQFkAgABZJ4GAAICBQACAgMABAIOAASzBwFkAwAB3QEJswcBHQKzBwFkCgAB3AEBHQEAAbMHAWQDAAHdAQEcAQACswcBHQEAArMHAR0BAAEdAWQKAAHdAQHcAQGzBwEAAR0B2wEDAAHdAQEdAQADswcBAAEcArMHAQABswcLAAHdAQEAARwBAAEdAbMHARwBAAEiArMHAQABHAGzBwEcAQACswcBHAEAAbMHCwAB3QEBgQEHHAEEARwBIgEcBCIBBAIcASIBgQEKAAHdAQGBAQJkEQABgQEKAAHdAQFknwYAAgIBAAECBQADAgEABAIBAAECDQABHAOzBwFkAwAB3QEBzgEKswcBHA0AArMHAdsBAwAB3QEBAASzBwEdA7MHAR0BZA4AAR0BswcB2wEDAAHdAQGzBwEdCLMHAWQOAAOzBwEcAQABIguzBw4AARwCBAEcAQQBIgIcAgQCHAIiAgQBHAEEASIMAAGBAQHPAQIAAdEMDwABgQELAAJkoAYAAgIFAAECAQABAgIABQIBAAECCwAEswcB2wEDAAFkDLMHDAABswcBAAEdAdsBAwABZAGzBwEAA7MHAQABHQSzBwFkDAABHAEAAbMHAdsBAwAB3QEBswcBAAEcArMHAQABHASzBw0AAbMHAQABHAGzBwEcAQABIgGzBwEcAQABIgGzBwEiAQAEswcBIgwAAYEBAyIBBAIcASIDHAQiARwBIgEEAhwBgQELAAGBAQFkEgABgQGrBgABAgcAAgIBAAcCAQACAgsAAYgBAbMHARwBswcBiAEDAAGIAQGzBwEcAbMHAYgBAbMHARwBswcBiAEDswcBiAELAAGIAQMAAYgBAwABgQECAAHcAQGIAQHcAQIAAYgBA7MHAYcBCwABgQEDAAGBAQMAAYEBAwABgQEB3AECAAGIAQOzBwGHAQsAAYEBAwABgQEDAAGIAQMAAYEBAwABgQEDswcBgQELAAGGAQGBAQEAAYcBAYYBAYEBAQABgQEBhgEBgQEBAAGBAQGGAQGBAQEAAYEBAYYBASIBHAEiAYYBCwABgQEBhwEBgQEEhwEIgQEChwEDAAGBAbsGAAECAQACAhwABbMHFwAB3AEEAAOzBxgAAdwBBAADswccAAHdAQKzBwEiHAABhwEDIgGBARsAAYcBAwABgQG8BgABAgEAAgIbAAEcA7MHARwcAAHcAQGzBwHbAR0AAdwBAbMHHgAB3AEBswceAAEiAQQBHBwAAYcBAwABgQG7BgAFAhsABbMHAdsBGwADswcB2wEcAAOzBwHbARwAARwBswcBHRwAAYEBARwBIgEcAYcBGwABhwEDAAGBAbsGAAMCHQABhwEDswcBiAEB2wEaAAGHAQOzBwGIAQHbARoAAYcBA7MHAYcBGwABiAEDswcBhwEbAAGGAQIcAQQBhgEbAAGBAQMAAYEBuwYAAgIeAAWzBxwAArMHAR0dAAEcArMHHQABHAGzBwEcHAABgQEDHAGBARsAAYEBAwABgQG8BgABAgEAAgIbAAEcA7MHARwdAAGzBx8AAbMHHwABswceAAEiAhwcAAGBAQMAAYEBuwYAAQIDAAECGAABZAIABLMHAR0bAAFkA7MHHAAB3gECswcBIhwAAd4BA7MHHAABgQECHAEiAYEBGwABgQEDAAGBAbsGAAICAQABAhkAA2QBiAEDswcBiAEZAAJkAYgBA7MHAYEBGgAB3QEBgQEDswcBgQEaAAHdAQGBAQOzBwGBARsAAYYBAwQBhgEbAAGBAQMAAYEBGwABgQEfAAGBAR8AAYcBHwABhwEfAAGHAZcFAAQCAQABAgEABAIBAAECEwABIgGzBwIcCLMHAR0WAAMcBbMHAR0YAAEiARwBIgEcBLMHGgAB3QEBHASzBxwAAhwBBAEcAYEBHwABgQF7AAGHAR8AAYcBlwUAAQIBAAQCAQABAgIAAwITAAEiArMHARwIswcBHBUAAhwHswcZAAEiAhwEswcbAAEiARwDswcBIhwAAxwBIh4AAdEMAQABgQGbAQABhwGZBQABAgEAAQICAAECAQAEAhQAAhwBAAmzBxUAARwBAAEcBbMHAWQBswcYAAEiAbMHARwCswcBIgEAAbMHGgABIgKzBwEcAQABIhwAAxwBIgGBAR8AAYEBewABgQEfAAGBAaAFAAECAgABLhsAAYgBAbMHAWQBswcBiAEbAAGIAQFkAQABZAGIARsAAYcBAWQCAAGIARsAAYcBAWQCAAGBARsAAYEBAYcBAQABgQEBhgEbAAGBAQKHAQFkAYEBGwABgQEDAAFkGwABgQEfAAGBAR8AAYEBHwABgQG/BQABZAIAAmR9AAFkHwABZN8GAAFkzGcA")
          }]),
          ruinStoneMedium5: NC("ruinStoneMedium5", {
            x: 16,
            y: 24,
            z: 18
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("JAABZAoAAWQVAAFkHwACZB4AAWT+BgABAgMcAQICHBkABLMHCAACZBIAAR0CswcdAAOzBx0AAWQBHAEiAWQcAAFkARzdBgAGHAECAQACHAEAAQIVAASzBwYAAbMHAgABZBIAAR0DswccAAEcA7MHAwACZBcAAhwCIgFkAQABZAIAAmQYAAEiAhwfAAIctwYAChwBAgEcFQAGswcFAAKzBwFkEQABHAazBwUAAh0BZBEAAhwBswcBHAKzBwEdBQACswcUAAEcAyIBswcBZAQAAhwXAAMcBAABHAFkGQAEHAEAARwBZBwAAxwfAAEcmAIAAYEBHgADgQG4AwAIHAEAAgICAAICEgAHswcFAAKzBxIAB7MHBgABswcSAAEcArMHAhwCswcGAAGzBwFkEwABHAEiAhwBswcGAAGzBwFkFQACswcCHAUAAbMHAWQVAAEcBLMHBAABHBYAAR0CHAIABRwWAAIcAR0GAAEcFgABIgIcHQABIgEcASIdAAEiAhwdAAMcHQABIgEAASIdAAEiAQABIh0AASIBAAEiHQADIhwAAYcBAyIBgQEaAAKBAQMAAYEBAYcBtgMABhwBAAEcAgABAgEcAQABHBIAA7MHAc0BArMHAWQBswcGAAGzBxEABrMHAQABHQYAAbMHEwABHAGIAQGzBwEcAQABswcGAAGzBxQAAYgBARwCAAKzBwUAAWQUAAGHAQEcAwACHBkAAYgBARwDAAIcGQABhwEBHAMAAbMHAYcBAhwBIgEcFQABhwEBHAMAARwBhwEZAAGIAQEiAwABHAGBARkAAYEBARwDAAEcAYEBGQABgQEBHAMAASIBiAEZAAGIAQEiAwABIgGIARkAAYgBASIDAAEiAYEBGQABhwEBIgMAASIBgQEZAAGIAQEiAwABIgGBARkAAYcBAyIBAAEiAYgBGQABhwEBIgEEAWQCIgGIARgAAYEBBAABZAEAAWQBhwG0AwAHHAEAAQIDHAECARwSAASzBwIAAbMHAWQYAAIcA7MHAQABswccAAEcAbMHHgAB3QEBswcDAAIcGQAB3QEBHAQAAhwYAAHeAQEcBQABHBkAAbMHBQACHAEiAhwVAAEcBQABHAGzBxgAARwFAAEcGQABIgUAARwZAAEcBQABHBkAASIFAAEiGQABIgUAARwZAAEiBQABIhkAASIFAAEiGQACIgEAAWQBAAIiGAABgQEBIgMAASIBMAEiAYcBFwABgQEFAAJkAYcBtAMABhwBAgQAAxwSAAWzBwFkBQABswcVAAIcAbMHAgABHAQAAbMHFgAB3QEBswcHAAEcFgAB3QEBswcEAAEcAgABHBYAAd0BAR0HAAGzBxYAAd0BAbMHARwGAAEcFgAB3QEBHAHbAQYAARwBIgEcASITAAHdAQEcAdsBBgACHAEiFQABHAHbAQYAARwXAAEcAdsBBgABswcXAAEiAdsBBAABZAEAASIXAAEiAdsBBAABZAEAASIXAAEiAdsBBgABIhcAASIHAAEiFwABIgYAAWQBIhcAAyIEAAIiFwABIgEEBAABIgEEASIWAAGBAQFkBwABZAGHAbMDAAccAgIEHBMABbMHAgAB0QwBAAJkArMHFgABswcHAAEdFwABswcHAAGzBxcAAbMHBwABswcXAAEcBgACHBYAAd0BAxwFAAEcFgAB3QEBswcHAAEcAiIUAAHdAQEcBwABHAIiFAAB3QEBIgcAAbMHFgAB3QEBHAcAASIWAAHdAQIcBQACHBYAAd0BAxwDAAEcAiIXAAHeAQUAAmQYAAHeAR8AAd4BHwACIgUAAWQBIhYAAYEBASIB2wEFAAFkASIBgQEVAAGBAQFkAdsBBgABZAGHARYAAWQB2wGbAwAEHAECAQACHAECAxwBAhMAAxwBswcGAAFkAbMHFwABHQYAAWQBswcXAAGzBwcAAR0XAAEcBwABswcXAAGzBwYAARwBswcXAAUcAQADHBcAARwHAAEcFgAB3QEBHAcAARwCIhQAAd0BARwHAAGzBxYAAd0BARwHAAEdFgAB3QECHAUAAhwWAAFkASIIHBYAAWQBHAHeAQHRDAQAAc4BARwWAAFkASIB3gEFAAFkARwWAAFkASIB3gEGAAEiFwABIgHeAQYAASIXAAEiAd4BBQACIhYAAYEBAWQB2wEHAAGBARUAAmQB2wGbAwABHAECAhwBAgIAARwCAAIcAgIbAAFkArMHHgACswceAAEdHwABswcZAAEcBQABHRkABhwBswcZAAGzBwUAARwZAAEcBQADHAEiFgABHAUAARwBswcBHAEiFQABZAEiBQABswcYAAFkAhwDAAEcAR0YAAFkBxwZAAEiBAABZAEcGQABIgUAASIZAAEiBQABIhcAAWQBAAMiAgACIhcAAWQBhwEBIgHbAQEEAgABBAEiAYEBFgABZAGBAQcAAYEBFgAC3AGcAwABAgEcAQACHAEAAQIBHAEAAhwBAAEcAQIZAAJkArMHHAABZAEAArMHHgACswceAAEcAbMHHgACHBoAAbMHBRwZAAGIAQEcAmQBAAIcGQABhwEBHAFkAgACHBgAAWQBiAEBHAMABBwBIhYAAYcBARwDAAEcAYcBARwYAAGHAQEdBBwBhwEZAAGBAQMiARwBHQGIARkAAYgBARwBIgEAASIBswcBhwEZAAGIAQIiAQACIgGBARkAAYEBAiIBAAIiAYgBGQABhwECIgEAAiIBiAEZAAGHAQMiAQQBIgGIARgAAYEBBwABgQG1AwACHAEAAQIFHAEAAhwaAAKzBwEdHQACswcdAAEdAbMHAR0dAAOzBx0AAR0BswcBHB0AARwBswcBHB0AAbMHAhwdAAMcGwACZAQcAgACHBcAAWQCHQEcAbMHAxwYAAFkAyIBHQEcGwACIgEdHQABIgEAASIdAAEiAQABIh0AASIBAAEiHQADIhwAAYcBAyIBgQEaAAKHAQMAAoEBtwMAAQIDHAICAQACHAECAQABAh8AAbMHHwABHR8AAR0aAAFkBAABswcaAAFkBAABHBkAAWQFAAEcGQABZAUAARwZAAFkAQABHAIAAhwaAAFkASICAAIcGAACZAEiBRwYAAMiAbMHARwbAAMingEAAYEBHgABhwECgQG8AwACAgEAAhwDAAECGQAB3QECswcDAAGzBxkAAd0BAbMHAdsBAwABHRoAAR0B2wEDAAGzBxoAAbMHHwABHB8AARwfAAEcHwABHB4AARwBIh4AAyIdAAIiAhwbAAMigAUAARwfAAGzBx4AAdwBAbMHHgAB3AGXhwEA")
          }]),
          ruinStoneMedium6: NC("ruinStoneMedium6", {
            x: 21,
            y: 15,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("BwABHIAIAAEcLQABZAsAAWQfAAGWAZ8HAAMCAwACHAMAAQIBAAICAQAFAgsAAYgBAR0BHAEdAYgBA94BAYgBAR0BHAEdAYgBAR0BHAEdAYgBAR0BHAEdAYgBAWQKAAGIAQFkAt4BAYcBA94BAYEBAQAC3gEBiAEB3gECAAGBAQFkAt4BAYgBAZYBCgABgQED3gEBhwED3gEBgQEBAALeAQGIAQHeAQQAAt4BDAABgQED3gEBgQED3gEBhwEBAALeAQGBAQUAAd4BAdsBAYcBCwABhgEBgQEB3gEBgQEBhgEBgQEB3gEBhwEBhgEBgQEB3gEBhwEBhgEBgQEEAAHeAQGHAQGGAQsACoEBAYcBA4EBBQACgQELAAGBAQMAAYEBAwABgQEDAAGBAQcAAYEBiQYAAQIBAAQCAQABHAYABQIBAAECAQABAgkAAR0BAAQdAdsBAwAB7AMMHQoAAR0BZAEdAQABHQHbAQEAAd4BAQAB3QEBHAEAAx0BAAMdAd0BAR0BZAwAAR0BAAEdAdsBAQAB3gEBAAHdAQEdAQADHQEAARwDAAEdAdsBCwABHQEcAQACHQEcAd4BASICHQEAARwBHRMAAYEBATAGHAEAARwBHQEcAR0FAAEcASIBgQELAAGBARIAAR0BgQELAAFkoAYAAQIDAAECARwCAAMCAgACAgEAAgIBAAECCwABHAEdAQABMAHbAQMAAesDCx0BHAsAAR0BAAGzBwEdAdsBAwAB3QEBHQGzBwMdAbMHAx0BswcBAAHbAQsAAd0BAQABswcBHQHbAQMAAd0BAR0BswcDHQGzBwMdAbMHAWQB2wELAAIdAbMHAh0CAAEiAh0BswcDHQGzBwIAAR0CAAHbAQsAAYYBAcwBAb0HAQABHAEAAR0CHAIAAhwBIgEdAgABHAEAASIB2wELAAGBAQYAAdEMDAABgQGqBgABAgEABAIBAAIcAgADAgEABgILAAMdAQABHQQAAWYCHQEvCR0LAAFmAx0B2wEBAAHcAQEAAd0BAR0CAAIdAQAFHQFlCwAB3QEBHAIdAdsBAQAB3AEBAAHdAQEdAQABHAIdAQABHAMdDQAB3QECHQEcAR0BHAHcAQEiAR0BHAEAASIBHQEiAQAEHQEiDAABgQECIgEdAQACHAEiAxwBIgGzBwEdASIBHAEiAQACHAGBAQsAAYEBBAABHQ4AAYEBqwYAAgIBAAECAQADHAcCAgABAgIAAQILAAEaAWQBAAFkARoDAAEaAR0BHAEdAYgBAR0BHAEdARoBAAJkARoLAAEaAwABGgMAARoB3AEBAAHcAQGIAQHcAQEAAewDARoCAAHsAwEaCwABGgMAARoDAAEaAdwBAQAB3AEBhwEB3AEBAAHcAQEaAwABGgsAARoDAAEaAwABGgHcAQEAAdwBAYcBAdwBAQAB3AEBGgMdARoLAAGGAQGBAQGzBwGHAQGGAQGBAQEAAYEBAYYBAYEBAQABgQEBhgEBgQEBAAGBAQGGAQEdARwBIgGGAQsAAYEBAwADhwEIgQEChwEDAAGBAQsAAYEBAwABgQEDAAGBAQMAAYEBAwABhwEDAAGBAYkGAAEcAQABHAIAARwKAAECAQABHAEAARwBAgIcAQABHAgAAd0BCAABZAIAAWQBAAGWAQEAAd0BAQAB3QEBAAHbAQsAAd0BCwABZAMAAd0BAQAB3QEBAAHbAQsAAd0BAwAB2wELAAHdAQEAAd0BAQAB2wELAAHdAQIdASIB2wELAAHdAQIdASIB2wELAAGHAQEdASIBswcBgQELAAGHAQEiAR0BswcBgQELAAGHAQMAAYEBCwABhwEDAAGBAaoGAAEcAQACHAEAAhwBAAEcAQABHAEAAQIDAAEcAQABHAEAAxwKAAHdAQEAAd0BDwAB3QEBAAHbAQsAAd0BAQAB3QEPAAHdAQEAAdsBCwAB3QEBAAHdAQ8AAd0BAQAB2wELAAHdAQEAAd0BDwAB3QEBAAHbAQsAAd0BAR0BAAEcDAABhgEBIgEAARwB2wELAAGHAQMAAYEBCwABhwEBHQEAAb0HAYEBqgYAARwBAAMcAQIDHAEAAxwBAAEcAgABAgIcAQABHAEAARwNAAHbAQsAAd0BAwAB2wEPAAHbAQsAAd0BAwAB2wEPAAHbAQsAAd0BAwAB2wELAAHdAQEcAh0B2wELAAHdAQEcAh0B2wELAAGBAQEcAbMHARwBhwELAAGBAQEcAR0BHAGHAQsAAYcBAwABgQELAAGHAQMAAYEBrAYAAgIBAAECAwABHAIAAhwBAAEcAwABAgEAAQILAAEaAwABGgsAARoB7AMBAAHsAwEaCwABGgMAARoLAAEaAwABGgsAARoDAAEaCwABGgMAARoLAAEaAx0BGgsAARoDHQEaCwABhgECHAEAAYYBCwABhgECHAEAAYYBDwABgQELAAGBAQMAAYEBDwABgQELAAGBAQMAAYEBiwYAAQIBAAECAQABAgIAARwBAAECAgACHAIAAQIBAAECAQABAgsABR0LAAUdCwABZgMdAdsBCwAB3QEDHQHbAQwAARwCHQHbAQsAAd0BARwCHQHbAQwAARwBHQEcAdsBCwAB3QEBHAEAARwB2wEMAAMcAYcBCwABgQEBHAEAARwBgQEPAAGBAQsAAYEBAwABgQGrBgAFAgIAARwFAAIcAQADAgEAAQILAAEcAx0BHAUAAbMHAWQEAAEcAx0BHA0AAbMHAQAB2wEGAAGWAQYAAbMHDwABswcBAAHbAQ0AAbMHDwABswcBAAHbAQ0AAbMHDgABswcBAAEcAdsBDAABHQIcEAABgQELAAGHAQMAAYEBqwYAAwIEAAEcAwABAgEAAhwBAAICAQACAgsABR0BAAHRDAIAAbMHAc8BAbMHAgAB0QwBAAUdDAADHQFkBQABswcFAAHdAQMdDQABHQEvASIB2wEFAAEjBQAB3QECHQ4AAx0B2wEFAAGBAQUAAd0BAx0OAAEcAR0BgQEFAAGGAQUAAYcBAhwBHQGBAQ4AAb0HAYEBBQABhgIFAAGBAQMAAYEBrAYAAQIBAAICAQABHAEAARwBAAECAQABAgIcBAACAgoAAWQBiAEDHQGIAQUAAbMHBQABiAEDHQGIAQoAAZYBAYcBAx0BhwELAAGIAQMdAYEBHAACHQ4AAR0BAAEdAYEBCwABhwEBHQGzBwEdAYEBDQABHAGzBwwAAYYBAwABhgEPAAEjCwABIwMAAYEBDwABgQELAAGHAQMAAYEBDwABgQELAAGBARMAAYEBCwABhwETAAGBAQsAAYcBrwUAAQIBAAMCAQADHAECAgADHAEAAgIBAAICCwAFHQsABR0MAAMdAWQLAAQdHQADHQ0AAx0OAAIdDAABgQEBswcCHAGBAQsAAYEBARwBAAEcAYEBCwABgQETAAGBAW8AAYcBCwABhwETAAGIAQsAAYcBjwUAAQIBAAMCAQABAgIcAwACHAECAQACAgIAAQILAAEcAx0BHAFkCgAEHQEcCwACZAGzBwFkAdsBCwAB3QEBHQGzBwEAAdsBDQABswcBAAHbAQ0AAc8BAQAB2wENAAGzBwEiAdsBDQABswcBIgHbAQwAARwBHQEiAYEBCwABgQECHAEdDAABgQETAAGBAY8BAAGIAZwFAAECAQACAgEAARwBAAMcAQIBHAMAAwIBAAECCwAFHQsABR0LAAFkAR0BAAEdAdsBCwACHQFkAQAB2wELAAFkAR0BAAEdAdsBCwAB3QEBAAEiAR0B2wELAAHbAQEcAQABIgHbAQsAAd0BAQABHQEiAdsBCwABgQEBHAGzBwEiAYEBCwADHAEiAYEBCwABhwETAAGBAW8AAYgBHwABgQGfBQABAgMAAQIEHAQAAQIBAAECDAABiAEDHQGIAQsAAYgBAR0BAAEdAYgBCwABiAEB3AEBAAHcAQGIAQsAAYgBAwABiAELAAGHAQHcAQEAAdwBAYgBCwABhwEDAAGIAQsAAYcBAdwBAQAB3AEBhwEMAAFkAgABgQELAAGGAQGBAQEAAYEBAYYBCwABhgEBhwEBAAGBAQGGAQwAAocBAYEBASMLAAEjA4cBAYEBDwABhwELAAGBAQMAAYEBDwABhwELAAGBARMAAYEBHwABgQHFBQABHAQAAQISAAJkEAABZB8AAZYBsgcAARwBAAEcAgABHPFfAA==")
          }]),
          ruinStoneMedium7: NC("ruinStoneMedium7", {
            x: 16,
            y: 23,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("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")
          }]),
          ruinStoneMedium8: NC("ruinStoneMedium8", {
            x: 14,
            y: 18,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB1QgeAAHeAQHWCBwAAbMHAQAB3gEdAAGzBwEAAd4BHQABHQEAAhwcAAEdAQACHBwAAR0BAAKzBxwAAR0BAAIdHAABswcBAAIdHgACHfsEAAcCGAABZAciGQABgQEFIgGBARsAAd0BAhwcAAGzBwEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABswcBAAIdHAABHQEAAh0cAAGzBwEAAh0eAAIdHQAEHBwAAxwdAAIcnAQAAQICAAMCGgABhwEFIgGHARoABSIbAAGzBwEAAhwcAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwBzAEBAAEcugQAAQICAAMCGgAGIhoAAYgBAc4BAyIBBBsAAbMHAcwBAgABlgEbAAEdAdsBHgABHQHbAR4AAR0B2wEeAAGzBwEvArMHHAABHQHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwCAAEcugQAAQIBAAECAQABAhsAAYgBBSIbAAECAyIBBBsAAbMHAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHNoEAAICAQABAgEAAQIaAAYiGgABgQEFIhwAAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAEdAd0BArMHHAABHQHdAQKzBxwAAR0B3QECswccAAGzBwHdAQIdHAABHQHdAQIdHAABswcB3QECHR4AAh0dAAQcHgACHL0EAAICGgABZAGBAQUiAYcBGgABBAEiAQQBIgEEGwAB3AEfAAHcAR8AAbMHHwABswcfAAEdAQACHBwAAR0BAAIcHAABHQEAArMHHAABHQEAAh0cAAGzBwEAAh0eAAId/QQABQIZAAciGQABgQEBIgIEASIBBAGIARoAAdwBAQAB0QwBAAGWARsAAdwBHwAB3AEfAAGzBx8AAbMHAQACHBwAAbMHAQACHBwAAbMHAQACswccAAGzBwEAAh0cAAGzBwEAAh0eAAId+wQAAgIBAAMCGgABiAEFIgGIARoAASIBBAMiHAABlgGgBwACAhwAASIBgQEBIgGBAQEiGwABiAEBAAGBAQEAAYEBuZcBAA==")
          }]),
          ruinStoneMedium9: NC("ruinStoneMedium9", {
            x: 14,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGBAQUAAYgBHwABgQHcBgABAgIAAQIZAAGzBwETARkDEwGBARkAAYEBAgAB0QwCAAGIARkAAeIHBQABgQEfAAGBAfoGAAICAQACAgEAAgIBAAICFAABgQEBGQQTAQACgQEDHAGBARMAARwGAAOBARYAAYEBBgABiAGZBwABzQEKAAECFAABgQECAAETARkGAAGzBxQAAYEBHwABiAEfAAGIAR8AAYEBHwABgQHABgADAh0AAbMHAYEBARMHAAGBARUAAYEBARwIAAEcFQABHAGHAR4AAoEBHgABiAEBgQEfAAGBAcAGAAECBQABAgEAAQIXAAGHAQUAARMBGQGzBxYAAWQBgQEHAAGHARYAAZYBARwfAAGBAf8GAAMCAwADAhcAAYEBARkBEwEAAxMBGQGzBxcAAR0HAAGIARcAAYEBnwcABAICAAMCFwABswcFEwEZARMBswcXAAEdBAAB0QwCAAEcHwABgQGaBwAFAhgAAYcBAgAFEwGHAR4AAaAIARwfAAGBAR8AAYgB9wYAAQICAAICAgACAhcAAYcBAgACEwEZAhMBswccAAGkAQEAAc4BAYEBHwABgQEfAAGBAfcGAAQCAQACAgEAAQIXAAGzBwGHAQOzBwEdAbMHAh0ZAAGBAQMdAocBAR0ZAAGBAQGIAQGBAQLiBwEdARwbAAGBAQGIAQOBAR0AAoEBAYgB+wYAAmQfAAGWAbaXAQA=")
          }]),
          ruinStoneSmall1: NC("ruinStoneSmall1", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHRDAMAAYgBFgABZAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQYAAWQBhwEXAAGBAQcAAYcBtwYAAbMHAR0F6AcBHAGzBxUAAmRIAAFkHwABZBcAAYEBBgABZAGHAR8AAWS4BgACHQPoBwEdAbMHmQEAAYcBBQABgQEBZB4AAWS5BgABAgGzBwEAAR0BHAEdGgABiAECAAHPAQIAAYgBGQABgQEFAAGIARkAAYEBBQABiAEZAAGGAQUAAYYBGQAChwEDAAKBARkAAYcBBQABgQG7BgABswcBAgEdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGHAQGBAdmuAQA=")
          }]),
          ruinStoneSmall2: NC("ruinStoneSmall2", {
            x: 11,
            y: 8,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8BAgIBswcZAAGzBwMdAbMHAYgBAmQZAAGzBwEcAiIBiAEdAAEingcAArMHAQACAhkAAbMHAYgBAdEMAgABHQGIAQFkGAABswcBiAEDAAGzBwGBAQFkGQABgQEDAAEiAYcBGgABhgEEAAGHARoAAYcB3wYAArMHAgABswcBAhgAAWQBswcBzQEEAAEiAmQXAAEcBQABswe5BwABAgIAAbMHGgACZAEdBQABswcYAAFkAbMHBQABHBkAASKfBwABswcBAh4AAWQCswceAAGzBwEcurcBAA==")
          }]),
          ruinStoneSmall3: NC("ruinStoneSmall3", {
            x: 12,
            y: 9,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcAAWQCswcEAAGHAQGzBxcAAWQBIgGzBwUAAbMHGQABIgUAASKYBwABAgHNAQGzBwEdAgABswcXAAJkAYEBARwFAAGzBxgAAYEBBgABIhgAAYgBBgABIhgAAYYBBgABIhgAAocBHwABhwHABgABswcCAAGzBwEdAQIXAAFkAbMHAdEMBQACHRcAASIHAAEiFwABIgcAASKZBwACAgIAAbMHAQIYAAFkArMHARwDAAEcAbMHGAABHAEiBQABswcfAAEimAcAAwIDAAGzBwECGAAChwEBgQEEAAGHARkAAocBBAABiAEfAAGBAR8AAYYB/wYAAS4eAAGIAQGHAV8AAYcB9K4BAA==")
          }]),
          ruinStoneSmall4: NC("ruinStoneSmall4", {
            x: 9,
            y: 10,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMHAWQdAAHOAQEiHwABIpwHAAEuAQACAhwAAbMHAh0BHBwAARwBAAGzBx8AASKbzwEA")
          }]),
          ruinStoneSmall5: NC("ruinStoneSmall5", {
            x: 13,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMCAQAEAhUAAbMHAhUDDwMVAQ8BswcUAAHdAQEdAwABDwMAAc0BAQABHRQAAd0BAYEBBAABFQQAAR0UAAHdAQGBAQUAARUDAAGIARQAAd0BAYgBBgABDwIAAYEBHQACDwGIAR8AAYEBlQYAAQIBAAQCAQACAgEAAQIUAAFkARwCFQMPAhUBDwEVARwVAAGBAQMAARUFAAGBARUAAeIHBAABDwQAAeIHFQABiAEFAAEPAwABiAEcAAEPAgABgQEcAAG9BwEVAQ8BgQEfAAGBAR8AAYEB9QUAAgIBAAICAwABAhcAAR0BDwEVBA8CFQEPAR0VAAEdCQABHRUAAeIHCQAB4gcVAAGBAQkAAR0fAAGBARsABBUBgQEfAAGIAZUGAAcCAQABAhcAAbMHAw8BFQHMAQEPARUBDwEVAbMHFQABgQEBpAEBAAHeAQEAAQkEAAEdFQAB4gcCAAHeAQEAAQkEAAHiBxUAAYEBAgAB3gEBAAEJBAABgQEYAAHeAQEAAQkEAAGBARgAAd4BAQ8CFQEPARUBDwGIAR8AAYEBHwABgQH2BQACAgEAAwIBAAECAQABAhUAAbMHAQ8BFQMPARUBAAEVAQ8BswcVAAEdAQAB3QECAAGgCAQAAYEBFQABgQEBAAHdAQIAAaAIBAABgQEVAAGBAQEAAd0BBwABiAEXAAHdAQcAAYgBFwAB3QEBDwEVBA8BAAGBARkAAdEMAQABzwEDAAGBAZUGAAMCAgAFAhYAAbMHAQ8DFQEPBBUBHBUAAYEBBAABoAgEAAGzBxUAAYEBCQABHRcAAd0BBwABiAEXAAHdAQcAAYEBFwAB3QEBDwIVAg8CAAGIAR8AAYEBHwABgQH1BQABAgIABAICAAECFgABiAEDFQIPARUBAAEVAQ8BHRUAAR0JAAGIARUAAR0JAAGzBx8AAR0YAAHcAQYAAYEBGAAB3AEGAAGIAR8AAYgBlgYAAwIBAAECAwACAhYAAw8BAAEJAwABFQGzBxoAAQkEAAGzBxoAAQkEAAEdHwABHR8AAYEBHwABgQEfAAGBAR8AAYEB9gUAAQIfAAEVBwABFQGzBx8AAR0fAAGIAR8AAYEBHwABgQEfAAGBAb8GAAECHwABgQEfAAGIAR8AAYEBnwcAAQIfAAEdHwABgQG0nwEA")
          }]),
          ruinStoneSmall6: NC("ruinStoneSmall6", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GC.c)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEBHwABgQEcAAEYAhIBgQEeAAHOAQGHAbcGAAICAgABAgEAAQIBAAICFgABswcBhwECAAEaAxQBGgEdFwABhwEB2wEEAAGgCAEAAYcBFwABgQEB2wEGAAGIAR0AAb0HAQABgQEXAAGBAQIAARIBGAESARgBEgGHAdcGAAECAgADAgEAAgIWAAGzBwGIAQEAARoDFAHOAQEUAbMHHAAB2QEBCwHPAQGIARwAAdkBAQsBAAGGARcAAYEBBQABCwEAAYEBFwABiAECAAISAd4EAhIBhwEfAAGHAbYGAAoCFgABswcBhwEDFAEaAxQBswcBZBYAAYcBBQABoAgBAAGBARcAAYcBBwABgQEXAAGBAQcAAYEBFwABgQECAAEYAxIBGAGHAdgGAAcCGQABhwEBGgIUARoBFAGBAR8AAYEBHwABgQEfAAGBARkAAYcBAQABGAESAhgBgQEZAAGHAQIAAdEMAgABgQG6BgACAgEAAQIbAAGHAQGzBwEaARQBGgKzBx4AAYEBAYgBHgABgQEBhgEeAAKBARoAAYcBAhIBGAGBAQGIARoAAYcBAwABgQG9BgACAhwAAWQBswcBhwEBswcBAAFkHQABgQEeAAHiBwGIAR0AAYEBAeIHAYEBHQABgQEBiAEBgQH+BgAC3AEeAALcAR0AA9wBHQAD3AEdAAPcAdmuAQA=")
          }])
        };
        var tC = zC(4837);

        function JC(CC, FC, zC) {
          const IC = new kC.e;
          for (const cC of zC) {
            const CC = IC.get(cC.chunkX, cC.chunkY, cC.chunkZ);
            if (!(0, wC.C)(CC)) throw new Error(`Duplicate chunk at ${cC.chunkX}, ${cC.chunkY}, ${cC.chunkZ}`);
            IC.set(cC.chunkX, cC.chunkY, cC.chunkZ, cC.rle)
          }
          return new yC.c(CC, {
            x: 0,
            y: 0,
            z: 0
          }, FC, IC)
        }
        const fC = {
            dungeonDraugrLarge1: JC("dungeonDraugrLarge1", {
              x: 21,
              y: 14,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, GC.c)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, GC.c)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABhwaAAgcGAAIHBgABBwCHQIcGAADfwIAAx0YAAN/AQAEHRgAA38CwgIDHRgAA38FHRkAARwBHx0ABB0cAAHCAgMdHgACHR8AAR0fAAEd3AQABhwaAAgcGAAIHBgACBwYAAJ/AR8DfwEfAR0YAAJ/AYEBA38BgQEBHRgAAn8BgQEDfwGBAQEdGAACfwEfA38BHwEdGAAHHxkAAn8BHwEdHAACfwGBAQEdHAACfwGBAQEdHAABfwG9BwEfAR0cAAMfAR3cBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/GQAHfwEdGAAHfwEdGAACfwEfAxwBHxkAA38BHRwAA38BHRwAAn8BvQcBHRwAAX8CvQcBHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/GQAHfxkAB38BHRgAAX8BvRMFfwEdGAABfwHJEwEfAQACHAEfAR0YAAN/AR0cAAN/AR0cAAN/AR0cAAJ/Ab0HAR0cAAIcAR8BHdwEAAccGQAIHBgACBwYAAccAR0YAAd/GQAHfwEdGAAHfwHCAhgAB38BHRgAAn8BHAMAAR8BHRgAA38dAAN/AR0cAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAHHAEdGAAHfwEdGAAHfwHCAhgAB38BwgIYAAd/GQACfwEcAwABHwEdGAADfx0AA38dAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAIHBgABn8BzgEBHRgAB38BwgIYAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfx0AA38BHRwAA38BHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfwEdHAADfwEdHAADfwEdHgABHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/AR0YAAd/GQACfwEfAQACHAEfGQADfwEdHAADfwEdHAADfwEdHAADfx8AAR/dBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/AR0YAAd/AR0YAAF/Ab0TBX8BwgIYAAF/AckTAR8DHAEfGQADfwHCAhwAA38BHRwAA38dAAN/HwABH90EAAccGQAIHBgACBwYAAgcGAAHfxkAB38ZAAd/AR0YAAd/AcICGAACfwEfAxwBHxkAA38BwgIcAAN/AcICHAADfx0AA38eAAEcAR/dBAAGHBoACBwYAAgcGAAIHBgAAn8BHwN/AR8ZAAJ/AYEBA38BgQEZAAJ/AYEBA38BgQEBHRgAAn8BHwN/AR8BHRgABx8ZAAJ/AR8BHRwAAn8BgQEBHRwAAn8BgQEBHRwAAn8BHx0AAx/dBAAGHBoACBwYAAgcGAAIHBgAA38BAALCAgEdGQADfwEAAR0BwgICHRgAA38FHRgAA38CHRwAARwBHz0AAR0CAAEdHAAEHRwAAR0BwgICHRwABB3cBAAGHBoABxwZAAgcGAAIHBgAA38dAAN/AR0cAAN/AR0cAAN/AR0cAAIcAR/9BQAFHBsABxwZAAgcGAAIHBgAA38BHRwAA38BHRwAA38BwgIcAAN/AcICHAACHAEf/QUAAhweAAYcGgAIHBgACBwYAAJ/AR8BHRwAAn8BgQEBHRwAAX8BvQcBgQEBHRwAAr0HAR8BHRwAAx+dBgAEHBwABxwZAAEcAx0EHBgAAsICAh0cAAEdAcICAh0cAAEdAgABHbxeAA==")
            }]),
            dungeonDraugrMedium1: JC("dungeonDraugrMedium1", {
              x: 27,
              y: 14,
              z: 27
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, GC.c)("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")
            }]),
            dungeonDraugrSmall1: JC("dungeonDraugrSmall1", {
              x: 11,
              y: 7,
              z: 11
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, GC.c)("AgAGHBoAAsICBgABHRYAAh0CwgICAAIdAQABHRUABR0BAAMdFwADHQMAAh0BwgIBHRYAAR0FAAEdAsICAR0dAAMdtwYACRwXAAEfB38BHwEdFQABHQGBAQd/AYEBAR0VAAEdAYEBB38BgQEBHRUAAR0BgQEHfwGBAQEdFQABHQGBAQd/AYEBFgABHQUfAhwCHwEdtgYACRwBHRYACX8BHRUAAR0JfwEdFQABHQG9Bwh/AcICFQABHQG9Bwh/AR0VAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYAChwBHRYACX8BHRUAAcICCX8BHRUAAcICCX8BwgIVAAEdAb0HCH8BwgIVAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYABBwDHwMcAR0WAAl/AR0WAAl/FgABwgIJfxYAAR0JfwHCAhYACX8BHRYAAR8BHAYAAR8BHbUGAAQcAx8EHBYABH8B0QwEfxcACX8XAAl/FwAJfxcACX8XAAEfBwABHLYGAAQcAx8EHBUAAR0JfwEdFQABHQl/AR0WAAl/FwAJfxcACX8XAAEfBgACHLYGAAEdCRwBHRUAAR0BzAEIfwHCAhUAAR0JfwEdFQABHQl/FwAJfwEdFgAJfwEdFgABHAQAAxwBHwEdtgYACRwBHRUAAcICCX8BwgIVAAEdCX8WAAEdCX8XAAh/Ab0HAR0WAAl/AR0WAAEfAwAEHAEfAR22BgAJHBYAAR0BHwd/AR8WAAEdAYEBB38BgQEXAAGBAQd/AYEBFwABgQEHfwGBARYAAR0BgQEHfwGBAQEdFQABHQYfARwCHwEdtwYAAx0DHBgABR0FAAEdFQADHQLCAgIAAh0ZAALCAgIABB0cAAIdAcICAR0WAAEdBQABHQLCAhcAAh0FAAMdtq4BAA==")
            }]),
            dungeonMagmaLarge1: JC("dungeonMagmaLarge1", {
              x: 40,
              y: 23,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, GC.c)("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AdMLAtcDAdMLBdcDAhwFABl/BAAdfwMAHX8CAB9/AQAffwIAHn8CAB5/AgAefwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwYAGn8KABR/xQIAChwG1wMDHATXAwYcAQAJHAHXAwEAAdEDBtMLA9cDBNMLAdcDAQAC1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHAbXAwPTCwLXAwHTCwjXAwIcAwAJfwHRDA5/AdEMAn8EABx/BAAcfwQAHn8CAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BgAafwoAB38FAAh/xQIADBwC1wMPHAEAChwB1wMCAAHXAwLTCwzXAw0cAdcDEtMLAdcDCxwB1wMT0wsB1wMLHAHXAxTTCwHXAwscFNcDAhwDABt/BAAcfwQAHH8EAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BQAbfwYAGn8KAAV/CQAGf8UCAB0cAQALHAbXAwUcBdcDDxwB1wMG0wsF1wMF0wsB1wMNHALXAwfTCwPXAwfTCwHXAwwcAdcDEtMLAdcDDRwS1wMDHAMAGn8GABp/BgAafwUAHn8CAB5/AwAdfwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwQAHH8FABt/BgALfwMADH8LAAN/CwAFf8UCAB0cAQANHALXAxwcAtcDAtMLAtcDBRwF1wMQHAHXAwTTCwLXAwMcAtcDA9MLAtcDDhwC1wME0wsG1wME0wsC1wMQHATXAwYcBNcDBRwEAA9/BAAEfwkAEH8CAAV/CAAZfwcAHX8DAB1/AwAdfwMAHX8EABx/BAAcfwQAHH8EABx/BAAcfwUADn8CAAt/BQANfwQACn8GAAp/CAAIfxoAA3/GAgAdHAEALRwC1wMdHATXAwccA9cDEhwF1wMFHATXAyUcBQANfxIADn8SAA9/EQAcfwQAHH8EABx/BAAcfwQAHH8EAA9/AgALfwQAD38DAAp/BQANfwQACn8FAA1/BAAKfwUADH8GAAl/BQAMfwYACX8HAAl/CQAHf+ACAA==")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, GC.c)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, GC.c)("AwAdHAEAnwEcBQAJfwQABBwPAA1/BBwPAA1/BBwPAA1/BBwKfwQAD38DHAp/BAAPfwMcCn8EAA9/AhwBAAp/BQANfwQACn8FAA1/BAAKfwUADX8EAAp/BQANfwQACn8GAAt/BgAJfwYAC38GAAl/BgAKfwcACX8JAAZ/CgAHf+QCABwcAQCfARwGAAF/Ac8BBX8FAAQcDwANfwQcDwANfwQcDwANfwQcCn8FAA1/BBwKfwUADX8EHAp/BQANfwEAAhwBAAp/BQANfwQACn8FAA1/BAAKfwYADH8EAAp/BgALfwUACn8GAAt/BgAJfwcACn8GAAl/CAAIfwcACX8LAAN/DAAEf+YCABwcAgCeARwIAAN/BwAEHBEAC38EHBAADH8EHBAADH8EHAp/BgAMfwQcCn8GAAx/AxwLfwYADH8BAAIcC38HAAt/AwALfwcAC38EAAp/BwALfwQACn8IAAl/BQAKfwgACX8FAAp/CQAHfwcACX8KAAZ/CAAIf4UDABscAgAeHAEAfxwSAAQcEwAHfwIABBwTAAl/BBwSAAp/AxwLfwgACn8DHAt/CAALfwIcC38IAAt/AgALfwgAC38CAAt/CQAKfwIAC38JAAl/AwALfwkACX8DAAt/CgAHfwUACn8LAAN/CQAIfxsAA3+KAwAZHAIAHhwCAH4cLAADfxwACX8XABN/DAAUfwwAFH8MABV/CwAVfwwAFH8MABN/DgAHfwIACX8PAAN/BgAHfxsABH/HAwAdHAIAfhwuAAF/HwAFfxoADn8SAA9/EQAPfxEAD38SAA1/EwANfxQAC38XAAJ/AgADf40EABscAgAeHAIAHhwBAD8cTwAEfxwACX8XAAl/FwAIfxkAB38bAAR/kAUAGhwDAB0cAQAfHAEAHxzAxgEA")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, GC.c)("BRwbAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AA38dAAN/HQADfx0AA38dAAN/HQACfx4AAn8eAAJ/ngMABBwcAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/ngMABBwcAAccGQAHHBkACBwYAAgcGAAIHHgAAX8fAAF/HwACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgABfx8AAX+/AwADHB0ABhwaAAccGQAIHBgACBwYAAgceAABfx8AAX8fAAF/HwABfx8AAX8fAAF/HwABf58EAAEcHwAGHBoABxwZAAgcGAAIHBgACBz4BgAFHBsABxwZAAccGQAIHBgACBz4BgACHB4ABBwcAAYcGgAIHBgACByYBwADHB0ABhwaAAYcGgAHHNnGAQA=")
            }])
          },
          UC = {
            treeMapleLarge1: {
              schematic: pC.treeMapleLarge1,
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
              schematic: pC.treeMapleLarge2,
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
              schematic: pC.treeSpectralLarge1,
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
              schematic: pC.treeSpectralLarge2,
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
              schematic: pC.treePineLarge1,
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
              schematic: pC.treePineLarge2,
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
              schematic: pC.treeJungleLarge1,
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
              schematic: pC.treeJungleLarge2,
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
              schematic: pC.treePalmLarge1,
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
              schematic: pC.treePalmLarge2,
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
              schematic: MC.rockSnowLarge1,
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
              schematic: MC.rockSnowLarge2,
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
              schematic: MC.rockSnowLarge3,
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
              schematic: MC.rockJungleLarge1,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 4,
                localZ: 13,
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 16,
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 22,
                localY: 4,
                localZ: 9,
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge2: {
              schematic: MC.rockJungleLarge2,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge3: {
              schematic: MC.rockJungleLarge3,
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
              schematic: MC.rockJungleLarge4,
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
              schematic: MC.rockJungleLarge5,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge6: {
              schematic: MC.rockJungleLarge6,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            ruinSnowSmall1: {
              schematic: iC.ruinSnowSmall1,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 6,
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 2,
                localZ: 6,
                mobTypeDistribution: new tC.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall2: {
              schematic: iC.ruinSnowSmall2,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 9,
                localZ: 8,
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 2,
                localY: 4,
                localZ: 8,
                mobTypeDistribution: new tC.f([{
                  value: "Frost Golem",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall3: {
              schematic: iC.ruinSnowSmall3,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 10,
                localY: 7,
                localZ: 5,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 2,
                localZ: 5,
                mobTypeDistribution: new tC.f([{
                  value: "Frost Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall4: {
              schematic: iC.ruinSnowSmall4,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new tC.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium1: {
              schematic: iC.ruinSnowMedium1,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 4,
                localZ: 21,
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 6,
                localZ: 8,
                mobTypeDistribution: new tC.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium2: {
              schematic: iC.ruinSnowMedium2,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 6,
                localZ: 3,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 6,
                localZ: 13,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 15,
                localY: 2,
                localZ: 8,
                mobTypeDistribution: new tC.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge1: {
              schematic: iC.ruinSnowLarge1,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 21,
                localY: 20,
                localZ: 27,
                qualityDistribution: new tC.f([{
                  value: wC.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 21,
                localY: 20,
                localZ: 14,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge2: {
              schematic: iC.ruinSnowLarge2,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 27,
                localZ: 2,
                qualityDistribution: new tC.f([{
                  value: wC.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 16,
                localY: 25,
                localZ: 9,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall1: {
              schematic: iC.ruinStoneSmall1,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 0,
                localZ: 4,
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 6,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall2: {
              schematic: iC.ruinStoneSmall2,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 1,
                localZ: 4,
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 6,
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall3: {
              schematic: iC.ruinStoneSmall3,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 0,
                localZ: 4,
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 1,
                localZ: 4,
                mobTypeDistribution: new tC.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall4: {
              schematic: iC.ruinStoneSmall4,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 0,
                localZ: 1,
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 1,
                localY: 2,
                localZ: 2,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall5: {
              schematic: iC.ruinStoneSmall5,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 7,
                localZ: 7,
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 6,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 7,
                localZ: 5,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall6: {
              schematic: iC.ruinStoneSmall6,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 8,
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 7,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium1: {
              schematic: iC.ruinStoneMedium1,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 2,
                localZ: 5,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 9,
                localZ: 13,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium2: {
              schematic: iC.ruinStoneMedium2,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 16,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 0,
                localZ: 9,
                mobTypeDistribution: new tC.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 7,
                localZ: 10,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium3: {
              schematic: iC.ruinStoneMedium3,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 5,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 6,
                localZ: 25,
                mobTypeDistribution: new tC.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium4: {
              schematic: iC.ruinStoneMedium4,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }])
              }, {
                localX: 3,
                localY: 1,
                localZ: 10,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 6,
                localZ: 19,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium5: {
              schematic: iC.ruinStoneMedium5,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 4,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium6: {
              schematic: iC.ruinStoneMedium6,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 3,
                localZ: 20,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 12,
                qualityDistribution: new tC.f([{
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 9,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 16,
                mobTypeDistribution: new tC.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium7: {
              schematic: iC.ruinStoneMedium7,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 18,
                localZ: 9,
                qualityDistribution: new tC.f([{
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 5,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium8: {
              schematic: iC.ruinStoneMedium8,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 6,
                localY: 14,
                localZ: 4,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 2,
                localZ: 2,
                qualityDistribution: new tC.f([{
                  value: wC.g.RARE,
                  weight: 1
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new tC.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium9: {
              schematic: iC.ruinStoneMedium9,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 2,
                localZ: 11,
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 1,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 2,
                localZ: 3,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 2,
                localZ: 9,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium10: {
              schematic: iC.ruinStoneMedium10,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 11,
                localZ: 13,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 23,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 19,
                localZ: 23,
                qualityDistribution: new tC.f([{
                  value: wC.g.RARE,
                  weight: 1
                }, {
                  value: wC.g.EPIC,
                  weight: 2
                }, {
                  value: wC.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 15,
                localZ: 23,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 20,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 3,
                localZ: 2,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium11: {
              schematic: iC.ruinStoneMedium11,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 11,
                localZ: 14,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 14,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 16,
                localZ: 15,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 1,
                localZ: 14,
                mobTypeDistribution: new tC.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge1: {
              schematic: iC.ruinStoneLarge1,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 13,
                localZ: 11,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 22,
                localZ: 19,
                qualityDistribution: new tC.f([{
                  value: wC.g.RARE,
                  weight: 1
                }, {
                  value: wC.g.EPIC,
                  weight: 2
                }, {
                  value: wC.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 18,
                qualityDistribution: new tC.f([{
                  value: wC.g.RARE,
                  weight: 1
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 22,
                localZ: 17,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 14,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 16,
                localZ: 14,
                mobTypeDistribution: new tC.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge2: {
              schematic: iC.ruinStoneLarge2,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 13,
                localZ: 21,
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 22,
                localZ: 22,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 23,
                localZ: 30,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 20,
                qualityDistribution: new tC.f([{
                  value: wC.g.EPIC,
                  weight: 1
                }, {
                  value: wC.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 11,
                localZ: 26,
                qualityDistribution: new tC.f([{
                  value: wC.g.RARE,
                  weight: 1
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 25,
                localZ: 26,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 16,
                localZ: 24,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 2,
                localZ: 26,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 7,
                localZ: 8,
                mobTypeDistribution: new tC.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge3: {
              schematic: iC.ruinStoneLarge3,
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
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 24,
                localZ: 31,
                qualityDistribution: new tC.f([{
                  value: wC.g.EPIC,
                  weight: 1
                }, {
                  value: wC.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 13,
                localZ: 5,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 15,
                localZ: 20,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 1,
                localZ: 22,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 32,
                localY: 2,
                localZ: 23,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 17,
                localY: 2,
                localZ: 13,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 30,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 15,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 25,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 24,
                localZ: 31,
                mobTypeDistribution: new tC.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrSmall1: {
              schematic: fC.dungeonDraugrSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                Ew: -15,
                Zw: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 1,
                localZ: 1,
                qualityDistribution: new tC.f([{
                  value: wC.g.COMMON,
                  weight: 1
                }, {
                  value: wC.g.UNCOMMON,
                  weight: 2
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new tC.f([{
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
              schematic: fC.dungeonDraugrMedium1,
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
                Ew: -40,
                Zw: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 1,
                localZ: 8,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 1,
                localZ: 18,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 13,
                localY: 1,
                localZ: 13,
                mobTypeDistribution: new tC.f([{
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
              schematic: fC.dungeonDraugrLarge1,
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
                Ew: -60,
                Zw: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 4,
                localZ: 30,
                qualityDistribution: new tC.f([{
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }, {
                  value: wC.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 1,
                qualityDistribution: new tC.f([{
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }, {
                  value: wC.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 4,
                localZ: 9,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 38,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 2
                }, {
                  value: wC.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 10,
                localY: 4,
                localZ: 9,
                mobTypeDistribution: new tC.f([{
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
                mobTypeDistribution: new tC.f([{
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
              schematic: fC.dungeonMagmaLarge1,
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
                Ew: -70,
                Zw: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 6,
                localZ: 32,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 33,
                localY: 6,
                localZ: 7,
                qualityDistribution: new tC.f([{
                  value: wC.g.UNCOMMON,
                  weight: 1
                }, {
                  value: wC.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 6,
                localZ: 20,
                qualityDistribution: new tC.f([{
                  value: wC.g.EPIC,
                  weight: 2
                }, {
                  value: wC.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 6,
                localZ: 18,
                qualityDistribution: new tC.f([{
                  value: wC.g.EPIC,
                  weight: 2
                }, {
                  value: wC.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 12,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new tC.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new tC.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new tC.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new tC.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }]
            }
          },
          SC = [{
            Rw: "ruinStoneSmall1",
            frequency: .15
          }, {
            Rw: "ruinStoneSmall2",
            frequency: .15
          }, {
            Rw: "ruinStoneSmall3",
            frequency: .15
          }, {
            Rw: "ruinStoneSmall4",
            frequency: .15
          }, {
            Rw: "ruinStoneMedium1",
            frequency: .15
          }, {
            Rw: "ruinStoneSmall5",
            frequency: .15
          }, {
            Rw: "ruinStoneSmall6",
            frequency: .15
          }, {
            Rw: "ruinStoneMedium2",
            frequency: .15
          }, {
            Rw: "ruinStoneMedium3",
            frequency: .15
          }, {
            Rw: "ruinStoneMedium4",
            frequency: .15
          }, {
            Rw: "ruinStoneMedium5",
            frequency: .15
          }, {
            Rw: "ruinStoneMedium6",
            frequency: .15
          }, {
            Rw: "ruinStoneMedium7",
            frequency: .15
          }, {
            Rw: "ruinStoneMedium8",
            frequency: .15
          }, {
            Rw: "ruinStoneMedium9",
            frequency: .15
          }, {
            Rw: "ruinStoneMedium10",
            frequency: .15
          }, {
            Rw: "ruinStoneMedium11",
            frequency: .15
          }, {
            Rw: "ruinStoneLarge1",
            frequency: .15
          }, {
            Rw: "ruinStoneLarge2",
            frequency: .15
          }, {
            Rw: "ruinStoneLarge3",
            frequency: .15
          }],
          PC = [{
            Rw: "treeMapleLarge1",
            frequency: 1
          }, {
            Rw: "treeMapleLarge2",
            frequency: 1.5
          }],
          WC = {
            ruins: [{
              Rw: "ruinStoneSmall1",
              frequency: .3
            }, {
              Rw: "ruinStoneSmall2",
              frequency: .3
            }, {
              Rw: "ruinStoneSmall3",
              frequency: .3
            }, {
              Rw: "ruinStoneSmall4",
              frequency: .3
            }, {
              Rw: "ruinStoneMedium1",
              frequency: .3
            }, {
              Rw: "ruinStoneSmall5",
              frequency: .3
            }, {
              Rw: "ruinStoneSmall6",
              frequency: .3
            }, {
              Rw: "ruinStoneMedium2",
              frequency: .3
            }, {
              Rw: "ruinStoneMedium3",
              frequency: .3
            }, {
              Rw: "ruinStoneMedium4",
              frequency: .3
            }, {
              Rw: "ruinStoneMedium5",
              frequency: .3
            }, {
              Rw: "ruinStoneMedium6",
              frequency: .3
            }, {
              Rw: "ruinStoneMedium7",
              frequency: .3
            }, {
              Rw: "ruinStoneMedium8",
              frequency: .3
            }, {
              Rw: "ruinStoneMedium9",
              frequency: .3
            }, {
              Rw: "ruinStoneMedium10",
              frequency: .3
            }, {
              Rw: "ruinStoneMedium11",
              frequency: .3
            }, {
              Rw: "ruinStoneLarge1",
              frequency: .3
            }, {
              Rw: "ruinStoneLarge2",
              frequency: .3
            }, {
              Rw: "ruinStoneLarge3",
              frequency: .3
            }],
            trees: [{
              Rw: "treeMapleLarge1",
              frequency: 2
            }, {
              Rw: "treeMapleLarge2",
              frequency: 3
            }]
          },
          VC = {
            ruins: WC.ruins,
            trees: [{
              Rw: "treePineLarge1",
              frequency: 5
            }, {
              Rw: "treePineLarge2",
              frequency: 5
            }]
          },
          aC = [{
            Rw: "dungeonDraugrSmall1",
            frequency: 45
          }, {
            Rw: "dungeonDraugrMedium1",
            frequency: 10
          }, {
            Rw: "dungeonDraugrLarge1",
            frequency: 10
          }, {
            Rw: "dungeonMagmaLarge1",
            frequency: 25
          }],
          HC = SC.map((CC => {
            let {
              Rw: FC
            } = CC;
            return FC
          }));

        function RC(CC) {
          for (var FC = arguments.length, zC = new Array(FC > 1 ? FC - 1 : 0), IC = 1; IC < FC; IC++) zC[IC - 1] = arguments[IC];
          return OC(CC, zC.flat().map((CC => {
            let {
              Rw: FC,
              frequency: zC
            } = CC;
            return {
              prefab: FC,
              frequency: zC
            }
          })))
        }

        function OC(CC, FC) {
          let zC = 0;
          for (const IC of FC) zC += IC.frequency;
          if (zC > 100) throw new Error(`Total frequency of prefabs exceeds 100: ${zC}`);
          return {
            density: CC,
            frequencyParams: {
              noPrefabFrequency: 100 - zC,
              prefabFrequencies: FC
            }
          }
        }
        class bC {
          constructor(CC, FC, zC, IC, wC) {
            let {
              oreGenerator: cC
            } = wC, yC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
            this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.yn = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightmapSimplex = void 0, this.worldGenerator = void 0, this.oreGenerator = void 0, this.floraGenerator = void 0, this.maxCactusHeight = 4, this.grassChance = .0225, this.tallGrassChance = .0025, this.cornChance = 0, this.spectralGrassChance = 0, this.pineGrassChance = 0, this.pineFernChance = 0, this.jungleTallGrassChance = 0, this.catnipChance = 0, this.autumnFernChance = 0, this.maxFloraHeight = this.maxCactusHeight, this.flowerPatchDistApart = 35, this.defaultFlowerInsidePatchSpawnChance = .5, this.defaultFlowerPatchRadius = 3, this.poppyChance = 100, this.daisyChance = 100, this.pinkTulipChance = 100, this.cactusChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.bluebellChance = 0, this.alliumChance = 0, this.fallenMapleLeavesChance = 0, this.fallenCherryLeavesChance = 0, this.melonChance = 0, this.watermelonChance = 0, this.pumpkinChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cottonChance = 0, this.chiliPepperChance = 0, this.lavaChiliPepperChance = 0, this.shadowRoseChance = 0, this.fallenPineConeChance = 0, this.mapleTreeChance = 1, this.pineTreeChance = 0, this.plumTreeChance = 0, this.cedarTreeChance = 0, this.aspenTreeChance = 0, this.jungleTreeChance = 0, this.palmTreeChance = 0, this.autumnMapleTreeChance = 0, this.pearTreeChance = 0, this.cherryTreeChance = 0, this.spectralTreeChance = 0, this.mangoTreeChance = 0, this.autumnAspenTreeChance = 0, this.deadTreeChance = 0, this.fallenLogChance = 0, this.waterKept = 1, this.strataDepth = 0, this.maxSurfacePrefabRelief = null, this.key = "base", this.seed = void 0, this.tags = [], this.totalTreeChance = void 0, this.treeChances = void 0, this.prefabDataPerType = void 0, this.yn = CC, this.blockMetadata = FC, this.seed = IC, this.topsoilBlockType = FC["Grass Block"].id, this.lowsoilBlockType = FC.Dirt.id, this.topwaterBlockType = FC.Water.id, this.worldGenerator = zC, this.oreGenerator = cC;
            const kC = Math.ceil(zC.prefabSize / 2),
              GC = {
                [gC.k.SURFACE]: yC,
                [gC.k.UNDERGROUND]: RC(gC.i.MEDIUM, aC)
              };
            this.prefabDataPerType = Object.fromEntries(Object.values(gC.k).filter((CC => Number.isInteger(CC))).map((CC => Number(CC))).map((CC => {
              const FC = GC[CC];
              if (!FC || 0 === FC.frequencyParams.prefabFrequencies.length) return [CC, null];
              const {
                density: IC,
                frequencyParams: wC
              } = FC;
              return [CC, {
                density: IC,
                distribution: new tC.f([...wC.noPrefabFrequency > 0 ? [{
                  weight: wC.noPrefabFrequency,
                  value: null
                }] : [], ...wC.prefabFrequencies.map((CC => {
                  let {
                    prefab: FC,
                    frequency: IC
                  } = CC;
                  const wC = "string" === typeof FC ? {
                      ...UC[FC],
                      name: FC
                    } : FC,
                    cC = wC.name;
                  if ("string" !== typeof FC && Object.hasOwn(UC, cC)) throw new Error(`Prefab definition "${cC}" has a built-in prefab's name`);
                  const gC = Math.floor(Math.sqrt(wC.clearingRadiusSquared));
                  if (gC > kC) throw new Error(`Prefab ${cC} has clearing radius ${gC} which is greater than the world generator's prefab radius ${kC}`);
                  if (wC.groundingRadius > zC.maxPrefabGroundingRadius) throw new Error(`Prefab ${cC} has grounding radius ${wC.groundingRadius} which is greater than the world generator's max prefab grounding radius of ${zC.maxPrefabGroundingRadius}`);
                  if ("centre" !== wC.groundingPoints && 0 === wC.groundingPoints.length) throw new Error(`Prefab ${cC} has no grounding points`);
                  const yC = wC.schematic.dimensions;
                  if (yC.x > zC.prefabSize || yC.y > zC.prefabSize || yC.z > zC.prefabSize) throw new Error(`Prefab ${cC} has dimensions ${JSON.stringify(yC)} which are too large for the world generator's prefab size of ${zC.prefabSize}`);
                  return {
                    weight: IC,
                    value: {
                      ...wC,
                      dimensionX: yC.x,
                      dimensionY: yC.y,
                      dimensionZ: yC.z
                    }
                  }
                }))])
              }]
            })))
          }
          init() {
            this.floraGenerator = new cC.d(this.blockMetadata, this.yn, `${this.seed}flora`, this.grassChance, this.tallGrassChance, this.cornChance, this.spectralGrassChance, this.pineGrassChance, this.pineFernChance, this.jungleTallGrassChance, this.catnipChance, this.autumnFernChance, {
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
              treeType: wC.q.Maple,
              chance: this.mapleTreeChance
            }, {
              treeType: wC.q.Pine,
              chance: this.pineTreeChance
            }, {
              treeType: wC.q.Plum,
              chance: this.plumTreeChance
            }, {
              treeType: wC.q.Cedar,
              chance: this.cedarTreeChance
            }, {
              treeType: wC.q.Aspen,
              chance: this.aspenTreeChance
            }, {
              treeType: wC.q.Jungle,
              chance: this.jungleTreeChance
            }, {
              treeType: wC.q.Palm,
              chance: this.palmTreeChance
            }, {
              treeType: wC.q.AutumnMaple,
              chance: this.autumnMapleTreeChance
            }, {
              treeType: wC.q.Pear,
              chance: this.pearTreeChance
            }, {
              treeType: wC.q.Cherry,
              chance: this.cherryTreeChance
            }, {
              treeType: wC.q.Spectral,
              chance: this.spectralTreeChance
            }, {
              treeType: wC.q.Mango,
              chance: this.mangoTreeChance
            }, {
              treeType: wC.q.AutumnAspen,
              chance: this.autumnAspenTreeChance
            }, {
              treeType: wC.q.Dead,
              chance: this.deadTreeChance
            }, {
              treeType: wC.q.FallenLog,
              chance: this.fallenLogChance
            }], this.totalTreeChance = 0;
            for (const {
                chance: CC
              }
              of this.treeChances) this.totalTreeChance += CC
          }
          xzId(CC, FC) {
            return `${CC}|${FC}`
          }
          getHeightmapVal(CC, FC) {
            return this.offsettedHeight + this._heightmapSimplex.getOctaves(CC, FC)
          }
          carveGround(CC, FC, zC) {
            return null
          }
          getTopsoilBlock(CC, FC, zC) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(CC, FC, zC, IC) {
            return this.lowsoilBlockType
          }
          getStrataBlock(CC, FC, zC, IC) {
            return 0
          }
          wastelandTables() {
            return null
          }
          getDryBedBlock(CC, FC, zC) {
            return this.getTopsoilBlock(CC, FC, zC)
          }
          getTotalTreeChance() {
            return this.totalTreeChance
          }
          hasPrefabs(CC, FC) {
            const zC = this.prefabDataPerType[CC];
            return null !== zC && zC.density === FC
          }
          canPlaceSurfacePrefab(CC, FC) {
            return !0
          }
          allowsPrefab(CC, FC, zC, IC, wC) {
            return !0
          }
          getRandomPrefab(CC, FC, zC) {
            const IC = this.prefabDataPerType[FC];
            return null === IC || IC.density !== zC ? null : IC.distribution.sample(CC)
          }
        }
        class xC extends bC {
          constructor(CC, FC, zC, wC, cC) {
            super(CC, FC, zC, `${wC}Desert`, cC, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.treeMinDist = null, this.topsoilBlockType = FC.Sand.id, this.lowsoilBlockType = FC.Sand.id, this._heightmapSimplex = new IC.e([{
              amplitude: 2,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${wC}DesertBiomeHeightMap`)
          }
        }
        class ZC extends xC {
          constructor() {
            super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
          }
        }
        class EC extends xC {
          constructor(CC, FC, zC, cC, yC) {
            super(CC, FC, zC, cC, yC, RC(gC.i.VERY_HIGH, [{
              Rw: "treePalmLarge1",
              frequency: 45
            }, {
              Rw: "treePalmLarge2",
              frequency: 45
            }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(wC.d.OASIS), this._heightmapSimplex = new IC.e([{
              amplitude: 1,
              frequency: 1 / 90
            }, {
              amplitude: .5,
              frequency: 1 / 35
            }], `${cC}OasisBiomeHeightMap`)
          }
          canPlaceSurfacePrefab(CC, FC) {
            return !(this.worldGenerator.getDistToLakeEdge(CC, FC, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
          }
        }
        class QC extends xC {
          constructor(CC, FC, zC, IC, wC) {
            super(CC, FC, zC, `${IC}RedDesert`, wC), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = FC["Red Sand"].id, this.lowsoilBlockType = FC["Red Sand"].id
          }
        }
        class DC extends bC {
          constructor(CC, FC, zC, cC, yC) {
            super(CC, FC, zC, `${cC}Plains`, yC, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : RC(gC.i.MEDIUM, SC, PC)), this.key = "plains", this.grassChance = .162, this.tallGrassChance = .016, this.flowerPatchDistApart = 20, this.forgetMeNotChance = 100, this.whiteTulipChance = 100, this.orangeTulipChance = 100, this.redTulipChance = 100, this.dandelionChance = 100, this.alliumChance = 100, this.watermelonChance = 20, this.cottonChance = 30, this.tags.push(wC.d.PLAINS), this.topsoilBlockType = FC["Grass Block"].id, this.lowsoilBlockType = FC.Dirt.id, this.treeMinDist = 75, this._heightmapSimplex = new IC.e([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${cC}PlainsBiomeHeightMap`)
          }
        }
        class uC extends DC {
          constructor() {
            super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
          }
        }
        class qC extends DC {
          constructor(CC, FC, zC, IC, wC) {
            super(CC, FC, zC, IC, wC, RC(gC.i.MEDIUM, [{
              Rw: "treeMapleLarge1",
              frequency: 6
            }, {
              Rw: "treeMapleLarge2",
              frequency: 9
            }])), this.key = "meadowPlains", this.grassChance = .12, this.tallGrassChance = .24, this.cornChance = 25e-5, this.flowerPatchDistApart = 5
          }
        }
        class dC extends DC {
          constructor(CC, FC, zC, IC, wC) {
            super(CC, FC, zC, IC, wC, RC(gC.i.MEDIUM, PC)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 10, this.cottonChance = 0, this.topsoilBlockType = FC.Snow.id, this.topwaterBlockType = FC.Ice.id
          }
        }
        class hC extends bC {
          constructor(CC, FC, zC, wC, cC) {
            super(CC, FC, zC, `${wC}Forest`, cC, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : RC(gC.i.MEDIUM, WC.ruins, WC.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance = 8, this.brownMushroomChance = 8, this.fatRedMushroomChance = 8, this.fatBrownMushroomChance = 8, this.melonChance = 30, this.topsoilBlockType = FC["Grass Block"].id, this.lowsoilBlockType = FC.Dirt.id, this.treeMinDist = 6, this._heightmapSimplex = new IC.e([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${wC}ForestBiomeHeightMap`)
          }
        }
        class TC extends hC {
          constructor() {
            super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
          }
        }
        class BC extends hC {
          constructor() {
            super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
          }
        }
        class XC extends hC {
          constructor(CC, FC, zC, IC, cC) {
            super(CC, FC, zC, IC, cC, RC(gC.i.MEDIUM, WC.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autumnAspenTreeChance = 1, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.tags.push(wC.d.AUTUMN)
          }
        }
        class mC extends hC {
          constructor(CC, FC, zC, IC, wC) {
            super(CC, FC, zC, IC, wC, RC(gC.i.HIGH, [{
              Rw: "treeJungleLarge1",
              frequency: 20
            }, {
              Rw: "treeJungleLarge2",
              frequency: 20
            }, {
              Rw: "rockJungleLarge1",
              frequency: 8
            }, {
              Rw: "rockJungleLarge2",
              frequency: 8
            }, {
              Rw: "rockJungleLarge3",
              frequency: 8
            }, {
              Rw: "rockJungleLarge4",
              frequency: 8
            }, {
              Rw: "rockJungleLarge5",
              frequency: 8
            }, {
              Rw: "rockJungleLarge6",
              frequency: 8
            }])), this.key = "jungleForest", this.minDistanceFromOrigin = 200, this.grassChance = .01, this.tallGrassChance = .02, this.jungleTallGrassChance = .04, this.catnipChance = .02, this.flowerPatchDistApart = 12, this.melonChance = 0, this.fatRedMushroomChance = 12, this.fatBrownMushroomChance = 12, this.aspenTreeChance = 0, this.mapleTreeChance = 0, this.jungleTreeChance = 10, this.palmTreeChance = 2, this.mangoTreeChance = 2, this.topsoilBlockType = FC["Jungle Grass Block"].id
          }
        }
        class LC extends hC {
          constructor(CC, FC, zC, IC, wC) {
            super(CC, FC, zC, IC, wC, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : RC(gC.i.MEDIUM, VC.ruins, VC.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this.pineFernChance = .01, this.flowerPatchDistApart = 15, this.melonChance = 0, this.fallenPineConeChance = 250, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.pineTreeChance = 15, this.cedarTreeChance = 1, this.cranberryChance = 1, this.topsoilBlockType = FC["Pine Grass Block"].id
          }
        }
        class lC extends LC {
          constructor(CC, FC, zC, IC, wC) {
            super(CC, FC, zC, IC, wC), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChance = 10, this.fallenPineConeChance = 5, this.pineGrassChance = .004, this.pineFernChance = .001, this.topsoilBlockType = FC.Snow.id, this.topwaterBlockType = FC.Ice.id
          }
        }
        class eC extends hC {
          constructor(CC, FC, zC, IC, wC) {
            super(CC, FC, zC, `${IC}Blue`, wC), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class sC extends hC {
          constructor(CC, FC, zC, IC, wC) {
            super(CC, FC, zC, IC, wC, RC(gC.i.MEDIUM, WC.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadius = 10, this.fallenCherryLeavesChance = 500, this.melonChance = 0, this.poppyChance = 0, this.daisyChance = 50, this.pinkTulipChance = 150, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class jC extends bC {
          constructor(CC, FC, zC, wC, cC) {
            super(CC, FC, zC, `${wC}RollingHills`, cC), this.key = "rollingHills", this.riceChance = 30, this.topsoilBlockType = FC["Grass Block"].id, this.treeMinDist = 25, this.offsettedHeight = 20, this._heightmapSimplex = new IC.e([{
              amplitude: 20,
              frequency: .005
            }, {
              amplitude: 4,
              frequency: 1 / 70
            }], `${wC}RollingHillsBiomeHeightMap`)
          }
        }
        class KC extends bC {
          constructor(CC, FC, zC, wC, cC) {
            super(CC, FC, zC, `${wC}SnowyMountains`, cC), this.key = "snowyMountains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.ridgedNoiseAmplitude = void 0, this.ridgedNoiseOctave1 = void 0, this.ridgedNoiseOctave2 = void 0, this.nonRidgedNoise = void 0, this.treeMinDist = 50, this.offsettedHeight = 0, this.ridgedNoiseOctave1 = new IC.e([{
              amplitude: 80,
              frequency: .005
            }], `${wC}SnowyMountainsBiomeRidgedNoise`), this.ridgedNoiseOctave2 = new IC.e([{
              amplitude: 20,
              frequency: 1 / 120
            }], `${wC}SnowyMountainsBiomeRidgedNoiseOctave2`), this.nonRidgedNoise = new IC.e([{
              amplitude: 8,
              frequency: 1 / 120
            }], `${wC}SnowyMountainsBiomeNonRidgedNoise`), this.ridgedNoiseAmplitude = (0, IC.r)(this.ridgedNoiseOctave1) + (0, IC.r)(this.ridgedNoiseOctave2)
          }
          getHeightmapVal(CC, FC) {
            const zC = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(CC, FC)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(CC, FC));
            return this.offsettedHeight + zC + this.nonRidgedNoise.getOctaves(CC, FC)
          }
          getTopsoilBlock(CC, FC, zC) {
            return FC > 80 ? this.blockMetadata.Snow.id : FC > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
          }
          getLowsoilBlockType(CC, FC, zC, IC) {
            return FC > 85 && FC >= IC - 2 ? this.blockMetadata.Snow.id : FC > 57 ? this.blockMetadata.Stone.id : FC > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
          }
        }
        class YC extends DC {
          constructor(CC, FC, zC, wC, cC) {
            super(CC, FC, zC, wC, cC, RC(gC.i.HIGH, [{
              Rw: "treeSpectralLarge1",
              frequency: 4
            }, {
              Rw: "treeSpectralLarge2",
              frequency: 4
            }, {
              Rw: "rockSnowLarge1",
              frequency: 18
            }, {
              Rw: "rockSnowLarge2",
              frequency: 18
            }, {
              Rw: "rockSnowLarge3",
              frequency: 18
            }, {
              Rw: "ruinSnowSmall1",
              frequency: 4
            }, {
              Rw: "ruinSnowSmall2",
              frequency: 4
            }, {
              Rw: "ruinSnowSmall3",
              frequency: 4
            }, {
              Rw: "ruinSnowSmall4",
              frequency: 4
            }, {
              Rw: "ruinSnowMedium1",
              frequency: 4
            }, {
              Rw: "ruinSnowMedium2",
              frequency: 4
            }, {
              Rw: "ruinSnowLarge1",
              frequency: 3
            }, {
              Rw: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsPlains", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .02, this.spectralTreeChance = 1, this.shadowRoseChance = 8, this.topsoilBlockType = FC["Packed Snow"].id, this.lowsoilBlockType = FC.Snow.id, this.topwaterBlockType = FC.Ice.id, this._heightmapSimplex = new IC.e([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${wC}FrozenBadlandsPlainsHeightMap`)
          }
        }
        class rC extends hC {
          constructor(CC, FC, zC, wC, cC) {
            super(CC, FC, zC, wC, cC, RC(gC.i.HIGH, [{
              Rw: "treeSpectralLarge1",
              frequency: 8
            }, {
              Rw: "treeSpectralLarge2",
              frequency: 8
            }, {
              Rw: "rockSnowLarge1",
              frequency: 4
            }, {
              Rw: "rockSnowLarge2",
              frequency: 4
            }, {
              Rw: "rockSnowLarge3",
              frequency: 4
            }, {
              Rw: "ruinSnowSmall1",
              frequency: 6
            }, {
              Rw: "ruinSnowSmall2",
              frequency: 6
            }, {
              Rw: "ruinSnowSmall3",
              frequency: 6
            }, {
              Rw: "ruinSnowSmall4",
              frequency: 6
            }, {
              Rw: "ruinSnowMedium1",
              frequency: 4
            }, {
              Rw: "ruinSnowMedium2",
              frequency: 4
            }, {
              Rw: "ruinSnowLarge1",
              frequency: 3
            }, {
              Rw: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsForest", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.melonChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.brownMushroomChance = 0, this.fatBrownMushroomChance = 0, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .08, this.spectralTreeChance = 8, this.shadowRoseChance = 8, this.topsoilBlockType = FC["Packed Snow"].id, this.lowsoilBlockType = FC.Snow.id, this.topwaterBlockType = FC.Ice.id, this.treeMinDist = 7, this._heightmapSimplex = new IC.e([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${wC}FrozenBadlandsForestHeightMap`)
          }
        }
        class AC extends bC {
          constructor(CC, FC, zC, cC, gC, yC) {
            super(CC, FC, zC, `${cC}Custom_${yC.Fc}_${yC.zc}`, gC), this.key = "custom", this.grassChance = 0, this.tallGrassChance = 0, this.mapleTreeChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.flowerPatchDistApart = null, this.treeMinDist = null, this.topsoilBlockType = (0, wC.y)(yC.Fc, FC), this.lowsoilBlockType = (0, wC.y)(yC.zc, FC), this._heightmapSimplex = new IC.e([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${cC}CustomBiomeHeightMap`)
          }
        }
      },
      66869: (CC, FC, zC) => {
        zC.d(FC, {
          b: () => vC,
          e: () => tC,
          i: () => iC,
          l: () => MC
        });
        var IC = zC(66822),
          wC = zC(66832),
          cC = zC(66768),
          gC = zC(467),
          yC = zC(66763),
          kC = zC(4837),
          GC = zC(66813);
        class vC {
          constructor(CC, FC, zC, wC, gC, kC) {
            this.biomePointGen = void 0, this.biomeOffsetSimplex = void 0, this.biomeOffsetBound = void 0, this.veryHighSurfacePrefabCells = new WeakMap, this.baseBiome = void 0, this.biomesTotalFrequency = void 0, this.ow = void 0, this.anyStrata = void 0, this.biomeFrequencies = void 0, this.seed = void 0, this.blockMetadata = void 0, this.yn = void 0, this.mostRecentlyAccessedPtForBiome = [0, 0], this.mostRecentlyAccessedBiome = void 0, this.biomesByPoint = new Map, this.mostRecentlyAccessedModifierPt = [0, 0], this.mostRecentlyAccessedModifier = void 0, this.lastBiomeOffsetAtX = NaN, this.lastBiomeOffsetAtZ = NaN, this.lastBiomeOffsets = [0, 0], this.lastScatteredLakeCellX = NaN, this.lastScatteredLakeCellZ = NaN, this.lastScatteredLakeCellResult = !1, this.seed = zC, this.blockMetadata = gC, this.yn = wC, this.biomePointGen = new yC.c("biome", 150, !1, !0, zC, 3, wC), this.biomeOffsetSimplex = new cC.e([{
              amplitude: 1,
              frequency: .2
            }, {
              amplitude: 5,
              frequency: 1 / 70
            }], `${zC}BiomeOffsetSimplex`), this.biomeOffsetBound = Math.ceil((0, cC.r)(this.biomeOffsetSimplex)), this.baseBiome = new IC.h(wC, gC, CC, zC, {
              oreGenerator: FC
            }), this.baseBiome.init(), this.ow = kC, this.anyStrata = kC.some((CC => {
              let {
                biome: FC
              } = CC;
              return FC.strataDepth > 0
            })), this.biomesTotalFrequency = 0, this.biomeFrequencies = new Array(this.ow.length);
            for (let IC = 0; IC < this.ow.length; IC++) {
              const CC = this.ow[IC],
                {
                  biome: FC,
                  frequency: zC,
                  altBiome: wC
                } = CC;
              if (this.biomeFrequencies[IC] = zC, null !== wC) {
                if (wC.init(), wC.minDistanceFromOrigin > 0) throw new Error(`Alt Biomes cannot have non-zero minDistanceFromOrigin: biomeId = ${IC}`);
                let CC = !1;
                for (let FC = 0; FC < this.ow.length; FC++)
                  if (this.ow[FC].biome === wC) {
                    CC = !0;
                    break
                  } if (!CC) throw new Error(`Alt Biome not found in list of biomes: biomeId = ${IC}`)
              } else if (FC.minDistanceFromOrigin > 0) throw new Error(`Biome has non-zero minDistanceFromOrigin, but no altBiome: biomeId = ${IC}`);
              this.biomesTotalFrequency += zC, FC.init()
            }
          }
          generate(CC, FC) {
            const [zC, IC] = this.getBiomeOffsets(CC, FC), wC = this.biomePointGen.getKClosestPointsWithWeights(CC + zC, FC + IC, 60), cC = [];
            for (let gC = 0; gC < wC.length; gC++) {
              const CC = wC[gC],
                {
                  biome: FC,
                  biomeId: zC
                } = this.getBiomeForBiomePoint(CC.pt),
                IC = {
                  weight: CC.weight,
                  biome: FC,
                  biomeId: zC,
                  biomeModifiers: null
                };
              0 === gC && (IC.biomeModifiers = this.getBiomeModifiersForBiomePoint(CC.pt)), cC.push(IC)
            }
            return cC
          }
          getBiome(CC, FC) {
            const [zC, IC] = this.getBiomeOffsets(CC, FC), wC = this.biomePointGen.getClosestPoint(CC + zC, FC + IC);
            return this.getBiomeForBiomePoint(wC)
          }
          regionMayHaveScatteredLakes(CC, FC) {
            const zC = this.biomePointGen.gridSize;
            if (CC >= this.lastScatteredLakeCellX * zC + this.biomeOffsetBound && CC < (this.lastScatteredLakeCellX + 1) * zC - this.biomeOffsetBound && FC >= this.lastScatteredLakeCellZ * zC + this.biomeOffsetBound && FC < (this.lastScatteredLakeCellZ + 1) * zC - this.biomeOffsetBound) return this.lastScatteredLakeCellResult;
            const [IC, wC] = this.getBiomeOffsets(CC, FC), cC = CC + IC, gC = FC + wC, yC = this.biomePointGen.getCellCoordFromGlobalCoord(cC, gC), kC = yC[0], GC = yC[1];
            if (kC === this.lastScatteredLakeCellX && GC === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
            let vC = !1;
            for (const pC of this.biomePointGen.getPointsAroundPoint(cC, gC))
              if (this.getBiomeForBiomePoint(pC).biome.hasScatteredLakes) {
                vC = !0;
                break
              } return this.lastScatteredLakeCellX = kC, this.lastScatteredLakeCellZ = GC, this.lastScatteredLakeCellResult = vC, vC
          }
          regionMayHaveVeryHighSurfacePrefabs(CC, FC, zC, IC) {
            const cC = this.biomePointGen.gridSize,
              gC = Math.floor((CC - this.biomeOffsetBound) / cC),
              yC = Math.floor((FC - this.biomeOffsetBound) / cC),
              kC = Math.floor((zC + this.biomeOffsetBound) / cC),
              GC = Math.floor((IC + this.biomeOffsetBound) / cC);
            for (let vC = gC; vC <= kC; vC++)
              for (let CC = yC; CC <= GC; CC++) {
                const FC = this.biomePointGen.getPointsAroundPoint(vC * cC, CC * cC);
                let zC = this.veryHighSurfacePrefabCells.get(FC);
                if (void 0 === zC) {
                  zC = !1;
                  for (const CC of FC)
                    if (this.getBiomeForBiomePoint(CC).biome.hasPrefabs(wC.k.SURFACE, wC.i.VERY_HIGH)) {
                      zC = !0;
                      break
                    } this.veryHighSurfacePrefabCells.set(FC, zC)
                }
                if (zC) return !0
              }
            return !1
          }
          getBiomeOffsets(CC, FC) {
            if (CC === this.lastBiomeOffsetAtX && FC === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
            const zC = Math.floor(this.biomeOffsetSimplex.getOctaves(CC, FC)),
              IC = Math.floor(this.biomeOffsetSimplex.getOctaves(CC + 500, FC + 860));
            return this.lastBiomeOffsetAtX = CC, this.lastBiomeOffsetAtZ = FC, this.lastBiomeOffsets[0] = zC, this.lastBiomeOffsets[1] = IC, this.lastBiomeOffsets
          }
          getBiomeForBiomePoint(CC) {
            if (this.mostRecentlyAccessedBiome && CC[0] === this.mostRecentlyAccessedPtForBiome[0] && CC[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
            const FC = (0, GC.d)(CC[0], CC[1]);
            let zC = this.biomesByPoint.get(FC);
            return void 0 === zC && (zC = this.pickBiomeForBiomePoint(CC), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(FC, zC)), this.mostRecentlyAccessedBiome = zC, this.mostRecentlyAccessedPtForBiome[0] = CC[0], this.mostRecentlyAccessedPtForBiome[1] = CC[1], zC
          }
          pickBiomeForBiomePoint(CC) {
            const FC = Math.max(Math.abs(CC[0]), Math.abs(CC[1])),
              zC = new kC.g(`${CC[0]}|${CC[1]}|${this.seed}`);
            let IC = NC(this.biomeFrequencies, this.biomesTotalFrequency, zC),
              wC = this.ow[IC].biome;
            if (FC < wC.minDistanceFromOrigin) {
              wC = this.ow[IC].altBiome;
              for (let CC = 0; CC < this.ow.length; CC++)
                if (this.ow[CC].biome === wC) {
                  IC = CC;
                  break
                }
            }
            return {
              biome: wC,
              biomeId: IC
            }
          }
          getBiomeModifiersForBiomePoint(CC) {
            if (this.mostRecentlyAccessedModifier && CC[0] === this.mostRecentlyAccessedModifierPt[0] && CC[1] === this.mostRecentlyAccessedModifierPt[1]) return this.mostRecentlyAccessedModifier;
            const {
              biomeId: FC
            } = this.getBiomeForBiomePoint(CC), {
              Ic: zC,
              stoneFrequencies: IC,
              stonesTotalFrequency: wC
            } = this.ow[FC], cC = {
              stoneTypeId: zC[NC(IC, wC, new kC.g(`${CC[0]}|${CC[1]}|${this.seed}Modifiers`))].stoneId
            };
            return this.mostRecentlyAccessedModifier = cC, this.mostRecentlyAccessedModifierPt[0] = CC[0], this.mostRecentlyAccessedModifierPt[1] = CC[1], cC
          }
          getBiomeInfoForChunkFill(CC, FC, zC) {
            const IC = {
              biomeIds: new cC.c(this.yn, [CC, FC]),
              stoneTypeIds: new cC.c(this.yn, [CC, FC])
            };
            for (let wC = CC; wC < CC + this.yn; wC++)
              for (let CC = FC; CC < FC + this.yn; CC++) IC.biomeIds.set(wC, CC, zC.biomeId(wC, CC)), IC.stoneTypeIds.set(wC, CC, zC.stoneTypeId(wC, CC));
            return IC
          }
          getBiomeFromId(CC) {
            return this.ow[CC].biome
          }
        }

        function pC(CC) {
          let FC = 0;
          const zC = [];
          for (const IC of CC) FC += IC.frequency, zC.push(IC.frequency);
          return {
            Ic: CC,
            stoneFrequencies: zC,
            stonesTotalFrequency: FC
          }
        }

        function nC(CC) {
          return [{
            stoneId: CC.Stone.id,
            frequency: 100
          }, {
            stoneId: CC.Andesite.id,
            frequency: 4
          }, {
            stoneId: CC.Diorite.id,
            frequency: 2
          }, {
            stoneId: CC.Granite.id,
            frequency: 1
          }]
        }

        function MC(CC) {
          return pC(nC(CC))
        }

        function NC(CC, FC, zC) {
          const IC = zC.next() * FC;
          let wC = 0,
            cC = 0;
          for (; wC <= IC;) wC += CC[cC], cC++;
          return cC - 1
        }

        function iC(CC) {
          let {
            yn: FC,
            blockMetadata: zC,
            worldGenerator: wC,
            seed: cC,
            biomeOpts: gC
          } = CC;
          const yC = new IC.p(FC, zC, wC, cC, gC),
            kC = new IC.z(FC, zC, wC, cC, gC),
            GC = new IC.G(FC, zC, wC, cC, gC),
            vC = new IC.U(FC, zC, wC, cC, gC),
            pC = new IC.P(FC, zC, wC, cC, gC),
            nC = new IC.r(FC, zC, wC, cC, gC),
            NC = new IC.S(FC, zC, wC, cC, gC),
            iC = new IC.H(FC, zC, wC, cC, gC),
            tC = new IC.L(FC, zC, wC, cC, gC),
            JC = new IC.ab(FC, zC, wC, cC, gC),
            fC = new IC.x(FC, zC, wC, cC, gC),
            UC = new IC.d(FC, zC, wC, cC, gC),
            SC = new IC.X(FC, zC, wC, cC, gC),
            PC = new IC.Y(FC, zC, wC, cC, gC),
            WC = new IC.l(FC, zC, wC, cC, gC),
            VC = new IC.n(FC, zC, wC, cC, gC),
            aC = new IC.bb(FC, zC, wC, cC, gC),
            HC = new IC.eb(FC, zC, wC, cC, gC),
            RC = new IC.C(FC, zC, wC, cC, gC),
            OC = new IC.w(FC, zC, wC, cC, gC),
            bC = new IC.s(FC, zC, wC, cC, gC),
            xC = MC(zC);
          return [{
            biome: fC,
            frequency: 2,
            altBiome: nC
          }, {
            biome: yC,
            frequency: 23,
            altBiome: null
          }, {
            biome: GC,
            frequency: 8,
            altBiome: null
          }, {
            biome: OC,
            frequency: 2,
            altBiome: pC
          }, {
            biome: kC,
            frequency: 1,
            altBiome: null
          }, {
            biome: vC,
            frequency: 4,
            altBiome: null
          }, {
            biome: fC,
            frequency: 6,
            altBiome: nC
          }, {
            biome: pC,
            frequency: 62,
            altBiome: null
          }, {
            biome: OC,
            frequency: 2,
            altBiome: pC
          }, {
            biome: RC,
            frequency: 4,
            altBiome: null
          }, {
            biome: HC,
            frequency: 2,
            altBiome: null
          }, {
            biome: aC,
            frequency: 4,
            altBiome: null
          }, {
            biome: nC,
            frequency: 16,
            altBiome: null
          }, {
            biome: VC,
            frequency: 4,
            altBiome: null
          }, {
            biome: iC,
            frequency: 6,
            altBiome: null
          }, {
            biome: UC,
            frequency: 6,
            altBiome: null
          }, {
            biome: NC,
            frequency: 24,
            altBiome: null
          }, {
            biome: bC,
            frequency: 2,
            altBiome: nC
          }, {
            biome: VC,
            frequency: 2,
            altBiome: null
          }, {
            biome: fC,
            frequency: 4,
            altBiome: nC
          }, {
            biome: tC,
            frequency: 12,
            altBiome: nC
          }, {
            biome: bC,
            frequency: 2,
            altBiome: nC
          }, {
            biome: JC,
            frequency: 2,
            altBiome: nC
          }, {
            biome: SC,
            frequency: 32,
            altBiome: null
          }, {
            biome: PC,
            frequency: 16,
            altBiome: null
          }, {
            biome: WC,
            frequency: 4,
            altBiome: null
          }].map((CC => ({
            ...CC,
            ...xC
          })))
        }

        function tC(CC, FC) {
          let {
            yn: zC,
            blockMetadata: wC,
            worldGenerator: cC,
            seed: yC,
            biomeOpts: kC
          } = FC;
          if (0 === CC.length) throw new Error("buildCustomBiomes requires at least one custom biome");
          return CC.map((CC => {
            const FC = new IC.o(zC, wC, cC, yC, kC, CC),
              GC = CC.Ic.map((CC => ({
                stoneId: (0, gC.y)(CC.blockName, wC),
                frequency: CC.frequency
              })));
            return {
              biome: FC,
              frequency: CC.frequency,
              altBiome: null,
              ...pC(GC)
            }
          }))
        }
      },
      66859: (CC, FC, zC) => {
        zC.d(FC, {
          c: () => JC
        });
        var IC = zC(66832),
          wC = zC(66768),
          cC = zC(2279),
          gC = zC.n(cC),
          yC = zC(467),
          kC = zC(66734),
          GC = zC.n(kC),
          vC = zC(44036),
          pC = zC(66839),
          nC = zC(66843),
          MC = zC(66849);

        function NC(CC, FC, zC) {
          const IC = new nC.e;
          for (const wC of zC) {
            const CC = IC.get(wC.chunkX, wC.chunkY, wC.chunkZ);
            if (!(0, yC.C)(CC)) throw new Error(`Duplicate chunk at ${wC.chunkX}, ${wC.chunkY}, ${wC.chunkZ}`);
            IC.set(wC.chunkX, wC.chunkY, wC.chunkZ, wC.rle)
          }
          return new pC.c(CC, {
            x: 0,
            y: 0,
            z: 0
          }, FC, IC)
        }
        const iC = {
            platformStone: NC("platformStone", {
              x: 41,
              y: 14,
              z: 41
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, MC.c)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, MC.c)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB1gjdBgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAApYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBHRoABQQBgQEfAAEf+gYABQIBgQEaAAUCAYEBGgAFAgGIARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAHVCAEfHgAB1gjbBgAFAgGBARoABQIBiAEaAAUCAYEBGgAFBAGBAR4AAZYBAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgKBARkABQICgQEZAAUCAYEBAR0ZAAUEAYEBAYgBHQADgQEdAAMfHQADHB0AAxwdAAEcAh0dAAId2gUABQICgQEZAAUCAoEBGQAFAgKBARkABB8BAgKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHQEcHgACHboFAAUcBIEBFwAFHAOBAQEfFwAFHAKBAQEfGAAFHAKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHAIdHQACHboFAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAGHAEiGQAGHJoHAAkcFwAHHAEiGAAGHAEiGQAGHJoHAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAHHBkABhyaBwAJHBcACBwYAAYcASIZAAYcmgcACRwXAAgcGAAGHAEiGQADHAIiARyaBwAFHASBARcABRwDgQEBHxcABRwCgQEBHxgAASIBHAIiARwCgQEdAAKBAQGIAR0AAx8dAAMcHQABHQIcHQACHQEcHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAQfAQICgQEdAAOBAR0AAx8dAAMcHQABHQIcHgABHAEdHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAUEAoEBHQADgQEdAAMfHQADHB0AAh0BHB4AAh35BQAFAgEdGgAFAgGIARoABQIBgQEaAAUEAYEBHgAB1QgBHx4AAdYI2wYABQIBiAEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBARoAApYBAwABHfoGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBGgAB1QgBlgEDAAEfGgAB1gjfBgA=")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, MC.c)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwBIgIcAR8GBAMAAR0BlgECAAGWAQYAAZYB9AYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYgBCwQBHwkcAR8GBA0AAZYBAdUICwABlgETAAHWCNQGAAKBAQsCCRwHAgMAAoEBCwIJHAcCAwACgQELAgkcBwIDAAEdAYgBCgQBAgEcASIHHAECBgQGAAKWAQMAAZYBAQAB1QgDgQEHAAOBAQHVCAGWARAAAdYIAx8HAAMfAdYIEgADHAcAAxwTAAMdBwADHBUAAR0HAAMcHQABHAIdHQACHaoFAA2BAQccCIEBBAAHgQEBiAEFgQEHHAiBAQQABoEBAYgBAR0FgQEHHAiBAQQAAR0BiAELgQECIgUcCIEBBwABHQYfA4EBBwADgQEFHw4AAx8HAAMfEwADHAcAAxwTAAEdAhwHAAMcEwABHQEcAR0HAAIcAR0UAAIdBwABHQEcAR0dAAIdtAUAA4EBBxwDgQETAAOBAQccAoEBAYgBEwADgQECIgIcAiIBHAKBAQEdEwADgQEHAAKBAQGIARMAAYgBAoEBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAIdARwHAAMdFAACHQcAAR3XBQABgQEHHAGBARcAAYEBBBwBIgIcAYEBFwABHwcAAR+3BwABgQEHHAGBARcAAR8HAAEfx78BAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, MC.c)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAdYI3QYABYEBGwAFgQEbAAOBAQGIAQEdGwAEgQEBiAEbAAUf+9YBAA==")
            }]),
            smp2SpawnHub: NC("smp2SpawnHub", {
              x: 64,
              y: 24,
              z: 64
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, MC.c)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, MC.c)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, MC.c)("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AgEAGwQBHwMCDgABlwGxBwABBB8CAQAXBAgCCQABlgEOAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAEEHwIBABcECAICAAGWAQUAAZYBAwABlwEKAAGWAQWBAQMcGAAFgQEDHBgAAR8DgQEBHxwAAxwdAAMcHQACHAEdHQACHB4AAhwBHR0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARsAAYEBARwBgQEBHASBARgAAYEBBBwBgQECHBgAAYgBA4EBARwDgQEbAAGBAQQcGwAFgQGAAgACBB4CAgAWBAgCGAAFgQEDHBgABYEBAxwYAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGwAIgQEYAAiBARgACIEBGwAFgQEbAAWBAYACAAIEHgICABYECAIWAAGWAQEABYEBAxwYAAGIAQSBAQMcGAABHwOBAQEfHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHgACHB0AAR0CHB0AAxwdAAMcHQADHBwAAR8DHAEfGwABiAEBHAGBAQEcAYEBGwABgQEBHAGBAQEcBIEBGAABgQEEHAGBAQIcGAAEgQEBHAOBARsAAYEBBBwbAAGIAQSBAYACAAMEDAIGBAsCAwAMBAYAAwQIAhgAAYgBA4EBAYgBAxwYAAEdAYgBA4EBGwAFH5sDAAUfGwABHQEAAYEBAQABgQEbAAGIAQEAAYEBAQAEgQEYAAGBAQQAAYEBGgAEgQEBAAKBAQGIARsAAYgBHwABHQGIAQOBAYACAAcEBQIKBAoCBwAFBAoACgTABwAgBOAHAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, MC.c)("HwIBBB4CAQQBAAQcFQAFHAIAAxwXAAEdAhz8AwAFgQEcAAEcAYEBARwcAAEdA4EBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAUcAgADHBcAAxz8AwAFgQEcAAEcAYEBARwcAAGIAQOBAQEdHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAQcAR0CAAEdAhwXAAIcAR38AwAFgQEbAAWBARsABIEBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEBgIMHwEdAwIBHQIfBQIBBAEAAh0CHBUAAYgBA4EBAR0bAASBAQGIARsABR+bAwAFHxsABYEBGwAFgQEcAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAASBAQGIAYICAB8CAQQGAgEfDAQCAgQEBQIBBBoABIEBAYgBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxwAARwBgQEBHB0AARwBgQEBHB0AARwBgQEBHBwABYEBGwAEgQEBiAEbAAOBAQGIAQEdggIAHwIBBAYCAR8MBAICBAQFAgEEGgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAARwBgQEBHBwABYEBwgIAHgICBAMCBB8MBAICBAQEAgGBARsAAYgBBIEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAGIAQSBAcICAB4CAgQDAgEfDwQCAgQEBAIBgQENAAGWAQ0AAR0BiAEDgQEbAAGIAQOBAQGIARsABR+bAwAFHxsABIEBAR0bAAWBARsAAYgBBIEBGwABHQGIAQOBAcICAB4CAgQDAgEfDwQCAgkEHQABlgGkBwAeAgIEAwIBHw8EAgIJBMIHAB4CAgQDAgEfDwQCAgkECwABmwG2BwAeAgIEAwIBHw8EAgIJBAwAAZsBBAABlgGwBwAeAgIEAwIBHw8EAgIJBAkAAZYBuAcAHwIBBAMCAR8PBAICCgQHAAGWARYAAZYBogcAHwIBBAMCAR8PBAICCgQdAAGWAaMHAB8CAQQDAgEfDwQCAgoEwQcAHwIBBAMCAR0PBAICCgQPAAIwsAcAHwIBBAMCAR8PBAICCgQPAAIwsAcAHwIBBAMCAR0OBAMCCgQbAAGdAaUHAB4CAgQVAgkEGwABnQEBAAGdAaQHAB4CAgQUAgoEwgcAHgICBAQCCAQGAgwEwgcAHQIDBAMCAR0ZBA4AARkGEwEZGAABGQYAARkYAAEZBgABGRcAAdUQARkGAAEZAdMQFgAB4RACNAQAAjQB3xAYAAY0jgYAHQIDBAMCAR8IBAYCCwQOAAETBgABEwGWAVYAAZ0RCAABmxEWAAGpEQI3BAACNwGnERgABjeOBgAcAgQEAwIBHwgEBgIKBA8AARMGAAETVwAB1RAIAAHTEBYAAeEQAjQEAAI0Ad8QGAAGNI4GABsCBQQIAgQEBgIJBAUAAxwBHQGIAQOBAQMAARMGAAETEAABiAEDgQEBiAEbAAUfIgABnREIAAGbERYAAakRAjcEAAI3AacRGAAGN7ECAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAGwIFBAgCEwQFAAMcBYEBAwABGQYTARkNAAMcBYEBAwABGQYAARkQAAEfA4EBAR8DAAEZBgABGREAAxwDAAHVEAEZBgABGQHTEBAAAxwDAAHhEAI0BAACNAHfEBAAAxwFAAY0EgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8bAAGBAQEcAYEBARwBgQEYAASBAQEcAYEBARwBgQEYAAIcAYEBBBwBgQEYAAOBAQEcBIEBGAAEHAGBARsABIEBAYgBmwIAGwIFBAgCEwQFAAMcBYEBBAABlgELAAGWAQcAAxwFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGAAIgQEYAAiBARgACIEBGAAFgQEbAAWBAZsCABoCBgQIAhIEBgADHASBAQGIAREAAZYBBgADHAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARgABIEBARwBgQEBHAGBARgAAhwBgQEEHAGBARgAA4EBARwDgQEBiAEYAAQcAYEBGwAFgQGbAgAYAggECAIQBAgAAxwBiAECgQEBiAEBHRsABIEBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAYEBGAAEgQEBAAGBAQEAAYEBGgABgQEEAAGIARgAAR0BiAEBgQEBAAKBAQGIAQEdHAABgQEbAAWBAZsCAAoCBAQGAhYEBAAGBAgAAZwBCAABlgG6BwAgBBsAAZwBxAcA")
            }])
          },
          tC = [];
        class JC {
          constructor(CC, FC) {
            this.yn = FC, this.chunkToFixedPointPrefabs = void 0;
            const zC = {},
              IC = FC + UC;
            for (const {
                Rw: wC,
                x: cC,
                y: gC,
                z: yC
              }
              of CC) {
              const CC = iC[wC];
              if (void 0 === CC) throw new Error(`Fixed-point prefab "${wC}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
              const {
                dimensions: kC
              } = CC, GC = kC.x, vC = kC.y, pC = kC.z, nC = cC - (GC >> 1), MC = yC - (pC >> 1), NC = nC + GC - 1, tC = MC + pC - 1, JC = {
                schematic: CC,
                bottomLeftX: nC,
                bottomLeftZ: MC,
                floorY: gC,
                ceilingY: gC + vC - 1,
                topRightX: NC,
                topRightZ: tC
              }, fC = nC - IC, UC = NC + IC, SC = MC - IC, PC = tC + IC, WC = Math.floor(fC / FC) * FC, VC = Math.floor(SC / FC) * FC;
              for (let IC = WC; IC <= UC; IC += FC)
                for (let CC = VC; CC <= PC; CC += FC) {
                  const FC = this.getKeyForChunk(IC, CC);
                  zC[FC] ??= [], zC[FC].push(JC)
                }
            }
            this.chunkToFixedPointPrefabs = zC
          }
          fixedPointPrefabsForChunk(CC, FC) {
            var zC;
            return null !== (zC = this.chunkToFixedPointPrefabs[this.getKeyForChunk(CC, FC)]) && void 0 !== zC ? zC : tC
          }
          getFixedPointPrefabInfoForChunk(CC, FC) {
            const zC = this.getKeyForChunk(CC, FC),
              cC = this.chunkToFixedPointPrefabs[zC];
            if (void 0 === cC) return {
              fixedPointPrefabsForChunk: tC,
              nearestFixedPrefabInfoForChunk: null
            };
            const gC = new fC(cC);
            return {
              fixedPointPrefabsForChunk: cC,
              nearestFixedPrefabInfoForChunk: wC.j.create(this.yn, [CC, FC], IC.h.NumFields, gC)
            }
          }
          static smoothHeightmapForFixedPointPrefab(CC, FC, zC, wC) {
            if (null === wC) return null;
            const cC = wC.getOrGenerate(CC, FC, IC.h.DistanceToNearestFixedPrefab);
            if (cC > UC) return null;
            let gC = cC / UC;
            gC *= gC;
            const yC = wC.getOrGenerate(CC, FC, IC.h.HeightOfNearestFixedPrefab);
            return Math.floor(zC * gC + (1 - gC) * yC)
          }
          static isNearFixedPointPrefab(CC, FC, zC) {
            if (null === zC) return !1;
            return zC.getOrGenerate(CC, FC, IC.h.DistanceToNearestFixedPrefab) <= UC
          }
          static isWithinFixedPointPrefab(CC, FC, zC) {
            if (null === zC) return !1;
            return 0 === zC.getOrGenerate(CC, FC, IC.h.DistanceToNearestFixedPrefab)
          }
          static getBlockFromFixedPointPrefab(CC, FC, zC, IC, wC) {
            const {
              bottomLeftX: cC,
              bottomLeftZ: gC,
              floorY: yC,
              ceilingY: kC,
              topRightX: GC,
              topRightZ: vC
            } = IC;
            if (CC < cC || GC < CC || FC < yC || kC < FC || zC < gC || vC < zC) return 0;
            const pC = CC - cC,
              nC = FC - yC,
              MC = zC - gC;
            return wC.get(pC, nC, MC)
          }
          getKeyForChunk(CC, FC) {
            return `${CC}|${FC}`
          }
          static getDecodedPrefabSchematic(CC) {
            const FC = CC.name,
              zC = JC.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(FC);
            if (!(0, yC.C)(zC)) return zC;
            const {
              dimensions: IC
            } = CC, wC = GC()(new Uint16Array(IC.x * IC.y * IC.z), [IC.x, IC.y, IC.z]);
            for (let cC = 0; cC < IC.x; cC += yC.v)
              for (let FC = 0; FC < IC.y; FC += yC.v)
                for (let zC = 0; zC < IC.z; zC += yC.v) {
                  const gC = GC()(new Uint16Array(yC.v * yC.v * yC.v), [yC.v, yC.v, yC.v]),
                    kC = CC.getRLEChunk((0, yC.M)(cC), (0, yC.M)(FC), (0, yC.M)(zC));
                  vC.decode(kC, gC.data);
                  const pC = Math.min(yC.v, IC.x - cC),
                    nC = Math.min(yC.v, IC.y - FC),
                    MC = Math.min(yC.v, IC.z - zC);
                  for (let CC = 0; CC < pC; CC++)
                    for (let IC = 0; IC < nC; IC++)
                      for (let yC = 0; yC < MC; yC++) {
                        const kC = gC.get(CC, IC, yC),
                          GC = cC + CC,
                          vC = FC + IC,
                          pC = zC + yC;
                        wC.set(GC, vC, pC, kC)
                      }
                }
            return JC.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.set(FC, wC), wC
          }
        }
        JC.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE = new(gC())({
          max: 100,
          ttl: 6e4,
          updateAgeOnGet: !0
        });
        class fC {
          constructor(CC) {
            this.fixedPointPrefabsForChunk = CC
          }
          generateAndSet(CC, FC, zC) {
            let wC = UC + 1,
              cC = 0;
            for (const IC of this.fixedPointPrefabsForChunk) {
              const {
                bottomLeftX: zC,
                bottomLeftZ: gC,
                topRightX: yC,
                topRightZ: kC
              } = IC, GC = Math.max(zC - CC, 0, CC - yC) + Math.max(gC - FC, 0, FC - kC);
              GC < wC && (wC = GC, cC = IC.floorY)
            }
            zC.set(CC, FC, IC.h.DistanceToNearestFixedPrefab, wC), zC.set(CC, FC, IC.h.HeightOfNearestFixedPrefab, cC)
          }
        }
        const UC = 12
      },
      66828: (CC, FC, zC) => {
        zC.d(FC, {
          d: () => gC
        });
        var IC = zC(66768),
          wC = zC(66763),
          cC = zC(4837);
        class gC {
          constructor(CC, FC, zC, IC, gC, yC, kC, GC, vC, pC, nC, MC, NC, iC) {
            let {
              cactusChance: tC,
              maxCactusHeight: JC
            } = NC;
            this.columnRandom = new cC.g(""), this.flowerPatchRandom = new cC.g(""), this.cactusRandom = new cC.g(""), this.blockMetadata = void 0, this.seed = void 0, this.grassChance = void 0, this.tallGrassChance = void 0, this.cornChance = void 0, this.spectralGrassChance = void 0, this.pineGrassChance = void 0, this.pineFernChance = void 0, this.jungleTallGrassChance = void 0, this.catnipChance = void 0, this.autumnFernChance = void 0, this.cactusChance = void 0, this.maxCactusHeight = void 0, this.doFlowerGen = void 0, this.flowerInfos = void 0, this.totalFlowerPatchChance = void 0, this.flowerPatchPointGen = void 0, this.yn = void 0, this.maxPatchRadius = void 0, this.grassId = void 0, this.tallGrassId = void 0, this.tallGrassTopId = void 0, this.cornSeedsId = void 0, this.cornPlantId = void 0, this.spectralGrassId = void 0, this.pineGrassId = void 0, this.pineFernId = void 0, this.jungleTallGrassId = void 0, this.jungleTallGrassTopId = void 0, this.catnipId = void 0, this.autumnFernId = void 0, this.cactusId = void 0, this.fatCactusId = void 0, this.blockMetadata = CC, this.seed = zC, this.grassChance = IC, this.tallGrassChance = gC, this.cornChance = yC, this.spectralGrassChance = kC, this.pineGrassChance = GC, this.pineFernChance = vC, this.jungleTallGrassChance = pC, this.catnipChance = nC, this.autumnFernChance = MC, this.cactusChance = tC, this.maxCactusHeight = JC, this.yn = FC, this.flowerInfos = [{
              flower: "Dandelion",
              patchChance: iC.dandelionChance,
              insidePatchSpawnChance: iC.defaultFlowerInsidePatchSpawnChance,
              patchRadius: iC.defaultFlowerPatchRadius
            }, {
              flower: "Poppy",
              patchChance: iC.poppyChance,
              insidePatchSpawnChance: iC.defaultFlowerInsidePatchSpawnChance,
              patchRadius: iC.defaultFlowerPatchRadius
            }, {
              flower: "Forget-me-not",
              patchChance: iC.forgetMeNotChance,
              insidePatchSpawnChance: iC.defaultFlowerInsidePatchSpawnChance,
              patchRadius: iC.defaultFlowerPatchRadius
            }, {
              flower: "Red Tulip",
              patchChance: iC.redTulipChance,
              insidePatchSpawnChance: iC.defaultFlowerInsidePatchSpawnChance,
              patchRadius: iC.defaultFlowerPatchRadius
            }, {
              flower: "Pink Tulip",
              patchChance: iC.pinkTulipChance,
              insidePatchSpawnChance: iC.defaultFlowerInsidePatchSpawnChance,
              patchRadius: iC.defaultFlowerPatchRadius
            }, {
              flower: "White Tulip",
              patchChance: iC.whiteTulipChance,
              insidePatchSpawnChance: iC.defaultFlowerInsidePatchSpawnChance,
              patchRadius: iC.defaultFlowerPatchRadius
            }, {
              flower: "Orange Tulip",
              patchChance: iC.orangeTulipChance,
              insidePatchSpawnChance: iC.defaultFlowerInsidePatchSpawnChance,
              patchRadius: iC.defaultFlowerPatchRadius
            }, {
              flower: "Daisy",
              patchChance: iC.daisyChance,
              insidePatchSpawnChance: iC.defaultFlowerInsidePatchSpawnChance,
              patchRadius: iC.defaultFlowerPatchRadius
            }, {
              flower: "Allium",
              patchChance: iC.alliumChance,
              insidePatchSpawnChance: iC.defaultFlowerInsidePatchSpawnChance,
              patchRadius: iC.defaultFlowerPatchRadius
            }, {
              flower: "Shadow Rose",
              patchChance: iC.shadowRoseChance,
              insidePatchSpawnChance: iC.defaultFlowerInsidePatchSpawnChance,
              patchRadius: iC.defaultFlowerPatchRadius
            }, {
              flower: "Bluebell",
              patchChance: iC.bluebellChance,
              insidePatchSpawnChance: .85,
              patchRadius: 8
            }, {
              flower: "Fallen Maple Leaves",
              patchChance: iC.fallenMapleLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fallen Cherry Leaves",
              patchChance: iC.fallenCherryLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Melon",
              patchChance: iC.melonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Watermelon",
              patchChance: iC.watermelonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Pumpkin",
              patchChance: iC.pumpkinChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Rice|FreshlyGrown",
              patchChance: iC.riceChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cranberries_stage2",
              patchChance: iC.cranberryChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Red Mushroom",
              patchChance: iC.redMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Brown Mushroom",
              patchChance: iC.brownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Red Mushroom",
              patchChance: iC.fatRedMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Brown Mushroom",
              patchChance: iC.fatBrownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cotton_stage3",
              patchChance: iC.cottonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 3
            }, {
              flower: "Chili Pepper Plant|FreshlyGrown",
              patchChance: iC.chiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Chili Pepper Plant|Lava|FreshlyGrown",
              patchChance: iC.lavaChiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Fallen Pine Cone",
              patchChance: iC.fallenPineConeChance,
              insidePatchSpawnChance: .4,
              patchRadius: 3
            }], this.maxPatchRadius = 0;
            for (const {
                patchRadius: wC
              }
              of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, wC);
            this.totalFlowerPatchChance = 0;
            for (const {
                patchChance: wC
              }
              of this.flowerInfos) this.totalFlowerPatchChance += wC;
            this.doFlowerGen = null !== iC.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new wC.c("flwrPtch", iC.flowerPatchDistApart, !1, !0, zC, 4, FC)), this.grassId = CC.Grass.id, this.tallGrassId = CC["Tall Grass"].id, this.tallGrassTopId = CC["Tall Grass|Top"].id, this.cornSeedsId = CC["Corn Seeds|FreshlyGrown"].id, this.cornPlantId = CC["Corn Plant|FreshlyGrown"].id, this.spectralGrassId = CC["Spectral Grass"].id, this.pineGrassId = CC["Pine Grass"].id, this.pineFernId = CC["Pine Fern"].id, this.jungleTallGrassId = CC["Jungle Tall Grass"].id, this.jungleTallGrassTopId = CC["Jungle Tall Grass|Top"].id, this.catnipId = CC.Catnip.id, this.autumnFernId = CC["Autumn Fern"].id, this.cactusId = CC.Cactus.id, this.fatCactusId = CC["Fat Cactus"].id
          }
          addBiomeFloraToColumn(CC, FC, zC, wC, cC, gC, yC) {
            if (yC + 3 >= cC && yC + 1 < cC + this.yn) {
              const kC = this.columnRandom;
              kC.reseed(`${wC}${gC}${this.seed}flora`);
              const GC = kC.next();
              if (GC < this.grassChance) {
                const IC = yC + 1 - cC;
                0 <= IC && IC < this.yn && CC.set(wC - FC, IC, gC - zC, this.grassId)
              } else {
                if (GC < this.grassChance + this.tallGrassChance) {
                  {
                    const IC = yC + 1 - cC;
                    0 <= IC && IC < this.yn && CC.set(wC - FC, IC, gC - zC, this.tallGrassId)
                  } {
                    const IC = yC + 2 - cC;
                    0 <= IC && IC < this.yn && CC.set(wC - FC, IC, gC - zC, this.tallGrassTopId)
                  }
                  return
                }
                if (GC < this.grassChance + this.tallGrassChance + this.cornChance) {
                  {
                    const IC = yC + 1 - cC;
                    0 <= IC && IC < this.yn && CC.set(wC - FC, IC, gC - zC, this.cornSeedsId)
                  } {
                    const IC = yC + 2 - cC;
                    0 <= IC && IC < this.yn && CC.set(wC - FC, IC, gC - zC, this.cornPlantId)
                  } {
                    const IC = yC + 3 - cC;
                    0 <= IC && IC < this.yn && CC.set(wC - FC, IC, gC - zC, this.cornPlantId)
                  }
                  return
                }
                if (GC < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance) {
                  const IC = yC + 1 - cC;
                  0 <= IC && IC < this.yn && CC.set(wC - FC, IC, gC - zC, this.spectralGrassId)
                } else if (GC < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance) {
                  const IC = yC + 1 - cC;
                  0 <= IC && IC < this.yn && CC.set(wC - FC, IC, gC - zC, this.pineGrassId)
                } else if (GC < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance) {
                  const IC = yC + 1 - cC;
                  0 <= IC && IC < this.yn && CC.set(wC - FC, IC, gC - zC, this.pineFernId)
                } else {
                  if (GC < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance) {
                    {
                      const IC = yC + 1 - cC;
                      0 <= IC && IC < this.yn && CC.set(wC - FC, IC, gC - zC, this.jungleTallGrassId)
                    } {
                      const IC = yC + 2 - cC;
                      0 <= IC && IC < this.yn && CC.set(wC - FC, IC, gC - zC, this.jungleTallGrassTopId)
                    }
                    return
                  }
                  if (GC < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance) {
                    const IC = yC + 1 - cC;
                    0 <= IC && IC < this.yn && CC.set(wC - FC, IC, gC - zC, this.catnipId)
                  } else if (GC < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance + this.autumnFernChance) {
                    const IC = yC + 1 - cC;
                    0 <= IC && IC < this.yn && CC.set(wC - FC, IC, gC - zC, this.autumnFernId)
                  }
                }
              }
              if (this.doFlowerGen && this.totalFlowerPatchChance > 0 && yC + 1 >= cC) {
                const GC = this.flowerPatchPointGen.getClosestPoint(wC, gC),
                  vC = (0, IC.v)(GC, wC, gC);
                if (vC < this.maxPatchRadius) {
                  const IC = this.flowerPatchRandom;
                  IC.reseed(`${GC[0]}${GC[1]}${this.seed}flowerpatch`);
                  const pC = Math.floor(IC.next() * this.totalFlowerPatchChance);
                  let nC = 0,
                    MC = 0;
                  for (; nC <= pC;) nC += this.flowerInfos[MC].patchChance, MC++;
                  const NC = this.flowerInfos[MC - 1];
                  if (vC < NC.patchRadius && kC.next() < NC.insidePatchSpawnChance) {
                    const IC = NC.flower;
                    CC.set(wC - FC, yC + 1 - cC, gC - zC, this.blockMetadata[IC].id)
                  }
                }
              }
            }
            if (0 !== this.cactusChance) {
              const IC = this.cactusRandom;
              IC.reseed(`${wC}${gC}${this.seed}cactus`);
              const kC = IC.next();
              if (kC < this.cactusChance) {
                const GC = Math.floor(IC.next() * (this.maxCactusHeight - 1)) + 1,
                  vC = Math.min(yC + GC + 1, cC + this.yn),
                  pC = kC < this.cactusChance * (2 / 3);
                for (let IC = Math.max(yC + 1, cC); IC < vC; IC++) CC.set(wC - FC, IC - cC, gC - zC, pC ? this.fatCactusId : this.cactusId)
              }
            }
          }
        }
      },
      66852: (CC, FC, zC) => {
        zC.d(FC, {
          d: () => vC,
          e: () => GC,
          f: () => kC
        });
        var IC = zC(66768),
          wC = zC(66832),
          cC = zC(66753),
          gC = zC(66859),
          yC = zC(66864);

        function kC(CC) {
          return new IC.e([{
            amplitude: 11,
            frequency: 1 / 4e3
          }, {
            amplitude: 4,
            frequency: .001
          }], `${CC}GlobalHeightmapOffset`)
        }
        class GC {
          constructor(CC) {
            this.globalHeightmap = CC
          }
          getNoWaterHeightmapVal(CC, FC, zC) {
            const IC = CC,
              wC = FC;
            let cC = 0;
            for (const {
                biome: yC,
                weight: kC
              }
              of zC) cC += yC.getHeightmapVal(IC, wC) * kC;
            const gC = this.globalHeightmap.getOctaves(IC, wC);
            return Math.floor(cC) + Math.floor(gC)
          }
        }
        class vC {
          constructor(CC, FC, zC, IC, wC, cC) {
            this.closestBiomesForChunk = CC, this.nearestFixedPrefabInfoForChunk = FC, this.noWaterHeightmapGenerator = zC, this.heightmapPerturb = IC, this.waterBodyGenerator = wC, this.caveFree = cC
          }
          generateAndSet(CC, FC, zC) {
            const IC = this.closestBiomesForChunk.getOrGenerate(CC, FC),
              wC = Math.floor(this.heightmapPerturb.getOctaves(CC, FC)),
              gC = Math.floor(this.heightmapPerturb.getOctaves(CC + 200, FC + 778)),
              yC = this.waterBodyGenerator.columnMayHaveScatteredLakes(IC, CC, FC),
              kC = this.getWithWaterHeightmapVal(CC + wC, FC + gC, IC, yC);
            let {
              groundHeight: GC,
              waterHeight: vC,
              cavesAllowedBelowY: pC,
              isLake: nC
            } = kC;
            const MC = IC[0].biome.carveGround(CC, FC, GC);
            null !== MC && (GC = MC, vC = cC.j, pC = MC - cC.c, nC = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(CC, FC, wC, gC, zC, GC, vC, pC, nC)
          }
          getWithWaterHeightmapVal(CC, FC, zC, IC) {
            const wC = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(CC, FC, zC),
              {
                distFromWater: gC,
                waterRadius: yC,
                waterHeight: kC,
                waterbedHeight: GC,
                isLake: vC,
                needOutsideWaterDist: pC
              } = this.waterBodyGenerator.getInfoNeededForWaterGen(CC, FC, IC);
            let nC = 0,
              MC = cC.j,
              NC = cC.f,
              iC = 0;
            const tC = yC + pC;
            if (gC <= tC) {
              const CC = yC + 4,
                FC = kC + 2;
              if (gC <= yC) {
                let CC = gC / yC;
                vC ? (CC *= CC * CC, nC = Math.floor(GC + (kC - GC) * CC - 2)) : (CC *= CC, nC = Math.floor(GC + (kC - GC) * CC)), MC = kC, iC = vC ? 1 : 0;
                const FC = zC[0].biome.waterKept;
                FC < 1 && (MC = GC + Math.floor((kC - GC) * FC), nC >= MC && (MC = cC.j, iC = cC.e))
              } else if (gC <= CC) {
                const zC = (gC - yC) / (CC - yC);
                nC = kC + Math.ceil((FC - kC) * zC)
              } else {
                const zC = (gC - CC) / (tC - CC);
                nC = FC + Math.ceil((wC - FC) * zC)
              }
              NC = nC - cC.c
            } else nC = wC;
            return {
              groundHeight: nC,
              waterHeight: MC,
              cavesAllowedBelowY: NC,
              isLake: iC
            }
          }
          setHeightmapValuesWithFixedPrefabSmoothing(CC, FC, zC, IC, yC, kC, GC, vC, pC) {
            const nC = gC.c.smoothHeightmapForFixedPointPrefab(Math.round(CC + zC / 4), Math.round(FC + IC / 4), kC, this.nearestFixedPrefabInfoForChunk);
            null !== nC && GC > (kC = nC) && (GC = cC.j, pC = 0), yC.set(CC, FC, wC.d.GroundHeight, kC), yC.set(CC, FC, wC.d.WaterHeight, GC), yC.set(CC, FC, wC.d.CavesAllowedBelowY, vC), yC.set(CC, FC, wC.d.IsLake, pC), this.shouldCurtailCave(CC, FC, null !== nC) && yC.set(CC, FC, wC.d.CavesAllowedBelowY, kC - cC.c)
          }
          shouldCurtailCave(CC, FC, zC) {
            return zC || (0, yC.g)(this.caveFree, CC, FC)
          }
        }
      },
      66763: (CC, FC, zC) => {
        zC.d(FC, {
          c: () => vC
        });
        var IC = zC(66768),
          wC = zC(66773),
          cC = zC.n(wC),
          gC = zC(4837),
          yC = zC(66813),
          kC = zC(66770);
        const GC = new yC.c("point cells", 500, 6e4);
        class vC {
          constructor(CC, FC, zC, IC, wC, cC, gC) {
            let yC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              vC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              pC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : void 0;
            if (this.name = CC, this.seed = wC, this.minDist = void 0, this.variableDensitySettings = void 0, this.gridSize = void 0, this.cachedCells = GC.partition(), this._tempCellCoord = [0, 0], this.useIsPoint = void 0, this.useKthClosestPoint = void 0, this.useJitteredGrid = void 0, this.customCellGap = void 0, this.mostRecentlyAccessedCell = null, this.backend = (0, kC.jb)(), console.assert(Number.isInteger(FC)), this.minDist = FC, this.variableDensitySettings = yC, this.customCellGap = pC, this.useJitteredGrid = vC, this.gridSize = Math.floor(Math.sqrt(cC * Math.pow(FC, 2))), vC) {
              const CC = this.gridSize % FC;
              0 !== CC && (this.gridSize += FC - CC)
            } else {
              const CC = this.gridSize % gC;
              0 !== CC && (this.gridSize += gC - CC)
            }
            this.useIsPoint = zC, this.useKthClosestPoint = IC
          }
          assertReachableFromChunkCentre(CC, FC) {
            const zC = CC / 2 + FC - 1;
            if (this.gridSize < zC) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${zC} (chunkSize=${CC}, halfBox=${FC}). Points near chunk edges would be missed.`)
          }
          isPoint(CC, FC) {
            const zC = this.getCellCoordFromGlobalCoord(CC, FC),
              {
                pointsSet: IC
              } = this.getCell(zC[0], zC[1]);
            return !!IC.has((0, yC.d)(CC, FC))
          }
          getClosestPoint(CC, FC) {
            const zC = this.getCellCoordFromGlobalCoord(CC, FC),
              wC = this.getCell(zC[0], zC[1]),
              cC = this._getPointsSurroundingCell(zC, wC);
            let gC = [0, 0],
              yC = 1e4;
            for (const kC of cC) {
              const zC = (0, IC.A)(kC, CC, FC);
              zC < yC && (gC = kC, yC = zC)
            }
            return gC
          }
          getKClosestPointsWithWeights(CC, FC, zC) {
            const IC = this.getCellCoordFromGlobalCoord(CC, FC),
              wC = this.getCell(IC[0], IC[1]);
            return this._getPointsSurroundingCell(IC, wC), this._getClosestPointsForGeneratedCell(wC, CC, FC, zC)
          }
          getPointsAroundPoint(CC, FC) {
            const zC = this.getCellCoordFromGlobalCoord(CC, FC),
              IC = this.getCell(zC[0], zC[1]);
            return this._getPointsSurroundingCell(zC, IC)
          }
          _getPointsSurroundingCell(CC, FC) {
            if (!FC.surroundingPoints) {
              const cC = [...FC.points];
              for (let FC = CC[0] - 1; FC <= CC[0] + 1; FC++)
                for (let gC = CC[1] - 1; gC <= CC[1] + 1; gC++) IC = FC, wC = gC, ((zC = CC)[0] !== IC || zC[1] !== wC) && cC.push(...this.getCell(FC, gC).points);
              FC.surroundingPoints = cC
            }
            var zC, IC, wC;
            return FC.surroundingPoints
          }
          _getClosestPointsForGeneratedCell(CC, FC, zC, wC) {
            let cC = [0, 0],
              gC = 1e5;
            for (const GC of CC.surroundingPoints) {
              const CC = (0, IC.A)(GC, FC, zC);
              CC < gC && (cC = GC, gC = CC)
            }
            const yC = [{
              pt: cC,
              distDiffFromFirstPt: 0,
              weight: 0
            }];
            let kC = wC;
            for (let GC = 0; GC < CC.surroundingPoints.length; GC++) {
              const vC = CC.surroundingPoints[GC];
              if (vC[0] === cC[0] && vC[1] === cC[1]) continue;
              const pC = (0, IC.A)(vC, FC, zC) - gC;
              pC < wC && (yC.push({
                pt: vC,
                distDiffFromFirstPt: pC,
                weight: 0
              }), kC += wC - pC)
            }
            for (const IC of yC) IC.weight = (wC - IC.distDiffFromFirstPt) / kC;
            return yC
          }
          getCellCoordFromGlobalCoord(CC, FC) {
            return this._tempCellCoord[0] = Math.floor(CC / this.gridSize), this._tempCellCoord[1] = Math.floor(FC / this.gridSize), this._tempCellCoord
          }
          getCell(CC, FC) {
            if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === CC && this.mostRecentlyAccessedCell.coord[1] === FC) return this.mostRecentlyAccessedCell;
            const zC = this.cachedCells.get(CC, FC);
            if (zC) return this.mostRecentlyAccessedCell = zC, zC;
            const {
              points: IC,
              pointsSet: wC
            } = this.generateRandomPointsForCell(CC, FC), cC = {
              coord: [CC, FC],
              points: IC,
              pointsSet: wC,
              surroundingPoints: null
            };
            return this.cachedCells.set(CC, FC, cC), this.mostRecentlyAccessedCell = cC, cC
          }
          generateRandomPointsForCell(CC, FC) {
            const zC = CC * this.gridSize,
              IC = FC * this.gridSize;
            let wC;
            const kC = this.useJitteredGrid ? null : this.poissonCell(CC, FC, zC, IC),
              GC = null === kC ? null : this.backendPoints(kC, zC, IC);
            if (null !== GC) {
              wC = [];
              for (let CC = 0; CC + 1 < GC.length; CC += 2) wC.push([GC[CC], GC[CC + 1]])
            } else if (null !== kC) {
              const CC = new gC.g(kC.seed),
                FC = () => CC.next();
              let yC;
              const {
                shapeSize: GC,
                variable: vC
              } = kC;
              yC = null === vC ? new(cC())({
                shape: [GC, GC],
                minDistance: this.minDist,
                maxDistance: this.minDist,
                tries: 40
              }, FC) : new(cC())({
                shape: [GC, GC],
                minDistance: vC.min,
                maxDistance: vC.max,
                tries: 10,
                distanceFunction: CC => vC.Sk(CC[0], CC[1])
              }, FC);
              wC = yC.fill().map((CC => [Math.floor(zC + CC[0]), Math.floor(IC + CC[1])]))
            } else {
              const cC = new gC.g(`${CC}${FC}${this.seed}jitter`);
              wC = [];
              const yC = zC + this.gridSize,
                kC = IC + this.gridSize;
              for (let CC = zC; CC < yC; CC += this.minDist)
                for (let FC = IC; FC < kC; FC += this.minDist) {
                  const zC = CC + Math.floor(cC.next() * this.minDist),
                    IC = FC + Math.floor(cC.next() * this.minDist);
                  wC.push([zC, IC])
                }
            }
            let vC;
            if (this.useIsPoint) {
              vC = new Set;
              for (const CC of wC) vC.add((0, yC.d)(CC[0], CC[1]))
            }
            return {
              pointsSet: vC,
              points: this.useKthClosestPoint ? wC : null
            }
          }
          poissonCell(CC, FC, zC, IC) {
            const wC = `${CC}${FC}${this.seed}pts`,
              cC = this.gridSize - (this.customCellGap || this.minDist);
            if (null === this.variableDensitySettings) return {
              seed: wC,
              shapeSize: cC,
              variable: null
            };
            const {
              func: gC,
              min: yC,
              max: kC
            } = this.variableDensitySettings, GC = kC - yC;
            return {
              seed: wC,
              shapeSize: cC,
              variable: {
                min: yC,
                max: kC,
                Sk: (CC, FC) => (gC([CC + zC, FC + IC]) - yC) / GC
              }
            }
          }
          backendPoints(CC, FC, zC) {
            let {
              seed: IC,
              shapeSize: wC,
              variable: cC
            } = CC;
            const gC = this.backend;
            return null === gC ? null : null === cC ? gC.poissonCell(IC, FC, zC, wC, this.minDist) : gC.poissonCellVariable(IC, FC, zC, wC, cC.min, cC.max, cC.Sk)
          }
        }
      },
      66874: (CC, FC, zC) => {
        zC.r(FC), zC.d(FC, {
          WorldGenerator: () => gw
        });
        var IC = zC(66768),
          wC = zC(66763),
          cC = zC(66832),
          gC = zC(66753),
          yC = zC(44036),
          kC = zC(467),
          GC = zC(4837);
        class vC {
          constructor(CC, FC, zC, IC) {
            this.yn = CC, this.pointsGenerator = FC, this.seed = IC, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * zC / this.yn) + 1
          }
          getChunkCoordFromGlobalCoord(CC, FC) {
            return this.tempChunkCoord[0] = Math.floor(CC / this.yn), this.tempChunkCoord[1] = Math.floor(FC / this.yn), this.tempChunkCoord
          }
          getSurroundingFeatures(CC, FC) {
            const zC = this.getChunkCoordFromGlobalCoord(CC, FC),
              IC = [];
            for (let wC = zC[0] - this.chunkSearchRadius; wC <= zC[0] + this.chunkSearchRadius; wC++)
              for (let CC = zC[1] - this.chunkSearchRadius; CC <= zC[1] + this.chunkSearchRadius; CC++) this.pointsGenerator.isPoint(wC, CC) && IC.push(this.getRandomPointInChunk(wC, CC));
            return IC
          }
          getRandomPointInChunk(CC, FC) {
            const zC = CC * this.yn,
              IC = FC * this.yn,
              wC = new GC.g(`${CC}|${FC}|${this.seed}`);
            return [zC + Math.floor(wC.next() * this.yn), IC + Math.floor(wC.next() * this.yn)]
          }
        }
        var pC = zC(66813),
          nC = zC(66770);
        class MC {
          constructor(CC, FC, zC, IC) {
            this.numCaveTypes = CC, this.caveTypeToBlockIds = FC, this.caveTypePrioritization = zC, this.yn = IC
          }
        }
        class NC extends MC {
          constructor(CC, FC, zC, IC, wC) {
            super(CC, FC, zC, IC), this.data = wC
          }
          getOrGenerate(CC, FC, zC, IC) {
            return this.data.getOrGenerate(CC, FC, zC, IC)
          }
          viewJustInnerChunk() {
            return new iC(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.yn, this.data.viewJustInnerChunk())
          }
        }
        class iC extends MC {
          constructor(CC, FC, zC, IC, wC) {
            super(CC, FC, zC, IC), this.data = wC
          }
          getOrGenerate(CC, FC, zC, IC) {
            return this.data.get(CC, FC, zC, IC)
          }
          int16DataAt(CC, FC) {
            var zC, IC, wC;
            return null !== (zC = null === (IC = (wC = this.data).int16DataAt) || void 0 === IC ? void 0 : IC.call(wC, CC, FC)) && void 0 !== zC ? zC : null
          }
        }

        function tC(CC) {
          const FC = CC.high - CC.low;
          return {
            low: CC.low,
            high: CC.high,
            midpoint: (CC.low + CC.high) / 2,
            width: FC,
            halfWidth: FC / 2
          }
        }

        function JC(CC, FC, zC, wC) {
          const cC = {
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
            gC = [...[{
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
            }].map((CC => ({
              ...cC,
              ...CC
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
            yC = [];
          for (let kC = 0; kC < gC.length; kC++) {
            const zC = gC[kC];
            let wC = 0;
            for (const CC of zC.caveYPerturbNoiseParams) wC += CC.amplitude;
            for (let cC = 0; cC < zC.count; cC++) yC.push({
              caveType: FC++,
              caveEdgeNoiseGenerator: new IC.e(zC.caveEdgeNoiseParams, `${CC}CaveCutoff${kC}${cC}`),
              caveHeightNoiseGenerator: new IC.h(zC.caveHeightNoiseParams, zC.caveHeightNoiseThresholdParams, `${CC}Cave${kC}${cC}`),
              caveHeightThreshold: tC(zC.caveHeightNoiseThresholdParams),
              caveHeightMax: zC.caveHeightMax,
              caveHeightPercentageUpperBound: zC.caveHeightPercentageUpperBound,
              caveXZPerturbNoiseGenerator: new IC.e(zC.caveXZPerturbNoiseParams, `${CC}CaveHeightPerturb${kC}${cC}`),
              caveYPerturbNoiseGenerator: new IC.e(zC.caveYPerturbNoiseParams, `${CC}CaveHeightNoise${kC}${cC}`),
              caveCentreY: zC.caveCentreYMin + wC
            })
          }
          return {
            spaghettiCaveMetadata: yC,
            nextCaveType: FC
          }
        }

        function fC(CC, FC, zC, cC, gC, yC, pC) {
          const nC = [{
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
              fillBlockId: (0, kC.y)(cC, zC),
              wallBlockIds: new GC.f([{
                value: zC.Stone.id,
                weight: 3
              }, {
                value: zC["Compressed Messy Stone"].id,
                weight: 5
              }, {
                value: zC.Magma.id,
                weight: 1
              }]),
              ceilingParams: {
                blockIds: 0,
                minThickness: 2,
                maxThickness: 5
              },
              numChunksBetweenPits: 2
            }],
            MC = [];
          for (const kC of nC) {
            let zC = 0;
            for (const CC of kC.pitXZPerturbNoiseParams) zC += CC.amplitude;
            for (let cC = 0; cC < kC.count; cC++) {
              const cC = MC.length,
                nC = new IC.e(kC.pitXZPerturbNoiseParams, `${CC}DistPitPerturb${cC}`),
                NC = `${CC}PitGen${cC}`,
                iC = new wC.c("cavePit", kC.numChunksBetweenPits, !0, !1, NC, 100, FC),
                tC = new vC(FC, iC, kC.pitMaxWidth + 2 * zC, NC);
              console.assert(tC.chunkSearchRadius <= kC.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${tC.chunkSearchRadius} ${kC.numChunksBetweenPits/2}`);
              const JC = new GC.i(kC.pitMinWidth, kC.pitMaxWidth),
                fC = new GC.i(kC.pitMinFloorY, kC.pitMaxFloorY),
                UC = new GC.i(kC.pitMinHeight, kC.pitMaxHeight),
                SC = new IC.e(kC.pitFloorYPerturbNoiseParams, `${CC}yPitPerturb${cC}`);
              let PC = null;
              null !== kC.pitHeightPerturbNoiseParams && (PC = new IC.e(kC.pitHeightPerturbNoiseParams, `${CC}heightPitPerturb${cC}`));
              const WC = new IC.e(kC.pitMidpointNoiseParams, `${CC}edgesPitPerturb${cC}`),
                VC = gC++;
              yC[VC] = kC.fillBlockId;
              let aC = null;
              null !== kC.wallBlockIds && (aC = gC++, yC[aC] = kC.wallBlockIds);
              let HC = null,
                RC = null;
              null !== kC.ceilingParams && (HC = gC++, RC = new GC.i(kC.ceilingParams.minThickness, kC.ceilingParams.maxThickness), yC[HC] = kC.ceilingParams.blockIds), void 0 !== kC.priority && (pC[VC] = kC.priority, null !== aC && (pC[aC] = kC.priority), null !== HC && (pC[HC] = kC.priority)), MC.push({
                caveType: VC,
                wallType: aC,
                ceilingType: HC,
                pitCeilingThicknessDistribution: RC,
                pitPointGenerator: tC,
                pitXZPerturbNoiseGenerator: nC,
                pitWidthDistribution: JC,
                pitLengthDistribution: JC,
                pitFloorYDistribution: fC,
                pitHeightDistribution: UC,
                pitFloorYPerturbNoiseGenerator: SC,
                pitHeightPerturbNoiseGenerator: PC,
                pitMidpointYPerturbNoiseGenerator: WC
              })
            }
          }
          return {
            pitCaveMetadata: MC,
            nextCaveType: gC
          }
        }

        function UC(CC, FC, zC, cC, gC) {
          const yC = {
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
            kC = [];
          for (let pC = 0; pC < yC.count; pC++) {
            const cC = yC,
              gC = new IC.e(cC.ravineXZPerturbNoiseParams, `${CC}DistRavPerturb${pC}`);
            let nC = 0;
            for (const CC of cC.ravineXZPerturbNoiseParams) nC += CC.amplitude;
            const MC = new IC.e(cC.ravineYPerturbNoiseParams, `${CC}yRavinePerturb${pC}`),
              NC = `${CC}RavineGen${pC}`,
              iC = new wC.c("caveRav", cC.numChunksBetweenRavines, !0, !1, NC, 100, FC),
              tC = new vC(FC, iC, Math.max(cC.ravineMaxLength, cC.ravineMaxWidth) + 2 * nC, NC);
            console.assert(tC.chunkSearchRadius <= cC.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${tC.chunkSearchRadius} ${cC.numChunksBetweenRavines/2}`);
            const JC = new GC.i(cC.ravineMinWidth, cC.ravineMaxWidth),
              fC = new GC.i(cC.ravineMinLength, cC.ravineMaxLength),
              UC = new GC.i(cC.ravineMinFloorY, cC.ravineMaxFloorY, !0),
              SC = new GC.i(cC.ravineMinHeight, cC.ravineMaxHeight),
              PC = new GC.k(-1, 1);
            kC.push({
              caveType: zC++,
              ravinePointGenerator: tC,
              ravineXZPerturbNoiseGenerator: gC,
              ravineYPerturbNoiseGenerator: MC,
              ravineWidthDistribution: JC,
              ravineLengthDistribution: fC,
              ravineFloorYDistribution: UC,
              ravineHeightDistribution: SC,
              ravineXZDirectionDistribution: PC
            })
          }
          return {
            ravineCaveMetadata: kC,
            nextCaveType: zC
          }
        }

        function SC(CC, FC, zC, cC, gC) {
          const yC = {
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
            kC = [];
          for (let pC = 0; pC < yC.count; pC++) {
            const cC = yC,
              gC = new IC.e(cC.sphereXZPerturbNoiseParams, `${CC}DistSpherePerturb${pC}`);
            let nC = 0;
            for (const CC of cC.sphereXZPerturbNoiseParams) nC += CC.amplitude;
            const MC = `${CC}SphereGen${pC}`,
              NC = new wC.c("caveSph", cC.numChunksBetweenSpheres, !0, !1, MC, 100, FC),
              iC = new vC(FC, NC, 2 * (cC.sphereMaxRadius + nC), MC);
            console.assert(iC.chunkSearchRadius <= cC.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${iC.chunkSearchRadius} ${cC.numChunksBetweenSpheres/2}`);
            const tC = new GC.i(cC.sphereMinRadius, cC.sphereMaxRadius, !0),
              JC = new GC.i(cC.sphereMinCentreY, cC.sphereMaxCentreY);
            kC.push({
              caveType: zC,
              spherePointGenerator: iC,
              sphereXZPerturbNoiseGenerator: gC,
              sphereRadiusDistribution: tC,
              sphereCentreYDistribution: JC
            })
          }
          return {
            sphereCaveMetadata: kC,
            nextCaveType: zC
          }
        }
        const PC = new Float64Array(2 * kC.v * kC.v);
        class WC {
          constructor(CC, FC, zC, IC) {
            this.yn = FC, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new OC(CC, FC, zC, IC), this.native = FC === kC.v && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, nC.Y)(CC) : null
          }
          get nativeCaves() {
            return this.native
          }
          static isInCave(CC, FC, zC, IC) {
            for (let wC = 0; wC < IC.numCaveTypes; wC++) {
              const gC = IC.getOrGenerate(CC, zC, wC, cC.c.FloorY),
                yC = IC.getOrGenerate(CC, zC, wC, cC.c.CeilingY);
              if (gC <= FC && FC <= yC) return !0
            }
            return !1
          }
          static addCavesToChunk(CC, FC, zC, IC, wC, yC) {
            const kC = new GC.g(`caveBlocks${FC}|${zC}|${IC}`);
            for (let GC = FC; GC < FC + yC.yn; GC++)
              for (let vC = IC; vC < IC + yC.yn; vC++) {
                const pC = wC.get(GC, vC, cC.d.GroundHeight);
                for (const wC of yC.caveTypePrioritization) {
                  const nC = yC.getOrGenerate(GC, vC, wC, cC.c.FloorY);
                  if (nC === gC.h) continue;
                  const MC = yC.getOrGenerate(GC, vC, wC, cC.c.CeilingY),
                    NC = Math.min(MC + 1, zC + yC.yn, pC + 1),
                    iC = yC.caveTypeToBlockIds[wC];
                  for (let wC = Math.max(nC, zC); wC < NC; wC++) {
                    const cC = "number" === typeof iC ? iC : iC.sample(kC);
                    CC.set(GC - FC, wC - zC, vC - IC, cC)
                  }
                }
              }
          }
          getCaveHeightmapVals(CC, FC, zC) {
            const wC = null === this.native ? null : WC.nativeChunk(this.native, CC, FC, zC);
            if (null !== wC) return this.getCaveHeightmapValsFromInner(CC, FC, zC, wC);
            const gC = new aC(this.caveMetadataForChunkCache, zC, this.yn),
              {
                numCaveTypes: yC,
                caveTypeToBlockId: kC,
                caveTypePrioritization: GC
              } = this.caveMetadataForChunkCache,
              vC = IC.b.create(this.yn, [CC, FC], yC, cC.c.NumFields, gC);
            return new NC(yC, kC, GC, this.yn, vC)
          }
          getCaveHeightmapValsFromInner(CC, FC, zC, wC) {
            const gC = new aC(this.caveMetadataForChunkCache, zC, this.yn),
              {
                numCaveTypes: yC,
                caveTypeToBlockId: kC,
                caveTypePrioritization: GC
              } = this.caveMetadataForChunkCache,
              vC = null === this.native ? gC : new VC(this.native, zC, gC),
              pC = IC.b.fromInner(wC, this.yn, [CC, FC], yC, cC.c.NumFields, vC);
            return new NC(yC, kC, GC, this.yn, pC)
          }
          static nativeChunk(CC, FC, zC, IC) {
            const wC = PC,
              gC = kC.v * kC.v;
            let yC = 0;
            for (let GC = FC; GC < FC + kC.v; GC++)
              for (let CC = zC; CC < zC + kC.v; CC++) wC[yC] = IC.getOrGenerate(GC, CC, cC.d.GroundHeight), wC[gC + yC] = IC.getOrGenerate(GC, CC, cC.d.CavesAllowedBelowY), yC++;
            return CC.chunk(FC, zC, wC)
          }
        }
        class VC {
          constructor(CC, FC, zC) {
            this.native = CC, this.heightmapVals = FC, this.js = zC
          }
          generateAndSet(CC, FC, zC) {
            const IC = this.heightmapVals.getOrGenerate(CC, FC, cC.d.GroundHeight),
              wC = this.heightmapVals.getOrGenerate(CC, FC, cC.d.CavesAllowedBelowY),
              gC = this.native.column(CC, FC, IC, wC);
            if (null !== gC)
              for (let yC = 0; yC < 16; yC++) zC.set(CC, FC, yC, cC.c.FloorY, gC[2 * yC]), zC.set(CC, FC, yC, cC.c.CeilingY, gC[2 * yC + 1]);
            else this.js.generateAndSet(CC, FC, zC)
          }
        }
        class aC {
          constructor(CC, FC, zC) {
            if (this.caveMetadataForChunkCache = CC, this.heightmapVals = FC, this.caveGeneratorsPerChunk = [], zC !== kC.v) throw new Error(`Cave generation is not supported for chunk sizes other than ${kC.v}`)
          }
          generateAndSet(CC, FC, zC) {
            const IC = (0, kC.M)(CC),
              wC = (0, kC.M)(FC);
            this.getOrCreateCaveGeneratorForChunk(IC, wC).generateAndSet(CC, FC, zC)
          }
          getOrCreateCaveGeneratorForChunk(CC, FC) {
            return void 0 === this.caveGeneratorsPerChunk[CC] && (this.caveGeneratorsPerChunk[CC] = []), void 0 === this.caveGeneratorsPerChunk[CC][FC] && (this.caveGeneratorsPerChunk[CC][FC] = this.caveMetadataForChunkCache.getOrCreateCaveGeneratorForChunk(CC, FC, this.heightmapVals)), this.caveGeneratorsPerChunk[CC][FC]
          }
        }
        class HC {
          constructor(CC, FC, zC, IC, wC, cC) {
            this.heightmapVals = CC, this.spaghettiCaveMetadataForChunk = FC, this.pitCaveMetadataForChunk = zC, this.ravineCaveMetadataForChunk = IC, this.sphereCaveMetadataForChunk = wC, this.numCaveTypes = cC
          }
          generateAndSet(CC, FC, zC) {
            this.setDefaultCaves(CC, FC, zC), this.generateAndSetSpaghettiCaves(CC, FC, zC), this.generateAndSetPitCaves(CC, FC, zC), this.generateAndSetRavineCaves(CC, FC, zC), this.generateAndSetSphereCaves(CC, FC, zC), this.removeCavesNearWater(CC, FC, zC)
          }
          setDefaultCaves(CC, FC, zC) {
            for (let IC = 0; IC < this.numCaveTypes; IC++) zC.set(CC, FC, IC, cC.c.FloorY, gC.h), zC.set(CC, FC, IC, cC.c.CeilingY, gC.h)
          }
          generateAndSetSpaghettiCaves(CC, FC, zC) {
            for (const IC of this.spaghettiCaveMetadataForChunk) {
              const wC = IC.caveEdgeNoiseGenerator.getOctaves(CC, FC);
              if (wC >= HC.SPAGHETTI_CAVE_EDGE_CUTOFF) continue;
              const yC = IC.caveHeightNoiseGenerator.getOctaves(CC, FC);
              if (yC === gC.b) continue;
              if (!(IC.caveHeightThreshold.low < yC && yC < IC.caveHeightThreshold.high)) continue;
              let kC;
              {
                let CC = 1 - Math.abs(yC - IC.caveHeightThreshold.midpoint) / IC.caveHeightThreshold.halfWidth;
                CC = Math.min(IC.caveHeightPercentageUpperBound, CC), kC = IC.caveHeightMax * CC
              }
              wC > 0 && (kC *= (HC.SPAGHETTI_CAVE_EDGE_CUTOFF - wC) / HC.SPAGHETTI_CAVE_EDGE_CUTOFF);
              const GC = IC.caveXZPerturbNoiseGenerator.getOctaves(CC, FC),
                vC = IC.caveXZPerturbNoiseGenerator.getOctaves(CC + 980, FC - 370),
                pC = IC.caveYPerturbNoiseGenerator.getOctaves(CC + GC, FC + vC),
                nC = Math.floor(IC.caveCentreY + pC - kC);
              let MC = Math.floor(IC.caveCentreY + pC + kC);
              MC + 1 === this.heightmapVals.getOrGenerate(CC, FC, cC.d.GroundHeight) && MC++, zC.set(CC, FC, IC.caveType, cC.c.FloorY, nC), zC.set(CC, FC, IC.caveType, cC.c.CeilingY, MC)
            }
          }
          generateAndSetPitCaves(CC, FC, zC) {
            for (const IC of this.pitCaveMetadataForChunk) {
              const wC = IC.pitMinX,
                gC = IC.pitMaxX,
                yC = IC.pitMinZ,
                kC = IC.pitMaxZ;
              if (CC < IC.reachMinX || CC > IC.reachMaxX || FC < IC.reachMinZ || FC > IC.reachMaxZ) continue;
              const GC = CC + IC.pitXZPerturbNoiseGenerator.getOctaves(CC, FC),
                vC = FC + IC.pitXZPerturbNoiseGenerator.getOctaves(CC + 430, FC - 330);
              if (GC < wC || GC > gC || vC < yC || vC > kC) continue;
              const pC = null === IC.pitHeightPerturbNoiseGenerator,
                nC = IC.pitFloorYPerturbNoiseGenerator.getOctaves(CC, FC),
                MC = pC ? 0 : IC.pitHeightPerturbNoiseGenerator.getOctaves(CC, FC);
              let NC = IC.pitFloorY + nC,
                iC = IC.pitFloorY + IC.pitHeight + MC;
              const tC = 4,
                JC = Math.min(GC - wC, gC - GC),
                fC = Math.min(vC - yC, kC - vC),
                UC = Math.min(JC, fC);
              if (UC < tC) {
                const zC = 1 - UC / tC;
                NC += (5 + IC.pitMidpointYPerturbNoiseGenerator.getOctaves(CC, FC)) * zC, pC || (iC -= (iC - NC) * zC)
              }
              NC = Math.floor(NC), iC = Math.floor(iC), (pC || iC + 1 === this.heightmapVals.getOrGenerate(CC, FC, cC.d.GroundHeight)) && iC++;
              let SC = IC.caveType;
              null !== IC.wallType && (JC <= .9 || fC <= .9) ? SC = IC.wallType : IC.pitCeilingThickness > 0 && (iC -= IC.pitCeilingThickness, zC.set(CC, FC, IC.ceilingType, cC.c.FloorY, iC), zC.set(CC, FC, IC.ceilingType, cC.c.CeilingY, iC + IC.pitCeilingThickness)), zC.set(CC, FC, SC, cC.c.FloorY, NC), zC.set(CC, FC, SC, cC.c.CeilingY, iC)
            }
          }
          generateAndSetRavineCaves(CC, FC, zC) {
            for (const wC of this.ravineCaveMetadataForChunk) {
              const gC = wC.ravineCentre,
                yC = wC.ravineWidth,
                kC = wC.ravineLength,
                GC = CC - gC[0],
                vC = FC - gC[1];
              if (GC * GC + vC * vC > wC.reachDistanceSquared) continue;
              if (Math.abs(GC * wC.axisNormalX + vC * wC.axisNormalZ) > wC.reachFromAxis) continue;
              const pC = CC + wC.ravineXZPerturbNoiseGenerator.getOctaves(CC, FC),
                nC = FC + wC.ravineXZPerturbNoiseGenerator.getOctaves(CC + 430, FC - 330),
                MC = (0, IC.A)(gC, pC, nC);
              if (MC > kC) continue;
              const NC = [pC, nC],
                iC = gC,
                tC = [gC[0] + wC.ravineDirection[0], gC[1] + wC.ravineDirection[1]],
                JC = (0, IC.n)(NC, iC, tC),
                fC = yC * (1 - MC / kC);
              if (JC > fC) continue;
              const UC = wC.ravineYPerturbNoiseGenerator.getOctaves(CC, FC);
              let SC = wC.ravineFloorY + UC,
                PC = wC.ravineFloorY + wC.ravineHeight + UC;
              const WC = 3,
                VC = fC - JC;
              if (VC < WC) {
                const CC = 1 - VC / WC;
                SC += wC.ravineHeight * CC
              }
              SC = Math.floor(SC), PC = Math.floor(PC), PC + 1 === this.heightmapVals.getOrGenerate(CC, FC, cC.d.GroundHeight) && PC++, zC.set(CC, FC, wC.caveType, cC.c.FloorY, SC), zC.set(CC, FC, wC.caveType, cC.c.CeilingY, PC)
            }
          }
          generateAndSetSphereCaves(CC, FC, zC) {
            for (const IC of this.sphereCaveMetadataForChunk) {
              const wC = CC - IC.sphereCentreX,
                gC = FC - IC.sphereCentreZ;
              if (wC * wC + gC * gC > IC.reachDistanceSquared) continue;
              const yC = CC + IC.sphereXZPerturbNoiseGenerator.getOctaves(CC, FC),
                kC = FC + IC.sphereXZPerturbNoiseGenerator.getOctaves(CC + 430, FC - 330),
                GC = IC.sphereCentreX - yC,
                vC = IC.sphereCentreZ - kC,
                pC = GC * GC + vC * vC;
              if (pC > IC.sphereRadiusSquared) continue;
              const nC = Math.sqrt(IC.sphereRadiusSquared - pC),
                MC = Math.floor(IC.sphereCentreY - nC);
              let NC = Math.floor(IC.sphereCentreY + nC);
              NC + 1 === this.heightmapVals.getOrGenerate(CC, FC, cC.d.GroundHeight) && NC++, zC.set(CC, FC, IC.caveType, cC.c.FloorY, MC), zC.set(CC, FC, IC.caveType, cC.c.CeilingY, NC)
            }
          }
          removeCavesNearWater(CC, FC, zC) {
            const IC = this.heightmapVals.getOrGenerate(CC, FC, cC.d.CavesAllowedBelowY);
            if (IC !== gC.f)
              for (let wC = 0; wC < this.numCaveTypes; wC++) {
                if (zC.get(CC, FC, wC, cC.c.CeilingY) <= IC) continue;
                zC.get(CC, FC, wC, cC.c.FloorY) <= IC ? zC.set(CC, FC, wC, cC.c.CeilingY, IC) : (zC.set(CC, FC, wC, cC.c.FloorY, gC.h), zC.set(CC, FC, wC, cC.c.CeilingY, gC.h))
              }
          }
        }
        HC.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
        const RC = new pC.c("cave chunk metadata", 100, 6e4);
        class OC {
          constructor(CC, FC, zC, IC) {
            this.seed = CC, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCache = RC.partition();
            let wC = 0;
            const cC = [],
              gC = [];
            {
              const {
                spaghettiCaveMetadata: FC,
                nextCaveType: zC
              } = JC(CC, wC);
              this.spaghettiCaveMetadata = FC, wC = zC
            } {
              const {
                pitCaveMetadata: yC,
                nextCaveType: kC
              } = fC(CC, FC, zC, IC, wC, cC, gC);
              this.pitCaveMetadata = yC, wC = kC
            } {
              const {
                ravineCaveMetadata: zC,
                nextCaveType: IC
              } = UC(CC, FC, wC);
              this.ravineCaveMetadata = zC, wC = IC
            } {
              const {
                sphereCaveMetadata: zC,
                nextCaveType: IC
              } = SC(CC, FC, wC);
              this.sphereCaveMetadata = zC, wC = IC
            }
            this.numCaveTypes = wC;
            for (let yC = 0; yC < this.numCaveTypes; yC++) void 0 === cC[yC] && (cC[yC] = 0), void 0 === gC[yC] && (gC[yC] = 0);
            this.caveTypeToBlockId = cC, this.caveTypePrioritization = gC.map(((CC, FC) => ({
              caveType: FC,
              priority: CC
            }))).sort(((CC, FC) => CC.priority - FC.priority)).map((CC => {
              let {
                caveType: FC
              } = CC;
              return FC
            }))
          }
          getOrCreateCaveGeneratorForChunk(CC, FC, zC) {
            const IC = this.getOrBuildCaveMetadataForChunk(CC, FC);
            return new HC(zC, IC.spaghettiCaveMetadataForChunk, IC.pitCaveMetadataForChunk, IC.ravineCaveMetadataForChunk, IC.sphereCaveMetadataForChunk, this.numCaveTypes)
          }
          getOrBuildCaveMetadataForChunk(CC, FC) {
            const zC = this.perChunkCache.get(CC, FC);
            if (!(0, kC.C)(zC)) return zC;
            const IC = [(0, kC.s)(CC), (0, kC.s)(FC)],
              wC = {
                spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
                pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(IC),
                ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(IC),
                sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(IC)
              };
            return this.perChunkCache.set(CC, FC, wC), wC
          }
          buildPitCaveMetadataForChunk(CC) {
            const FC = [];
            for (let wC = 0; wC < this.pitCaveMetadata.length; wC++) {
              const cC = this.pitCaveMetadata[wC],
                gC = cC.pitPointGenerator.getSurroundingFeatures(CC[0], CC[1]);
              for (const CC of gC) {
                var zC, IC;
                const gC = CC[0],
                  yC = CC[1],
                  kC = new GC.g(`pit${gC}|${yC}|${wC}${this.seed}`),
                  vC = cC.pitWidthDistribution.sample(kC) >> 1,
                  pC = cC.pitLengthDistribution.sample(kC) >> 1,
                  nC = gC - vC,
                  MC = gC + vC,
                  NC = yC - pC,
                  iC = yC + pC,
                  tC = cC.pitXZPerturbNoiseGenerator.maxMagnitude(),
                  JC = cC.pitFloorYDistribution.sample(kC),
                  fC = cC.pitHeightDistribution.sample(kC),
                  UC = null !== (zC = null === (IC = cC.pitCeilingThicknessDistribution) || void 0 === IC ? void 0 : IC.sample(kC)) && void 0 !== zC ? zC : 0;
                FC.push({
                  caveType: cC.caveType,
                  wallType: cC.wallType,
                  ceilingType: cC.ceilingType,
                  pitCeilingThickness: UC,
                  pitMinX: nC,
                  pitMaxX: MC,
                  pitMinZ: NC,
                  pitMaxZ: iC,
                  reachMinX: nC - tC,
                  reachMaxX: MC + tC,
                  reachMinZ: NC - tC,
                  reachMaxZ: iC + tC,
                  pitFloorY: JC,
                  pitHeight: fC,
                  pitXZPerturbNoiseGenerator: cC.pitXZPerturbNoiseGenerator,
                  pitFloorYPerturbNoiseGenerator: cC.pitFloorYPerturbNoiseGenerator,
                  pitHeightPerturbNoiseGenerator: cC.pitHeightPerturbNoiseGenerator,
                  pitMidpointYPerturbNoiseGenerator: cC.pitMidpointYPerturbNoiseGenerator
                })
              }
            }
            return FC
          }
          buildRavineCaveMetadataForChunk(CC) {
            const FC = [];
            for (let zC = 0; zC < this.ravineCaveMetadata.length; zC++) {
              const wC = this.ravineCaveMetadata[zC],
                cC = wC.ravinePointGenerator.getSurroundingFeatures(CC[0], CC[1]);
              for (const CC of cC) {
                const cC = CC[0],
                  gC = CC[1],
                  yC = new GC.g(`rav${cC}|${gC}|${zC}${this.seed}`),
                  kC = wC.ravineWidthDistribution.sample(yC),
                  vC = wC.ravineLengthDistribution.sample(yC),
                  pC = wC.ravineFloorYDistribution.sample(yC),
                  nC = wC.ravineHeightDistribution.sample(yC),
                  MC = [wC.ravineXZDirectionDistribution.sample(yC), wC.ravineXZDirectionDistribution.sample(yC)];
                (0, IC.x)(MC);
                const NC = Math.SQRT2 * wC.ravineXZPerturbNoiseGenerator.maxMagnitude(),
                  iC = vC + NC,
                  tC = Math.hypot(MC[0], MC[1]);
                FC.push({
                  caveType: wC.caveType,
                  ravineCentre: CC,
                  ravineWidth: kC,
                  ravineLength: vC,
                  ravineFloorY: pC,
                  ravineHeight: nC,
                  ravineDirection: MC,
                  reachDistanceSquared: iC * iC,
                  axisNormalX: -MC[1] / tC,
                  axisNormalZ: MC[0] / tC,
                  reachFromAxis: Math.max(kC, 0) + NC,
                  ravineXZPerturbNoiseGenerator: wC.ravineXZPerturbNoiseGenerator,
                  ravineYPerturbNoiseGenerator: wC.ravineYPerturbNoiseGenerator
                })
              }
            }
            return FC
          }
          buildSphereCaveMetadataForChunk(CC) {
            const FC = [];
            for (let zC = 0; zC < this.sphereCaveMetadata.length; zC++) {
              const IC = this.sphereCaveMetadata[zC],
                wC = IC.spherePointGenerator.getSurroundingFeatures(CC[0], CC[1]);
              for (const CC of wC) {
                const wC = CC[0],
                  cC = CC[1],
                  gC = new GC.g(`sph${wC}|${cC}|${zC}${this.seed}`),
                  yC = IC.sphereRadiusDistribution.sample(gC),
                  kC = yC * yC,
                  vC = IC.sphereCentreYDistribution.sample(gC),
                  pC = yC + Math.SQRT2 * IC.sphereXZPerturbNoiseGenerator.maxMagnitude();
                FC.push({
                  caveType: IC.caveType,
                  sphereRadiusSquared: kC,
                  sphereCentreX: wC,
                  sphereCentreY: vC,
                  sphereCentreZ: cC,
                  reachDistanceSquared: pC * pC,
                  sphereXZPerturbNoiseGenerator: IC.sphereXZPerturbNoiseGenerator
                })
              }
            }
            return FC
          }
        }
        var bC = zC(442),
          xC = zC(66843);
        class ZC {
          constructor(CC) {
            this.itemMetadata = CC
          }
          getPossibleEnchantmentsForItem(CC) {
            var FC, zC;
            if (!Object.hasOwn(this.itemMetadata, CC)) return [];
            const IC = this.itemMetadata[CC].name;
            return null !== (FC = null !== (zC = EC[IC]) && void 0 !== zC ? zC : EC[IC.slice(IC.lastIndexOf(" ") + 1)]) && void 0 !== FC ? FC : []
          }
          chooseRandomEnchantmentAttributes(CC, FC, zC, IC) {
            const wC = [...zC],
              cC = {
                enchantments: {},
                enchantmentTier: FC,
                id: IC
              },
              gC = QC[FC];
            for (let kC = 0; kC < gC; kC++) {
              var yC;
              if (0 === wC.length) {
                console.warn("Ran out of enchantments to choose from");
                break
              }
              const {
                enchantments: FC
              } = cC, zC = wC[Math.floor(CC.next() * wC.length)];
              FC[zC] = (null !== (yC = FC[zC]) && void 0 !== yC ? yC : 0) + 1, FC[zC] >= DC && wC.splice(wC.indexOf(zC), 1)
            }
            return cC
          }
        }
        const EC = {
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
          QC = {
            "Tier 1": 1,
            "Tier 2": 2,
            "Tier 3": 3,
            "Tier 4": 4,
            "Tier 5": 5
          },
          DC = 3;
        const uC = [0, 90, 180, 270],
          qC = /^(meta\|rot\d)\|([lrud]+)$/,
          dC = "nesw",
          hC = /^meta\|([nesw]*)\|?(Stacked)?$/,
          TC = ["nx", "px", "ny", "py", "nz", "pz"],
          BC = [
            [-1, 0, 0],
            [1, 0, 0],
            [0, -1, 0],
            [0, 1, 0],
            [0, 0, -1],
            [0, 0, 1]
          ],
          XC = /^meta\|conn\|([a-z_]+)$/;

        function mC(CC, FC, zC) {
          const IC = new Set(CC.split("_").map((CC => {
            const [IC, wC, cC] = BC[TC.indexOf(CC)];
            let [gC, yC] = [IC, cC];
            zC && ([gC, yC] = [yC, gC]);
            for (let zC = 0; zC < FC; zC++)[gC, yC] = [-yC, gC];
            return BC.findIndex((CC => CC[0] === gC && CC[1] === wC && CC[2] === yC))
          })));
          return TC.filter(((CC, FC) => IC.has(FC))).join("_")
        }
        const LC = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
          lC = /(?:^| )Glass Pane$/,
          eC = /^Patterned .+ Glass Pane$/,
          sC = /^meta\|([xz])(?:\|([a-z_]+))?$/,
          jC = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
          KC = {
            x: "ny_py_nz_pz",
            z: "nx_px_ny_py"
          };

        function YC(CC) {
          const FC = CC.split("_").filter((CC => !CC.endsWith("y")));
          return 2 !== FC.length ? void 0 : FC[0][0] === FC[1][0] ? "z" : "x"
        }

        function rC(CC, FC, zC, IC) {
          var wC, cC;
          const gC = CC => (Number(IC) + zC) % 2 === 0 ? CC : "x" === CC ? "z" : "x",
            [, yC, kC] = null !== (wC = jC.exec(FC)) && void 0 !== wC ? wC : [];
          if (void 0 !== yC) {
            const FC = mC(yC, zC, IC),
              wC = null !== kC && void 0 !== kC ? kC : YC(yC),
              cC = wC && gC(wC);
            return `${CC}|meta|arms|${FC}${cC===YC(FC)?"":`|${cC}`}`
          }
          const [, GC = "z", vC] = null !== (cC = sC.exec(FC)) && void 0 !== cC ? cC : [], pC = gC(GC);
          if (eC.test(CC)) return "z" === pC ? CC : `${CC}|meta|x`;
          const nC = null !== vC && void 0 !== vC ? vC : KC[GC],
            MC = "none" === nC ? "" : mC(nC, zC, IC);
          return "z" === pC && MC === KC.z ? CC : `${CC}|meta|${pC}|${""===MC?"none":MC}`
        }
        const AC = function(CC) {
          const FC = new WeakMap;
          return (zC, IC) => {
            let wC = FC.get(zC);
            return void 0 === wC && (wC = CC(zC, IC), FC.set(zC, wC)), wC
          }
        }((CC => new oC(CC)));
        class oC {
          constructor(CC) {
            this.blockMetadata = CC, this.blockIdMappings = new Map, this.maxBlockId = void 0;
            const FC = new Set(Object.keys(CC).map((FC => CC[FC].id)));
            FC.add(0), this.maxBlockId = Math.max(...FC)
          }
          static
          for (CC) {
            return AC(CC)
          }
          getBlockIdMapping(CC, FC) {
            const zC = this.getBlockIdMappingKey(CC, FC);
            let IC = this.blockIdMappings.get(zC);
            return void 0 === IC && uC.includes(CC) && (IC = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, CC, FC), this.blockIdMappings.set(zC, IC)), IC
          }
          turnBlockId(CC, FC, zC) {
            return this.mapBlockId(this.blockMetadata[CC], FC, this.getRotationMapping(FC, zC), zC)
          }
          getBlockIdMappingKey(CC, FC) {
            return `r${CC}|m${Number(FC)}`
          }
          createBlockIdMapping(CC, FC, zC, IC) {
            const wC = new Uint16Array(FC + 1),
              cC = this.getRotationMapping(zC, IC);
            for (const gC in CC) {
              const FC = CC[gC];
              wC[FC.id] = this.mapBlockId(FC, zC, cC, IC)
            }
            return wC
          }
          getRotationMapping(CC, FC) {
            const zC = Math.round(CC / 90),
              IC = new Uint8Array(4);
            for (let wC = 0; wC < 4; wC++) IC[wC] = (4 + wC - zC) % 4;
            if (FC) {
              let CC = IC[0];
              IC[0] = IC[1], IC[1] = CC, CC = IC[2], IC[2] = IC[3], IC[3] = CC
            }
            return IC
          }
          mapBlockId(CC, FC, zC, IC) {
            var wC, cC, gC, yC;
            const {
              blockMetadata: kC
            } = this, GC = Math.round(FC / 90), {
              id: vC,
              meta: pC
            } = CC, {
              rot: nC,
              rootName: MC,
              metaStr: NC
            } = pC;
            let iC;
            const [, tC, JC] = null !== (wC = hC.exec(NC)) && void 0 !== wC ? wC : [], fC = !0 === (null === (cC = kC[MC]) || void 0 === cC ? void 0 : cC.connectedTexture) ? null === (gC = XC.exec(NC)) || void 0 === gC ? void 0 : gC[1] : void 0, UC = !0 === (null === (yC = kC[MC]) || void 0 === yC ? void 0 : yC.connectedTexture) ? LC.exec(NC) : null;
            if (null !== UC) {
              var SC, PC, WC;
              const [, CC, wC] = UC, cC = `${MC}|${CC}`, gC = kC[MC], yC = null !== (SC = kC[cC]) && void 0 !== SC ? SC : gC.rootMetaDesc === cC ? gC : void 0, pC = void 0 === yC ? void 0 : kC[this.mapBlockId(yC, FC, zC, IC)], nC = null === pC || void 0 === pC ? void 0 : pC.name;
              iC = null !== (PC = null === (WC = kC[`${void 0===nC||nC.includes("|meta|")?nC:`${nC}|meta|rot1`}|conn|${mC(wC,GC,IC)}`]) || void 0 === WC ? void 0 : WC.id) && void 0 !== PC ? PC : vC
            } else if (lC.test(MC)) {
              var VC, aC;
              iC = null !== (VC = null === (aC = kC[rC(MC, NC, GC, IC)]) || void 0 === aC ? void 0 : aC.id) && void 0 !== VC ? VC : vC
            } else if (void 0 !== fC) {
              var HC, RC;
              iC = null !== (HC = null === (RC = kC[`${MC}|meta|conn|${mC(fC,GC,IC)}`]) || void 0 === RC ? void 0 : RC.id) && void 0 !== HC ? HC : vC
            } else if (void 0 !== tC) {
              var OC, bC;
              iC = null !== (OC = null === (bC = kC[`${MC}|meta|${[dC.split("").filter(((CC,FC)=>tC.split("").some((CC=>{const zC=dC.indexOf(CC);return((IC?3-zC:zC)+GC)%4===FC})))).join(""),JC].filter(Boolean).join("|")}`]) || void 0 === bC ? void 0 : bC.id) && void 0 !== OC ? OC : vC
            } else if (null === nC) iC = vC;
            else {
              var xC, ZC, EC;
              const CC = zC[nC - 1] + 1;
              let FC = NC.replace(`rot${nC}`, `rot${CC}`);
              IC && pC.stairsCorner && (FC = FC.replace(/(Left|Right)$/, (CC => "Left" === CC ? "Right" : "Left"))), IC && "Chest" === MC && (FC = FC.replace(/\|(left|right)$/, ((CC, FC) => "left" === FC ? "|right" : "|left"))), IC && "door" === (null === (xC = kC[MC]) || void 0 === xC ? void 0 : xC.model) && (FC = FC.endsWith("|right") ? FC.slice(0, -6) : `${FC}|right`);
              const wC = qC.exec(FC);
              if (IC && null !== wC) {
                const CC = "lrud".split("").filter((CC => wC[2].includes("l" === CC ? "r" : "r" === CC ? "l" : CC)));
                FC = `${wC[1]}|${CC.join("")}`
              }
              const cC = `${MC}|${FC}`;
              if (iC = null !== (ZC = null === (EC = kC[cC]) || void 0 === EC ? void 0 : EC.id) && void 0 !== ZC ? ZC : null, null === iC) {
                const CC = kC[MC];
                iC = CC.rootMetaDesc === cC ? CC.id : vC
              }
            }
            return iC
          }
        }
        var CF = zC(66734),
          FF = zC.n(CF);
        let zF = (CC, FC, zC) => {
            let IC = (2 << Math.log(CC.length - 1) / Math.LN2) - 1,
              wC = -~(1.6 * IC * FC / CC.length);
            return function() {
              let cC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FC,
                gC = "";
              for (;;) {
                let FC = zC(wC),
                  yC = 0 | wC;
                for (; yC--;)
                  if (gC += CC[FC[yC] & IC] || "", gC.length === cC) return gC
              }
            }
          },
          IF = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
        var wF = zC(66859),
          cF = zC(66758),
          gF = zC(66869);
        const yF = [0, -1, 0],
          kF = [0, 1, 0],
          GF = [-1, 0, 0],
          vF = [1, 0, 0],
          pF = [0, 0, -1],
          nF = [0, 0, 1];

        function MF(CC, FC) {
          const {
            Lw: zC,
            Yw: IC,
            shallowClusterY: wC,
            deepClusterY: cC
          } = CC;
          if (void 0 === IC || void 0 === wC || void 0 === cC) return zC;
          return zC + (IC - zC) * Math.max(0, Math.min(1, (wC - FC) / (wC - cC)))
        }

        function NF(CC, FC, zC) {
          const IC = [];
          return zC.Bw && IC.push({
            offset: yF,
            Vy: CC[FC].id
          }), zC.Xw && IC.push({
            offset: GF,
            Vy: CC[`${FC}|meta|rot2|side`].id
          }, {
            offset: vF,
            Vy: CC[`${FC}|meta|rot4|side`].id
          }, {
            offset: pF,
            Vy: CC[`${FC}|meta|rot1|side`].id
          }, {
            offset: nF,
            Vy: CC[`${FC}|meta|rot3|side`].id
          }), zC.mw && IC.push({
            offset: kF,
            Vy: CC[`${FC}|meta|rot1|top`].id
          }), IC
        }

        function iF(CC, FC) {
          return null === FC ? JF(CC) : FC.map((FC => tF(CC, FC)))
        }

        function tF(CC, FC) {
          const zC = FC.jw;
          return {
            seedPrefix: FC.blockName,
            anchorOptions: NF(CC, FC.blockName, {
              Bw: FC.Bw,
              Xw: FC.Xw,
              mw: FC.mw
            }),
            clusterBoxSize: 4,
            lw: FC.lw,
            ew: FC.ew,
            Lw: FC.Lw,
            Yw: null === zC || void 0 === zC ? void 0 : zC.Yw,
            shallowClusterY: null === zC || void 0 === zC ? void 0 : zC.rw,
            deepClusterY: null === zC || void 0 === zC ? void 0 : zC.Aw
          }
        }

        function JF(CC) {
          return [{
            seedPrefix: "crystal",
            anchorOptions: NF(CC, "Crystal", {
              Bw: !0,
              Xw: !0,
              mw: !0
            }),
            clusterBoxSize: 4,
            lw: .8,
            ew: 0,
            Lw: .12,
            Yw: .25,
            shallowClusterY: -20,
            deepClusterY: -85
          }, {
            seedPrefix: "mushroom",
            anchorOptions: NF(CC, "Glowing Mushroom", {
              Bw: !0,
              Xw: !0,
              mw: !1
            }),
            clusterBoxSize: 4,
            lw: .7,
            ew: 2,
            Lw: .58
          }]
        }

        function fF(CC, FC, zC, IC, wC) {
          for (let yC = 0; yC < zC.numCaveTypes; yC++) {
            if (IC && 0 !== zC.caveTypeToBlockIds[yC]) continue;
            const kC = zC.getOrGenerate(CC, FC, yC, cC.c.FloorY);
            if (kC === gC.h) continue;
            SF(wC, kC, zC.getOrGenerate(CC, FC, yC, cC.c.CeilingY))
          }
        }

        function UF(CC, FC, zC, IC) {
          const wC = [];
          return fF(CC, FC, zC, IC, wC), wC
        }

        function SF(CC, FC, zC) {
          let IC = 0;
          for (; IC < CC.length;) {
            const wC = CC[IC];
            if (FC > wC.ceilingY) break;
            zC < wC.floorY ? IC++ : (FC = Math.min(wC.floorY, FC), zC = Math.max(wC.ceilingY, zC), CC.splice(IC, 1))
          }
          CC.splice(IC, 0, {
            floorY: FC,
            ceilingY: zC
          })
        }

        function PF(CC, FC, zC) {
          for (let IC = 0; IC < CC.length; IC++) {
            const wC = CC[IC];
            (wC.floorY < FC || wC.floorY > zC) && (CC.splice(IC, 1), IC--)
          }
        }
        class WF {
          constructor(CC) {
            this.caveHeightmapVals = CC
          }
          generate(CC, FC) {
            return UF(CC, FC, this.caveHeightmapVals, !1)
          }
        }
        class VF {
          constructor(CC, FC, zC, IC) {
            this.caveHeightmapVals = CC, this.heightmapVals = FC, this.surfaceMargin = zC, this.minCaveHeight = IC
          }
          generate(CC, FC) {
            const zC = UF(CC, FC, this.caveHeightmapVals, !0);
            if (0 === zC.length) return zC;
            const IC = this.heightmapVals.getOrGenerate(CC, FC, cC.d.GroundHeight) - this.surfaceMargin,
              {
                minCaveHeight: wC
              } = this,
              gC = [];
            for (const cC of zC) {
              const CC = Math.min(cC.ceilingY, IC);
              CC - cC.floorY + 1 < wC || gC.push(CC === cC.ceilingY ? cC : {
                floorY: cC.floorY,
                ceilingY: CC
              })
            }
            return gC
          }
        }
        class aF {
          constructor(CC, FC, zC, wC) {
            this.heightmapVals = CC, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new IC.i(new WF(FC)), this.decoratableCavesCache = new IC.i(new VF(FC, CC, zC, wC))
          }
          getAllCaves(CC, FC) {
            return this.allCavesCache.getOrGenerate(CC, FC)
          }
          getGroundHeight(CC, FC) {
            return this.heightmapVals.getOrGenerate(CC, FC, cC.d.GroundHeight)
          }
          getDecoratableCaves(CC, FC) {
            return this.decoratableCavesCache.getOrGenerate(CC, FC)
          }
        }

        function HF(CC, FC, zC, IC) {
          if (FC > IC.getGroundHeight(CC, zC)) return !1;
          const wC = IC.getAllCaves(CC, zC);
          for (const cC of wC)
            if (FC >= cC.floorY && FC <= cC.ceilingY) return !1;
          return !0
        }

        function RF(CC, FC, zC, IC, wC, cC) {
          let gC = null;
          const yC = [];
          for (const kC of IC) {
            HF(CC + kC.offset[0], FC + kC.offset[1], zC + kC.offset[2], cC) && (kC.offset === yF ? gC = kC : yC.push(kC))
          }
          return null !== gC ? gC : 0 === yC.length ? null : yC[Math.floor(wC * yC.length)]
        }
        class OF {
          constructor(CC, FC, zC) {
            let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            this.yn = FC, this.seed = zC, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
            const cC = iF(CC, IC);
            let gC = 0,
              yC = 0;
            for (const wC of cC) {
              var kC;
              if (!Number.isInteger(wC.clusterBoxSize) || wC.clusterBoxSize < 2 || wC.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${wC.seedPrefix}" has invalid clusterBoxSize (${wC.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs at least one cell per axis).`);
              const CC = wC.clusterBoxSize >> 1;
              CC > gC && (gC = CC), yC += Math.max(wC.Lw, null !== (kC = wC.Yw) && void 0 !== kC ? kC : wC.Lw)
            }
            if (yC > 1) throw new Error(`Cave decoration cluster chances sum to ${yC} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
            this.pointsGen = new wC.c("caveDeco", 10, !1, !0, zC, 4, FC, null, !0), this.pointsGen.assertReachableFromChunkCentre(FC, gC), this.configs = cC, this.maxHalfBox = gC
          }
          getDecorationsForChunkColumn(CC, FC, zC, IC) {
            const wC = [],
              cC = this.yn,
              gC = CC + cC,
              yC = FC + cC,
              kC = new aF(zC, IC, 4, 3),
              GC = CC + (cC >> 1),
              vC = FC + (cC >> 1),
              pC = this.pointsGen.getPointsAroundPoint(GC, vC),
              nC = this.maxHalfBox;
            for (const MC of pC) {
              const zC = MC[0],
                IC = MC[1];
              zC + nC <= CC || zC - nC >= gC || IC + nC <= FC || IC - nC >= yC || this.collectClusterPlacements(zC, IC, CC, gC, FC, yC, kC, wC)
            }
            return wC
          }
          static addCaveDecorationsToChunk(CC, FC, zC, IC, wC, cC) {
            const gC = zC + wC;
            for (const yC of cC) yC.y >= zC && yC.y < gC && CC.set(yC.x - FC, yC.y - zC, yC.z - IC, yC.Vy)
          }
          collectClusterPlacements(CC, FC, zC, IC, wC, cC, gC, yC) {
            const kC = gC.getDecoratableCaves(CC, FC);
            if (0 === kC.length) return;
            const vC = new GC.g(`${this.seed}|${CC}|${FC}|cluster`),
              pC = vC.next(),
              nC = vC.next(),
              MC = vC.next(),
              NC = kC[Math.floor(pC * kC.length)],
              iC = NC.floorY + Math.floor(nC * (NC.ceilingY - NC.floorY + 1));
            let tC = 0,
              JC = null;
            for (const GC of this.configs)
              if (tC += MF(GC, iC), MC < tC) {
                JC = GC;
                break
              } if (null === JC) return;
            const fC = [];
            if (this.scatterClusterCells(CC, iC, FC, JC, gC, vC, fC), !(fC.length < JC.ew))
              for (const GC of fC) GC.x >= zC && GC.x < IC && GC.z >= wC && GC.z < cC && yC.push(GC)
          }
          scatterClusterCells(CC, FC, zC, IC, wC, cC, gC) {
            const {
              clusterBoxSize: yC,
              lw: kC,
              anchorOptions: GC
            } = IC, vC = yC >> 1, pC = CC - vC, nC = FC - vC, MC = zC - vC;
            for (let NC = 0; NC < vC; NC++)
              for (let CC = 0; CC < vC; CC++)
                for (let FC = 0; FC < vC; FC++) {
                  const zC = cC.next(),
                    IC = cC.next(),
                    yC = cC.next();
                  if (zC >= kC) continue;
                  const vC = Math.floor(8 * IC),
                    iC = pC + 2 * NC + (1 & vC),
                    tC = nC + 2 * CC + (vC >> 1 & 1),
                    JC = MC + 2 * FC + (vC >> 2 & 1);
                  if (!bF(iC, tC, JC, wC)) continue;
                  const fC = RF(iC, tC, JC, GC, yC, wC);
                  null !== fC && gC.push({
                    x: iC,
                    y: tC,
                    z: JC,
                    Vy: fC.Vy
                  })
                }
          }
        }

        function bF(CC, FC, zC, IC) {
          const wC = IC.getDecoratableCaves(CC, zC);
          for (const cC of wC)
            if (FC >= cC.floorY && FC <= cC.ceilingY) return !0;
          return !1
        }
        var xF = zC(66828),
          ZF = zC(66755);
        const EF = [{
          blockName: "Moonstone Ore",
          radius: 2,
          kc: 40,
          Zw: -85,
          Ew: -85,
          Gc: .5
        }, {
          blockName: "Diamond Ore",
          radius: 2,
          kc: 13,
          Zw: -100,
          Ew: -85,
          Gc: .28
        }, {
          blockName: "Gold Ore",
          radius: 2,
          kc: 10,
          Zw: -100,
          Ew: -75,
          Gc: .4
        }, {
          blockName: "Iron Ore",
          radius: 2,
          kc: 5,
          Zw: -80,
          Ew: 15,
          Gc: .5
        }, {
          blockName: "Coal Ore",
          radius: 3,
          kc: 4,
          Zw: -60,
          Ew: 40,
          Gc: .5
        }];
        class QF {
          constructor(CC, FC, zC, IC) {
            this.seed = FC, this.yn = zC, this.gc = void 0, this.gc = IC.map((IC => {
              const cC = new wC.c("ore", IC.kc, !1, !0, `${FC}${IC.blockName}`, 20, zC, null, !0);
              return cC.assertReachableFromChunkCentre(zC, IC.radius), {
                Vy: (0, kC.y)(IC.blockName, CC),
                radius: IC.radius,
                kc: IC.kc,
                Zw: IC.Zw,
                Ew: IC.Ew,
                Gc: IC.Gc,
                pointGenerator: cC
              }
            }))
          }
          getOreBlocksForChunk(CC, FC) {
            const zC = [],
              wC = new GC.g(`${CC}${FC}${this.seed}oreExists`);
            for (const cC of this.gc) {
              const gC = cC.pointGenerator.getPointsAroundPoint(CC + this.yn / 2, FC + this.yn / 2),
                yC = CC + this.yn + cC.radius,
                kC = CC - cC.radius - 1,
                vC = FC + this.yn + cC.radius,
                pC = FC - cC.radius - 1;
              for (const nC of gC) {
                if (nC[0] >= yC || nC[0] <= kC || nC[1] >= vC || nC[1] <= pC) continue;
                const gC = new GC.g(`${nC[0]}${nC[1]}${this.seed}ore`),
                  MC = Math.floor(gC.next() * (cC.Ew + 1 - cC.Zw)) + cC.Zw,
                  NC = Math.max(CC, nC[0] - cC.radius),
                  iC = Math.min(CC + this.yn - 1, nC[0] + cC.radius),
                  tC = Math.max(FC, nC[1] - cC.radius),
                  JC = Math.min(FC + this.yn - 1, nC[1] + cC.radius);
                for (let CC = NC; CC <= iC; CC++)
                  for (let FC = tC; FC <= JC; FC++) {
                    (0, IC.v)(nC, CC, FC) > cC.radius || (wC.next() >= cC.Gc || zC.push(CC, MC, FC, cC.Vy))
                  }
              }
            }
            return new Int32Array(zC)
          }
          addOresToChunk(CC, FC, zC, IC, wC, gC, yC) {
            const kC = zC + this.yn,
              GC = yC.length;
            for (let vC = 0; vC < GC; vC += 4) {
              const GC = yC[vC + 1];
              if (GC < zC || GC >= kC) continue;
              const pC = yC[vC],
                nC = yC[vC + 2];
              if (GC < gC.get(pC, nC, cC.d.GroundHeight) - wC) {
                const wC = yC[vC + 3];
                CC.set(pC - FC, GC - zC, nC - IC, wC)
              }
            }
          }
        }
        class DF {
          constructor() {
            this.blocks = [], this.startY = 0
          }
          set(CC, FC, zC, IC) {
            return this.blocks.push(CC, this.startY + FC, zC, IC), IC
          }
        }
        class uF {
          constructor(CC, FC, zC, IC) {
            this.yn = CC, this.biomeSelector = FC, this.seed = zC, this.random = new GC.g(""), this.lilyPadId = void 0, this.lilyPadId = IC["Lily Pad"].id
          }
          getInfoForChunkColumn(CC, FC, zC, IC, wC, yC) {
            const kC = [],
              GC = [],
              vC = [],
              pC = new DF;
            let nC = 1 / 0,
              MC = -1 / 0,
              NC = !1;
            for (let iC = CC; iC < CC + this.yn; iC++)
              for (let tC = FC; tC < FC + this.yn; tC++) {
                const JC = this.biomeSelector.getBiomeFromId(wC.biomeIds.get(iC, tC)),
                  fC = zC.getOrGenerate(iC, tC, cC.d.GroundHeight),
                  UC = zC.getOrGenerate(iC, tC, cC.d.WaterHeight);
                nC = Math.min(nC, fC), MC = Math.max(MC, fC);
                const SC = iC - CC,
                  PC = tC - FC;
                if (UC !== gC.j) {
                  NC = !0, fC < UC && kC.push(SC, PC, fC + 1, UC, JC.topwaterBlockType), JC.hasScatteredLakes && 1 === zC.getOrGenerate(iC, tC, cC.d.IsLake) && (this.random.reseed(`${iC}|${tC}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(iC, tC, zC) && vC.push(SC, UC + 1, PC, this.lilyPadId));
                  continue
                }
                let VC = JC.floraGenerator;
                if (JC.hasScatteredLakes && this.isBesideLake(iC, tC, zC) && (this.random.reseed(`${iC}|${tC}|${this.seed}oasisShore`), this.random.next() < .85 && (GC.push(SC, fC, PC), VC = this.biomeSelector.baseBiome.floraGenerator)), !WC.isInCave(iC, fC, tC, IC) && !wF.c.isWithinFixedPointPrefab(iC, tC, yC))
                  for (let zC = fC + 1; zC <= fC + JC.maxFloraHeight; zC += this.yn) pC.startY = zC, VC.addBiomeFloraToColumn(pC, CC, FC, iC, zC, tC, fC)
              }
            return {
              minTerrainHeight: nC,
              maxTerrainHeight: MC,
              hasWater: NC,
              water: new Int32Array(kC),
              banks: new Int32Array(GC),
              flora: new Int32Array(pC.blocks),
              lilyPads: new Int32Array(vC)
            }
          }
          static hasFloraAt(CC, FC, zC, IC) {
            let {
              flora: wC
            } = CC;
            for (let cC = 0; cC < wC.length; cC += 4)
              if (wC[cC] === FC && wC[cC + 2] === zC && IC.has(wC[cC + 3])) return !0;
            return !1
          }
          isInsideWater(CC, FC, zC) {
            return zC.getOrGenerate(CC + 1, FC, cC.d.WaterHeight) !== gC.j && zC.getOrGenerate(CC - 1, FC, cC.d.WaterHeight) !== gC.j && zC.getOrGenerate(CC, FC + 1, cC.d.WaterHeight) !== gC.j && zC.getOrGenerate(CC, FC - 1, cC.d.WaterHeight) !== gC.j
          }
          isBesideLake(CC, FC, zC) {
            return this.isLakeWater(CC + 1, FC, zC) || this.isLakeWater(CC - 1, FC, zC) || this.isLakeWater(CC, FC + 1, zC) || this.isLakeWater(CC, FC - 1, zC)
          }
          isLakeWater(CC, FC, zC) {
            return zC.getOrGenerate(CC, FC, cC.d.WaterHeight) !== gC.j && 1 === zC.getOrGenerate(CC, FC, cC.d.IsLake)
          }
        }
        const qF = 32,
          dF = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];

        function hF(CC) {
          return 65535 & CC
        }

        function TF(CC, FC, zC) {
          return "object" === typeof CC && null !== CC && CC.constructor === FC && zC.every((zC => CC[zC] === FC.prototype[zC]))
        }

        function BF(CC) {
          return 0 | CC
        }

        function XF(CC) {
          const FC = [];
          for (const zC of CC) {
            const CC = (0, cF.e)(zC);
            if (null === CC) return null;
            FC.push(CC)
          }
          return FC
        }

        function mF(CC) {
          if (!TF(CC, wC.c, dF)) return null;
          const FC = CC,
            zC = (0, cF.e)(FC.gridSize),
            IC = (0, cF.e)(FC.minDist);
          return FC.useJitteredGrid && FC.useKthClosestPoint && "string" === typeof FC.seed && null !== zC && null !== IC ? {
            seed: FC.seed,
            gridSize: zC,
            minDistance: IC
          } : null
        }

        function LF(CC) {
          if (!TF(CC, QF, ["getOreBlocksForChunk"]) || CC.yn !== qF) return null;
          const FC = [];
          for (const zC of CC.gc) {
            const CC = mF(zC.pointGenerator),
              IC = XF([zC.radius, zC.Zw, zC.Ew, zC.Gc]);
            if (null === CC || null === IC) return null;
            const [wC, cC, gC, yC] = IC;
            FC.push({
              Vy: BF(zC.Vy),
              radius: wC,
              Zw: cC,
              Ew: gC,
              Gc: yC,
              points: CC
            })
          }
          return FC
        }

        function lF(CC) {
          const FC = [];
          for (const pC of CC.anchorOptions) {
            const CC = XF([pC.offset[0], pC.offset[1], pC.offset[2], pC.Vy]);
            if (null === CC) return null;
            const [zC, IC, wC, cC] = CC;
            FC.push({
              offset: [zC, IC, wC],
              Vy: cC,
              below: pC.offset === yF
            })
          }
          const zC = XF([CC.clusterBoxSize, CC.lw, CC.ew, CC.Lw]);
          if (null === zC) return null;
          const [IC, wC, cC, gC] = zC, {
            Yw: yC,
            shallowClusterY: kC,
            deepClusterY: GC
          } = CC;
          let vC = null;
          if (void 0 !== yC && void 0 !== kC && void 0 !== GC) {
            const CC = XF([yC, kC, GC]);
            if (null === CC) return null;
            vC = [CC[0], CC[1], CC[2]]
          }
          return {
            anchors: FC,
            clusterBoxSize: IC,
            lw: wC,
            ew: cC,
            Lw: gC,
            ramp: vC
          }
        }

        function eF(CC, FC) {
          if (!TF(CC, OF, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || CC.yn !== qF) return null;
          const zC = mF(CC.pointsGen),
            IC = (0, cF.e)(CC.maxHalfBox),
            {
              numCaveTypes: wC,
              caveTypeToBlockId: cC
            } = FC.caveMetadataForChunkCache;
          if (null === zC || null === IC || 16 !== wC) return null;
          const gC = [];
          for (const kC of CC.configs) {
            const CC = lF(kC);
            if (null === CC) return null;
            gC.push(CC)
          }
          const yC = [];
          for (let kC = 0; kC < 16; kC++) yC.push(0 === cC[kC]);
          return {
            points: zC,
            configs: gC,
            maxHalfBox: IC,
            air: yC
          }
        }

        function sF(CC) {
          const FC = (0, cF.e)(CC.totalFlowerPatchChance);
          if (null === FC) return;
          if (!CC.doFlowerGen || !(FC > 0)) return null;
          const zC = CC.flowerPatchPointGen,
            IC = TF(zC, wC.c, dF) ? (0, cF.k)(zC) : null,
            cC = (0, cF.e)(CC.maxPatchRadius);
          if (null === IC || null === cC || !Array.isArray(CC.flowerInfos)) return;
          const gC = [];
          for (const wC of CC.flowerInfos) {
            var yC, kC;
            const FC = XF([null === wC || void 0 === wC ? void 0 : wC.patchChance, null === wC || void 0 === wC ? void 0 : wC.insidePatchSpawnChance, null === wC || void 0 === wC ? void 0 : wC.patchRadius]),
              zC = (0, cF.e)(null === (yC = CC.blockMetadata) || void 0 === yC || null === (kC = yC[null === wC || void 0 === wC ? void 0 : wC.flower]) || void 0 === kC ? void 0 : kC.id);
            if (null === FC || null === zC) return;
            const [IC, cC, GC] = FC;
            gC.push({
              patchChance: IC,
              insidePatchSpawnChance: cC,
              patchRadius: GC,
              Vy: BF(zC)
            })
          }
          return {
            points: IC,
            flowers: gC,
            maxPatchRadius: cC,
            totalPatchChance: FC
          }
        }

        function jF(CC) {
          if (!TF(CC, xF.d, ["addBiomeFloraToColumn"])) return null;
          const FC = CC,
            zC = XF([FC.grassChance, FC.tallGrassChance, FC.cornChance, FC.spectralGrassChance, FC.pineGrassChance, FC.pineFernChance, FC.jungleTallGrassChance, FC.catnipChance, FC.autumnFernChance]),
            IC = XF([FC.cactusChance, FC.maxCactusHeight]),
            wC = sF(FC);
          if (FC.yn !== qF || "string" !== typeof FC.seed || null === zC || null === IC || void 0 === wC) return null;
          const cC = [FC.grassId, FC.tallGrassId, FC.tallGrassTopId, FC.cornSeedsId, FC.cornPlantId, FC.spectralGrassId, FC.pineGrassId, FC.pineFernId, FC.jungleTallGrassId, FC.jungleTallGrassTopId, FC.catnipId, FC.autumnFernId, FC.cactusId, FC.fatCactusId].map(BF);
          return {
            seed: FC.seed,
            chances: zC,
            ids: cC,
            cactusChance: IC[0],
            maxCactusHeight: IC[1],
            flowers: wC
          }
        }

        function KF(CC) {
          const {
            biomeSelector: FC,
            surfaceGenerator: zC,
            caveDecorationGenerator: IC,
            chunkFiller: wC
          } = CC, cC = wC.oreGenerator;
          if (CC.yn !== qF || !TF(FC, gF.b, ["getBiomeFromId"]) || !TF(zC, uF, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || zC.yn !== qF || zC.biomeSelector !== FC || "string" !== typeof zC.seed || cC.seed !== zC.seed || IC.seed !== zC.seed) return null;
          const gC = LF(cC),
            yC = eF(IC, CC.caveGenerator);
          if (null === gC || null === yC) return null;
          const kC = [],
            GC = [],
            vC = CC => {
              let FC = kC.indexOf(CC);
              if (-1 === FC) {
                const zC = jF(CC);
                if (null === zC) return -1;
                FC = kC.length, kC.push(CC), GC.push(zC)
              }
              return FC
            },
            pC = vC(FC.baseBiome.floraGenerator);
          if (-1 === pC) return null;
          const nC = [];
          for (const {
              biome: MC
            }
            of FC.ow) {
            const CC = MC.wastelandTables(),
              FC = null === CC ? vC(MC.floraGenerator) : (0, ZF.n)(CC),
              zC = (0, cF.e)(MC.maxFloraHeight);
            if (MC.oreGenerator !== cC || -1 === FC || null === FC || null === zC) return null;
            nC.push({
              topwaterBlock: BF(MC.topwaterBlockType),
              hasScatteredLakes: Boolean(MC.hasScatteredLakes),
              maxFloraHeight: zC,
              flora: FC
            })
          }
          return {
            seed: zC.seed,
            gc: gC,
            hw: yC,
            floras: GC,
            ow: nC,
            baseFlora: pC,
            lilyPadId: BF(zC.lilyPadId)
          }
        }
        var YF = zC(66822);
        let rF = null;
        class AF {
          constructor(CC, FC, zC, cC, gC, yC, kC, GC) {
            this.biomeSelector = CC, this.noWaterHeightmapGenerator = FC, this.hydrology = zC, this.lakeRadiusNoiseModifier = cC, this.seed = gC, this.needOutsideWaterDist = kC, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, this.pointGenerator = void 0, this.lakes = void 0, this.lakeRadiusNoiseAmplitude = void 0, rF || (rF = new pC.c("scattered lakes", GC ? 4e3 : 500, 6e4)), this.lakes = rF.partition(), this.pointGenerator = new wC.c("oasisLake", this.distApart, !1, !0, `${gC}oasisLake`, 6, yC), this.lakeRadiusNoiseAmplitude = (0, IC.r)(cC)
          }
          getWaterGenInfo(CC, FC, zC) {
            const wC = this.maxRadius + zC,
              cC = wC * wC;
            let gC, yC = null,
              kC = 0,
              GC = 0,
              vC = 1e4;
            for (const pC of this.pointGenerator.getPointsAroundPoint(CC, FC)) {
              if ((0, IC.C)(pC, CC, FC) > cC) continue;
              const zC = this.getLakeAtOrigin(pC);
              if (null === zC) continue;
              void 0 === gC && (gC = this.lakeRadiusNoiseModifier.getOctaves(CC, FC) + this.lakeRadiusNoiseAmplitude);
              const wC = (0, IC.A)(zC.origin, CC, FC),
                nC = gC * (zC.radius / this.maxRadius),
                MC = zC.radius - nC,
                NC = wC - MC;
              NC >= vC || (vC = NC, yC = zC, kC = wC, GC = MC)
            }
            return null === yC ? null : {
              distFromWater: kC,
              waterRadius: GC,
              waterHeight: yC.waterHeight,
              waterbedHeight: yC.bedHeight,
              isLake: !0,
              needOutsideWaterDist: this.needOutsideWaterDist
            }
          }
          getLakeAtOrigin(CC) {
            const FC = this.lakes.get(CC[0], CC[1]);
            if (!(0, kC.C)(FC)) return FC.lake;
            const zC = this.buildLake(CC);
            return this.lakes.set(CC[0], CC[1], {
              lake: zC
            }), zC
          }
          buildLake(CC) {
            const FC = this.biomeSelector.generate(CC[0], CC[1]);
            if (!FC[0].biome.hasScatteredLakes) return null;
            const {
              minRadius: zC,
              maxRadius: IC,
              minGapFromHydrologyWater: wC
            } = this, cC = new GC.g(`${CC[0]}|${CC[1]}${this.seed}oasisLake`), gC = this.hydrology.getHydrologyWaterGenInfo(CC[0], CC[1]), yC = Math.floor(gC.distFromWater - gC.waterRadius - wC);
            if (yC < zC) return null;
            const kC = Math.min(zC + Math.floor(cC.next() * (IC - zC + 1)), yC),
              vC = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(CC[0], CC[1], FC) - 7);
            return {
              origin: [CC[0], CC[1]],
              radius: kC,
              waterHeight: vC,
              bedHeight: Math.floor(vC - (4 + .35 * kC))
            }
          }
        }
        class oF {
          constructor() {
            this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
          }
        }
        let Cz = null;
        class Fz {
          constructor(CC, FC, zC, wC, cC, gC, yC, kC) {
            this.biomeSelector = CC, this.noWaterHeightmapGenerator = FC, this.needOutsideWaterBodyDist = gC, this.Dw = kC, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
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
            }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, Cz || (Cz = new pC.c("water cells", yC ? 800 : 60, 6e4)), this.waterBodyInfos = Cz.partition();
            const GC = Math.max(this.lakeSettings.maxRadius, this.maxRiverSettings.width / 2 + this.widthOffset) + gC + cC;
            this.cellCenterMaxOffset = this.gridSize / 2 - GC, this.seed = zC, this.lakeRadiusNoiseModifier = new IC.e([{
              amplitude: 10,
              frequency: 1 / 55
            }, {
              amplitude: 4,
              frequency: .04
            }], `${zC}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, IC.r)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new AF(CC, FC, this, this.lakeRadiusNoiseModifier, zC, wC, gC, yC)
          }
          getInfoNeededForWaterGen(CC, FC) {
            let zC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (!this.Dw) return Iz(this.needOutsideWaterBodyDist);
            const IC = this.getHydrologyWaterGenInfo(CC, FC);
            if (!zC) return IC;
            const wC = this.scatteredLakes.getWaterGenInfo(CC, FC, this.needOutsideWaterBodyDist);
            return null === wC || zz(IC) <= zz(wC) ? IC : wC
          }
          columnMayHaveScatteredLakes(CC, FC, zC) {
            for (const {
                biome: IC
              }
              of CC)
              if (IC.hasScatteredLakes) return !0;
            return this.biomeSelector.regionMayHaveScatteredLakes(FC, zC)
          }
          getDistToScatteredLakeEdge(CC, FC, zC) {
            const IC = this.scatteredLakes.getWaterGenInfo(CC, FC, zC);
            return null === IC ? 1e4 : zz(IC)
          }
          getHydrologyWaterGenInfo(CC, FC) {
            const zC = [CC, FC],
              wC = this.getWaterInfo(CC, FC, !0);
            let cC = 1e4,
              gC = 0,
              yC = 0,
              kC = 0,
              GC = 0,
              vC = 0,
              pC = 0;
            if (wC.downhill) {
              const {
                Sk: CC,
                fracAlong: FC,
                lineSegmentLength: nC
              } = (0, IC.o)(zC, wC.origin, wC.downhill.origin);
              gC = Math.floor(CC);
              let MC = wC.incomingFlux;
              if (MC += FC * wC.selfFlux, kC = Math.min(1, MC / this.maxRiverSettings.atFlux), yC = Math.max(1, Math.ceil(kC * this.maxRiverSettings.width)), cC = gC - yC / 2, vC = wC.originNoWaterHeight + -3, wC.downhill.lakeInfo.hasLake) {
                pC = wC.downhill.lakeInfo.lakeWaterHeight;
                const CC = nC - wC.downhill.lakeInfo.lakeRadius,
                  zC = nC * FC;
                GC = Math.min(1, zC / CC)
              } else pC = wC.downhill.originNoWaterHeight + -3, GC = FC
            }
            for (const nC of wC.uphills) {
              const {
                Sk: CC,
                fracAlong: FC,
                lineSegmentLength: MC
              } = (0, IC.o)(zC, nC.origin, wC.origin), NC = Math.floor(CC);
              let iC = nC.incomingFlux;
              iC += FC * nC.selfFlux;
              const tC = Math.min(1, iC / this.maxRiverSettings.atFlux),
                JC = Math.max(1, Math.ceil(tC * this.maxRiverSettings.width)),
                fC = NC - JC / 2;
              if (fC < cC)
                if (cC = fC, gC = NC, kC = tC, yC = JC, vC = nC.originNoWaterHeight + -3, wC.lakeInfo.hasLake) {
                  pC = wC.lakeInfo.lakeWaterHeight;
                  const CC = MC - wC.lakeInfo.lakeRadius,
                    zC = MC * FC;
                  GC = Math.min(1, zC / CC)
                } else pC = wC.originNoWaterHeight + -3, GC = FC
            }
            if (1e4 !== cC) {
              let zC = 1e4,
                nC = 0;
              if (wC.lakeInfo.hasLake) {
                const cC = wC.lakeInfo;
                let gC = this.lakeRadiusNoiseModifier.getOctaves(CC, FC);
                gC += this.lakeRadiusNoiseAmplitude;
                gC *= cC.lakeRadius / this.lakeSettings.maxRadius, nC = cC.lakeRadius - gC, zC = (0, IC.A)(wC.origin, CC, FC) - nC
              }
              const MC = Math.floor(pC + (vC - pC) * (1 - GC)),
                NC = MC - (Math.ceil(10 * kC) + 2);
              if (cC < zC) {
                return {
                  distFromWater: gC,
                  waterRadius: (yC + this.widthOffset) / 2,
                  waterHeight: MC,
                  waterbedHeight: NC,
                  isLake: !1,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              } {
                const zC = (0, IC.A)(wC.origin, CC, FC),
                  cC = wC.lakeInfo;
                return {
                  distFromWater: zC,
                  waterRadius: nC,
                  waterHeight: cC.lakeWaterHeight,
                  waterbedHeight: cC.lakeBedHeight,
                  isLake: !0,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              }
            }
            return Iz(this.needOutsideWaterBodyDist)
          }
          getWaterInfo(CC, FC, zC) {
            const IC = Math.floor(CC / this.gridSize),
              wC = Math.floor(FC / this.gridSize),
              cC = this.getCellInfo(IC, wC);
            if (cC.uphills || this.fillInUphillInfo(IC, wC, cC), cC.downhill || cC.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(cC), cC.lakeInfo.lakeCreationHasBeenAttempted = !0), zC && cC.downhill) {
              const CC = this.getWaterInfo(cC.downhill.origin[0], cC.downhill.origin[1], !1);
              cC.downhill.lakeInfo = CC.lakeInfo
            }
            return cC
          }
          getCellInfo(CC, FC) {
            if (CC === this.lastReadInfo.cellX && FC === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
            const zC = this.waterBodyInfos.get(CC, FC);
            if (!(0, kC.C)(zC)) return this.lastReadInfo.cellX = CC, this.lastReadInfo.cellZ = FC, this.lastReadInfo.info = zC, zC;
            const IC = this.getCellOrigin(CC, FC),
              wC = this.biomeSelector.generate(IC[0], IC[1]),
              cC = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(IC[0], IC[1], wC),
              gC = {
                origin: IC,
                originNoWaterHeight: cC,
                downhill: this.getDownhillFromCell(CC, FC, cC),
                uphills: null,
                incomingFlux: null,
                selfFlux: this.getRainfall(IC[0], IC[1]),
                lakeInfo: new oF
              };
            return this.lastReadInfo.cellX = CC, this.lastReadInfo.cellZ = FC, this.lastReadInfo.info = gC, this.waterBodyInfos.set(CC, FC, gC), gC
          }
          fillInUphillInfo(CC, FC, zC) {
            const IC = this.getUphillsFromCell(CC, FC);
            let wC = 0;
            for (const {
                incomingFlux: cC,
                selfFlux: gC
              }
              of IC) wC += cC + gC;
            zC.uphills = IC, zC.incomingFlux = wC
          }
          getUphillsFromCell(CC, FC) {
            const zC = [];
            for (let cC = -1; cC <= 1; cC++)
              for (let gC = -1; gC <= 1; gC++) {
                var IC, wC;
                const yC = CC + cC,
                  kC = FC + gC,
                  GC = Math.abs(cC) + Math.abs(gC);
                if (2 === GC || 0 === GC) continue;
                const vC = this.getCellInfo(yC, kC);
                (null === (IC = vC.downhill) || void 0 === IC ? void 0 : IC.cell[0]) === CC && (null === (wC = vC.downhill) || void 0 === wC ? void 0 : wC.cell[1]) === FC && (vC.uphills || this.fillInUphillInfo(yC, kC, vC), zC.push({
                  incomingFlux: vC.incomingFlux,
                  selfFlux: vC.selfFlux,
                  origin: vC.origin,
                  originNoWaterHeight: vC.originNoWaterHeight
                }))
              }
            return zC
          }
          getDownhillFromCell(CC, FC, zC) {
            const IC = {
              cell: [0, 0],
              origin: null,
              originNoWaterHeight: 0,
              lakeInfo: new oF
            };
            let wC = -1;
            for (let cC = -1; cC <= 1; cC++)
              for (let gC = -1; gC <= 1; gC++) {
                const yC = CC + cC,
                  kC = FC + gC,
                  GC = Math.abs(cC) + Math.abs(gC);
                if (2 === GC || 0 === GC) continue;
                const vC = this.getCellOrigin(yC, kC),
                  pC = this.biomeSelector.generate(vC[0], vC[1]),
                  nC = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(vC[0], vC[1], pC),
                  MC = zC - nC;
                MC > 0 && MC > wC && (wC = MC, IC.cell[0] = yC, IC.cell[1] = kC, IC.origin = vC, IC.originNoWaterHeight = nC)
              }
            return -1 !== wC ? IC : null
          }
          getCellOrigin(CC, FC) {
            const zC = CC * this.gridSize + this.gridSize / 2,
              IC = FC * this.gridSize + this.gridSize / 2,
              wC = new GC.g(`${CC}${FC}${this.seed}riverCell`);
            return [zC + Math.floor(wC.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), IC + Math.floor(wC.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
          }
          fillInLakeInfo(CC) {
            const FC = CC.lakeInfo,
              zC = CC.incomingFlux + CC.selfFlux;
            if (zC < this.lakeSettings.noLakeFluxCutoff) return;
            FC.hasLake = !0;
            const IC = zC / this.lakeSettings.maxRadiusAtFlux,
              wC = this.lakeSettings.minRadius + Math.ceil(IC * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
            FC.lakeRadius = wC, FC.lakeWaterHeight = Math.floor(CC.originNoWaterHeight - 7);
            const cC = 4 + .35 * wC;
            FC.lakeBedHeight = Math.floor(FC.lakeWaterHeight - cC)
          }
          getRainfall(CC, FC) {
            return 100
          }
        }

        function zz(CC) {
          let {
            distFromWater: FC,
            waterRadius: zC
          } = CC;
          return FC - zC
        }

        function Iz(CC) {
          return {
            distFromWater: 1e4,
            waterRadius: 0,
            waterHeight: 0,
            waterbedHeight: 0,
            isLake: !1,
            needOutsideWaterDist: CC
          }
        }
        const wz = [0, 90, 180, 270];

        function cz(CC) {
          var FC;
          return null === CC ? null : null !== (FC = (0, cF.e)(CC)) && void 0 !== FC ? FC : void 0
        }

        function gz(CC) {
          if (!TF(CC, GC.f, ["sample"])) return null;
          const FC = CC.distribution;
          if (!Array.isArray(FC) || 0 === FC.length) return null;
          const zC = [],
            IC = [];
          for (const wC of FC) {
            const CC = (0, cF.e)(wC.cumulativeProbability);
            if (null === CC) return null;
            zC.push(CC), IC.push(wC.value)
          }
          return {
            spec: {
              cumulative: zC
            },
            values: IC
          }
        }

        function yz(CC, FC) {
          if (!Array.isArray(CC)) return null;
          const zC = [];
          for (const IC of CC) {
            const CC = (0, cF.e)(IC.localX),
              wC = (0, cF.e)(IC.localY),
              cC = (0, cF.e)(IC.localZ),
              gC = gz(IC[FC]);
            if (null === CC || null === wC || null === cC || null === gC) return null;
            zC.push({
              local: [CC, wC, cC],
              Sk: gC.spec
            })
          }
          return zC
        }

        function kz(CC) {
          const FC = [(0, cF.e)(CC.dimensionX), (0, cF.e)(CC.dimensionY), (0, cF.e)(CC.dimensionZ)],
            zC = (0, cF.e)(CC.groundingRadius),
            IC = (0, cF.e)(CC.yOffset),
            wC = (0, cF.e)(CC.clearingRadiusSquared);
          if (FC.includes(null) || null === zC || null === IC || null === wC) return null;
          const cC = "centre" === CC.groundingPoints,
            gC = [];
          if (!cC) {
            if (!Array.isArray(CC.groundingPoints)) return null;
            for (const FC of CC.groundingPoints) {
              const CC = (0, cF.e)(FC.localX),
                zC = (0, cF.e)(FC.localZ);
              if (null === CC || null === zC) return null;
              gC.push([CC, zC])
            }
          }
          const yC = CC.undergroundYInterval;
          let kC = null;
          if (null !== yC) {
            if ("object" !== typeof yC || void 0 === yC) return null;
            const {
              Zw: CC,
              Ew: FC
            } = yC, zC = (0, cF.e)(CC), IC = (0, cF.e)(FC);
            if (null === zC || null === IC) return null;
            kC = [zC, IC]
          }
          const GC = yz(CC.chestLocations, "qualityDistribution"),
            vC = yz(CC.spawnerBlockLocations, "mobTypeDistribution");
          return null === GC || null === vC ? null : {
            dims: FC,
            centreGrounding: cC,
            groundingPoints: gC,
            groundingRadius: zC,
            underground: kC,
            yOffset: IC,
            transformations: Boolean(CC.transformationsEnabled),
            clearingRadiusSq: wC,
            chests: GC,
            spawners: vC
          }
        }

        function Gz(CC) {
          const FC = CC.variableDensitySettings;
          if (!TF(CC, wC.c, [...dF, "isPoint", "poissonCell", "backendPoints"]) || CC.useJitteredGrid || !CC.useIsPoint || null === FC || "string" !== typeof CC.seed) return null;
          const zC = (0, cF.e)(CC.gridSize),
            IC = (0, cF.e)(CC.minDist),
            cC = (0, cF.e)(CC.gridSize - (CC.customCellGap || CC.minDist)),
            gC = (0, cF.e)(FC.min),
            yC = (0, cF.e)(FC.max);
          return null === zC || null === IC || null === cC || null === gC || null === yC ? null : {
            cells: {
              seed: CC.seed,
              gridSize: zC,
              minDistance: IC,
              shapeSize: cC
            },
            min: gC,
            max: yC
          }
        }

        function vz(CC, FC) {
          if (null === CC) return null;
          if ("object" !== typeof CC || void 0 === CC) return;
          const {
            density: zC,
            distribution: IC
          } = CC, wC = (0, cF.e)(zC), cC = gz(IC);
          if (null === wC || null === cC) return;
          const gC = [];
          for (const yC of cC.values) {
            const CC = null === yC ? -1 : FC(yC);
            if (-2 === CC) return;
            gC.push(CC)
          }
          return {
            density: wC,
            Sk: cC.spec,
            prefabs: gC
          }
        }

        function pz(CC) {
          var FC, zC, IC;
          const {
            biomeSelector: wC,
            treeGenerator: gC,
            prefabGenerator: yC
          } = CC, GC = yC, vC = gC;
          if (32 !== CC.yn || 32 !== GC.yn || !TF(CC, gw, ["getDistToLakeEdge"]) || !TF(CC.waterBodyGenerator, Fz, ["getDistToScatteredLakeEdge"]) || !TF(yC, rz, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getCaveGroundingInfoFromGroundingPoints", "prefabAtPoint"]) || !TF(wC, gF.b, ["getBiome", "regionMayHaveVeryHighSurfacePrefabs", "getBiomeForBiomePoint", "getBiomeOffsets", "getBiomeFromId"]) || "string" !== typeof GC.seed) return null;
          const pC = GC.seed,
            MC = (0, cF.e)(GC.prefabRadius),
            NC = gz(Wz),
            iC = gz(Vz);
          if (null === MC || null === NC || null === iC || !NC.values.every((CC => wz.includes(CC))) || !iC.values.every((CC => "boolean" === typeof CC))) return null;
          const tC = [],
            JC = GC.prefabCentrePointGeneratorPerDensityPerType;
          for (const cC in JC) {
            const CC = JC[cC];
            for (const FC in CC) {
              const zC = CC[FC];
              if (null === zC) continue;
              const IC = mF(zC);
              if (null === IC) return null;
              tC.push({
                prefabType: Number(cC),
                density: Number(FC),
                points: IC
              })
            }
          }
          const fC = [],
            UC = [],
            SC = CC => {
              let FC = fC.indexOf(CC);
              if (-1 === FC) {
                const zC = "object" === typeof CC && null !== CC ? kz(CC) : null;
                if (null === zC) return -2;
                FC = fC.length, fC.push(CC), UC.push(zC)
              }
              return FC
            };
          let PC = !0;
          const WC = TF(gC, nI, ["getTreesForChunk", "getRandTreeInfo"]) && vC.seed === pC ? Gz(vC.treePointGen) : null,
            VC = (0, cF.e)(vC.maxTreeRadius);
          null !== WC && null !== VC || (PC = !1);
          const aC = null !== (FC = null === WC || void 0 === WC ? void 0 : WC.max) && void 0 !== FC ? FC : 0,
            HC = nz(vC);
          null === HC && (PC = !1);
          const RC = [];
          for (const {
              biome: kC
            }
            of wC.ow) {
            const FC = (0, ZF.g)(kC);
            if (kC.getRandomPrefab !== YF.h.prototype.getRandomPrefab || kC.hasPrefabs !== YF.h.prototype.hasPrefabs || !FC && kC.allowsPrefab !== YF.h.prototype.allowsPrefab) return null;
            let zC = null;
            if (kC.canPlaceSurfacePrefab !== YF.h.prototype.canPlaceSurfacePrefab) {
              const FC = kC;
              if (zC = (0, cF.e)(FC.maxPrefabDistFromLakeEdge), !(kC instanceof YF.G) || kC.canPlaceSurfacePrefab !== YF.G.prototype.canPlaceSurfacePrefab || FC.worldGenerator !== CC || null === zC) return null
            }
            const IC = kC.prefabDataPerType,
              wC = vz(IC[cC.k.SURFACE], SC),
              gC = vz(IC[cC.k.UNDERGROUND], SC),
              yC = cz(kC.maxSurfacePrefabRelief);
            if (void 0 === wC || void 0 === gC || void 0 === yC) return null;
            const GC = cz(kC.treeMinDist),
              vC = [];
            let pC = 0;
            if (void 0 !== GC && kC.getTotalTreeChance === YF.h.prototype.getTotalTreeChance && Array.isArray(kC.treeChances)) {
              const CC = (0, cF.e)(kC.getTotalTreeChance());
              pC = null !== CC && void 0 !== CC ? CC : 0;
              for (const FC of kC.treeChances) {
                const CC = (0, cF.e)(FC.treeType),
                  zC = (0, cF.e)(FC.chance);
                if (null === CC || null === zC || null !== HC && void 0 === HC[CC]) {
                  PC = !1;
                  break
                }
                vC.push([CC, zC])
              }
              null === GC || null !== CC && Number.isFinite(CC) && CC > 0 || (PC = !1)
            } else PC = !1;
            RC.push({
              tables: [wC, gC],
              lakeEdgeMax: zC,
              maxRelief: yC,
              clearsSinkholes: FC,
              treeMinDist: null !== GC && void 0 !== GC ? GC : null,
              densityDist: (null !== GC && void 0 !== GC ? GC : 0) || aC,
              treeChances: vC,
              totalTreeChance: pC
            })
          }
          const OC = {
              seed: pC,
              prefabRadius: MC,
              wZ: tC,
              rotation: NC.spec,
              mirror: iC.spec,
              rotationValues: NC.values,
              mirrorValues: iC.values,
              prefabs: UC,
              ow: RC,
              treePoints: null !== (zC = null === WC || void 0 === WC ? void 0 : WC.cells) && void 0 !== zC ? zC : {
                seed: pC,
                gridSize: 128,
                minDistance: 6,
                shapeSize: 126
              },
              treeMin: null !== (IC = null === WC || void 0 === WC ? void 0 : WC.min) && void 0 !== IC ? IC : 0,
              treeMax: aC,
              maxTreeRadius: null !== VC && void 0 !== VC ? VC : 0,
              treeInfos: Mz(HC),
              fallenLogType: kC.q.FallenLog
            },
            bC = {
              prefabs: fC,
              rotationValues: NC.values,
              mirrorValues: iC.values
            };
          return !RC.some((CC => {
            let {
              treeMinDist: FC
            } = CC;
            return null !== FC
          })) || null === WC || WC.max > WC.min || (PC = !1), {
            spec: OC,
            live: bC,
            stages: nC.O | (PC ? nC.P : 0)
          }
        }

        function nz(CC) {
          const FC = (0, cF.e)(CC.minTreeHeight),
            zC = (0, cF.e)(CC.maxTreeHeight);
          if (null === FC || null === zC || "object" !== typeof CC.treeInfos || null === CC.treeInfos) return null;
          const IC = {};
          for (const wC of Object.keys(CC.treeInfos)) {
            const cC = CC.treeInfos[wC],
              gC = Number(wC);
            if (void 0 === cC || !Number.isInteger(gC) || gC < 0 || gC > 255) return null;
            const yC = void 0 === cC.minHeight || null === cC.minHeight ? FC : (0, cF.e)(cC.minHeight),
              kC = void 0 === cC.maxHeight || null === cC.maxHeight ? zC : (0, cF.e)(cC.maxHeight),
              GC = (0, cF.e)(cC.vineProbability);
            if (null === yC || null === kC || null === GC) return null;
            IC[gC] = {
              minHeight: yC,
              maxHeight: kC,
              vineProbability: GC
            }
          }
          return IC
        }

        function Mz(CC) {
          const FC = [];
          if (null === CC) return FC;
          const zC = Math.max(-1, ...Object.keys(CC).map(Number));
          for (let wC = 0; wC <= zC; wC++) {
            var IC;
            FC.push(null !== (IC = CC[wC]) && void 0 !== IC ? IC : {
              minHeight: 0,
              maxHeight: 0,
              vineProbability: 0
            })
          }
          return FC
        }

        function Nz(CC) {
          return JSON.stringify(CC).slice(1, -1)
        }

        function iz(CC) {
          return /^(0|[1-9][0-9]*)$/.test(CC) && Number(CC) < 2 ** 32 - 1
        }

        function tz(CC) {
          if (!TF(CC, GC.i, ["sample"])) return null;
          const FC = CC.uniformRealDistribution;
          if (!TF(FC, GC.k, ["sample"])) return null;
          const {
            multiplier: zC,
            offset: IC
          } = FC, wC = (0, cF.e)(zC), cC = (0, cF.e)(IC);
          return null !== wC && null !== cC && Number.isFinite(wC) && Number.isFinite(cC) ? {
            multiplier: wC,
            offset: cC
          } : null
        }

        function Jz(CC, FC) {
          if ("object" !== typeof CC || null === CC) return null;
          const {
            name: zC,
            amountDistribution: IC,
            attributesDistribution: wC
          } = CC;
          if ("string" !== typeof zC) return null;
          const cC = null === IC ? null : tz(IC);
          if (null !== IC && null === cC) return null;
          let gC = null;
          if (null !== wC) {
            if (!TF(wC, bz, ["sample"])) return null;
            const CC = wC.mobType;
            if ("string" !== typeof CC) return null;
            gC = Nz(CC)
          }
          const yC = FC.getPossibleEnchantmentsForItem(zC);
          return Array.isArray(yC) && new Set(yC).size === yC.length && yC.every((CC => "string" === typeof CC && !iz(CC))) ? {
            name: Nz(zC),
            amount: cC,
            mob: gC,
            perks: yC.map(Nz)
          } : null
        }

        function fz(CC, FC) {
          if (!TF(CC, xz, ["sample", "getEnchantmentAttributesForItem"])) return null;
          const {
            itemCategoryDistributions: zC,
            shouldEnchantDistribution: IC,
            enchantmentTier: wC
          } = CC;
          if (!Array.isArray(zC) || !TF(IC, GC.b, ["sample"]) || "string" !== typeof wC) return null;
          const cC = (0, cF.e)(IC.probability),
            gC = Object.hasOwn(QC, wC) ? (0, cF.e)(QC[wC]) : null;
          if (null === cC || null === gC) return null;
          const yC = [];
          for (const kC of zC) {
            const CC = tz(kC.numItemsDistribution),
              zC = gz(kC.itemDistribution);
            if (null === CC || null === zC) return null;
            const IC = [];
            for (const wC of zC.values) {
              const CC = Jz(wC, FC);
              if (null === CC) return null;
              IC.push(CC)
            }
            yC.push({
              numItems: CC,
              Sk: zC.spec,
              items: IC
            })
          }
          return {
            categories: yC,
            enchantProbability: cC,
            tier: Nz(wC),
            enchantments: gC
          }
        }

        function Uz() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zF;
          const FC = [],
            zC = Uint8Array.from({
              length: 34
            }, ((CC, FC) => 7 * FC + 3)),
            IC = CC(IF, 21, (CC => (FC.push(CC), zC.slice(0, CC))))();
          let wC = "";
          for (let cC = 33; cC >= 13; cC--) wC += IF[63 & zC[cC]];
          return 1 === FC.length && 34 === FC[0] && IC === wC
        }

        function Sz() {
          const CC = Rz();
          if (void 0 === CC || !TF(CC, ZC, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== DC || !Uz()) return null;
          const FC = [];
          for (const IC of [kC.g.COMMON, kC.g.UNCOMMON, kC.g.RARE, kC.g.EPIC, kC.g.LEGENDARY]) {
            if (IC !== FC.length) return null;
            const zC = fz(jz[IC], CC);
            if (null === zC) return null;
            FC.push(zC)
          }
          const zC = gz(Oz);
          return null !== zC && zC.values.every((CC => "string" === typeof CC)) ? {
            slots: kC.j,
            qualities: FC,
            adjectives: zC.spec,
            adjectiveNames: zC.values.map(Nz),
            alphabet: IF
          } : null
        }

        function Pz(CC) {
          const FC = Sz();
          return null === FC ? null : {
            seed: CC,
            ...FC
          }
        }
        const Wz = new GC.f([{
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
          Vz = new GC.f([{
            value: !1,
            weight: 1
          }, {
            value: !0,
            weight: 1
          }]);
        let az, Hz = function(CC) {
          return CC[CC.GUARANTEED_AIR = -1] = "GUARANTEED_AIR", CC
        }({});

        function Rz() {
          return az
        }
        const Oz = new GC.f(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Otherworldly", "Runic", "Fabled", "Primordial", "Cosmic", "Enkindled"].map((CC => ({
          value: CC,
          weight: 1
        }))));
        class bz {
          constructor(CC) {
            this.mobType = CC
          }
          sample(CC) {
            const FC = `${Oz.sample(CC)} ${this.mobType}`;
            return {
              customDisplayName: FC,
              customAttributes: {
                mobSettings: {
                  name: FC
                }
              }
            }
          }
        }
        class xz {
          constructor(CC) {
            this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
            const FC = [];
            for (const IC of CC.itemCategories) {
              const CC = new GC.i(IC.minItems, IC.maxItems + 1),
                wC = [];
              for (const FC of IC.items) {
                var zC;
                const CC = FC.amount ? new GC.i(FC.amount.min, FC.amount.max + 1) : null,
                  IC = null !== (zC = FC.itemAttributesDistribution) && void 0 !== zC ? zC : null;
                wC.push({
                  weight: FC.frequency,
                  value: {
                    name: FC.name,
                    amountDistribution: CC,
                    attributesDistribution: IC
                  }
                })
              }
              const cC = new GC.f(wC);
              FC.push({
                numItemsDistribution: CC,
                itemDistribution: cC
              })
            }
            this.itemCategoryDistributions = FC, this.shouldEnchantDistribution = new GC.b(CC.enchantmentProbability), this.enchantmentTier = CC.enchantmentTier
          }
          sample(CC, FC) {
            const zC = Array(kC.j).fill(null);
            let IC = 0;
            for (const kC of this.itemCategoryDistributions) {
              const GC = kC.numItemsDistribution.sample(CC);
              for (let nC = 0; nC < GC; nC++, IC++) {
                var wC, cC, gC, yC, vC, pC;
                const GC = kC.itemDistribution.sample(CC),
                  nC = GC.name,
                  MC = null !== (wC = null === (cC = GC.amountDistribution) || void 0 === cC ? void 0 : cC.sample(CC)) && void 0 !== wC ? wC : null,
                  NC = null !== (gC = null === (yC = GC.attributesDistribution) || void 0 === yC ? void 0 : yC.sample(CC)) && void 0 !== gC ? gC : {},
                  iC = null !== (vC = this.getEnchantmentAttributesForItem(CC, FC, nC)) && void 0 !== vC ? vC : {};
                zC[IC] = {
                  name: nC,
                  amount: MC,
                  attributes: {
                    ...NC,
                    customAttributes: {
                      ...null !== (pC = NC.customAttributes) && void 0 !== pC ? pC : {},
                      ...iC
                    }
                  }
                }
              }
            }
            return (0, GC.n)(zC, CC), zC
          }
          getEnchantmentAttributesForItem(CC, FC, zC) {
            if (!this.shouldEnchantDistribution.sample(CC)) return null;
            const IC = az.getPossibleEnchantmentsForItem(zC);
            return 0 === IC.length ? null : az.chooseRandomEnchantmentAttributes(CC, this.enchantmentTier, IC, FC())
          }
        }

        function Zz(CC, FC) {
          let zC = 0;
          for (const cC of CC) zC += cC.frequency;
          const IC = FC / zC,
            wC = [];
          for (const cC of CC) wC.push({
            ...cC,
            frequency: cC.frequency * IC
          });
          return wC
        }
        var Ez = function(CC) {
          return CC.WOOD = "Wood", CC.STONE = "Stone", CC.IRON = "Iron", CC.GOLD = "Gold", CC.DIAMOND = "Diamond", CC
        }(Ez || {});
        const Qz = {
            name: "Coal",
            frequency: 1,
            amount: {
              min: 5,
              max: 15
            }
          },
          Dz = {
            name: "Iron Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          uz = {
            name: "Gold Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          qz = {
            name: "Diamond",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          },
          dz = {
            name: "Spirit Saddle",
            frequency: .5,
            amount: null
          };

        function hz(CC) {
          return Zz([{
            name: "Aura XP Potion",
            frequency: 4,
            amount: null
          }, {
            name: "Aura XP Potion II",
            frequency: 1,
            amount: null
          }], CC)
        }

        function Tz(CC) {
          return Zz([...Zz([{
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
          }], 4), ...Zz([{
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
          }], 2), ...Zz([{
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
          }], 1), ...Zz([{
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
          }], 2)], CC)
        }

        function Bz(CC) {
          const FC = {
              min: 2,
              max: 4
            },
            zC = [{
              name: "Carrot",
              frequency: 1,
              amount: FC
            }, {
              name: "Raw Potato",
              frequency: 1,
              amount: FC
            }, {
              name: "Beetroot",
              frequency: 1,
              amount: FC
            }];
          return Zz([...Zz([{
            name: "Apple",
            frequency: 1,
            amount: FC
          }, {
            name: "Bowl of Rice",
            frequency: 1,
            amount: null
          }, {
            name: "Bread",
            frequency: 1,
            amount: FC
          }, {
            name: "Cherry",
            frequency: 1,
            amount: FC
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
            amount: FC
          }, {
            name: "Plum",
            frequency: 1,
            amount: FC
          }, {
            name: "Pumpkin Pie",
            frequency: 1,
            amount: FC
          }], 2), ...Zz(zC, 1)], CC)
        }

        function Xz(CC) {
          return Zz([{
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
          }], CC)
        }

        function mz(CC) {
          const FC = [
              ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Red Concrete", "Black Concrete"],
              ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
              ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned Cyan Glass", "Patterned Light Blue Glass", "Patterned Blue Glass", "Patterned Purple Glass", "Patterned Magenta Glass", "Patterned Pink Glass"],
              ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Clay", "Green Baked Clay", "Red Baked Clay", "Black Baked Clay"],
              ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "Black Ceramic"],
              ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone", "Engraved Red Sandstone", "Marked Red Sandstone", "Red Sandstone Bricks", "Engraved Diorite", "Diorite Bricks", "Engraved Andesite", "Andesite Bricks", "Engraved Granite", "Granite Bricks", "Ice Bricks", "Dark Red Stone", "Dark Red Brick"],
              ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
            ],
            zC = [];
          for (const cC of FC) {
            const CC = [];
            for (const FC of cC) CC.push({
              name: FC,
              frequency: 1,
              amount: {
                min: 10,
                max: 25
              }
            });
            zC.push(...Zz(CC, 1))
          }
          const IC = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
            wC = [];
          for (const cC of IC) wC.push({
            name: cC,
            frequency: 1,
            amount: {
              min: 1,
              max: 1
            }
          });
          return [...Zz(zC, .999 * CC), ...Zz(wC, .001 * CC)]
        }

        function Lz(CC, FC) {
          return Zz([{
            name: `${CC} Pickaxe`,
            frequency: 1,
            amount: null
          }, {
            name: `${CC} Axe`,
            frequency: .9,
            amount: null
          }, {
            name: `${CC} Spade`,
            frequency: .7,
            amount: null
          }, {
            name: `${CC} Hoe`,
            frequency: .2,
            amount: null
          }], FC)
        }

        function lz(CC, FC) {
          if (FC < 0 || FC > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${FC}`);
          const zC = [{
              name: "Arrow",
              frequency: 1 - FC,
              amount: {
                min: 15,
                max: 25
              }
            }],
            IC = ["Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Instant Damage"],
            wC = [];
          for (const cC of IC) wC.push({
            name: cC,
            frequency: 1,
            amount: {
              min: 10,
              max: 15
            }
          });
          return zC.push(...Zz(wC, FC)), Zz(zC, CC)
        }

        function ez(CC, FC) {
          return Zz([{
            name: `${CC} Sword`,
            frequency: .75,
            amount: null
          }, {
            name: `${CC} Bow`,
            frequency: .6,
            amount: null
          }, {
            name: `${CC} Crossbow`,
            frequency: .15,
            amount: null
          }, ...lz(1, {
            [Ez.WOOD]: .05,
            [Ez.STONE]: .1,
            [Ez.IRON]: .3,
            [Ez.GOLD]: .5,
            [Ez.DIAMOND]: .7
          } [CC])], FC)
        }

        function sz(CC, FC) {
          if (CC === Ez.STONE) throw new Error(`${CC} armour is not supported`);
          const zC = [{
              name: `${CC} Helmet`,
              frequency: 1,
              amount: null
            }, {
              name: `${CC} Chestplate`,
              frequency: 1,
              amount: null
            }, {
              name: `${CC} Gauntlets`,
              frequency: 1,
              amount: null
            }, {
              name: `${CC} Leggings`,
              frequency: 1,
              amount: null
            }, {
              name: `${CC} Boots`,
              frequency: 1,
              amount: null
            }],
            IC = [...ez(CC, 1), ...Zz(zC, 1.5)];
          return Zz(IC, FC)
        }
        const jz = {
          [kC.g.COMMON]: new xz({
            enchantmentTier: "Tier 1",
            enchantmentProbability: 1,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: hz(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Tz(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Bz(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: Xz(1)
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...Lz(Ez.WOOD, 1), ...Lz(Ez.STONE, 1), ...sz(Ez.WOOD, 1), ...ez(Ez.STONE, 1)]
            }, {
              minItems: 1,
              maxItems: 2,
              items: [Qz]
            }]
          }),
          [kC.g.UNCOMMON]: new xz({
            enchantmentTier: "Tier 2",
            enchantmentProbability: .9,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: hz(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Tz(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Bz(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...Xz(2), ...mz(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...Lz(Ez.STONE, 1), ...Lz(Ez.IRON, 1), ...ez(Ez.STONE, 1), ...sz(Ez.IRON, 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [Qz, Dz]
            }]
          }),
          [kC.g.RARE]: new xz({
            enchantmentTier: "Tier 3",
            enchantmentProbability: .75,
            itemCategories: [{
              minItems: 2,
              maxItems: 3,
              items: hz(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Tz(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Bz(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...mz(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...Lz(Ez.IRON, 1), ...Lz(Ez.GOLD, 1), ...sz(Ez.IRON, 1), ...sz(Ez.GOLD, 1)]
            }, {
              minItems: 2,
              maxItems: 4,
              items: [Qz, Dz, uz, dz]
            }]
          }),
          [kC.g.EPIC]: new xz({
            enchantmentTier: "Tier 4",
            enchantmentProbability: .6,
            itemCategories: [{
              minItems: 3,
              maxItems: 4,
              items: hz(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: Tz(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Bz(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...mz(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...Lz(Ez.GOLD, 1), ...Lz(Ez.DIAMOND, 1), ...sz(Ez.GOLD, 1), ...sz(Ez.DIAMOND, 1), ...Zz([{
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
              items: [uz, qz, dz]
            }]
          }),
          [kC.g.LEGENDARY]: new xz({
            enchantmentTier: "Tier 5",
            enchantmentProbability: .5,
            itemCategories: [{
              minItems: 4,
              maxItems: 5,
              items: hz(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...mz(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...Lz(Ez.DIAMOND, 1), ...sz(Ez.DIAMOND, 2), ...Zz([{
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
              items: [uz, qz, {
                name: "Moonstone",
                frequency: 1,
                amount: {
                  min: 2,
                  max: 4
                }
              }, dz]
            }, {
              minItems: 1,
              maxItems: 1,
              items: (Kz = 1, Zz([{
                name: "Caught Mob Spirit_Golem Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new bz("Spirit Golem")
              }, {
                name: "Caught Mob Spirit_Wolf Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new bz("Spirit Wolf")
              }, {
                name: "Caught Mob Spirit_Bear Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new bz("Spirit Bear")
              }, {
                name: "Caught Mob Spirit_Stag Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new bz("Spirit Stag")
              }, {
                name: "Caught Mob Spirit_Gorilla Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new bz("Spirit Gorilla")
              }], Kz))
            }, {
              minItems: 2,
              maxItems: 3,
              items: function(CC) {
                return Zz([{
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
                }], CC)
              }(1)
            }]
          })
        };
        var Kz;
        class Yz {
          constructor(CC, FC, zC, IC, wC, cC, gC) {
            this.lootChestBlockId = CC, this.seed = FC, this.x = zC, this.y = IC, this.z = wC, this.chestQuality = cC, this.nativeLoot = gC, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = jz[cC]
          }
          getBlockId() {
            return this.lootChestBlockId
          }
          generate() {
            var CC, FC;
            return {
              data: {
                persisted: {
                  chestStr: null !== (CC = null === (FC = this.nativeLoot) || void 0 === FC ? void 0 : FC.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== CC ? CC : this.jsChestStr(),
                  lootQuality: this.chestQuality
                }
              },
              persisted: !0
            }
          }
          jsChestStr() {
            const CC = `${this.seed}|${this.x}|${this.y}|${this.z}`,
              FC = new GC.g(`${CC}|lootChestIds`),
              zC = zF(IF, 21, (CC => Uint8Array.from({
                length: CC
              }, (() => Math.floor(256 * FC.next()))))),
              IC = this.lootChestInventoryDistribution.sample(new GC.g(`${CC}|lootChest`), zC);
            return (0, kC.x)(IC)
          }
        }
        class rz {
          constructor(CC) {
            this.seed = void 0, this.yn = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot = void 0, this.prefabCentrePointGeneratorPerDensityPerType = void 0;
            const {
              seed: FC,
              yn: zC,
              blockMetadata: IC,
              itemMetadata: gC,
              prefabSize: yC,
              typeSettings: kC
            } = CC;
            rz.BLOCK_ID_MAPPINGS || (rz.BLOCK_ID_MAPPINGS = new oC(IC)), az || (az = new ZC(gC)), this.seed = FC, this.yn = zC, this.nativeLoot = nC.E ? (0, nC.ab)((() => Pz(FC))) : null, this.invisibleSolidBlockId = IC["Invisible Solid"].id, this.emptySpawnerBlockId = IC["Empty Spawner Block"].id, this.chestToLootChestBlockId = new bC.d({
              [IC.Chest.id]: IC["Loot Chest"].id,
              [IC["Chest|meta|rot2"].id]: IC["Loot Chest|meta|rot2"].id,
              [IC["Chest|meta|rot3"].id]: IC["Loot Chest|meta|rot3"].id,
              [IC["Chest|meta|rot4"].id]: IC["Loot Chest|meta|rot4"].id
            }, "number");
            const GC = {};
            for (const wC of cC.o) GC[wC] = IC[`${wC} Spawner Block`].id;
            this.mobTypeToSpawnerBlockId = GC, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[rz.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(yC / 2);
            const vC = {};
            for (const cC in kC) {
              const CC = Number(cC);
              vC[CC] = {};
              const {
                densitySettings: IC
              } = kC[CC];
              for (const cC in IC) {
                const gC = Number(cC),
                  yC = IC[gC];
                let kC = null;
                if (null !== yC) {
                  const IC = Math.ceil(400 / yC.minDistanceBetweenPrefabs);
                  kC = new wC.c(`prefab|${CC}|${gC}`, yC.minDistanceBetweenPrefabs, !1, !0, FC, IC, zC, null, !0)
                }
                vC[CC][gC] = kC
              }
            }
            this.prefabCentrePointGeneratorPerDensityPerType = vC
          }
          static isWithinPrefabClearing(CC, FC, zC) {
            for (const IC of zC) {
              if ((CC - IC.centreX) ** 2 + (FC - IC.centreZ) ** 2 < IC.prefab.clearingRadiusSquared) return !0
            }
            return !1
          }
          prefabRandomAt(CC, FC) {
            return new GC.g(`${CC}|${FC}|${this.seed}|prefabGenerator`)
          }
          getLootPrefabCentres(CC, FC, zC, IC, wC) {
            const cC = [];
            for (const gC in this.prefabCentrePointGeneratorPerDensityPerType) {
              const yC = Number(gC),
                kC = this.prefabCentrePointGeneratorPerDensityPerType[yC];
              for (const gC in kC) {
                const GC = Number(gC),
                  vC = kC[GC];
                if (null === vC) continue;
                const pC = vC.gridSize;
                for (let gC = Math.floor(CC / pC); gC <= Math.floor((zC - 1) / pC); gC++)
                  for (let kC = Math.floor(FC / pC); kC <= Math.floor((IC - 1) / pC); kC++)
                    for (const [pC, nC] of vC.getCell(gC, kC).points) {
                      if (pC < CC || pC >= zC || nC < FC || nC >= IC) continue;
                      const gC = wC.generate(pC, nC)[0].biome.getRandomPrefab(this.prefabRandomAt(pC, nC), yC, GC);
                      null !== gC && gC.chestLocations.length > 0 && cC.push({
                        x: pC,
                        z: nC,
                        prefab: gC
                      })
                    }
              }
            }
            return cC
          }
          getPrefabsForChunk(CC, FC, zC, IC, wC, gC, yC) {
            const kC = [],
              GC = this.yn >> 1,
              vC = CC - this.prefabRadius,
              pC = CC + this.yn + this.prefabRadius,
              nC = FC - this.prefabRadius,
              MC = FC + this.yn + this.prefabRadius;
            for (const NC in this.prefabCentrePointGeneratorPerDensityPerType) {
              const iC = Number(NC),
                tC = this.prefabCentrePointGeneratorPerDensityPerType[iC];
              for (const NC in tC) {
                const JC = Number(NC),
                  fC = tC[JC];
                if (null === fC) continue;
                if (iC === cC.k.SURFACE && JC === cC.i.VERY_HIGH && !yC.regionMayHaveVeryHighSurfacePrefabs(vC, nC, pC, MC)) continue;
                const UC = fC.getPointsAroundPoint(CC + GC, FC + GC);
                for (const CC of UC) {
                  const FC = CC[0],
                    yC = CC[1];
                  if (FC < vC || FC >= pC || yC < nC || yC >= MC) continue;
                  const GC = IC.biome(FC, yC),
                    NC = this.prefabRandomAt(FC, yC),
                    tC = GC.getRandomPrefab(NC, iC, JC);
                  if (null === tC) continue;
                  if (iC === cC.k.SURFACE && !GC.canPlaceSurfacePrefab(FC, yC)) continue;
                  const fC = tC.transformationsEnabled ? Wz.sample(NC) : 0,
                    UC = !!tC.transformationsEnabled && Vz.sample(NC),
                    SC = zI(tC, FC, yC, fC, UC),
                    {
                      anchorY: PC,
                      isOnSolidGround: WC
                    } = this.getPrefabGroundingInfo(SC, NC, zC, wC, gC);
                  if (!WC) continue;
                  if (iC === cC.k.SURFACE && null !== GC.maxSurfacePrefabRelief) {
                    const CC = SC.shouldSwapXZ ? tC.dimensionZ : tC.dimensionX,
                      IC = SC.shouldSwapXZ ? tC.dimensionX : tC.dimensionZ;
                    if (rz.footprintRelief(FC, yC, CC, IC, zC) > GC.maxSurfacePrefabRelief) continue
                  }
                  const VC = Math.ceil(Math.sqrt(tC.dimensionX * tC.dimensionX + tC.dimensionZ * tC.dimensionZ) / 2);
                  if (!GC.allowsPrefab(FC, yC, VC, PC, PC + tC.dimensionY - 1)) continue;
                  const aC = [];
                  for (const CC of tC.chestLocations) aC.push(CC.qualityDistribution.sample(NC));
                  const HC = [];
                  for (const CC of tC.spawnerBlockLocations) HC.push(CC.mobTypeDistribution.sample(NC));
                  kC.push(this.prefabAtPoint(SC, fC, UC, PC, aC, HC))
                }
              }
            }
            return kC
          }
          prefabAtPoint(CC, FC, zC, IC, wC, cC) {
            const gC = CC.prefab,
              yC = new xC.e;
            for (let vC = 0; vC < gC.chestLocations.length; vC++) {
              const FC = gC.chestLocations[vC],
                zC = wI(CC, FC.localX, FC.localZ),
                cC = cI(CC, FC.localX, FC.localZ),
                kC = IC + FC.localY;
              yC.set(zC, kC, cC, wC[vC])
            }
            const kC = new xC.e;
            for (let vC = 0; vC < gC.spawnerBlockLocations.length; vC++) {
              const FC = gC.spawnerBlockLocations[vC],
                zC = wI(CC, FC.localX, FC.localZ),
                wC = cI(CC, FC.localX, FC.localZ),
                yC = IC + FC.localY,
                GC = this.mobTypeToSpawnerBlockId[cC[vC]];
              kC.set(zC, yC, wC, GC)
            }
            let GC = null;
            return (0 !== FC || zC) && (GC = rz.BLOCK_ID_MAPPINGS.getBlockIdMapping(FC, zC)), {
              ...CC,
              anchorY: IC,
              chestLocationToQuality: yC,
              spawnerBlockLocationToBlockId: kC,
              blockIdMapping: GC,
              worldBox: II(CC, IC)
            }
          }
          static footprintRelief(CC, FC, zC, IC, wC) {
            let gC = 1 / 0,
              yC = -1 / 0;
            const kC = zC >> 1,
              GC = IC >> 1;
            for (let vC = -kC; vC <= kC; vC += Math.max(1, kC))
              for (let zC = -GC; zC <= GC; zC += Math.max(1, GC)) {
                const IC = wC.getOrGenerate(CC + vC, FC + zC, cC.d.GroundHeight);
                gC = Math.min(gC, IC), yC = Math.max(yC, IC)
              }
            return yC - gC
          }
          getPrefabGroundingInfo(CC, FC, zC, IC, wC) {
            const cC = CC.prefab,
              gC = CC.centreX,
              yC = CC.centreZ,
              kC = [];
            if ("centre" === cC.groundingPoints) kC.push([gC, yC]);
            else
              for (const pC of cC.groundingPoints) {
                const FC = wI(CC, pC.localX, pC.localZ),
                  zC = cI(CC, pC.localX, pC.localZ);
                kC.push([FC, zC])
              }
            let GC;
            const vC = cC.undergroundYInterval;
            if (null !== vC) {
              const {
                Zw: CC,
                Ew: zC
              } = vC;
              GC = this.getCaveGroundingInfoFromGroundingPoints(kC, cC.groundingRadius, FC, CC, zC, IC)
            } else GC = this.getSurfaceGroundingInfoFromGroundingPoints(kC, cC.groundingRadius, zC, IC, wC);
            return GC.anchorY += cC.yOffset, GC
          }
          getSurfaceGroundingInfoFromGroundingPoints(CC, FC, zC, IC, wC) {
            let yC = 1e4;
            for (const kC of CC) {
              const CC = kC[0],
                GC = kC[1];
              for (let kC = CC - FC; kC < CC + FC; kC++)
                for (let CC = GC - FC; CC < GC + FC; CC++) {
                  if (zC.getOrGenerate(kC, CC, cC.d.WaterHeight) !== gC.j) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  const FC = zC.getOrGenerate(kC, CC, cC.d.GroundHeight);
                  if (WC.isInCave(kC, FC, CC, IC)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  if (wF.c.isNearFixedPointPrefab(kC, CC, wC)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  yC = Math.min(yC, FC)
                }
            }
            return {
              anchorY: yC,
              isOnSolidGround: !0
            }
          }
          getCaveGroundingInfoFromGroundingPoints(CC, FC, zC, IC, wC, cC) {
            const gC = [];
            for (const kC of CC) {
              const CC = kC[0],
                zC = kC[1];
              for (let IC = CC - FC; IC < CC + FC; IC++)
                for (let CC = zC - FC; CC < zC + FC; CC++) fF(IC, CC, cC, !1, gC)
            }

            function yC(CC, FC) {
              return Math.floor(zC.next() * (FC - CC + 1)) + CC
            }
            if (0 === gC.length) return {
              anchorY: yC(IC, wC),
              isOnSolidGround: !0
            };
            if (PF(gC, IC, wC), 0 === gC.length) return {
              anchorY: -1e4,
              isOnSolidGround: !1
            };
            return {
              anchorY: gC[yC(0, gC.length - 1)].floorY,
              isOnSolidGround: !0
            }
          }
          specialBlockIds() {
            return [this.invisibleSolidBlockId, this.emptySpawnerBlockId, this.defaultSpawnerBlockId, ...this.chestToLootChestBlockId.entries().flat()]
          }
          isLootChest(CC) {
            return void 0 !== this.chestToLootChestBlockId.reverseGet(CC)
          }
          lootChestData(CC, FC, zC, IC) {
            return new Yz(0, this.seed, CC, FC, zC, IC, this.nativeLoot).generate()
          }
          getBlockFromPrefabAtPoint(CC, FC, zC, IC, wC, cC) {
            var gC, yC;
            let kC = this.getPrefabBlock(CC, FC, zC, IC, wC);
            if (0 === kC) return kC;
            var GC;
            if (kC === this.emptySpawnerBlockId && (kC = null !== (GC = IC.spawnerBlockLocationToBlockId.get(CC, FC, zC)) && void 0 !== GC ? GC : this.defaultSpawnerBlockId), kC < 0) return kC;
            if (kC = null !== (gC = null === (yC = IC.blockIdMapping) || void 0 === yC ? void 0 : yC[kC]) && void 0 !== gC ? gC : kC, this.isLootChest(kC)) {
              var vC;
              const wC = null !== (vC = IC.chestLocationToQuality.get(CC, FC, zC)) && void 0 !== vC ? vC : rz.DEFAULT_CHEST_QUALITY,
                gC = new Yz(kC, this.seed, CC, FC, zC, wC, this.nativeLoot);
              cC.set(CC, FC, zC, gC)
            }
            return kC
          }
          getPrefabBlock(CC, FC, zC, IC, wC) {
            const cC = IC.prefab,
              gC = FC - IC.anchorY;
            if (gC < 0 || gC >= cC.dimensionY) return 0;
            const yC = Az(IC, CC, zC),
              kC = oz(IC, CC, zC);
            return yC < 0 || yC >= cC.dimensionX || kC < 0 || kC >= cC.dimensionZ ? 0 : wC.get(yC, gC, kC)
          }
          getDecodedPrefabSchematic(CC) {
            const FC = rz.DECODED_PREFAB_SCHEMATIC_CACHE.get(CC.schematic);
            if (void 0 !== FC) return FC;
            const {
              dimensionX: zC,
              dimensionY: IC,
              dimensionZ: wC
            } = CC, cC = FF()(new Int32Array(zC * IC * wC), [zC, IC, wC]), gC = new xC.e;
            for (const yC of CC.chestLocations) gC.set(yC.localX, yC.localY, yC.localZ, !0);
            const GC = new xC.e;
            for (const yC of CC.spawnerBlockLocations) GC.set(yC.localX, yC.localY, yC.localZ, !0);
            for (let vC = 0; vC < zC; vC += kC.v)
              for (let FC = 0; FC < IC; FC += kC.v)
                for (let pC = 0; pC < wC; pC += kC.v) {
                  const nC = FF()(new Uint16Array(kC.v * kC.v * kC.v), [kC.v, kC.v, kC.v]),
                    MC = CC.schematic.getRLEChunk((0, kC.M)(vC), (0, kC.M)(FC), (0, kC.M)(pC));
                  yC.decode(MC, nC.data);
                  const NC = Math.min(kC.v, zC - vC),
                    iC = Math.min(kC.v, IC - FC),
                    tC = Math.min(kC.v, wC - pC);
                  for (let zC = 0; zC < NC; zC++)
                    for (let IC = 0; IC < iC; IC++)
                      for (let wC = 0; wC < tC; wC++) {
                        let yC = nC.get(zC, IC, wC);
                        const kC = vC + zC,
                          MC = FC + IC,
                          NC = pC + wC;
                        if (this.invisibleSolidBlockId === yC) yC = Hz.GUARANTEED_AIR;
                        else if (this.emptySpawnerBlockId === yC) GC.get(kC, MC, NC) || console.error(`Empty spawner block found in prefab ${CC.schematic.name} at (${kC}, ${MC}, ${NC}) with no mob type specified. Defaulting to "${rz.DEFAULT_MOB_TYPE}" mob type.`);
                        else {
                          const FC = this.chestToLootChestBlockId.get(yC);
                          void 0 !== FC && (gC.get(kC, MC, NC) || console.error(`Chest found in prefab ${CC.schematic.name} at (${kC}, ${MC}, ${NC}) with no quality specified. Defaulting to "${rz.DEFAULT_CHEST_QUALITY}" quality.`), yC = FC)
                        }
                        cC.set(kC, MC, NC, yC)
                      }
                }
            return rz.DECODED_PREFAB_SCHEMATIC_CACHE.set(CC.schematic, cC), cC
          }
        }

        function Az(CC, FC, zC) {
          return CC.shouldSwapXZ ? FI(CC, zC) : CI(CC, FC)
        }

        function oz(CC, FC, zC) {
          return CC.shouldSwapXZ ? CI(CC, FC) : FI(CC, zC)
        }

        function CI(CC, FC) {
          let zC = FC - CC.anchorX;
          return null !== CC.xRotationOffset && (zC = CC.xRotationOffset - zC), zC
        }

        function FI(CC, FC) {
          let zC = FC - CC.anchorZ;
          return null !== CC.zRotationOffset && (zC = CC.zRotationOffset - zC), zC
        }

        function zI(CC, FC, zC, IC, wC) {
          let cC = null,
            gC = null,
            yC = wC;
          switch (IC) {
            case 0:
              break;
            case 90:
              cC = CC.dimensionX - 1, yC = !yC;
              break;
            case 180:
              cC = CC.dimensionX - 1, gC = CC.dimensionZ - 1;
              break;
            case 270:
              gC = CC.dimensionZ - 1, yC = !yC;
              break;
            default:
              console.error(`Invalid prefab rotation: ${IC}`)
          }
          return {
            centreX: FC,
            centreZ: zC,
            anchorX: FC - (CC.dimensionX >> 1),
            anchorZ: zC - (CC.dimensionZ >> 1),
            prefab: CC,
            xRotationOffset: cC,
            zRotationOffset: gC,
            shouldSwapXZ: yC
          }
        }

        function II(CC, FC) {
          const {
            prefab: zC
          } = CC, IC = zC.dimensionX - 1, wC = zC.dimensionZ - 1, cC = wI(CC, 0, 0), gC = wI(CC, IC, wC), yC = cI(CC, 0, 0), kC = cI(CC, IC, wC);
          return {
            minX: Math.min(cC, gC),
            maxX: Math.max(cC, gC),
            Zw: FC,
            Ew: FC + zC.dimensionY - 1,
            minZ: Math.min(yC, kC),
            maxZ: Math.max(yC, kC)
          }
        }

        function wI(CC, FC, zC) {
          return gI(CC, CC.shouldSwapXZ ? zC : FC)
        }

        function cI(CC, FC, zC) {
          return yI(CC, CC.shouldSwapXZ ? FC : zC)
        }

        function gI(CC, FC) {
          return null !== CC.xRotationOffset && (FC = CC.xRotationOffset - FC), FC + CC.anchorX
        }

        function yI(CC, FC) {
          return null !== CC.zRotationOffset && (FC = CC.zRotationOffset - FC), FC + CC.anchorZ
        }
        rz.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, rz.BLOCK_ID_MAPPINGS = void 0, rz.DEFAULT_MOB_TYPE = "Draugr Zombie", rz.DEFAULT_CHEST_QUALITY = kC.g.COMMON;
        var kI = function(CC) {
            return CC[CC.STANDARD = 0] = "STANDARD", CC[CC.FRILLED = 1] = "FRILLED", CC[CC.TALL = 2] = "TALL", CC[CC.FLAT = 3] = "FLAT", CC[CC.DROOPY = 4] = "DROOPY", CC
          }(kI || {}),
          GI = function(CC) {
            return CC[CC.TOP = 0] = "TOP", CC[CC.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", CC[CC.MIDDLE = 2] = "MIDDLE", CC[CC.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", CC[CC.BOTTOM = 4] = "BOTTOM", CC
          }(GI || {}),
          vI = function(CC) {
            return CC[CC.CIRCLE = 0] = "CIRCLE", CC[CC.DIAMOND = 1] = "DIAMOND", CC
          }(vI || {}),
          pI = function(CC) {
            return CC[CC.ALWAYS = 0] = "ALWAYS", CC[CC.SOMETIMES = 1] = "SOMETIMES", CC[CC.NEVER = 2] = "NEVER", CC
          }(pI || {});
        class nI {
          static initCanopyGenerationSchemaByShape(CC, FC, zC, IC) {
            return this.initCanopyGenerationSchemaByFunction(zC, ((zC, wC) => {
              const cC = IC === vI.CIRCLE ? Math.sqrt(zC * zC + wC * wC) : Math.max(Math.abs(zC - wC), Math.abs(zC + wC));
              return cC < CC ? pI.ALWAYS : cC < FC ? pI.SOMETIMES : pI.NEVER
            }))
          }
          static initCanopyGenerationSchemaByFunction(CC, FC) {
            const zC = new IC.c(2 * CC + 1, [-CC, -CC]);
            for (let IC = -CC; IC <= CC; IC++)
              for (let wC = -CC; wC <= CC; wC++) {
                const CC = FC(IC, wC);
                zC.set(IC, wC, CC)
              }
            return zC
          }
          constructor(CC, FC, zC, IC, cC) {
            this.yn = zC, this.seed = IC, this.blockMetadata = cC, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
            const gC = 1 / 30;
            if (this.treeInfos = {
                [kC.q.Maple]: {
                  trunkBlockId: cC["Maple Log"].id,
                  trunkBaseId: cC["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: cC["Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: cC["Fruity Maple Leaves"].id,
                  canopyType: kI.STANDARD,
                  vineProbability: gC
                },
                [kC.q.Pine]: {
                  trunkBlockId: cC["Pine Log"].id,
                  trunkBaseId: cC["Pine Log|TreeBase|Pine"].id,
                  canopyLeavesId: cC["Pine Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: cC["Pine Cone Leaves"].id,
                  canopyType: kI.FRILLED,
                  vineProbability: 0,
                  minHeight: 5,
                  maxHeight: 7
                },
                [kC.q.Plum]: {
                  trunkBlockId: cC["Plum Log"].id,
                  trunkBaseId: cC["Plum Log|TreeBase|Plum"].id,
                  canopyLeavesId: cC["Plum Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: cC["Fruity Plum Leaves"].id,
                  canopyType: kI.STANDARD,
                  vineProbability: gC
                },
                [kC.q.Cedar]: {
                  trunkBlockId: cC["Cedar Log"].id,
                  trunkBaseId: cC["Cedar Log|TreeBase|Cedar"].id,
                  canopyLeavesId: cC["Cedar Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: kI.STANDARD,
                  vineProbability: gC
                },
                [kC.q.Aspen]: {
                  trunkBlockId: cC["Aspen Log"].id,
                  trunkBaseId: cC["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: cC["Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: kI.FRILLED,
                  vineProbability: gC,
                  minHeight: 5,
                  maxHeight: 6
                },
                [kC.q.Jungle]: {
                  trunkBlockId: cC["Jungle Log"].id,
                  trunkBaseId: cC["Jungle Log|TreeBase|Jungle"].id,
                  canopyLeavesId: cC["Jungle Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: kI.FLAT,
                  vineProbability: .5,
                  minHeight: 2,
                  maxHeight: 7
                },
                [kC.q.Palm]: {
                  trunkBlockId: cC["Palm Log"].id,
                  trunkBaseId: cC["Palm Log|TreeBase|Palm"].id,
                  canopyLeavesId: cC["Palm Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: cC["Fruity Palm Leaves"].id,
                  canopyType: kI.DROOPY,
                  vineProbability: 1 / 3,
                  minHeight: 4,
                  maxHeight: 6
                },
                [kC.q.AutumnMaple]: {
                  trunkBlockId: cC["Maple Log"].id,
                  trunkBaseId: cC["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: cC["Autumn Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: kI.STANDARD,
                  vineProbability: gC
                },
                [kC.q.Pear]: {
                  trunkBlockId: cC["Pear Log"].id,
                  trunkBaseId: cC["Pear Log|TreeBase|Pear"].id,
                  canopyLeavesId: cC["Pear Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: cC["Fruity Pear Leaves"].id,
                  canopyType: kI.TALL,
                  vineProbability: gC,
                  minHeight: 3,
                  maxHeight: 5
                },
                [kC.q.Cherry]: {
                  trunkBlockId: cC["Cherry Log"].id,
                  trunkBaseId: cC["Cherry Log|TreeBase|Cherry"].id,
                  canopyLeavesId: cC["Cherry Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: cC["Fruity Cherry Leaves"].id,
                  canopyType: kI.DROOPY,
                  vineProbability: 0,
                  minHeight: 4,
                  maxHeight: 6
                },
                [kC.q.Spectral]: {
                  trunkBlockId: cC["Spectral Log"].id,
                  trunkBaseId: cC["Spectral Log|TreeBase|Spectral"].id,
                  canopyLeavesId: cC["Spectral Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: kI.STANDARD,
                  vineProbability: 0
                },
                [kC.q.Mango]: {
                  trunkBlockId: cC["Mango Log"].id,
                  trunkBaseId: cC["Mango Log|TreeBase|Mango"].id,
                  canopyLeavesId: cC["Mango Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: cC["Fruity Mango Leaves"].id,
                  canopyType: kI.TALL,
                  vineProbability: .2,
                  minHeight: 3,
                  maxHeight: 6
                },
                [kC.q.AutumnAspen]: {
                  trunkBlockId: cC["Aspen Log"].id,
                  trunkBaseId: cC["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: cC["Autumn Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: kI.FRILLED,
                  vineProbability: gC,
                  minHeight: 5,
                  maxHeight: 6
                },
                [kC.q.Dead]: {
                  trunkBlockId: cC["Barkless Maple Log"].id,
                  trunkBaseId: cC["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: kI.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 7
                },
                [kC.q.FallenLog]: {
                  trunkBlockId: cC["Barkless Maple Log"].id,
                  trunkBaseId: cC["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: kI.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 6
                }
              }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((CC => cC[CC].id)), this.maxTreeRadius = CC.maxTreeRadius, this.yn <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk size");
            if (this.yn <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
            this.canopyInfos = {
              [kI.STANDARD]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [GI.TOP]: nI.initCanopyGenerationSchemaByShape(.2, 1.1, 2, vI.CIRCLE),
                  [GI.UPPER_MIDDLE]: null,
                  [GI.MIDDLE]: nI.initCanopyGenerationSchemaByShape(1.2, 1.7, 2, vI.CIRCLE),
                  [GI.LOWER_MIDDLE]: null,
                  [GI.BOTTOM]: nI.initCanopyGenerationSchemaByShape(2.8, 3, 2, vI.CIRCLE)
                }
              },
              [kI.FRILLED]: {
                canopyBottomOffset: -3,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [GI.TOP]: nI.initCanopyGenerationSchemaByShape(.1, .1, 2, vI.CIRCLE),
                  [GI.UPPER_MIDDLE]: nI.initCanopyGenerationSchemaByShape(2, 2, 2, vI.DIAMOND),
                  [GI.MIDDLE]: null,
                  [GI.LOWER_MIDDLE]: nI.initCanopyGenerationSchemaByShape(3, 3, 2, vI.DIAMOND),
                  [GI.BOTTOM]: nI.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, vI.CIRCLE)
                }
              },
              [kI.TALL]: {
                canopyBottomOffset: -1,
                canopyTopOffset: 2,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [GI.TOP]: nI.initCanopyGenerationSchemaByShape(.8, 2, 2, vI.DIAMOND),
                  [GI.UPPER_MIDDLE]: nI.initCanopyGenerationSchemaByShape(1.7, 1.7, 2, vI.CIRCLE),
                  [GI.MIDDLE]: null,
                  [GI.LOWER_MIDDLE]: nI.initCanopyGenerationSchemaByShape(1.7, 2.2, 2, vI.CIRCLE),
                  [GI.BOTTOM]: nI.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, vI.CIRCLE)
                }
              },
              [kI.FLAT]: {
                canopyBottomOffset: 0,
                canopyTopOffset: 1,
                radius: 3,
                canopyLevelToGenerationSchema: {
                  [GI.TOP]: nI.initCanopyGenerationSchemaByShape(2.2, 2.5, 3, vI.CIRCLE),
                  [GI.UPPER_MIDDLE]: nI.initCanopyGenerationSchemaByFunction(3, ((CC, FC) => {
                    if (Math.sqrt(CC * CC + FC * FC) > 3.2) return pI.NEVER;
                    const zC = Math.abs(CC),
                      IC = Math.abs(FC);
                    return 1 === zC && 3 === IC || 3 === zC && 1 === IC ? pI.SOMETIMES : pI.ALWAYS
                  })),
                  [GI.MIDDLE]: null,
                  [GI.LOWER_MIDDLE]: null,
                  [GI.BOTTOM]: null
                }
              },
              [kI.DROOPY]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [GI.TOP]: nI.initCanopyGenerationSchemaByShape(2, 2, 2, vI.CIRCLE),
                  [GI.UPPER_MIDDLE]: nI.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, vI.CIRCLE),
                  [GI.MIDDLE]: null,
                  [GI.LOWER_MIDDLE]: nI.initCanopyGenerationSchemaByFunction(2, ((CC, FC) => 2 === Math.abs(CC) && 2 === Math.abs(FC) ? pI.SOMETIMES : pI.ALWAYS)),
                  [GI.BOTTOM]: nI.initCanopyGenerationSchemaByFunction(2, ((CC, FC) => {
                    const zC = Math.abs(CC),
                      IC = Math.abs(FC);
                    return 2 === zC && 2 === IC || 0 === zC && 1 === IC || 1 === zC && 0 === IC ? pI.ALWAYS : pI.NEVER
                  }))
                }
              }
            };
            for (const wC in this.canopyInfos) {
              const CC = this.canopyInfos[wC];
              if (CC.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${CC.radius} for canopy type "${wC}" is larger than tree radius ${this.maxTreeRadius}`)
            }
            let yC = 1e5,
              GC = 0;
            for (const wC of CC.biomeSelector.ow) wC.biome.treeMinDist && (yC = Math.min(yC, wC.biome.treeMinDist), GC = Math.max(GC, wC.biome.treeMinDist));
            this.treePointGen = new wC.c("tree", 6, !0, !1, IC, 300, zC, {
              func: CC => FC.getBiome(CC[0], CC[1]).biome.treeMinDist || GC,
              min: yC,
              max: GC
            }, !1, 2)
          }
          getTreesForChunk(CC, FC, zC, IC, wC, yC, vC) {
            const pC = [];
            for (let nC = CC - this.maxTreeRadius; nC < CC + this.yn + this.maxTreeRadius; nC++)
              for (let CC = FC - this.maxTreeRadius; CC < FC + this.yn + this.maxTreeRadius; CC++) {
                if (!this.treePointGen.isPoint(nC, CC)) continue;
                const FC = IC.biome(nC, CC);
                if (null !== FC.treeMinDist) {
                  if (FC.getTotalTreeChance() <= 0 && console.error("Biome", FC, "has 0 total tree chance"), zC.getOrGenerate(nC, CC, cC.d.WaterHeight) !== gC.j) continue;
                  const IC = zC.getOrGenerate(nC, CC, cC.d.GroundHeight);
                  if (WC.isInCave(nC, IC, CC, wC)) continue;
                  if (rz.isWithinPrefabClearing(nC, CC, yC)) continue;
                  if (wF.c.isNearFixedPointPrefab(nC, CC, vC)) continue;
                  const MC = new GC.g(`${nC}${CC}${this.seed}treeHeight`),
                    NC = nI.getTreeTypeFromBiome(FC, MC);
                  let {
                    height: iC,
                    vineDir: tC
                  } = this.getRandTreeInfo(MC, NC);
                  if (NC === kC.q.FallenLog) {
                    tC = MC.next() < .5 ? 0 : 1;
                    for (let FC = -1; FC < iC - 1; FC++) {
                      if (zC.getOrGenerate(0 === tC ? nC + FC : nC, 0 === tC ? CC : CC + FC, cC.d.GroundHeight) !== IC) {
                        iC = 1;
                        break
                      }
                    }
                  }
                  pC.push({
                    treeX: nC,
                    treeZ: CC,
                    trunkBase: IC + 1,
                    height: iC,
                    vineDir: tC,
                    treeType: NC
                  })
                }
              }
            return pC
          }
          getRandTreeInfo(CC, FC) {
            var zC, IC;
            const wC = this.treeInfos[FC],
              cC = null !== (zC = wC.minHeight) && void 0 !== zC ? zC : this.minTreeHeight,
              gC = null !== (IC = wC.maxHeight) && void 0 !== IC ? IC : this.maxTreeHeight;
            return {
              height: Math.floor(CC.next() * (gC - cC)) + cC,
              vineDir: CC.next() < wC.vineProbability ? Math.floor(4 * CC.next()) : -1
            }
          }
          static getTreeTypeFromBiome(CC, FC) {
            const zC = Math.floor(FC.next() * CC.getTotalTreeChance());
            let IC = 0,
              wC = 0;
            for (; IC <= zC;) IC += CC.treeChances[wC].chance, wC++;
            return CC.treeChances[wC - 1].treeType
          }
          addTreesToChunk(CC, FC, zC, IC, wC) {
            for (const cC of wC) {
              const wC = new GC.g(`${cC.treeX}|${cC.treeZ}|${cC.trunkBase}|tree`);
              if (cC.treeType === kC.q.Dead || cC.treeType === kC.q.FallenLog) {
                this.addDeadTreeToChunk(CC, FC, zC, IC, cC, wC);
                continue
              }
              const gC = this.addTreeCanopyToChunk(CC, FC, zC, IC, cC, wC);
              this.addTreeTrunkToChunk(CC, FC, zC, IC, cC, gC)
            }
          }
          addDeadTreeToChunk(CC, FC, zC, IC, wC, cC) {
            const gC = this.deadWoodIds[Math.floor(cC.next() * this.deadWoodIds.length)],
              {
                treeX: yC,
                treeZ: GC,
                trunkBase: vC,
                height: pC
              } = wC,
              nC = (wC, cC, yC) => {
                wC >= FC && wC < FC + this.yn && cC >= zC && cC < zC + this.yn && yC >= IC && yC < IC + this.yn && CC.set(wC - FC, cC - zC, yC - IC, gC)
              };
            if (wC.treeType === kC.q.FallenLog) {
              if (pC <= 1) return void nC(yC, vC, GC);
              for (let CC = -1; CC < pC - 1; CC++) nC(0 === wC.vineDir ? yC + CC : yC, vC, 0 === wC.vineDir ? GC : GC + CC);
              return
            }
            for (let kC = vC; kC < vC + pC; kC++) nC(yC, kC, GC);
            const MC = pC <= 3 ? 1 : 1 + Math.floor(3 * cC.next()),
              NC = vC + (pC >> 1);
            for (let kC = 0; kC < MC; kC++) {
              const CC = NC + Math.floor(cC.next() * (vC + pC - NC)),
                FC = Math.floor(4 * cC.next()),
                zC = 0 === FC ? 1 : 1 === FC ? -1 : 0,
                IC = 2 === FC ? 1 : 3 === FC ? -1 : 0;
              nC(yC + zC, CC, GC + IC), cC.next() < .5 && nC(yC + 2 * zC, CC + (cC.next() < .6 ? 1 : 0), GC + 2 * IC)
            }
            cC.next() < .35 && nC(yC, vC + pC, GC)
          }
          addTreeCanopyToChunk(CC, FC, zC, IC, wC, cC) {
            const gC = wC.treeX,
              yC = wC.treeZ,
              kC = wC.trunkBase,
              GC = kC + wC.height - 1,
              vC = this.treeInfos[wC.treeType],
              pC = this.canopyInfos[vC.canopyType],
              nC = kC + wC.height + pC.canopyBottomOffset,
              MC = kC + wC.height + pC.canopyTopOffset,
              NC = Math.max(nC, zC),
              iC = Math.min(MC, zC + this.yn - 1);
            if (iC < NC) return nC;
            const tC = Math.max(gC - pC.radius, FC),
              JC = Math.min(gC + pC.radius, FC + this.yn - 1);
            if (tC > JC) return nC;
            const fC = Math.max(yC - pC.radius, IC),
              UC = Math.min(yC + pC.radius, IC + this.yn - 1);
            if (fC > UC) return nC;
            const SC = vC.canopyLeavesId,
              PC = vC.canopyLeavesWithDropId;
            return vC.canopyType === kI.FRILLED ? this.addFrilledCanopyToChunk(CC, FC, zC, IC, gC, yC, tC, JC, fC, UC, GC, SC, PC, NC, iC, MC, pC.canopyLevelToGenerationSchema, cC) : vC.canopyType === kI.TALL || vC.canopyType === kI.DROOPY ? this.addTallOrDroopyCanopyToChunk(CC, FC, zC, IC, gC, yC, tC, JC, fC, UC, GC, SC, PC, NC, iC, MC, pC.canopyLevelToGenerationSchema, cC) : vC.canopyType === kI.FLAT ? this.addFlatCanopyToChunk(CC, FC, zC, IC, gC, yC, tC, JC, fC, UC, GC, SC, PC, NC, iC, MC, pC.canopyLevelToGenerationSchema, cC) : this.addStandardCanopyToChunk(CC, FC, zC, IC, gC, yC, tC, JC, fC, UC, GC, SC, PC, NC, iC, MC, pC.canopyLevelToGenerationSchema, cC), nC
          }
          addStandardCanopyToChunk(CC, FC, zC, IC, wC, cC, gC, yC, kC, GC, vC, pC, nC, MC, NC, iC, tC, JC) {
            for (let fC = gC; fC <= yC; fC++) {
              const gC = fC - wC;
              for (let wC = MC; wC <= NC; wC++) {
                let yC;
                yC = wC === iC ? GI.TOP : wC === iC - 1 ? GI.MIDDLE : GI.BOTTOM;
                const MC = tC[yC];
                for (let NC = kC; NC <= GC; NC++) {
                  const yC = NC - cC;
                  this.applyCanopyGenerationSchema(CC, FC, zC, IC, fC, wC, NC, vC, pC, nC, gC, yC, MC, JC)
                }
              }
            }
          }
          addFrilledCanopyToChunk(CC, FC, zC, IC, wC, cC, gC, yC, kC, GC, vC, pC, nC, MC, NC, iC, tC, JC) {
            const fC = JC.next() < .7;
            for (let UC = gC; UC <= yC; UC++) {
              const gC = UC - wC;
              for (let wC = MC; wC <= NC; wC++) {
                const yC = iC - wC;
                let MC;
                if (0 === yC) MC = GI.TOP;
                else if (2 === yC) {
                  if (!fC) continue;
                  MC = GI.LOWER_MIDDLE
                } else MC = 4 === yC ? GI.BOTTOM : GI.UPPER_MIDDLE;
                const NC = tC[MC];
                for (let iC = kC; iC <= GC; iC++) {
                  const yC = iC - cC;
                  this.applyCanopyGenerationSchema(CC, FC, zC, IC, UC, wC, iC, vC, pC, nC, gC, yC, NC, JC)
                }
              }
            }
          }
          addTallOrDroopyCanopyToChunk(CC, FC, zC, IC, wC, cC, gC, yC, kC, GC, vC, pC, nC, MC, NC, iC, tC, JC) {
            for (let fC = gC; fC <= yC; fC++) {
              const gC = fC - wC;
              for (let wC = MC; wC <= NC; wC++) {
                let yC;
                yC = wC === iC ? GI.TOP : wC === iC - 1 ? GI.UPPER_MIDDLE : wC === iC - 2 ? GI.LOWER_MIDDLE : GI.BOTTOM;
                const MC = tC[yC];
                for (let NC = kC; NC <= GC; NC++) {
                  const yC = NC - cC;
                  this.applyCanopyGenerationSchema(CC, FC, zC, IC, fC, wC, NC, vC, pC, nC, gC, yC, MC, JC)
                }
              }
            }
          }
          addFlatCanopyToChunk(CC, FC, zC, IC, wC, cC, gC, yC, kC, GC, vC, pC, nC, MC, NC, iC, tC, JC) {
            for (let fC = gC; fC <= yC; fC++) {
              const gC = fC - wC;
              for (let wC = MC; wC <= NC; wC++) {
                let yC;
                wC === iC ? yC = GI.TOP : wC === iC - 1 && (yC = GI.UPPER_MIDDLE);
                const MC = tC[yC];
                for (let NC = kC; NC <= GC; NC++) {
                  const yC = NC - cC;
                  this.applyCanopyGenerationSchema(CC, FC, zC, IC, fC, wC, NC, vC, pC, nC, gC, yC, MC, JC)
                }
              }
            }
          }
          applyCanopyGenerationSchema(CC, FC, zC, IC, wC, cC, gC, yC, kC, GC, vC, pC, nC, MC) {
            if (cC <= yC && 0 === vC && 0 === pC) return;
            let NC;
            const iC = nC.get(vC, pC);
            if (iC === pI.ALWAYS) NC = kC;
            else {
              if (iC === pI.NEVER) return;
              if (iC !== pI.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${iC}`);
              if (!(MC.next() < .8)) return;
              NC = kC
            }
            null !== GC && MC.next() < 1 / 15 && (NC = GC), CC.set(wC - FC, cC - zC, gC - IC, NC)
          }
          addTreeTrunkToChunk(CC, FC, zC, IC, wC, cC) {
            const gC = FC + this.yn,
              yC = zC + this.yn,
              kC = IC + this.yn,
              GC = wC.treeX,
              vC = wC.trunkBase,
              pC = wC.treeZ,
              nC = this.treeInfos[wC.treeType],
              MC = FC <= GC && GC < gC && IC <= pC && pC < kC,
              NC = zC <= vC && vC < yC,
              iC = Math.max(vC + 1, zC),
              tC = Math.min(vC + wC.height, yC) - 1;
            if (cC = Math.min(cC, yC), MC) {
              NC && CC.set(GC - FC, vC - zC, pC - IC, nC.trunkBaseId);
              for (let wC = iC; wC <= tC; wC++) CC.set(GC - FC, wC - zC, pC - IC, nC.trunkBlockId)
            }
            const JC = wC.vineDir;
            if (-1 === JC) return;
            let fC, UC = 0,
              SC = 0;
            0 === JC ? (UC = -1, fC = this.blockMetadata["Vines|meta|rot4"].id) : 1 === JC ? (SC = 1, fC = this.blockMetadata.Vines.id) : 2 === JC ? (UC = 1, fC = this.blockMetadata["Vines|meta|rot2"].id) : 3 === JC && (SC = -1, fC = this.blockMetadata["Vines|meta|rot3"].id);
            const PC = GC + UC,
              WC = pC + SC;
            if (!(PC < FC || PC >= gC || WC < IC || WC >= kC)) {
              NC && CC.set(PC - FC, vC - zC, WC - IC, fC);
              for (let wC = iC; wC < cC; wC++) CC.set(PC - FC, wC - zC, WC - IC, fC)
            }
          }
          getAllBlocksForTree(CC) {
            const FC = this.yn >> 1,
              zC = CC.treeX - FC,
              IC = CC.trunkBase,
              wC = CC.treeZ - FC,
              cC = [],
              gC = new MI(cC, zC, IC, wC);
            return this.addTreesToChunk(gC, zC, IC, wC, [CC]), cC
          }
        }
        class MI {
          constructor(CC, FC, zC, IC) {
            this.treeBlocks = CC, this.startX = FC, this.startY = zC, this.startZ = IC
          }
          set(CC, FC, zC, IC) {
            this.treeBlocks.push({
              x: CC + this.startX,
              y: FC + this.startY,
              z: zC + this.startZ,
              id: IC
            })
          }
        }
        class NI {
          constructor(CC, FC, zC, IC, cC, gC, yC, kC) {
            this.prefabGenerator = IC, this.seed = void 0, this.yn = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, this.spanWaterId = void 0, this.stillWaterId = void 0, this.sandId = void 0, this.clayId = void 0, this.chalkId = void 0, this.grassBlockId = void 0, this.dirtId = void 0, this.seed = yC, this.yn = CC, this.biomeSelector = FC, this.treeGenerator = zC, this.blockMetadata = cC, this.oreGenerator = gC, this.bedrockId = cC.Bedrock.id, this.stillWaterId = cC.Water.id, this.spanWaterId = kC ? cC["River Water"].id : this.stillWaterId, this.sandId = cC.Sand.id, this.clayId = cC.Clay.id, this.chalkId = cC.Chalk.id, this.grassBlockId = cC["Grass Block"].id, this.dirtId = cC.Dirt.id, this.riverbedFeatureGenerator = new wC.c("clay", 50, !1, !0, yC, 4, CC, null, !0)
          }
          fillChunk(CC, FC, zC, IC, wC) {
            var cC, yC;
            if (zC + this.yn <= gC.k.bedrockLevel) return {
              specialBlocks: []
            };
            const kC = null !== (cC = null === (yC = this.nativeFill) || void 0 === yC ? void 0 : yC.fill(CC, FC, zC, IC, wC)) && void 0 !== cC ? cC : "none";
            if ("object" === typeof kC) return {
              specialBlocks: kC
            };
            "none" === kC && this.fillBaseJs(CC, FC, zC, IC, wC);
            const GC = new xC.e;
            this.fillPrefabsJs(CC, FC, zC, IC, wC.chunkPrefabs, GC), this.fillOverlaysJs(CC, FC, zC, IC, wC), this.fillFixedPointPrefabsJs(CC, FC, zC, IC, wC.fixedPointPrefabsForChunk);
            const vC = [];
            for (const gC of GC) {
              const wC = gC.val;
              if (CC.get(gC.x - FC, gC.y - zC, gC.z - IC) !== wC.getBlockId()) continue;
              const cC = wC.generate(),
                yC = [gC.x, gC.y, gC.z];
              vC.push({
                pos: yC,
                ...cC
              })
            }
            return {
              specialBlocks: vC
            }
          }
          fillBaseJs(CC, FC, zC, IC, wC) {
            const {
              heightmapVals: yC,
              caveHeightmapVals: kC,
              chunkOres: GC,
              biomeInfos: vC,
              caveDecorations: pC,
              surface: nC
            } = wC, MC = nC.minTerrainHeight, NC = nC.maxTerrainHeight;
            if (NC >= zC && MC < zC + this.yn)
              for (let tC = FC; tC < FC + this.yn; tC++)
                for (let wC = IC; wC < IC + this.yn; wC++) {
                  const kC = vC.biomeIds.get(tC, wC),
                    GC = this.biomeSelector.getBiomeFromId(kC),
                    pC = yC.get(tC, wC, cC.d.GroundHeight);
                  if (pC >= zC && pC < zC + this.yn) {
                    const kC = yC.get(tC, wC, cC.d.IsLake) === gC.e ? GC.getDryBedBlock(tC, pC, wC) : GC.getTopsoilBlock(tC, pC, wC);
                    CC.set(tC - FC, pC - zC, wC - IC, kC)
                  }
                }
            if (NC + 1 >= zC && MC - 4 < zC + this.yn)
              for (let gC = FC; gC < FC + this.yn; gC++)
                for (let wC = IC; wC < IC + this.yn; wC++) {
                  const kC = vC.biomeIds.get(gC, wC),
                    GC = this.biomeSelector.getBiomeFromId(kC),
                    pC = yC.get(gC, wC, cC.d.GroundHeight),
                    nC = Math.min(pC, zC + this.yn);
                  for (let cC = Math.max(pC - 4, zC); cC < nC; cC++) CC.set(gC - FC, cC - zC, wC - IC, GC.getLowsoilBlockType(gC, cC, wC, pC))
                }
            const iC = nC.banks;
            for (let cC = 0; cC < iC.length; cC += 3) {
              const FC = iC[cC],
                IC = iC[cC + 1] - zC,
                wC = iC[cC + 2];
              for (let zC = Math.max(IC - 4, 0); zC < Math.min(IC, this.yn); zC++) CC.set(FC, zC, wC, this.dirtId);
              IC >= 0 && IC < this.yn && CC.set(FC, IC, wC, this.grassBlockId)
            }
            if (NC - 4 >= zC) {
              const wC = this.biomeSelector.anyStrata;
              for (let gC = FC; gC < FC + this.yn; gC++)
                for (let kC = IC; kC < IC + this.yn; kC++) {
                  const GC = vC.stoneTypeIds.get(gC, kC),
                    pC = yC.get(gC, kC, cC.d.GroundHeight),
                    nC = Math.min(pC - 4, zC + this.yn),
                    MC = wC ? this.biomeSelector.getBiomeFromId(vC.biomeIds.get(gC, kC)) : null,
                    NC = null !== MC && MC.strataDepth > 0 ? pC - 4 - MC.strataDepth : nC;
                  for (let wC = zC; wC < nC; wC++) {
                    const cC = wC >= NC ? MC.getStrataBlock(gC, wC, kC, pC) : 0;
                    CC.set(gC - FC, wC - zC, kC - IC, 0 !== cC ? cC : GC)
                  }
                }
            }
            if (NC - 4 >= zC && this.oreGenerator.addOresToChunk(CC, FC, zC, IC, 4, yC, GC), NC >= zC && (WC.addCavesToChunk(CC, FC, zC, IC, yC, kC), OF.addCaveDecorationsToChunk(CC, FC, zC, IC, this.yn, pC)), gC.k.bedrockLevel >= zC && gC.k.bedrockLevel < zC + this.yn)
              for (let cC = FC; cC < FC + this.yn; cC++)
                for (let wC = IC; wC < IC + this.yn; wC++) CC.set(cC - FC, gC.k.bedrockLevel - zC, wC - IC, this.bedrockId);
            this.addSurfaceBlocks(CC, zC, nC.flora)
          }
          fillPrefabsJs(CC, FC, zC, IC, wC, cC) {
            for (const gC of wC) {
              const wC = gC.worldBox,
                yC = Math.min(FC + this.yn - 1, wC.maxX),
                kC = Math.min(zC + this.yn - 1, wC.Ew),
                GC = Math.min(IC + this.yn - 1, wC.maxZ),
                vC = this.prefabGenerator.getDecodedPrefabSchematic(gC.prefab);
              for (let pC = Math.max(FC, wC.minX); pC <= yC; pC++)
                for (let yC = Math.max(zC, wC.Zw); yC <= kC; yC++)
                  for (let kC = Math.max(IC, wC.minZ); kC <= GC; kC++) {
                    const wC = this.prefabGenerator.getBlockFromPrefabAtPoint(pC, yC, kC, gC, vC, cC);
                    0 !== wC && CC.set(pC - FC, yC - zC, kC - IC, wC === Hz.GUARANTEED_AIR ? 0 : wC)
                  }
            }
          }
          fillOverlaysJs(CC, FC, zC, wC, yC) {
            const {
              heightmapVals: kC,
              treesForChunk: vC,
              biomeInfos: pC,
              surface: nC
            } = yC, MC = nC.minTerrainHeight, NC = nC.maxTerrainHeight, iC = nC.hasWater;
            NC + this.treeGenerator.maxTreeHeight >= zC && this.treeGenerator.addTreesToChunk(CC, FC, zC, wC, vC);
            const tC = nC.water;
            for (let IC = 0; IC < tC.length; IC += 5) {
              const FC = tC[IC],
                wC = tC[IC + 1],
                cC = tC[IC + 2] - zC,
                gC = tC[IC + 3] - zC;
              for (let zC = Math.max(cC, 0); zC < Math.min(gC, this.yn); zC++) CC.set(FC, zC, wC, this.spanWaterId);
              if (gC >= 0 && gC < this.yn) {
                const zC = tC[IC + 4];
                CC.set(FC, gC, wC, zC === this.stillWaterId ? this.spanWaterId : zC)
              }
            }
            let JC, fC, UC;
            if (this.addSurfaceBlocks(CC, zC, nC.lilyPads), iC && NC >= zC && MC < zC + this.yn)
              for (let SC = FC; SC < FC + this.yn; SC++)
                for (let yC = wC; yC < wC + this.yn; yC++) {
                  const vC = kC.get(SC, yC, cC.d.WaterHeight),
                    nC = kC.get(SC, yC, cC.d.GroundHeight);
                  if (vC !== gC.j && nC >= zC && nC < zC + this.yn)
                    if (vC === nC) CC.set(SC - FC, nC - zC, yC - wC, this.sandId);
                    else {
                      const cC = this.riverbedFeatureGenerator.getClosestPoint(SC, yC);
                      if ((0, IC.C)(cC, SC, yC) < 100) JC === cC[0] && fC === cC[1] || (JC = cC[0], fC = cC[1], UC = new GC.g(`${this.seed}${JC}${fC}`).next() < .3 ? this.chalkId : this.clayId), CC.set(SC - FC, nC - zC, yC - wC, UC), nC - 1 >= zC && CC.set(SC - FC, nC - 1 - zC, yC - wC, UC), nC - 2 >= zC && CC.set(SC - FC, nC - 2 - zC, yC - wC, UC);
                      else {
                        const IC = pC.biomeIds.get(SC, yC),
                          cC = this.biomeSelector.getBiomeFromId(IC);
                        CC.set(SC - FC, nC - zC, yC - wC, cC.getLowsoilBlockType(SC, nC, yC, nC))
                      }
                    }
                }
          }
          fillFixedPointPrefabsJs(CC, FC, zC, IC, wC) {
            for (const cC of wC) {
              const wC = wF.c.getDecodedPrefabSchematic(cC.schematic);
              for (let gC = FC; gC < FC + this.yn; gC++)
                for (let yC = zC; yC < zC + this.yn; yC++)
                  for (let kC = IC; kC < IC + this.yn; kC++) {
                    const GC = wF.c.getBlockFromFixedPointPrefab(gC, yC, kC, cC, wC);
                    0 !== GC && CC.set(gC - FC, yC - zC, kC - IC, GC)
                  }
            }
          }
          addSurfaceBlocks(CC, FC, zC) {
            for (let IC = 0; IC < zC.length; IC += 4) {
              const wC = zC[IC + 1] - FC;
              wC >= 0 && wC < this.yn && CC.set(zC[IC], wC, zC[IC + 2], zC[IC + 3])
            }
          }
        }
        var iI = zC(66852);
        class tI {
          constructor(CC) {
            this.closest = CC
          }
          biome(CC, FC) {
            return this.closest.getOrGenerate(CC, FC)[0].biome
          }
          biomeId(CC, FC) {
            return this.closest.getOrGenerate(CC, FC)[0].biomeId
          }
          stoneTypeId(CC, FC) {
            return this.closest.getOrGenerate(CC, FC)[0].biomeModifiers.stoneTypeId
          }
        }

        function JI(CC, FC, zC) {
          const wC = CC.closestBiomesForChunk(FC, zC),
            {
              nearestFixedPrefabInfoForChunk: gC,
              fixedPointPrefabsForChunk: yC
            } = CC.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(FC, zC),
            kC = CC.heightmapGenerator(wC, gC, CC.caveFreeCentre(FC, zC)),
            GC = IC.j.create(CC.yn, [FC, zC], cC.d.NumFields, kC),
            vC = CC.caveGenerator.getCaveHeightmapVals(FC, zC, GC),
            pC = new tI(wC);
          return {
            mainBiomes: pC,
            nearestFixedPrefabInfoForChunk: gC,
            fixedPointPrefabsForChunk: yC,
            heightmapVals: GC,
            caveHeightmapVals: vC,
            biomeInfos: () => CC.biomeSelector.getBiomeInfoForChunkFill(FC, zC, pC),
            native: null
          }
        }
        class fI {
          constructor(CC, FC, zC, IC, wC) {
            this.native = CC, this.chunkX = FC, this.chunkZ = zC, this.fixed = IC, this.caveFree = wC, this.columns = []
          }
          get(CC, FC) {
            const zC = this.columns[CC] ??= [];
            let IC = zC[FC];
            if (void 0 === IC) {
              const wC = this.native.column(this.chunkX, this.chunkZ, CC, FC, this.fixed, this.caveFree);
              IC = null === wC ? null : Float64Array.from(wC), zC[FC] = IC
            }
            return IC
          }
        }
        const UI = cC.d.NumFields,
          SI = cC.d.NumFields + 1;
        class PI {
          constructor(CC, FC) {
            this.outer = CC, this.makeJs = FC, this.js = null
          }
          generateAndSet(CC, FC, zC) {
            const IC = this.outer.get(CC, FC);
            if (null === IC) return this.js ??= this.makeJs(), void this.js.generateAndSet(CC, FC, zC);
            zC.set(CC, FC, cC.d.GroundHeight, IC[cC.d.GroundHeight]), zC.set(CC, FC, cC.d.WaterHeight, IC[cC.d.WaterHeight]), zC.set(CC, FC, cC.d.CavesAllowedBelowY, IC[cC.d.CavesAllowedBelowY]), zC.set(CC, FC, cC.d.IsLake, IC[cC.d.IsLake])
          }
        }
        class WI {
          constructor(CC, FC, zC, IC, wC, cC, gC, yC) {
            this.biomeSelector = CC, this.chunkX = FC, this.chunkZ = zC, this.yn = IC, this.biomeIds = wC, this.stoneIds = cC, this.outer = gC, this.js = yC
          }
          inner(CC, FC) {
            return CC >= this.chunkX && CC < this.chunkX + this.yn && FC >= this.chunkZ && FC < this.chunkZ + this.yn
          }
          biome(CC, FC) {
            if (this.inner(CC, FC)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(CC, FC));
            const zC = this.outer.get(CC, FC);
            return null === zC ? this.js.getOrGenerate(CC, FC)[0].biome : this.biomeSelector.getBiomeFromId(zC[UI])
          }
          biomeId(CC, FC) {
            if (this.inner(CC, FC)) return this.biomeIds.get(CC, FC);
            const zC = this.outer.get(CC, FC);
            return null === zC ? this.js.getOrGenerate(CC, FC)[0].biomeId : zC[UI]
          }
          stoneTypeId(CC, FC) {
            if (this.inner(CC, FC)) return this.stoneIds.get(CC, FC);
            const zC = this.outer.get(CC, FC);
            return null === zC ? this.js.getOrGenerate(CC, FC)[0].biomeModifiers.stoneTypeId : zC[SI]
          }
        }
        class VI {
          constructor(CC, FC) {
            this.native = CC, this.parts = FC
          }
          make(CC, FC) {
            const {
              parts: zC
            } = this, wC = zC.fixedPointPrefabTracker.fixedPointPrefabsForChunk(CC, FC);
            if (wC.length > nC.x) return null;
            const gC = zC.caveFreeCentre(CC, FC),
              yC = this.native.chunk(CC, FC, wC, gC);
            if (null === yC) return null;
            const kC = yC.heightmap.slice(),
              GC = new IC.c(zC.yn, [CC, FC], yC.biomeIds.slice()),
              vC = new IC.c(zC.yn, [CC, FC], yC.stoneIds.slice()),
              pC = null === yC.uw ? null : yC.uw.slice(),
              MC = (this.native.hasSurface ? nC.M : 0) | (null === this.native.placement ? 0 : nC.I & this.native.placement.stages),
              NC = null !== pC && 0 !== MC ? this.native.surface(CC, FC, MC) : null,
              {
                nearestFixedPrefabInfoForChunk: iC,
                fixedPointPrefabsForChunk: tC
              } = zC.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(CC, FC),
              JC = new fI(this.native, CC, FC, wC, gC),
              fC = new IC.i(zC.biomeSelector),
              UC = new PI(JC, (() => zC.heightmapGenerator(fC, iC, gC))),
              SC = IC.j.fromInner(kC, zC.yn, [CC, FC], cC.d.NumFields, UC),
              PC = null === pC ? zC.caveGenerator.getCaveHeightmapVals(CC, FC, SC) : zC.caveGenerator.getCaveHeightmapValsFromInner(CC, FC, SC, pC);
            return {
              mainBiomes: new WI(zC.biomeSelector, CC, FC, zC.yn, GC, vC, JC, fC),
              nearestFixedPrefabInfoForChunk: iC,
              fixedPointPrefabsForChunk: tC,
              heightmapVals: SC,
              caveHeightmapVals: PC,
              biomeInfos: () => ({
                biomeIds: GC,
                stoneTypeIds: vC
              }),
              native: NC
            }
          }
        }

        function aI(CC) {
          for (const FC in CC)
            if (null === (0, cF.e)(CC[FC])) return null;
          return CC
        }

        function HI(CC, FC) {
          if (null === FC && CC.carveGround !== YF.h.prototype.carveGround) return null;
          let zC = null;
          if (null !== FC) {
            const IC = (0, ZF.k)(CC, FC);
            zC = null === IC ? null : {
              kind: "wasteland",
              tables: IC
            }
          } else if (CC.getHeightmapVal === YF.h.prototype.getHeightmapVal) {
            const FC = (0, cF.h)(CC._heightmapSimplex);
            zC = null === FC ? null : {
              kind: "octaves",
              octaves: FC
            }
          } else if (CC instanceof YF.Y && CC.getHeightmapVal === YF.Y.prototype.getHeightmapVal) {
            const FC = (0, cF.e)(CC.ridgedNoiseAmplitude),
              IC = (0, cF.h)(CC.ridgedNoiseOctave1),
              wC = (0, cF.h)(CC.ridgedNoiseOctave2),
              cC = (0, cF.h)(CC.nonRidgedNoise);
            null !== FC && null !== IC && null !== wC && null !== cC && (zC = {
              kind: "snowyMountains",
              ridgedAmplitude: FC,
              ridged1: IC,
              ridged2: wC,
              nonRidged: cC
            })
          }
          const IC = (0, cF.e)(CC.offsettedHeight),
            wC = (0, cF.e)(CC.minDistanceFromOrigin),
            cC = (0, cF.e)(CC.waterKept);
          return null === zC || null === IC || null === wC || null === cC ? null : {
            height: zC,
            offsettedHeight: IC,
            hasScatteredLakes: Boolean(CC.hasScatteredLakes),
            minDistanceFromOrigin: wC,
            waterKept: cC
          }
        }

        function RI(CC) {
          const FC = (0, cF.h)(CC.lakeRadiusNoiseModifier),
            zC = aI({
              gridSize: CC.gridSize,
              cellCenterMaxOffset: CC.cellCenterMaxOffset,
              riverMaxWidth: CC.maxRiverSettings.width,
              riverMaxWidthAtFlux: CC.maxRiverSettings.atFlux,
              lakeMinRadius: CC.lakeSettings.minRadius,
              lakeMaxRadius: CC.lakeSettings.maxRadius,
              lakeMaxRadiusAtFlux: CC.lakeSettings.maxRadiusAtFlux,
              noLakeFluxCutoff: CC.lakeSettings.noLakeFluxCutoff,
              widthOffset: CC.widthOffset,
              needOutsideWaterDist: CC.needOutsideWaterBodyDist,
              lakeRadiusNoiseAmplitude: CC.lakeRadiusNoiseAmplitude
            });
          if (CC.constructor !== Fz || null === FC || "string" !== typeof CC.seed || null === zC) return null;
          const {
            lakeRadiusNoiseAmplitude: IC,
            ...wC
          } = zC;
          return {
            seed: CC.seed,
            ...wC,
            lakeRadiusNoise: FC,
            lakeRadiusNoiseAmplitude: IC
          }
        }

        function OI(CC) {
          const FC = (0, cF.k)(CC.pointGenerator),
            zC = (0, cF.h)(CC.lakeRadiusNoiseModifier),
            IC = aI({
              minRadius: CC.minRadius,
              maxRadius: CC.maxRadius,
              minGapFromHydrologyWater: CC.minGapFromHydrologyWater,
              needOutsideWaterDist: CC.needOutsideWaterDist,
              lakeRadiusNoiseAmplitude: CC.lakeRadiusNoiseAmplitude
            });
          if (CC.constructor !== AF || null === FC || null === zC || "string" !== typeof CC.seed || null === IC) return null;
          const {
            lakeRadiusNoiseAmplitude: wC,
            ...cC
          } = IC;
          return {
            seed: CC.seed,
            points: FC,
            ...cC,
            lakeRadiusNoise: zC,
            lakeRadiusNoiseAmplitude: wC
          }
        }

        function bI(CC) {
          const {
            biomeSelector: FC,
            noWaterHeightmapGenerator: zC,
            waterBodyGenerator: IC
          } = CC;
          if (32 !== CC.yn || FC.constructor !== gF.b || 32 !== FC.yn || zC.getNoWaterHeightmapVal !== iI.e.prototype.getNoWaterHeightmapVal || "string" !== typeof FC.seed) return null;
          const wC = [],
            cC = [],
            gC = [];
          let yC = null;
          const kC = FC.ow;
          for (let fC = 0; fC < kC.length; fC++) {
            const {
              biome: CC,
              altBiome: zC,
              Ic: IC,
              stoneFrequencies: GC
            } = kC[fC];
            let vC = wC.indexOf(CC);
            if (-1 === vC) {
              const FC = CC.wastelandTables(),
                zC = HI(CC, FC);
              if (null === zC) return null;
              if (null !== FC) {
                if (null !== yC && yC !== FC.shared) return null;
                yC = FC.shared
              }
              vC = wC.length, wC.push(CC), cC.push(zC)
            }
            let pC = -1;
            if (null !== zC && (pC = kC.findIndex((CC => CC.biome === zC)), -1 === pC)) return null;
            const nC = (0, cF.e)(FC.biomeFrequencies[fC]),
              MC = (0, cF.e)(kC[fC].stonesTotalFrequency),
              NC = IC.map((CC => {
                let {
                  stoneId: FC
                } = CC;
                return (0, cF.e)(FC)
              })),
              iC = GC.map(cF.e);
            if (null === nC || null === MC || NC.length !== iC.length || [...NC, ...iC].some((CC => null === CC))) return null;
            gC.push({
              biome: vC,
              frequency: nC,
              altEntry: pC,
              stoneIds: NC,
              stoneFrequencies: iC,
              stonesTotalFrequency: MC
            })
          }
          const GC = null === yC ? null : (0, ZF.p)(yC, FC.blockMetadata),
            vC = (0, cF.k)(FC.biomePointGen),
            pC = (0, cF.h)(FC.biomeOffsetSimplex),
            nC = (0, cF.h)(zC.globalHeightmap),
            MC = (0, cF.h)(CC.heightmapPerturb),
            NC = RI(IC),
            iC = OI(IC.scatteredLakes),
            tC = (0, cF.e)(FC.biomesTotalFrequency),
            JC = (0, cF.e)(FC.biomeOffsetBound);
          return null === vC || null === pC || null === nC || null === MC || null === NC || null === iC || null === tC || null === JC || null !== yC && null === GC ? null : {
            seed: FC.seed,
            ow: cC,
            entries: gC,
            biomesTotalFrequency: tC,
            biomePoints: vC,
            biomeOffset: pC,
            biomeOffsetBound: JC,
            globalOffset: nC,
            perturb: MC,
            Dw: Boolean(IC.Dw),
            water: NC,
            scatteredLakes: iC,
            wasteland: GC
          }
        }

        function xI(CC, FC, zC, IC, wC) {
          var cC, gC;
          const {
            heightmapVals: yC,
            biomeInfos: kC,
            caveHeightmapVals: GC,
            chunkOres: vC,
            caveDecorations: pC,
            surface: nC,
            treesForChunk: MC
          } = IC;
          if (16 !== GC.numCaveTypes || GC.yn !== qF || GC.caveTypeToBlockIds !== CC.caveTypeToBlockIds || GC.caveTypePrioritization !== CC.caveTypePrioritization || !(vC instanceof Int32Array) || !(nC.banks instanceof Int32Array) || !(nC.flora instanceof Int32Array) || !(nC.water instanceof Int32Array) || !(nC.lilyPads instanceof Int32Array)) return null;
          const NC = null !== (cC = null === (gC = yC.int16DataAt) || void 0 === gC ? void 0 : gC.call(yC, FC, zC)) && void 0 !== cC ? cC : null,
            iC = kC.biomeIds.int16DataAt(FC, zC),
            tC = kC.stoneTypeIds.int16DataAt(FC, zC),
            JC = GC.int16DataAt(FC, zC);
          if (null === NC || null === iC || null === tC || null === JC) return null;
          const fC = new Float64Array(4 * pC.length);
          pC.forEach(((CC, FC) => {
            fC[4 * FC] = CC.x, fC[4 * FC + 1] = CC.y, fC[4 * FC + 2] = CC.z, fC[4 * FC + 3] = CC.Vy
          }));
          const UC = null === wC ? [] : MC,
            SC = new Int32Array(6 * UC.length);
          let PC = 0;
          for (const {
              treeX: WC,
              treeZ: VC,
              trunkBase: aC,
              height: HC,
              vineDir: RC,
              treeType: OC
            }
            of UC)
            for (const CC of [WC, VC, aC, HC, RC, OC])
              if (SC[PC] = CC, SC[PC++] !== CC) return null;
          return {
            heightmap: NC,
            biomeIds: iC,
            stoneIds: tC,
            uw: JC,
            gc: vC,
            hw: fC,
            banks: nC.banks,
            flora: nC.flora,
            trees: SC,
            water: nC.water,
            lilyPads: nC.lilyPads,
            hasWater: nC.hasWater,
            prefabs: wC,
            minTerrainHeight: nC.minTerrainHeight,
            maxTerrainHeight: nC.maxTerrainHeight
          }
        }
        const ZI = ["Vines|meta|rot4", "Vines", "Vines|meta|rot2", "Vines|meta|rot3"],
          EI = ["addTreesToChunk", "addDeadTreeToChunk", "addTreeCanopyToChunk", "addTreeTrunkToChunk", "addStandardCanopyToChunk", "addFrilledCanopyToChunk", "addTallOrDroopyCanopyToChunk", "addFlatCanopyToChunk", "applyCanopyGenerationSchema"];

        function QI(CC) {
          const FC = CC;
          if (!TF(CC, nI, EI) || FC.yn !== qF || !Array.isArray(FC.deadWoodIds)) return null;
          const zC = [];
          for (let gC = 0; gC < 5; gC++) {
            const CC = FC.canopyInfos[gC];
            if (void 0 === CC) return null;
            const {
              canopyBottomOffset: wC,
              canopyTopOffset: cC,
              radius: yC,
              canopyLevelToGenerationSchema: kC
            } = CC;
            if (![yC, wC, cC].every(Number.isInteger)) return null;
            const GC = [];
            for (let FC = 0; FC < 5; FC++) {
              var IC;
              const CC = null !== (IC = kC[FC]) && void 0 !== IC ? IC : null,
                zC = [];
              if (null !== CC)
                for (let FC = -yC; FC <= yC; FC++)
                  for (let IC = -yC; IC <= yC; IC++) zC.push(CC.get(FC, IC));
              GC.push(null === CC ? null : zC)
            }
            zC.push({
              bottomOffset: wC,
              topOffset: cC,
              radius: yC,
              levels: GC
            })
          }
          const wC = [];
          for (const gC of Object.keys(FC.treeInfos)) {
            const {
              trunkBlockId: CC,
              trunkBaseId: IC,
              canopyLeavesId: cC,
              canopyLeavesWithDropId: yC,
              canopyType: kC
            } = FC.treeInfos[gC], GC = Number(gC);
            if (!Number.isInteger(GC) || GC < 0 || GC > 255 || !zC[kC] || void 0 === yC) return null;
            for (; wC.length <= GC;) wC.push(null);
            wC[GC] = {
              trunk: hF(CC),
              trunkBase: hF(IC),
              leaves: hF(cC),
              leavesWithDrop: null === yC ? null : hF(yC),
              canopy: kC
            }
          }
          const cC = [];
          for (const gC of ZI) {
            const CC = FC.blockMetadata[gC];
            if (void 0 === CC || null === CC) return null;
            cC.push(hF(CC.id))
          }
          return {
            maxHeight: CC.maxTreeHeight,
            types: wC,
            canopies: zC,
            dead: kC.q.Dead,
            fallenLog: kC.q.FallenLog,
            deadWoods: FC.deadWoodIds.map(hF),
            vines: cC
          }
        }

        function DI(CC) {
          const {
            seed: FC,
            spanWaterId: zC,
            stillWaterId: IC,
            sandId: wC,
            clayId: cC,
            chalkId: gC
          } = CC, yC = QI(CC.treeGenerator), kC = mF(CC.riverbedFeatureGenerator);
          return null !== yC && null !== kC && TF(CC, NI, ["fillOverlaysJs", "fillPrefabsJs", "fillFixedPointPrefabsJs"]) && TF(CC.prefabGenerator, rz, ["getBlockFromPrefabAtPoint", "getPrefabBlock", "getDecodedPrefabSchematic"]) && "string" === typeof FC && (0 | IC) === IC ? {
            trees: yC,
            seed: FC,
            riverbed: kC,
            spanWater: hF(zC),
            stillWater: IC,
            sand: hF(wC),
            clay: hF(cC),
            chalk: hF(gC)
          } : null
        }
        const uI = new WeakMap;

        function qI(CC) {
          const {
            dimensions: FC
          } = CC, zC = [], IC = [];
          let wC = 0;
          for (let gC = 0; gC < FC.x; gC += kC.v)
            for (let cC = 0; cC < FC.y; cC += kC.v)
              for (let yC = 0; yC < FC.z; yC += kC.v) {
                const FC = CC.getRLEChunk((0, kC.M)(gC), (0, kC.M)(cC), (0, kC.M)(yC));
                if (!(FC instanceof Uint8Array)) return null;
                zC.push(FC), wC += FC.length, IC.push(wC)
              }
          const cC = new Uint8Array(wC);
          return zC.forEach(((CC, FC) => {
            cC.set(CC, IC[FC] - CC.length)
          })), {
            bytes: cC,
            ends: Uint32Array.from(IC)
          }
        }

        function dI(CC, FC, zC) {
          let IC = uI.get(CC);
          void 0 === IC && (IC = new WeakMap, uI.set(CC, IC));
          let wC = IC.get(zC);
          return void 0 === wC && (wC = new nC.e(CC, (() => {
            const CC = qI(zC),
              {
                x: IC,
                y: wC,
                z: cC
              } = zC.dimensions;
            return null === CC ? -1 : FC.addSchematic(IC, wC, cC, CC.bytes, CC.ends)
          })), IC.set(zC, wC)), wC.idNow()
        }
        const hI = new Uint16Array(0),
          TI = "fixed",
          BI = new WeakMap;

        function XI(CC, FC) {
          let zC = BI.get(CC);
          void 0 === zC && (zC = new Map, BI.set(CC, zC));
          const IC = FC.join();
          let wC = zC.get(IC);
          return void 0 === wC && (wC = new WeakMap, zC.set(IC, wC)), wC
        }
        class mI {
          constructor(CC, FC, zC) {
            var IC;
            this.methods = FC, this.prefabGenerator = zC, this.shared = null, this.backend = void 0, this.backend = null !== (IC = CC.prefabOwner) && void 0 !== IC ? IC : CC
          }
          lookIndex(CC, FC) {
            if (null === this.shared) {
              const CC = Uint16Array.from(this.prefabGenerator.specialBlockIds());
              this.shared = {
                special: CC,
                looks: XI(this.backend, CC)
              }
            }
            const {
              shared: zC
            } = this;
            let IC = zC.looks.get(CC);
            void 0 === IC && (IC = new Map, zC.looks.set(CC, IC));
            let wC = IC.get(FC);
            if (void 0 === wC) {
              const {
                backend: cC,
                methods: gC
              } = this, yC = FC === TI ? hI : zC.special, kC = FC === TI || null === FC ? hI : FC;
              wC = new nC.e(cC, (() => {
                const FC = dI(cC, gC, CC);
                return -1 === FC ? -1 : gC.addLook(FC, yC, kC)
              })), IC.set(FC, wC)
            }
            return wC.idNow()
          }
          columnValues(CC, FC, zC, IC) {
            const wC = [],
              cC = (zC, IC, wC, cC) => zC < CC + qF && IC >= CC && wC < FC + qF && cC >= FC;
            for (const yC of zC) {
              const {
                prefab: CC,
                worldBox: FC,
                blockIdMapping: zC,
                chestLocationToQuality: IC,
                spawnerBlockLocationToBlockId: gC
              } = yC;
              if (!cC(FC.minX, FC.maxX, FC.minZ, FC.maxZ)) continue;
              const {
                x: kC,
                y: GC,
                z: vC
              } = CC.schematic.dimensions, pC = this.lookIndex(CC.schematic, zC);
              if (-1 === pC || kC !== CC.dimensionX || GC !== CC.dimensionY || vC !== CC.dimensionZ) return null;
              const nC = (yC.shouldSwapXZ ? 1 : 0) | (null === yC.xRotationOffset ? 0 : 2) | (null === yC.zRotationOffset ? 0 : 4);
              wC.push(pC, FC.minX, FC.Zw, FC.minZ, nC, IC.getNumItems(), gC.getNumItems()), IC.forEachUnordered(((CC, FC, zC, IC) => {
                wC.push(CC, FC, zC, IC)
              }));
              let MC = !1;
              if (gC.forEachUnordered(((CC, FC, IC, cC) => {
                  var gC;
                  const yC = null !== (gC = null === zC || void 0 === zC ? void 0 : zC[cC]) && void 0 !== gC ? gC : cC;
                  MC ||= this.prefabGenerator.isLootChest(yC), wC.push(CC, FC, IC, yC)
                })), MC) return null
            }
            for (const {
                schematic: yC,
                bottomLeftX: kC,
                bottomLeftZ: GC,
                floorY: vC,
                topRightX: pC,
                topRightZ: nC
              }
              of IC) {
              if (!cC(kC, pC, GC, nC)) continue;
              const CC = this.lookIndex(yC, TI);
              if (-1 === CC) return null;
              wC.push(CC, kC, vC, GC, 8, 0, 0)
            }
            const gC = Int32Array.from(wC);
            return gC.every(((CC, FC) => CC === wC[FC])) ? gC : null
          }
        }
        const LI = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];

        function lI(CC) {
          if (!(CC instanceof YF.h)) return null;
          if ((0, ZF.g)(CC)) return {
            wasteland: !0
          };
          const FC = YF.h.prototype;
          if (LI.every((zC => CC[zC] === FC[zC]))) return {
            snowy: !1,
            topsoil: hF(CC.topsoilBlockType),
            lowsoil: hF(CC.lowsoilBlockType)
          };
          const zC = YF.Y.prototype;
          if (CC.getTopsoilBlock !== zC.getTopsoilBlock || CC.getLowsoilBlockType !== zC.getLowsoilBlockType || CC.getDryBedBlock !== FC.getDryBedBlock || CC.getStrataBlock !== FC.getStrataBlock) return null;
          const IC = [];
          for (const vC of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
            var wC;
            const FC = null === (wC = CC.blockMetadata) || void 0 === wC ? void 0 : wC[vC];
            if (void 0 === FC || null === FC) return null;
            IC.push(hF(FC.id))
          }
          const [cC, gC, yC, kC, GC] = IC;
          return {
            snowy: !0,
            snow: cC,
            stone: gC,
            grass: yC,
            rockyDirt: kC,
            dirt: GC
          }
        }

        function eI(CC) {
          const {
            biomeSelector: FC,
            chunkFiller: zC,
            caveGenerator: IC
          } = CC;
          if (CC.yn !== qF || !TF(zC, NI, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || zC.yn !== qF || zC.biomeSelector !== FC || !TF(FC, gF.b, ["getBiomeFromId"]) || !TF(zC.oreGenerator, QF, ["addOresToChunk"]) || zC.oreGenerator.yn !== qF) return null;
          const wC = [];
          for (const MC of FC.ow) {
            const CC = lI(null === MC || void 0 === MC ? void 0 : MC.biome);
            if (null === CC) return null;
            if (MC.biome.strataDepth > 0 && !("wasteland" in CC)) return null;
            wC.push(CC)
          }
          const {
            numCaveTypes: cC,
            caveTypeToBlockId: gC,
            caveTypePrioritization: yC
          } = IC.caveMetadataForChunkCache;
          if (16 !== cC || !Array.isArray(gC) || !Array.isArray(yC)) return null;
          const kC = [];
          for (const MC of yC) {
            if (!Number.isInteger(MC) || MC < 0 || MC >= 16) return null;
            kC.push(MC)
          }
          const GC = [];
          for (let MC = 0; MC < 16; MC++) {
            const CC = gC[MC];
            if ("number" === typeof CC) GC.push({
              block: hF(CC)
            });
            else if (kC.includes(MC)) {
              const FC = gz(CC);
              if (null === FC) return null;
              GC.push({
                Sk: FC.spec,
                values: FC.values.map(hF)
              })
            } else GC.push({
              block: 0
            })
          }
          const {
            bedrockId: vC,
            dirtId: pC,
            grassBlockId: nC
          } = zC;
          return {
            spec: {
              ow: wC,
              uw: GC,
              priority: kC,
              bedrock: hF(vC),
              dirt: hF(pC),
              grass: hF(nC),
              overlays: DI(zC)
            },
            caveTypeToBlockIds: gC,
            caveTypePrioritization: yC
          }
        }

        function sI(CC, FC, zC) {
          return (0 | CC) === CC && (0 | FC) === FC && (0 | zC) === zC
        }
        class jI {
          constructor(CC, FC, zC, IC, wC) {
            this.methods = FC, this.tables = zC, this.prefabGenerator = IC, this.caveFreeCentre = wC, this.registration = void 0, this.prefabs = void 0, this.isWasteland = void 0, this.prefabs = null === zC.spec.overlays ? null : new mI(CC, FC, IC), this.isWasteland = zC.spec.ow.some((CC => "wasteland" in CC)), this.registration = new nC.e(CC, (() => FC.addFill(zC.spec)))
          }
          idNow() {
            return this.registration.idNow()
          }
          get isWhole() {
            return null !== this.prefabs
          }
          prefabValues(CC, FC, zC, IC) {
            var wC, cC;
            return null !== (wC = null === (cC = this.prefabs) || void 0 === cC ? void 0 : cC.columnValues(CC, FC, zC, IC)) && void 0 !== wC ? wC : null
          }
          out() {
            return this.methods.fillOut()
          }
          fill(CC, FC, zC, IC, wC) {
            var cC;
            const gC = CC.data;
            if (this.isWasteland || !(gC instanceof Uint16Array) || 32768 !== gC.length || 0 !== CC.offset || 1024 !== CC.stride[0] || 32 !== CC.stride[1] || 1 !== CC.stride[2] || !sI(FC, zC, IC)) return "none";
            const {
              methods: yC
            } = this, kC = this.registration.idNow(), GC = this.caveFreeCentre(FC, IC);
            let vC = yC.fillChunk(kC, FC, zC, IC, GC);
            if (vC === nC.t) {
              const CC = this.prefabValues(FC, IC, wC.chunkPrefabs, wC.fixedPointPrefabsForChunk),
                cC = xI(this.tables, FC, IC, wC, CC);
              if (null === cC || !yC.fillColumn(kC, FC, IC, GC, cC)) return "none";
              vC = yC.fillChunk(kC, FC, zC, IC, GC)
            }
            if (vC === nC.k) return [];
            const pC = vC === nC.n ? "base" : null !== (cC = this.specialBlocksOf(vC)) && void 0 !== cC ? cC : "none";
            return "none" !== pC && gC.set(yC.fillOut()), pC
          }
          specialBlocksOf(CC) {
            return CC === nC.k ? [] : (CC & nC.m) === nC.r ? this.lootChests(CC >> nC.p) : null
          }
          lootChests(CC) {
            if (0 === CC) return [];
            const FC = this.methods.fillChests(CC).slice();
            return Array.from({
              length: CC
            }, ((CC, zC) => {
              const [IC, wC, cC, gC] = FC.subarray(4 * zC);
              return {
                pos: [IC, wC, cC],
                ...this.prefabGenerator.lootChestData(IC, wC, cC, gC)
              }
            }))
          }
        }

        function KI(CC, FC, zC) {
          const IC = (0, nC.jb)(),
            wC = null === IC || void 0 === IC ? void 0 : IC.fill;
          if (!nC.B || void 0 === wC) return null;
          const cC = CC();
          return null === cC ? null : new jI(IC, wC, cC, FC, zC)
        }

        function YI(CC, FC, zC) {
          const IC = [];
          let wC = 0;
          for (; wC < CC.length;) {
            if (wC + oI > CC.length) return null;
            const cC = FC.prefabs[CC[wC]],
              gC = CC[wC + 6],
              yC = CC[wC + 7],
              kC = wC + oI + gC + yC;
            if (void 0 === cC || gC !== cC.chestLocations.length || yC !== cC.spawnerBlockLocations.length || kC > CC.length) return null;
            const GC = cC.transformationsEnabled ? FC.rotationValues[CC[wC + 3]] : 0,
              vC = !!cC.transformationsEnabled && FC.mirrorValues[CC[wC + 4]];
            if (void 0 === GC || void 0 === vC) return null;
            const pC = [];
            for (let FC = 0; FC < gC; FC++) {
              const zC = rI(cC.chestLocations[FC].qualityDistribution, CC[wC + oI + FC]);
              if (void 0 === zC) return null;
              pC.push(zC)
            }
            const nC = [];
            for (let FC = 0; FC < yC; FC++) {
              const zC = rI(cC.spawnerBlockLocations[FC].mobTypeDistribution, CC[wC + oI + gC + FC]);
              if (void 0 === zC) return null;
              nC.push(zC)
            }
            const MC = zI(cC, CC[wC + 1], CC[wC + 2], GC, vC);
            IC.push(zC.prefabAtPoint(MC, GC, vC, CC[wC + 5], pC, nC)), wC = kC
          }
          return IC
        }

        function rI(CC, FC) {
          var zC;
          return null === (zC = CC.distribution[FC]) || void 0 === zC ? void 0 : zC.value
        }

        function AI(CC) {
          const FC = [];
          for (let zC = 0; zC + Cw <= CC.length; zC += Cw) FC.push({
            treeX: CC[zC],
            treeZ: CC[zC + 1],
            trunkBase: CC[zC + 2],
            height: CC[zC + 3],
            vineDir: CC[zC + 4],
            treeType: CC[zC + 5]
          });
          return FC
        }
        const oI = 8,
          Cw = 6;
        class Fw {
          constructor(CC, FC, zC, IC, wC, cC) {
            this.methods = CC, this.terrain = FC, this.fill = zC, this.parts = IC, this.live = wC, this.prefabGenerator = cC
          }
          make(CC, FC, zC) {
            if (!sI(CC, FC, zC)) return null;
            const {
              methods: IC,
              parts: wC
            } = this, cC = wC.fixedPointPrefabTracker.fixedPointPrefabsForChunk(CC, zC);
            if (cC.length > nC.x) return null;
            const gC = this.fill.idNow();
            let yC = IC.makeChunk(this.terrain.idNow(), gC, CC, FC, zC, cC, wC.caveFreeCentre(CC, zC));
            if (yC === nC.i) {
              const wC = YI(IC.chunkPrefabs(), this.live, this.prefabGenerator),
                kC = null === wC ? null : this.fill.prefabValues(CC, zC, wC, cC);
              if (null === kC) return null;
              yC = IC.finishChunk(gC, CC, FC, zC, kC)
            }
            const kC = this.fill.specialBlocksOf(yC);
            return null === kC ? null : {
              blocks: this.fill.out(),
              specialBlocks: kC
            }
          }
        }

        function zw(CC, FC, zC, IC) {
          var wC, cC;
          const gC = null === (wC = (0, nC.jb)()) || void 0 === wC ? void 0 : wC.chunk,
            yC = null !== (cC = null === CC || void 0 === CC ? void 0 : CC.placement) && void 0 !== cC ? cC : null;
          return void 0 !== gC && null !== CC && CC.hasSurface && null !== yC && (yC.stages & nC.I) === nC.I && null !== FC && FC.isWhole ? new Fw(gC, CC, FC, zC, yC.live, IC) : null
        }
        var Iw = zC(66864);
        let ww = null;
        class gw {
          constructor(CC, FC, zC, wC, gC, yC, kC, GC, vC, MC, NC) {
            var iC, tC, JC, fC, UC, SC, PC, VC, aC;
            if (this.yn = CC, this.hashChunkContents = vC, this.Jc = NC, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSelector = void 0, this.fixedPointPrefabTracker = void 0, this.noWaterHeightmapGenerator = void 0, this.heightmapPerturb = void 0, this.waterBodyGenerator = void 0, this.needOutsideWaterDist = 15, this.mostRecentlyAccessedChunkColumnPos = [0, 0], this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = void 0, this.chunkFiller = void 0, this.surfaceGenerator = void 0, this.terrainParts = void 0, this.nativeColumnTerrain = void 0, this.nativePlacementLive = void 0, this.nativeChunks = void 0, this.cactusIds = void 0, !ww) {
              const CC = gC ? 1750 : 125;
              ww = new pC.c("chunk columns", CC, 4e4)
            }
            this.chunkColumnInfos = ww.partition(), this.cactusIds = new Set([FC.Cactus.id, FC["Fat Cactus"].id]), this.caveGenerator = new WC(wC, CC, FC, null !== (iC = null === kC || void 0 === kC ? void 0 : kC.uw.dw) && void 0 !== iC ? iC : "Lava");
            const HC = new QF(FC, wC, CC, null !== (tC = null === kC || void 0 === kC ? void 0 : kC.gc) && void 0 !== tC ? tC : [...EF, ...null !== (JC = null === GC || void 0 === GC ? void 0 : GC.tc) && void 0 !== JC ? JC : []]),
              RC = {
                yn: CC,
                blockMetadata: FC,
                worldGenerator: this,
                seed: wC,
                biomeOpts: {
                  oreGenerator: HC
                }
              },
              OC = null !== (fC = null === kC || void 0 === kC ? void 0 : kC.ow) && void 0 !== fC ? fC : null,
              bC = null !== (UC = null === GC || void 0 === GC ? void 0 : GC.buildBiomes) && void 0 !== UC ? UC : null,
              xC = null !== OC ? (0, gF.e)(OC, RC) : null !== bC ? this.buildTerrainBiomes(bC, RC) : (0, gF.i)(RC);
            this.biomeSelector = new gF.b(this, HC, wC, CC, FC, xC), this.treeGenerator = new nI(this, this.biomeSelector, CC, wC, FC), this.fixedPointPrefabTracker = new wF.c(yC, CC), this.prefabGenerator = new rz({
              seed: wC,
              yn: CC,
              blockMetadata: FC,
              itemMetadata: zC,
              typeSettings: {
                [cC.k.SURFACE]: {
                  densitySettings: {
                    [cC.i.MEDIUM]: {
                      minDistanceBetweenPrefabs: 100
                    },
                    [cC.i.HIGH]: {
                      minDistanceBetweenPrefabs: 50
                    },
                    [cC.i.VERY_HIGH]: {
                      minDistanceBetweenPrefabs: 25
                    }
                  }
                },
                [cC.k.UNDERGROUND]: {
                  densitySettings: {
                    [cC.i.MEDIUM]: {
                      minDistanceBetweenPrefabs: 80
                    },
                    [cC.i.HIGH]: null,
                    [cC.i.VERY_HIGH]: null
                  }
                }
              },
              prefabSize: this.prefabSize
            }), this.noWaterHeightmapGenerator = new iI.e((0, iI.f)(wC)), this.heightmapPerturb = new IC.e([{
              amplitude: 1,
              frequency: 1 / 14
            }, {
              amplitude: 5,
              frequency: 1 / 65
            }, {
              amplitude: 20,
              frequency: .004
            }], `${wC}HeightmapPerturb`);
            let ZC = 0;
            for (const {
                amplitude: IC
              }
              of this.heightmapPerturb.customOctaves) ZC += IC;
            this.waterBodyGenerator = new Fz(this.biomeSelector, this.noWaterHeightmapGenerator, wC, CC, ZC, this.needOutsideWaterDist, gC, null === (SC = null === kC || void 0 === kC ? void 0 : kC.Dw) || void 0 === SC || SC), this.caveDecorationGenerator = new OF(FC, CC, wC, null !== (PC = null === kC || void 0 === kC ? void 0 : kC.uw.hw) && void 0 !== PC ? PC : null), this.surfaceGenerator = new uF(CC, this.biomeSelector, wC, FC), this.chunkFiller = new NI(CC, this.biomeSelector, this.treeGenerator, this.prefabGenerator, FC, HC, wC, MC), this.terrainParts = {
              yn: CC,
              biomeSelector: this.biomeSelector,
              caveGenerator: this.caveGenerator,
              fixedPointPrefabTracker: this.fixedPointPrefabTracker,
              closestBiomesForChunk: (CC, FC) => this.getClosestBiomesForChunk(CC, FC),
              heightmapGenerator: (CC, FC, zC) => new iI.d(CC, FC, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator, zC),
              caveFreeCentre: (FC, zC) => (0, Iw.d)(FC, zC, CC, this.Jc)
            };
            const EC = (0, nC.ib)((() => bI(this)), this.caveGenerator.nativeCaves, (() => KF(this)), (() => pz(this)));
            this.nativeColumnTerrain = null === EC ? null : new VI(EC, this.terrainParts), this.nativePlacementLive = null !== (VC = null === EC || void 0 === EC || null === (aC = EC.placement) || void 0 === aC ? void 0 : aC.live) && void 0 !== VC ? VC : null, this.chunkFiller.nativeFill = KI((() => eI(this)), this.prefabGenerator, this.terrainParts.caveFreeCentre), this.nativeChunks = zw(EC, this.chunkFiller.nativeFill, this.terrainParts, this.prefabGenerator)
          }
          setCaveFreeStarts(CC) {
            this.Jc = CC, this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = ww.partition()
          }
          getChunk(CC, FC, zC, IC) {
            try {
              var wC;
              const {
                blocks: cC,
                specialBlocks: gC
              } = null !== (wC = this.nativeChunk(FC, zC, IC)) && void 0 !== wC ? wC : {
                blocks: CC.data,
                ...this.getChunkInternal(CC, FC, zC, IC)
              };
              return {
                hash: this.hashChunkContents(cC, JSON.stringify(gC)),
                specialBlocks: gC
              }
            } catch (cC) {
              return console.log(cC.stack), void console.error(cC.stack)
            }
          }
          getDistToLakeEdge(CC, FC, zC) {
            return this.waterBodyGenerator.getDistToScatteredLakeEdge(CC, FC, zC)
          }
          getOresForChunkColumn(CC, FC) {
            const zC = this.yn,
              IC = Math.floor(CC / zC) * zC,
              wC = Math.floor(FC / zC) * zC,
              cC = Math.floor(zC / 2);
            return this.getClosestBiomesForChunk(IC, wC).getOrGenerate(IC + cC, wC + cC)[0].biome.oreGenerator.getOreBlocksForChunk(IC, wC)
          }
          getGroundColumn(CC, FC) {
            const zC = Math.floor(CC / this.yn) * this.yn,
              IC = Math.floor(FC / this.yn) * this.yn,
              {
                heightmapVals: wC,
                caveHeightmapVals: gC,
                treesForChunk: yC,
                chunkPrefabs: kC,
                surface: GC
              } = this.getInfoForChunkColumn(zC, IC),
              vC = wC.get(CC, FC, cC.d.GroundHeight);
            return {
              Qw: vC,
              hasWater: wC.get(CC, FC, cC.d.WaterHeight) > vC,
              hasCaveOpening: WC.isInCave(CC, vC, FC, gC),
              isOccupied: yC.some((zC => {
                let {
                  treeX: IC,
                  treeZ: wC
                } = zC;
                return IC === CC && wC === FC
              })) || kC.some((zC => {
                let {
                  worldBox: IC
                } = zC;
                return IC.minX <= CC && CC <= IC.maxX && IC.minZ <= FC && FC <= IC.maxZ && IC.Ew > vC
              })) || uF.hasFloraAt(GC, CC - zC, FC - IC, this.cactusIds)
            }
          }
          buildTerrainBiomes(CC, FC) {
            const zC = CC({
              ...FC,
              biomeAt: (CC, FC) => this.biomeSelector.getBiome(CC, FC).biome
            });
            if (0 === zC.length) throw new Error("A world-gen terrain must build at least one biome");
            const IC = new Map;
            for (const {
                biome: cC
              }
              of zC) {
              var wC;
              if ((null !== (wC = IC.get(cC.key)) && void 0 !== wC ? wC : cC) !== cC) throw new Error(`A world-gen terrain built two biomes keyed "${cC.key}"`);
              IC.set(cC.key, cC)
            }
            return [...zC]
          }
          getPrefabLootChests(CC, FC, zC, IC, wC) {
            const cC = new Map;
            for (const kC of this.prefabGenerator.getLootPrefabCentres(CC, FC, zC, IC, this.biomeSelector)) {
              var gC;
              if (void 0 !== wC && kC.prefab.name !== wC) continue;
              const CC = `${Math.floor(kC.x/this.yn)}|${Math.floor(kC.z/this.yn)}`,
                FC = null !== (gC = cC.get(CC)) && void 0 !== gC ? gC : [];
              FC.push(kC), cC.set(CC, FC)
            }
            const yC = [];
            for (const kC of cC.values()) {
              const CC = Math.floor(kC[0].x / this.yn) * this.yn,
                FC = Math.floor(kC[0].z / this.yn) * this.yn,
                {
                  mainBiomes: zC,
                  nearestFixedPrefabInfoForChunk: IC,
                  heightmapVals: wC,
                  caveHeightmapVals: cC
                } = this.getColumnTerrain(CC, FC),
                gC = this.prefabGenerator.getPrefabsForChunk(CC, FC, wC, zC, cC, IC, this.biomeSelector);
              for (const GC of gC) {
                if (!kC.some((CC => CC.x === GC.centreX && CC.z === GC.centreZ && CC.prefab === GC.prefab))) continue;
                const CC = null !== GC.prefab.undergroundYInterval;
                for (const {
                    x: FC,
                    y: zC,
                    z: IC
                  }
                  of GC.chestLocationToQuality.entries()) yC.push({
                  x: FC,
                  y: zC,
                  z: IC,
                  underground: CC,
                  Rw: GC.prefab.name
                })
              }
            }
            return yC
          }
          nativeChunk(CC, FC, zC) {
            return null === this.nativeChunks || void 0 !== this.chunkColumnInfos.get(CC, zC) ? null : this.nativeChunks.make(CC, FC, zC)
          }
          getChunkInternal(CC, FC, zC, IC) {
            return this.chunkFiller.fillChunk(CC, FC, zC, IC, this.getInfoForChunkColumn(FC, IC))
          }
          getInfoForChunkColumn(CC, FC) {
            var zC, IC, wC;
            if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === CC && this.mostRecentlyAccessedChunkColumnPos[1] === FC) return this.mostRecentlyAccessedChunkColumn;
            const cC = this.chunkColumnInfos.get(CC, FC);
            if (cC) return this.mostRecentlyAccessedChunkColumnPos[0] = CC, this.mostRecentlyAccessedChunkColumnPos[1] = FC, this.mostRecentlyAccessedChunkColumn = cC, cC;
            const gC = this.getColumnTerrain(CC, FC),
              {
                mainBiomes: yC,
                nearestFixedPrefabInfoForChunk: kC,
                fixedPointPrefabsForChunk: GC,
                heightmapVals: vC,
                caveHeightmapVals: pC,
                native: nC
              } = gC,
              MC = null !== nC && void 0 !== nC && nC.prefabs && null !== this.nativePlacementLive ? YI(nC.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
              NC = null !== MC && void 0 !== MC ? MC : this.prefabGenerator.getPrefabsForChunk(CC, FC, vC, yC, pC, kC, this.biomeSelector),
              iC = null !== nC && void 0 !== nC && nC.trees ? AI(nC.trees) : this.treeGenerator.getTreesForChunk(CC, FC, vC, yC, pC, NC, kC);
            let tC = null !== (zC = null === nC || void 0 === nC ? void 0 : nC.gc) && void 0 !== zC ? zC : null;
            if (null === tC) {
              tC = yC.biome(CC + Math.floor(this.yn / 2), FC + Math.floor(this.yn / 2)).oreGenerator.getOreBlocksForChunk(CC, FC)
            }
            const JC = null !== (IC = null === nC || void 0 === nC ? void 0 : nC.hw) && void 0 !== IC ? IC : this.caveDecorationGenerator.getDecorationsForChunkColumn(CC, FC, vC, pC),
              fC = gC.biomeInfos(),
              UC = null !== (wC = null === nC || void 0 === nC ? void 0 : nC.surface) && void 0 !== wC ? wC : this.surfaceGenerator.getInfoForChunkColumn(CC, FC, vC, pC, fC, kC),
              SC = {
                biomeInfos: fC,
                heightmapVals: vC.viewJustInnerChunk(),
                caveHeightmapVals: pC.viewJustInnerChunk(),
                treesForChunk: iC,
                chunkPrefabs: NC,
                chunkOres: tC,
                fixedPointPrefabsForChunk: GC,
                caveDecorations: JC,
                surface: UC
              };
            return this.mostRecentlyAccessedChunkColumnPos[0] = CC, this.mostRecentlyAccessedChunkColumnPos[1] = FC, this.mostRecentlyAccessedChunkColumn = SC, this.chunkColumnInfos.set(CC, FC, SC), SC
          }
          getColumnTerrain(CC, FC) {
            var zC, IC;
            return null !== (zC = null === (IC = this.nativeColumnTerrain) || void 0 === IC ? void 0 : IC.make(CC, FC)) && void 0 !== zC ? zC : JI(this.terrainParts, CC, FC)
          }
          getClosestBiomesForChunk(CC, FC) {
            return IC.m.create(this.yn, [CC, FC], this.biomeSelector)
          }
        }
      },
      66864: (CC, FC, zC) => {
        zC.d(FC, {
          d: () => gC,
          g: () => yC
        });
        const IC = 50,
          wC = {
            x: 0,
            z: 0
          };

        function cC(CC) {
          return 1e3 * Math.round((CC - 300) / 1e3) + 300
        }

        function gC(CC, FC, zC, IC) {
          const gC = CC + zC / 2,
            yC = FC + zC / 2,
            kC = Math.max(Math.abs(gC), Math.abs(yC));
          if (null === IC) {
            if (kC < 5e3) return wC;
            const CC = cC(gC),
              FC = cC(yC);
            return Math.max(Math.abs(CC), Math.abs(FC)) > 1e4 ? {
              x: CC,
              z: FC
            } : null
          }
          let GC = wC,
            vC = kC;
          for (const wC of IC) {
            const CC = Math.max(Math.abs(wC.x - gC), Math.abs(wC.z - yC));
            CC < vC && (GC = wC, vC = CC)
          }
          return GC
        }

        function yC(CC, FC, zC) {
          return null !== CC && Math.abs(FC - CC.x) < IC && Math.abs(zC - CC.z) < IC
        }
      },
      66758: (CC, FC, zC) => {
        zC.d(FC, {
          e: () => cC,
          h: () => gC,
          k: () => yC
        });
        var IC = zC(66763),
          wC = zC(66768);

        function cC(CC) {
          return "number" === typeof CC ? CC : null
        }

        function gC(CC) {
          if (!(CC instanceof wC.e) || CC.getOctaves !== wC.e.prototype.getOctaves) return null;
          const FC = [],
            zC = [],
            IC = [],
            gC = CC.customOctaves;
          for (let wC = 0; wC < gC.length; wC++) {
            const yC = cC(gC[wC].amplitude),
              kC = cC(gC[wC].frequency);
            if (null === yC || null === kC) return null;
            FC.push(`${CC.seed}${wC}`), zC.push(yC), IC.push(kC)
          }
          return {
            seeds: FC,
            amplitudes: zC,
            frequencies: IC
          }
        }

        function yC(CC) {
          if (CC.constructor !== IC.c || CC.useJitteredGrid || null !== CC.variableDensitySettings || !CC.useKthClosestPoint || "string" !== typeof CC.seed) return null;
          const FC = cC(CC.gridSize - (CC.customCellGap || CC.minDist)),
            zC = cC(CC.gridSize),
            wC = cC(CC.minDist);
          return null === FC || null === zC || null === wC ? null : {
            seed: CC.seed,
            gridSize: zC,
            minDistance: wC,
            shapeSize: FC
          }
        }
      },
      66755: (CC, FC, zC) => {
        zC.d(FC, {
          c: () => gC,
          g: () => GC,
          k: () => pC,
          n: () => nC,
          p: () => MC
        });
        var IC = zC(66758);
        const wC = ["dustFlats", "scorchedMesa", "shatteredHighlands", "ruinFields", "saltFlats", "survivorGrove"],
          cC = ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore", "Dead Bush", "Dry Fat Cactus", "Bone Block", "Grass", "Tall Grass", "Tall Grass|Top"],
          gC = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"],
          yC = 65535;

        function kC(CC) {
          return Number.isInteger(CC) && CC >= 0 && CC <= yC
        }

        function GC(CC) {
          return null !== CC.wastelandTables()
        }

        function vC(CC) {
          const FC = [];
          for (const zC of CC) {
            const CC = (0, IC.h)(zC);
            if (null === CC) return null;
            FC.push(CC)
          }
          return FC
        }

        function pC(CC, FC) {
          const zC = wC.indexOf(FC.look),
            cC = vC(FC.heights),
            {
              lowsoilBlockType: gC,
              strataDepth: yC
            } = CC,
            GC = (0, IC.e)(FC.canyonCut),
            pC = (0, IC.e)(FC.outcropChance);
          return -1 !== zC && null !== cC && null !== GC && null !== pC && kC(gC) && kC(yC) ? {
            look: zC,
            heights: cC,
            canyonCut: GC,
            outcropChance: pC,
            lowsoil: gC,
            strataDepth: yC
          } : null
        }

        function nC(CC) {
          let {
            floraSalt: FC,
            floraChances: zC,
            outcropChance: wC
          } = CC;
          const cC = gC.map((CC => {
            var FC;
            return null !== (FC = zC[CC]) && void 0 !== FC ? FC : 0
          }));
          return [FC, wC, ...cC].map(IC.e).includes(null) ? null : {
            salt: 0 | FC,
            chances: cC,
            outcropChance: wC
          }
        }

        function MC(CC, FC) {
          const zC = vC([CC.globalHeight, CC.canyon, CC.canyonWarp, CC.canyonMask, CC.patch, CC.fine]),
            wC = cC.map((CC => {
              var zC;
              return null === (zC = FC[CC]) || void 0 === zC ? void 0 : zC.id
            }));
          if (null === (0, IC.e)(CC.salt) || null === zC || !wC.every(kC)) return null;
          const [gC, yC, GC, pC, nC, MC] = zC;
          return {
            salt: 0 | CC.salt,
            globalHeight: gC,
            canyon: yC,
            canyonWarp: GC,
            canyonMask: pC,
            patch: nC,
            fine: MC,
            blocks: wC
          }
        }
      },
      66770: (CC, FC, zC) => {
        zC.d(FC, {
          B: () => nC,
          E: () => pC,
          I: () => vC,
          M: () => yC,
          O: () => kC,
          P: () => GC,
          R: () => cC,
          U: () => wC,
          X: () => gC,
          Y: () => OC,
          ab: () => EC,
          e: () => VC,
          eb: () => HC,
          i: () => JC,
          ib: () => xC,
          jb: () => WC,
          k: () => iC,
          kb: () => PC,
          m: () => UC,
          n: () => tC,
          p: () => fC,
          r: () => MC,
          t: () => NC,
          x: () => IC
        });
        const IC = 16,
          wC = 1,
          cC = 2,
          gC = 4,
          yC = wC | cC | gC,
          kC = 8,
          GC = 16,
          vC = kC | GC,
          pC = !0,
          nC = !0,
          MC = 1,
          NC = 2,
          iC = 4,
          tC = 5,
          JC = 6,
          fC = 8,
          UC = (1 << fC) - 1;
        let SC = null;

        function PC(CC, FC) {
          const zC = SC;
          SC = CC;
          try {
            return FC()
          } finally {
            SC = zC
          }
        }

        function WC() {
          return SC
        }
        class VC {
          constructor(CC, FC) {
            this.backend = CC, this.add = FC, this.id = 0, this.generation = 0, this.register()
          }
          idNow() {
            return this.generation !== this.backend.generation.value && this.register(), this.id
          }
          register() {
            const CC = this.backend.generation.value;
            this.id = this.add(), this.generation = CC
          }
        }
        class aC {
          constructor(CC, FC, zC, IC, wC) {
            this.backend = CC, this.registration = void 0, this.registration = new VC(CC, (() => void 0 === wC ? CC.addOctaves(FC, zC, IC) : CC.addThreshold(FC, zC, IC, wC.remaining, wC.low, wC.high)))
          }
          getOctaves(CC, FC) {
            return this.backend.octaves(this.registration.idNow(), CC, FC)
          }
        }

        function HC(CC, FC, zC) {
          const IC = SC;
          if (null === IC) return null;
          const wC = FC.map(((FC, zC) => `${CC}${zC}`)),
            cC = FC.map((CC => {
              let {
                amplitude: FC
              } = CC;
              return FC
            })),
            gC = FC.map((CC => {
              let {
                frequency: FC
              } = CC;
              return FC
            }));
          return new aC(IC, wC, cC, gC, zC)
        }
        class RC {
          constructor(CC, FC) {
            this.backend = CC, this.registration = void 0, this.registration = new VC(CC, (() => CC.addCaves(FC)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(CC, FC, zC) {
            return this.backend.cavesChunk(this.registration.idNow(), CC, FC, zC)
          }
          column(CC, FC, zC, IC) {
            return this.backend.cavesColumn(this.registration.idNow(), CC, FC, zC, IC)
          }
        }

        function OC(CC) {
          return null === SC ? null : new RC(SC, CC)
        }
        class bC {
          constructor(CC, FC, zC, IC, wC) {
            this.backend = CC, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== IC, this.placement = wC, this.registration = new VC(CC, (() => CC.addTerrain(FC, null === zC ? null : zC.idNow(), IC, null === wC ? null : wC.spec)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(CC, FC, zC, IC) {
            return this.backend.terrainChunk(this.registration.idNow(), CC, FC, zC, IC)
          }
          column(CC, FC, zC, IC, wC, cC) {
            return this.backend.terrainColumn(this.registration.idNow(), CC, FC, zC, IC, wC, cC)
          }
          surface(CC, FC, zC) {
            return this.backend.terrainSurface(this.registration.idNow(), CC, FC, zC)
          }
        }

        function xC(CC, FC, zC, IC) {
          const wC = SC;
          if (null === wC) return null;
          const cC = CC();
          return null === cC ? null : new bC(wC, cC, FC, null === FC ? null : zC(), null === FC ? null : IC())
        }
        class ZC {
          constructor(CC, FC) {
            this.backend = CC, this.registration = void 0, this.registration = new VC(CC, (() => CC.addLoot(FC)))
          }
          chest(CC, FC, zC, IC) {
            return this.backend.lootChest(this.registration.idNow(), CC, FC, zC, IC)
          }
        }

        function EC(CC) {
          const FC = SC;
          if (null === FC) return null;
          const zC = CC();
          return null === zC ? null : new ZC(FC, zC)
        }
      },
      66768: (CC, FC, zC) => {
        zC.d(FC, {
          b: () => lC,
          c: () => xC,
          e: () => OC,
          h: () => bC,
          i: () => uC,
          j: () => BC,
          m: () => DC,
          n: () => aC,
          o: () => VC,
          r: () => RC,
          v: () => UC,
          x: () => HC,
          A: () => WC,
          C: () => PC
        });
        var IC = zC(66734),
          wC = zC.n(IC);
        const cC = .5 * (Math.sqrt(3) - 1),
          gC = (3 - Math.sqrt(3)) / 6,
          yC = 1 / 3,
          kC = 1 / 6,
          GC = (Math.sqrt(5) - 1) / 4,
          vC = (5 - Math.sqrt(5)) / 20,
          pC = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
          nC = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
        const MC = class {
          constructor() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
            const FC = "function" == typeof CC ? CC : iC(CC);
            this.p = NC(FC), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
            for (let zC = 0; zC < 512; zC++) this.perm[zC] = this.p[255 & zC], this.permMod12[zC] = this.perm[zC] % 12
          }
          noise2D(CC, FC) {
            const zC = this.permMod12,
              IC = this.perm;
            let wC = 0,
              yC = 0,
              kC = 0;
            const GC = (CC + FC) * cC,
              vC = Math.floor(CC + GC),
              nC = Math.floor(FC + GC),
              MC = (vC + nC) * gC,
              NC = CC - (vC - MC),
              iC = FC - (nC - MC);
            let tC, JC;
            NC > iC ? (tC = 1, JC = 0) : (tC = 0, JC = 1);
            const fC = NC - tC + gC,
              UC = iC - JC + gC,
              SC = NC - 1 + 2 * gC,
              PC = iC - 1 + 2 * gC,
              WC = 255 & vC,
              VC = 255 & nC;
            let aC = .5 - NC * NC - iC * iC;
            if (aC >= 0) {
              const CC = 3 * zC[WC + IC[VC]];
              aC *= aC, wC = aC * aC * (pC[CC] * NC + pC[CC + 1] * iC)
            }
            let HC = .5 - fC * fC - UC * UC;
            if (HC >= 0) {
              const CC = 3 * zC[WC + tC + IC[VC + JC]];
              HC *= HC, yC = HC * HC * (pC[CC] * fC + pC[CC + 1] * UC)
            }
            let RC = .5 - SC * SC - PC * PC;
            if (RC >= 0) {
              const CC = 3 * zC[WC + 1 + IC[VC + 1]];
              RC *= RC, kC = RC * RC * (pC[CC] * SC + pC[CC + 1] * PC)
            }
            return 70 * (wC + yC + kC)
          }
          noise3D(CC, FC, zC) {
            const IC = this.permMod12,
              wC = this.perm;
            let cC, gC, GC, vC;
            const nC = (CC + FC + zC) * yC,
              MC = Math.floor(CC + nC),
              NC = Math.floor(FC + nC),
              iC = Math.floor(zC + nC),
              tC = (MC + NC + iC) * kC,
              JC = CC - (MC - tC),
              fC = FC - (NC - tC),
              UC = zC - (iC - tC);
            let SC, PC, WC, VC, aC, HC;
            JC >= fC ? fC >= UC ? (SC = 1, PC = 0, WC = 0, VC = 1, aC = 1, HC = 0) : JC >= UC ? (SC = 1, PC = 0, WC = 0, VC = 1, aC = 0, HC = 1) : (SC = 0, PC = 0, WC = 1, VC = 1, aC = 0, HC = 1) : fC < UC ? (SC = 0, PC = 0, WC = 1, VC = 0, aC = 1, HC = 1) : JC < UC ? (SC = 0, PC = 1, WC = 0, VC = 0, aC = 1, HC = 1) : (SC = 0, PC = 1, WC = 0, VC = 1, aC = 1, HC = 0);
            const RC = JC - SC + kC,
              OC = fC - PC + kC,
              bC = UC - WC + kC,
              xC = JC - VC + 2 * kC,
              ZC = fC - aC + 2 * kC,
              EC = UC - HC + 2 * kC,
              QC = JC - 1 + .5,
              DC = fC - 1 + .5,
              uC = UC - 1 + .5,
              qC = 255 & MC,
              dC = 255 & NC,
              hC = 255 & iC;
            let TC = .6 - JC * JC - fC * fC - UC * UC;
            if (TC < 0) cC = 0;
            else {
              const CC = 3 * IC[qC + wC[dC + wC[hC]]];
              TC *= TC, cC = TC * TC * (pC[CC] * JC + pC[CC + 1] * fC + pC[CC + 2] * UC)
            }
            let BC = .6 - RC * RC - OC * OC - bC * bC;
            if (BC < 0) gC = 0;
            else {
              const CC = 3 * IC[qC + SC + wC[dC + PC + wC[hC + WC]]];
              BC *= BC, gC = BC * BC * (pC[CC] * RC + pC[CC + 1] * OC + pC[CC + 2] * bC)
            }
            let XC = .6 - xC * xC - ZC * ZC - EC * EC;
            if (XC < 0) GC = 0;
            else {
              const CC = 3 * IC[qC + VC + wC[dC + aC + wC[hC + HC]]];
              XC *= XC, GC = XC * XC * (pC[CC] * xC + pC[CC + 1] * ZC + pC[CC + 2] * EC)
            }
            let mC = .6 - QC * QC - DC * DC - uC * uC;
            if (mC < 0) vC = 0;
            else {
              const CC = 3 * IC[qC + 1 + wC[dC + 1 + wC[hC + 1]]];
              mC *= mC, vC = mC * mC * (pC[CC] * QC + pC[CC + 1] * DC + pC[CC + 2] * uC)
            }
            return 32 * (cC + gC + GC + vC)
          }
          noise4D(CC, FC, zC, IC) {
            const wC = this.perm;
            let cC, gC, yC, kC, pC;
            const MC = (CC + FC + zC + IC) * GC,
              NC = Math.floor(CC + MC),
              iC = Math.floor(FC + MC),
              tC = Math.floor(zC + MC),
              JC = Math.floor(IC + MC),
              fC = (NC + iC + tC + JC) * vC,
              UC = CC - (NC - fC),
              SC = FC - (iC - fC),
              PC = zC - (tC - fC),
              WC = IC - (JC - fC);
            let VC = 0,
              aC = 0,
              HC = 0,
              RC = 0;
            UC > SC ? VC++ : aC++, UC > PC ? VC++ : HC++, UC > WC ? VC++ : RC++, SC > PC ? aC++ : HC++, SC > WC ? aC++ : RC++, PC > WC ? HC++ : RC++;
            const OC = VC >= 3 ? 1 : 0,
              bC = aC >= 3 ? 1 : 0,
              xC = HC >= 3 ? 1 : 0,
              ZC = RC >= 3 ? 1 : 0,
              EC = VC >= 2 ? 1 : 0,
              QC = aC >= 2 ? 1 : 0,
              DC = HC >= 2 ? 1 : 0,
              uC = RC >= 2 ? 1 : 0,
              qC = VC >= 1 ? 1 : 0,
              dC = aC >= 1 ? 1 : 0,
              hC = HC >= 1 ? 1 : 0,
              TC = RC >= 1 ? 1 : 0,
              BC = UC - OC + vC,
              XC = SC - bC + vC,
              mC = PC - xC + vC,
              LC = WC - ZC + vC,
              lC = UC - EC + 2 * vC,
              eC = SC - QC + 2 * vC,
              sC = PC - DC + 2 * vC,
              jC = WC - uC + 2 * vC,
              KC = UC - qC + 3 * vC,
              YC = SC - dC + 3 * vC,
              rC = PC - hC + 3 * vC,
              AC = WC - TC + 3 * vC,
              oC = UC - 1 + 4 * vC,
              CF = SC - 1 + 4 * vC,
              FF = PC - 1 + 4 * vC,
              zF = WC - 1 + 4 * vC,
              IF = 255 & NC,
              wF = 255 & iC,
              cF = 255 & tC,
              gF = 255 & JC;
            let yF = .6 - UC * UC - SC * SC - PC * PC - WC * WC;
            if (yF < 0) cC = 0;
            else {
              const CC = wC[IF + wC[wF + wC[cF + wC[gF]]]] % 32 * 4;
              yF *= yF, cC = yF * yF * (nC[CC] * UC + nC[CC + 1] * SC + nC[CC + 2] * PC + nC[CC + 3] * WC)
            }
            let kF = .6 - BC * BC - XC * XC - mC * mC - LC * LC;
            if (kF < 0) gC = 0;
            else {
              const CC = wC[IF + OC + wC[wF + bC + wC[cF + xC + wC[gF + ZC]]]] % 32 * 4;
              kF *= kF, gC = kF * kF * (nC[CC] * BC + nC[CC + 1] * XC + nC[CC + 2] * mC + nC[CC + 3] * LC)
            }
            let GF = .6 - lC * lC - eC * eC - sC * sC - jC * jC;
            if (GF < 0) yC = 0;
            else {
              const CC = wC[IF + EC + wC[wF + QC + wC[cF + DC + wC[gF + uC]]]] % 32 * 4;
              GF *= GF, yC = GF * GF * (nC[CC] * lC + nC[CC + 1] * eC + nC[CC + 2] * sC + nC[CC + 3] * jC)
            }
            let vF = .6 - KC * KC - YC * YC - rC * rC - AC * AC;
            if (vF < 0) kC = 0;
            else {
              const CC = wC[IF + qC + wC[wF + dC + wC[cF + hC + wC[gF + TC]]]] % 32 * 4;
              vF *= vF, kC = vF * vF * (nC[CC] * KC + nC[CC + 1] * YC + nC[CC + 2] * rC + nC[CC + 3] * AC)
            }
            let pF = .6 - oC * oC - CF * CF - FF * FF - zF * zF;
            if (pF < 0) pC = 0;
            else {
              const CC = wC[IF + 1 + wC[wF + 1 + wC[cF + 1 + wC[gF + 1]]]] % 32 * 4;
              pF *= pF, pC = pF * pF * (nC[CC] * oC + nC[CC + 1] * CF + nC[CC + 2] * FF + nC[CC + 3] * zF)
            }
            return 27 * (cC + gC + yC + kC + pC)
          }
        };

        function NC(CC) {
          const FC = new Uint8Array(256);
          for (let zC = 0; zC < 256; zC++) FC[zC] = zC;
          for (let zC = 0; zC < 255; zC++) {
            const IC = zC + ~~(CC() * (256 - zC)),
              wC = FC[zC];
            FC[zC] = FC[IC], FC[IC] = wC
          }
          return FC
        }

        function iC(CC) {
          let FC = 0,
            zC = 0,
            IC = 0,
            wC = 1;
          const cC = tC();
          return FC = cC(" "), zC = cC(" "), IC = cC(" "), FC -= cC(CC), FC < 0 && (FC += 1), zC -= cC(CC), zC < 0 && (zC += 1), IC -= cC(CC), IC < 0 && (IC += 1),
            function() {
              const CC = 2091639 * FC + 2.3283064365386963e-10 * wC;
              return FC = zC, zC = IC, IC = CC - (wC = 0 | CC)
            }
        }

        function tC() {
          let CC = 4022871197;
          return function(FC) {
            FC = FC.toString();
            for (let zC = 0; zC < FC.length; zC++) {
              CC += FC.charCodeAt(zC);
              let IC = .02519603282416938 * CC;
              CC = IC >>> 0, IC -= CC, IC *= CC, CC = IC >>> 0, IC -= CC, CC += 4294967296 * IC
            }
            return 2.3283064365386963e-10 * (CC >>> 0)
          }
        }
        var JC = zC(66753),
          fC = zC(66770);

        function UC(CC, FC, zC) {
          return Math.abs(CC[0] - FC) + Math.abs(CC[1] - zC)
        }

        function SC(CC, FC) {
          const zC = CC[0] - FC[0],
            IC = CC[1] - FC[1];
          return zC * zC + IC * IC
        }

        function PC(CC, FC, zC) {
          const IC = CC[0] - FC,
            wC = CC[1] - zC;
          return IC * IC + wC * wC
        }

        function WC(CC, FC, zC) {
          const IC = CC[0] - FC,
            wC = CC[1] - zC;
          return Math.sqrt(IC * IC + wC * wC)
        }

        function VC(CC, FC, zC) {
          const IC = SC(FC, zC),
            wC = ((CC[0] - FC[0]) * (zC[0] - FC[0]) + (CC[1] - FC[1]) * (zC[1] - FC[1])) / IC;
          let cC, gC, yC;
          return wC < 0 ? (cC = FC[0], gC = FC[1], yC = 0) : wC > 1 ? (cC = zC[0], gC = zC[1], yC = 1) : (cC = FC[0] + wC * (zC[0] - FC[0]), gC = FC[1] + wC * (zC[1] - FC[1]), yC = wC), {
            Sk: WC(CC, cC, gC),
            fracAlong: yC,
            lineSegmentLength: Math.sqrt(IC)
          }
        }

        function aC(CC, FC, zC) {
          const IC = SC(FC, zC),
            wC = ((CC[0] - FC[0]) * (zC[0] - FC[0]) + (CC[1] - FC[1]) * (zC[1] - FC[1])) / IC;
          return WC(CC, FC[0] + wC * (zC[0] - FC[0]), FC[1] + wC * (zC[1] - FC[1]))
        }

        function HC(CC) {
          if (Math.abs(CC[0]) < 1e-4) CC[0] = 0, CC[1] = 1;
          else {
            const FC = Math.sqrt(CC[0] * CC[0] + CC[1] * CC[1]);
            CC[0] = CC[0] / FC, CC[1] = CC[1] / FC
          }
        }

        function RC(CC) {
          let FC = 0;
          for (const {
              amplitude: zC
            }
            of CC.customOctaves) FC += zC;
          return FC
        }
        class OC {
          constructor(CC, FC) {
            if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== FC, "Seed must be defined"), this.customOctaves = CC, this.seed = FC, this.native = (0, fC.eb)(FC, CC), null === this.native)
              for (let zC = 0; zC < CC.length; zC++) this._simplexes.push(new MC(`${FC}${zC}`))
          }
          maxMagnitude() {
            let CC = 1;
            for (const {
                amplitude: FC
              }
              of this.customOctaves) CC += Math.abs(FC);
            return CC
          }
          getOctaves(CC, FC) {
            if (null !== this.native) return this.native.getOctaves(CC, FC);
            let zC = 0;
            for (let IC = 0; IC < this.customOctaves.length; IC++) {
              const {
                amplitude: wC,
                frequency: cC
              } = this.customOctaves[IC];
              zC += this._simplexes[IC].noise2D(CC * cC, FC * cC) * wC
            }
            return zC
          }
        }
        class bC {
          constructor(CC, FC, zC) {
            this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== zC, "Seed must be defined"), this.customOctaves = CC, this.threshold = FC, this.remainingAmplitudes = new Array(CC.length);
            let IC = 0;
            for (let wC = this.remainingAmplitudes.length - 1; wC >= 0; wC--) IC += this.customOctaves[wC].amplitude, this.remainingAmplitudes[wC] = IC;
            if (this.native = (0, fC.eb)(zC, CC, {
                remaining: this.remainingAmplitudes,
                low: FC.low,
                high: FC.high
              }), null === this.native)
              for (let wC = 0; wC < CC.length; wC++) this._simplexes.push(new MC(`${zC}${wC}`))
          }
          getOctaves(CC, FC) {
            if (null !== this.native) return this.native.getOctaves(CC, FC);
            let zC = 0;
            for (let IC = 0; IC < this.customOctaves.length; IC++) {
              if (zC - this.remainingAmplitudes[IC] > this.threshold.high || zC + this.remainingAmplitudes[IC] < this.threshold.low) return JC.b;
              const {
                amplitude: wC,
                frequency: cC
              } = this.customOctaves[IC];
              zC += this._simplexes[IC].noise2D(CC * cC, FC * cC) * wC
            }
            return zC
          }
        }
        class xC {
          constructor(CC, FC) {
            let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(CC * CC);
            this.chunkBottomLeft = FC, this.array = void 0, this.array = wC()(zC, [CC, CC])
          }
          set(CC, FC, zC) {
            this.array.set(CC - this.chunkBottomLeft[0], FC - this.chunkBottomLeft[1], zC)
          }
          get(CC, FC) {
            return this.array.get(CC - this.chunkBottomLeft[0], FC - this.chunkBottomLeft[1])
          }
          int16DataAt(CC, FC) {
            return this.chunkBottomLeft[0] === CC && this.chunkBottomLeft[1] === FC ? this.array.data : null
          }
        }
        class ZC {
          constructor(CC, FC, zC, IC) {
            let cC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(CC * CC * zC * IC);
            if (this.chunkBottomLeft = FC, this.chunkTopRight = void 0, this.array = void 0, cC.length !== CC * CC * zC * IC) throw new Error(`Int16FourDArray data holds ${cC.length} values, not ${CC*CC*zC*IC}`);
            this.chunkTopRight = [this.chunkBottomLeft[0] + CC - 1, this.chunkBottomLeft[1] + CC - 1], this.array = wC()(cC, [CC, CC, zC, IC])
          }
          isInBounds(CC, FC) {
            return CC >= this.chunkBottomLeft[0] && CC <= this.chunkTopRight[0] && FC >= this.chunkBottomLeft[1] && FC <= this.chunkTopRight[1]
          }
          set(CC, FC, zC, IC, wC) {
            this.array.set(CC - this.chunkBottomLeft[0], FC - this.chunkBottomLeft[1], zC, IC, wC)
          }
          get(CC, FC, zC, IC) {
            return this.array.get(CC - this.chunkBottomLeft[0], FC - this.chunkBottomLeft[1], zC, IC)
          }
          int16DataAt(CC, FC) {
            return this.chunkBottomLeft[0] === CC && this.chunkBottomLeft[1] === FC ? this.array.data : null
          }
          fill(CC) {
            for (let FC = 0; FC < this.array.shape[0]; FC++)
              for (let zC = 0; zC < this.array.shape[1]; zC++)
                for (let IC = 0; IC < this.array.shape[2]; IC++)
                  for (let wC = 0; wC < this.array.shape[3]; wC++) this.array.set(FC, zC, IC, wC, CC)
          }
        }
        class EC {
          constructor(CC, FC, zC) {
            let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(CC * CC * zC);
            this.chunkBottomLeft = FC, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + CC - 1, this.chunkBottomLeft[1] + CC - 1], this.array = wC()(IC, [CC, CC, zC])
          }
          isInBounds(CC, FC) {
            return CC >= this.chunkBottomLeft[0] && CC <= this.chunkTopRight[0] && FC >= this.chunkBottomLeft[1] && FC <= this.chunkTopRight[1]
          }
          set(CC, FC, zC, IC) {
            this.array.set(CC - this.chunkBottomLeft[0], FC - this.chunkBottomLeft[1], zC, IC)
          }
          get(CC, FC, zC) {
            return this.array.get(CC - this.chunkBottomLeft[0], FC - this.chunkBottomLeft[1], zC)
          }
          int16DataAt(CC, FC) {
            return this.chunkBottomLeft[0] === CC && this.chunkBottomLeft[1] === FC ? this.array.data : null
          }
        }
        class QC {
          constructor(CC, FC) {
            let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.chunkBottomLeft = FC, this.needOutsideChunkDist = zC, this.chunkTopRight = void 0, this.array = void 0;
            const IC = CC + 2 * zC,
              cC = new Array(IC * IC);
            this.chunkTopRight = [this.chunkBottomLeft[0] + CC - 1, this.chunkBottomLeft[1] + CC - 1], this.array = wC()(cC, [IC, IC])
          }
          isInBounds(CC, FC) {
            return CC >= this.chunkBottomLeft[0] && CC <= this.chunkTopRight[0] && FC >= this.chunkBottomLeft[1] && FC <= this.chunkTopRight[1]
          }
          set(CC, FC, zC) {
            this.array.set(CC - this.chunkBottomLeft[0] + this.needOutsideChunkDist, FC - this.chunkBottomLeft[1] + this.needOutsideChunkDist, zC)
          }
          get(CC, FC) {
            return this.array.get(CC - this.chunkBottomLeft[0] + this.needOutsideChunkDist, FC - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
          }
        }
        class DC {
          constructor(CC, FC) {
            this.innerContiguousArray = CC, this.generator = FC, this.outerSparseArray = []
          }
          static create(CC, FC, zC) {
            const IC = new QC(CC, FC);
            for (let wC = FC[0]; wC < FC[0] + CC; wC++)
              for (let cC = FC[1]; cC < FC[1] + CC; cC++) {
                const CC = zC.generate(wC, cC);
                IC.set(wC, cC, CC)
              }
            return new DC(IC, zC)
          }
          getOrGenerate(CC, FC) {
            var zC;
            if (this.innerContiguousArray.isInBounds(CC, FC)) return this.innerContiguousArray.get(CC, FC);
            let IC = null === (zC = this.outerSparseArray[CC]) || void 0 === zC ? void 0 : zC[FC];
            return void 0 !== IC || (IC = this.generator.generate(CC, FC), this.outerSparseArray[CC] || (this.outerSparseArray[CC] = []), this.outerSparseArray[CC][FC] = IC), IC
          }
        }
        class uC {
          constructor(CC) {
            this.generator = CC, this.cache = new Map
          }
          getOrGenerate(CC, FC) {
            let zC = this.cache.get(CC);
            if (void 0 !== zC) {
              const CC = zC.get(FC);
              if (void 0 !== CC) return CC
            } else zC = new Map, this.cache.set(CC, zC);
            const IC = this.generator.generate(CC, FC);
            return zC.set(FC, IC), IC
          }
        }
        class qC {
          constructor() {
            this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
          }
          get(CC, FC) {
            if (CC !== this.lastX || FC !== this.lastZ) {
              var zC;
              const IC = null === (zC = this.columns[CC]) || void 0 === zC ? void 0 : zC[FC];
              if (void 0 === IC) return;
              this.keep(CC, FC, IC)
            }
            return this.lastColumn
          }
          getOrCreate(CC, FC) {
            return CC === this.lastX && FC === this.lastZ || this.keep(CC, FC, (this.columns[CC] ??= [])[FC] ??= []), this.lastColumn
          }
          keep(CC, FC, zC) {
            this.lastX = CC, this.lastZ = FC, this.lastColumn = zC
          }
        }
        class dC {
          constructor() {
            this.columns = new qC
          }
          get(CC, FC, zC) {
            var IC;
            return null === (IC = this.columns.get(CC, FC)) || void 0 === IC ? void 0 : IC[zC]
          }
          set(CC, FC, zC, IC) {
            this.columns.getOrCreate(CC, FC)[zC] = IC
          }
        }
        class hC {
          constructor(CC, FC) {
            this.outerSparseArray = CC, this.innerContiguousArray = FC
          }
          get(CC, FC, zC) {
            if (this.innerContiguousArray.isInBounds(CC, FC)) return this.innerContiguousArray.get(CC, FC, zC);
            const IC = this.outerSparseArray.get(CC, FC, zC);
            if (void 0 === IC) throw new Error(`Number not found for x=${CC}, z=${FC}, thirdIndex=${zC}`);
            return IC
          }
          int16DataAt(CC, FC) {
            return this.innerContiguousArray.int16DataAt(CC, FC)
          }
        }
        const TC = new class {
          get(CC, FC, zC) {}
        };
        class BC {
          constructor(CC, FC) {
            this.innerContiguousArray = CC, this.generator = FC, this.outerSparseArray = new dC
          }
          static create(CC, FC, zC, IC) {
            const wC = new EC(CC, FC, zC);
            for (let cC = FC[0]; cC < FC[0] + CC; cC++)
              for (let zC = FC[1]; zC < FC[1] + CC; zC++) IC.generateAndSet(cC, zC, wC);
            return new BC(wC, IC)
          }
          static fromInner(CC, FC, zC, IC, wC) {
            return new BC(new EC(FC, zC, IC, CC), wC)
          }
          getOrGenerate(CC, FC, zC) {
            if (this.innerContiguousArray.isInBounds(CC, FC)) return this.innerContiguousArray.get(CC, FC, zC);
            {
              const IC = this.outerSparseArray.get(CC, FC, zC);
              if (void 0 !== IC) return IC
            }
            return this.generator.generateAndSet(CC, FC, this.outerSparseArray), this.outerSparseArray.get(CC, FC, zC)
          }
          viewJustInnerChunk() {
            return new hC(TC, this.innerContiguousArray)
          }
        }
        class XC {
          constructor() {
            this.columns = new qC
          }
          get(CC, FC, zC, IC) {
            var wC, cC;
            return null === (wC = this.columns.get(CC, FC)) || void 0 === wC || null === (cC = wC[zC]) || void 0 === cC ? void 0 : cC[IC]
          }
          set(CC, FC, zC, IC, wC) {
            const cC = this.columns.getOrCreate(CC, FC);
            cC[zC] || (cC[zC] = []), cC[zC][IC] = wC
          }
        }
        class mC {
          constructor(CC, FC) {
            this.outerSparseArray = CC, this.innerContiguousArray = FC
          }
          get(CC, FC, zC, IC) {
            if (this.innerContiguousArray.isInBounds(CC, FC)) return this.innerContiguousArray.get(CC, FC, zC, IC);
            const wC = this.outerSparseArray.get(CC, FC, zC, IC);
            if (void 0 === wC) throw new Error(`Number not found for x=${CC}, z=${FC}, thirdIndex=${zC}, fourthIndex=${IC}`);
            return wC
          }
          int16DataAt(CC, FC) {
            return this.innerContiguousArray.int16DataAt(CC, FC)
          }
        }
        const LC = new class {
          get(CC, FC, zC, IC) {}
        };
        class lC {
          constructor(CC, FC) {
            this.innerContiguousArray = CC, this.generator = FC, this.outerSparseArray = new XC
          }
          static create(CC, FC, zC, IC, wC) {
            const cC = new ZC(CC, FC, zC, IC);
            for (let gC = FC[0]; gC < FC[0] + CC; gC++)
              for (let zC = FC[1]; zC < FC[1] + CC; zC++) wC.generateAndSet(gC, zC, cC);
            return new lC(cC, wC)
          }
          static fromInner(CC, FC, zC, IC, wC, cC) {
            const gC = new ZC(FC, zC, IC, wC, CC);
            return new lC(gC, cC)
          }
          getOrGenerate(CC, FC, zC, IC) {
            if (this.innerContiguousArray.isInBounds(CC, FC)) return this.innerContiguousArray.get(CC, FC, zC, IC);
            {
              const wC = this.outerSparseArray.get(CC, FC, zC, IC);
              if (void 0 !== wC) return wC
            }
            return this.generator.generateAndSet(CC, FC, this.outerSparseArray), this.outerSparseArray.get(CC, FC, zC, IC)
          }
          viewJustInnerChunk() {
            return new mC(LC, this.innerContiguousArray)
          }
        }
      },
      66753: (CC, FC, zC) => {
        zC.d(FC, {
          b: () => kC,
          c: () => gC,
          e: () => GC,
          f: () => cC,
          h: () => yC,
          j: () => wC,
          k: () => IC
        });
        const IC = {
            seaLevel: 0,
            bedrockLevel: -100
          },
          wC = -1e4,
          cC = 1e4,
          gC = 15,
          yC = -1e4,
          kC = -1e4,
          GC = 2
      },
      66832: (CC, FC, zC) => {
        zC.d(FC, {
          c: () => wC,
          d: () => IC,
          h: () => kC,
          i: () => yC,
          k: () => gC,
          o: () => cC
        });
        let IC = function(CC) {
            return CC[CC.GroundHeight = 0] = "GroundHeight", CC[CC.WaterHeight = 1] = "WaterHeight", CC[CC.CavesAllowedBelowY = 2] = "CavesAllowedBelowY", CC[CC.IsLake = 3] = "IsLake", CC[CC.NumFields = 4] = "NumFields", CC
          }({}),
          wC = function(CC) {
            return CC[CC.FloorY = 0] = "FloorY", CC[CC.CeilingY = 1] = "CeilingY", CC[CC.NumFields = 2] = "NumFields", CC
          }({});
        const cC = ["Cave Golem", "Draugr Zombie", "Draugr Skeleton", "Frost Golem", "Frost Zombie", "Frost Skeleton", "Draugr Knight", "Draugr Huntress", "Magma Golem"];
        let gC = function(CC) {
            return CC[CC.SURFACE = 0] = "SURFACE", CC[CC.UNDERGROUND = 1] = "UNDERGROUND", CC
          }({}),
          yC = function(CC) {
            return CC[CC.HIGH = 0] = "HIGH", CC[CC.MEDIUM = 1] = "MEDIUM", CC[CC.VERY_HIGH = 2] = "VERY_HIGH", CC
          }({}),
          kC = function(CC) {
            return CC[CC.DistanceToNearestFixedPrefab = 0] = "DistanceToNearestFixedPrefab", CC[CC.HeightOfNearestFixedPrefab = 1] = "HeightOfNearestFixedPrefab", CC[CC.NumFields = 2] = "NumFields", CC
          }({})
      },
      4837: (CC, FC, zC) => {
        zC.d(FC, {
          b: () => kC,
          f: () => cC,
          g: () => IC,
          i: () => yC,
          k: () => gC,
          n: () => wC
        });
        class IC {
          constructor(CC) {
            this.a = void 0, this.reseed(CC)
          }
          reseed(CC) {
            let FC = 2166136261;
            for (let zC = 0; zC < CC.length; zC++) FC = Math.imul(FC ^ CC.charCodeAt(zC), 16777619);
            this.a = FC
          }
          next() {
            let CC = this.a += 1831565813;
            return CC = Math.imul(CC ^ CC >>> 15, 1 | CC), CC ^= CC + Math.imul(CC ^ CC >>> 7, 61 | CC), ((CC ^ CC >>> 14) >>> 0) / 4294967296
          }
        }

        function wC(CC, FC) {
          for (let zC = 0; zC < CC.length; zC++) {
            const IC = zC + Math.floor(FC.next() * (CC.length - zC));
            [CC[zC], CC[IC]] = [CC[IC], CC[zC]]
          }
          return CC
        }
        class cC {
          constructor(CC) {
            if (this.distribution = void 0, CC.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(CC)}`);
            const FC = new Set;
            let zC = 0;
            for (const wC of CC) {
              const IC = wC.value;
              if (FC.has(IC)) throw new Error(`Values must be unique: ${JSON.stringify(CC)}`);
              FC.add(IC);
              const cC = wC.weight;
              if (cC <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(CC)}`);
              zC += cC
            }
            let IC = 0;
            this.distribution = CC.map((CC => {
              let {
                weight: FC,
                value: wC
              } = CC;
              return IC += FC / zC, {
                cumulativeProbability: IC,
                value: wC
              }
            }))
          }
          sample(CC) {
            const FC = CC.next();
            for (const zC of this.distribution)
              if (FC < zC.cumulativeProbability) return zC.value;
            return this.distribution[this.distribution.length - 1].value
          }
        }
        class gC {
          constructor(CC, FC) {
            let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.offset = void 0, this.multiplier = void 0, CC > FC) throw new Error(`Min must be less than or equal to Max, but Min=${CC} and Max=${FC}`);
            zC ? (this.multiplier = CC - FC, this.offset = FC) : (this.multiplier = FC - CC, this.offset = CC)
          }
          sample(CC) {
            return CC.next() * this.multiplier + this.offset
          }
        }
        class yC {
          constructor(CC, FC) {
            let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new gC(CC, FC, zC), !Number.isInteger(CC) || !Number.isInteger(FC)) throw new Error(`Min and Max must be integers, but Min=${CC} and Max=${FC}`)
          }
          sample(CC) {
            const FC = this.uniformRealDistribution.sample(CC);
            return Math.floor(FC)
          }
        }
        class kC {
          constructor(CC) {
            this.probability = CC
          }
          sample(CC) {
            return CC.next() < this.probability
          }
        }
      },
      467: (CC, FC, zC) => {
        zC.d(FC, {
          A: () => kC,
          C: () => GC,
          M: () => nC,
          d: () => yC,
          g: () => gC,
          j: () => wC,
          q: () => cC,
          s: () => MC,
          v: () => vC,
          x: () => NC,
          y: () => iC
        });
        var IC = zC(474);
        const wC = 36;
        let cC = function(CC) {
            return CC[CC.Maple = 0] = "Maple", CC[CC.Pine = 1] = "Pine", CC[CC.Plum = 2] = "Plum", CC[CC.Cedar = 4] = "Cedar", CC[CC.Aspen = 5] = "Aspen", CC[CC.Jungle = 6] = "Jungle", CC[CC.Palm = 7] = "Palm", CC[CC.AutumnMaple = 8] = "AutumnMaple", CC[CC.Pear = 9] = "Pear", CC[CC.Cherry = 10] = "Cherry", CC[CC.Spectral = 11] = "Spectral", CC[CC.Mango = 12] = "Mango", CC[CC.AutumnAspen = 13] = "AutumnAspen", CC[CC.Dead = 14] = "Dead", CC[CC.FallenLog = 15] = "FallenLog", CC
          }({}),
          gC = function(CC) {
            return CC[CC.COMMON = 0] = "COMMON", CC[CC.UNCOMMON = 1] = "UNCOMMON", CC[CC.RARE = 2] = "RARE", CC[CC.EPIC = 3] = "EPIC", CC[CC.LEGENDARY = 4] = "LEGENDARY", CC
          }({}),
          yC = function(CC) {
            return CC[CC.PLAINS = 0] = "PLAINS", CC[CC.AUTUMN = 1] = "AUTUMN", CC[CC.OASIS = 2] = "OASIS", CC
          }({});

        function kC(CC) {
          return Boolean(CC.treeMinDist && CC.treeMinDist <= 10 && !CC.spectralTreeChance && !CC.pineTreeChance && !CC.jungleTreeChance && !CC.autumnMapleTreeChance)
        }

        function GC(CC) {
          return void 0 === CC || null === CC
        }
        const vC = 32,
          pC = 0 | Math.log2(vC);

        function nC(CC) {
          return CC >> pC
        }

        function MC(CC) {
          return CC << pC
        }

        function NC(CC) {
          return JSON.stringify(CC)
        }
        NC(new Array(wC).fill(null));
        IC.e, Number(atob("NQ==")), Number(atob("MTM="));

        function iC(CC, FC) {
          if ("Air" === CC) return 0;
          const zC = FC[CC];
          return null === zC || void 0 === zC ? void 0 : zC.id
        }
      },
      474: (CC, FC, zC) => {
        zC.d(FC, {
          e: () => IC
        });
        const IC = 901
      },
      801: CC => {
        function FC(CC) {
          var FC = new Error("Cannot find module '" + CC + "'");
          throw FC.code = "MODULE_NOT_FOUND", FC
        }
        FC.keys = () => [], FC.resolve = FC, FC.id = 801, CC.exports = FC
      }
    },
    FC = {};

  function zC(IC) {
    var wC = FC[IC];
    if (void 0 !== wC) return wC.exports;
    var cC = FC[IC] = {
      exports: {}
    };
    return CC[IC](cC, cC.exports, zC), cC.exports
  }
  zC.m = CC, zC.n = CC => {
    var FC = CC && CC.__esModule ? () => CC.default : () => CC;
    return zC.d(FC, {
      a: FC
    }), FC
  }, zC.d = (CC, FC) => {
    for (var IC in FC) zC.o(FC, IC) && !zC.o(CC, IC) && Object.defineProperty(CC, IC, {
      enumerable: !0,
      get: FC[IC]
    })
  }, zC.f = {}, zC.e = CC => Promise.all(Object.keys(zC.f).reduce(((FC, IC) => (zC.f[IC](CC, FC), FC)), [])), zC.u = CC => "static/js/uvb2m." + (97 === CC ? "worldgenTables" : CC) + "." + {
    97: "4e134237",
    101: "1b65df10",
    102: "4acb1d1f",
    103: "c39e31aa",
    104: "0aa5b7b4",
    105: "4e79d36b",
    106: "df456d47"
  } [CC] + ".chunk.js", zC.miniCssF = CC => {}, zC.o = (CC, FC) => Object.prototype.hasOwnProperty.call(CC, FC), zC.r = CC => {
    "undefined" !== typeof Symbol && Symbol.toStringTag && Object.defineProperty(CC, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(CC, "__esModule", {
      value: !0
    })
  }, zC.j = 98, zC.p = "/", (() => {
    {
      var CC = zC.u,
        FC = zC.e,
        IC = {},
        wC = {},
        cC = function(CC) {
          return 500 * Math.pow(2, CC) * (.75 + .5 * Math.random())
        },
        gC = function(CC) {
          return (403 === CC.status || 429 === CC.status || CC.status >= 500) && CC.headers.has("cf-ray")
        },
        yC = zC.miniCssF;
      yC && (zC.miniCssF = function(CC) {
        return yC(CC) + (IC.hasOwnProperty(CC) ? "?" + IC[CC] : "")
      });
      var kC = {},
        GC = [],
        vC = null,
        pC = 0;

      function MC() {
        return "cache-bust=" + (pC = Math.max(Date.now(), pC + 1))
      }
      var nC = {};

      function NC(CC) {
        var FC = "cache-bust=" + Math.floor(Date.now() / 3e4);
        return nC[CC] === FC ? MC() : (nC[CC] = FC, FC)
      }

      function iC(CC) {
        return new Promise((function(FC) {
          setTimeout(FC, CC)
        }))
      }

      function tC(CC) {
        var FC = fetch(zC.p + CC + "?" + MC(), {
          method: "HEAD",
          cache: "no-store"
        }).then((function(CC) {
          return gC(CC) ? "refused" : CC.ok ? "served" : 404 === CC.status ? "gone" : "answered " + CC.status
        }), (function() {
          return "unanswered"
        }));
        return Promise.race([FC, iC(1e4).then((function() {
          return "unanswered"
        }))])
      }

      function JC(CC) {
        if (GC.push(CC), !vC) {
          var FC = Date.now(),
            zC = 0,
            IC = 0,
            wC = function() {
              var CC = Date.now() - FC;
              return iC(Math.min(Math.max(CC / 2, 5e3), 3e4) * (.75 + .5 * Math.random())).then((function() {
                return tC(GC[zC++ % GC.length])
              })).then((function(CC) {
                return IC = "unanswered" === CC ? IC + 1 : 0, ("refused" === CC || 1 === IC) && Date.now() - FC < 3e5 ? wC() : (GC = [], vC = null, CC)
              }))
            };
          vC = wC()
        }
        return vC
      }

      function fC(CC, FC) {
        var IC = [];
        return zC.f[CC] && zC.f[CC](FC, IC), Promise.all(IC)
      }

      function UC(FC, zC, wC) {
        var cC = FC + zC;
        if (kC[cC]) return kC[cC];
        var gC = "miniCss" === FC,
          GC = Date.now(),
          vC = 0,
          pC = !1,
          nC = function(wC) {
            var kC = gC ? yC(zC) : CC(zC);
            return tC(kC).then((function(CC) {
              var yC = ("refused" === CC || pC && "unanswered" === CC) && Date.now() - GC < 3e5;
              if (!yC && !("served" === CC && vC++ < 2)) throw wC.message = "Loading " + (gC ? "CSS " : "") + "chunk " + zC + " failed after 4 retries.\n(" + kC + ") " + CC, wC.request = kC, IC[zC] = MC(), wC;
              yC && (vC = 0, self.refusedChunks = (self.refusedChunks || 0) + (gC ? 0 : 1));
              var tC = GC + 3e5 - Date.now();
              return (yC ? Promise.race([JC(kC), iC(tC)]) : Promise.resolve()).then((function(CC) {
                return yC && (pC = "unanswered" !== CC), iC(1e3 + 2e3 * Math.random())
              })).then((function() {
                return yC && !gC && self.refusedChunks--, IC[zC] = NC(cC), fC(FC, zC).catch(nC)
              }))
            }))
          },
          UC = function() {
            delete kC[cC]
          };
        return kC[cC] = (wC ? Promise.reject(wC) : fC(FC, zC)).catch(nC), kC[cC].then(UC, UC), kC[cC]
      }

      function SC(CC, FC) {
        IC[CC] = MC(), setTimeout((function() {
          delete wC[CC]
        }), 0);
        var zC = "CSS_CHUNK_LOAD_FAILED" === FC.code,
          cC = UC("j", CC, zC ? void 0 : FC);
        return UC("miniCss", CC, zC ? FC : void 0).catch((function(CC) {
          cC.then((function() {
            "function" === typeof reportError ? reportError(CC) : console.error(CC)
          }), (function() {}))
        })), cC
      }
      zC.u = function(FC) {
        return CC(FC) + (IC.hasOwnProperty(FC) ? "?" + IC[FC] : "")
      }, zC.e = function(gC) {
        return FC(gC).catch((function(FC) {
          var yC = wC.hasOwnProperty(gC) ? wC[gC] : 4;
          if (yC < 1) {
            var kC = CC(gC);
            return FC.message = "Loading chunk " + gC + " failed after 4 retries.\n(" + kC + ")", FC.request = kC, SC(gC, FC)
          }
          return new Promise((function(CC) {
            var FC = 4 - yC + 1;
            setTimeout((function() {
              var FC = MC();
              IC[gC] = FC, wC[gC] = yC - 1, CC(zC.e(gC))
            }), cC(FC))
          }))
        }))
      }
    }
  })(), (() => {
    var CC = {
        98: 0
      },
      FC = FC => {
        var IC, wC, cC = FC.ids,
          gC = FC.modules,
          yC = FC.runtime,
          kC = 0;
        for (IC in gC) zC.o(gC, IC) && (zC.m[IC] = gC[IC]);
        for (yC && yC(zC); kC < cC.length; kC++) wC = cC[kC], zC.o(CC, wC) && CC[wC] && CC[wC][0](), CC[cC[kC]] = 0
      };
    zC.f.j = (IC, wC) => {
      var cC = zC.o(CC, IC) ? CC[IC] : void 0;
      if (0 !== cC)
        if (cC) wC.push(cC[1]);
        else {
          var gC = import("../../" + zC.u(IC)).then(FC, (FC => {
            throw 0 !== CC[IC] && (CC[IC] = void 0), FC
          }));
          gC = Promise.race([gC, new Promise((FC => cC = CC[IC] = [FC]))]);
          wC.push(cC[1] = gC)
        }
    }
  })();
  var IC = {};

  function wC(CC, FC, zC) {
    FC in CC || Object.defineProperty(CC, FC, {
      value: zC,
      writable: !0,
      configurable: !0
    })
  }

  function cC(CC) {
    const FC = Math.trunc(CC) || 0,
      zC = FC < 0 ? this.length + FC : FC;
    return zC < 0 || zC >= this.length ? void 0 : this[zC]
  }

  function gC(CC, FC) {
    for (let zC = this.length - 1; zC >= 0; zC--)
      if (CC.call(FC, this[zC], zC, this)) return zC;
    return -1
  }

  function yC(CC, FC) {
    const zC = gC.call(this, CC, FC);
    return -1 === zC ? void 0 : this[zC]
  }
  zC.r(IC), zC.d(IC, {
    jn: () => MC,
    Kn: () => NC,
    Yn: () => zz,
    EC: () => iC,
    default: () => Fz,
    initSync: () => Cz,
    LC: () => tC,
    rn: () => JC,
    zM: () => fC,
    wM: () => UC,
    cM: () => SC,
    gM: () => PC,
    yM: () => WC,
    kM: () => VC,
    vM: () => aC,
    pM: () => HC,
    nM: () => RC,
    NM: () => OC,
    iM: () => bC,
    tM: () => xC,
    fM: () => ZC,
    WM: () => EC,
    VM: () => QC,
    aM: () => DC,
    RM: () => uC,
    bM: () => qC,
    xM: () => dC,
    EM: () => hC,
    QM: () => TC,
    uM: () => BC,
    qM: () => XC,
    dM: () => mC,
    hM: () => LC,
    XM: () => lC,
    mM: () => eC,
    LM: () => sC,
    lM: () => jC,
    eM: () => KC,
    sM: () => YC,
    jM: () => rC,
    YM: () => AC,
    rM: () => oC,
    oM: () => CF,
    FN: () => FF,
    zN: () => zF,
    wN: () => IF,
    cN: () => wF,
    gN: () => cF,
    yN: () => gF,
    kN: () => yF,
    vN: () => kF,
    pN: () => GF,
    nN: () => vF,
    NN: () => pF,
    iN: () => nF,
    tN: () => MF
  }), wC(Object, "hasOwn", ((CC, FC) => Object.prototype.hasOwnProperty.call(CC, FC)));
  const kC = Object.getPrototypeOf(Uint8Array.prototype);
  for (const aw of [Array.prototype, kC]) wC(aw, "at", cC), wC(aw, "findLast", yC), wC(aw, "findLastIndex", gC);
  wC(String.prototype, "at", cC), wC(String.prototype, "toWellFormed", (function() {
    return String(this).replace(/[\uD800-\uDFFF]/gu, "\ufffd")
  }));
  var GC = zC(66734),
    vC = zC.n(GC);

  function pC(CC) {
    return CC instanceof WebAssembly.RuntimeError ? /unreachable/i.test(CC.message) ? "unreachable" : /out of bounds/i.test(CC.message) ? "out_of_bounds" : "runtime_error" : (CC instanceof RangeError || CC instanceof Error && "InternalError" === CC.name) && /call stack|recursion/i.test(CC.message) ? "stack_overflow" : "js_error"
  }

  function nC(CC, FC, zC) {
    const IC = pC(CC);
    if ("unreachable" !== IC) return {
      kind: IC,
      panic: null,
      refusedBytes: 0
    };
    const wC = FC(),
      cC = zC();
    return {
      kind: IC,
      panic: cC > 0 ? null : wC,
      refusedBytes: cC
    }
  }
  class MC {
    __destroy_into_raw() {
      this.__wbg_generation !== iF && JF("jn");
      const CC = this.__wbg_ptr;
      return this.__wbg_ptr = 0, fF.unregister(this), CC
    }
    free() {
      if (this.__wbg_generation !== iF) return void(this.__wbg_ptr = 0);
      const CC = this.__destroy_into_raw();
      YF.arbn(CC, 0)
    }
    encode(CC) {
      this.__wbg_generation !== iF && JF("jn");
      const FC = TF(CC, YF.Hyif, YF.NFkI),
        zC = rF;
      YF.Zvuu(this.__wbg_ptr, FC, zC)
    }
    WN(CC) {
      this.__wbg_generation !== iF && JF("jn");
      const FC = TF(CC, YF.Hyif, YF.NFkI),
        zC = rF;
      YF.iLJH(this.__wbg_ptr, FC, zC)
    }
    aN() {
      this.__wbg_generation !== iF && JF("jn");
      return YF.s3ZP(this.__wbg_ptr) >>> 0
    }
    constructor() {
      const CC = YF.xztf();
      return this.__wbg_ptr = CC, this.__wbg_generation = iF, fF.register(this, this.__wbg_ptr, this), this
    }
    RN() {
      this.__wbg_generation !== iF && JF("jn");
      return YF.bY5x(this.__wbg_ptr) >>> 0
    }
    ON() {
      this.__wbg_generation !== iF && JF("jn");
      return YF.BoWn(this.__wbg_ptr) >>> 0
    }
    UN() {
      this.__wbg_generation !== iF && JF("jn");
      return YF.xr6J(this.__wbg_ptr) >>> 0
    }
  }
  Symbol.dispose && (MC.prototype[Symbol.dispose] = MC.prototype.free);
  class NC {
    __destroy_into_raw() {
      this.__wbg_generation !== iF && JF("Kn");
      const CC = this.__wbg_ptr;
      return this.__wbg_ptr = 0, UF.unregister(this), CC
    }
    free() {
      if (this.__wbg_generation !== iF) return void(this.__wbg_ptr = 0);
      const CC = this.__destroy_into_raw();
      YF.tZvY(CC, 0)
    }
    init(CC) {
      this.__wbg_generation !== iF && JF("Kn");
      return YF.xmrp(this.__wbg_ptr, CC) >>> 0
    }
    bN(CC) {
      this.__wbg_generation !== iF && JF("Kn");
      return YF.rP8B(this.__wbg_ptr, CC) >>> 0
    }
    constructor(CC) {
      const FC = YF.vnGz(void 0 === (zC = CC) || null === zC ? Number.MAX_SAFE_INTEGER : CC >>> 0);
      var zC;
      return this.__wbg_ptr = FC, this.__wbg_generation = iF, UF.register(this, this.__wbg_ptr, this), this
    }
    xN() {
      this.__wbg_generation !== iF && JF("Kn");
      return YF.HEWG(this.__wbg_ptr) >>> 0
    }
    ZN() {
      this.__wbg_generation !== iF && JF("Kn");
      return YF.BZiV(this.__wbg_ptr) >>> 0
    }
    run(CC) {
      this.__wbg_generation !== iF && JF("Kn");
      return YF.RX66(this.__wbg_ptr, CC) >>> 0
    }
  }

  function iC(CC, FC) {
    const zC = TF(CC, YF.Hyif, YF.NFkI),
      IC = rF,
      wC = YF.MFRx(zC, IC, FC);
    if (wC[1]) throw XF(wC[0])
  }

  function tC() {
    YF.m1cp()
  }

  function JC() {
    return YF.I9X2() >>> 0
  }

  function fC(CC) {
    return 0 !== YF.fAta(CC)
  }

  function UC(CC) {
    return 0 !== YF.k3Id(CC)
  }

  function SC(CC) {
    YF.SORu(CC)
  }

  function PC() {
    return YF.OtAb() >>> 0
  }

  function WC() {
    return YF.Iolx() >>> 0
  }

  function VC() {
    return 0 !== YF.EfvG()
  }

  function aC() {
    return YF.W0Ep() >>> 0
  }

  function HC() {
    let CC, FC;
    try {
      const zC = YF.ufUZ();
      return CC = zC[0], FC = zC[1], RF(zC[0], zC[1])
    } finally {
      YF.yC15(CC, FC, 1)
    }
  }

  function RC(CC) {
    YF.AcoZ(SF(CC))
  }

  function OC(CC) {
    const FC = uF(CC, YF.Hyif),
      zC = rF;
    return YF.kV1V(FC, zC) >>> 0
  }

  function bC(CC, FC, zC) {
    return YF.FDqf(CC, FC, zC) >>> 0
  }

  function xC() {
    return YF.LUyv() >>> 0
  }

  function ZC(CC, FC, zC, IC, wC) {
    return YF.Fr0u(CC, FC, zC, IC, wC) >>> 0
  }

  function EC() {
    return YF.VrDX() >>> 0
  }

  function QC() {
    return YF.VsMi() >>> 0
  }

  function DC(CC, FC, zC, IC, wC) {
    const cC = qF(wC, YF.Hyif),
      gC = rF;
    return YF.sCSF(CC, FC, zC, IC, cC, gC) >>> 0
  }

  function uC(CC, FC, zC, IC, wC, cC, gC, yC) {
    return YF.gwqu(CC, FC, zC, IC, wC, cC, gC, yC) >>> 0
  }

  function qC() {
    return YF.pyAp() >>> 0
  }

  function dC() {
    return YF.G3YJ() >>> 0
  }

  function hC(CC, FC) {
    const zC = hF(CC, YF.Hyif),
      IC = rF,
      wC = uF(FC, YF.Hyif),
      cC = rF;
    return YF.euJ9(zC, IC, wC, cC) >>> 0
  }

  function TC() {
    return YF.OIhA() >>> 0
  }

  function BC(CC, FC, zC, IC, wC, cC) {
    return YF.zuV5(CC, FC, zC, IC, wC, cC) >>> 0
  }

  function XC(CC, FC, zC, IC, wC, cC, gC, yC, kC, GC, vC, pC, nC, MC, NC, iC, tC, JC, fC, UC, SC) {
    const PC = uF(IC, YF.Hyif),
      WC = rF,
      VC = uF(wC, YF.Hyif),
      aC = rF,
      HC = uF(cC, YF.Hyif),
      RC = rF,
      OC = uF(gC, YF.Hyif),
      bC = rF,
      xC = qF(yC, YF.Hyif),
      ZC = rF,
      EC = hF(kC, YF.Hyif),
      QC = rF,
      DC = qF(GC, YF.Hyif),
      uC = rF,
      qC = qF(vC, YF.Hyif),
      dC = rF,
      hC = qF(pC, YF.Hyif),
      TC = rF,
      BC = qF(nC, YF.Hyif),
      XC = rF,
      mC = qF(MC, YF.Hyif),
      LC = rF,
      lC = qF(iC, YF.Hyif),
      eC = rF;
    return YF.cdZI(CC, FC, zC, PC, WC, VC, aC, HC, RC, OC, bC, xC, ZC, EC, QC, DC, uC, qC, dC, hC, TC, BC, XC, mC, LC, NC, lC, eC, tC, JC, fC, UC, SC) >>> 0
  }

  function mC(CC, FC, zC) {
    const IC = uF(FC, YF.Hyif),
      wC = rF,
      cC = uF(zC, YF.Hyif),
      gC = rF;
    return YF.zAs2(CC, IC, wC, cC, gC)
  }

  function LC() {
    return YF.nL0k() >>> 0
  }

  function lC(CC, FC, zC, IC, wC) {
    const cC = dF(IC, YF.Hyif),
      gC = rF,
      yC = qF(wC, YF.Hyif),
      kC = rF;
    return YF.BmCt(CC, FC, zC, cC, gC, yC, kC)
  }

  function eC(CC, FC, zC, IC, wC) {
    const cC = qF(CC, YF.Hyif),
      gC = rF,
      yC = qF(FC, YF.Hyif),
      kC = rF,
      GC = qF(zC, YF.Hyif),
      vC = rF,
      pC = qF(IC, YF.Hyif),
      nC = rF,
      MC = qF(wC, YF.Hyif),
      NC = rF;
    YF.C156(cC, gC, yC, kC, GC, vC, pC, nC, MC, NC)
  }

  function sC(CC, FC, zC, IC) {
    YF.R8Bi(CC, FC, zC, IC)
  }

  function jC(CC, FC) {
    const zC = hF(CC, YF.Hyif),
      IC = rF,
      wC = uF(FC, YF.Hyif),
      cC = rF;
    return YF.b6nl(zC, IC, wC, cC) >>> 0
  }

  function KC(CC, FC, zC, IC, wC) {
    return YF.hZch(CC, FC, zC, IC, wC) >>> 0
  }

  function YC() {
    return YF.i1Tw() >>> 0
  }

  function rC(CC, FC, zC, IC) {
    const wC = uF(CC, YF.Hyif),
      cC = rF,
      gC = qF(FC, YF.Hyif),
      yC = rF,
      kC = hF(zC, YF.Hyif),
      GC = rF,
      vC = hF(IC, YF.Hyif),
      pC = rF;
    return YF.VYSF(wC, cC, gC, yC, kC, GC, vC, pC) >>> 0
  }

  function AC(CC, FC, zC, IC, wC, cC, gC) {
    const yC = uF(CC, YF.Hyif),
      kC = rF,
      GC = qF(FC, YF.Hyif),
      vC = rF,
      pC = hF(zC, YF.Hyif),
      nC = rF,
      MC = hF(IC, YF.Hyif),
      NC = rF,
      iC = hF(wC, YF.Hyif),
      tC = rF;
    return YF.ctYn(yC, kC, GC, vC, pC, nC, MC, NC, iC, tC, cC, gC) >>> 0
  }

  function oC(CC, FC, zC) {
    return YF.Lzcq(CC, FC, zC)
  }

  function CF() {
    YF.mlnQ()
  }

  function FF(CC, FC, zC, IC, wC) {
    const cC = uF(CC, YF.Hyif),
      gC = rF,
      yC = YF.sRSL(cC, gC, FC, zC, IC, wC);
    let kC;
    return 0 !== yC[0] && (kC = VF(yC[0], yC[1]).slice(), YF.yC15(yC[0], 8 * yC[1], 8)), kC
  }

  function zF(CC, FC, zC, IC, wC, cC, gC) {
    try {
      const yC = uF(CC, YF.Hyif),
        kC = rF,
        GC = YF.sQdx(yC, kC, FC, zC, IC, wC, cC, PF(gC));
      let vC;
      return 0 !== GC[0] && (vC = VF(GC[0], GC[1]).slice(), YF.yC15(GC[0], 8 * GC[1], 8)), vC
    } finally {
      QF[BF++] = void 0
    }
  }

  function IF(CC, FC, zC, IC, wC, cC, gC) {
    const yC = hF(CC, YF.Hyif),
      kC = rF,
      GC = uF(FC, YF.Hyif),
      vC = rF,
      pC = hF(IC, YF.Hyif),
      nC = rF,
      MC = uF(wC, YF.Hyif),
      NC = rF,
      iC = hF(cC, YF.Hyif),
      tC = rF,
      JC = uF(gC, YF.Hyif),
      fC = rF;
    return YF.GfTb(yC, kC, GC, vC, zC, pC, nC, MC, NC, iC, tC, JC, fC) >>> 0
  }

  function wF() {
    return YF.igzl() >>> 0
  }

  function cF() {
    return YF.nY18() >>> 0
  }

  function gF(CC, FC, zC, IC, wC, cC) {
    return YF.y6wE(CC, FC, zC, IC, wC, cC) >>> 0
  }

  function yF(CC, FC, zC, IC, wC, cC, gC, yC) {
    return YF.v7Qt(CC, FC, zC, IC, wC, cC, gC, yC) >>> 0
  }

  function kF() {
    return YF.tXFT() >>> 0
  }

  function GF() {
    return YF.JCZe() >>> 0
  }

  function vF() {
    return YF.MbUq() >>> 0
  }

  function pF() {
    return YF.Zhmq() >>> 0
  }

  function nF(CC, FC, zC, IC) {
    return YF.hIBZ(CC, FC, zC, IC) >>> 0
  }

  function MF() {
    return YF.f5WW() >>> 0
  }

  function NF() {
    return {
      __proto__: null,
      jCax: {
        __proto__: null,
        Xqmz: function(CC, FC) {
          return SF(Error(RF(CC, FC)))
        },
        Kwxj: function(CC, FC) {
          throw new Error(RF(CC, FC))
        },
        dFUE: function(CC, FC, zC, IC) {
          return EF(CC).call(EF(FC), zC, IC)
        },
        VSXW: function(CC) {
          EF(CC).call()
        },
        Y3eQ: function(CC, FC) {
          console.error(RF(CC, FC))
        },
        P59x: function(CC) {
          XF(CC)
        }
      }
    }
  }
  Symbol.dispose && (NC.prototype[Symbol.dispose] = NC.prototype.free);
  let iF = 0;

  function tF(CC) {
    if ("undefined" === typeof FinalizationRegistry) return {
      register: () => {},
      unregister: () => {}
    };
    const FC = iF;
    return new FinalizationRegistry((zC => {
      FC === iF && void 0 !== YF && CC(zC)
    }))
  }

  function JF(CC) {
    throw new Error(`@bloxd/wasm: bloxd_wasm_workers's ${CC} was used after its instance was recycled (__wbg_reset)`)
  }
  let fF = tF((CC => YF.arbn(CC, 1))),
    UF = tF((CC => YF.tZvY(CC, 1)));

  function SF(CC) {
    DF === QF.length && QF.push(QF.length + 1);
    const FC = DF;
    return DF = QF[FC], QF[FC] = CC, FC
  }

  function PF(CC) {
    if (1 == BF) throw new Error("out of js stack");
    return QF[--BF] = CC, BF
  }

  function WF(CC) {
    CC < 1028 || (QF[CC] = DF, DF = CC)
  }

  function VF(CC, FC) {
    return CC >>>= 0, HF().subarray(CC / 8, CC / 8 + FC)
  }
  let aF = null;

  function HF() {
    return null !== aF && 0 !== aF.byteLength || (aF = new Float64Array(YF.memory.buffer)), aF
  }

  function RF(CC, FC) {
    return eF(CC >>> 0, FC)
  }
  let OF = null;
  let bF = null;
  let xF = null;

  function ZF() {
    return null !== xF && 0 !== xF.byteLength || (xF = new Uint8Array(YF.memory.buffer)), xF
  }

  function EF(CC) {
    return QF[CC]
  }
  let QF = new Array(1024).fill(void 0);
  QF.push(void 0, null, !0, !1);
  let DF = QF.length;

  function uF(CC, FC) {
    const zC = FC(2 * CC.length, 2) >>> 0;
    return (null !== OF && 0 !== OF.byteLength || (OF = new Uint16Array(YF.memory.buffer)), OF).set(CC, zC / 2), rF = CC.length, zC
  }

  function qF(CC, FC) {
    const zC = FC(4 * CC.length, 4) >>> 0;
    return (null !== bF && 0 !== bF.byteLength || (bF = new Uint32Array(YF.memory.buffer)), bF).set(CC, zC / 4), rF = CC.length, zC
  }

  function dF(CC, FC) {
    const zC = FC(1 * CC.length, 1) >>> 0;
    return ZF().set(CC, zC / 1), rF = CC.length, zC
  }

  function hF(CC, FC) {
    const zC = FC(8 * CC.length, 8) >>> 0;
    return HF().set(CC, zC / 8), rF = CC.length, zC
  }

  function TF(CC, FC, zC) {
    if (void 0 === zC) {
      const zC = sF.encode(CC),
        IC = FC(zC.length, 1) >>> 0;
      return ZF().subarray(IC, IC + zC.length).set(zC), rF = zC.length, IC
    }
    let IC = CC.length,
      wC = FC(IC, 1) >>> 0;
    const cC = ZF();
    let gC = 0;
    for (; gC < IC; gC++) {
      const FC = CC.charCodeAt(gC);
      if (FC > 127) break;
      cC[wC + gC] = FC
    }
    if (gC !== IC) {
      0 !== gC && (CC = CC.slice(gC)), wC = zC(wC, IC, IC = gC + 3 * CC.length, 1) >>> 0;
      const FC = ZF().subarray(wC + gC, wC + IC);
      gC += sF.encodeInto(CC, FC).written, wC = zC(wC, IC, gC, 1) >>> 0
    }
    return rF = gC, wC
  }
  let BF = 1024;

  function XF(CC) {
    const FC = EF(CC);
    return WF(CC), FC
  }
  let mF = new TextDecoder("utf-8", {
    ignoreBOM: !0,
    fatal: !0
  });
  mF.decode();
  const LF = 2146435072;
  let lF = 0;

  function eF(CC, FC) {
    return lF += FC, lF >= LF && (mF = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    }), mF.decode(), lF = FC), mF.decode(ZF().subarray(CC, CC + FC))
  }
  const sF = new TextEncoder;
  "encodeInto" in sF || (sF.encodeInto = function(CC, FC) {
    const zC = sF.encode(CC);
    return FC.set(zC), {
      read: CC.length,
      written: zC.length
    }
  });
  let jF, KF, YF, rF = 0;

  function AF(CC, FC) {
    return KF = CC, YF = CC.exports, jF = FC, aF = null, OF = null, bF = null, xF = null, YF.vXY3(), YF
  }
  async function oF(CC, FC) {
    if ("function" === typeof Response && CC instanceof Response) {
      if (!CC.ok) throw new Error(`failed to fetch Wasm: ${CC.status} ${CC.statusText} fetching '${CC.url}'`);
      if ("function" === typeof WebAssembly.instantiateStreaming) try {
        return await WebAssembly.instantiateStreaming(CC, FC)
      } catch (zC) {
        if (! function(CC) {
            switch (CC) {
              case "basic":
              case "cors":
              case "default":
                return !0
            }
            return !1
          }(CC.type) || "application/wasm" === CC.headers.get("Content-Type")) throw zC;
        console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", zC)
      }
      const IC = await CC.arrayBuffer();
      return await WebAssembly.instantiate(IC, FC)
    } {
      const zC = await WebAssembly.instantiate(CC, FC);
      return zC instanceof WebAssembly.Instance ? {
        instance: zC,
        module: CC
      } : zC
    }
  }

  function Cz(CC) {
    if (void 0 !== YF) return YF;
    void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
      module: CC
    } = CC) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
    const FC = NF();
    CC instanceof WebAssembly.Module || (CC = new WebAssembly.Module(CC));
    return AF(new WebAssembly.Instance(CC, FC), CC)
  }
  async function Fz(CC) {
    if (void 0 !== YF) return YF;
    void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
      module_or_path: CC
    } = CC) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
    const FC = NF();
    ("string" === typeof CC || "function" === typeof Request && CC instanceof Request || "function" === typeof URL && CC instanceof URL) && (CC = fetch(CC));
    const {
      instance: zC,
      module: IC
    } = await oF(await CC, FC);
    return AF(zC, IC)
  }

  function zz() {
    YF = void 0, KF = void 0, aF = null, OF = null, bF = null, xF = null, QF = new Array(1024).fill(void 0), QF.push(void 0, null, !0, !1), DF = QF.length, iF++, fF = tF((CC => YF.arbn(CC, 1))), UF = tF((CC => YF.tZvY(CC, 1)))
  }
  class Iz extends Error {
    retryable;
    constructor(CC, FC, zC) {
      super(CC, zC), this.retryable = FC
    }
  }
  class wz extends Iz {
    linkAlive;
    constructor(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      super(CC, FC), this.linkAlive = zC
    }
  }
  class cz extends Error {}

  function gz(CC) {
    return CC instanceof cz ? "integrity" : CC instanceof wz ? "timeout" : CC instanceof Iz ? "fetch" : "compile"
  }
  globalThis.crypto, globalThis.isSecureContext, Reflect.apply, Object.defineProperty, "undefined" === typeof Response || Response.prototype.arrayBuffer, Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get, "undefined" === typeof Response || Response.prototype.clone, "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "body"), "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "type"), "undefined" === typeof ReadableStream || ReadableStream.prototype.getReader, "undefined" === typeof ReadableStreamDefaultReader || ReadableStreamDefaultReader.prototype.read, Uint8Array.prototype.set, "undefined" === typeof fetch || fetch, "undefined" === typeof WebAssembly || WebAssembly, Array.from({
    length: 256
  }, ((CC, FC) => FC.toString(16).padStart(2, "0"))), new Set;
  let yz = "unloaded",
    kz = null,
    Gz = null,
    vz = !1,
    pz = null,
    nz = null;
  const Mz = new Set;
  new Set;
  let Nz = null,
    iz = null,
    tz = null,
    Jz = !1,
    fz = 0;

  function Uz() {
    return "ready" === yz
  }

  function Sz() {
    return yz
  }

  function Pz() {
    return null === kz ? "not failed" : `${kz}: ${(CC=Gz)instanceof Error?`${CC.name}: ${CC.message}`:String(CC)}`;
    var CC
  }

  function Wz() {
    if (!Uz()) throw new Error(`Bloxd wasm is not ready (${Sz()}): check isBloxdWasmReady() first`);
    return Nz
  }

  function Vz(CC, FC) {
    if (!Uz()) throw new Error(`Bloxd wasm is not ready (${Sz()}): check isBloxdWasmReady() first`);
    if (Nz !== CC) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${FC}`)
  }

  function az() {
    return tz
  }

  function Hz() {
    if (!nz || 0 === fz) return 0;
    const CC = new Uint32Array(nz.buffer, fz, 1),
      FC = CC[0] ?? 0;
    return CC[0] = 0, FC
  }

  function Rz() {
    if (!nz) throw new Error("Bloxd wasm has not been instantiated");
    return nz
  }

  function Oz(CC, FC) {
    let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (bz()) {
      let wC;
      try {
        wC = CC()
      } catch (IC) {
        return Ez(IC, gz(IC)), !1
      }
      try {
        xz(zC, FC, wC, FC.initSync({
          module: wC
        }))
      } catch (IC) {
        Ez(IC, "instantiate")
      }
    }
    return Uz()
  }

  function bz() {
    return "unloaded" === yz && (yz = "loading", !0)
  }

  function xz(CC, FC, zC, IC) {
    iz = CC, Nz = FC, pz = zC, nz = IC.memory;
    const {
      vM: wC
    } = FC;
    fz = "function" === typeof wC ? wC() : 0, yz = "ready", Zz()
  }

  function Zz() {
    if (Jz) return;
    Jz = !0;
    const CC = console.error;
    console.error = function() {
      for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
      const [wC] = zC;
      "string" === typeof wC && wC.startsWith("panicked at") && (tz = wC, Hz()), CC.apply(console, zC)
    }
  }

  function Ez(CC, FC) {
    yz = "failed", kz = FC, Gz = CC, vz = !1, console.error(`Bloxd wasm failed (${FC}):`, CC);
    const zC = [...Mz];
    Mz.clear();
    for (const IC of zC) Qz(IC)
  }

  function Qz(CC) {
    try {
      CC()
    } catch (FC) {
      console.error("A Bloxd wasm failure listener threw:", FC)
    }
  }

  function Dz(CC) {
    return Oz((() => CC), IC)
  }

  function uz() {
    return Vz(IC, "the workers' module's exports"), IC
  }
  const qz = ["none", "idle", "now"];

  function dz(CC) {
    const FC = new Uint32Array(Rz().buffer, CC, 17),
      zC = CC => FC[CC] ?? 0,
      IC = CC => ({
        upFront: zC(CC),
        ahead: zC(CC + 1),
        onDemandInFrame: zC(CC + 2),
        onDemand: zC(CC + 3)
      });
    return {
      memoryBytes: zC(0),
      initialBytes: zC(1),
      liveBytes: zC(2),
      peakLiveBytes: zC(3),
      headroomBytes: zC(4),
      unusedBytes: zC(5),
      ceilingBytes: zC(6),
      reservesRefused: zC(7),
      grows: IC(8),
      grownBytes: IC(12),
      allocationsRefused: zC(16)
    }
  }

  function hz() {
    const CC = () => Wz();
    return {
      memoryBytes: () => Rz().buffer.byteLength,
      reserveUpFront: FC => CC().wM(FC),
      reserveAhead: FC => CC().zM(FC),
      setCeiling: FC => {
        CC().cM(FC)
      },
      lowWater: () => qz[CC().rn()] ?? "none",
      stats: () => dz(CC().gM()),
      takeBallast: () => CC().yM(),
      takePressure: () => CC().kM()
    }
  }

  function Tz(CC, FC, zC) {
    return new CC(Rz().buffer, FC, zC)
  }
  class Bz {
    type;
    ptr;
    length;
    currentView;
    constructor(CC, FC, zC) {
      this.type = CC, this.ptr = FC, this.length = zC, this.currentView = Tz(CC, FC, zC)
    }
    view() {
      return this.currentView.length !== this.length && (this.currentView = Tz(this.type, this.ptr, this.length)), this.currentView
    }
  }
  var Xz = zC(66770),
    mz = zC(467);
  const Lz = {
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
    lz = new Set(["plains", "meadowPlains", "snowyPlains", "tallGrassPlains", "desert", "manyCactusDesert", "oasis", "redDesert"]);
  var ez = function(CC) {
    return CC[CC.Other = 0] = "Other", CC[CC.Forest = 1] = "Forest", CC[CC.Open = 2] = "Open", CC
  }(ez || {});

  function sz(CC) {
    return (0, mz.A)(CC) ? ez.Forest : lz.has(CC.key) ? ez.Open : ez.Other
  }
  const jz = Math.ceil((Lz.searchRadius + Lz.surroundingsRadius) / Lz.sampleStep),
    Kz = 2 * jz + 1;

  function Yz(CC) {
    const FC = Math.floor(CC / Lz.sampleStep),
      zC = [];
    for (let IC = -FC; IC <= FC; IC++)
      for (let wC = -FC; wC <= FC; wC++) {
        const FC = Math.hypot(IC, wC) * Lz.sampleStep;
        FC <= CC && zC.push({
          i: IC,
          k: wC,
          Sk: FC
        })
      }
    return zC.sort(((CC, FC) => CC.Sk - FC.Sk))
  }

  function rz(CC) {
    return Int32Array.from(CC, (CC => {
      let {
        i: FC,
        k: zC
      } = CC;
      return FC * Kz + zC
    }))
  }

  function Az(CC) {
    let FC = null;
    return () => (FC ??= CC(), FC)
  }
  const oz = Az((() => Yz(Lz.searchRadius))),
    CI = Az((() => {
      const CC = Yz(Lz.maxForestDist);
      return {
        surroundings: rz(Yz(Lz.surroundingsRadius)),
        build: rz(Yz(Lz.buildRadius)),
        nearForest: rz(CC),
        firstFarEnough: CC.findIndex((CC => {
          let {
            Sk: FC
          } = CC;
          return FC >= Lz.minForestDist
        }))
      }
    }));
  class FI {
    constructor(CC, FC, zC) {
      this.biomeAt = CC, this.pointX = FC, this.pointZ = zC, this.lands = new Uint8Array(Kz * Kz).fill(255), this.offsets = CI()
    }
    isOpenBesideForest(CC, FC) {
      const zC = zI(CC, FC);
      if (this.landAt(zC) !== ez.Open) return !1;
      const {
        nearForest: IC,
        firstFarEnough: wC
      } = this.offsets;
      for (let cC = 0; cC < IC.length; cC++)
        if (this.landAt(zC + IC[cC]) === ez.Forest) return cC >= wC;
      return !1
    }* hasEnoughOfBothSteps(CC, FC) {
      const zC = zI(CC, FC),
        {
          surroundings: IC
        } = this.offsets;
      let wC = 0,
        cC = 0;
      for (let gC = 0; gC < IC.length; gC++) {
        gC % 64 === 0 && (yield);
        const CC = this.landAt(zC + IC[gC]);
        CC === ez.Forest ? wC++ : CC === ez.Open && cC++
      }
      return wC / IC.length >= Lz.minForestShare && cC / IC.length >= Lz.minOpenShare
    }* hasRoomToBuildSteps(CC, FC, zC) {
      const IC = zI(CC, FC),
        {
          build: wC
        } = this.offsets;
      let cC = 0;
      for (let gC = 0; gC < wC.length; gC++) this.landAt(IC + wC[gC]) === ez.Open && (yield, zC(this.worldX(IC + wC[gC]), this.worldZ(IC + wC[gC])) && cC++);
      return cC / wC.length >= Lz.minBuildShare
    }
    landAt(CC) {
      return 255 === this.lands[CC] && (this.lands[CC] = sz(this.biomeAt(this.worldX(CC), this.worldZ(CC)))), this.lands[CC]
    }
    worldX(CC) {
      return this.pointX + (Math.floor(CC / Kz) - jz) * Lz.sampleStep
    }
    worldZ(CC) {
      return this.pointZ + (CC % Kz - jz) * Lz.sampleStep
    }
  }

  function zI(CC, FC) {
    return (CC + jz) * Kz + FC + jz
  }

  function* II(CC, FC) {
    const {
      sampleStep: zC,
      groundCheckSpacing: IC,
      maxGroundChecks: wC
    } = Lz, cC = oz(), gC = [];
    for (let yC = 0; yC < cC.length; yC++) {
      yC % 8 === 0 && (yield);
      const kC = cC[yC];
      if (!CC.isOpenBesideForest(kC.i, kC.k) || !(yield* CC.hasEnoughOfBothSteps(kC.i, kC.k))) continue;
      if (!gC.some((CC => {
          let {
            i: FC,
            k: wC
          } = CC;
          return Math.hypot(kC.i - FC, kC.k - wC) * zC < IC
        }))) {
        if (yield* FC(kC.i, kC.k)) return [CC.pointX + kC.i * zC, CC.pointZ + kC.k * zC];
        if (gC.push(kC), gC.length >= wC) return null
      }
    }
    return null
  }

  function* wI(CC, FC, zC) {
    if (!(yield* cI(CC, FC, zC))) return null;
    const IC = new FI(CC, FC, zC);
    return yield* II(IC, ((CC, FC) => IC.hasRoomToBuildSteps(CC, FC, (() => !0))))
  }

  function* cI(CC, FC, zC) {
    const IC = Lz.searchRadius + Lz.surroundingsRadius;
    let wC = !1,
      cC = !1;
    for (let gC = -IC; gC <= IC; gC += 30) {
      yield;
      for (let yC = -IC; yC <= IC; yC += 30) {
        const IC = sz(CC(FC + gC, zC + yC));
        if (wC ||= IC === ez.Forest, cC ||= IC === ez.Open, wC && cC) return !0
      }
    }
    return !1
  }
  var gI = function(CC) {
    return CC[CC.Water = 1] = "Water", CC[CC.CaveOpening = 2] = "CaveOpening", CC[CC.Occupied = 4] = "Occupied", CC
  }(gI || {});

  function yI(CC) {
    const FC = new Int16Array(mz.v * mz.v * 2);
    let zC = 0;
    for (let IC = 0; IC < mz.v; IC++)
      for (let wC = 0; wC < mz.v; wC++) {
        const {
          Qw: cC,
          hasWater: gC,
          hasCaveOpening: yC,
          isOccupied: kC
        } = CC(IC, wC);
        FC[zC++] = cC, FC[zC++] = (gC ? gI.Water : 0) | (yC ? gI.CaveOpening : 0) | (kC ? gI.Occupied : 0)
      }
    return FC
  }
  class kI {
    constructor(CC, FC, IC, wC, cC, gC, yC, kC, GC) {
      var vC, pC, nC;
      let MC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {
        Uc: !1
      };
      this.defaultGenerator = void 0, this.layerEntries = void 0;
      const {
        Uc: NC
      } = MC, iC = null !== (vC = null === yC || void 0 === yC ? void 0 : yC.Jc) && void 0 !== vC ? vC : null, {
        WorldGenerator: tC
      } = zC(66874), JC = GI(null !== (pC = null === yC || void 0 === yC ? void 0 : yC.vc) && void 0 !== pC ? pC : null, kC, FC);
      this.defaultGenerator = new tC(CC, FC, IC, wC, cC, gC, null, JC, GC, NC, iC);
      const fC = null !== (nC = null === yC || void 0 === yC ? void 0 : yC.layers) && void 0 !== nC ? nC : [];
      pI(fC, FC), this.layerEntries = fC.map((zC => ({
        layer: zC,
        generator: new tC(CC, FC, IC, wC, cC, gC, zC, null, GC, NC, iC)
      })))
    }
    getChunk(CC, FC, zC, IC) {
      for (const {
          layer: wC,
          generator: cC
        }
        of this.layerEntries)
        if (zC >= wC.Zw && zC < wC.Ew) return cC.getChunk(CC, FC, zC - wC.Qw, IC);
      return this.defaultGenerator.getChunk(CC, FC, zC, IC)
    }
    setCaveFreeStarts(CC) {
      this.defaultGenerator.setCaveFreeStarts(CC);
      for (const {
          generator: FC
        }
        of this.layerEntries) FC.setCaveFreeStarts(CC)
    }
    getBiomeSelector() {
      return this.defaultGenerator.biomeSelector
    }
    getPrefabLootChests(CC, FC, zC, IC, wC) {
      return this.defaultGenerator.getPrefabLootChests(CC, FC, zC, IC, wC)
    }
    getGroundColumn(CC, FC) {
      return this.defaultGenerator.getGroundColumn(CC, FC)
    }
    getGroundColumns(CC, FC) {
      return yI(((zC, IC) => this.getGroundColumn(CC + zC, FC + IC)))
    }
    getBiomeForestEdge(CC, FC) {
      const zC = wI(((CC, FC) => this.getBiomeSelector().getBiome(CC, FC).biome), CC, FC);
      for (;;) {
        const CC = zC.next();
        if (!0 === CC.done) return CC.value
      }
    }
    getTreeGenerator() {
      return this.defaultGenerator.treeGenerator
    }
    getOresForChunkColumn(CC, FC) {
      return this.defaultGenerator.getOresForChunkColumn(CC, FC)
    }
  }

  function GI(CC, FC, zC) {
    if (null === CC) return null;
    for (const yC of CC.tc) fI(yC, zC);
    const IC = CC.terrain;
    if (null === IC) return {
      tc: CC.tc,
      buildBiomes: null
    };
    const wC = Object.hasOwn(FC, IC.name) ? FC[IC.name] : void 0;
    if (void 0 === wC) {
      const CC = Object.keys(FC);
      throw new Error(`Custom world-gen terrain "${IC.name}" is not in this generator's catalogue (${CC.length>0?CC.join(", "):"empty"})`)
    }
    const cC = wC(),
      gC = vI(IC, cC);
    return {
      tc: CC.tc,
      buildBiomes: CC => cC.buildBiomes(CC, gC)
    }
  }

  function vI(CC, FC) {
    if (!FC.parseOptions) {
      if (null !== CC.Nc) throw new Error(`Custom world-gen terrain "${CC.name}" takes no options`);
      return null
    }
    let zC = null;
    if (null !== CC.Nc) try {
      zC = JSON.parse(CC.Nc)
    } catch (IC) {
      throw new Error(`Custom world-gen terrain "${CC.name}" has invalid optionsJson: ${String(IC)}`, {
        cause: IC
      })
    }
    return FC.parseOptions(zC)
  }

  function pI(CC, FC) {
    for (const IC of CC) nI(IC, FC);
    const zC = [...CC].sort(((CC, FC) => CC.Zw - FC.Zw));
    for (let IC = 1; IC < zC.length; IC++)
      if (zC[IC].Zw < zC[IC - 1].Ew) throw new Error(`Custom world-gen layers overlap: [${zC[IC-1].Zw}, ${zC[IC-1].Ew}) and [${zC[IC].Zw}, ${zC[IC].Ew})`)
  }

  function nI(CC, FC) {
    if (CC.Zw >= CC.Ew) throw new Error(`Custom world-gen layer has minY (${CC.Zw}) >= maxY (${CC.Ew})`);
    if (CC.Zw % mz.v !== 0 || CC.Ew % mz.v !== 0 || CC.Qw % mz.v !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${mz.v}); got minY=${CC.Zw}, maxY=${CC.Ew}, groundY=${CC.Qw}`);
    if (MI(CC.uw, FC), 0 === CC.ow.length) throw new Error("Custom world-gen layer must have at least one biome");
    let zC = 0;
    for (const IC of CC.ow) JI(IC, FC), zC += IC.frequency;
    if (zC <= 0) throw new Error("Custom world-gen layer biome frequencies must sum to > 0");
    for (const IC of CC.gc) fI(IC, FC)
  }

  function MI(CC, FC) {
    if (void 0 === (0, mz.y)(CC.dw, FC)) throw new Error(`Custom world-gen caves lavaPitBlock "${CC.dw}" not found in blockMetadata`);
    if (CC.hw)
      for (const zC of CC.hw) NI(zC, FC)
  }

  function NI(CC, FC) {
    const {
      blockName: zC,
      Bw: IC,
      Xw: wC,
      mw: cC
    } = CC;
    if (void 0 === (0, mz.y)(zC, FC)) throw new Error(`Custom world-gen cave decoration blockName "${zC}" not found in blockMetadata`);
    if (!IC && !wC && !cC) throw new Error(`Custom world-gen cave decoration "${zC}" must allow at least one of floor/walls/ceiling anchoring`);
    if (wC)
      for (const gC of ["meta|rot1|side", "meta|rot2|side", "meta|rot3|side", "meta|rot4|side"]) iI(zC, gC, FC);
    if (cC && iI(zC, "meta|rot1|top", FC), tI(CC.Lw, zC, "Lw"), tI(CC.lw, zC, "lw"), !Number.isInteger(CC.ew) || CC.ew < 0) throw new Error(`Custom world-gen cave decoration "${zC}" minPlacements must be a non-negative integer, got ${CC.ew}`);
    if (!(0, mz.C)(CC.jw) && (tI(CC.jw.Yw, zC, "depthRamp.deepClusterChance"), CC.jw.rw <= CC.jw.Aw)) throw new Error(`Custom world-gen cave decoration "${zC}" deepY must be strictly smaller than shallowY, but ${CC.jw.rw} <= ${CC.jw.Aw} `)
  }

  function iI(CC, FC, zC) {
    const IC = `${CC}|${FC}`;
    if (void 0 === (0, mz.y)(IC, zC)) throw new Error(`Custom world-gen cave decoration "${CC}" is missing directional variant "${IC}" required for wall/ceiling anchoring`)
  }

  function tI(CC, FC, zC) {
    if (CC < 0 || CC > 1) throw new Error(`Custom world-gen cave decoration "${FC}" ${zC} must be in [0, 1], got ${CC}`)
  }

  function JI(CC, FC) {
    if (CC.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${CC.frequency}`);
    if (void 0 === (0, mz.y)(CC.Fc, FC)) throw new Error(`Custom world-gen biome topsoilBlock "${CC.Fc}" not found in blockMetadata`);
    if (void 0 === (0, mz.y)(CC.zc, FC)) throw new Error(`Custom world-gen biome lowsoilBlock "${CC.zc}" not found in blockMetadata`);
    if (0 === CC.Ic.length) throw new Error("Custom world-gen biome must have at least one stoneType");
    for (const zC of CC.Ic) {
      if (zC.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${zC.frequency}`);
      if (void 0 === (0, mz.y)(zC.blockName, FC)) throw new Error(`Custom world-gen biome stoneType blockName "${zC.blockName}" not found in blockMetadata`)
    }
  }

  function fI(CC, FC) {
    if (void 0 === (0, mz.y)(CC.blockName, FC)) throw new Error(`Custom world-gen ore blockName "${CC.blockName}" not found in blockMetadata`);
    if (CC.radius < 0) throw new Error(`Custom world-gen ore "${CC.blockName}" radius must be >= 0, got ${CC.radius}`);
    if (CC.kc <= 0) throw new Error(`Custom world-gen ore "${CC.blockName}" minDistBetweenDeposits must be > 0, got ${CC.kc}`);
    if (CC.Zw > CC.Ew) throw new Error(`Custom world-gen ore "${CC.blockName}" minY (${CC.Zw}) must be <= maxY (${CC.Ew})`);
    if (CC.Gc < 0 || CC.Gc > 1) throw new Error(`Custom world-gen ore "${CC.blockName}" spawnChance must be in [0, 1], got ${CC.Gc}`)
  }
  class UI {
    constructor() {
      this.numbers = [], this.units = []
    }
    f() {
      for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
      for (const IC of FC) this.numbers.push(IC)
    }
    bool(CC) {
      this.numbers.push(CC ? 1 : 0)
    }
    opt(CC) {
      this.bool(null !== CC), null !== CC && this.f(CC)
    }
    str(CC) {
      this.numbers.push(CC.length);
      for (let FC = 0; FC < CC.length; FC++) this.units.push(CC.charCodeAt(FC))
    }
    octaves(CC) {
      this.numbers.push(CC.seeds.length), CC.seeds.forEach(((FC, zC) => {
        this.str(FC), this.f(CC.amplitudes[zC], CC.frequencies[zC])
      }))
    }
    points(CC) {
      this.str(CC.seed), this.f(CC.gridSize, CC.minDistance, CC.shapeSize)
    }
    jitter(CC) {
      this.str(CC.seed), this.f(CC.gridSize, CC.minDistance)
    }
    Sk(CC) {
      this.f(CC.cumulative.length, ...CC.cumulative)
    }
    encoded() {
      return [Float64Array.from(this.numbers), Uint16Array.from(this.units)]
    }
  }

  function SI(CC) {
    const FC = new UI;
    FC.f(CC.ow.length);
    for (const zC of CC.ow) "wasteland" in zC ? FC.f(2) : "snow" in zC ? FC.f(1, zC.snow, zC.stone, zC.grass, zC.rockyDirt, zC.dirt) : FC.f(0, zC.topsoil, zC.lowsoil);
    FC.f(CC.uw.length);
    for (const zC of CC.uw) "Sk" in zC ? (FC.bool(!0), FC.Sk(zC.Sk), FC.f(...zC.values)) : (FC.bool(!1), FC.f(zC.block));
    return FC.f(CC.priority.length, ...CC.priority), FC.f(CC.bedrock, CC.dirt, CC.grass), FC.bool(null !== CC.overlays), null !== CC.overlays && PI(FC, CC.overlays), FC.encoded()
  }

  function PI(CC, FC) {
    const {
      trees: zC
    } = FC;
    CC.f(zC.maxHeight, zC.types.length);
    for (const IC of zC.types) CC.bool(null !== IC), null !== IC && (CC.f(IC.trunk, IC.trunkBase, IC.leaves), CC.bool(null !== IC.leavesWithDrop), null !== IC.leavesWithDrop && CC.f(IC.leavesWithDrop), CC.f(IC.canopy));
    for (const {
        bottomOffset: IC,
        topOffset: wC,
        radius: cC,
        levels: gC
      }
      of zC.canopies) {
      CC.f(IC, wC, cC);
      for (const FC of gC) CC.bool(null !== FC), null !== FC && CC.f(FC.length, ...FC)
    }
    CC.f(zC.dead, zC.fallenLog, zC.deadWoods.length, ...zC.deadWoods, ...zC.vines), CC.str(FC.seed), CC.jitter(FC.riverbed), CC.f(FC.spanWater, FC.stillWater, FC.sand, FC.clay, FC.chalk)
  }
  const WI = new Int32Array(0);

  function VI(CC, FC) {
    const zC = new Error(FC);
    throw CC(zC), zC
  }

  function aI(CC) {
    return FC => {
      try {
        return FC()
      } catch (zC) {
        throw CC(zC), zC
      }
    }
  }

  function HI(CC, FC, zC) {
    let {
      wasmView: IC,
      WasmBufferView: wC
    } = FC;
    const cC = CC.uM;
    let gC = null;
    const yC = CC => VI(zC, `world-gen fill has no fill ${CC}`),
      kC = aI(zC);
    return {
      addFill: FC => {
        const [zC, IC] = SI(FC);
        return kC((() => CC.EM(zC, IC)))
      },
      addSchematic: (FC, zC, IC, wC, cC) => kC((() => CC.XM(FC, zC, IC, wC, cC))),
      addLook: (FC, zC, IC) => kC((() => CC.dM(FC, zC, IC))),
      fillColumn: (FC, zC, IC, wC, cC) => {
        const gC = kC((() => {
          var gC, yC, kC;
          return CC.qM(FC, zC, IC, cC.heightmap, cC.biomeIds, cC.stoneIds, cC.uw, cC.gc, cC.hw, cC.banks, cC.flora, cC.trees, cC.water, cC.lilyPads, cC.hasWater, null !== (gC = cC.prefabs) && void 0 !== gC ? gC : WI, null !== cC.prefabs, cC.minTerrainHeight, cC.maxTerrainHeight, null !== (yC = null === wC || void 0 === wC ? void 0 : wC.x) && void 0 !== yC ? yC : NaN, null !== (kC = null === wC || void 0 === wC ? void 0 : wC.z) && void 0 !== kC ? kC : NaN)
        }));
        return 3 === gC && yC(FC), gC === Xz.r
      },
      fillChunk: (CC, FC, IC, wC, gC) => {
        let kC;
        try {
          var GC, vC;
          kC = cC(CC, FC, IC, wC, null !== (GC = null === gC || void 0 === gC ? void 0 : gC.x) && void 0 !== GC ? GC : NaN, null !== (vC = null === gC || void 0 === gC ? void 0 : gC.z) && void 0 !== vC ? vC : NaN)
        } catch (pC) {
          throw zC(pC), pC
        }
        return 3 === kC ? yC(CC) : kC
      },
      fillOut: () => kC((() => (gC ??= new wC(Uint16Array, CC.hM(), 32768), gC.view()))),
      fillChests: FC => kC((() => IC(Int32Array, CC.QM(), 4 * FC)))
    }
  }

  function RI(CC, FC, zC, IC) {
    let {
      wasmView: wC
    } = FC;
    const cC = aI(zC),
      gC = (CC, FC) => 3 === CC ? VI(zC, `world-gen has no ${FC}`) : CC;
    return {
      makeChunk: (FC, zC, wC, yC, kC, GC, vC) => {
        const pC = cC((() => {
          var cC, gC;
          return 0 !== GC.length && IC(GC), CC.RM(FC, zC, wC, yC, kC, GC.length, null !== (cC = null === vC || void 0 === vC ? void 0 : vC.x) && void 0 !== cC ? cC : NaN, null !== (gC = null === vC || void 0 === vC ? void 0 : vC.z) && void 0 !== gC ? gC : NaN)
        }));
        return gC(pC, `terrain ${FC} or fill ${zC}`)
      },
      chunkPrefabs: () => cC((() => wC(Float64Array, CC.xM(), CC.bM()).slice())),
      finishChunk: (FC, zC, IC, wC, yC) => {
        const kC = cC((() => CC.aM(FC, zC, IC, wC, yC)));
        return gC(kC, `fill ${FC}`)
      }
    }
  }

  function OI(CC, FC) {
    CC.f(FC.multiplier, FC.offset)
  }

  function bI(CC, FC) {
    CC.f(FC.slots, FC.qualities.length);
    for (const zC of FC.qualities) {
      CC.f(zC.categories.length);
      for (const FC of zC.categories) {
        OI(CC, FC.numItems), CC.Sk(FC.Sk), CC.f(FC.items.length);
        for (const zC of FC.items) {
          CC.str(zC.name), CC.bool(null !== zC.amount), null !== zC.amount && OI(CC, zC.amount), CC.bool(null !== zC.mob), null !== zC.mob && CC.str(zC.mob), CC.f(zC.perks.length);
          for (const FC of zC.perks) CC.str(FC)
        }
      }
      CC.f(zC.enchantProbability), CC.str(zC.tier), CC.f(zC.enchantments)
    }
    CC.Sk(FC.adjectives), CC.f(FC.adjectiveNames.length);
    for (const zC of FC.adjectiveNames) CC.str(zC);
    CC.str(FC.alphabet)
  }

  function xI(CC) {
    const FC = new UI;
    return FC.str(CC.seed), bI(FC, CC), FC.encoded()
  }

  function ZI(CC) {
    const FC = new UI;
    FC.str(CC.seed), FC.f(CC.prefabRadius, CC.wZ.length);
    for (const zC of CC.wZ) FC.f(zC.prefabType, zC.density), FC.jitter(zC.points);
    FC.Sk(CC.rotation), FC.Sk(CC.mirror), FC.f(CC.rotationValues.length, ...CC.rotationValues), FC.f(CC.mirrorValues.length);
    for (const zC of CC.mirrorValues) FC.bool(zC);
    FC.f(CC.prefabs.length);
    for (const zC of CC.prefabs) {
      FC.f(...zC.dims), FC.bool(zC.centreGrounding), FC.f(zC.groundingPoints.length);
      for (const CC of zC.groundingPoints) FC.f(...CC);
      FC.f(zC.groundingRadius), FC.bool(null !== zC.underground), null !== zC.underground && FC.f(...zC.underground), FC.f(zC.yOffset), FC.bool(zC.transformations), FC.f(zC.clearingRadiusSq);
      for (const CC of [zC.chests, zC.spawners]) {
        FC.f(CC.length);
        for (const zC of CC) FC.f(...zC.local), FC.Sk(zC.Sk)
      }
    }
    FC.f(CC.ow.length);
    for (const zC of CC.ow) {
      for (const CC of zC.tables) FC.bool(null !== CC), null !== CC && (FC.f(CC.density), FC.Sk(CC.Sk), FC.f(CC.prefabs.length, ...CC.prefabs));
      FC.opt(zC.lakeEdgeMax), FC.opt(zC.maxRelief), FC.bool(zC.clearsSinkholes), FC.opt(zC.treeMinDist), FC.f(zC.densityDist, zC.treeChances.length);
      for (const CC of zC.treeChances) FC.f(...CC);
      FC.f(zC.totalTreeChance)
    }
    FC.points(CC.treePoints), FC.f(CC.treeMin, CC.treeMax, CC.maxTreeRadius, CC.treeInfos.length);
    for (const zC of CC.treeInfos) FC.f(zC.minHeight, zC.maxHeight, zC.vineProbability);
    return FC.f(CC.fallenLogType), FC.encoded()
  }

  function EI(CC) {
    const FC = new UI;
    FC.str(CC.seed), FC.f(CC.gc.length);
    for (const IC of CC.gc) FC.f(IC.Vy, IC.radius, IC.Zw, IC.Ew, IC.Gc), FC.jitter(IC.points);
    const {
      hw: zC
    } = CC;
    FC.jitter(zC.points), FC.f(zC.configs.length);
    for (const IC of zC.configs) {
      FC.f(IC.anchors.length);
      for (const CC of IC.anchors) FC.f(...CC.offset, CC.Vy), FC.bool(CC.below);
      FC.f(IC.clusterBoxSize, IC.lw, IC.ew, IC.Lw), FC.bool(null !== IC.ramp), null !== IC.ramp && FC.f(...IC.ramp)
    }
    FC.f(zC.maxHalfBox, zC.air.length);
    for (const IC of zC.air) FC.bool(IC);
    FC.f(CC.floras.length);
    for (const IC of CC.floras) {
      FC.str(IC.seed), FC.f(...IC.chances, ...IC.ids, IC.cactusChance, IC.maxCactusHeight);
      const {
        flowers: CC
      } = IC;
      if (FC.bool(null !== CC), null !== CC) {
        FC.points(CC.points), FC.f(CC.flowers.length);
        for (const zC of CC.flowers) FC.f(zC.patchChance, zC.insidePatchSpawnChance, zC.patchRadius, zC.Vy);
        FC.f(CC.maxPatchRadius, CC.totalPatchChance)
      }
    }
    FC.f(CC.ow.length);
    for (const IC of CC.ow) {
      FC.f(IC.topwaterBlock), FC.bool(IC.hasScatteredLakes), FC.f(IC.maxFloraHeight);
      const {
        flora: CC
      } = IC;
      FC.bool("number" !== typeof CC), "number" === typeof CC ? FC.f(CC) : FC.f(CC.salt, ...CC.chances, CC.outcropChance)
    }
    return FC.f(CC.baseFlora, CC.lilyPadId), FC.encoded()
  }

  function QI(CC) {
    const FC = new UI;
    FC.str(CC.seed), FC.f(CC.ow.length);
    for (const cC of CC.ow) {
      const {
        height: CC
      } = cC;
      if ("octaves" === CC.kind) FC.f(0), FC.octaves(CC.octaves);
      else if ("wasteland" === CC.kind) {
        const {
          tables: zC
        } = CC;
        FC.f(2, zC.look, zC.heights.length);
        for (const CC of zC.heights) FC.octaves(CC);
        FC.f(zC.canyonCut, zC.outcropChance, zC.lowsoil, zC.strataDepth)
      } else FC.f(1, CC.ridgedAmplitude), FC.octaves(CC.ridged1), FC.octaves(CC.ridged2), FC.octaves(CC.nonRidged);
      FC.f(cC.offsettedHeight), FC.bool(cC.hasScatteredLakes), FC.f(cC.minDistanceFromOrigin, cC.waterKept)
    }
    FC.f(CC.entries.length);
    for (const cC of CC.entries) FC.f(cC.biome, cC.frequency, cC.altEntry, cC.stoneIds.length, ...cC.stoneIds, ...cC.stoneFrequencies, cC.stonesTotalFrequency);
    FC.f(CC.biomesTotalFrequency), FC.points(CC.biomePoints), FC.octaves(CC.biomeOffset), FC.f(CC.biomeOffsetBound), FC.octaves(CC.globalOffset), FC.octaves(CC.perturb), FC.bool(CC.Dw);
    const {
      water: zC
    } = CC;
    FC.str(zC.seed), FC.f(zC.gridSize, zC.cellCenterMaxOffset, zC.riverMaxWidth, zC.riverMaxWidthAtFlux, zC.lakeMinRadius, zC.lakeMaxRadius, zC.lakeMaxRadiusAtFlux, zC.noLakeFluxCutoff, zC.widthOffset, zC.needOutsideWaterDist), FC.octaves(zC.lakeRadiusNoise), FC.f(zC.lakeRadiusNoiseAmplitude);
    const IC = CC.scatteredLakes;
    FC.str(IC.seed), FC.points(IC.points), FC.f(IC.minRadius, IC.maxRadius, IC.minGapFromHydrologyWater, IC.needOutsideWaterDist), FC.octaves(IC.lakeRadiusNoise), FC.f(IC.lakeRadiusNoiseAmplitude);
    const {
      wasteland: wC
    } = CC;
    if (FC.bool(null !== wC), null !== wC) {
      FC.f(wC.salt);
      for (const CC of [wC.globalHeight, wC.canyon, wC.canyonWarp, wC.canyonMask, wC.patch, wC.fine]) FC.octaves(CC);
      FC.f(...wC.blocks)
    }
    return FC.encoded()
  }
  const DI = new Float64Array(0),
    uI = new Uint16Array(0);

  function qI(CC, FC, zC) {
    const [IC, wC, cC, gC, yC, kC, GC, vC] = FC, pC = FC[8], nC = FC[9], MC = 1 === FC[10], NC = CC(Int32Array, IC, cC + gC + yC + kC + GC);
    let iC = 0;
    const tC = CC => {
        const FC = NC.slice(iC, iC + CC);
        return iC += CC, FC
      },
      JC = tC(cC),
      fC = tC(gC),
      UC = tC(yC),
      SC = tC(kC),
      PC = tC(GC);
    let WC = null;
    if (zC & Xz.R) {
      const FC = CC(Float64Array, wC, vC);
      WC = [];
      for (let CC = 0; CC + 3 < FC.length; CC += 4) WC.push({
        x: FC[CC],
        y: FC[CC + 1],
        z: FC[CC + 2],
        Vy: FC[CC + 3]
      })
    }
    const [VC, aC, HC, RC] = FC.subarray(11, 15), OC = 0 === RC ? null : CC(Float64Array, VC, aC + HC);
    return {
      gc: zC & Xz.U ? JC : null,
      hw: WC,
      surface: zC & Xz.X ? {
        minTerrainHeight: pC,
        maxTerrainHeight: nC,
        hasWater: MC,
        water: fC,
        banks: UC,
        flora: SC,
        lilyPads: PC
      } : null,
      prefabs: null !== OC && RC & Xz.O ? OC.slice(0, aC) : null,
      trees: null !== OC && RC & Xz.P ? OC.slice(aC, aC + HC) : null
    }
  }
  const dI = new WeakMap;

  function hI(CC, FC, zC) {
    var IC;
    const {
      wasmView: wC,
      WasmBufferView: cC
    } = FC, gC = CC.rM, yC = CC.fM;
    let kC = null;
    const GC = () => (kC ??= {
        heights: new cC(Float64Array, CC.VM(), 2048),
        chunk: new cC(Int16Array, CC.tM(), 32768),
        column: new cC(Float64Array, CC.WM(), 32)
      }, kC),
      vC = (CC, FC) => 1 === CC || 0 !== CC && VI(zC, `world-gen caves has no generator ${FC}`);
    let pC = null;
    const nC = () => (pC ??= {
        fixed: new cC(Float64Array, CC.pN(), 5 * Xz.x),
        heightmap: new cC(Int16Array, CC.nN(), 4096),
        biomeIds: new cC(Int16Array, CC.cN(), 1024),
        stoneIds: new cC(Int16Array, CC.NN(), 1024),
        uw: new cC(Int16Array, CC.gN(), 32768),
        column: new cC(Float64Array, CC.vN(), 6)
      }, pC),
      MC = (CC, FC) => {
        if (0 === FC.length) return;
        const zC = CC.fixed.view();
        FC.forEach(((CC, FC) => {
          const IC = 5 * FC;
          zC[IC] = CC.bottomLeftX, zC[IC + 1] = CC.bottomLeftZ, zC[IC + 2] = CC.topRightX, zC[IC + 3] = CC.topRightZ, zC[IC + 4] = CC.floorY
        }))
      },
      NC = CC => VI(zC, `world-gen terrain has no generator ${CC}`),
      iC = (CC, FC) => 1 === CC || 3 === CC || 0 === CC ? CC : NC(FC),
      tC = (CC, FC) => 1 === CC || 0 === CC ? CC : NC(FC),
      JC = CC.kN,
      fC = CC.iN;
    let UC = null,
      SC = null;
    const PC = new TextDecoder,
      WC = aI(zC),
      VC = CC.oM,
      aC = null !== (IC = dI.get(VC)) && void 0 !== IC ? IC : {
        value: 0
      };
    return dI.set(VC, aC), {
      fill: HI(CC, FC, zC),
      chunk: RI(CC, FC, zC, (CC => {
        MC(nC(), CC)
      })),
      generation: aC,
      reset: () => {
        aC.value++, WC((() => {
          VC()
        }))
      },
      addOctaves: (FC, zC, IC) => {
        const [wC, cC] = BI(FC);
        return WC((() => CC.jM(wC, cC, Float64Array.from(zC), Float64Array.from(IC))))
      },
      addThreshold: (FC, zC, IC, wC, cC, gC) => {
        const [yC, kC] = BI(FC);
        return WC((() => CC.YM(yC, kC, Float64Array.from(zC), Float64Array.from(IC), Float64Array.from(wC), cC, gC)))
      },
      octaves: (CC, FC, IC) => {
        let wC;
        try {
          wC = gC(CC, FC, IC)
        } catch (cC) {
          throw zC(cC), cC
        }
        return wC !== wC && FC - FC === 0 && IC - IC === 0 ? VI(zC, `world-gen noise has no octaves ${CC}`) : wC
      },
      poissonCell: (FC, zC, IC, wC, cC) => {
        var gC;
        const yC = TI(FC);
        return null !== (gC = WC((() => CC.FN(yC, zC, IC, wC, cC)))) && void 0 !== gC ? gC : null
      },
      poissonCellVariable: (FC, zC, IC, wC, cC, gC, yC) => {
        const kC = TI(FC),
          GC = {
            threw: !1,
            error: void 0
          },
          vC = (CC, FC) => {
            try {
              return yC(CC, FC)
            } catch (zC) {
              return GC.threw = !0, GC.error = zC, NaN
            }
          },
          pC = WC((() => CC.zN(kC, zC, IC, wC, cC, gC, vC)));
        if (GC.threw) throw GC.error;
        return null !== pC && void 0 !== pC ? pC : null
      },
      addCaves: FC => {
        const zC = TI(FC);
        return WC((() => CC.NM(zC)))
      },
      cavesChunk: (FC, zC, IC, wC) => {
        const cC = WC((() => (GC().heights.view().set(wC), CC.iM(FC, zC, IC))));
        return vC(cC, FC) ? GC().chunk.view().slice() : null
      },
      cavesColumn: (CC, FC, IC, wC, cC) => {
        let gC, kC;
        try {
          kC = GC().column, gC = yC(CC, FC, IC, wC, cC)
        } catch (pC) {
          throw zC(pC), pC
        }
        return vC(gC, CC) ? kC.view() : null
      },
      addTerrain: (FC, zC, IC, wC) => {
        const [cC, gC] = QI(FC), [yC, kC] = null === IC ? [DI, uI] : EI(IC), [GC, vC] = null === wC ? [DI, uI] : ZI(wC);
        return WC((() => CC.wN(cC, gC, null !== zC && void 0 !== zC ? zC : 4294967295, yC, kC, GC, vC)))
      },
      terrainChunk: (FC, zC, IC, wC, cC) => {
        const gC = WC(nC),
          yC = WC((() => {
            var yC, kC;
            return MC(gC, wC), CC.yN(FC, zC, IC, wC.length, null !== (yC = null === cC || void 0 === cC ? void 0 : cC.x) && void 0 !== yC ? yC : NaN, null !== (kC = null === cC || void 0 === cC ? void 0 : cC.z) && void 0 !== kC ? kC : NaN)
          }));
        return 0 === iC(yC, FC) ? null : {
          heightmap: gC.heightmap.view(),
          biomeIds: gC.biomeIds.view(),
          stoneIds: gC.stoneIds.view(),
          uw: 1 === yC ? gC.uw.view() : null
        }
      },
      terrainColumn: (CC, FC, IC, wC, cC, gC, yC) => {
        let kC, GC;
        try {
          var vC, pC;
          const zC = nC();
          GC = zC.column, MC(zC, gC), kC = JC(CC, FC, IC, wC, cC, gC.length, null !== (vC = null === yC || void 0 === yC ? void 0 : yC.x) && void 0 !== vC ? vC : NaN, null !== (pC = null === yC || void 0 === yC ? void 0 : yC.z) && void 0 !== pC ? pC : NaN)
        } catch (NC) {
          throw zC(NC), NC
        }
        return 1 === iC(kC, CC) ? GC.view() : null
      },
      terrainSurface: (FC, zC, IC, gC) => {
        const yC = WC((() => fC(FC, zC, IC, gC)));
        return 1 !== tC(yC, FC) ? null : WC((() => (UC ??= new cC(Float64Array, CC.tN(), 15), qI(wC, UC.view(), gC))))
      },
      addLoot: FC => {
        const [zC, IC] = xI(FC);
        return WC((() => CC.lM(zC, IC)))
      },
      lootChest: (FC, IC, gC, yC, kC) => {
        let GC, vC = null;
        try {
          if (GC = CC.eM(FC, IC, gC, yC, kC), 1 === GC) {
            SC ??= new cC(Float64Array, CC.sM(), 2);
            const [FC, zC] = SC.view();
            vC = PC.decode(wC(Uint8Array, FC, zC))
          }
        } catch (pC) {
          throw zC(pC), pC
        }
        return 1 === GC || 0 === GC ? vC : VI(zC, `world-gen loot has no generator ${FC}`)
      }
    }
  }

  function TI(CC) {
    const FC = new Uint16Array(CC.length);
    return XI(CC, FC, 0), FC
  }

  function BI(CC) {
    let FC = 0;
    for (const cC of CC) FC += cC.length;
    const zC = new Uint16Array(FC),
      IC = new Uint32Array(CC.length);
    let wC = 0;
    return CC.forEach(((CC, FC) => {
      wC = XI(CC, zC, wC), IC[FC] = CC.length
    })), [zC, IC]
  }

  function XI(CC, FC, zC) {
    for (let IC = 0; IC < CC.length; IC++) FC[zC + IC] = CC.charCodeAt(IC);
    return zC + CC.length
  }
  const mI = "buildAFactory2/wasteland",
    LI = {
      blockName: "Uranium Ore",
      radius: 2,
      kc: 10,
      Zw: -98,
      Ew: -78,
      Gc: .4
    },
    lI = [{
      blockName: "Copper Ore",
      radius: 2,
      kc: 6,
      Zw: -40,
      Ew: 20,
      Gc: .6
    }, {
      blockName: "Voltite Ore",
      radius: 2,
      kc: 10,
      Zw: -75,
      Ew: -55,
      Gc: .4
    }],
    eI = {
      name: mI,
      Nc: null
    };
  const sI = {
    [mI]: () => zC(66746).d
  };
  Math.round(29.999999999999996);
  const jI = 0,
    KI = 1,
    YI = 2;
  const rI = "1336701983750492191";

  function AI() {
    {
      if ("undefined" === typeof window) return !1;
      const CC = window.location.hostname;
      return CC.includes("preprod") || CC.includes(rI)
    }
  }
  const oI = [8, 11, 15, 16, 17, 18, 19],
    Cw = [];
  for (let aw = 0; aw <= 30; aw++) oI.includes(aw) || Cw.push(10 * aw);
  const Fw = Cw;
  Fw.filter((CC => 0 !== CC));
  const zw = function(CC) {
      if (void 0 === CC || "" === CC) return 0;
      const FC = Number(CC);
      if (!Fw.includes(FC)) throw new Error(`Invalid port offset "${CC}". Must be one of: ${Fw.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
      return FC
    }("0"),
    Iw = 4500;

  function ww(CC, FC) {
    const zC = {};
    for (const IC of Object.keys(CC)) zC[IC] = CC[IC] + FC;
    return zC
  }
  const gw = {
      1: 6585,
      2: 6586,
      3: 6587
    },
    yw = {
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
    kw = {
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
  ! function(CC) {
    const FC = AI() ? gw : yw;
    ww(FC, CC), ww(kw, CC)
  }(zw);
  const Gw = {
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
  !0 === Gw.offlineMode && (console.log("Booting in offline mode..."), !1 === Gw.useLocalDatabase && console.log("useLocalDatabase is false in offline mode. Setting useLocalDatabase to true."), Gw.useLocalDatabase = !0, !0 === Gw.greenlightChecksEnabled && console.log("greenlightChecksEnabled is true in offline mode. Setting greenlightChecksEnabled to false."), Gw.greenlightChecksEnabled = !1, Gw.useBillingSandbox = !0);
  const vw = 10,
    pw = 3,
    nw = (Gw.greenlightChecksEnabled, Gw.greenlightChecksEnabled, {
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
  const Mw = new Set;
  for (const aw in nw) {
    const CC = nw[aw].code;
    if (Mw.has(CC)) throw new Error(`Duplicate leave code: ${CC}`);
    Mw.add(CC)
  }! function() {
    const CC = iw(vw + 1, pw + 1);
    let FC = CC;
    for (; Nw(FC) < CC;) FC++
  }();

  function Nw(CC) {
    return CC - Math.floor(CC / 6)
  }

  function iw(CC, FC) {
    const zC = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && FC >= 2 && CC >= 2.5,
      IC = Math.max(CC, FC);
    let wC = 0;
    for (let cC = -IC; cC <= IC; cC++)
      for (let gC = -IC; gC <= IC; gC++)
        for (let yC = -IC; yC <= IC; yC++) tw(CC, FC, cC, zC && 1 === Math.abs(gC) ? 0 : gC, yC) && wC++;
    return wC
  }

  function tw(CC, FC, zC, IC, wC) {
    const cC = zC * zC + wC * wC;
    return CC === FC ? cC + IC * IC <= CC * CC : CC > FC ? Math.abs(IC) <= FC && cC + IC * IC <= CC * CC : cC <= CC * CC && cC + IC * IC <= FC * FC
  }
  const Jw = 65536;
  ! function(CC) {
    const FC = 6815744 + (zC = CC, Math.floor(33554432 * zC / 6144)) + 135680 * CC;
    var zC;
    Math.ceil((85983232 + FC) / Jw)
  }(6144);

  function fw(CC, FC, zC) {
    let IC = 0,
      wC = -1,
      cC = !1;
    const gC = () => {
      if (cC) return;
      let gC;
      IC = 0;
      try {
        gC = CC.stats()
      } catch (yC) {
        return cC = !0, void zC(yC)
      }
      wC = gC.memoryBytes, FC(gC)
    };
    return {
      now: gC,
      afterJob: () => {
        IC++, (IC >= 64 || CC.memoryBytes() !== wC) && gC()
      }
    }
  }

  function Uw(CC) {
    return Dz(CC)
  }

  function Sw(CC) {
    return {
      ...nC(CC, az, Hz),
      memoryBytes: Rz().buffer.byteLength
    }
  }

  function Pw(CC) {
    return String.fromCharCode(...new Uint8Array(Rz().buffer, CC.aN(), 32))
  }

  function Ww(CC, FC) {
    const zC = CC.RN(),
      IC = 32 + zC,
      wC = FC.byteLength >= IC ? FC : new ArrayBuffer(IC),
      cC = Rz().buffer,
      gC = new Uint8Array(wC, 0, IC);
    return gC.set(new Uint8Array(cC, CC.aN(), 32)), gC.set(new Uint8Array(cC, CC.ON(), zC), 32), {
      bytes: wC,
      len: IC
    }
  }
  const Vw = globalThis.WorkerGlobalScope;
  if (void 0 !== Vw && globalThis instanceof Vw) {
    const CC = Promise.all([zC.e(103), zC.e(102), zC.e(105), zC.e(104), zC.e(106), zC.e(101), zC.e(97)]).then((() => zC(68684))).then((CC => {
      let {
        worldGenMetadata: FC
      } = CC;
      return FC
    }));
    CC.catch((() => {})),
      function(CC, FC) {
        let {
          initWasm: zC = Uw,
          terrains: IC,
          loadTables: wC,
          now: cC,
          loadNoise: gC = uz
        } = FC, yC = 0, kC = null, GC = null, pC = null, nC = null, MC = new Uint16Array(0), NC = !1, iC = null;
        const tC = CC => (iC ??= Sw(CC), iC),
          JC = fw(hz(), (FC => {
            CC.postMessage({
              type: "memory",
              stats: FC
            })
          }), (FC => {
            GC = null, CC.postMessage({
              type: "lost",
              reason: `its memory stats trapped (${String(FC)})`,
              trap: tC(FC)
            })
          })),
          fC = (CC, FC) => {
            if (!GC) throw new Error("no encoder");
            try {
              var zC, IC;
              if (CC !== MC && CC === (null === (zC = pC) || void 0 === zC || null === (IC = zC.fill) || void 0 === IC ? void 0 : IC.fillOut())) GC.WN(FC);
              else {
                const zC = GC.UN();
                new Uint16Array(Rz().buffer, zC, CC.length).set(CC), GC.encode(FC)
              }
              const wC = Pw(GC);
              return NC = !0, wC
            } catch (wC) {
              throw tC(wC), wC
            }
          };

        function UC(FC) {
          if (32 === yC)
            if (zC(FC)) {
              try {
                hz().setCeiling(67108864)
              } catch (IC) {
                return void CC.postMessage({
                  type: "lost",
                  reason: `the memory ceiling was not set (${String(IC)})`
                })
              }
              try {
                pC = hI(gC(), {
                  wasmView: Tz,
                  WasmBufferView: Bz
                }, tC)
              } catch (IC) {
                return void CC.postMessage({
                  type: "lost",
                  reason: `world-gen noise did not start (${String(IC)})`
                })
              }
              try {
                GC = new(uz().jn)
              } catch (IC) {
                return void CC.postMessage({
                  type: "lost",
                  reason: `GeneratedChunkEncoder did not start (${String(IC)})`
                })
              }
              wC().then((FC => {
                kC = FC, CC.postMessage({
                  type: "started"
                }), JC.now()
              }), (FC => {
                CC.postMessage({
                  type: "lost",
                  reason: `the block and item tables did not load (${String(FC)})`
                })
              }))
            } else CC.postMessage({
              type: "lost",
              reason: `wasm did not start (${Pz()})`
            });
          else CC.postMessage({
            type: "lost",
            reason: `chunk size ${yC} is not the encoder's 32`
          })
        }

        function SC(FC, zC, IC, wC, gC) {
          var kC;
          if (null !== iC || !GC) return void CC.postMessage({
            type: "result",
            ticket: FC,
            status: YI,
            workerUs: 0,
            bytes: gC,
            len: 0,
            trap: null !== (kC = iC) && void 0 !== kC ? kC : tC(new Error("no encoder"))
          }, [gC]);
          NC = !1;
          const fC = cC();
          let UC = !1;
          if (nC && pC) {
            MC.fill(0);
            const CC = nC;
            UC = void 0 !== (0, Xz.kb)(pC, (() => CC.getChunk(vC()(MC, [yC, yC, yC]), zC, IC, wC)))
          }
          const SC = (PC = fC, WC = cC(), Math.min(4294967295, Math.max(0, Math.round(1e3 * (WC - PC)))));
          var PC, WC;
          let VC = null;
          if (null === iC && UC && NC) try {
            VC = Ww(GC, gC)
          } catch (aC) {
            tC(aC)
          }
          null !== iC ? (GC = null, CC.postMessage({
            type: "result",
            ticket: FC,
            status: YI,
            workerUs: SC,
            bytes: gC,
            len: 0,
            trap: iC
          }, [gC])) : null === VC ? CC.postMessage({
            type: "result",
            ticket: FC,
            status: KI,
            workerUs: SC,
            bytes: gC,
            len: 0
          }, [gC]) : VC.bytes === gC ? CC.postMessage({
            type: "result",
            ticket: FC,
            status: jI,
            workerUs: SC,
            bytes: gC,
            len: VC.len
          }, [gC]) : CC.postMessage({
            type: "result",
            ticket: FC,
            status: jI,
            workerUs: SC,
            bytes: VC.bytes,
            len: VC.len,
            spare: gC
          }, [VC.bytes, gC]), null === iC && JC.afterJob()
        }
        CC.onmessage = CC => {
          let {
            data: FC
          } = CC;
          switch (FC.type) {
            case "start":
              yC = FC.yn, MC = new Uint16Array(yC * yC * yC), UC(FC.module);
              break;
            case "seed": {
              const {
                settings: CC
              } = FC;
              if (nC = null, null === CC) break;
              if (null === kC || null === pC) throw new Error("a map's seed before the worker started");
              try {
                pC.reset();
                const FC = kC;
                nC = (0, Xz.kb)(pC, (() => new kI(yC, FC.blockMetadata, FC.itemMetadata, CC.aw, !1, CC.Hw, CC.Ow, IC, fC, {
                  Uc: CC.Uc
                })))
              } catch (zC) {
                console.error("[bloxd-wasm-client] the map's world generator did not start", zC)
              }
              break
            }
            case "generate":
              SC(FC.ticket, FC.x, FC.y, FC.z, FC.bytes)
          }
        }
      }(globalThis, {
        terrains: sI,
        loadTables: () => CC,
        now: () => performance.now()
      })
  }
})();