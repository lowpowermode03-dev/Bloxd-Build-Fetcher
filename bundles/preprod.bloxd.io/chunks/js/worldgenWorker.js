/*! For license information please see f61kqq.worldgenWorker.c51e7fc8.chunk.js.LICENSE.txt */
(() => {
  var mm = {
      2229: mm => {
        const xm = "object" === typeof performance && performance && "function" === typeof performance.now ? performance : Date,
          Qm = () => xm.now(),
          am = mm => mm === 1 / 0 || (mm => mm && mm === Math.floor(mm) && mm > 0 && isFinite(mm))(mm);
        class Xm {
          constructor() {
            let {
              max: mm = 1 / 0,
              ttl: xm,
              updateAgeOnGet: Qm = !1,
              checkAgeOnGet: Xm = !1,
              noUpdateTTL: Om = !1,
              dispose: nm,
              noDisposeOnSet: gm = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== xm && !am(xm)) throw new TypeError("ttl must be positive integer or Infinity if set");
            if (!am(mm)) throw new TypeError("max must be positive integer or Infinity");
            if (this.ttl = xm, this.max = mm, this.updateAgeOnGet = !!Qm, this.checkAgeOnGet = !!Xm, this.noUpdateTTL = !!Om, this.noDisposeOnSet = !!gm, void 0 !== nm) {
              if ("function" !== typeof nm) throw new TypeError("dispose must be function if set");
              this.dispose = nm
            }
            this.timer = void 0, this.timerExpiration = void 0
          }
          setTimer(mm, xm) {
            if (this.timerExpiration < mm) return;
            this.timer && clearTimeout(this.timer);
            const am = setTimeout((() => {
              this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
              for (const mm in this.expirations) {
                this.setTimer(mm, Math.max(0, mm - Qm()));
                break
              }
            }), xm);
            am.unref && am.unref(), this.timerExpiration = mm, this.timer = am
          }
          cancelTimer() {
            this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
          }
          cancelTimers() {
            return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
          }
          clear() {
            const mm = this.dispose !== Xm.prototype.dispose ? [...this] : [];
            this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
            for (const [xm, Qm] of mm) this.dispose(Qm, xm, "delete")
          }
          setTTL(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
            const am = this.expirationMap.get(mm);
            if (void 0 !== am) {
              const xm = this.expirations[am];
              !xm || xm.length <= 1 ? delete this.expirations[am] : this.expirations[am] = xm.filter((xm => xm !== mm))
            }
            if (xm !== 1 / 0) {
              const am = Math.floor(Qm() + xm);
              this.expirationMap.set(mm, am), this.expirations[am] || (this.expirations[am] = [], this.setTimer(am, xm)), this.expirations[am].push(mm)
            } else this.expirationMap.set(mm, 1 / 0)
          }
          set(mm, xm) {
            let {
              ttl: Qm = this.ttl,
              noUpdateTTL: Xm = this.noUpdateTTL,
              noDisposeOnSet: Om = this.noDisposeOnSet
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (!am(Qm)) throw new TypeError("ttl must be positive integer or Infinity");
            if (this.expirationMap.has(mm)) {
              Xm || this.setTTL(mm, Qm);
              const am = this.data.get(mm);
              am !== xm && (this.data.set(mm, xm), Om || this.dispose(am, mm, "set"))
            } else this.setTTL(mm, Qm), this.data.set(mm, xm);
            for (; this.size > this.max;) this.purgeToCapacity();
            return this
          }
          has(mm) {
            return this.data.has(mm)
          }
          getRemainingTTL(mm) {
            const xm = this.expirationMap.get(mm);
            return xm === 1 / 0 ? xm : void 0 !== xm ? Math.max(0, Math.ceil(xm - Qm())) : 0
          }
          get(mm) {
            let {
              updateAgeOnGet: xm = this.updateAgeOnGet,
              ttl: Qm = this.ttl,
              checkAgeOnGet: am = this.checkAgeOnGet
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Xm = this.data.get(mm);
            if (!am || 0 !== this.getRemainingTTL(mm)) return xm && this.setTTL(mm, Qm), Xm;
            this.delete(mm)
          }
          dispose(mm, xm) {}
          delete(mm) {
            const xm = this.expirationMap.get(mm);
            if (void 0 !== xm) {
              const Qm = this.data.get(mm);
              this.data.delete(mm), this.expirationMap.delete(mm);
              const am = this.expirations[xm];
              return am && (am.length <= 1 ? delete this.expirations[xm] : this.expirations[xm] = am.filter((xm => xm !== mm))), this.dispose(Qm, mm, "delete"), 0 === this.size && this.cancelTimer(), !0
            }
            return !1
          }
          purgeToCapacity() {
            for (const mm in this.expirations) {
              const xm = this.expirations[mm];
              if (!(this.size - xm.length >= this.max)) {
                const mm = this.size - this.max,
                  Qm = [];
                for (const am of xm.splice(0, mm)) Qm.push([am, this.data.get(am)]), this.data.delete(am), this.expirationMap.delete(am);
                for (const [xm, am] of Qm) this.dispose(am, xm, "evict");
                return
              } {
                delete this.expirations[mm];
                const Qm = [];
                for (const mm of xm) Qm.push([mm, this.data.get(mm)]), this.data.delete(mm), this.expirationMap.delete(mm);
                for (const [mm, xm] of Qm) this.dispose(xm, mm, "evict")
              }
            }
          }
          get size() {
            return this.data.size
          }
          purgeStale() {
            const mm = Math.ceil(Qm());
            for (const xm in this.expirations) {
              if ("Infinity" === xm || xm > mm) return;
              const Qm = [...this.expirations[xm] || []],
                am = [];
              delete this.expirations[xm];
              for (const mm of Qm) am.push([mm, this.data.get(mm)]), this.data.delete(mm), this.expirationMap.delete(mm);
              for (const [mm, xm] of am) this.dispose(xm, mm, "stale")
            }
            0 === this.size && this.cancelTimer()
          }* entries() {
            for (const mm in this.expirations)
              for (const xm of this.expirations[mm]) yield [xm, this.data.get(xm)]
          }* keys() {
            for (const mm in this.expirations)
              for (const xm of this.expirations[mm]) yield xm
          }* values() {
            for (const mm in this.expirations)
              for (const xm of this.expirations[mm]) yield this.data.get(xm)
          } [Symbol.iterator]() {
            return this.entries()
          }
        }
        mm.exports = Xm
      },
      66555: mm => {
        mm.exports = function(mm) {
          for (var xm = new Array(mm), Qm = 0; Qm < mm; ++Qm) xm[Qm] = Qm;
          return xm
        }
      },
      66564: mm => {
        function xm(mm) {
          return !!mm.constructor && "function" === typeof mm.constructor.isBuffer && mm.constructor.isBuffer(mm)
        }
        mm.exports = function(mm) {
          return null != mm && (xm(mm) || function(mm) {
            return "function" === typeof mm.readFloatLE && "function" === typeof mm.slice && xm(mm.slice(0, 0))
          }(mm) || !!mm._isBuffer)
        }
      },
      66631: mm => {
        mm.exports = function(mm, xm) {
          xm = xm || 2;
          for (var Qm = 2 * (mm = mm || 1) + 1, am = Math.pow(Qm, xm) - 1, Xm = new Array(am), Om = 0; Om < am; Om++)
            for (var nm = Xm[Om] = new Array(xm), gm = Om < am / 2 ? Om : Om + 1, Ym = 1; Ym <= xm; Ym++) {
              var cm = gm % Math.pow(Qm, Ym);
              nm[Ym - 1] = cm / Math.pow(Qm, Ym - 1) - mm, gm -= cm
            }
          return Xm
        }
      },
      66553: (mm, xm, Qm) => {
        var am = Qm(66555),
          Xm = Qm(66564),
          Om = "undefined" !== typeof Float64Array;

        function nm(mm, xm) {
          return mm[0] - xm[0]
        }

        function gm() {
          var mm, xm = this.stride,
            Qm = new Array(xm.length);
          for (mm = 0; mm < Qm.length; ++mm) Qm[mm] = [Math.abs(xm[mm]), mm];
          Qm.sort(nm);
          var am = new Array(Qm.length);
          for (mm = 0; mm < am.length; ++mm) am[mm] = Qm[mm][1];
          return am
        }

        function Ym(mm, xm) {
          var Qm = ["View", xm, "d", mm].join("");
          xm < 0 && (Qm = "View_Nil" + mm);
          var Xm = "generic" === mm;
          if (-1 === xm) {
            var Om = "function " + Qm + "(a){this.data=a;};var proto=" + Qm + ".prototype;proto.dtype='" + mm + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + Qm + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + Qm + "(a){return new " + Qm + "(a);}";
            return new Function(Om)()
          }
          if (0 === xm) {
            Om = "function " + Qm + "(a,d) {this.data = a;this.offset = d};var proto=" + Qm + ".prototype;proto.dtype='" + mm + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + Qm + "_copy() {return new " + Qm + "(this.data,this.offset)};proto.pick=function " + Qm + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + Qm + "_get(){return " + (Xm ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + Qm + "_set(v){return " + (Xm ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + Qm + "(a,b,c,d){return new " + Qm + "(a,d)}";
            return new Function("TrivialArray", Om)(cm[mm][0])
          }
          Om = ["'use strict'"];
          var nm = am(xm),
            Ym = nm.map((function(mm) {
              return "i" + mm
            })),
            Km = "this.offset+" + nm.map((function(mm) {
              return "this.stride[" + mm + "]*i" + mm
            })).join("+"),
            ym = nm.map((function(mm) {
              return "b" + mm
            })).join(","),
            em = nm.map((function(mm) {
              return "c" + mm
            })).join(",");
          Om.push("function " + Qm + "(a," + ym + "," + em + ",d){this.data=a", "this.shape=[" + ym + "]", "this.stride=[" + em + "]", "this.offset=d|0}", "var proto=" + Qm + ".prototype", "proto.dtype='" + mm + "'", "proto.dimension=" + xm), Om.push("Object.defineProperty(proto,'size',{get:function " + Qm + "_size(){return " + nm.map((function(mm) {
            return "this.shape[" + mm + "]"
          })).join("*"), "}})"), 1 === xm ? Om.push("proto.order=[0]") : (Om.push("Object.defineProperty(proto,'order',{get:"), xm < 4 ? (Om.push("function " + Qm + "_order(){"), 2 === xm ? Om.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === xm && Om.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : Om.push("ORDER})")), Om.push("proto.set=function " + Qm + "_set(" + Ym.join(",") + ",v){"), Xm ? Om.push("return this.data.set(" + Km + ",v)}") : Om.push("return this.data[" + Km + "]=v}"), Om.push("proto.get=function " + Qm + "_get(" + Ym.join(",") + "){"), Xm ? Om.push("return this.data.get(" + Km + ")}") : Om.push("return this.data[" + Km + "]}"), Om.push("proto.index=function " + Qm + "_index(", Ym.join(), "){return " + Km + "}"), Om.push("proto.hi=function " + Qm + "_hi(" + Ym.join(",") + "){return new " + Qm + "(this.data," + nm.map((function(mm) {
            return ["(typeof i", mm, "!=='number'||i", mm, "<0)?this.shape[", mm, "]:i", mm, "|0"].join("")
          })).join(",") + "," + nm.map((function(mm) {
            return "this.stride[" + mm + "]"
          })).join(",") + ",this.offset)}");
          var Fm = nm.map((function(mm) {
              return "a" + mm + "=this.shape[" + mm + "]"
            })),
            bm = nm.map((function(mm) {
              return "c" + mm + "=this.stride[" + mm + "]"
            }));
          Om.push("proto.lo=function " + Qm + "_lo(" + Ym.join(",") + "){var b=this.offset,d=0," + Fm.join(",") + "," + bm.join(","));
          for (var Vm = 0; Vm < xm; ++Vm) Om.push("if(typeof i" + Vm + "==='number'&&i" + Vm + ">=0){d=i" + Vm + "|0;b+=c" + Vm + "*d;a" + Vm + "-=d}");
          Om.push("return new " + Qm + "(this.data," + nm.map((function(mm) {
            return "a" + mm
          })).join(",") + "," + nm.map((function(mm) {
            return "c" + mm
          })).join(",") + ",b)}"), Om.push("proto.step=function " + Qm + "_step(" + Ym.join(",") + "){var " + nm.map((function(mm) {
            return "a" + mm + "=this.shape[" + mm + "]"
          })).join(",") + "," + nm.map((function(mm) {
            return "b" + mm + "=this.stride[" + mm + "]"
          })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
          for (Vm = 0; Vm < xm; ++Vm) Om.push("if(typeof i" + Vm + "==='number'){d=i" + Vm + "|0;if(d<0){c+=b" + Vm + "*(a" + Vm + "-1);a" + Vm + "=ceil(-a" + Vm + "/d)}else{a" + Vm + "=ceil(a" + Vm + "/d)}b" + Vm + "*=d}");
          Om.push("return new " + Qm + "(this.data," + nm.map((function(mm) {
            return "a" + mm
          })).join(",") + "," + nm.map((function(mm) {
            return "b" + mm
          })).join(",") + ",c)}");
          var Dm = new Array(xm),
            um = new Array(xm);
          for (Vm = 0; Vm < xm; ++Vm) Dm[Vm] = "a[i" + Vm + "]", um[Vm] = "b[i" + Vm + "]";
          Om.push("proto.transpose=function " + Qm + "_transpose(" + Ym + "){" + Ym.map((function(mm, xm) {
            return mm + "=(" + mm + "===undefined?" + xm + ":" + mm + "|0)"
          })).join(";"), "var a=this.shape,b=this.stride;return new " + Qm + "(this.data," + Dm.join(",") + "," + um.join(",") + ",this.offset)}"), Om.push("proto.pick=function " + Qm + "_pick(" + Ym + "){var a=[],b=[],c=this.offset");
          for (Vm = 0; Vm < xm; ++Vm) Om.push("if(typeof i" + Vm + "==='number'&&i" + Vm + ">=0){c=(c+this.stride[" + Vm + "]*i" + Vm + ")|0}else{a.push(this.shape[" + Vm + "]);b.push(this.stride[" + Vm + "])}");
          return Om.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), Om.push("return function construct_" + Qm + "(data,shape,stride,offset){return new " + Qm + "(data," + nm.map((function(mm) {
            return "shape[" + mm + "]"
          })).join(",") + "," + nm.map((function(mm) {
            return "stride[" + mm + "]"
          })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", Om.join("\n"))(cm[mm], gm)
        }
        var cm = {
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
        mm.exports = function(mm, xm, Qm, am) {
          if (void 0 === mm) return (0, cm.array[0])([]);
          "number" === typeof mm && (mm = [mm]), void 0 === xm && (xm = [mm.length]);
          var nm = xm.length;
          if (void 0 === Qm) {
            Qm = new Array(nm);
            for (var gm = nm - 1, Km = 1; gm >= 0; --gm) Qm[gm] = Km, Km *= xm[gm]
          }
          if (void 0 === am) {
            am = 0;
            for (gm = 0; gm < nm; ++gm) Qm[gm] < 0 && (am -= (xm[gm] - 1) * Qm[gm])
          }
          for (var ym = function(mm) {
              if (Xm(mm)) return "buffer";
              if (Om) switch (Object.prototype.toString.call(mm)) {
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
              return Array.isArray(mm) ? "array" : "generic"
            }(mm), em = cm[ym]; em.length <= nm + 1;) em.push(Ym(ym, em.length - 1));
          return (0, em[nm + 1])(mm, xm, Qm, am)
        }
      },
      66619: (mm, xm, Qm) => {
        var am = Qm(66624).integer,
          Xm = Qm(66626),
          Om = Qm(66629);

        function nm(mm, xm) {
          for (var Qm = 0, am = 0; am < mm.length; am++) Qm += Math.pow(mm[am] - xm[am], 2);
          return Qm
        }

        function gm(mm, xm) {
          if ("function" === typeof mm.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
          this.shape = mm.shape, this.minDistance = mm.minDistance, this.maxDistance = mm.maxDistance || 2 * mm.minDistance, this.maxTries = Math.ceil(Math.max(1, mm.tries || 30)), this.rng = xm || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.minDistance * this.minDistance, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.minDistance / Math.sqrt(this.dimension), this.neighbourhood = Om(this.dimension), this.currentPoint = null, this.processList = [], this.samplePoints = [], this.gridShape = [];
          for (var Qm = 0; Qm < this.dimension; Qm++) this.gridShape.push(Math.ceil(this.shape[Qm] / this.cellSize));
          this.grid = am(this.gridShape)
        }
        gm.prototype.shape = null, gm.prototype.dimension = null, gm.prototype.minDistance = null, gm.prototype.maxDistance = null, gm.prototype.minDistancePlusEpsilon = null, gm.prototype.squaredMinDistance = null, gm.prototype.deltaDistance = null, gm.prototype.cellSize = null, gm.prototype.maxTries = null, gm.prototype.rng = null, gm.prototype.neighbourhood = null, gm.prototype.currentPoint = null, gm.prototype.processList = null, gm.prototype.samplePoints = null, gm.prototype.gridShape = null, gm.prototype.grid = null, gm.prototype.addRandomPoint = function() {
          for (var mm = new Array(this.dimension), xm = 0; xm < this.dimension; xm++) mm[xm] = this.rng() * this.shape[xm];
          return this.directAddPoint(mm)
        }, gm.prototype.addPoint = function(mm) {
          var xm, Qm = !0;
          if (mm.length === this.dimension)
            for (xm = 0; xm < this.dimension && Qm; xm++) Qm = mm[xm] >= 0 && mm[xm] <= this.shape[xm];
          else Qm = !1;
          return Qm ? this.directAddPoint(mm) : null
        }, gm.prototype.directAddPoint = function(mm) {
          var xm, Qm = 0,
            am = this.grid.stride;
          for (this.processList.push(mm), this.samplePoints.push(mm), xm = 0; xm < this.dimension; xm++) Qm += (mm[xm] / this.cellSize | 0) * am[xm];
          return this.grid.data[Qm] = this.samplePoints.length, mm
        }, gm.prototype.inNeighbourhood = function(mm) {
          var xm, Qm, am, Xm, Om = this.dimension,
            gm = this.grid.stride;
          for (xm = 0; xm < this.neighbourhood.length; xm++) {
            for (Qm = 0, am = 0; am < Om; am++) {
              if ((Xm = (mm[am] / this.cellSize | 0) + this.neighbourhood[xm][am]) < 0 || Xm >= this.gridShape[am]) {
                Qm = -1;
                break
              }
              Qm += Xm * gm[am]
            }
            if (-1 !== Qm && 0 !== this.grid.data[Qm] && nm(mm, this.samplePoints[this.grid.data[Qm] - 1]) < this.squaredMinDistance) return !0
          }
          return !1
        }, gm.prototype.next = function() {
          for (var mm, xm, Qm, am, Om, nm, gm; this.processList.length > 0;) {
            for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), am = this.currentPoint, mm = 0; mm < this.maxTries; mm++) {
              for (nm = !0, Qm = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (xm = this.rng() * Math.PI * 2, Om = [Math.cos(xm), Math.sin(xm)]) : Om = Xm(this.dimension, this.rng), gm = 0; nm && gm < this.dimension; gm++) Om[gm] = am[gm] + Om[gm] * Qm, nm = Om[gm] >= 0 && Om[gm] < this.shape[gm];
              if (nm && !this.inNeighbourhood(Om)) return this.directAddPoint(Om)
            }
            mm === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, gm.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, gm.prototype.getAllPoints = function() {
          return this.samplePoints
        }, gm.prototype.getAllPointsWithDistance = function() {
          throw new Error("PoissonDiskSampling: getAllPointsWithDistance() is not available in fixed-density implementation")
        }, gm.prototype.reset = function() {
          var mm = this.grid.data,
            xm = 0;
          for (xm = 0; xm < mm.length; xm++) mm[xm] = 0;
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, mm.exports = gm
      },
      66640: (mm, xm, Qm) => {
        var am = Qm(66624).array,
          Xm = Qm(66626),
          Om = Qm(66629);

        function nm(mm, xm) {
          for (var Qm = 0, am = 0; am < mm.length; am++) Qm += Math.pow(mm[am] - xm[am], 2);
          return Math.sqrt(Qm)
        }

        function gm(mm, xm) {
          if ("function" !== typeof mm.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
          this.shape = mm.shape, this.minDistance = mm.minDistance, this.maxDistance = mm.maxDistance || 2 * mm.minDistance, this.maxTries = Math.ceil(Math.max(1, mm.tries || 30)), this.distanceFunction = mm.distanceFunction, this.bias = Math.max(0, Math.min(1, mm.bias || 0)), this.rng = xm || Math.random, this.dimension = this.shape.length, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.maxDistance / Math.sqrt(this.dimension), this.neighbourhood = Om(this.dimension), this.currentPoint = null, this.currentDistance = 0, this.processList = [], this.samplePoints = [], this.sampleDistance = [], this.gridShape = [];
          for (var Qm = 0; Qm < this.dimension; Qm++) this.gridShape.push(Math.ceil(this.shape[Qm] / this.cellSize));
          this.grid = am(this.gridShape)
        }
        gm.prototype.shape = null, gm.prototype.dimension = null, gm.prototype.minDistance = null, gm.prototype.maxDistance = null, gm.prototype.minDistancePlusEpsilon = null, gm.prototype.deltaDistance = null, gm.prototype.cellSize = null, gm.prototype.maxTries = null, gm.prototype.distanceFunction = null, gm.prototype.bias = null, gm.prototype.rng = null, gm.prototype.neighbourhood = null, gm.prototype.currentPoint = null, gm.prototype.currentDistance = null, gm.prototype.processList = null, gm.prototype.samplePoints = null, gm.prototype.sampleDistance = null, gm.prototype.gridShape = null, gm.prototype.grid = null, gm.prototype.addRandomPoint = function() {
          for (var mm = new Array(this.dimension), xm = 0; xm < this.dimension; xm++) mm[xm] = this.rng() * this.shape[xm];
          return this.directAddPoint(mm)
        }, gm.prototype.addPoint = function(mm) {
          var xm, Qm = !0;
          if (mm.length === this.dimension)
            for (xm = 0; xm < this.dimension && Qm; xm++) Qm = mm[xm] >= 0 && mm[xm] <= this.shape[xm];
          else Qm = !1;
          return Qm ? this.directAddPoint(mm) : null
        }, gm.prototype.directAddPoint = function(mm) {
          var xm, Qm = 0,
            am = this.grid.stride,
            Xm = this.samplePoints.length;
          for (this.processList.push(Xm), this.samplePoints.push(mm), this.sampleDistance.push(this.distanceFunction(mm)), xm = 0; xm < this.dimension; xm++) Qm += (mm[xm] / this.cellSize | 0) * am[xm];
          return this.grid.data[Qm].push(Xm), mm
        }, gm.prototype.inNeighbourhood = function(mm) {
          var xm, Qm, am, Xm, Om, gm, Ym = this.dimension,
            cm = this.grid.stride,
            Km = this.distanceFunction(mm);
          for (xm = 0; xm < this.neighbourhood.length; xm++) {
            for (Qm = 0, am = 0; am < Ym; am++) {
              if ((Xm = (mm[am] / this.cellSize | 0) + this.neighbourhood[xm][am]) < 0 || Xm >= this.gridShape[am]) {
                Qm = -1;
                break
              }
              Qm += Xm * cm[am]
            }
            if (-1 !== Qm && this.grid.data[Qm].length > 0)
              for (var ym = 0; ym < this.grid.data[Qm].length; ym++) {
                Om = this.samplePoints[this.grid.data[Qm][ym]], gm = this.sampleDistance[this.grid.data[Qm][ym]];
                var em = Math.min(gm, Km),
                  Fm = em + (Math.max(gm, Km) - em) * this.bias;
                if (nm(mm, Om) < this.minDistance + this.deltaDistance * Fm) return !0
              }
          }
          return !1
        }, gm.prototype.next = function() {
          for (var mm, xm, Qm, am, Om, nm, gm, Ym; this.processList.length > 0;) {
            if (null === this.currentPoint) {
              var cm = this.processList.shift();
              this.currentPoint = this.samplePoints[cm], this.currentDistance = this.sampleDistance[cm]
            }
            for (am = this.currentPoint, Om = this.currentDistance, mm = 0; mm < this.maxTries; mm++) {
              for (gm = !0, Qm = this.minDistancePlusEpsilon + this.deltaDistance * (Om + (1 - Om) * this.bias), 2 === this.dimension ? (xm = this.rng() * Math.PI * 2, nm = [Math.cos(xm), Math.sin(xm)]) : nm = Xm(this.dimension, this.rng), Ym = 0; gm && Ym < this.dimension; Ym++) nm[Ym] = am[Ym] + nm[Ym] * Qm, gm = nm[Ym] >= 0 && nm[Ym] < this.shape[Ym];
              if (gm && !this.inNeighbourhood(nm)) return this.directAddPoint(nm)
            }
            mm === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, gm.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, gm.prototype.getAllPoints = function() {
          return this.samplePoints
        }, gm.prototype.getAllPointsWithDistance = function() {
          var mm, xm = new Array(this.samplePoints.length),
            Qm = 0,
            am = 0;
          for (Qm = 0; Qm < this.samplePoints.length; Qm++) {
            for (mm = new Array(this.dimension + 1), am = 0; am < this.dimension; am++) mm[am] = this.samplePoints[Qm][am];
            mm[this.dimension] = this.sampleDistance[Qm], xm[Qm] = mm
          }
          return xm
        }, gm.prototype.reset = function() {
          var mm = this.grid.data,
            xm = 0;
          for (xm = 0; xm < mm.length; xm++) mm[xm] = [];
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, mm.exports = gm
      },
      66629: (mm, xm, Qm) => {
        var am = Qm(66631);
        var Xm = {};
        mm.exports = function(mm) {
          return Xm[mm] || (Xm[mm] = function(mm) {
            var xm, Qm = am(2, mm),
              Xm = [];
            for (Qm = Qm.filter((function(xm) {
                for (var Qm = 0, am = 0; am < mm; am++) Qm += Math.pow(Math.max(0, Math.abs(xm[am]) - 1), 2);
                return Qm < mm
              })), xm = 0; xm < mm; xm++) Xm.push(0);
            return Qm.push(Xm), Qm.sort((function(xm, Qm) {
              var am, Xm = 0,
                Om = 0;
              for (am = 0; am < mm; am++) Xm += Math.pow(xm[am], 2), Om += Math.pow(Qm[am], 2);
              return Xm < Om ? -1 : Xm > Om ? 1 : 0
            })), Qm
          }(mm)), Xm[mm]
        }
      },
      66613: (mm, xm, Qm) => {
        var am = Qm(66619),
          Xm = Qm(66640);

        function Om(mm, xm) {
          this.shape = mm.shape, "function" === typeof mm.distanceFunction ? this.implementation = new Xm(mm, xm) : this.implementation = new am(mm, xm)
        }
        Om.prototype.implementation = null, Om.prototype.addRandomPoint = function() {
          return this.implementation.addRandomPoint()
        }, Om.prototype.addPoint = function(mm) {
          return this.implementation.addPoint(mm)
        }, Om.prototype.next = function() {
          return this.implementation.next()
        }, Om.prototype.fill = function() {
          return this.implementation.fill()
        }, Om.prototype.getAllPoints = function() {
          return this.implementation.getAllPoints()
        }, Om.prototype.getAllPointsWithDistance = function() {
          return this.implementation.getAllPointsWithDistance()
        }, Om.prototype.reset = function() {
          this.implementation.reset()
        }, mm.exports = Om
      },
      66626: mm => {
        mm.exports = function(mm, xm) {
          var Qm, am, Xm, Om, nm, gm = new Array(mm),
            Ym = Math.floor(mm / 2) << 1,
            cm = 0;
          for (nm = 0; nm < Ym; nm += 2) Qm = -2 * Math.log(xm()), am = Math.sqrt(Qm), Xm = 2 * Math.PI * xm(), cm += Qm, gm[nm] = am * Math.cos(Xm), gm[nm + 1] = am * Math.sin(Xm);
          if (mm % 2) {
            var Km = Math.sqrt(-2 * Math.log(xm())) * Math.cos(2 * Math.PI * xm());
            gm[mm - 1] = Km, cm += Math.pow(Km, 2)
          }
          for (Om = 1 / Math.sqrt(cm), nm = 0; nm < mm; ++nm) gm[nm] *= Om;
          return gm
        }
      },
      66624: mm => {
        mm.exports = {
          integer: function(mm) {
            var xm, Qm = mm.length,
              am = 1,
              Xm = new Array(Qm);
            for (xm = Qm; xm > 0; xm--) Xm[xm - 1] = am, am *= mm[xm - 1];
            return {
              stride: Xm,
              data: new Uint32Array(am)
            }
          },
          array: function(mm) {
            var xm, Qm, am = mm.length,
              Xm = 1,
              Om = new Array(am),
              nm = [];
            for (xm = am; xm > 0; xm--) Om[xm - 1] = Xm, Xm *= mm[xm - 1];
            for (Qm = 0; Qm < Xm; Qm++) nm.push([]);
            return {
              stride: Om,
              data: nm
            }
          }
        }
      },
      43708: (mm, xm, Qm) => {
        var am = Qm(43712);

        function Xm(mm) {
          for (var xm, Qm, Xm = 0, Om = mm.length, nm = 0; nm < mm.length;) {
            for (xm = mm[nm], Qm = 0; nm < Om && mm[nm] === xm;) ++nm, ++Qm;
            Xm += am.log2(Qm) / 7 | 0, Xm += am.log2(xm >>> 0) / 7 | 0, Xm += 2
          }
          return Xm
        }
        xm.size = Xm, xm.encode = function(mm, xm) {
          xm || (xm = new Uint8Array(Xm(mm)));
          for (var Qm, am, Om = 0, nm = xm.length, gm = 0; gm < mm.length;) {
            for (Qm = mm[gm], am = 0; gm < mm.length && mm[gm] === Qm;) ++gm, ++am;
            for (; Om < nm && am >= 128;) xm[Om++] = 128 + (127 & am), am >>>= 7;
            if (Om >= nm) throw new Error("RLE buffer overflow");
            for (xm[Om++] = am, Qm >>>= 0; Om < nm && Qm >= 128;) xm[Om++] = 128 + (127 & Qm), Qm >>>= 7;
            if (Om >= nm) throw new Error("RLE buffer overflow");
            xm[Om++] = Qm
          }
          return xm
        }, xm.decode = function(mm, xm) {
          for (var Qm, am, Xm, Om, nm = xm.length, gm = mm.length, Ym = 0, cm = 0; cm < gm;) {
            for (Qm = 0, am = 0; cm < gm && mm[cm] >= 128;) Qm += (127 & mm[cm++]) << am, am += 7;
            if (Qm += mm[cm++] << am, cm >= gm) throw new Error("RLE buffer underrun");
            if (Ym + Qm > nm) throw new Error("Chunk buffer overflow");
            for (Xm = 0, am = 0; cm < gm && mm[cm] >= 128;) Xm += (127 & mm[cm++]) << am, am += 7;
            if (cm >= gm) throw new Error("RLE buffer underrun");
            for (Xm += mm[cm++] << am, Om = 0; Om < Qm; ++Om) xm[Ym++] = Xm
          }
          return xm
        }
      },
      43712: (mm, xm) => {
        function Qm(mm) {
          var xm = 32;
          return (mm &= -mm) && xm--, 65535 & mm && (xm -= 16), 16711935 & mm && (xm -= 8), 252645135 & mm && (xm -= 4), 858993459 & mm && (xm -= 2), 1431655765 & mm && (xm -= 1), xm
        }
        xm.INT_BITS = 32, xm.INT_MAX = 2147483647, xm.INT_MIN = -1 << 31, xm.sign = function(mm) {
          return (mm > 0) - (mm < 0)
        }, xm.abs = function(mm) {
          var xm = mm >> 31;
          return (mm ^ xm) - xm
        }, xm.min = function(mm, xm) {
          return xm ^ (mm ^ xm) & -(mm < xm)
        }, xm.max = function(mm, xm) {
          return mm ^ (mm ^ xm) & -(mm < xm)
        }, xm.isPow2 = function(mm) {
          return !(mm & mm - 1) && !!mm
        }, xm.log2 = function(mm) {
          var xm, Qm;
          return xm = (mm > 65535) << 4, xm |= Qm = ((mm >>>= xm) > 255) << 3, xm |= Qm = ((mm >>>= Qm) > 15) << 2, (xm |= Qm = ((mm >>>= Qm) > 3) << 1) | (mm >>>= Qm) >> 1
        }, xm.log10 = function(mm) {
          return mm >= 1e9 ? 9 : mm >= 1e8 ? 8 : mm >= 1e7 ? 7 : mm >= 1e6 ? 6 : mm >= 1e5 ? 5 : mm >= 1e4 ? 4 : mm >= 1e3 ? 3 : mm >= 100 ? 2 : mm >= 10 ? 1 : 0
        }, xm.popCount = function(mm) {
          return 16843009 * ((mm = (858993459 & (mm -= mm >>> 1 & 1431655765)) + (mm >>> 2 & 858993459)) + (mm >>> 4) & 252645135) >>> 24
        }, xm.countTrailingZeros = Qm, xm.nextPow2 = function(mm) {
          return mm += 0 === mm, --mm, mm |= mm >>> 1, mm |= mm >>> 2, mm |= mm >>> 4, mm |= mm >>> 8, (mm |= mm >>> 16) + 1
        }, xm.prevPow2 = function(mm) {
          return mm |= mm >>> 1, mm |= mm >>> 2, mm |= mm >>> 4, mm |= mm >>> 8, (mm |= mm >>> 16) - (mm >>> 1)
        }, xm.parity = function(mm) {
          return mm ^= mm >>> 16, mm ^= mm >>> 8, mm ^= mm >>> 4, 27030 >>> (mm &= 15) & 1
        };
        var am = new Array(256);
        ! function(mm) {
          for (var xm = 0; xm < 256; ++xm) {
            var Qm = xm,
              am = xm,
              Xm = 7;
            for (Qm >>>= 1; Qm; Qm >>>= 1) am <<= 1, am |= 1 & Qm, --Xm;
            mm[xm] = am << Xm & 255
          }
        }(am), xm.reverse = function(mm) {
          return am[255 & mm] << 24 | am[mm >>> 8 & 255] << 16 | am[mm >>> 16 & 255] << 8 | am[mm >>> 24 & 255]
        }, xm.interleave2 = function(mm, xm) {
          return (mm = 1431655765 & ((mm = 858993459 & ((mm = 252645135 & ((mm = 16711935 & ((mm &= 65535) | mm << 8)) | mm << 4)) | mm << 2)) | mm << 1)) | (xm = 1431655765 & ((xm = 858993459 & ((xm = 252645135 & ((xm = 16711935 & ((xm &= 65535) | xm << 8)) | xm << 4)) | xm << 2)) | xm << 1)) << 1
        }, xm.deinterleave2 = function(mm, xm) {
          return (mm = 65535 & ((mm = 16711935 & ((mm = 252645135 & ((mm = 858993459 & ((mm = mm >>> xm & 1431655765) | mm >>> 1)) | mm >>> 2)) | mm >>> 4)) | mm >>> 16)) << 16 >> 16
        }, xm.interleave3 = function(mm, xm, Qm) {
          return mm = 1227133513 & ((mm = 3272356035 & ((mm = 251719695 & ((mm = 4278190335 & ((mm &= 1023) | mm << 16)) | mm << 8)) | mm << 4)) | mm << 2), (mm |= (xm = 1227133513 & ((xm = 3272356035 & ((xm = 251719695 & ((xm = 4278190335 & ((xm &= 1023) | xm << 16)) | xm << 8)) | xm << 4)) | xm << 2)) << 1) | (Qm = 1227133513 & ((Qm = 3272356035 & ((Qm = 251719695 & ((Qm = 4278190335 & ((Qm &= 1023) | Qm << 16)) | Qm << 8)) | Qm << 4)) | Qm << 2)) << 2
        }, xm.deinterleave3 = function(mm, xm) {
          return (mm = 1023 & ((mm = 4278190335 & ((mm = 251719695 & ((mm = 3272356035 & ((mm = mm >>> xm & 1227133513) | mm >>> 2)) | mm >>> 4)) | mm >>> 8)) | mm >>> 16)) << 22 >> 22
        }, xm.nextCombination = function(mm) {
          var xm = mm | mm - 1;
          return xm + 1 | (~xm & -~xm) - 1 >>> Qm(mm) + 1
        }
      },
      66568: (mm, xm, Qm) => {
        Qm.d(xm, {
          e: () => Yx
        });
        var am = Qm(66663),
          Xm = Qm(66600),
          Om = Qm(66708);

        function nm(mm) {
          let xm = 2166136261;
          for (let Qm = 0; Qm < mm.length; Qm++) xm = Math.imul(xm ^ mm.charCodeAt(Qm), 16777619);
          return xm
        }

        function gm(mm, xm, Qm) {
          let am = Math.imul(mm, 668265261) ^ Math.imul(xm, 374761393) ^ Qm;
          return am = Math.imul(am ^ am >>> 15, 2246822507), am = Math.imul(am ^ am >>> 13, 3266489909), am ^= am >>> 16, (am >>> 0) / 4294967296
        }

        function Ym(mm, xm, Qm, am) {
          return gm(mm, Qm, am ^ Math.imul(xm, 1540483477))
        }
        const cm = {
          dustFlats: 30,
          scorchedMesa: 18,
          shatteredHighlands: 14,
          ruinFields: 12,
          saltFlats: 7,
          survivorGrove: 5
        };
        const Km = .3,
          ym = 528734635,
          em = {
            dustFlats: .75,
            scorchedMesa: Km,
            shatteredHighlands: Km,
            ruinFields: Km,
            saltFlats: Km,
            survivorGrove: 0
          };

        function Fm(mm, xm, Qm) {
          return gm(mm, xm, Qm ^ ym)
        }

        function bm(mm, xm, Qm, am) {
          return 36 * (1 === am ? mm : xm) + 2 + Math.floor(32 * gm(mm, xm, Qm ^ ym ^ am))
        }
        var Vm = Qm(66576);
        const Dm = 160,
          um = 10,
          Pm = 3 * (Math.ceil(50 / 6) + 1) + 2 + um,
          tm = .9238795325112867,
          Jm = .7071067811865476,
          Am = .3826834323650898,
          Zm = [
            [1, 0],
            [tm, Am],
            [Jm, Jm],
            [Am, tm]
          ].flatMap((mm => {
            let [xm, Qm] = mm;
            return [
              [xm, Qm],
              [-Qm, xm],
              [-xm, -Qm],
              [Qm, -xm]
            ]
          }));

        function km(mm, xm, Qm) {
          let {
            salt: am,
            globalHeight: Xm
          } = mm;
          const Om = 625341585 ^ am,
            nm = Dm - 2 * Pm,
            Ym = xm * Dm + Pm + Math.floor(gm(xm, Qm, 1 ^ Om) * nm),
            cm = Qm * Dm + Pm + Math.floor(gm(xm, Qm, 2 ^ Om) * nm),
            Km = Math.round(-8 + Xm.getOctaves(Ym, cm)),
            ym = -46 + Math.floor(7 * gm(xm, Qm, 3 ^ Om)),
            em = Km - ym;
          if (em < 20 || em > 50) return null;
          const Fm = Math.ceil(em / 6);
          return {
            x: Ym,
            z: cm,
            topY: Km,
            floorY: ym,
            turns: Fm,
            pitch: em / Fm,
            radius: 3 * (Fm + 1) + 2
          }
        }

        function om(mm, xm, Qm, am) {
          const Xm = km(mm, xm, Qm);
          if (!Xm || "saltFlats" !== am(Xm.x, Xm.z)) return null;
          const Om = Xm.radius + um + 2;
          for (const [nm, gm] of Zm)
            for (const mm of [Om, Om / 2])
              if ("saltFlats" !== am(Math.round(Xm.x + nm * mm), Math.round(Xm.z + gm * mm))) return null;
          return Xm
        }

        function Sm(mm, xm, Qm, am) {
          const Xm = xm - mm.x,
            Om = Qm - mm.z,
            nm = Math.sqrt(Xm * Xm + Om * Om);
          if (nm >= mm.radius + um) return null;
          if (nm >= mm.radius) {
            const xm = nm - mm.radius,
              Qm = Math.floor(xm),
              Xm = Math.min(Math.max(am, mm.topY - Qm), mm.topY + Qm);
            return Xm + Math.round((am - Xm) * xm / um)
          }
          const gm = function(mm, xm) {
              const Qm = Math.abs(mm),
                am = Math.abs(xm);
              if (0 === Qm && 0 === am) return 0;
              const Xm = Math.min(Qm, am) / Math.max(Qm, am);
              let Om = Xm * (Math.PI / 4 + .273 * (1 - Xm)) / (2 * Math.PI);
              return am > Qm && (Om = .25 - Om), mm < 0 && (Om = .5 - Om), xm < 0 ? 1 - Om : Om
            }(Xm, Om),
            Ym = (mm.radius - nm) / 3 - gm,
            cm = Math.floor(Ym);
          if (cm < 0) return mm.topY;
          if (cm >= mm.turns) return mm.floorY;
          const Km = 3 * (Ym - cm) >= 2 ? 1 : 0;
          return Math.round(mm.topY - mm.pitch * (cm + gm)) + Km
        }

        function Tm(mm, xm, Qm) {
          const am = mm.radius + um,
            Xm = xm - mm.x,
            Om = Qm - mm.z;
          return Xm * Xm + Om * Om < am * am
        }
        const rm = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
          dm = ["Chalk", "Sand", "Clay"],
          sm = -40,
          Gm = -20,
          fm = .05;
        class hm {
          constructor(mm, xm, Qm, am) {
            this.source = mm, this.fine = Qm, this.lookAt = am, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0;
            const Xm = mm => xm[mm].id;
            this.upperBandIds = dm.map(Xm), this.bandIds = rm.map(Xm), this.copperId = Xm("Copper Ore"), this.clayId = Xm("Clay"), this.gravelId = Xm("Gravel")
          }
          carveGround(mm, xm, Qm) {
            const am = this.cellHole(mm, xm);
            return am ? Sm(am, mm, xm, Qm) : null
          }
          taking(mm, xm) {
            const Qm = this.cellHole(mm, xm);
            return Qm && Tm(Qm, mm, xm) ? Qm : null
          }
          clearsPrefab(mm, xm, Qm, am, Xm) {
            const Om = Qm + Pm;
            for (let nm = Math.floor((mm - Om) / Dm); nm <= Math.floor((mm + Om) / Dm); nm++)
              for (let gm = Math.floor((xm - Om) / Dm); gm <= Math.floor((xm + Om) / Dm); gm++) {
                const Om = this.holeIn(nm, gm);
                if (Om && Xm >= Om.floorY - Vm.f && am <= Om.topY + um) {
                  const am = Om.radius + um + Qm;
                  if ((Om.x - mm) ** 2 + (Om.z - xm) ** 2 < am * am) return !1
                }
              }
            return !0
          }
          wallBlock(mm, xm, Qm, am) {
            const Xm = this.taking(mm, Qm);
            if (!Xm || am >= Xm.topY) return 0;
            if (xm === am && xm <= Xm.floorY) return this.fine(mm, Qm) > .2 ? this.clayId : this.gravelId;
            if (xm >= sm && xm <= Gm && Ym(mm, xm, Qm, 1779033703 ^ this.source.salt) < fm) return this.copperId;
            const Om = Math.floor((-10 - xm - Math.round(this.fine(mm, Qm))) / 3);
            return Om < 0 ? this.upperBandIds[-Om % this.upperBandIds.length] : this.bandIds[Math.min(Om, this.bandIds.length - 1)]
          }
          cellHole(mm, xm) {
            return this.holeIn(Math.floor(mm / Dm), Math.floor(xm / Dm))
          }
          holeIn(mm, xm) {
            if (mm === this.lastCellX && xm === this.lastCellZ) return this.lastHole;
            const Qm = 65536 * mm + xm;
            let am = this.cells.get(Qm);
            return void 0 === am && (this.cells.size >= 4096 && this.cells.clear(), am = om(this.source, mm, xm, this.lookAt), this.cells.set(Qm, am)), this.lastCellX = mm, this.lastCellZ = xm, this.lastHole = am, am
          }
        }
        var Um = Qm(66655),
          Nm = Qm(66585);
        const wm = new Set(["rock", "rubble", "dryCactus", "bone"]);
        class Im {
          constructor(mm, xm, Qm, am, Xm, Om) {
            this.vy = xm, this.chances = Xm, this.mound = Om, this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = Qm.salt ^ nm(am), this.sinkholes = Qm.sinkholes;
            const gm = xm => mm[xm].id;
            this.ids = {
              deadBush: gm("Dead Bush"),
              rock1: gm("Andesite"),
              rock2: gm("Stone"),
              rock3: gm("Messy Stone"),
              rubble1: gm("Mossy Messy Stone"),
              rubble2: gm("Cracked Stone Bricks"),
              rubble3: gm("Messy Stone"),
              dryCactus: gm("Dry Fat Cactus"),
              bone: gm("Bone Block"),
              grass: gm("Grass"),
              tallGrass: gm("Tall Grass"),
              tallGrassTop: gm("Tall Grass|Top")
            }
          }
          addBiomeFloraToColumn(mm, xm, Qm, am, Xm, Om, nm) {
            const Ym = this.mound(am, Om);
            if (Ym) {
              const gm = nm + 1 - Xm;
              for (let Xm = 0; Xm < Ym.height && gm + Xm < this.vy; Xm++) gm + Xm >= 0 && mm.set(am - xm, gm + Xm, Om - Qm, Ym.block);
              return
            }
            const cm = gm(am, Om, this.salt);
            let Km = 0;
            for (const em of Nm.d) {
              var ym;
              if (Km += null !== (ym = this.chances[em]) && void 0 !== ym ? ym : 0, cm < Km) return void(wm.has(em) && this.sinkholes.taking(am, Om) || this.place(mm, am - xm, nm + 1 - Xm, Om - Qm, em, gm(am, Om, 1540483477 ^ this.salt)))
            }
          }
          place(mm, xm, Qm, am, Xm, Om) {
            const nm = (Xm, Om) => {
                Qm + Xm >= 0 && Qm + Xm < this.vy && mm.set(xm, Qm + Xm, am, Om)
              },
              gm = this.ids;
            if ("rock" === Xm) {
              const mm = Om < .5 ? gm.rock1 : Om < .8 ? gm.rock2 : gm.rock3;
              nm(0, mm), Om < .3 && nm(1, mm)
            } else "rubble" === Xm ? nm(0, Om < .55 ? gm.rubble1 : Om < .75 ? gm.rubble2 : gm.rubble3) : "dryCactus" === Xm ? (nm(0, gm.dryCactus), Om < .5 && nm(1, gm.dryCactus)) : "tallGrass" === Xm ? (nm(0, gm.tallGrass), nm(1, gm.tallGrassTop)) : nm(0, gm[Xm])
          }
        }
        class Em extends Um.h {
          constructor(mm, xm, Qm, am, Xm, Om) {
            super(mm, xm, Qm, am, Xm, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = Om, this.key = void 0, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = null, this.maxFloraHeight = 3, this.waterKept = .25, this.maxSurfacePrefabRelief = 6, this.floraChances = void 0, this.canyonStrength = 1, this.canyonDepth = 26, this.outcropChance = void 0, this.ids = void 0, this.floraSalt = 0;
            const nm = {};
            for (const gm of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore"]) nm[gm] = xm[gm].id;
            this.ids = nm, this.lowsoilBlockType = nm.Dirt
          }
          init() {
            super.init();
            const mm = new Im(this.blockMetadata, this.vy, this.noise, this.seed, this.floraChances, ((mm, xm) => this.mound(mm, xm)));
            this.floraGenerator = mm, this.floraSalt = mm.salt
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
          getHeightmapVal(mm, xm) {
            const Qm = this.getGroundHeight(mm, xm);
            return this.canyonStrength > 0 ? Qm - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(mm, xm) : Qm
          }
          carveGround(mm, xm, Qm) {
            return this.noise.sinkholes.carveGround(mm, xm, Qm)
          }
          allowsPrefab(mm, xm, Qm, am, Xm) {
            return this.noise.sinkholes.clearsPrefab(mm, xm, Qm, am, Xm)
          }
          getTopsoilBlock(mm, xm, Qm) {
            const am = this.noise.sinkholes.wallBlock(mm, xm, Qm, xm);
            return am || (this.outcropDistance(mm, Qm) <= 2 ? function(mm, xm, Qm, am) {
              return Ym(mm, xm, Qm, am ^ ym) < .85
            }(mm, xm, Qm, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(mm, xm, Qm))
          }
          soilTop(mm, xm, Qm) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(mm, xm, Qm, am) {
            const Xm = this.noise.sinkholes.wallBlock(mm, xm, Qm, am);
            return Xm || (xm >= am - 2 && this.outcropDistance(mm, Qm) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(mm, xm, Qm, am))
          }
          soilBelow(mm, xm, Qm, am) {
            return this.copperSeam(mm, xm, Qm) || this.lowsoilBlockType
          }
          outcropDistance(mm, xm) {
            const Qm = function(mm, xm, Qm, am) {
              const Xm = Math.floor(mm / 36),
                Om = Math.floor(xm / 36);
              return Fm(Xm, Om, Qm) >= am ? 1 / 0 : Math.abs(mm - bm(Xm, Om, Qm, 1)) + Math.abs(xm - bm(Xm, Om, Qm, 2))
            }(mm, xm, this.noise.salt, this.outcropChance);
            return Qm <= 2 && this.noise.sinkholes.taking(mm, xm) ? 1 / 0 : Qm
          }
          mound(mm, xm) {
            const Qm = function(mm, xm, Qm, am) {
              return 0 === am || 1 === am && gm(mm, xm, Qm ^ ym ^ 3) < .5 ? 2 - am : 0
            }(mm, xm, this.noise.salt, this.outcropDistance(mm, xm));
            return Qm > 0 ? {
              block: this.ids["Copper Ore"],
              height: Qm
            } : null
          }
          copperSeam(mm, xm, Qm) {
            return function(mm, xm, Qm, am, Xm) {
              const Om = 1013904242 ^ am;
              if ((7 & xm) !== (7 & Om) || Ym(mm >> 3, xm, Qm >> 3, Om) >= .5) return !1;
              const nm = Xm(mm, Qm);
              return nm > .05 && nm < .95 && Ym(mm, xm, Qm, Om) < .75
            }(mm, xm, Qm, this.noise.salt, ((mm, xm) => this.noise.canyonDepth(mm, xm))) ? this.ids["Copper Ore"] : 0
          }
          getDryBedBlock(mm, xm, Qm) {
            const am = this.noise.patch(mm + 900, Qm);
            return am > .45 ? this.ids.Sand : am < -.6 ? this.ids.Clay : this.ids.Gravel
          }
        }
        var Bm = Qm(66686);

        function pm(mm) {
          return mm < 0 ? 0 : mm > 1 ? 1 : mm
        }
        class lm {
          constructor(mm, xm, Qm) {
            this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.shared = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = function(mm) {
              return nm(`${mm}Wasteland`)
            }(mm);
            const am = (0, Bm.g)(mm);
            this.sinkholes = new hm({
              salt: this.salt,
              globalHeight: am
            }, xm, ((mm, xm) => this.fine(mm, xm)), ((mm, xm) => {
              return am = Qm(mm, xm), Object.hasOwn(cm, am.key) ? am.key : null;
              var am
            })), this.canyon = new Xm.g([{
              amplitude: 1,
              frequency: 1 / 260
            }], `${mm}WastelandCanyon`), this.canyonWarp = new Xm.g([{
              amplitude: 28,
              frequency: 1 / 90
            }], `${mm}WastelandCanyonWarp`), this.canyonMask = new Xm.g([{
              amplitude: 1,
              frequency: 1 / 650
            }], `${mm}WastelandCanyonMask`), this.patchNoise = new Xm.g([{
              amplitude: 1,
              frequency: 1 / 48
            }, {
              amplitude: .4,
              frequency: 1 / 14
            }], `${mm}WastelandPatch`), this.fineNoise = new Xm.g([{
              amplitude: .75,
              frequency: 1 / 16
            }, {
              amplitude: .25,
              frequency: .2
            }], `${mm}WastelandFine`), this.shared = {
              salt: this.salt,
              globalHeight: am,
              canyon: this.canyon,
              canyonWarp: this.canyonWarp,
              canyonMask: this.canyonMask,
              patch: this.patchNoise,
              fine: this.fineNoise
            }
          }
          canyonDepth(mm, xm) {
            if (mm === this.canyonAtX && xm === this.canyonAtZ) return this.canyonAt;
            let Qm = 0;
            const am = pm(2.5 * (this.canyonMask.getOctaves(mm, xm) + .15));
            if (am > 0) {
              const Xm = Math.abs(this.canyon.getOctaves(mm + this.canyonWarp.getOctaves(mm, xm), xm + this.canyonWarp.getOctaves(mm + 311, xm - 173))),
                Om = .09 * am;
              if (Xm < Om) {
                const mm = pm((Om - Xm) / (.45 * Om));
                Qm = mm * mm * (3 - 2 * mm)
              }
            }
            return this.canyonAtX = mm, this.canyonAtZ = xm, this.canyonAt = Qm, Qm
          }
          patch(mm, xm) {
            return this.patchNoise.getOctaves(mm, xm)
          }
          fine(mm, xm) {
            return this.fineNoise.getOctaves(mm, xm)
          }
        }
        var Mm = Qm(4808),
          im = Qm(447),
          Wm = Qm(66670),
          jm = Qm(66666);
        const qm = "oldWorks";

        function zm(mm) {
          return Uint8Array.from(atob(mm), (mm => mm.charCodeAt(0)))
        }
        let Lm = null;

        function Cm() {
          return Lm ??= function() {
            const mm = new Wm.b;
            return mm.set(0, 0, 0, zm("5BMAAh0CiAEBHQGIAQEdA4gBBB0BiAECHQ8AAoEBAYgBAYEBBIgBAYEBBYgBA4EBDwAFgQEBiAEFfwOBAQOIAQ8AAYIBBYABBX8BgAEBggEBgAEBggEBgAEBggEPAAGCAQWAAQV/AYIBBIABAYIBDwABggEFgAEFfwGAAQEAA4ABAYIBDwABggEFgAEFfwWAAQGCAQ8AAYIBAYABAQAMgAECggEPAAGCAQWAAQKCAQiAAQGCAQ8AEYIBDwABggEBgAEBggEKgAEBggEBgAECggERAAGCAQmAAQEAAoABFQACgAEBAAGAAQEAAYABAgABgAG7AQAGHwGIAQEfGAAHgQEBiAEYAAGBAQGIAQKBAQGIAQOBARgAAogBBoEBGAABgQEBiAEDgQEBiAECgQEYAAGIAQGBAQGIAQSBAQGIARgAAogBAoEBA4gBAYEBGQABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEWAAMdAogBAR0DiAEBgQECiAEDHQKIAQ8AAYEBAx8BiAECHwEHAh8CiAECBwIfAYgBDwABiAEGfwFQCH8BgQEPAAGAAQZ/AQcIfwGAAQ8AAYABD38BgAEPAAGAAQ9/AYABDwABgAEPfwGAAQ8AAYABD38BgAEPAAGAAQ9/AYABDwABggEPfwGCAQ8AAYABDwABgAH3AQABiAEEHwGIAQEfAYgBGAABgQEB4AEEfwFYAYEBGAABgQEB4AEFfwGIARgAAYEBAeABBX8BiAEYAAGIAQHgAQV/AYEBGAABgQEB4AEFfwGBARgAAYEBAeABBoEBGAABgQEB4AEBgQEdAAGBAQHgAQGBAR0AAYEBAeABAYEBHQABgQEB4AEBgQEdAAGBAQHgAQGBAR0AAYEBAeABAYEBHQABgQEB4AEBgQEVAAIdAogBAR0DiAEBgQEB4AEBgQEBHQGIAQIdAogBDwABiAEEHwGIAQEfAYgBAR8B4AECHwKIAQIfAYgBDwABiAEBfwFFAX8DVgl/AYgBDwABgAECfwVWCH8BgAEPAAN/BVYJfw8AA38FVgl/DwAEfwNWCn8PABF/DwABgAEPfwGAAQ8AAYIBD38BggEPAAGAAQ8AAYAB9wEAAR8BiAEDHwGIAQIfGAABgQEGfwGBARgAAYEBBn8BgQEYAAGBAQZ/AYEBGAABiAEGfwGIARgAAYEBBn8BiAEYAAGIAQOBAQGIAQOBARkAAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBFgAJHQGBAQUdAogBDwABgQEEHwEHAYgBCR8BgQEPAAGBAQFQAX8BBwNUAYgBCH8BgQEPAAGAAQEHAX8BWAFUAlgBVAh/AYABDwADfwRUAVgJfw8AA38CWANUCX8PAAR/A1QKfw8AEX8PAAGAAQ9/EAABggEPfwGCAQ8AAYABDwABgAH3AQAGHwGIAQEfGAABgQEGfwGBARgAAYEBBn8BgQEYAAGBAQZ/AYgBGAABgQEGfwGBARgAAYgBBn8BgQEYAAWBAQGIAQKBAfABAAOIAQEdAYgBAh0BiAEEHQGIAQEdA4gBDwABgQECHwGIAQIHBB8BiAECHwGIAQIfAYgBDwABiAEDfwNUA38BiAEFfwGBAQ8AAYIBAn8BVAFYA1QCfwEHBX8BggEPAAGCAQJ/AVQBWAJUAVgIfwGCAQ8AAYIBAn8DWAJUCH8BggEPAAGCAQN/AlQBWAl/AYIBDwABggEEfwFWCn8BggEPAAGCAQR/AVYKfwGCAQ8AAYIBBH8BWAp/AYIBDwABggEEAAFWCgABggEUAAFWHwABWB8AAVaiAQACHwGIAQUfGAABgQEFfwHMAQGIARgAAYEBBn8BiAEYAAGBAQZ/AYEBGAABgQEGfwGBARgAAYgBBn8BiAEYAAKIAQKBAQGIAQOBAfABAAGIAQEdA4gBAh0CiAEBHQKIAQIdA4gBDwABgQEBBwUfAogBAR8BBwMfAQcBHwGBAQ8AAYgBAX8CBwFUAVgBVAZ/AVQBBwF/AYEBDwABgAECfwRUAVgFfwG/CQEHAX8BgAEPAAGAAQJ/AVQBWAJUAVgIfwGAAQ8AAYABAn8BVANYAVQIfwGAAQ8AAYIBA38BVAFYAVQJfwGAAQ8AAYABD38BgAEPAAGAAQ9/EAABggEPfxAAAYABhwIAAogBAh8BiAEDHxgAAYEBBn8BgQEYAAGIAQZ/AYgBGAABgQEGfwGIARgAAYEBBn8BgQEYAAGBAQZ/AYEBGAAGgQEBiAEBgQHwAQABHQGIAQIdAYgBAh0CiAEBHQKIAQEdA4gBAR0PAAGBAQgfAQcCHwGIAQEfAYgBAQcBgQEPAAGBAQEHAn8DVgd/AQcBfwGBAQ8AAYIBAn8FVgV/Ab8JAQcBfwGCAQ8AA38FVgl/DwADfwVWCX8PAAR/A1YKfw8AEX8PAAGAAQ9/AYABDwABggEPfwGCAQ8AAYABAVgBVAJYAVQBWAFUBVgDAAGCAREAAlgBVAMAAVQDAAFUFwACWAIAAVQCAAJYGQACWAFUAlgdAAFYfwABHwGIAQMfAYgBAh8YAAGBAQV/AVQBgQEYAAGIAQZ/AYEBGAABgQEGfwGBARgAAYEBBn8BgQEYAAGBAQZ/AYgBGAADgQEBiAEEgQHwAQACHQGIAQEdAYgBAR0BiAEBHQKIAQEdAogBAh0BiAEBHQ8AAYEBAgcBiAEFHwKIAQUfAYEBDwABiAEBRQJ/A1QJfwGBAQ8AAYABAQcBfwJUAVgCVAV/Ab8JAn8BgAEPAAN/AVQBWAJUAVgJfw8AA38FVAl/DwAEfwFYAlQKfw8AEX8PAAGAAQ9/AYIBDwABggEPfwGCAQ8AAYABDwABgAH3AQAIHxgAAYEBAVQBVQF/AdEMAX8BWAGBARgAAYEBAVQEfwFUAYEBGAABgQEBVAV/AYEBGAABgQEGfwGBARgAAYEBBn8BgQEYAAeBAQGIAfABAAIdA4gBBB0BiAECHQKIAQEdAogBDwABgQEBHwGIAQIfAYgBAR8CiAEFHwIHAYEBDwABgQEDfwNUAn8BiAEDfwFUAn8BgQEPAAGCAQJ/A1QBWAFUBX8BvwkCfwGCAQ8AAYIBAn8CVAJYAVQIfwGCARAAAn8EVAFYCH8BggEPAAGCAQN/AlQBWAl/AYIBDwABggEPfwGCAQ8AAYIBD38BggEPAAGCAQ9/AYIBDwABggEPAAGCAfcBAAGIAQQfAYgBAh8YAAGIAQGBAQGIAQSBAQGIARgAAYEBAogBAoEBAYgBAoEBGAABiAEHgQEYAAGBAQOIAQGBAQGIAQGBAQGIARgAAogBBoEBGAACiAECgQEBiAEDgQHwAQABHQGIAQEdBIgBAx0BiAEBHQOIAQIdDwABiAEDHwGIAQQfAYgBAR8BiAEEHwGIAQ8AAYgBA38DVAJ/AYgBAVADfwEHAX8BgQEPAAGAAQJ/AVQBWANUBX8BvwkCfwGAAQ8AAYIBAn8CVAFYAVQBWAh/AYABDwABgAECfwVUCH8BgAEPAAGAAQN/AVQBWAFUCX8BgAEPAAGAAQ9/AYIBDwABgAEPfwGAAQ8AAYIBD38BggEPAAGAAQ8AAYABrwUAAYgBAR0BiAEBHQSIAQMdAYgBBR0PAAGBAQMfAYgBCB8BiAECBwGBAQ8AAYEBA38DVgJ/AUUGfwGBAQEHDgABgAECfwVWAX8BBwN/Ab8JAn8BgAEPAAN/BVYJfw8AA38FVgl/DwAEfwNWCn8PABF/EAAPfxEAD3/QBQACiAEBHQaIAQEdAogBAR0EiAEPAAGIAQEfAYgBAh8CiAECHwEHAYgBAh8BiAEBBwEfAYEBDwABiAEDfwFFAYgBAUUEfwFQAX8BVAFFAQcBiAEPAAGAAQx/Ab8JAYABAX8BgAEPAAV/AVUKfxAAEH8QABB/EAAQfxEAD38RAA9/0AUAA4gBAh0CiAEBHQOIAQEdAogBAx0PAAGBAQUfAYgBBh8BiAECHwGBAQ8AAYgBBH8BRQGIAQZ/AQcBWAF/AYEBAQABgAEBggEMAAGCAQR/AQcGfwFYAb8JAn8QAAGCAQl/AlgEfxAAAYIBBH8BVQN/AVQGfxAAAYIBBn8CWAd/EAABggEEfwJYCX8QAAGCAQJ/AVgBVAt/EAABggEBfwFYDX/QBQABHQKIAQIdAogBBB0BiAECHQGIAQIdDwABgQEKHwEHAR8BiAECHwGBAQ8AAYgBA38DVgF/AgcBRQJ/AUUCfwGIAQEAAYIBDQABggECfwFWAX8BVAF/AVYCBwN/Ab8JAn8BgAEPAAGCAQF/AVYCfwFUAn8BVgd/EQABfwFWAlQBVQJUAVYHfxEAAX8BVgJ/AVQCfwFWB38RAAJ/AVYBfwFUAX8BVgh/EQADfwNWCX8RAA9/0AUABIgBAR0DiAEBHQGIAQYdAYgBDwABiAEBBwIfAQcBHwEHAYgBCB8BgQEPAAGBAQV/AVAFfwEHAX8BBwFFAYEBAYABAQABggEMAAGAAQV/AQcIfwKAARAAD38RAA9/EQAPfxEAD38RAA9/EQAPf9AFAASIAQEdBYgBAx0DiAEBHQ8AAYgBAR8BBwMfAYgBBR8BBwMfAYEBDwABiAEDfwFFA38BBwF/A4EBA38BiAEBBwEAAYIBDAABgAEKfwFUBH8BgAEQAAp/AVQEfxEACn8BVAR/EQAKfwFUBH8RAAp/AVQEfxEACn8BVAR/EQAKfwFWBH/QBQABHQGIAQMdBIgBAh0CiAEBHQGIAQIdDwABgQEDHwIHAx8BBwOIAQMfAYEBDwABgQEBRQR/AUUDfwOBAQN/AYEBDwABggEFfwEHCX8RAA9/EQAPfxEACX8CVQFYA38RAAl/A1UDfxEAD38RAAp/AVYEf9AFAAEdAogBAR0EiAEBHQKIAQMdA4gBDwABiAEDHwEHAR8BBwQfAQcCHwGIAQEfAYgBDwABgQEGfwFQAX8BiAEDgQEDfwGIAQEHDgABgAEIfwEHBn8QAAGAAQ9/EAABgAEPfxAAAYABCX8DVQN/EAABgAEJfwJVAVgDfxAAAYABD38QAAGCAQp/AVYEf9AFAAGIAQEdAogBAR0CiAEBHQKIAQEdAYgBAR0BiAEBHQGIAQEdDwABgQEEHwEHAh8BBwEfAYgBBR8BiAEPAAGBAQR/AUUCfwGIAQFQA4EBAUUBfwFQAYgBDwABggEEfwEHCn8BgAEPABF/DwAQfxAACn8DVQN/EAAKfwFYAlUDfxEAD38RAAp/AVYEfxAAAYABAVgBVAJYAVQFWAFUAVgBVAJYEgACWAFUAwABVAMAAVQCWBMAAVABRQJYAgABVAIAAlgXAAJFAlgBVAJYGwACRQFYtwQAAR0BiAEFHQGIAQEdA4gBAR0EiAEPAAGBAQEfAYgBAR8CiAEBBwMfAQcBiAEEHwGBAQ8AAYgBCX8DgQECfwEHAYEBDwABggEKfwFUBH8QAAt/AVgEfxAAC38BVAR/EAALfwFUBH8QAAt/AVgEfxAAAYABCn8BWAR/EAABggEKfwFWBH8QAAGCASAAAVABWAsAAVgTAAJQAQABWAUAAVgYAAJQIAABUAEAAVi3BAACiAEFHQKIAQMdAYgBAh0CiAEPAAGIAQMfAYgBAR8BiAEDHwGIAQEfAYgBAR8BBwEfAYEBDwABgQEBBwN/AYgBB38BUAGAAQF/AYEBDwABggENfwGAAQF/EAABggEPfxAAAYIBD38QAAGCAQ9/EAABggEPfxAAAYIBD38QAAGCAQ9/MgABWAsAAVgUAAFFAQABWAUAAVgYAAFQIQABRQEAAVi3BAACHQGIAQIdBYgBAh0BiAEEHQ8AAYEBAYgBCh8BBwGIAQIfAYgBDwABgQEBfwFFCn8CRQF/AYgBAQABgAENAAGCAQF/AQcKfwGAAQJ/EAABgAEPfxAAAYABD38QAAGAAQ9/EAABgAEPfxAAAYABD38QAAGCAQ9/MQABRQFYCwABWBMAAVACAAFYBQABWBgAAVABRSAAAVABAAFYtwQAAYgBAx0BiAEBHQKIAQIdAYgBAR0EiAEBHQ8AAYgBAoEBA4gBAYEBAogBAYEBAYgBBIEBAogBAwABRQsAAYgBBIEBAogBAoEBAYgBBYEBAYgBAYEBAQcCAAFYCwACgAEBggEGgAEBggEHgAEDAAFYCwAJgAEBggEHgAEDAAFFCwABgAEBggEBgAEBggEKgAEBggECgAEDAAFFCwAOgAEBAAKAAQ8AA4ABAYIBC4ABAYIBAYABAwABWAsADoABAYIBAoABDwAGggEBAAaCAQEAA4IBDwAEgAEBAAOAAQF/CIABEQABgAEBggEDgAEDfwWAARUABIABAX8BAAGAAQKCARkABYABHQABgAG9BAAEgQEcAASBAQkAA1gQAASBAQkAA1gQAASBAQkAAUUBWAFFEAAEgQEJAAJFAVgQAASBAQkAAVgCRRAAA4ABHQADgAEKAAFFEgADgAEdAAOCAR0AA4ABHQADgAEdAAOAAR0AA4ABHQADgAEdAAOCAR0AA4AB/QMAAYEBAgABgQEcAAGBAQJ/AYEBCAABWAFFAlgBRQ8AAYEBAn8BgQEIAANFAVgBRQ8AAYEBAn8BgQEIAANYAUUBWA8AAYEBAn8BgQEIAAJFA1gPAAGBAQJ/AYEBCAADRQJYDwABgAEBfwGAAQkAAUUCAAFFAVgPAAGAAQF/AYABDAABRRAAAYABAX8BgAEdAAGCAQF/AYIBHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGCAQF/AYIBHQABgAEBfwGAAf0DAAGBAQIAAYEBHAABgQECfwGBAQkAAlgBRRAAAYEBAn8BgQEJAANFEAABgQECfwGBAQkAAVgCRRAAAYEBAn8BgQEJAAJFAVgQAAGBAQJ/AYEBCQABRQJYEAADgAEKAAFYAQABRRAAA4ABCwABRQFYEAADgAEdAAOCAR0AA4ABHQADgAEdAAOAAR0AA4ABHQADgAEdAAOCAR0AA4AB/QMABIEBHAAEgQEKAAFYEQAEgQEKAAFYEQAEgQEKAAFYEQAEgQEKAAFFEQAEgQEKAAFYPwABRacaAA==")), mm.set(0, 1, 0, zm("isgBAAOAAR0AA4ABHQADgAEdAAOAAR0AAYABAlYdAAJWAYABHQADVh4AAYABngYAAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AVYdAAFWAX8BgAEdAAFWAX8eAAFWAX8BVp0GAAOAAR0AA4ABHQADgAEdAAOAAR0AA1YdAAGAAQJWHQADgAEeAAFWlCYA")), new jm.e(qm, {
              x: 0,
              y: 0,
              z: 0
            }, {
              x: 29,
              y: 40,
              z: 29
            }, mm)
          }(), Lm
        }
        const Rm = 3,
          Hm = 6,
          mx = {
            name: qm,
            get schematic() {
              return Cm()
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
              qualityDistribution: new Mm.f([{
                value: im.c.UNCOMMON,
                weight: 1
              }, {
                value: im.c.RARE,
                weight: 2
              }, {
                value: im.c.EPIC,
                weight: 1
              }])
            }],
            spawnerBlockLocations: [{
              localX: 10,
              localY: 2,
              localZ: 16,
              mobTypeDistribution: new Mm.f([{
                value: "Draugr Zombie",
                weight: 1
              }])
            }]
          };

        function xx(mm, xm, Qm) {
          return (0, Um.$)(mm, [{
            prefab: mx,
            frequency: Qm
          }, ...Um.e.map((mm => ({
            prefab: mm,
            frequency: xm
          })))])
        }
        class Qx extends Em {
          constructor(mm, xm, Qm, Om, nm, gm) {
            super(mm, xm, Qm, `${Om}DustFlats`, nm, gm, xx(am.i.MEDIUM, 1.25, Rm)), this.key = "dustFlats", this.floraChances = {
              deadBush: .012,
              rock: .0015,
              bone: 2e-4
            }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = em.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new Xm.g([{
              amplitude: 5,
              frequency: 1 / 90
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Om}DustFlatsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(mm, xm) {
            return -2 + this.height.getOctaves(mm, xm)
          }
          soilTop(mm, xm, Qm) {
            const am = this.noise.patch(mm, Qm);
            if (am > .45) return this.ids.Gravel;
            if (am < -.55) return this.ids.Sand;
            const Xm = this.noise.fine(mm, Qm);
            return Xm > .3 ? this.ids["Messy Dirt"] : Xm < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
        }
        class ax extends Em {
          constructor(mm, xm, Qm, am, Om, nm) {
            super(mm, xm, Qm, `${am}ScorchedMesa`, Om, nm), this.key = "scorchedMesa", this.floraChances = {
              deadBush: .015,
              dryCactus: .0012,
              rock: 8e-4
            }, this.outcropChance = em.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids["Orange Baked Clay"], this.height = new Xm.g([{
              amplitude: 40,
              frequency: 1 / 300
            }, {
              amplitude: 12,
              frequency: 1 / 80
            }], `${am}ScorchedMesaHeight`);
            const gm = this.ids;
            this.bandPalette = [gm["Orange Baked Clay"], gm["Baked Clay"], gm["Orange Baked Clay"], gm["Brown Baked Clay"], gm["Red Baked Clay"], gm["Orange Baked Clay"], gm["Yellow Baked Clay"], gm["Baked Clay"], gm["Light Gray Baked Clay"], gm["Red Baked Clay"], gm["White Baked Clay"], gm["Brown Baked Clay"]]
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(mm, xm) {
            const Qm = this.height.getOctaves(mm, xm) + 8;
            if (Qm <= 6) return .6 * Qm;
            const am = (Qm - 6) / 9,
              Xm = Math.floor(am);
            return 3.6 + 9 * (Xm + pm((am - Xm - .7) / .3)) * 1.5
          }
          soilTop(mm, xm, Qm) {
            return xm >= 12 ? this.ids["Red Sand"] : this.noise.fine(mm, Qm) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
          }
          soilBelow(mm, xm, Qm, am) {
            return xm >= am - 1 ? this.ids["Red Sand"] : this.getStrataBlock(mm, xm, Qm, am) || this.lowsoilBlockType
          }
          getStrataBlock(mm, xm, Qm, am) {
            if (xm < -8) return 0;
            const Xm = this.noise.patch(.25 * mm, .25 * Qm),
              Om = Math.floor((xm + 4 * Xm) / 3);
            return function(mm, xm, Qm, am, Xm, Om, nm) {
              const cm = 1541459225 ^ am;
              return Xm > .15 && xm >= nm - 16 && gm(Om, 1, cm) < .25 && Ym(mm, xm, Qm, cm) < .06
            }(mm, xm, Qm, this.noise.salt, Xm, Om, am) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(gm(Om, 0, this.noise.salt) * this.bandPalette.length)]
          }
          getDryBedBlock(mm, xm, Qm) {
            return this.ids["Red Sand"]
          }
        }
        class Xx extends Em {
          constructor(mm, xm, Qm, am, Om, nm) {
            super(mm, xm, Qm, `${am}ShatteredHighlands`, Om, nm), this.key = "shatteredHighlands", this.floraChances = {
              deadBush: .006,
              rock: .004
            }, this.outcropChance = em.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids["Rocky Dirt"], this.ridge1 = new Xm.g([{
              amplitude: 60,
              frequency: 1 / 240
            }], `${am}HighlandsRidge1`), this.ridge2 = new Xm.g([{
              amplitude: 25,
              frequency: 1 / 110
            }], `${am}HighlandsRidge2`), this.bumps = new Xm.g([{
              amplitude: 6,
              frequency: .02
            }], `${am}HighlandsBumps`)
          }
          heightNoises() {
            return [this.ridge1, this.ridge2, this.bumps]
          }
          getGroundHeight(mm, xm) {
            return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(mm, xm)) - Math.abs(this.ridge2.getOctaves(mm, xm))) - 25 + this.bumps.getOctaves(mm, xm)
          }
          soilTop(mm, xm, Qm) {
            const am = this.noise.fine(mm, Qm);
            return xm > 58 ? am > .35 ? this.ids.Gravel : am < -.4 ? this.ids.Andesite : this.ids.Stone : xm > 36 ? am > .25 ? this.ids.Gravel : am < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : am > .3 ? this.ids["Messy Dirt"] : am < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
          soilBelow(mm, xm, Qm, am) {
            const Xm = this.peakSeam(mm, xm, Qm);
            return 0 !== Xm ? Xm : xm > 50 ? this.ids.Stone : xm > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
          }
          getStrataBlock(mm, xm, Qm, am) {
            return this.peakSeam(mm, xm, Qm)
          }
          peakSeam(mm, xm, Qm) {
            const am = function(mm, xm, Qm, am) {
              if (xm <= 40 || xm % 3 !== 0) return null;
              const Xm = 2600822924 ^ am,
                Om = gm(xm, 0, Xm),
                nm = Om < .4 ? "Coal Ore" : Om < .7 ? "Iron Ore" : null;
              return null === nm || Ym(mm >> 2, xm, Qm >> 2, Xm) >= .25 ? null : Ym(mm, xm, Qm, Xm) < .65 ? nm : null
            }(mm, xm, Qm, this.noise.salt);
            return am ? this.ids[am] : 0
          }
        }
        class Ox extends Em {
          constructor(mm, xm, Qm, Om, nm, gm) {
            super(mm, xm, Qm, `${Om}RuinFields`, nm, gm, xx(am.i.HIGH, 2.25, Hm)), this.key = "ruinFields", this.floraChances = {
              deadBush: .02,
              rubble: .008,
              rock: .001,
              bone: 3e-4
            }, this.outcropChance = em.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new Xm.g([{
              amplitude: 3,
              frequency: 1 / 80
            }, {
              amplitude: 1.5,
              frequency: .04
            }], `${Om}RuinFieldsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(mm, xm) {
            return -3 + this.height.getOctaves(mm, xm)
          }
          soilTop(mm, xm, Qm) {
            const am = gm(mm, Qm, 461845907 ^ this.noise.salt);
            return am < .05 ? this.ids["Mossy Messy Stone"] : am < .08 ? this.ids["Messy Stone"] : am < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(mm, Qm) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
          }
        }
        class nx extends Em {
          constructor(mm, xm, Qm, am, Om, nm) {
            super(mm, xm, Qm, `${am}SaltFlats`, Om, nm), this.key = "saltFlats", this.floraChances = {
              deadBush: .002,
              bone: 6e-4
            }, this.outcropChance = em.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new Xm.g([{
              amplitude: 1.5,
              frequency: 1 / 120
            }, {
              amplitude: .6,
              frequency: .05
            }], `${am}SaltFlatsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(mm, xm) {
            return -8 + this.height.getOctaves(mm, xm)
          }
          soilTop(mm, xm, Qm) {
            const am = this.noise.patch(mm, Qm);
            return am > .5 ? this.ids.Sand : am < -.55 ? this.ids.Clay : this.ids.Chalk
          }
          soilBelow(mm, xm, Qm, am) {
            return xm >= am - 2 ? this.ids.Sand : this.ids.Clay
          }
          getStrataBlock(mm, xm, Qm, am) {
            return this.noise.sinkholes.wallBlock(mm, xm, Qm, am)
          }
        }
        class gx extends Em {
          constructor(mm, xm, Qm, am, Om, nm) {
            super(mm, xm, Qm, `${am}SurvivorGrove`, Om, nm), this.key = "survivorGrove", this.floraChances = {
              grass: .12,
              tallGrass: .015,
              deadBush: .004
            }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = em.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new Xm.g([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${am}SurvivorGroveHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(mm, xm) {
            return -3 + this.height.getOctaves(mm, xm)
          }
          soilTop(mm, xm, Qm) {
            return this.noise.fine(mm, Qm) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
          }
          getDryBedBlock(mm, xm, Qm) {
            return this.ids.Dirt
          }
        }
        const Yx = {
          buildBiomes: function(mm) {
            let {
              vy: xm,
              blockMetadata: Qm,
              worldGenerator: am,
              seed: Xm,
              biomeOpts: nm,
              biomeAt: gm
            } = mm;
            const Ym = [xm, Qm, am, Xm, nm, new lm(Xm, Qm, gm)],
              Km = {
                dustFlats: new Qx(...Ym),
                scorchedMesa: new ax(...Ym),
                shatteredHighlands: new Xx(...Ym),
                ruinFields: new Ox(...Ym),
                saltFlats: new nx(...Ym),
                survivorGrove: new gx(...Ym)
              },
              ym = (0, Om.n)(Qm);
            return Object.keys(cm).map((mm => ({
              biome: Km[mm],
              frequency: cm[mm],
              altBiome: null,
              ...ym
            })))
          }
        }
      },
      422: (mm, xm, Qm) => {
        Qm.d(xm, {
          e: () => am
        });
        class am {
          constructor(mm, xm) {
            this.keyToValueTable = mm, this.valueToKeyTable = void 0;
            const Qm = {};
            for (const am in this.keyToValueTable) {
              const mm = this.keyToValueTable[am];
              if (void 0 !== Qm[mm]) throw new Error(`Duplicate value found in bi-directional table: ${String(mm)}`);
              Qm[mm] = "string" === xm ? am : Number(am)
            }
            this.valueToKeyTable = Qm
          }
          get(mm) {
            return this.keyToValueTable[mm]
          }
          entries() {
            return Object.keys(this.keyToValueTable).map((mm => {
              const xm = this.keyToValueTable[mm];
              return [this.valueToKeyTable[xm], xm]
            }))
          }
          reverseGet(mm) {
            return this.valueToKeyTable[mm]
          }
        }
      },
      66666: (mm, xm, Qm) => {
        Qm.d(xm, {
          e: () => Xm
        });
        var am = Qm(66670);
        class Xm {
          constructor(mm, xm, Qm, Xm) {
            let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new am.b,
              nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
                x: 0,
                y: 0,
                z: 0
              },
              gm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Ym = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
            this.name = mm, this.startOffset = xm, this.dimensions = Qm, this.rleChunkStorage = Xm, this.blockData = Om, this.pasteOffset = nm, this.lobbyCode = gm, this.disjoint = Ym
          }
          getRLEChunk(mm, xm, Qm) {
            return this.rleChunkStorage.get(mm, xm, Qm)
          }
          getNumRLEChunks() {
            return this.rleChunkStorage.getNumItems()
          }* getRLECoords() {
            const mm = [0, 0, 0];
            for (const {
                x: xm,
                y: Qm,
                z: am
              }
              of this.rleChunkStorage) mm[0] = xm, mm[1] = Qm, mm[2] = am, yield mm
          }
        }
      },
      66670: (mm, xm, Qm) => {
        Qm.d(xm, {
          b: () => am
        });
        class am {
          constructor() {
            this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
          }
          set(mm, xm, Qm, am) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const Xm = 1023 & mm | (1023 & xm) << 10 | (1023 & Qm) << 20;
            let Om = am;
            if (Ym(mm) && Ym(xm) && Ym(Qm) || (Om = new cm(mm, xm, Qm, am), this.hasBoxes = !0), Math.abs(mm) < 512 && Math.abs(xm) < 512 && Math.abs(Qm) < 512) {
              const mm = this.unbox(this.zeroStorage.get(Xm));
              return this.zeroStorage.has(Xm) || this.itemCount++, this.zeroStorage.set(Xm, Om), mm
            }
            const nm = mm >> 10 & 1023 | (xm >> 10 & 1023) << 10 | (Qm >> 10 & 1023) << 20;
            let gm = this.storage.get(nm);
            gm || (gm = new Map, this.storage.set(nm, gm));
            const Km = this.unbox(gm.get(Xm));
            return gm.has(Xm) || this.itemCount++, gm.set(Xm, Om), Km
          }
          get(mm, xm, Qm) {
            var am;
            const Xm = 1023 & mm | (1023 & xm) << 10 | (1023 & Qm) << 20;
            if (Math.abs(mm) < 512 && Math.abs(xm) < 512 && Math.abs(Qm) < 512) return this.unbox(this.zeroStorage.get(Xm));
            const Om = mm >> 10 & 1023 | (xm >> 10 & 1023) << 10 | (Qm >> 10 & 1023) << 20;
            return this.unbox(null === (am = this.storage.get(Om)) || void 0 === am ? void 0 : am.get(Xm))
          }
          remove(mm, xm, Qm) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const am = 1023 & mm | (1023 & xm) << 10 | (1023 & Qm) << 20;
            if (Math.abs(mm) < 512 && Math.abs(xm) < 512 && Math.abs(Qm) < 512) return void(this.zeroStorage.delete(am) && this.itemCount--);
            const Xm = mm >> 10 & 1023 | (xm >> 10 & 1023) << 10 | (Qm >> 10 & 1023) << 20,
              Om = this.storage.get(Xm);
            Om && Om.delete(am) && this.itemCount--
          }
          removeBy(mm) {
            for (const {
                x: xm,
                y: Qm,
                z: am,
                val: Xm
              }
              of this.iterate(!0)) {
              mm(xm, Qm, am, Xm) && this.remove(xm, Qm, am)
            }
          }
          unbox(mm) {
            return this.hasBoxes && ym(mm) ? mm.val : mm
          }* iterate(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fm;
            const Qm = this.mutationCount;
            for (const am of xm(this.zeroStorage)) {
              if (!this.zeroStorage.has(am)) continue;
              const xm = this.zeroStorage.get(am);
              if (this.hasBoxes && ym(xm) ? yield {
                  x: xm.x,
                  y: xm.y,
                  z: xm.z,
                  val: xm.val
                } : yield {
                  x: Xm(am),
                  y: Om(am),
                  z: nm(am),
                  val: xm
                }, !mm && Qm !== this.mutationCount) throw new bm
            }
            for (const am of xm(this.storage)) {
              const Xm = this.storage.get(am);
              if (Xm)
                for (const Om of xm(Xm)) {
                  if (!Xm.has(Om)) continue;
                  const xm = Xm.get(Om);
                  if (this.hasBoxes && ym(xm) ? yield {
                      x: xm.x,
                      y: xm.y,
                      z: xm.z,
                      val: xm.val
                    } : yield {
                      x: gm(am, Om, 0),
                      y: gm(am, Om, 10),
                      z: gm(am, Om, 20),
                      val: xm
                    }, !mm && Qm !== this.mutationCount) throw new bm
                }
            }
          }
          entries() {
            return Array.from(this.iterate(!0))
          }
          iterateUnorderedAllowingMutation() {
            return this.iterate(!0, em)
          }
          forEachUnordered(mm) {
            this.zeroStorage.forEach(((xm, Qm) => {
              this.hasBoxes && ym(xm) ? mm(xm.x, xm.y, xm.z, xm.val) : mm(Xm(Qm), Om(Qm), nm(Qm), xm)
            })), this.storage.forEach(((xm, Qm) => {
              xm.forEach(((xm, am) => {
                this.hasBoxes && ym(xm) ? mm(xm.x, xm.y, xm.z, xm.val) : mm(gm(Qm, am, 0), gm(Qm, am, 10), gm(Qm, am, 20), xm)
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
            let mm = 0;
            for (const xm of this.storage.values()) mm += xm.size;
            return mm += this.zeroStorage.size, mm
          }
        }

        function Xm(mm) {
          return mm << 22 >> 22
        }

        function Om(mm) {
          return mm << 12 >> 22
        }

        function nm(mm) {
          return mm << 2 >> 22
        }

        function gm(mm, xm, Qm) {
          return ((mm >> Qm & 1023) << 10 | xm >> Qm & 1023) << 12 >> 12
        }

        function Ym(mm) {
          return mm << 12 >> 12 === mm && (0 !== mm || 1 / mm > 0)
        }
        class cm {
          constructor(mm, xm, Qm, am) {
            this.x = mm, this.y = xm, this.z = Qm, this.val = am, Km.add(this)
          }
        }
        const Km = new WeakSet;

        function ym(mm) {
          return "object" === typeof mm && null !== mm && Km.has(mm)
        }

        function em(mm) {
          return mm.keys()
        }

        function Fm(mm) {
          return Array.from(mm.keys()).sort(((mm, xm) => mm - xm))
        }
        class bm extends Error {
          constructor() {
            super(`${am.name} has been mutated during iteration`)
          }
        }
      },
      66648: (mm, xm, Qm) => {
        Qm.d(xm, {
          c: () => am,
          e: () => nm
        });
        class am {
          constructor(mm, xm, Qm) {
            var am;
            this.name = mm, this.max = xm, this.zN = Qm, this.head = new gm(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
            const Xm = setInterval((() => {
              this.dropIdleEntriesIfDue(Date.now())
            }), Qm);
            null === (am = Xm.unref) || void 0 === am || am.call(Xm)
          }
          setMax(mm) {
            for (this.max = mm; this.size > mm;) this.drop(this.head.prev)
          }
          partition() {
            return new Xm(this)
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
          recordLookup(mm) {
            if (void 0 !== mm) return this.hits++, mm.epoch = this.epoch, this.head.next !== mm && (Ym(mm), this.linkFirst(mm)), mm.value;
            this.misses++
          }
          add(mm) {
            this.dropIdleEntriesIfDue(Date.now()), mm.epoch = this.epoch, this.linkFirst(mm), this.size++, this.size > this.max && this.drop(this.head.prev)
          }
          replace(mm, xm) {
            Ym(mm), this.size--, this.add(xm)
          }
          dropIdleEntriesIfDue(mm) {
            mm - this.epochStartMs >= this.zN && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = mm)
          }
          dropEntriesIdleSince(mm) {
            for (; this.size > 0 && this.head.prev.epoch < mm;) this.drop(this.head.prev)
          }
          drop(mm) {
            Ym(mm), mm.entries.delete(mm.key), this.size--
          }
          linkFirst(mm) {
            const xm = this.head.next;
            mm.prev = this.head, mm.next = xm, xm.prev = mm, this.head.next = mm
          }
        }
        class Xm {
          constructor(mm) {
            this.partitioner = mm, this.entries = new Map
          }
          get(mm, xm) {
            return this.partitioner.recordLookup(this.entries.get(nm(mm, xm)))
          }
          set(mm, xm, Qm) {
            const am = nm(mm, xm),
              Xm = new gm(am, Qm, this.entries),
              Om = this.entries.get(am);
            this.entries.set(am, Xm), void 0 === Om ? this.partitioner.add(Xm) : this.partitioner.replace(Om, Xm)
          }
        }
        const Om = 2 ** 25;

        function nm(mm, xm) {
          return mm > -Om && mm < Om && xm > -Om && xm < Om ? mm * (2 * Om) + xm : `${mm}|${xm}`
        }
        class gm {
          constructor(mm, xm, Qm) {
            this.key = mm, this.value = xm, this.entries = Qm, this.prev = this, this.next = this, this.epoch = 0
          }
        }

        function Ym(mm) {
          mm.prev.next = mm.next, mm.next.prev = mm.prev
        }
      },
      66677: (mm, xm, Qm) => {
        function am(mm) {
          const xm = atob(mm),
            Qm = new Uint8Array(xm.length);
          for (let am = 0; am < xm.length; am++) Qm[am] = xm.charCodeAt(am);
          return Qm
        }
        Qm.d(xm, {
          b: () => am
        })
      },
      66655: (mm, xm, Qm) => {
        Qm.d(xm, {
          d: () => lm,
          e: () => Sm,
          h: () => dm,
          i: () => jm,
          m: () => qm,
          n: () => Hm,
          r: () => sm,
          t: () => Em,
          u: () => Rm,
          v: () => Cm,
          w: () => Mm,
          x: () => Gm,
          z: () => wm,
          C: () => fm,
          D: () => pm,
          H: () => im,
          K: () => Um,
          O: () => Bm,
          S: () => hm,
          U: () => zm,
          V: () => Lm,
          X: () => Wm,
          Y: () => Im,
          Z: () => Nm,
          $: () => rm
        });
        var am = Qm(66600),
          Xm = Qm(447),
          Om = Qm(66657),
          nm = Qm(66663),
          gm = Qm(66666),
          Ym = Qm(66670),
          cm = Qm(66677);

        function Km(mm, xm, Qm) {
          const am = new Ym.b;
          for (const Om of Qm) {
            const mm = am.get(Om.chunkX, Om.chunkY, Om.chunkZ);
            if (!(0, Xm.F)(mm)) throw new Error(`Duplicate chunk at ${Om.chunkX}, ${Om.chunkY}, ${Om.chunkZ}`);
            am.set(Om.chunkX, Om.chunkY, Om.chunkZ, Om.rle)
          }
          return new gm.e(mm, {
            x: 0,
            y: 0,
            z: 0
          }, xm, am)
        }
        const ym = {
          treeJungleLarge1: Km("treeJungleLarge1", {
            x: 31,
            y: 33,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("gIACAA==")
          }]),
          treeJungleLarge2: Km("treeJungleLarge2", {
            x: 28,
            y: 35,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("gIACAA==")
          }]),
          treeMapleLarge1: Km("treeMapleLarge1", {
            x: 24,
            y: 27,
            z: 24
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }]),
          treeMapleLarge2: Km("treeMapleLarge2", {
            x: 32,
            y: 34,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0AAdIBAgAB0gEYAAHSAQEAAdIBAQAE0gEXAAjSARMAAtIBAgAB0gECAAHSAQQAAtIBEgAB0gEBAAHSAQMAA9IBAwAB0gETAAHSAQoAAdIBDAAD0gECAAHSAQEAAdIBGAAD0gEBAATSARkAAtIBAeMPAdIBAQAD0gEWAAHSAQEAAtIBBQAB4w8YAAHjDwHSAQEAAdIBHwAB0gEBAAHSAaoFAAHSAQIAAdIBAQAB0gEOAAHSAQYAAdIBAwAB0gECAALSAQHjDw0AAdIBBAAC0gEEAAHSAQIAA9IBAQAC0gENAAHSAQQAAeMPAQAB0gEBAAfSARQABNIBAQAC0gEBAAPSAQEAAtIBFAAC0gECAAPSAQEAAdIBAQAB0gEMAAHSAQEAAdIBAeMPAdIBAwAB0gEBAAHSAQMAAdIBEQAB0gECAAHSAQHjDwEAAtIBFgAD0gEBAAHSAQMAAtIBFgAB0gECAALSAQEAAdIBGQAB0gEFAALSAQEAAdIBHAAD0gEdAAHSAR8AAdIB3QQAAdIBAQAB0gEGAAHSAQUAAQkDAAHSAQwAA9IBBAAB0gEBAALSAQMAAdIBAQAB0gEBAAHSAQ4AAtIBBAAB0gEBAAHSAQMAAuMPAQAB0gEB4w8B0gEB4w8MAAHSAQUAAdIBAQAB0gECAAHSAQEABdIBFAAB0gEBAAHSAQMABdIBAgAB4w8UAAHSAQIAAtIBAQAD0gEPAAHjDwcAAdIBBAAC0gEQAALSAQEAAtIBAQAB0gEXAAHjDwEABdIBAQAB0gEYAAHSAQHjDwHSAQEAAtIBAQAC0gEWAAXSAQIAAdIBGgAC0gEfAAHSAQIAAdIBAQAB0gEdAAHSAb0DAAHSAQIAAdIBHQAB0gF9AALSAQEAAdIBBgAC0gEBAAHSAQEAAQkBAAHSAQ0AAdIBAgABCQHSAQQAAtIBAQAB0gEBAAHSAQMAAtIBDgAC0gEGAALSAQIAAtIBAgAB0gENAAHSAQEAAdIBAQAB0gECAAEJAtIBAQAB0gECAAHSAQEAAtIBAQAB0gEMAAHSAQcAAdIBAwAG0gEVAAHSAQQAA9IBAQAB4w8B0gEcAAHjDwLSAQ4AAtIBAeMPAQAB0gEBCQIAAtIBFgAE0gEBAAHSAQEAA9IBFwAB0gEBAAPSAQEAAdIBAQAB0gEWAALSAQEABNIBGQAB0gEBAAXSARkAAdIBAQAC0gEBAAPSARsAAdIBAgAB4w+9AwAC0gEdAAPSAQEAAdIBHAAB0gFgAALSAQMAAQkB0gEBAAHSAQIAAgkDAAHSAQsAAdIBAQkB0gEBCQYABtIBAQABCQEAA9IBCQAB0gEBAAXSAQQABNIBAeMPBAAB4w8B0gEMAAHjDwHSAQEAAtIBAgkD0gEDAAHSAQYAAdIBCwAB0gEFAAHSAQEJBAAC0gEBAAHSAQQAAdIBEQAD0gEDAAPSAREAAtIBAQkDAAHSAQEAAdIBBQAC0gENAAHSAQEAAtIBAgABCQHSAQEAAdIBFgAB0gEB4w8G0gEBAAHSAQEAAdIBFQAC0gECAAPSAQEAAdIBFwAC0gEBAATSARkAAtIBAQAG0gEYAAHSAQEABNIBGwAB4w8BAAHSAQEAAdIBvAMAAdIBAQAD0gEbAAPSAR4AAtIBAeMPSQAB0gERAALSAQIJBAABCQMAAgkB4w8DAAHSAQwAAtIBAQkB0gEBAAHSAQEJBAAB0gEDAALSAQIAAeMPAdIBDgAD0gEBCQMAAdIBAwAC0gECAAHSAQEAAtIBCgAB0gEBAATSAQIAA9IBAgAC0gEB4w8BAAHSAQEABNIBCwAB0gELAAHSAQIAAdIBAgAB4w8C0gERAAHjDwLSAQMAAdIBAgAB0gEBAALSAQ0AAdIBAQkBAAHjDwIAAdIBAeMPAwAB4w8B0gEQAALSAQEABdIBAeMPAQAB0gEVAALSAQMABdIBGgAC0gEB4w8B0gECAAHSARUAAdIBAwAB0gEBAALSARkAAeMPAdIBAeMPAdIBAQAB0gEcAAXSARsABNIBHgAB4w+eAwAB0gEBCQHSAR0AAdIBAQAC0gEbAALSAQEAAdIBHQAB0gEFAAEJHwADCQQAAdIBEQAB0gEBAAEJBwABCQEAAdIBAQAB0gEQAAPSAQEAAdIBAQkHAAHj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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("gIACAA==")
          }]),
          treePalmLarge1: Km("treePalmLarge1", {
            x: 11,
            y: 14,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
          }]),
          treePalmLarge2: Km("treePalmLarge2", {
            x: 13,
            y: 16,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcAAeYP+aQBAA==")
          }]),
          treePineLarge1: Km("treePineLarge1", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4AAtABHgAB0AEfAAHQAb0GAAHQAQEAAagNAdABGgAD0AEB5A8E0AEaAAHQAQEKA9ABHAAD0AG7BwAG0AEcAAHQAQEAAdABj4cBAA==")
          }]),
          treePineLarge2: Km("treePineLarge2", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoAAdABAwoB0AEcAAHQAQEKAdABHQAB0AEB5A8B0AEdAALQAZwGAAfQARwAAdABHAAC0AEB5A8F0AEZAALQAQEKAdABAeQPAtABGgAB0AEB5A8BCgHQAR0AAtAB2wYAB9ABOgAC0AEB5A8C0AEdAAHQAQHkDwLQAR0AAdAB/QYAA9ABAeQP8ncA")
          }]),
          treeSpectralLarge1: Km("treeSpectralLarge1", {
            x: 37,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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AuAMAv8MAwAD/wwTAAH/DAEAA+AMBQAC4AwB/wwTAAH/DAEAA+AMBAAF/wwHAAL/DAkAAv8MAuAMAf8MAQAB/wwCAAH/DAHgDAEAAeAMCAAD/wwDAAHgDAQAAf8MAgAB4AwFAAT/DAgABP8MAQAD4AwDAAH/DAEAAf8MAQAB/wwEAAHdDALgDAH/DAcABv8MA+AMAwAB/wwBAAHgDAH/DAEAAeAMBwAB/wwFAALgDAP/DAMAAuAMCAAB/wwLAAH/DAEAAf8MAuAMBQAB/wwXAAHgDAL/DBsAAf8MAgAB/wwB4AwB/wwGAATgDAQAAf8MDgAB4AwBAAH/DAYABOAMBAAB/wwSAAPgDAMABv8MAQAB/wwNAAH/DAHgDAIAA+AMAf8MAgAH/wwBAAH/DMcDAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAC/wwB4AwB/wwUAALgDAH/DAUAAf8MAuAMAv8MEgAE4AwFAAb/DBEAA+AMAQAB/wwFAAHgDAb/DAMAAv8MCAAB/wwD4AwD/wwDAAHgDAMAAf8MAwAC4AwCAAP/DAMAAuAMAgAD4AwBAAHgDAH/DAHgDAQAAf8MBgAC/wwC4AwD/wwB4AwCAATgDAEAAf8MAwAB/wwLAAP/DAEAAuAMBQAD4AwCAAH/DAMAAf8MDgAB4AwD/wwFAAHgDBcAAf8MAeAMAf8MBgAB4AwUAAH/DAHgDAH/DAcAA+AMDAAB/wwIAAHgDAQAAeAMAf8MAQAB3QwD4AwCAAH/DAgAAf8MAwAB/wwIAAPgDAIAAd0MA/8MAQAB/wwIAAH/DAMAAf8MAwAB/wwB4AwB/wwCAALgDAL/DAEABv8MiQUAAuAMFAAC4AwGAAL/DAPgDAEAAf8MDwAD4AwIAAT/DALgDA4AB+AMBAAB/wwBAAL/DAEAAv8MAuAMAf8MAQAC4AwBAAHgDAMABuAMAv8MAQAB/wwBAAH/DAQAAf8MAeAMAwAC4AwBAAbgDAEABuAMAQAB/wwOAAL/DAEAA+AMAQAH4AwDAAH/DBEAAf8MAuAMAf8MBQAB4AwFAAP/DAEAAf8MDQAB/wwGAAPgDAQAA/8MAQAB/wwMAAL/DAUABOAMBAAD/wwBAAH/DAwAAf8MAwAB/wwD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/wwCAAL/DAHgDAH/DAkAAv8MAgAB/wwDAAL/DAEAAf8MAuAMAQAB/wwBAAHgDAEAAeAMAf8MAeAMAf8MCQAD/wwFAAHgDAEAAv8MAQAC4AwB/wwB4AwB/wwCAAHgDAL/DAwAAv8MBAAB/wwB4AwD/wwBAAL/DAEAAf8MAQAD/wwJAAL/DAHdDAYAAf8MAQAB3QwBAALgDAL/DAEAA/8MVgAH4AwaAAXgDPgDAAHgDB8AAuAMIAAB4AwyAAH/DAEAAf8MHwAB4AwdAAH/DAEAAv8MAQAB/wwbAAP/DAHgDAoAAuAMEAAB4AwBAAH/DAgAAv8MBOAMBQAB/wwUAAH/DAEAAf8MBuAMAf8MAgAB/wwSAAn/DAHgDAEAA+AMEgAB/wwBAAL/DAHgDAEAAf8MAeAMAQAC/wwB3QwUAAH/DAMAAd0MAf8MAd0MAf8MAQAB3QwB/wxYAAXgDJAEAAH/DB8AAf8MEgAB/wwMAAH/DBIAAf8MDAAB/wwKAAH/DAcAAf8MCwAB/wwB4AwKAAH/DAcAAf8MCwAB4AwB/wwBAAH/DAgAAf8MBwAB/wwLAAL/DAoAAf8MBwAB/wwOAAH/DAgAAf8MAeAMBgAB/wwNAAH/DAcAAf8MAQAG4AwB/wwB4AwB/wwYAAH/DAfgDBcAAeAMAv8MA+AMAv8MAQAC/wwVAAHgDAH/DAEAA/8MAQAD/wwYAAL/DAHdDAH/DAHgDJkGAAH/DBMAAf8MAQAB4AwJAAH/DBMAAeAMCwAB/wwfAAL/DAMAA+AMAf8MFAAC4AwBAAP/DAbgDAH/DBMAAv8MAQAC4AwD/wwD4AwC/wwUAAv/DBkAA/8MAd0MAf8MAeAMAf8M2gUAAf8MHwAB/wwCAAH/DBMAAf8MCAAB/wwCAAH/DAIAAf8MEAAB/wwIAAH/DAIAAf8MAgAB/wwQAAH/DAcAAf8MAeAMAgAB/wwCAAH/DBAAAf8MAQAD/wwHAAH/DAEAAv8MDwAB/wwC4AwD/wwB4AwBAAH/DAEAAf8MAQAD4AwBAAH/DA8ABv8MAuAMAgAB/wwB4AwB/wwC4AwC/wwRAAH/DAEAAv8MAeAMAf8MAeAMBP8MAeAMAQAB4AwB/wwRAAHdDAL/DAHdDAIAAd0MAf8MAt0MAQAD/wyvBgAB/wwfAAH/DAMAA/8MAwAB/wwVAAH/DAIABf8MAgAB/wwEAAH/DBAAAf8MAQAB4AwF/wwB4AwBAAH/DAIAAf8MAgAB/wwQAAf/DALgDAH/DAHgDAX/DBEAAf8MAQAD/wwC4AwD/wwCAAHdDAH/DAHdDBIABf8MAgAB3QzZBQAB/wwfAAH/DB8AAf8MCwAB/wwTAAH/DAsAAf8MEgAB4AwD/wwJAAH/DBEABv8MCAAB4AwQAAH/DAHgDAX/DALgDAQAAv8MAeAMEAAH/wwF4AwBAAHgDAH/DBEAAd0MBv8MA+AMAf8MBAAB/wwRAAHdDAH/DALdDAL/DAHdDAL/DEgA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHgDAIAAf8MHAAD4AwB/wwcAAHgDAP/DJwFAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MXwAB/wwfAAHgDAH/DB4AAf8MHwAC/wwBAAHgDBwABP8MnAYAAf8MfwAB/wwfAAH/DB8AAf8MAeAMAf8MHQAB/wygDwAB/wwfAAH/DB8AAf8MHwAB/wzeDgAB/ww/AAH/DL8IAAH/DB8AAf8M3wYAAf8MHwAB/wwfAAHgDP8wAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAC/wwB4AwBAAHgDAQAAd0MAuAMEwAB4AwD/wwB4AwB/wwFAAL/DBUAAf8MAQAB3QwB/wwGAAH/DBQAAf8MAd0M/QYAAf8MAeAMA/8MAwAD/wwC4AwB/wwB4AwQAAH/DAEABP8MBAAC/wwB4AwC/wwRAAb/DAQABP8MFAAC/wwJAAHdDBQAAv8M/QYAAeAMBf8MBAAC4AwTAAf/DAMAAuAMA/8MEQAH/wwDAAHdDAIAAf8MEwAE/wwB3QwcAAHdDPwGAAH/DALgDAX/DAEAAeAMBP8MAQAC4AwPAAL/DAHgDAX/DAIAAv8MAt0MAf8MEQAB/wwB4AwG/wwKAAH/DA8AAf8MAd0MA/8MCwAB/wwPAAH/DA8AAf8M5gYAAv8MBgAC4AwF/wwB4AwBAAX/DAsAAf8MBQAB/wwBAAHgDAX/DAMAAv8MAd0MDAAB3QwFAAHgDAEABv8MEAAB/wwIAAH/DAHdDAEAAf8MAd0MAf8MGgAB/wz2BgAB/wwHAAH/DALgDAEAA/8MAQAH/wwDAAH/DAQAAv8MAuAMBAAC/wwB4AwB/wwBAAP/DAEAAv8MAd0MA/8MBAAB/wwEAAH/DAHgDAHdDAL/DAIAA/8MAuAMAQAD/wwLAAH/DAQAAv8MBwAB4AwB/wwB3QwBAAH/DAwAAv8MHwAB/wzmBgAB4AwBAAL/DAMAAf8MAuAMAf8MAeAMAgAI/wwJAAL/DALgDAQABP8MAwAH/wwKAAP/DAQAAv8MAeAMAf8MBQAB3QwC/wwEAAL/DALgDAYAAf8MBQAC4AwD/wwMAAPgDA0AAd0MEAAC3QzpBgAC4AwB/wwBAAH/DAEAAeAMAf8MAwAH/wwBAAH/DAsAAeAMAf8MAQAB/wwBAAL/DAHgDAH/DAMABf8MAwAB/wwB4AwB/wwIAAP/DAMAAf8MAd0MAv8MBAAD/wwB3QwB/wwCAALgDAEAAf8MBwAC/wwDAAH/DAIAAt0MCAAB/wwDAAH/DAEAAf8MHwAB/wziBgAB/wwDAAH/DAEAAf8MAQAD/wwDAAH/DAHdDAH/DAEABv8MAQAB4AwGAAL/DAIAAv8MAQAE/wwB4AwB/wwB4AwB/wwDAAb/DAIAAuAMBAAC/wwCAAf/DAHdDAP/DAQACP8MBgAB/wwBAAL/DAkAAf8MCAAB3QwC/wwIAAP/DBMAAv8MCQAB/wwB3QwUAAH/DAHdDMwGAAX/DAEAAv8MAeAMAwAE/wwE4AwBAAH/DAMAAf8MAeAMAf8MBOAMBf8MAuAMAf8MBAAE/wwCAALgDAQAAf8MAQAB/wwC4AwI/wwBAAHdDAH/DAUAAd0MAv8MAQAC4AwB/wwB4AwEAAb/DAIAA/8MCgAD/wwB4AwC/wwGAAX/DBEAAf8MAd0MAeAMAQAC/wwEAAHdDAEAA/8MEwAB3QwIAAL/DBYAAf8MpgYAAf8MAQAE4AwF/wwBAAH/DAEAAf8MBgAF4AwBAAL/DAIAAeAMAf8MBOAMBv8MAQAC4AwGAAH/DAEABeAMBQAE4AwH/wwJAAH/DAEAAf8MAQAE4AwCAAHgDAH/DAPgDAL/DAHdDAH/DAHdDAL/DAoAAf8MAgAC/wwBAAHgDAH/DAMAAv8MAQAB/wwBAAH/DBAAAv8MAQAC/wwB4AwBAAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAF/wwEAAHdDAH/DBUAAv8MAd0MqAYAA+AMBf8MCQAB/wwE4AwBAAH/DAEAAf8MAwAB/wwBAATgDAX/DAkAAeAMBP8MA+AMAf8MAgAC/wwC4AwBAAf/DAkAAd0MBP8MA+AMAgAB/wwCAAH/DAHgDAL/DAHgDAHdDAL/DAHdDAsAAf8MAeAMA/8MA+AMAQAB3QwBAAT/DAHgDAH/DBAAAd0MAQAB/wwBAAP/DAIAAv8MAwAC/wwRAAH/DAHdDAIAAf8MAeAMBAAB/wwC3QwVAAL/DKgGAAH/DAPgDAf/DAcACP8MBgAH/wwBAAP/DAYABv8MAQAC4AwEAAL/DAMABP8MCwAC/wwB3QwB/wwE4AwDAAb/DBIAAf8MBOAMBAAB4AwB/wwBAAHgDAL/DBEAAeAMAf8MAuAMAf8MBAAB/wwB3QwC/wwB3QwSAAL/DAHgDAH/DAcAAd0MFQAC/wwB3QwB/wypBgAB/wwB3QwB/wwBAAX/DAcABP8MAQAB4AwB/wwGAAL/DAUABf8MBgAB/wwB3QwB/wwB4AwCAAHgDAgAAv8MBQAB/wwB3QwB/wwKAAL/DAPgDAYAA/8MEgAC/wwD4AwGAAHgDAH/DBMAAf8MAeAMA/8MBgAC/wwTAAHdDAP/DB4AAv8MqgYAAd0MAgAG/wwIAAHgDAEAAeAMAf8MAeAMAf8MDQAD/wwB3QwB/wwIAAP/DAEAAuAMDgAC/wwLAAL/DAPgDBwAAf8MA+AMHAAD/wweAAHdDAH/DAHdDMwGAAb/DAcAAv8MAgAB/wwQAAL/DAoAAd0MAv8MAQAB/wwB4AwOAAHdDA0AAv8MAuAMHQAC/wwB4AwcAAH/DAHdDAH/DAHgDB4AAv8MzgYAAv8MAd0MCQAB/wwBAAH/DCIAAeAMHgAC4AwdAAL/DAHgDBwAAf8MAQAC/wweAAHdDP8GAAL/DB8AAeAMHQAC/wwB4AwfAAHgDP4GAAH/DB8AAf8MHwAB4AwgAAH/DB4AAv8M3wcAAf8MgD8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, cm.b)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8MAd0MAf8MAd0MHAAB/wwfAAH/DD8AAf8M3wYAAf8MAeAMAv8MHAAB4AwC/wxdAAH/DP8GAAH/DAIAAf8MHAAD/wwdAAHgDAH/DAHdDB0AAeAMHwAB/wwfAAHdDOAGAAH/DB4AAv8MHgAB4AwB/wwfAAH/DB4AAf8MHwAB/wzgBgAB/wweAAL/DB4AAeAMAv8MHQAC/wwfAAH/DB4AAd0MgAcAAf8MPgAC/wweAAH/DL8HAAH/DB8AAf8MAQAB/wweAAH/DP4GAAH/DB8AAf8MHwAB/wwgAAH/DB4AAf8M/z4A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/DBwABP8MAgAB4AwdAAH/DAEAAf8MAeAMHgAB3QwB/wzYBAAB/wwcAAH/DAIAAf8MHAAB/wwCAAH/DBwAAf8MAgAB/wwcAAH/DAIAAf8MHAAC/wwB4AwB/wwcAAH/DALgDAL/DBsABv8MGgAB/wwB4AwG/wwXAAHgDAH/DAHdDAEAAf8MAwAC4AwXAAH/DAYAAv8MAeAMHAAD/wwB3QwB4AwfAAH/DB8AAf8MlwYAAuAMHAAC/wwD4AwBAAH/DBoABP8MAuAMGgAB3QwC/wwBAAL/DALgDAH/DBgAAf8MAeAMAwAC4AwB/wwdAAHdDAH/DAHdDAHgDB8AAf8MvgUAAf8MFgAB/wwIAAH/DBYAAf8MCAAB/wwWAAH/DAgAAf8MFgAB/wwBAAHgDAL/DAQAAf8MFgAB/wwB4AwB/wwBAAL/DAMAAf8MFwAB/wwC4AwB/wwB4AwC/wwBAAH/DBgAAf8MAeAMAf8MAQAB4AwD/wwZAAHdDAIAAd0MAf8MAd0MqtkBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }]),
          treeSpectralLarge2: Km("treeSpectralLarge2", {
            x: 34,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("rgUAAv8MHgAD/wwdAAL/DAHgDJkBAAH/DB8AAf8MHAAC/wwBAAH/DBwAAuAMBP8MwQQAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DAHgDAH/DB0AAuAMAf8MHQAB4AwC/wwdAAH/DKABAAH/DBcAAf8MAeAMAf8MAgAB4AwCAAH/DMoFAAH/DBIAA/8MCgAB/wwTAAHgDAH/DAoAAf8MEgAB/wwB4AwB/wwKAAH/DBIAAf8MDAAB/wwNAAH/DBAAAf8MAeAMAf8MDAAB/wwQAAL/DA0AAf8MEAAB/wwB3QwNAAH/DBAAAd0MDgAB4AwB/wwfAAHgDAH/DAEAAuAMgQUAAf8MGAAB/wwGAAH/DBgAAf8MBgAB/wwYAAH/DAUAAeAMAf8MGAAB/wwB4AwDAAP/DB0AA/8MHQAC4AwB/wwFAAH/DBcAA/8MAwAB/wwBAAH/DAQAAeAMAf8MEgAB4AwGAAL/DAIAAf8MAuAMEgAB/wwDAAH/DAcAAeAMEwAB/wwJAAL/DAHgDA0AAf8MBQAB/wwaAAHgDAH/DAEAAuAMAf8MnQUAAf8MHwAB/wwFAAH/DBYAAf8MAgAB/wwFAAH/DBQAAuAMAwAB/wwFAAH/DAUAAf8MDgAC/wwDAAHgDAEAAf8MAwAB/wwFAAH/DA8AAv8MAwAB/wwB4AwDAAL/DAQAAf8MAQAB/wwRAAH/DAPgDAIAAuAMBAAB/wwCAAH/DBMAAf8MAwAB4AwC/wwCAAH/DALgDAH/DBQAAf8MAQAB4AwC/wwDAAH/DAHgDAH/DBYAAf8MAwAB/wwCAAH/DAHgDA8AAv8MAQAB/wwMAAHdDAHgDA4AAeAMAv8MAQAC4Ay4BAAB/wwfAAH/DB8AAf8MHwAB/wwNAAH/DBEAAf8MDQAB/wwRAAH/DA0AAf8MEQAC4AwMAAH/DBAABP8MCwAB/wwFAAH/DAsAAv8MAeAMAQAB/wwBAAH/DAMAAv8MAeAMAv8MBQAB/wwPAAH/DAMAAeAMAgAD4AwC/wwEAAH/DA8AAf8MBgAB/wwB4AwB/wwB4AwFAAH/DA8AAf8MAwAE/wwB4AwCAAH/DAMAAf8MEAAB4AwEAAH/DAEAA/8MAwAB/wwB4AwB/wwQAAL/DALgDAMAA/8MBAAB3QwB/wwOAAH/DAbgDAIAA/8MlAUAAf8MHwAB/wwcAAH/DAIAAf8MGwAF/wwcAAH/DALgDAH/DAkAAf8MEgAD/wwHAAH/DAEAAf8MAeAMEgAB/wwIAAHgDAEABOAMAf8MGQAD4AwB/wwB4AwB/wwBAAH/DBcACv8MEgAB/wwEAAn/DBEAAf8MAwAC4AwCAAf/DALgDBEAAf8MBOAMAQAF/wwCAAL/DIoFAAH/DB8AAf8MAgAB/wwbAAH/DCEAAv8MAQAB/wwdAAH/DAHgDAH/DAgAAv8MAQAB/wwBAAH/DA8AAf8MAeAMCAAB/wwCAAHgDBIAA/8MAgAD/wwCAAH/DAEAA+AMAf8MAQAB/wwOAAH/DAHdDAH/DAIABP8MAQAB4AwBAAPgDAP/DBMAA/8MAgAB4AwBAAf/DBEAA/8MBAAI/wwB4AwB/wwPAAP/DAHgDAMACP8MAeAMAf8MDwAD/wwC4AwCAAr/DKgFAAH/DAHgDAH/DB0AAv8MAeAMHgAD/wweAAL/DCAAAeAMAwAD/wwFAAHgDBMAAf8MAeAMAQAF/wwDAAH/DAHgDAL/DAUAAf8MCgAB/wwB4AwCAAX/DAMAA+AMA/8MAwAB/wwKAAH/DAHdDAIABf8MAQAB4AwBAAj/DAEAAeAMDQAF/wwDAAj/DAEAAeAMDgAF/wwB4AwCAAr/DA4ABf8MAeAMAf8MAQAL/wzKBAAB/wwfAAH/DB4AAv8MGgAB/wwBAAH/DAEAAf8MAeAMGgAB/wwBAAHgDAL/DAEAAf8MAgAC/wwVAAH/DAEAAf8MAQAD4AwCAAP/DBUABP8MBAAD/wwHAAL/DA0AA/8MBQAD/wwDAAH/DAEAAf8MDgAB/wwBAAHdDAL/DAEAAeAMAQAF/wwCAAH/DAEAAeAMEQAC3QwBAAH/DAEABf8MAwAD4AwD/wwOAAHdDAH/DAIABf8MAQAB4AwBAAH/DAHgDAX/DA4AAd0MAQAF/wwB4AwDAAj/DAHgDAH/DAEAAf8MCwAF/wwC4AwCAAn/DAIAAf8MCwAH/wwCAAr/DAEAAf8MhAQAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wweAAHgDAH/DAMAAeAMAwAC/wwVAAH/DAbgDAEAA/8MFQAD/wwF4AwE/wwUAAP/DAXgDAX/DAsAAf8MBwAC/wwBAAH/DAUABP8MCAAB/wwCAAH/DAkABP8MAgAB4AwF/wwGAAH/DAMAAf8MCQAC/wwBAAH/DAEAAuAMBf8MAgAB/wwBAAPgDAMAAf8MCwAC/wwBAAf/DAIAAf8MAQAC4AwD/wwBAAH/DAHgDAwAAf8MAeAMBf8MAuAMAQAB/wwBAAX/DAIAAeAMDAAC3QwF/wwD4AwK/wwOAAb/DALgDAv/DO8EAAH/DB8AAf8MFgAE4AwEAAP/DBMAAf8MBuAMAgAE/wwTAAL/DAfgDAT/DBMAAeAMAv8MAQAB/wwB4AwB/wwC4AwF/wwUAAP/DAMAAuAMA/8MFQAB/wwCAAL/DAEAAf8MAuAMA/8MBgAB/wwPAAH/DAEAAv8MAeAMAf8MAQAD/wwGAAPgDBAAB/8MBQAE4AwC/wwBAALgDAkAAf8MAd0MBv8MBgAD/wwBAAH/DAHgDAH/DAEAAeAMCwAH/wwD4AwBAAf/DAEAAeAMDQAH/wwD4AwJ/wymBQAB/wwBAAL/DAEAAf8MAwAD/wwTAAH/DAXgDAMABf8MEgAF/wwB4AwCAAHgDAX/DBMABP8MAwAB4AwF/wwTAAL/DAEAAf8MAQAB4AwBAALgDAP/DBYABP8MAQAB/wwD4AwHAAL/DAEAAeAMDAAB/wwDAAT/DAoAA+AMAQAB/wwMAAf/DAcABOAMAQAC4AwKAAn/DAYAAv8MAeAMAv8MBQAB4AwB/wwGAAf/DAQAAuAMBf8MAQAB/wwEAAH/DAgAB/8MAQAE4AwJ/wzoBAAB/wwfAAH/DB8AAf8MGwAB/wwB4AwBAAL/DAEAAf8MAwAD/wwUAAL/DAUAAeAMAQAD/wwUAAH/DAEAAf8MAgAB/wwCAAHgDAP/DBEAAf8MAwAB/wwBAAHgDAH/DAMAA+AMBAAB/wwNAAL/DAMAAv8MAQAD/wwE4AwDAAH/DAQAAf8MBAAB/wwDAAL/DAcAA/8MAuAMAf8MAwAB/wwBAAH/DAIAAf8MAuAMAgAB/wwDAAL/DAYAB/8MAwAB/wwEAAH/DATgDAH/DAMAAv8MBgAH/wwDAAH/DAEAAeAMAgAC/wwB4AwGAAH/DAcAB/8MAwAB/wwD4AwBAAL/DAEAAf8MBgAB/wwHAAH/DAHdDAT/DAMAAf8MAuAMAwAB3QwE/wwDAAL/DIcFAAH/DB8AAf8MBAAB/wwZAAL/DAQAAf8MFwAD/wwC4AwDAAH/DAYAAf8MBQAC/wwKAAH/DAEAAf8MBAAB/wwGAAH/DAUAA/8MAwAB/wwKAALgDAH/DAYAAf8MBQAD/wwCAAL/DAoAA+AMBgAB/wwKAAL/DAcABP8MA+AMBQAB4AwBAAH/DAEAAeAMAf8MBAAD/wwGAAb/DAEAAuAMBwAD4AwEAAP/DAYACP8MBAAC4AwBAAL/DAHgDAL/DAUAAf8MBgAB3QwF/wwFAATgDAL/DAUAA/8MCAAF/wwGAALgDAHdDAcAA/8MowUAAeAMIAAB/wwBAAH/DALgDBoAAeAMAQAD/wwB4AwB/wwPAAH/DAsABf8MDwAB/wwBAAL/DAMAAf8MBQAC4AwEAAH/DAHgDAsABf8MAQAC/wwIAAHgDAEAAf8MA+AMCwAH/wwKAAH/DATgDAgAAeAMAwAF/wwHAAP/DAIABOAMBgAD4AwDAAHgDAH/DAHgDAH/DAcAA/8MAQAB/wwBAAXgDAEABeAMBAAD/wwB4AwHAAP/DAEAAeAMAgAB/wwBAAbgDAEAAv8MAgAF/wwOAAH/DALgDALdDALgDAHdDAIAAf8MAgAF/wzCBAAB/wwfAAH/DB0AAf8MAQAB/wwdAAP/DAPgDBoAAf8MAQAB/wwCAAHgDAH/DBIAAf8MBgAJ/wwPAAP/DAUAAf8MAQAE/wwB4AwB/wwQAAX/DAIAAf8MBAAB3QwB4AwSAAX/DAEAAv8MCQAB/wwBAAH/DA0ABP8MAQAC/wwJAAH/DAIAAuAMCwAB4AwC/wwBAAHgDAL/DA0ABeAMAwAD4AwB/wwB4AwD/wwC4AwB/wwOAAXgDAEABOAMAf8MAwAD/wwB4AwPAAjgDAQABf8MDgAE4AwC3QwB4AwC3QwE4AwF/wzLBAAB/wwfAAH/DBcAAf8MBwAB/wwOAAH/DAcAAeAMBAAD/wwBAAH/DA4AAf8MBgAD/wwB4AwB/wwBAAP/DAEAAf8MDgAB/wwFAAL/DAHgDAP/DAEAA/8MAQAB/wwMAAH/DAEAAv8MBAAC/wwB3QwB/wwBAAH/DAHgDAQAAf8MDAAB/wwBAAL/DAQAAf8MAwAC/wwSAAX/DAIAAf8MGQAE/wwB4AwBAAH/DBgAAv8MAgAD4AwB/wwRAAXgDAEAAf8MAgAB/wwBAAH/DAPgDA8ACOAMAf8MAwAF/wwQAAvgDAX/DAwAA/8MA+AMAd0MAQAB4AwBAAXgDAX/DAsAA+AM+wMAAf8MHwAB/wwfAAH/DB8AAf8MHQAD/wwYAAL/DAIABf8MFwAC/wwCAAX/DBUABf8MAQAG/wwNAAP/DAQAAuAMAt0MAv8MAQAD/wwC4AwB/wwMAAP/DAgAAf8MBQAB4AwB/wwNAAP/DAMAAf8MDQAB/wwMAAH/DAEAAuAMAf8MDQAB/wwFAAPgDAYABOAMAf8MEgAD4AwEAAH/DAEAAf8MAuAMAf8MDQAB/wwEAAfgDAL/DAEABP8MDgAC/wwCAAjgDAb/DA0AA/8MAgAB3QwDAAHdDATgDAb/DAkABuAMHQAD4AyDBAAB4AwSAAH/DAsAAuAMEgAB/wwKAAPgDBIAAf8MAQAD/wwGAALgDBMABv8MBQAC4AwQAAH/DAEAB/8MDgAB/wwGAAbgDAX/DA4AAf8MBgAB4AwB/wwBAAP/DAEAA/8MAeAMAv8MDAAB/wwGAAH/DAEAA/8MBgAC4AwMAAH/DAMAA/8MAQAB/wwIAAL/DAHgDAUAA+AMAwAC/wwBAALgDAEAAuAMCwAB/wwGAAPgDAMABuAMAf8MDwAI4AwCAAH/DAEAAf8MAuAMAgAB/wwIAAP/DAIAAeAMAv8MAQAG4AwC/wwB4AwG/wwIAAP/DAcABuAMB/8MCQAD/wwBAAP/DAMAAd0MA+AMAQAB4AwBAAX/DAoACOAMGQAH4AwcAAPgDKMDAALgDB0AA+AMHAAE4AwbAAXgDBYAAf8MBAAF4AwTAAT/DAQABOAMEgAB4AwF/wwEAAPgDBMAAeAMBf8MBAAB4AwOAAH/DAIAAf8MAgAB4AwBAAX/DBMAAf8MAgAB/wwC4AwC/wwBAAP/DBQAAf8MAgAC/wwC3QwB4AwEAAH/DAcAA+AMCQAB/wwNAAHgDAUAA+AMAwAD4AwDAAH/DAHgDAwAAeAMAQAP4AwLAAP/DAEACuAMAgAD4AwBAAHgDAL/DAgAB/8MCeAMBv8MAQAB/wwIAAf/DAEAAf8MAgAE4AwB/wwCAAf/DAcAB/8MAeAMAwAD4AwB3QwBAAH/DAEABv8MCQAJ4AwXAAjgDBkABuAM4wIAAuAMHQAE4AwcAAXgDBsABOAMGwAF4AwaAAbgDBkABuAMFQAB/wwEAAXgDBIAAf8MAeAMA/8MBAAE4AwTAALgDAT/DAMABOAMEgAG/wwHAAHgDAoAAf8MBQAB/wwBAAP/DAoAA+AMCAAB/wwFAAX/DAoABOAMBwAB/wwUAAjgDAMAAf8MDwAD4AwCAArgDAEAAf8MCwAD/wwO4AwDAAH/DAoABf8MA+AMAwAG4AwCAAP/DAoABv8MAeAMAf8MBAAE4AwBAAHgDAX/DAkABv8MBQAC4AwDAAf/DAoACeAMFwAI4AwZAAbgDB0AAeAMAQAB4AzCAgAD4AwdAAXgDBoABeAMHAAE4AwbAAXgDBMAAf8MBgAG4AwTAAH/DAYABeAMFAAB/wwBAAH/DAMABeAMEAAB/wwEAAH/DAHgDAH/DAIABuAMEAAB/wwCAAPgDAL/DAMABeAMEAAB/wwLAAXgDA8AAf8MAgAB/wwJAATgDBEAAf8MCgAF4AwOAAH/DAwABeAMFAAD4AwFAAjgDAwABv8MBOAMAwAF4AwB/wwNAAv/DAQABeAMDAAL/wwGAATgDAT/DAkACP8MAwAC4AwCAAL/DALgDAP/DAsACeAMFwAI4AwZAAfgDBsABOAMogIAA+AMHAAG4AwaAAbgDBoABeAMHAAE4AwcAATgDBsAA+AMHQAC4AwcAATgDBwABeAMFwAB/wwDAAbgDBMAAeAMBwAF4AwPAALgDAsABeAMGwAG4AwNAAL/DAQAAeAMBwAF4AwHAAH/DAQAAf8MAQAE/wwD4AwGAATgDAgAAf8MBgAF/wwD4AwB/wwGAALgDAgAAf8MBgAJ/wwBAAH/DAcAA+AMAf8MAwAB/wwGAAf/DAEAAf8MAuAMAwAB4AwDAAbgDAEAAf8MBwAJ/wwDAAPgDAMABuAMAf8MCgAJ4AwYAAfgDBsABeAMGwAG4AwbAAXgDB4AAuAM3wEABuAMGgAF4AwcAATgDBwABOAMGQAB/wwCAATgDBkAAf8MAgAC4AwZAAH/DAEAAf8MAgAB4AwZAAP/DAHgDB0AAf8MAQAB4AwfAAXgDBsABeAMEAAC4AwCAAHgDAcABeAMDgAF4AwJAATgDAEAAeAMDAAB/wwC4AwMAAbgDAsAA/8MBAAB4AwHAAbgDAoAB/8MA+AMBAAB/wwDAAPgDA0ABv8MAeAMAf8MBAAB/wwTAAHdDAj/DAEAAf8MAQAB/wwIAAH/DAsACf8MAeAMAQAB/wwCAAHgDAQAAuAMAwAB/wwIAAH/DAHdDAb/DAHgDAEAAf8MAQAD4AwDAAL/DATgDA4ABeAMGwAF4AwbAAXgDBsABuAMGwAF4AwbAAbgDB0AA+AMHgAC4AweAAHgDF8AA+AMHAAG4AwbAAXgDBwABOAMFgAB/wwFAATgDBYAAf8MHwAB/wwfAAH/DCAAAuAMCgAB/wwSAAH/DAEAAf8MAeAMAf8MCAAB/wwUAAL/DALgDAcAAf8MFgAE4AwCAAH/DAIAAf8MCQAB/wwBAAPgDAgABOAMAwAB/wwBAAHgDAgAAv8MBeAMCAAD4AwBAAH/DALgDAH/DAHgDAgAA/8MBuAMCAAB4AwBAATgDAkABf8MAgAD4AwJAAPgDAoAB/8MA+AMCQAB/wwC3QwLAALdDAX/DAHgDAwAAeAMDQAG/wwBAAH/DBgACP8MBwAB/wwRAAHdDAP/DAHgDAL/DAUAAuAMAf8MAgAB/wwGAAH/DA4ABOAMHAAD4AwdAATgDBwABeAMGwAF4AwbAAbgDBsABeAMHAAF4AwcAATgDB0AAuAMHQAE4AwcAAXgDBsABuAMGgAF4AwcAATgDFkAAf8MHgAC/wwdAAH/DAEAAf8MFAAB/wwJAAT/DBIAAf8MCwAC4AwSAAH/DAoAAeAMBwAB/wwMAAH/DA4AAeAMAgAC4AwB/wwLAAL/DAXgDAsAA+AMCwAD/wwF4AwKAAH/DALgDAEAAf8MBQAB/wwCAAL/DALgDAH/DAXgDAgAAv8MAeAMAQAB/wwBAAH/DAQAAf8MAgAD/wwB3QwB/wwBAAH/DAEAAeAMCgAB/wwB3QwB4AwCAAH/DAQAAf8MBQAE/wwBAAH/DAkAAf8MAgAB/wwB4AwBAAH/DAQAAf8MBgAD/wwBAAH/DAsAAf8MAwAB/wwEAAH/DAYABf8MAeAMDgAB/wwBAAHgDAH/DAEAAf8MCAAB3QwB4AwC/wwGAAHgDAgAAf8MAgAC/wwOAALgDF4AA+AMHQAE4AwcAAXgDBsABeAMGwAG4AwaAAbgDBwABOAMHAAF4AwbAAbgDBsABOAMHAAE4AwdAALgDNwBAAHgDB4AAf8MBQAB4AwC/wwNAAH/DA4AA+AMAf8MDQAB/wwDAAHgDAoAAf8MA+AMAQAB/wwLAAH/DAEABOAMCQAC/wwB4AwD/wwKAAT/DAEAAuAMBgAB4AwCAAHgDAT/DAMAAf8MCAAF/wwLAAHdDAP/DAMAAf8MCAAC/wwBAAP/DAwAAf8MBAAB/wwJAAL/DAIAAf8MCwAC/wwEAAH/DAkAAv8MAeAMAv8MEQAB/wwNAAH/DAEAAf8MDwAB/wyyAQAD4AwdAATgDBwABeAMGgAG4AwbAAbgDBsABeAMHAAE4AwcAATgDB0AA+AMHgAB4AzbAQAB/wwB4AwGAAH/DBAAAf8MBgAC/wwBAATgDAEAAf8MEAAB/wwGAAL/DAEAAf8MBeAMEAAB/wwIAAH/DAEAAf8MA+AMAf8MEAAB/wwB4AwGAAT/DAEAAv8MAeAMDwAC/wwHAAH/DAIABP8MAQAB/wwOAAH/DAHgDAwAA/8MAeAMDgAC/wwLAAH/DAIAAv8MDgAB/wwLAAH/DAMAAf8MEAAB/wwKAAH/DB8AAf8M/AEAA+AMHQAD4AwcAAXgDBsABeAMHQAD4AweAALgDB8AAeAMuQEAAf8MCAAB/wwWAAL/DAcAAf8MFgAB/wwBAAL/DAEAAuAMAgAB/wwXAAL/DAXgDAEAAf8MFgAE/wwBAATgDAH/DBcAAeAMAQAC/wwCAAP/DBkABf8MGQAB/wwBAAH/DAEAAuAMBP8MEQAB/wwKAAX/DBsABP8MEAAB/wyIAwAC4AwdAAPgDB4AAuAMWQAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DAYAAf8MGAAB/wwB4AwFAAH/DBgAAf8MAuAMAQAB/wwCAAH/DBoABeAMAv8MFwAC/wwBAAXgDBkAA/8MA+AMA/8MGQAB/wwB4AwE/wwBAAH/DBYAAf8MAQAB/wwBAAH/DAEAAf8MAeAMAf8MGQAC/wwBAAH/DAMAAf8MHAAB/wwBAAP/DB0AAf8MAd0MAeAMWAAB/wzcBAAB4AwB/wwcAAH/DAPgDBwAAf8MBOAMAQAB/wwaAAH/DATgDB0ABeAMAf8MGAAD4AwC/wwBAAH/DBkAAf8MAeAMAQAB/wwB3QwC/wwaAAL/DAMAAv8MAeAMGQAB/wwCAAH/DAEAAv8MeAAB/wwfAAH/DBMA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/DBwAAf8MwAUAAf8MHwAB/wwfAAH/DB4AAv8MHgAD/wwdAAP/DB0AA/8MHQAC/wweAAP/DB0AAv8MHgAD/wz/BQAB/wwfAAL/DBwABP8MHAAC/wwB3QwdAAL/DB4AAv8MHgAB/wwfAAHgDAH/DB4AAv8MoAYAAuAMHAAD/wwdAAL/DB4AAf8MAd0MHgAB/wwfAAH/DB8AAf8MHwAB/wyBBgAB/wwfAAL/DBwAA+AMHgAB4AweAAH/DL8HAAH/DAEAAf8MHQAC/wy+WQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, cm.b)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }])
        };

        function em(mm, xm, Qm) {
          const am = new Ym.b;
          for (const Om of Qm) {
            const mm = am.get(Om.chunkX, Om.chunkY, Om.chunkZ);
            if (!(0, Xm.F)(mm)) throw new Error(`Duplicate chunk at ${Om.chunkX}, ${Om.chunkY}, ${Om.chunkZ}`);
            am.set(Om.chunkX, Om.chunkY, Om.chunkZ, Om.rle)
          }
          return new gm.e(mm, {
            x: 0,
            y: 0,
            z: 0
          }, xm, am)
        }
        const Fm = {
          rockJungleLarge1: em("rockJungleLarge1", {
            x: 30,
            y: 19,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }]),
          rockJungleLarge2: em("rockJungleLarge2", {
            x: 29,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }]),
          rockJungleLarge3: em("rockJungleLarge3", {
            x: 29,
            y: 22,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }]),
          rockJungleLarge4: em("rockJungleLarge4", {
            x: 29,
            y: 24,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }]),
          rockJungleLarge5: em("rockJungleLarge5", {
            x: 32,
            y: 25,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }]),
          rockJungleLarge6: em("rockJungleLarge6", {
            x: 30,
            y: 28,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }]),
          rockSnowLarge1: em("rockSnowLarge1", {
            x: 36,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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AR0LHBQAAR0KHAEdFAAB3QwBHQkcAdUMFQACHQHVDAccAd0MFQAB3QwDHQYcFwAC3QwBHQYcGQAB3QwFHAEdGgABHQQcAdUMGgACHQIcAdUMAd0MGgAB3QwBHQEcAdUMAR0SABMcBh0GHAEAExwE3QwCHQYcAQATHAQAAt0MBhwBAAEdERwBHQYABhwBAAEdERwBHQYABhwBAAHdDBEcAd0MBgAGHAIAERwHAAYcAgARHAcABhwCABEcBwABHQUcAgABHQ8cAdUMBwABHQUcAgABHQ8cAR0HAAHdDAUcAgAB3QwPHAHdDAgABRwDAA8cCQAFHAMADxwJAAUcAwAPHAkAAR0EHAMAAdUMDRwBHQkAAdUMBBwDAAEdDRwBHQkAAd0MBBwDAAHdDA0cAd0MCgADHAHVDAQADRwLAAIcAh0EAA0cCwACHAEdAd0MBAABHQwcCwABHAEdAd0MBQABHQwcCwACHQYAAd0MDBwLAAEdAd0MBwAMHAsAAd0MCAABHQocAR0UAAEdChwBHRQAAd0MAR0JHAHdDBUAAdUMCRwWAAHdDAEdBxwBHRcAAh0GHAEdFwAB3QwBHQYcAd0MGAAB3QwB1QwEHAEdEgATHAMdAdUMAh0GHAEAExwF3QwB1QwGHAEAExwFAAHdDAYcAQATHAYABhwBAAEdERwBHQYABhwBAAHVDBEcAR0GAAYcAQAB3QwRHAHdDAYABhwCABEcBwABHQUcAgARHAcAAR0FHAIAERwHAAHdDAUcAgARHAgABRwCAAEdDxwB1QwIAAUcAgAB1QwPHAEdCAAFHAIAAd0MDxwB3QwIAAUcAwAPHAkAAdUMAxwBHQMADxwJAAEdAxwBHQMAAR0NHAHVDAkAAd0MAxwB3QwDAAEdDRwB1QwKAAMcBAAB3QwNHAHdDAoAAdUMARwB1QwFAA0cCwABHQHVDAEdBQANHAsAAd0MAR0B3QwFAAEdDBwMAAHdDAYAAR0MHBMAAd0MDBwUAAscAR0UAAEdChwBHRQAAR0KHAHdDBQAAd0MAR0JHBYAAR0IHAHVDBYAAd0MAdUMBxwBHRcAAdUMBhwBHQHdDBcAAd0MBhwBHRIAExwB3QwBHQLVDAIdBhwBABMcAQAE3QwBHQYcAQATHAUAAd0MAR0FHAEAExwGAAEdBRwBABMcBgAB3QwFHAEAAR0RHAEdBwAFHAEAAR0RHAEdBwAFHAEAAd0MERwB3QwHAAUcAgARHAgABRwCABEcCAAFHAIAAR0QHAgAAR0DHAEdAgABHQ8cAR0IAAEdAxwBHQIAAd0MDxwBHQgAAd0MAxwB3QwDAA8cAd0MCQADHAQADxwKAAHVDAEcAR0EAA8cCgABHQEcAdUMBAAPHAoAAd0MAdUMAd0MBAABHQ0cAR0LAAEdBQABHQ0cAR0LAAHdDAUAAd0MDRwB3QwSAA0cEwANHBMAAR0LHAEdEwABHQscAR0TAAHdDAEdChwB3QwUAAEdChwVAAHdDAocFgABHQkcFgABHQgcAR0WAAHdDAgcAR0XAAccAR0B3QwXAAHVDAYcAR0SABMcAR0B3QwCHQHVDAEdBhwBABMcAd0MAQAE3QwBHQUcAQATHAYAAh0DHAEdAQATHAYAAd0MAR0DHAEdAQABHREcAR0HAAHdDAMcAd0MAQAB1QwRHAEdCAADHAIAAd0MERwB3QwIAAMcAwARHAkAAR0BHAEdAwARHAkAAx0DAAEdEBwJAAHdDAEdAd0MAwABHRAcCgAB3QwEAAHdDA8cAR0QAA8cAR0QAA8cAd0MEAAPHBEADxwRAAEdDRwB1QwRAAEdDRwB1QwRAAHdDA0cAd0MEgABHQwcEwABHQwcEwAB3QwLHAEdFAALHAEdFAAB1QwKHAHdDBQAAdUMChwVAAHdDAEdCBwBHRYAAR0IHAHVDBYAAd0MCBwB3QwXAAgcGAAHHAEdGAABHQYcAR0YAAEdBRwBHQHdDBIAAR0SHAcdBRwBAAHdDBIcAh0E3QwFHQEcAgASHALdDAQAAd0MAx0B1QwBHQIAERwB1QwHAATdDAEdAgARHAEdCwAB3QwCABEcAd0MDgARHA8AERwPAAEdEBwPAAEdDxwBHQ8AAd0MDxwBHRAADxwB3QwQAAEdDhwRAAEdDhwRAAHdDA4cEgANHAEdEgANHAEdEgAB1QwMHAHdDBIAAR0MHBMAAd0MDBwUAAscAR0UAAscAR0UAAIdCRwB3QwUAAIdCRwVAALdDAgcAR0XAAgcAR0XAAEdBxwB3QwXAAEdBxwYAAHdDAYcAR0ZAAYcAR0ZAAUcAR0B3QwZAAEdBBwBHRMAAd0MFBwFHQHVDAQcAgAUHAXdDAEdBBwCABIcAR0B1QwFAAHdDAEdAxwCABIcAR0B1QwGAAEdAxwCABIcAt0MBgAB3QwDHAIAAR0RHAkAAxwCAAHVDBEcCQADHAIAAd0MERwJAAMcAwAPHAHVDAEcCQABHQIcAwABHQ4cAdUMARwJAAEdAhwDAAEdDhwB3QwBHAkAAd0MAh0DAAHdDA4cAQABHQoAAh0EAA4cAQAB1QwKAALdDAQADRwB1QwBAAHdDBAAAR0MHAEdEgABHQwcAd0MEgAB3QwMHBQADBwUAAscAR0UAAMdCBwBHRQAAx0IHAHdDBQAA90MCBwYAAccAR0YAAccAR0YAAEdBhwB3QwYAAEdBhwZAAHdDAUcAR0aAAUcAR0aAAQcAdUMAd0MGgAEHAHVDBsAAR0CHAEdAd0MGwABHQEcAh0VABQcAdUMBR0EHAIAFBwBHQXdDAQcAgAUHAHdDAUABBwCAAEdEhwBHQYABBwCAAEdEhwB1QwGAAQcAgAB3QwBHQ4cAR0CHAHdDAYABBwDAAEdDhwBHQIcBwABHQMcAwAB3QwOHAHdDAIcBwABHQMcBAAOHAEAAhwHAAHdDAMcBAABHQ0cAQACHAgAAxwEAAIdDBwBAAEcAR0IAAEdARwBHQQAAd0MAdUMCxwBHQEAARwBHQgAAR0BHAHVDAUAAd0MCxwBHQEAARwB3QwIAAHdDAHVDAHdDAYACxwB3QwBAAEcCgABHQcACxwCAAEcCgAB3QwHAAscAgABHBIAChwBHQIAAdUMEgABHQkcAdUMAgABHRIAAh0IHAHdDAIAAd0MEgAB3QwB1QwBHQccFwAB3QwBHQYcAdUMGAAB3QwBHQUcAR0ZAAEdBRwB3QwZAAHdDAQcAR0bAAQcAR0bAAMcAR0B3QwbAAEdAhwB1QwcAAEdARwBHQHdDBwAAd0MARwBHR4AAR0B3QweAAEdHwAB3QwWAAHVDBQcBB0B1QwEHAIAAR0THAIdBN0MBBwCAAHdDBMcAR0B3QwEAAQcAwATHAHdDAUABBwDAAEdEhwGAAQcAwABHRIcBgAEHAMAAd0MEhwGAAQcBAAB1QwMHAEdAxwB1QwGAAEdAxwEAAEdDBwB1QwDHAHVDAYAAR0DHAQAAd0MAR0LHAHdDAMcAd0MBgAB3QwDHAUAAR0LHAEAAxwIAAMcBQAB3QwLHAEAAxwIAAMcBgABHQkcAR0BAAMcCAABHQEcAdUMBgACHQgcAR0BAAMcCAABHQEcAR0GAAHdDAHVDAgcAd0MAQACHAEdCAAB3QwBHQHdDAcAAd0MCBwCAAIcAR0JAAEdCQAHHAEdAgACHAHdDAkAAd0MCQABHQYcAR0CAAIcFAAB1QwBHQUcAd0MAgACHBQAAd0MAh0EHAMAARwBHRUAAd0MAR0DHAEdAwABHAEdFgAB3QwDHAEdAwABHAHdDBcAAx0B3QwDAAEcGAABHQLVDAQAAR0YAAPdDAQAAR0fAAHdDM8BAAHdDBUcAdUMAx0EHAMAAR0SHAEdAdUMAR0C3QwBHQQcAwABHRIcAh0B3QwCAAHdDAQcAwAB3QwNHAEdBBwC3QwEAAQcBAABHQwcAR0EHAYABBwEAAHVDAwcAd0MBBwGAAEdAxwEAAHdDAwcAQAEHAYAAR0DHAUAAR0LHAEABBwGAAHdDAMcBQABHQocAR0BAAMcAR0HAAMcBQAB3QwKHAEdAQADHAEdBwADHAYAAR0JHAHdDAEAAxwB3QwHAAHVDAEcAR0GAAHVDAkcAgADHAgAAR0BHAEdBgAB3QwBHQccAR0CAAMcCAAB3QwBHQHdDAcAAR0HHAEdAgADHAkAAR0IAAHdDAccAd0MAgADHAkAAd0MCQABHQYcAwADHBMAAR0FHAHVDAMAAhwB1QwTAAHdDAHVDAQcAR0DAAIcAdUMFAABHQHVDAIcAR0B3QwDAAIcAd0MFAAB3QwB1QwCHAEdBAACHBYAAd0MAh0B3QwEAAEcAR0XAAIdBQABHAEdFwAC3QwFAAEcAd0MHgABHR8AAR0fAAHdDNABAAHdDBUcBB0DHAQAAR0SHAIdAt0MAh0DHAQAAR0RHAMdAgAC3QwDHAQAAd0MCxwB1QwFHAEdAt0MBAADHAUAAR0KHAEdBRwB3QwGAAMcBQABHQocAd0MBRwHAAEdAhwFAAHdDAocAQAFHAcAAR0BHAEdBgAJHAIdBRwHAAHdDAIdBgABHQgcAh0EHAEdCAABHQHdDAYAAR0IHALdDAQcAR0IAAHdDAcAAd0MAR0HHAIABBwB3QwRAAEdBhwBHQIABBwSAAHdDAEdBRwBHQIABBwTAAEdBBwB1QwB3QwCAAQcEwAB3QwB1QwDHAEdAwADHAEdFAABHQIcAR0B3QwDAAMcAR0UAAHdDAMdBAADHAHdDBUAAh0B3QwEAAMcFgAC3QwFAAMcHQACHAEdHQABHQHVDAEdHQACHQHdDB0AAt0MsgIAFxwCAAIcBQAXHAIAAR0BHAUAAR0WHAIAAh0FAAEdFRwBHQIAAd0MAR0FAAHdDBUcAR0DAAHdDAYAAdUMFBwB3QwKAAEdDxwB1QwDHAEdCwAB3QwBHQYcAh0FHAHVDAEdAhwCHQwAAR0FHAEdAdUMAR0FHAEdAd0MAtUMAR0B3QwMAAHdDAEdAxwC1QwC3QwFHAHdDAEAAh0B3QwOAAEdAxwBHQHdDAIABBwBHQIAAt0MDwAB3QwB1QwCHQHdDAMAAR0DHAEdFAADHQQAAR0DHAHdDBQAA90MBAAB3QwDHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MswMAAR0OHAEABxwB1QwCHAYAAd0MFhwB3QwCHAcAAR0VHAEAAhwHAAHVDAEdExwBHQEAAh0HAAHdDAIdARwEHQ0cAR0BAAIdCAAB3QwDHQLVDAIdDBwB3QwBAALdDAkAAd0MAR0E3QwBHQwcDgAB3QwEAAHdDAEdBBwB1QwGHBQAAR0C1QwEHQUcFAAB3QwBHQLVDAEdAd0MAdUMBRwVAATdDAEAAd0MBRwbAAUcGwAB1QwEHBsAAR0EHBsAAd0MBBwcAAQcHAAEHBwAAR0CHAEdHAABHQIcAR0cAAHdDAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AARwfAAEcHwABHR8AAR0fAAHdDKsBAAEdGRwGAAEdGRwGAAHdDAHVDBgcBwADHRMcAR0CHAcAAd0MAx0B1QwCHQ8cAdUMAhwIAALdDAEdAtUMAR0B1QwOHAHdDAIcCgAE3QwBHQHVDAwcAR0BAAIcDgAB3QwB1QwMHAEdAQABHQEcDwAB3QwEHAIdAdUMBRwB3QwBAAEdARwQAAEdAxwDHQUcAgAB3QwBHRAAAR0DHAPdDAUcAwAB1QwQAAHdDAMcAwAFHAMAAd0MEQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwBHQHdDAMABRwWAAEdBAAFHBYAAd0MBAAFHBsAAR0EHBsAAdUMBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwB1QwcAAEdAhwBHRwAAd0MAR0BHAHdDB0AAR0BHB4AAd0MARwfAAEdHwABHR8AAd0MSAAB3QwcHAQAHBwEAAQcAR0XHAQABBwCHRYcBAADHAEdAd0MAdUMAR0VHAQAAR0BHALVDAEAAd0MAdUMEhwBHQIcBAABHQEcAR0B3QwCAAHdDAMcAdUMAR0NHAEdAhwEAAHdDAEdAd0MBAABHQEcAdUMAh0FHAEdBhwBHQHdDAIcBQAB1QwFAAEdARwB1QwC3QwFHAEdBhwBHQEAAhwFAAHdDAUAAd0MAR0B3QwCAAUcAd0MBhwB3QwBAAHVDAEcDAABHQMABRwBAAEdBRwCAALVDAwAAd0MAwAFHAEAAR0FHAIAAd0MAR0QAAEdAxwBHQEAAd0MBRwDAAHdDBAAAR0DHAEdAgAFHBQAAd0MAxwB3QwCAAUcFQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwB1QwB3QwDAAUcFgABHQQABRwWAAHdDAQAAR0DHAHVDBsAAdUMAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MiQEAHRwDAB0cAwAFHAIdFhwDAAUcAdUMAR0THAHVDAIcAwAFHALdDAEdEhwB1QwCHAMAAR0DHAEdAgABHRIcAd0MAhwDAAEdAxwBHQIAAd0MAxwCHQUcAR0GHAHVDAEAAhwDAAHdDAMcAd0MAwADHALVDAUcAR0GHAHVDAEAAR0BHAQAAxwEAAMcAt0MBRwB3QwBHQUcAd0MAQABHQEcBAADHAQAAR0BHAEdAgAFHAEAAR0FHAIAAd0MAdUMBAAB1QwBHAEdBAADHQIABRwBAAHdDAUcAwABHQQAAR0BHAEdBAAB3QwBHQHdDAIABRwCAAUcAwAB3QwEAAHdDAEdAd0MBQAB3QwDAAUcAgAFHAkAAR0KAAEdAxwB1QwCAAUcCQAB3QwKAAEdAxwBHQIABRwUAAHdDAMcAd0MAgAFHBUAAxwDAAUcFQABHQEcAdUMAwABHQMcAR0VAAMdAwAB1QwDHAHVDBUAAd0MAR0B3QwDAAHdDAMcAd0MFgAB3QwFAAMcHQADHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MqQEAHRwDAB0cAwAFHAEdAdUMFhwDAAUcAdUMAR0THAIdARwDAAUcAt0MAR0DHAEdDRwEHQMABRwCAAEdAxwBHQYcAh0FHAEdAt0MAdUMAwAFHAIAAd0MAxwB3QwBHQUcAh0FHAHdDAIAAd0MAwABHQMcAR0DAAMcAQABHQUcAt0MBRwHAAHVDAMcAdUMAwABHQEcAR0BAAHdDAUcAgAFHAcAAd0MAxwB3QwDAAMdAgAFHAIABRwIAAMcBAAB3QwB1QwB3QwCAAUcAgAFHAgAAxwFAAHdDAMABRwCAAQcAR0IAAEdAhwJAAEdAxwB1QwCAAEdAxwB1QwIAAHVDAIcCQAB1QwDHAHVDAIAAR0DHAHdDAgAAd0MARwBHQkAAd0MAxwB3QwCAAHdDAMcCgABHAHVDAoAAdUMARwBHQQAAxwKAAEdAd0MCgABHQEcAR0EAAMcCgAB1QwLAAHdDAEdAd0MBAABHQEcAR0KAAHdDAwAAR0FAAEdARwBHRcAAd0MBQAB3QwBHQHdDB4AAR0fAAHdDMkCAB0cAwAdHAMABhwBHRQcAR0B1QwDAAUcAx0DHAHVDAEdDBwB1QwDHQMABRwBHQHdDAHVDAEdAdUMAx0FHAEdAdUMBBwB1QwCHQLdDAMAAR0DHAEdAd0MAQAB3QwC1QwBHQLdDAUcAx0DHAEdAt0MBQABHQMcAR0DAAPdDAIABRwC3QwBHQMcAd0MBwAB3QwDHAHdDAgABRwCAAHdDAMcCQADHAkAAR0DHAEdAwAB1QwBHAEdCQADHAkAAR0DHAEdAwABHQEcAdUMCQAC1QwBHAkAAd0MAxwB3QwDAAHdDAEdAd0MCQAC1QwBHAoAAxwFAAEdCgAC3QwBHQoAAdUMARwBHQUAAd0MDAAB1QwKAAHVDAIdEgAB3QwKAAHdDAEdAd0MHgAB3QyQBAAB3QwGHAIAFBwEAAYcAR0BAAEdCxwBHQccBAAFHAIdAdUMAx0B1QwHHAEdAtUMBhwEAAQcAh0D3QwE1QwEHAMdAd0MAdUMBRwBHQQABBwB1QwB3QwDAAPdDAEdBBwCHQHdDAEAAd0MAh0DHAEdBAAB1QwDHAHdDAcAAd0MAR0BHAIdAt0MAwAB1QwBHQIcAdUMAd0MBAAB1QwCHAHVDAkABB0FAALdDAEdARwBHQUAAd0MAdUMARwBHQkAAd0MAdUMAt0MBwACHQHdDAYAAR0BHAHdDAoAAd0MCQAB3QwBHQcAAd0MARwWAAHdDAgAAR0fAAEdHwAB3Qz+BAAFHAEdDRwBHQccBQAFHAHdDAUcAR0B1QwBHQUcAR0HHAUABRwBAAQcAR0B1QwCHQHVDAIcAh0B3QwHHAUABBwBHQEAAxwB1QwBHQPdDAIdAdUMAh0BAAEdBhwFAAEdAxwBHQEAAxwBHQHdDAMAAd0MAdUMAR0C3QwBAAEdBhwFAAEdAxwB3QwBAAMcAd0MBQAC3QwDAAHdDAYcBQAB3QwDHAIAAdUMARwBHQwABhwGAAHVDAEcAR0CAAMdDAAB1QwFHAYAAR0BHAEdAgAB3QwB1QwB3QwMAAHVDAUcBgAB3QwB1QwB3QwDAAHdDA0AAd0MBRwHAAEdEwAFHAcAAd0MEwAFHBsAAR0DHAEdGwABHQMcAdUMGwAB3QwBHQEcAR0B3QwcAAMdHQAB3QwBHQHdDB4AAd0MxwMACxwCHQ4cBQAKHAEdAdUMAx0MHAUAChwB1QwC3QwB1QwBHQwcBQAKHAHdDAIAAt0MAR0LHAUAAR0DHAEdBRwFAAEdCxwFAAEdAxwB1QwFHAUAAd0MAR0KHAUAAd0MAxwB3QwB1QwDHAEdBgABHQocBgADHAEAAR0DHAHVDAYAAd0MAR0CHAEdBhwGAAMcAQAB3QwDHAHdDAcAAh0BHAEdBhwGAAEdARwBHQIAAxwIAAHdDAHVDAEdAd0MBhwGAAMdAgABHQEcAR0JAAHdDAEdAQAGHAYAAd0MAR0B3QwCAAEdARwBHQoAAd0MAQAGHAcAAd0MAwAB3QwBHQHdDAwABhwMAAEdDQABHQUcDAAB3QwNAAHVDAUcGgAB3QwFHBsABRwbAAUcGwABHQMcAR0bAAHVDAMcAdUMGwAB3QwBHQEcAR0B3QwcAAEdAdUMAR0dAAHdDAHVDAHdDB4AAd0MhwIACxwDHQ0cBQAKHAEdAdUMAh0B1QwMHAUAChwBHQPdDAEdDBwFAAEdCRwB3QwDAAHdDAwcBQAB1QwDHAHVDAUcBQAB1QwLHAUAAd0MAxwB1QwFHAUAAR0LHAYAAxwB3QwFHAUAAd0MCxwGAAEdARwBHQEAAdUMAxwBHQYACxwGAAMdAQABHQMcAR0GAAscBgAB3QwB1QwB3QwBAAHdDAMcAd0MBgALHAcAAd0MAwADHAcAAdUMChwLAAEdAhwHAAEdChwLAAEdARwBHQcAAd0MAhwCHQYcCwAB3QwCHQgAAhwB1QwBHQYcDAABHQHdDAgAAR0BHALdDAYcDAAB3QwJAAEdARwCAAYcFgAB3QwBHQIABhwXAAEdAgAGHBcAAd0MAgABHQUcGgABHQUcGgAB3QwEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAR0BHAEdHQACHQHVDB0AAd0MAR0B3QweAAHdDGYAAd0MAdUMChwCHQHVDAEdDBwFAAHdDAMcAR0FHAIdAdUMAd0MAdUMDBwGAAMcAR0FHAEdAt0MAQAB3QwMHAYAAR0BHAEdAd0MBRwB3QwEAAwcBgADHQEABRwFAAwcBgAB3QwBHQHdDAEAAR0DHAEdBQAMHAcAAd0MAgABHQMcAdUMBQAEHAEdBxwKAAHdDAMcAd0MBQABHQMcAR0HHAsAAxwGAAEdAxwB3QwHHAsAAR0CHAYAAd0MAxwBAAccCwABHQEcAR0HAAscCwAB3QwCHQcACxwMAAHVDAHdDAcACxwMAAHdDAgAAxwBHQccFQAB1QwCHAIdBhwVAAEdAhwB3QwBHQYcFQAB3QwCHAEAAd0MBhwWAAIcAgAGHBYAAhwCAAYcFgABHQEcAgAGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwB1QwbAAHVDAMcAd0MGwAB3QwBHQEcAR0dAALVDAEdHQAB3QwBHQHdDB4AAd0MJgAC3QwBAAPdDAEdBxwBHQHVDAwcCgABHQYcAR0C3QwMHAoAAd0MBhwBHQIADBwLAAYcAd0MAgAMHAsABhwDAAwcCwABHQEcAR0CHAEdAwAMHAsAAR0BHAHVDAIcAR0DAAwcCwAB3QwBHQHdDAIdAd0MAwAMHAwAAR0BAAIdBAABHQscDAAB3QwBAALdDAQAAR0LHBQAAd0MCxwVAAMcAR0HHBUAAxwBHQccFQADHAHdDAccFQADHAEABxwVAAMcAQABHQYcFQABHQIcAQABHQYcFQABHQIcAQAB3QwGHBUAAd0MAhwCAAYcFgACHAIABhwWAAEdARwCAAYcFgAB1QwBHAIAAdUMBRwWAAHdDAEcAgABHQUcFwABHQIAAd0MBRwXAAHVDAMABRwXAAHdDAMABBwBHRsAAR0DHAHVDBsAAR0DHAHdDBsAAd0MAR0BHAEdHQADHR0AAd0MAR0B3QweAAHdDAMAAt0MAR0DHAEdAwABHQYcAt0MDBwDAAHdDAMcAd0MAwAB3QwGHAIADBwEAAMcBQABHQUcAgAMHAQAAxwFAAEdBRwCAAwcBAADHAUAAd0MBRwCAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAAB3QwB1QwB3QwGAAHdDAMcAd0MAgABHQscBQABHQgAAxwDAAEdCxwFAAHdDAgAAxwDAAHdDAscDgABHQEcAR0EAAMcAR0HHA4AAR0BHAEdBAADHAEdBxwOAAHdDAEdAd0MBAADHAHdDAccDwABHQUAAxwBAAccDwAB3QwFAAEdAhwBAAccFQAB1QwCHAEABxwVAAHdDAIcAQAHHBYAAhwBAAEdBhwWAAIcAQABHQYcFgABHQEcAQAB3QwGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwBHRsAAR0DHAHdDBsAAd0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MIgAC3QwB1QwFHAMAAR0GHALdDAwcAgAB3QwFHAMAAdUMBhwCAAwcAwAFHAMAAd0MAR0FHAIAAR0LHAMABRwEAAHVDAUcAgABHQscAwAFHAQAAd0MBRwCAAHdDAMcAR0HHAMAAdUMAxwBHQUABRwDAAMcAdUMBxwDAAEdAxwBHQUABRwDAAMcAd0MBxwDAAHdDAMcAd0MBQAEHAEdAwADHAEABxwEAAMcBgAEHAHVDAMAAxwBAAccBAADHAYABBwB3QwDAAMcAQAHHAQAAdUMARwBHQYAAR0DHAQAAR0CHAEABxwEAAEdARwBHQYAAR0DHAQAAR0CHAEABxwEAAHdDAEcAd0MBgAB3QwBHQEcAR0EAAHdDAIcAQAHHAUAAR0IAAEdARwBHQUAAhwBAAccBQABHQgAAd0MAR0B3QwFAAEdARwBAAccBQAB3QwJAAEdBgABHQEcAQAHHA8AAd0MBgAB3QwBHQEAAR0GHBcAAR0BAAEdBhwXAAHdDAEAAd0MAR0FHBoAAR0EHAEdGgAB3QwEHAHVDBsABBwB3QwbAAEdAxwcAAEdAxwcAAHdDAIcAR0dAAMdHQACHQHdDB0AAt0MggEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("gCgAARwfAAEcHwAB1QwfAAEdHwAB3Qz/BgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8FAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB3QzfBQABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAR0dAAEcAdUMAR0dAAEdAdUMAd0MHQABHQHdDB4AAd0M/wYAAhwBHQHdDBwAAhwB1QwdAAHVDAEdAd0MHQACHR4AAt0M/gYAAhwBHQHdDBwAARwBHQHVDB0AAh0B3QwdAAEdAd0MHgAB3Qz/BgABHAEdAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8EAAEcAdUMAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/BAACHAEdAd0MHAABHAIdHQABHAEdAd0MHQABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MvwUAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAEdAd0MHgAB3QzfBgACHAEdAd0MHAABHAIdHQAB1QwBHQHdDB0AAdUMAd0MHgAB3Qz/BgACHAHdDB0AARwBHR4AAR0B1QweAAEdAd0MHgAB3Qz/BgABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M3wUAAhwB3QwdAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MnwUAARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8GAAEdHwAB1QwfAAHdDL8HAAEcAd0MHgAB1QwfAAEdHwAB3QyfBwABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAdUMHwAB3Qz/BQACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwAB1QwfAAHdDJ8EAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3QyfAwADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDP8CAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAHVDB0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwB1QweAAEcAd0MHgABHB8AAR0fAAEdHwAB3QzfAgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAHVDB0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB1QwfAAEdHwAB3QyfAgADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3Qz/AQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0MHQABHQHdDB4AAd0MnAYAAd0MAdUMBBwBHRoAAh0CHAEdAd0MGgAB3QwCHQEcAR0cAAHdDALVDAHdDB0AAd0MAR0fAAHdDNwGAAMdARwBHQHdDBoAAd0MAx0B1QwcAALdDAEdAd0MHgAB3QydBwAB3QwCHQHdDB0AAR0B3QweAAHdDLWfAQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB3QwGHAMAAdUMAxwGAAHVDAEdAhwGAAHdDAEdAQAGHAMAAdUMAxwGAAHdDAEdARwBHQcAAd0MAQAGHAMAAd0MAR0BHAEdBwAB3QwCHQkABhwEAAEdARwBHQgAAR0B3QwJAAYcBAAB3QwBHQHdDAgAAd0MCgAGHAUAAdUMFAAGHAUAAd0MFAAGHBoABhwaAAIdBBwaAAEdAdUMBBwaAALdDAEdARwBHQEcHAADHQEcHAAB3QwBHQHdDAHVDB0AAd0MAQAB1QwfAAHdDOIBAAHdDAUcAd0MAQAB3QwB1QwGHAcAAR0GHAMABRwDAAIdBRwHAAHVDAYcAwAFHAMAAd0MAR0EHAEdBwAB3QwGHAMABRwEAAHdDAQcAR0IAAYcAwAFHAUAAdUMAxwB3QwIAAYcAwAEHAEdBQABHQMcCQAGHAMABBwB1QwFAAHdDAMcCQAGHAMABBwB3QwGAAMcCQABHQUcAwAEHAcAAxwJAAEdBRwDAAEdAxwHAAIcAR0JAAHdDAUcAwABHQIcAR0HAAHVDAIdCgAFHAMAAd0MAhwBHQcAAh0B3QwKAAUcBAABHAEdAd0MBwAC3QwLAAUcBAABHAEdFQAFHAQAARwB3QwVAAUcBAABHRYABRwEAAHVDBYAAdUMBBwEAAHdDBYAAR0BHAHVDAIcGwAB3QwCHQIcHAABHQHdDAIcHAAB3QwBAAEdARweAAHVDAEdHgAB3QwBHR8AAd0MggIAAd0MBRwB3QwBAALdDAMdAd0MCgAB3QwFHAMAAR0DHAEdBAADHQwABRwDAAEdAxwBHQQAA90MDAAFHAMAAd0MAxwB3QwTAAUcBAADHBQAAR0EHAQAAxwUAAHVDAQcBAADHBQAAd0MBBwEAAMcFQABHQMcBAACHAEdFQABHQMcBAACHAEdFQAB3QwDHQQAAhwB3QwWAAMdBAABHAEdFwAD3QwEAAIdHgABHQHdDB4AAd0MvgQAAt0MAR0B1QwBHQMAA90MFwAB3QwC1QweAALdDLjnAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("AxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AARwB1QweAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M/wEAAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwAB1QwfAAHVDB8AAd0MnwUAARwfAAEdHwAB1QwfAAHdDJ/vAQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }]),
          rockSnowLarge2: em("rockSnowLarge2", {
            x: 36,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwEAAccAd0MBAAB3QwDHAYAAR0FHAQAAR0GHAYAAxwGAAHdDAUcBAABHQYcBgADHAcABRwEAAHdDAUcAR0GAAMcBwAEHAEdBQADHAEdARwB1QwGAAHVDAIcBwAEHAEdBQABHQEcAh0BHAHdDAYAAdUMAhwHAAQcAd0MBQADHQHdDAEdBwAB3QwCHAcAAR0DHAYAAfoJAR0B3QwBAAEdCAACHAcAAR0DHAcAAd0MAgAB+gkIAAIcBwAB+gkBHQEcAR0TAAEdARwIAAMdEwAB1QwBHQgAAd0MAR0B3QwTAAHdDAEdCQAB3QwVAAHdDOYEAAHdDAUcAwAIHAHdDAQAAd0MAxwHAAUcAwAB1QwHHAYAAxwHAAUcAwABHQccBgADHAcABRwDAAHdDAccBgADHAcABRwEAAccBgADHAcABRwEAAccBgADHAcAAdUMAxwBHQQABhwBHQYAAR0CHAcAAR0DHAHVDAQAAR0DHAMdBgABHQIcBwAB3QwDHAHdDAQAAR0DHAIdAd0MBgAB3QwCHAgAAxwFAAHdDAMcAt0MCAACHAgAAdUMARwBHQYAAxwKAAEdARwIAAEdARwBHQYAAxwKAAEdARwIAAHdDAEdAd0MBgADHAoAAd0MAR0JAAHVDAcAAxwLAAEdCQAB+gkHAAMcCwAB3QwRAAMcCwAB3gwRAAMcCwAB3gwRAAIcAR0LAAHeDBEAARwCHR0AARwBHQH6CR0AAR0B3QweAAEdHwAB+gmvAgAB3QwFAAUcAwAIHAHdDAUAAxwHAAUcAwAIHAYAAxwHAAUcAwAIHAYAAxwHAAUcAwAHHAEdBgADHAcAAR0DHAEdAwAHHAEdBgABHQIcBwABHQMcAR0DAAHVDAUcAR0B3QwGAAEdAhwHAAHdDAMcAd0MAwABHQUcAR0HAAHdDAIcCAADHAQAAd0MBRwB3QwIAAIcCAADHAUABRwJAAIcCAABHQEcAR0FAAUcCQABHQEcCAACHQHVDAUABRwJAAIdCAAB3QwBHQHdDAUAAR0BHAEtAhwJAAHdDAEdCQAB3QwGAAEdARwBLQIcCgAB3QwQAAHdDAEcAS0CHBwAAxwBHRwAAxwBHRwAARwBHQHVDAHdDBwAAx0dAAHVDALdDB0AAd0MjgMAAR0BHAEdAd0MAwABHQMcAR0BAALdDAccAd0MBgABHQIcAdUMARwB1QwEAAHdDAMcAd0MAwAHHAcAAd0MAhwB3QwBHQHdDAUAAxwEAAccCAACHAEAAR0GAAMcBAAHHAgAAhwBAAH6CQYAAdUMARwBHQQABxwIAAEdARwIAAEdARwBHQQABxwIAAEdARwIAAHdDAEdAd0MBAABHQUcAR0IAAHdDAHVDAkAAR0FAAEdBRwBHQkAAR0JAAHdDAUAAd0MBRwB3QwJAAHdDBAABRwbAAUcGwAFHBsAAR0DHAHVDBsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAHVDAEcAdUMHQAC1QwBHR0AAd0MAR0B3QweAAHdDI0DAAUcAR0DAAHdDAEAAd0MAR0BHAEdBxwCAAH6CQEAAd0MBAAB+gkFHAHdDAYAAh0B1QwHHAoAAR0EHAcAAd0MAdUMAd0MBxwKAAEdBBwIAAHdDAEABxwKAAHdDAEcAR0BHAEdCgAHHAsAAh0BHAHVDAoAAR0FHAHVDAsAAR0B3QwBHQH6CQoAAR0FHAHVDAsAAd0MAQAB1QwLAAHdDAUcAd0MDQAB3QwMAAUcGwAFHBsABRwbAAHVDAMcAR0bAAEdAxwB1QwbAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAR0B+gkeAAHdDK0DAAEdBRwDAA0cAgAB3QwB1QwBHAEdBAABHQUcAwAFHAIdBRwBHQMAAdUMARwB1QwEAAH6CQUcAwAFHAIdBRwB1QwDAAHdDAEdAd0MBQAFHAMAAR0DHAEdAt0MBRwB3QwEAAEdBgABHQMcAR0DAAEdAxwBHQIABRwFAAHdDAYAAdUMAxwB1QwDAAHdDAMcAd0MAgAFHAwAAd0MAxwB3QwEAAMcAwAFHA0AAxwFAAMcAwAB1QwDHAEdDQADHAUAAxwDAAEdAxwBHQ0AAR0BHAEdBQADHAMAAd0MAxwB3QwNAAEdARwBHQUAAR0CHAQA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GgABHQUcGgAB3QwB1QwDHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAdUMAd0MHgAB3QxyAAHdDAEdAd0MAwAB+gkMHAHdDAEAAfoJAd0MBAABHAUAAR0FAAEdCxwIAAEcBQAB3QwFAAEdCxwIAAEcCwAB3QwLHAgAARwMAAscCAABHAwAAR0JHAEdCAABHAwAAdUMCRwB1QwIAAEcDAAB3QwJHAHdDAgAARwNAAkcCQABHA0ACRwJAAEdDQAJHAkAAR0NAAkcCQAB3QwNAAkcFwAJHBcAAR0HHAHVDBcAAdUMBxwBHRcAAd0MBxwB3QwYAAccGQAHHBkABxwZAAccGQABHQUcAdUMGQAB1QwFHAHVDBkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAEdBBwbAAIdAxwbAAHdDAEdAdUMAhwbAAHeDAHdDAMdHQAB3QwCHRAABRwCAAHdDAwcAR0GAAEcBAAB1QwDHAEdAwAMHAEdBgABHAQAAdUMAxwBHQMACxwBHQHdDAYAARwEAAHdDAMcAd0MAwALHAEdBwABHAUAAxwEAAscAd0MBwABHAUAAR0BHAEdBAALHAgAARwFAAMdBAALHAgAARwFAAHdDAHVDAHdDAQACxwIAAEcBgAB3QwFAAEdCRwBHQgAARwMAAEdCRwBHQgAARwMAAHdDAkcAd0MCAABHQ0ACRwJAAEdDQAJHAkAAd0MDQAJHBcACRwXAAkcFwAJHBcAAR0HHAEdFwABHQccAR0XAAHdDAccAd0MGAAHHBkABxwZAAccGQAHHBkABxwZAAEdBhwZAAEdBhwZAAHdDAYcGgAGHBoABhwaAAEdAxwBHQEcGgAB1QwDHAEdAdUMDgAHHAEAAd0MDRwB3QwDAAH6CQHdDAEcAwABHQUcAR0CAA0cBgABHAMAAR0FHAEdAgAMHAHVDAYAARwDAAHdDAUcAd0MAgAMHAHVDAYAARwEAAUcAwALHAEdAd0MBgABHAQABRwDAAscAdUMBwABHAQABRwDAAscAd0MBwABHAQAAR0DHAHVDAMACxwIAAEcBAAB1QwDHAEdAwALHAgAARwEAAHdDAMcAd0MAwABHQkcAR0IAAEdBQADHAQAAR0JHAEdCAAB1QwFAAEdARwBHQQAAd0MCRwB3QwIAAHdDAUAAR0B1QwBHQUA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AR0EAAEdBRwQAAUcAR0EAAHdDAEdBBwQAAEdBBwB3QwFAAEdBBwQAAHVDAMcAR0GAAHdDAQcEAAB3QwDHAHVDAcABBwRAAMcAd0MBwAEHBEAAhwBHQgAAR0CHAEdEQADHQgAAR0CHAEdEQAB1QwBHQH6CQgAAd0MARwB1QwB3QwRAAHdDAH6CQoAAdUMAR0eAAEdAd0MHgAB3Qz7AgABHQccBQAB3QwB1QwB3QwGAAccAgABHAHdDAccBgAB3QwHAAHVDAUcAR0CAAEdAQAHHA4AAR0FHAEdAgABHQEABxwOAAHdDAUcAfoJAgAB3QwBAAccDwAFHAUABxwPAAUcBQAHHA8ABRwFAAccDwABHQQcBQAHHA8AAdUMBBwFAAHVDAUcAR0PAAHdDAQcBQABHQUcAR0QAAEdAxwFAAHdDAUcAd0MEAACHQHVDAEcBgAFHBEAAd0MAh0BHAYABRwSAALdDAHVDAYABRwUAAEdBgAB1QwEHBQAAd0MBgABHQQcGwAB3QwEHBwAAxwB1QwcAAMcAR0cAAMcAd0MHAAB1QwCHB0AAdUMAhwdAAHdDAEcAR0eAAIdHgABHQHdDB4AAd0MuwEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0BHB4AAd0MARwfAAHVDB8AAR0fAAH6Cb0GAAEcAd0MAR0B3QwcAAEdAQAB3QwdAAEdAQAB3gwdAAHdDB8AAd4MHwAB3gwfAAHeDLBeAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("AR0HHA8ABRwB3QwDAAEdBxwPAAEdAxwBHQQAAd0MBxwPAAHVDAMcAR0FAAccDwAB+gkDHAHdDAUABxwQAAMcBgAHHBAAAR0CHAYABxwQAALVDAEcBgAHHBAAAd0MAR0BHAYABxwRAAHdDAEdBgABHQYcEgABHQYAAR0FHAEdEgAB3QwGAAHdDAUcAdUMGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAEdBBwbAAEdAxwBHRsAAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAEdAhwdAAEdARwBHR0AAd0MARwBHR4AAR0B3QweAAEdAd4MHgAB3QwB3gwfAAHeDDoAAR0HHBgAAd0MBxwZAAccGQAHHBkABxwZAAccGQAHHBkABxwZAAccGQABHQUcAR0ZAAEdBRwB1QwZAAHdDAUcAd0MGgAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAdUMARwBHR0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDJsBAAHdDAccGQAHHBkABxwZAAEdBRwBHRkAAR0FHAEdGQAB3QwFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAEdARwBHR0AAx0dAAHdDAHVDAHdDB4AAd0M/QIABRwB3QwaAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAMcHQADHB0AAdUMAhwdAAEdAhwdAAHdDAIcHgACHB4AAhweAAHVDAEdHgAB1QwBHR4AAt0M2uMBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("AhwBHQHdDBwAAhwB1QwdAAIcAd0MHQACHB4AAhweAAIdHgAC1QweAAHdDAH6CZ8GAALdDP33AQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }]),
          rockSnowLarge3: em("rockSnowLarge3", {
            x: 38,
            y: 40,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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AR0ZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAh0DHBsAAh0DHBsAAt0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MjAEAAd0MChwBHQHVDAwcCAABHQHVDAEdBBwCHQHVDAIdDBwIAAMdAdUMARwEHQHVDALdDAwcCAAD3QwBHQHVDAIdA90MAgAMHAsAAd0MAR0C3QwFAAscAdUMDAAB3QwHAAEdChwBHRQAAdUMChwB3QwUAAHdDAocFgAKHBYACRwBHRYACRwBHRYACRwB3QwWAAHVDAgcFwABHQgcFwAB3QwIHBgACBwYAAccAdUMGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAdUMBBwB1QwaAAEdBBwB1QwaAAHdDAEdAxwB3QwbAAEdAxwcAAHdDAIcAdUMHQABHQEcAR0dAAEdAdUMAd0MHQAB3QwBHQ8AAR0HHAIdDBwKAAHVDAEdBhwCHQwcCgAB3QwBHQYcAt0MDBwLAAHdDAUcAR0CAAwcDAAEHAIdAgAMHAwAAhwBHQHVDAEdAd0MAgABHQscDAAEHQHdDAMAAR0KHAEdDAABHQHVDALdDAQAAd0MChwBHQwAAt0MBwAKHAHdDBUACRwBHRYACRwBHRYACRwB3QwWAAkcFwABHQgcFwABHQgcFwAB3QwIHBgACBwYAAgcGAAHHAEdGAAHHAHVDBgAAR0GHAHdDBgAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAR0EHAEdGgABHQQcAR0aAAHdDAQcAd0MGwABHQMcHAABHQMcHAAB3QwCHAEdHQABHQEcAR0OAAEdBxwCHQwcCgAB3QwHHALdDAwcCwAHHAIADBwLAAccAgAMHAsAAR0FHAEdAgAMHAsAAR0EHAIdAgAB1QwLHAsAAd0MAdUMAR0BHAIdAd0MAgAB1QwKHAHVDAwABB0B3QwDAAHdDAocAR0MAALdDAEdAd0MBQAKHAHdDA4AAd0MBgAKHBYAChwWAAkcAR0WAAEdCBwBHRYAAR0IHAHdDBYAAd0MCBwYAAgcGAAIHBgACBwYAAgcGAABHQccGAABHQYcAR0YAAHdDAYcAdUMGQAGHAHdDBkAAR0FHBoAAR0EHAEdGgAB3QwEHAEdGwAEHAHdDBsAAR0DHBwAAR0DHBwAAd0MAR0BHAHVDB0AAR0BHAHVDB0AAd0MAR0B3QwNAAIdBxwCHQwcCQAB3QwBHQccAt0MDBwKAAHdDAccAgAMHAsABxwCAAEdCxwLAAEdBhwCAAHVDAscCwABHQUcAR0CAAHdDAscCwAB3QwB1QwDHALVDAMAChwBHQwAAh0CHAEdAd0MAwAKHAEdDAAB3QwBHQEcAR0B3QwEAAocAd0MDQAB3QwBHAEdBQAKHA8AARwB3QwFAAEdCBwBHQ8AAdUMBgABHQgcAR0PAAEdBgAB3QwIHAHdDA8AAd0MBwAIHBgACBwYAAHVDAccGAABHQccGAAB3QwHHBkABhwBHRkABhwB1QwZAAYcAd0MGQABHQUcGgAB1QwEHAEdGgAB3QwBHQMcAR0bAAEdAxwB3QwbAAHdDAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAR0B3QweAAHVDB8AAd0MLQACHQgcAR0B1QwMHAgAAd0MAh0HHALdDAwcCQAB3QwBHQccAgAB1QwLHAoAAd0MBxwCAAEdCxwLAAccAgAB3QwKHAEdCwABHQUcAdUMAwAKHAEdCwABHQUcAR0DAAHVDAkcAd0MCwAB3QwB1QwDHAEdAd0MAwAB1QwJHA0AAR0DHAEdBAAB3QwJHA0AAd0MAxwB3QwFAAgcAdUMDgADHAYACBwBHQ4AAdUMARwBHQYAAR0HHAHdDA4AAh0B1QwGAAEdBxwPAAHdDAEdAd0MBgAB3QwHHBAAAd0MCAAHHBkABxwZAAEdBhwZAAEdBRwB1QwZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAR0EHBsAAh0CHAEdGwAB3QwB1QwCHAEdHAAB3QwCHQHdDB0AAh0eAALdDKcBAAHVDA4cAh0LHAHVDAMAAd0MDhwC3QwLHAHdDAQABRwC1QwGHAHVDAIAAdUMChwFAAEdBBwBHQHVDAYcAR0CAAHVDAEdCRwFAAHVDAMcAR0C3QwGHAHdDAIAAd0MAdUMCRwFAAHdDAEdAhwB1QwCAAYcBAAB3QwJHAYAAdUMAR0B1QwB3QwCAAEdBBwBHQUACBwBHQYAAd0MAdUMAR0DAAEdBBwBHQUACBwBHQcAAt0MAwAB3QwBHQMcAd0MBQABHQccAd0MDQABHQMcBgAB1QwGHAEdDgAB3QwBHQEcAR0GAAHdDAYcAdUMDwAC1QwBHQcAAdUMBRwB3QwPAAHdDAEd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CxwB3QwMAAEdAxwBHQMACxwNAAHdDAEdARwB1QwB3QwDAAscDgAB1QwCHQQACxwOAAHdDAHVDAHdDAQACxwPAAHdDAUACxwVAAscFQABHQkcAR0VAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwAJHBcAAdUMCBwXAAEdCBwXAAHdDAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBRwBHRoABRwBHRoAAR0EHAHdDBYADRwBAAccAx0GHAEdAQANHAEAAR0GHAPdDAYcAR0BAA0cAQAB1QwBHQQcAR0DAAYcAd0MAQANHAEAAd0MAdUMBBwB1QwDAAYcAgANHAIAAd0MBBwB3QwDAAYcAgANHAMABBwEAAEdBRwCAAEdCxwBHQMAAxwBHQQAAR0FHAIAAR0LHAEdAwADHAEdBAAB3QwFHAIAAd0MCxwB3QwDAAEdARwBHQHdDAUABRwDAAscBAADHQYAAR0DHAEdAwALHAQAAd0MAR0B3QwGAAHVDAMcAR0DAAscBQAB3QwHAAHdDAEdARwBHQHdDAMACxwOAAHVDAIdBAALHA4AAd0MAR0B3QwEAAscDwAB3QwFAAEdCRwB1QwVAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwABHQgcFwABHQccAdUMFwAB3QwHHAEdGAABHQYcAd0MGAACHQUcGQAB3QwBHQUcGgAB3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwXAA0cAQAHHAMdBhwBHQEADBwB1QwBAAEdBhwD3QwGHAHdDAEADBwBHQEAAR0GHAMABhwCAAEdCxwB3QwBAAHdDAUcAR0DAAYcAgABHQscAwAFHAEdAwABHQUcAgAB3QwLHAMABRwB3QwDAAEdBRwDAAscAwAFHAQAAd0MBRwDAAscAwAFHAUABRwDAAscAwABHQIcAh0FAAEdAxwB1QwDAAscAwABHQIcAdUMAR0FAAEdAxwB1QwDAAscAwAB3QwBHQHVDALdDAUAAd0MAR0BHAHVDAHdDAMAChwBHQQAAR0B1QwIAAMdBAAKHAEdBAAC3QwIAAHdDAEdAd0MBAAB1QwJHAHdDA8AAd0MBQABHQkcFgAB3QwJHBcACRwXAAkcFwABHQccAR0XAAHVDAccAdUMFwAB3QwHHAHdDBgABhwBHRkAAx0DHAEdGQADHQMcAd0MGQAD3QwDHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAR0BHB4AAh0YAAEdCxwDHQYcAR0B3QwBAAYcAgAB3QwLHALdDAEdBhwB3QwBAAHdDAYcAwALHAIAAd0MBhwDAAEdBRwDAAscAwAGHAMAAdUMBRwDAAscAwAFHAEdAwAB3QwFHAMAAR0KHAMABRwBHQQABBwBHQMAAR0KHAMABRwB3QwEAAEdAxwBHQMAAd0MChwDAAQcAR0FAAEdAxwB3QwEAAocAwAEHAEdBQAB3QwBHQEcAdUMBQAJHAEdAwABHQIcAR0B3QwGAAMdBQAJHAHVDAMAAR0B1QwBHAHVDAcAAd0MAR0B3QwFAAkcAd0MAwAB3QwBHQEcAd0MCAAB3QwGAAgcAR0FAAHdDAHVDBAACBwB1QwGAAEdEAAIHAHdDAYAAd0MEAAIHBgAAdUMBxwYAAEdBxwYAAHdDAYcAR0ZAAEdBRwB1QwZAAMdAxwB3QwZAAHdDAIdAhwBHRsAAt0MAhwBHR0AAdUMAR0B3QwdAAIdHgAC3QzZAQALHAEAAd0MAR0HHAMABBwEAAEdCRwBHQIAAd0MBxwDAAQcBAABHQkcAR0DAAEdBhwDAAEdAxwEAAHdDAkcAd0MAwABHQQcAR0BHAMAAR0DHAUACRwEAAHdDAQcAR0B3QwDAAIdARwBHQUACRwFAAQcAd0MBAAEHQUACRwFAAQcBQABHQHdDAHVDAHdDAUAAR0IHAUAAxwBHQUAAd0MAQAB3QwGAAEdCBwFAAIcAh0OAAHdDAgcBQACHAHVDAHdDA8ABxwBHQUAAhwB3QwQAAccAdUMBQABHAEdEQAB1QwFHAEdAd0MBQABHAEdEQABHQUcAR0GAAEdAd0MEQAB3QwFHAHdDAYAAR0TAAUcBwAB3QwTAAUcGwAFHBsAAh0CHAEdGwACHQIcAR0bAALdDAIcAd0MHQABHQEcHgAB1QwBHR4AAd0MAdUMHwAB3Qz6AQAB1QwIHAMAAd0MAR0JHAEAAx0FAAEdCBwEAAEdCRwBAAPdDAUAAd0MCBwEAAHdDAHVDAIcAR0B3QwEHAoABxwBHQUAAR0CHAHdDAEABBwKAAccAdUMBQAB3QwCHAIABBwKAAccAd0MBgACHAIABBwKAAccBwACHAIABBwKAAccBwAB1QwBHQIABBwKAAccBwAB1QwBHQIABBwKAAEdBRwBHQcAAt0MAgAEHAoAAR0FHAEdCwABHQMcCgAB3QwCHQMcAd0MCwABHQMcCwAB1QwBHQMcDAAB3QwDHAsAAt0MAhwBHQ0AAxwNAAIcAdUMDQADHA0AARwBHQHdDA0AAxwNAAIdDgADHA0AAR0B3QwOAAMcDQAB3QwPAAMcHQACHAEdHQABHQEcAR0dAALVDAHdDB0AAd0MAR0fAAHdDIgCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("gHAAARwfAAHVDB8AAR0fAAHdDJ8HAAEcHwABHB8AAdUMHwABHR8AAd0M/wYAARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wYAARwfAAEcHwABHR8AAdUMHwAB3Qz/BgABHR8AAR0fAAHdDL9vAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0MngYAAxwB1QwcAAEdAhwBHRwAAR0CHAHdDBwAAd0MARwBHR4AAh0eAAEdAd0MHgAB3Qy/BgAB3QwB1QwfAAHdDNgfAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("AwABHQUcAR0EAAHdDAIdAdUMAx0EHAoAAd0MBRwB3QwFAALdDAQdBBwLAAHVDAQcCAAE3QwEHAsAAR0DHAHVDAwABBwLAAHdDAQdDAAEHAwAAdUMAh0B3QwMAAQcDAAD3QwNAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwB1QwdAAHVDAEcAd0MHQACHR4AAd0MAR0fAAHdDLYBAAHdDAUcAR0EHBYABRwB1QwEHBYAAR0DHAEdAd0MBBwWAAEdAxwBHQEABBwWAAHdDAMcAd0MAQAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAhwBHQIAAR0DHBcAAR0BHAHVDAIAAR0DHBcAAdUMARwB3QwCAAHdDAMcFwAB3QwBHQQAAxwYAAEdBAADHBgAAd0MBAADHB0AAhwB1QwdAAIcAR0dAAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AAR0fAAEdHwAB3Qz2AQABHQUcAR0EHBUAAd0MBRwB3QwEHBYABRwBAAQcFgAFHAEAAR0DHBYABRwBAAEdAxwWAAUcAQAB3QwDHBYABRwCAAMcFgAFHAIAAxwWAAUcAgACHAEdFgAEHAHVDAIAAhwBHRYABBwBHQIAARwBHQHdDBYABBwB3QwCAAIdFwAEHAMAAR0B3QwXAAQcAwAB3QwYAAEdAxwcAAHVDAMcHAAB3QwDHB0AAxwdAAMcHQADHB0AAR0CHB0AAR0BHAEdHQAB3QwBHAEdHgABHQHdDB4AAR0fAAHdDNsBAAHdDAEdBRwEHQEcFQAB3QwFHATdDBcABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwcAAQcHAAEHBwABBwcAAEdAxwcAAEdAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAR0BHAHVDB0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDHsAAd0MAR0FHAMdAd0MFgAB3QwFHAPdDBgABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsABBwcAAQcHAAEHBwABBwcAAQcHAAB1QwDHBwAAR0DHBwAAd0MAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHQABHQEcAdUMHQAB3QwBHAEdHgAB1QwB3QweAAEdHwAB3QybAQAC3QwFHAHVDAHdDBkABRwB3QwaAAEdAxwB1QwbAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAR0BHAHVDB0AAR0B1QwB3QwdAAHdDAEdHwAB3Qyu1AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }])
        };

        function bm(mm, xm, Qm) {
          const am = new Ym.b;
          for (const Om of Qm) {
            const mm = am.get(Om.chunkX, Om.chunkY, Om.chunkZ);
            if (!(0, Xm.F)(mm)) throw new Error(`Duplicate chunk at ${Om.chunkX}, ${Om.chunkY}, ${Om.chunkZ}`);
            am.set(Om.chunkX, Om.chunkY, Om.chunkZ, Om.rle)
          }
          return new gm.e(mm, {
            x: 0,
            y: 0,
            z: 0
          }, xm, am)
        }
        const Vm = {
          ruinSnowLarge1: bm("ruinSnowLarge1", {
            x: 37,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIcAh0cAAIcAR0B+gkcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0MnwQAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIeAAQcAR0bAAQcAdUMGwAEHAHdDBsAAxwBHRwAAhwCHRwAAhwB1QwB3QwcAAEcAR0B3QwdAAIdHgABHQHdDB4AAd0MvwMAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4ABRwB3QwaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAhwCHRwAAhwBHQHVDBwAAtUMAt0MHAACHR4AAt0M/gIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAyIeAAIiHgACIh4AASIB3QweAAEiHgAFHAEdGgAFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAAEHRwAAR0B1QwBHQHdDBwAA90M/QIAASIfAAIiHgACIh4AAiIeAAMiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAGHBoABhwaAAUcAR0aAAUcAR0aAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAABHAMdHAABHAEdAdUMAd0MHAAB1QwC3QwdAAEdHwAB3QyfAQABIh8AASIfAAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIfAAEiHwABIh8AASIeAAIiHQAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAEHAEdAd0MGgAEHAEdGwADHAEdAd0MGwADHAEdHAABHAHVDAEdAd0MHAABHAIdHQABHQLdDB0AAR0fAAHdDH8AASIfAAIiHgACIh4AAiIeAAIiHgADIh4AAiIeAAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAEHAHVDAH6CRoABBwBHRsAAxwBHQHdDBsAAhwC1QwcAAEcAh0B3QwcAAIdAd0MHQABHQHdDB4AAd0MfwABIh8AAiIeAAIiHgACIh4AAyIdAAHdDAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwB1QwaAAUcAfoJGgAEHAEdGwADHAIdGwADHAEdAfoJGwACHAEdAd0MHAABHAIdHQABHAHVDAHdDB0AAR0B3QweAAEdHwAB3QxfAAIiHgADIh0AAyIdAAMiHQAB3QwCIh4AAd0MAiIeAAIiHgACIh4AAiIeAAIiHgACIh8AASIfAAHdDDwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAFHAHdDBoABBwBHRsABBwBHRsAAxwBHQH6CRsAAxwBHRwAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAHVDAHdDB4AAd0MPwACIh4AAyIdAAMiHQADIh0AAd0MAyIdAAHdDAIiHgACIh4AAd0MASIfAAEiHwABIh8AAd0MfAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAACHAHVDAHdDBwAAhwBHR0AASIBHAHdDB0AASIBHB4AAiIeAAIiHgADIh0AAyIdAAEiAd0MAiIcAALdDAIiHgACIh4AAiIeAAHdDAEiHwABIh8AASIfAAHdDJwBAAYcGgAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAFHAHdDBoABRwbAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAASIBHAHVDAHdDBwAAiIBHR0AAiIB3QwdAAIiHgACIh4AAyIdAAQiHAAEIhwAAt0MAiIeAAIiHgAB3QwBIh8AASIfAAEiHwABIh8AAd0MnAEABhwaAAYcGgAGHBoABhwaAAUcAdUMGgAFHAEdGgAFHAHdDBoABBwBHRsABBwBHRsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAABIgEcAR0dAAIiAR0dAAIiAd0MHQABHAEiHgABHAIiHQABHAIiHQABHQMiHAABHQMiHAAB3QwDIh0AAt0MASIfAAEiHwABIh8AASIfAAIiHgAC3QybAQAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAH6CRwAAhwBHR0AASIBHAHVDB0AAiIB3QwdAAIiHgADIh0AAyIdAAMiHQAEIhwAAd0MAyIdAALdDAEiHwABIh8AASIfAAEiHwACIh4AAiIeAAEiAd0MHgAB3QxcAAYcGgAGHBoABRwBHRoABRwBHRoABRwB+gkaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAAxwB3QwcAAIcAR0dAAIcAR0dAAEiARwB3QwdAAIiHgACIh4AAiIeAAMiHQADIh0AAyIdAAQiHAAC3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AASIB3QweAAHdDDwABhwaAAUcAR0aAAUcAR0aAAUcAd0MGgAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAADHAEdHAADHAHVDBwAAxwB3QwcAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAEiARweAAIiHgACIh4AAiIeAAMiHQADIh0ABCIcAAHdDAMiHQAB3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AAiIeAAEiAd0MGwAFHAEdGgAFHAHVDBoABRwB3QwaAAQcAdUMGwAEHAHVDBsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAADHB0AAxwdAAIcAR0dAAIcAR0dAAEcAR0B+gkdAAEcAR0eAAEcAd0MHgABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQAEIhwABCIdAAMiHgACIh4AAiIfAAEiHwABIh8AAiIeAAEiAd0MHgABIhwABRwBHRoABRwB1QwaAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAADHAHdDBwAAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AARwBHR4AARwBHR4AARwB3QweAAEiHwABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQADIh0AASIBAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAR0cAAMcAd0MHAACHAHVDB0AAhwB1QwdAAIcAd0MHQACHB4AAhweAAEcAR0eAAEcAR0eAAHVDAHdDB4AAR0fAAHdDD8AASIfAAEiHwACIh4AAyIdAAMiHQADIh0AAyIeAAIiHwACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAEHAEdGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAHdDBwAAhwB1QwdAAIcAR0dAAIcAfoJHQABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHR8AAdUMHwAB3Qx/AAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAEHAEdGwAEHAH6CRsAAxwB1QwcAAMcAR0cAAIcAR0B3QwcAAIcAR0dAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0M3wEAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIfAAEiHwACIh4AAiIeAAIiHQADIh0ABBwBHRsAAxwBHQHdDBsAAhwCHRwAAhwB1QwB3QwcAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgADHAEdHAACHAIdHAACHAEdAd0MHAABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDL8DAAEiHwABIh8AASIfAAEiHwABIh8AASIfAAEiHwABIh8AAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AARwBHR4AARwB3QweAAEdHwABHR8AAd0MnwYAAhwB3QwdAAEcAR0eAAEcAR0eAAEdAd0MHgAB1QwfAAHdDN8GAAEcAd0MHgAB1QwfAAEdHwAB+gmfBwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("DgAC3QwJIgLdDBUACd0M0wcAAd0MDyIB3QwQAA8iEQAC3QwLIgLdDBMAC90MoAcABCIPABAiAd0MDwAPIgHdDBAAA90MCSID3QwUAAciAt0MFwAH3QzRBgACIhIAAyIJAAHdDAIiEAADIgHdDAoAAd0MAyILAAUiAd0MDAAB3QwRIgHdDA4AAt0MBiID3QwEIgLdDBEADd0MzQYAAd0MAiITAAIiCQADIhEAAyIJAAHdDAMiDwADIgHdDAoAAd0MBiICAAsiAd0MDAAC3QwBIgPdDAIiB90MAiIC3QwPAAXdDAEiCd0MEwAL3QyuBgACIhUAAiIHAAMiEwADIgcAAd0MAyIRAAMiAd0MCAAB3QwHIgcAByIB3QwKAAHdDAIiBN0MByIF3QwBIgHdDAwAB90MASIL3QwPAA/dDKsGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAHdDAYiCwAGIgHdDAgAAd0MAyIC3QwLIgTdDAEiAd0MCgAC3QwBIgXdDAEiDN0MDQAR3QwVAAXdDI8GAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwCIhUAAiIHAAQiEAAFIgcAAd0MByIJAAMiAt0MAiIB3QwIAALdDAIiA90MCSIH3QwLABPdDBEAC90MjAYAAiIeAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwDIhIABCIHAAHdDAYiCwADIgHdDAIiAd0MCAAB3QwCIgPdDAsiBN0MASIB3QwKABXdDA8ADd0MiwYAAiIeAAIiHgAB3QwCIhcAASIGAAUiEgADIgYAAd0MASID3QwBIg8ABSIHAAXdDAMiCQADIgLdDAEiAt0MCQAG3QwJIgbdDA4AD90MiQYAAiIeAAHdDAIiHgADIhcAASIFAAHdDAQiEwADIgYABN0MAiIPAAIiAt0MASIHAAXdDAIiCwACIgXdDAgABt0MCyIG3QwMABHdDIgGAAIiHgADIh0AAd0MAiIeAAQiFQACIgUAAd0MASIC3QwCIhEAAiIC3QwGAAXdDAIiDQACIgTdDAcABt0MBCIFAAQiBt0MCwAG3QwFAAbdDIcGAAMiHQAB3QwCIh4AAyIdAAHdDAQiFQACIgUAAd0MASIC3QwBIhMAASIC3QwGAATdDAIiDwACIgPdDAcABd0MBCIHAAQiBd0MCAAI3QwHAAXdDIcGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGAABIgUAAd0MBCITAAIiAd0MBgAE3QwCIg8AAiID3QwHAAXdDAMiCQADIgXdDAgAB90MCQAF3QyGBgACIh4AAiIeAAHdDAIiHgADIhgAASIEAAHdDAUiEwADIgUAAd0MAyIB3QwCIg8AAiID3QwGAALdDAEiA90MAiILAAIiBd0MCAAG3QwLAAXdDIUGAAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAEiHwACIh4AAyIdAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAHdDAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MBCIVAAIiBQAB3QwCIgHdDAIiEQACIgLdDAYABd0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAIiHgACIh4AAyIdAAHdDAIiGQABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAIiEQACIgLdDAYABd0MAyILAAMiBN0MBwAH3QwLAAXdDIUGAAIiHgACIh4AAd0MAiIeAAMiGAABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAMiDwADIgLdDAYABt0MAiILAAIiBd0MBwAH3QwLAAXdDIUGAAIiHgAB3QwCIh4AAiIeAAMiGAABIgQAAd0MBSITAAIiAd0MBQAB3QwBIgPdDAIiDwACIgPdDAYABt0MAyIJAAMiBd0MCgAF3QwJAAXdDIcGAAIiHgACIh4AAyIdAAHdDAMiFgACIgUAAd0MBSIRAAIiAt0MBgAB3QwBIgPdDAIiDQACIgTdDAcABt0MDSIG3QwKABPdDIcGAAHdDAIiHgACIh4AAyIXAAEiBQAB3QwCIhUAAyIGAAHdDAUiDwACIgLdDAEiBwAB3QwBIgPdDAMiCQADIgXdDAgAB90MCSIH3QwMABHdDIkGAAMiFwABIgUAAyIXAAEiBQAB3QwDIhUAAiIGAAHdDAIiEwAEIgcAByIMAAIiA90MASIHAAHdDAEiBd0MDCIG3QwIABfdDKcGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAQiDwAGIgcAAd0MCyICAAUiBt0MCAAB3QwBIgndDAIiA90MAiIF3QwKABXdDKkGAAMiEwADIgcABCIRAAQiBwAB3QwEIg8ABCIB3QwIAAoiAwAKIgkAAt0MAiIF3QwKIgTdDAsAAd0MASIF3QwJIgPdDA4AEd0MrAYABiILAAYiCQAB3QwIIgUACCIB3QwKABUiCwAB3QwTIgHdDAwAAt0MASID3QwLIgLdDA8AD90M0AYAESIB3QwOABEiDwAC3QwNIgLdDBEAAd0MCyIB3QwUAAvdDOcGAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, cm.b)("gDAAASIfAAHdDN8HAAEiAd0MHgABIh8AAd0MvwcAAiIeAAEiAd0MHgABIh8AAd0MnwcAAiIeAAIiHgABIgHdDB4AASIfAAHdDIAHAAIiHQACIgHdDB0AAiIeAAEiAd0MHgAB3QyABwACIh0AAyIdAAIiAd0MHQACIh4AASIB3QweAAHdDOAGAAIiAd0MHQACIh0AAyIdAAIiAd0MHQABIgHdDB4AAd0M4QYAASIB3QwdAAIiHgACIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh8AASIeAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh4AAiIdAAMiHQACIgHdDB0AAt0MHgAB3QyABwACIh0AAyIdAAHdDAEiAd0MHQAC3QweAAHdDIAHAAIiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAASIfAAEiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAAiIeAAEiAd0MHAADIh0AA90MHQAC3QweAAHdDOEGAAIiHgACIhwAAyIB3QwcAAPdDB0AAt0MHgAB3QzCBgABIh4AAiIeAAIiHAADIgHdDBwAA90MHQAC3QweAAHdDMEGAAIiHgACIh0AAyIcAAMiAd0MHAAB3QwBIgHdDB0AAt0MHgAB3QzBBgACIh4AAiIdAAIiAd0MHAADIh0AAiIB3QwdAAEiAd0MHgAB3QzBBgACIh0AAiIB3QwdAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzABgACIh4AAiIdAAMiHQACIgHdDB0AASIB3QweAAHdDN8GAAIiAd0MHQACIh4AAiIeAAEiAd0MHgAB3Qz/BgACIh4AAiIeAAEiAd0MHgAB3QyfBwABIh8AAd0M3x8A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("BwACHRYcAR0HAAHdDAEdFRwCHQgAAd0MFRwB1QwB3QwJAAEdExwBHQHdDAoAAdUMAR0B1QwRHAHVDAsAAd0MAx0PHAEdAd0MDAAC3QwBHQHVDA0cAh0PAAHdDAIdCxwBHQHVDAHdDBAAAd0MAdUMChwBHQHVDAHdDBIAAd0MAh0GHAMdAfoJFAADHQHVDAMcAh0B1QwB+gkVAALdDAMdAhwBHQLdDBgAAt0MAx0B3QwcAAHdDAIdHgAC3QyaAQAHIhYADSITAA4iEgAPIhEAAyIB3QwBAAPdDAciEQABIgLdDAUAAd0MByIQAAHdDAkAAd0MBSIZAAciFwAIIgHdDBYACSIWAAoiFAAMIhEADiIB3QwLAAH6CQEdFRwB1QwB3QwIAAHdDAEdExwCHQoAAR0B1QwBHRAcAdUMAR0B3QwKAAHdDAHVDAIdDxwBHQHdDAwAAt0MAh0NHAEdAfoJDwAB+gkCHQkcBB0RAAHdDAIdAdUMBxwCHQHVDAHdDBIAAd0MAx0FHAEdA90MFAAC3QwFHQHVDAEdGQAB3QwEHQHVDAHdDBoABd0MugIABSIaAAciGQAJIhcACiIWAAPdDAciGQAB3QwGIhoAAd0MBSIaAAUiAd0MGQAEIgLdDBoABCIcAAMiAd0MHAAB3QwBIgHdDBMAAh0RHAIdAfoJCgAC3QwCHQ4cAdUMAR0B3QwNAAEdAdUMAh0KHAMdAd0MDgAC3QwC1QwBHQgcAx0B3QwRAALdDAIdBhwBHQHVDALdDBQAAd0MAdUMBRwCHQHdDBcAAd0MAx0BHAHVDAEdAd0MGQABHQHVDAIdAdUMAd0MGgAB+gkC3QwB1QwB3QweAAHdDNYFAALVDAIdCxwCHQ8AA90MAh0IHAMdAd0MEgAB3QwCHQUcBB0B3QwUAAHdDAIdAdUMAhwDHQLdDBYAAd0MBR0C3QwZAALdDAIdAd0MHQAC3Qy4BgAB3QwDHQHVDAMcBB0B3QwUAAH6CQHdDAgdAd0MFwAC3QwDHQPdDBoAAvoJAd0Mi98BAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("Ad0M/wcAAfoJ//cBAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("DQANIgHdDBIAAd0MCyIB3QwUAAsiFQAL3QybBwAB3Qzr9wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }]),
          ruinSnowLarge2: bm("ruinSnowLarge2", {
            x: 37,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wMAAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAH6CR4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8DAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDN8DAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8EAAIcHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQABHB8AAR0fAAEdHwAB+gmfBwAB+gn/BwABHAEdAfoJHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDJ8GAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDP8DAAQcHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8CAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAEcAdUMHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDL8CAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAMcAR0cAAMcAR0cAAMcAfoJHAADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgABHAHVDB4AARwB1QweAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MPwAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAEcAR0eAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAHVDB8AAR0fAAHdDD8ABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAH6CR0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AAR0fAAEdHwAB3QxfAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgAB1QwB3QweAAEdHwAB3Qz/AQADHAEdHAADHAEdHAACHAEdAd0MHAACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAAhwBHQH6CRwAAhwBHR0AARwB1QwB3QwdAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/AwABHAEdAfoJHQABHAHdDB4AAR0fAAEdHwAB3Qz/FgA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYAAd0MAyINAAEiAd0MDgAEIgEtCwAB3QwPAAkiFwAC3QwMIhQAAt0MCSIB3QwWAAndDNIGAAMiDgACIg0ABCICAAEtCgABIgHdDA0AAd0MBiIBLQkAAd0MDwAB3QwJIgQAASISAALdDAwiFAAC3QwHIgPdDBYAB90MswYAAiIPAAIiDQADIg4AASIB3QwNAAHdDAUiAS0KAAHdDA8AAd0MBiIaAALdDAwiFAAC3QwJIgHdDBYACd0MsQYAASIRAAEiAd0MDAACIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAEiAd0MEAAC3QwNIhMAAd0MCiIC3QwUAArdDLAGAAHdDAEiEQABIgHdDAwAAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCQACIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QyvBgAB3QwBIhEAASIB3QwMAAIiDwACIg0AAd0MBCIMAAEiAd0MDgAB3QwFIgkAAiIQAALdDA0iAd0MEgAB3QwLIgHdDBQAC90MrwYAAiIRAAEiAd0MCwAB3QwCIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAIiEAAC3QwNIgHdDBIAAd0MCyIB3QwUAAvdDK8GAAIiEQABIgHdDAsAAd0MAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCAADIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QywBgACIg8AAiIJAAHdDAMAAiIPAAIiDQAB3QwEIgsAAiIB3QwOAAHdDAUiBQAGIhAAAt0MDSIB3QwSAAHdDAoiAt0MFAAK3QyxBgACIg8AAiIHAAHdDAMdAgAB3QwCIg4AASIB3QwIAAMdAwAEIgsAAiIJAAH6CQLdDAMAAd0MByIBAAciAd0MEAAC3QwNIhMABN0MByIC3QwXAAfdDLEGAAHdDAIiDgABIgHdDAcAAd0MAhwB3QwDAAIiDQACIgkAAR0BHAQAAd0MAyIJAAQiCQACHQUAAt0MDSIB3QwJAAHdDAHVDAcAAd0MCyIB3QwLAAHdDAgAC90M0QYAAd0MASIB3QwMAAIiCQAB1QwBHQUAAd0MDQACIgkAAR0B3QwRAAMiAd0MCQAB3QwLAAkiAd0MFgAC3QwGIgHdDBkABt0M1AYAAt0MCgACIh0AAyIXAAgiAd0MFwAHIgHdDBgAB90M9gYAAt0MAyIDAAQiFgAC3QwHIgHdDBgABiIB3QwZAAbdDJgHAAgiGAAC3QwFIgHdDBoABd0MsB8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUMDgAFHAYAAR0EHAEdAd0MDgAFHAYAAd0MAxwCHQ8ABRwHAAIdARwBHQHdDA8ABRwHAAHVDAIdAfoJEAAFHAcAAt0MAR0RAAEdBBwJAAHdDBEAAR0EHBsAAd0MBBwcAAMcAR0cAAMcAR0cAAMcAd0MHAABHQIcHQABHQIcHQAB3QwCHB4AAh0eAAEdAdUMHgAB+gkB3QwaAAHdDAccAfoJAgAJHALVDAH6CQoABxwDAAHVDAgcAR0B3QwLAAccAwACHQccAd0MDAAHHAMAAd0MAR0HHA0ABxwEAAHdDAYcAR0NAAccBQAGHAEdDQAHHAUABhwB3QwNAAccBQAGHA4ABxwFAAEdBRwOAAccBQABHQUcDgAHHAUAAfoJBRwOAAccBgAEHAEdDgAHHAYABBwBHQ4AAR0FHAEdBgAEHAHdDA4AAR0FHAHVDAYAAh0BHAEdDwAB3QwFHAHdDAYAAx0B1QwQAAUcBwAC3QwBHQHdDBAABRwJAAHdDBEABRwbAAUcGwAFHBsABRwbAAUcGwABHQQcGwABHQMcAR0bAAHdDAMcAR0cAAMcAd0MHAADHB0AAdUMAhwdAAEdAhwdAAHdDAEdARweAAHVDAEcGgAB+gkHHAQAAdUMBhwCHQwABxwEAAH6CQYcAR0B3QwMAAccBQABHQUcAfoJDQAHHAUAAdUMBRwOAAccBQAB3QwEHAHVDA4ABxwGAAMcAh0OAAccBgADHAEdAd0MDgAHHAYAAxwB3QwPAAccBgABHQIcEAAHHAYAAx0QAAccBgAB3QwB1QwBHRAAAR0FHAEdBwAB+gkB3QwQAAEdBRwBHRkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAh0CHAEdGwAB+gkBHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHR4AAh0eAAHdDAH6CRsABxwFAAHdDAHVDAMcAR0B3QwB+gkMAAccBgABHQIcAR0B3QwOAAccBgAB3QwCHAEdDwAHHAcAAhwB3QwPAAEdBRwBHQcAAh0QAAEdBRwB1QwHAAIdEAAB3QwFHAHdDAcAAt0MEQAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAxwdAAMcHQABHQEcAdUMHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MnAEABhwaAAEdBRwaAAEdBRwaAAHdDAUcGwAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAEdARwBHR0AAdUMARwBHR0AAd0MAR0B3QweAAEdHwAB3QyW3AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }]),
          ruinSnowMedium1: bm("ruinSnowMedium1", {
            x: 13,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }]),
          ruinSnowMedium2: bm("ruinSnowMedium2", {
            x: 34,
            y: 21,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("gIACAA==")
          }]),
          ruinSnowSmall1: bm("ruinSnowSmall1", {
            x: 12,
            y: 7,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0MAwIC3QwEAgHdDBYAAt0MAQIB3QwBzwEBAgPdDBcAAd8MAgABzwUB0QwBzQUeAAHRBZoHAAHdDAUCAd0MAwIB3QwWAAPdDAKMBQLdDAECAd0MGQAB3wwBzwUBjAUBzQUeAAHRBZsHAAHdDAICAd0MAQIB3QwCAgHdDBgAA90MAYwFAd0MAQIB3QwcAAHOBQIAAd8MtwcAAiIH3QwaAAXdDBwAAd8MuwcAAYwFAQABIgXdDAIAAYwFFQABIwkAASMVAAGBAQkAAYEBFQABhgEfAAHeDIAHAAEiBgACIvWnAQA=")
          }]),
          ruinSnowSmall2: bm("ruinSnowSmall2", {
            x: 14,
            y: 19,
            z: 14
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C1QwBHQLdDJUHAAHdDAEdCRwBHQHdDBQAAR0B1QwHHAEdAfoJFQAB3QwFHQHVDAMdFwAB3QwBHQHVDAQdAdUMAd0MGAAB+gkC3QwDHAHdDAHfDPUGAAHdDAEdCRwBHQHdDBQAAh0HHAIdFQAB3QwCHQHVDAIdAdUMAx0B3QwVAAHfDAHdDAcdAd0MGAAD3QwDHAHdDBsAAd8MAxwB3wwdAAHPAbgGAAEdAdUMCRwB1QwB3QwTAAHdDAHVDAkcAR0VAAHdDAHVDAgdAd0MFgAEHQLVDAMdFwAD3QwEHAHVDAH6CRgAAd8MAQAEHAHdDBsAARwB3gwBHAHeDBwAAhwB3gwBHRwAAR0B3gwBHAHeDBwAAR0BHAHeDAHVDBwAAd0MAd4MAdUMAR0dAAIdAd0MHQABHQHdDB4AAd0M2QQAAh0JHAEdAd0MEwAB3QwBHQkcAR0VAAHdDAQdAdUMBB0B3QwWAALVDAUdAtUMAd8MFgAD3QwFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwACHAHMAQEcHAACHAIdHAACHAIdHAABHAEdAt0MHAACHR4AAR0B+gkeAAHdDJoEAAEdAdUMCRwBHQHdDBMAAd0MAR0JHAEdFQAB3QwFHQHVDAMdAd0MFgAC1QwCHQHVDAQdFwAB+gkC3QwFHAHdDBkAAd8MBRwbAAUcGwAEHAEdGwAEHAHVDBsABBwB3QwbAAEcAR0BHAEdHAABHAMdHAABHQHdDAEdAd0MHAABHQEAAd0MHQAB3Qy6BAABHQHVDAkcAR0B3QwTAAHdDAEdAdUMBxwCHQHfDBQAAd0MAR0B1QwBHQHVDAUdAd0MFQAB3wwB3QwDHQPVDAEdAd0MGAAC3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAABHQEcAh0cAAEdARwBHQHdDBwAAfoJAR0B3QweAAEdHwAB3Qy5BAAB1QwBHQkcAdUMAd0MEwAB+gkBHQHVDAccAtUMFQAB3QwJHQH6CRYAAd0MBx0B3QwYAALdDAHVDAMcAR0B3wwYAAHfDAEAAdUMAxwB3QwbAAHdDAEdARwBHR0AAh0B1QwdAAHdDAHVDAHdDB4AAfoJ2AUAAd0MAdUMCRwBHQHdDBQAAd0MAh0EHAQdFgADHQLVDAQdAd0MFgAB+gkB3QwEHQPdDBkAAt0MAvoJAQAB3wz2BgAC3QwBHQccAh0B3QwVAAcdAdUMAR0B3QwWAAHdDAMdAtUMAh0B+gkYAAHdDAH6CQXdDBwAAd8M+QYAA90MCB0C3QwWAAHdDAIdBd0MGQAC3Qy5lwEA")
          }]),
          ruinSnowSmall3: bm("ruinSnowSmall3", {
            x: 13,
            y: 14,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIBHQMCAh0B3QwWAAEdAdUMAR0B3QwBgQEBHQECAt0MFwABiAEBzQEEAAGIARkAAYEBBQABiAEZAAGBAQUAAYgBGQABhgEFAAGGARkAAYgBAYEBAwABgQEBiAEZAAGBAQUAAYgB9wUAAd0MAdUMAQIB1QwDAgEdAQIBHQHVDAEdFQAB1QwBAgEdAwIBHQECAh0B3QwVAAHdDAEdAd0MA+MHAd0MAR0B3QwB+gmXAQABiAEFAAGBAZcGAAHdDAcCAdUMAQICHRUAAR0GAgEdAQIBHQHdDBUAAR0B1QwF4wcB3QwBHQHdDBYAAYEBfwABiAEHAAGBAZYGAAHdDAcCAR0BAgEdAd0MFQABHQYCAdUMAQIBHRYAAR0B1QwC4wcB0QwC4wcB3QwBAgHdDBYAAYgBBwABgQEXAAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGIAQcAAYEBFwABiAEHAAGBAfYFAAHdDAECAR0HAgEdAd0MFQACHQcCAd0MFgAB1QwB3QwF4wcCHZcBAAGIAQcAAYEBlgYAAd0MAdUMBwICHRYAAd0MBwIB3QwB+gkXAAIdA+MHAdUMAR2ZAQABgQEFAAGBAZcGAAHdDAIdAQIBHQECAdUMAgIB3QwXAAH6CQHdDAECAR0BAgEdAQIBHRkAAh0B3QwBHQHdDAHVDAEdGQABiAEFAAGBARkAAYgBBQABgQEZAAGIAQUAAYEBGQABhgECAAGBAQIAAYYBGQACgQEBAAHPAQEAAYEBAYgBGQABgQEFAAGIAfgFAAMdAdUMAR0B1QwBHQHdDBgAAt0MBB0B3QwbAAHdDAMdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGIAQKBAR4AAYgB/QUAAd0MAx0B3QwcAAHVDAH6CQHdDB0AAfoJu58BAA==")
          }]),
          ruinSnowSmall4: bm("ruinSnowSmall4", {
            x: 11,
            y: 9,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXVBgAB3QwBHQHVDAMdAdUMAhwBHQEcAR0VAAHVDAIdAd0MAtUMAR0B1QwCHQHVDBUAA90MAYwFAt0MAdUMAR0BjAUBHQHdDBcAAc8FAYwFAc0FAd8MAt0MAYwFAd0MGQAB0QUDAAHVDAGMBQHVDB8AAdMF1QYAAd0MBB0B1QwBHQIcAdUMARwBHRUAAd0MAh0B3QwFHQHVDAEdFgAC3QwBzQEC3QwCHQHdDAEdAd0MFwABzwUB0QwBzQUBAALdDAECAd0MGQAB0QUDAAEdAYwFAR0fAAHTBdUGAAHdDAYdBBwB1QwVAAHdDAHVDAEdAd0MBx0VAAHfDALdDAGMBQLdDAHVDAEdAdUMAR0B3QwXAAHPBQGMBQHNBQEABN0MAd8MGAAB0QUEAAEd9wYABB0B1QwBHQQcAdUMFQAB3QwBHQHVDAYdAdUMAR0WAAXdDAQdAd0MGAABzgUBAAHfDATdDB0AAd8M+QYAAR0B1QwIHRYAAt0MBB0B1QwCHQHdDBgAB90MuAcAAdUMAR0C1QwEHQEiFwAI3QwBIhgAAd8MAgAB3wwDAAEcHwABHJkHAAXdDAEiHwABIh8AASK1rwEA")
          }]),
          ruinStoneLarge1: bm("ruinStoneLarge1", {
            x: 26,
            y: 33,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("gIACAA==")
          }]),
          ruinStoneLarge2: bm("ruinStoneLarge2", {
            x: 38,
            y: 31,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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AAEjBgABHQGBAQEAAdwBAQABgQEGAgGBAQESAhgCEgGBAQYAAdwBBwABHQGBAQHcAQEAAYEBBgIBgQEFAAGBAQ8AAR0B3AEBAAGBAQYCAYEBBQABgQEQAAEdAoEBBgIBgQEFAAGBAREAAR0BiAEFEgECAYEBAQABGAISAQABgQETAAHdAQMAAaAIAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQGBAQEAAYgBA4EBAhICGAESAYEBGQABgQEFAAGBARkAAYEBBQABgQEZAAGIAQUAAYEBGQABgQEBAAESAQABEgEAAYcBGQABhwEFAAGHARkAAYEBBQABhwEZAAGIAQUAAYEBGQABhwECEgEAAhIBgQEZAAGBAQEwAgABiAEBAAGBARkAAYEBAogBAwABiAHGAQABAgEAAQIBAAYCAQAKAgIAAQIIAAGzBwuBAQEjAwIBgQECAgEjBIEBAbMHASMGAAEcBQIBgQEFAgEjARwDgQECHAEjAYEBAwABgQEBIwYAAR0FAgGBAQUdASMCgQEBHAOBAQEjAYEBAwABgQEBIwYAAYcBBQIBHAQAAdwBAbMHAYEBAYgBAoEBAYgBAYEBASMCgQEBAAGBAQGHAQEjBgABgQEFAgEdBAAB3AEBHQKIAQGBAQGIAQKBAQEjAYcBAYEBASMCgQEBIwYAA4EBAQABiAECgQEEAAHcAQGIAQaBAQEjA4cBAoEBASMGAAEjBgABHQMAAdwBAYEBBgIBgQEChwEDgQEBIwYAAYEBBwABHQIAAdwBARwGAgWBAQGIAQEjDwABHQEAAdwBAYEBBgICgQECiAECgQEBIxEAAdwBAYEBBgIGgQEBIxEAAR0BgQEDEgEYARIBAgaBAQEjEQAB3gEB3QEFAAOBAQGIAQGABAGIAQGBAQEjEgAB3QEFAAGBAQGIAQKBAQGIBAGIAQGBAQEjEgAB3QEFAAGIAQOBAQEjAoEBASMSAAHdAQOBAQEAAoEBASMFgQEBIxIAAd4BBgABIwGzBwMAAYcBASMZAAEjAYcBAwABhwEBIxkAASMBhwEBgQEBAAKBAQEjGQABIwGBAQGIAQEjAoEBASMZAAEjAoEBAYgBAYcBAYEBASMZAAEjA4EBAYcBAYEBASMZAAEjAYEBAYgBAYcBAogBASMZAAEjAYcBBIEBASMZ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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEBhwEcAAKBAQKHARwAAYEBAocBAR0cAAKBAQGzBx0AA4EBHQABhwECgQEdAAOBAR0AA4EBHQABgQEBiAEBgQEdAAOBAR0AAYEBAocBHQABgQEBhwEBgQEdAAKIAQGBAR0AAYcBAYEBAYgBHQABhwEBgQEBiAEdAAGHAQIjHgAChwEeAAGBAQGIAR4AAYgBAYEBHgACgQEBZBwAAYcBAYgBAoEBHwABI74CAAECHQAEgQEcAAOBAQGHARwAA4EBAYcBHAAEgQEcAAOBAQGzBxwABIEBHAADgQEBiAEcAAOBAQGIARwABIEBHAADgQEBiAEcAASBARwABIEBHAADgQEBhwEcAAGBAQKIAQGHARwAAYcBAYgBAYEBAYcBHAABiAEBgQEBAAEjHwABgQEfAAGHAR8AAYgBHwABgQEcAAGIAQGHAQGIAQGBAd4CAAICHAAEgQEcAASBARwAA4EBAYcBHAAEgQEcAASBARwABIEBHAAEgQEcAAOBAQGIARwABIEBHAADgQEdAASBARwAA4EBAYgBHAAEgQEcAAGBAQKIAQGBARwAARwBiAEeAAGHAQGIAZ4BAAGBAQGIAd4CAAECAQACAhwABIEBHAAEgQEcAAOBAR0AA4EBHQADgQEdAAKBAQGIAR0AA4EBHQAEgQEcAASBARwABIEBHAAEgQEcAAKBAQISHAABgQEBiAEeAAGHAQGIAR4AAYgBAYEBvgEAAYgB4QIAAQIdAAOBAQECHAACgQEBAgEdHAADgQEdAAKBAR4AAoEBHgACgQEeAAOBAR0ABIEBHAADgQEdAASBARwAA4EBAYgBHAACEgEYARIcAAGBAQGIAR4AARwBgQHeAQABiAHfAgABAgEAAgIcAAKBAQECAbMHHAABgQECAh0AAoEBAQIdAAKBAR4AAoEBHgACgQEeAAOBAR0AA4EBHQADgQEBiAEcAASBARwABIEBHAACEgEYARIcAAKBAf4BAAGBAd8CAAECAQACAhwAAYEBAgIBswccAAGBAQECAR0dAAGBAQGzBx4AAQIfAAGBAR8AAoEBHgABgQEBiAEBgQEdAAOBAQGIARwABIEBHAAEgQEcAASBARwAARIBGAISHAADnQjeBAACAh0AAYEBAQIBswcdAAGBAQGzBx4AAQIfAAEdPwABgQEfAAGBAR8AAYEBAYgBHgABiAEDgQEcAAOBAQGIARwAA4EBAYgBHAACEgEYARIcAAGdCN8EAAICHgACAgGzBx0AAQIBswceAAEdXwABgQG/AQABGAIS/QQAAwIdAAICAbMHHQACswe+AgABEv8EAAICHgACswfeDwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEBhwEBHAGHAQEjAWQFAAKHAQSBAQGIAQsAAd0BASMBgQEBhwEBiAEChwEBIwYAAYcBBoEBCwAB3QEBIwSBAQGIAQEjBgABHQaBAQsAAd0BASMFgQEBIwcAAYEBAYgBAYcBAoEBAYgBCwAB3QEBIwEABIEBASMIAAKHAQOBAQwAASMCAAQjCAABhwECEgEYAQACEgoAASMDAAGBAQEAASMIAAGIARAAASMFAAEjCAABiAEVAAIfCAABgQEeAAFkASMeAAFkAYEBHgABZAGHAR4AAWQBgQEfAAKBAR4AAoEBAogB0wIAAQIJAAMCDgAB3AEBAAHcAQEAAYcBAR0IAAFkAYEBArMHDgAB3AEBAALcAQGBAQGHAQcAAWQDgQEBswcNAALcAQEAAdwBCgABswcDgQEOAALcAQEAAdwBAWQJAAKzBwKBAQ4AAtwBAQAB3AEKAAGzBwGBAQGIAQGBAQ4AAtwBAQAB3AEKAAKHAQOBAQGIAQwAAtwBAQAB3AEKAAGHAQGBAQGHAQOBAQwAAtwBAQAC3AEBAAFkBwABhwEFgQEMAALcAQEAAtwBCgAEgQEBiAEMAALcAQEAAtwBCgAEhwEBgQEMAAHcAQIAAtwBCwABhwEDgQEPAALcAQsAAYcBAhIBGAESGgABZAGBAR4AAWQBhwEfAAGHAR8AASMeAAFkAYEBHwABgQEfAAGIAR4AAoEBgAMAAwIaAAJkAQABgQEBswcBgQERAAFkCQACZAKBAR4AAYEBAYcBHAABZAEAAocBHgABgQEBiAEdAAFkAoEBHgABHQGBAQGIAR0AAogBAYEBGwABhwEDgQEdAAFkAocBHgACgQEeAAKBAQESHQABhwEBgQEeAAGBAQGHAR4AAoEBHgACIx4AAocBHgABiAEBhwEeAAKIAbIDAAFkCAABZAQAAYcBGwABZAEAAWQBAAGzBx8AAbMHHwABgQEfAAEcHgABgQEfAAGBAT4AAWQfAAFkQQABhwEfAAGBAR8AAYcBHwABgQEfAAEjHwABhwEfAAGBAaPjAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }]),
          ruinStoneLarge3: bm("ruinStoneLarge3", {
            x: 38,
            y: 39,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEfAAGHAR4AAocBHQACgQEBhwEdAAKBAQGIAQGBARwABIEBHAACgQEBiAEBgQEcAAKBAQEfAYEBHAAEgQEcAAKBAQGIAQGBARwAAoEBAYgBARwcAAOBAQEcHAABiAECgQEBIxwAAogBARwdAAGIAQGBAQEcHQADgQEdAAKBAQGIAR0AAYEBAogBHQACiAEBHB0AAYEBAYgBARwdAAIKARwfAAGIAR8AAYEBHwABiAEfAAGIAR4AAYYBAYgBHQABHwKIAR0AAYEBAYgBAeQHHgACAh0AARkBHAGHAR4AARwfAAEcHwABhwEfAAGHAR8AAYcBHwABgQEgAAGIAR8AARwfAAGBAR8AAYEBHwABiAEfAAGIAR8AAYgBHwABgQEfAAEcHwABgQEfAAFtHwABgQEfAAGBAR8AAYgBHwABgQEdAAITARwfAAEKnwEAAYYBHwABgQEfAAGBAR0AAQIfAAEZAocBXgABhwEfAAGHAR8AAYEBQAABiAEfAAGIAR8AARwfAAGBAR8AAYEBAWQeAAGIAR0AAhIBgQEfAAGBAR8AAYEBHwABbR8AAeIHHwABbR8AAYEBHwABgQEfAAEcHQACEwGBAR8AAQq/AQABHx8AAYEBHQABAgGsAR4AARkChwEeAAGHAQHbAR4AAYcBAdsBHgABhwEB2wEeAAGIAQHbAX8AAYgBHwABiAEfAAHiBx8AAeIHIAABZBwAARgBEgGBAQFkHAABgQEBLwEcHQABgQEBAAFtHQABgQEBAAHiBx0AAYEBAQAB4gcdAAGBAQEAAeIHHQABgQEBAAFtHQABgQEBAAGIAR0AAYEBAQABgQEdAAEZARMBgQEfAAEKXQABYx8AAWMfAAFjHwABYyEAAYYBHwABAh0AARkChwFeAAEcAdsBnwEAAYgBHwABgQEfAAGBAR8AAYEBHwABgQEdAAISAYEBHwABgQEfAAGBAR8AAW0fAAHiBx8AAW0fAAGIAR8AAYgBHwABiAEdAAIZAYEBHwABCr8BAAEfHwABgQEfAAECHQABEwGBAQGHAR4AAYcBAdsBHgABgQEB2wEeAAGIAQHbAR4AAYEBAdsBXwABHB8AAYgBHwABiAEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAW0fAAGIAR8AAYgBHwABiAEfAAGBAR0AAhkBgQEfAAEKnwEAAYYBHwABgQEfAAGBAR8AAgIcAAKBAQIcHQAChwEBHB0AA4cBHgABhwEfAAGBAR0AAdsBAQABgQEdAAHbAQEAAYEBAYgBHAACgQECiAEcAAKBAQKIARwAA4EBAYgBHAACgQEBHwGBARwABIEBHAAEgQEcAASBARwABIEBHAABiAECgQEBIxwAA4gBHQADiAEdAAKBAQGIAR0AAoEBAYgBHQABgQEBHAGBAR0AARwBgQEBHB0AAoEBARwdAAIKAYEBHwABgQEfAAGBAR8AAYEBHwABHB4AAYYBARwdAAEfAoEBHQACgQEB5Ac9AAOHAQEcfAAB2wEfAAHbAR8AAdsBIQABiAEfAAEcHwABgQEfAAGBAR8AARwfAAEcHwABHB8AARwfAAEjnQQAAYcBARwBswfdBwABAh8AAYcB/wcAAYcBHwAB3gEfAAHeAZ8HAAECHwABhwEB2wEeAAEcAdsBHgABswcfAAEcHwABhwEfAAGHAR8AAYcBHwABiAEfAAGIAR8AAYEB3wUAAbMHAdsB3icA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, cm.b)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcfAAHkB5wDAAMCAQACAgEAAgIVAAeHAQEcAYEBAYcBARwVAAGHAQEcAoEBAocBARwBgQEDHBUAC7MHFQADgQECcAHuBwJwAYcBAhwVAAOHAQFvAeUHAe4HAeUHAW8BgQEBhwEBHBUAA4cBAW8B5QcB7gcB5QcBbwOHARUAA4cBAW8B5QcB7gcB5QcBbwGBAQKHARUAA4EBAW8B5QcB7gcB5QcBbwKBAQGHARUAARwCgQEBbwHlBwHuBwHlBwFvA4EBFQABHAKBAQFvAeUHAe4HAeUHAW8DhwEVAAGBAQIfAXAB5QcB7gcB5QcBcAIfAYcBFQADgQEBhgEBcAHuBwFwAYYBA4cBFwACgQEBHwHuBwEfBIEBGAACgQEBhgEFgQEZAASBAQEaAbMHASMaAAKBAQEaAQAB5AcbAAGBAQEaHgABswcfAAHkB5sDAAICAQABAgEAAQIBAAECFwABswcBhwECswcBHAKzBwEcAbMHARwWAAHdAQGHAQcAARwB2wEWAAGzBwcAAbMHAdsBFQAB3QEBhwEHAAGHAQHbARUAAd0BAYcBBwABhwEXAAGHAQHcAQYAAYcBFwABhwEB3AEEAALcAQGHARcAAYcBAdwBBAAC3AEBgQEXAAGBAQLcAQMAAtwBAYcBFwABgQEC3AECAAPcAQGHARcAAYEBAtwBAgAD3AEBhwEXAAGBAQPcAQEAA9wBAYcBGAABFAXcAQEUAYcBGQABFAPcAQEUAVgBgQEaAAEUAdwBARQBUAEUASMaAAFYARQBWAEaHQABUAEUHgAB5AfbAwAC3AEFAALcARcAAdwBBwAB3AEXAAHcAQcAAdwBFwAB3AEHAAHcARcAAdwBHwAB3AEfAAHcAQIAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AFfAAHcAR8AAdwBjOQBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, cm.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, cm.b)("gIACAA==")
          }]),
          ruinStoneMedium1: bm("ruinStoneMedium1", {
            x: 11,
            y: 16,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQAAYgBArMHARwCIgKzBwEiARwBIgEcFAABgQECHAGzBwEiARwBswcBHAEiAbMHARwBswcUAAGBAQEiARwCIgGzBwIcASIBswcCHBQAAYEBBSIBHAIiAhwVAAGIAQMAARwCIgGzBwMiHgACIvcFAAciAQICAAICEQABHQwiArMHEQABswcLIgEcAR0TAAEdCiIBHBQACyIBHBQADCIUAAEiARwBIgEECCIYAAEcASICBAQiHAABHAEEASL1BQAJIhYAAbMHBSIDswcEIgGzBxIAAR0FIgOzBwQiAR0SAAGzBwUiArMHARwEIgEdEgABHAUiARwBswcBHAMiAR0TAAIiAQQDIgIcAbMHAyIBHBYAAiIBswcBIgEcBSIZAAciHAABHAEEAiLyBQALIgEAAwIRAAGHAQQiAbMHAYgBA7MHAYEBAyIBiAERAAGHAQQiAbMHAYgBArMHAQABiAEDIgGIAREAAR0EIgGzBwGIAQMAAYgBAyIBiAERAAGBAQUiAYEBAwABgQEDIgGIAREAAYgBAiICBAGzBwGBAQMAAYgBAyIBiAERAAGIAQUAAYEBAwABgQEDIgGBAREAAYEBBQABiAEDAAGBAQMiAYEBFwABiAEDAAGHAQMiAYgBGwABhwECHAEiAYcBGwABiAEDAAGHARsAAYEBAwABhwEbAAGIAQMAAYcBHwABhwHSBAABAgIAAgICAAMiFQABswcDIgGBAQGzBwQAArMHAiIBHREAAR0DIgYAA7MHASIBswcRAAEdAyIBiAEGAAEcAiIBHREAASIBBAGzBwEiAYcBBgABswcBIgEcFgABhwEGAAEcASIBswcWAAGIAQYAAiIBHB0AAiIBHB0AAyIcAAGHAQEiAbMHASIBhwEbAAGHAQMAAYcBOwABgQEjAAGHAdAEAAICAgABAgEAAQICAAMiAQITAAGzBwUiAYgBBAACswcCIgGzBxEAAR0DIgHPAQGIAQQAArMHAiIBHREAAbMHBCIBgQEFAAGzBwIiAbMHEQAEIgEAAYcBBQABHAEiAR0dAAEcASIBHB0AARwCIh0AAyIdAAMiHQABIgHRDAEiHAABhwEDAAGBAbAFAAICAQACAgEAAgIBAAMiBAIQAAEdBiIBswcDAAWzBxAAArMHBiIEAAOzBwEdEQABHQEiAQQBswcBHAYAAbMHARwBswcSAAEiARwKAAEcAR0eAAGzBwEcHgACHB0AASIBHAEiHQADIhwAAYEBAyIBgQEbAAGBAQEAAc8BAQABgQGxBQABAgIAAQICAAICAyIBAgIAAS8RAAKzBwQiAYEBAiIBAAGIAQOzBwGIARIAAbMHAiIBswcBIgEcAwABhwEBAAKzBwGIARIAASIBBAEiBgABhwEDAAGIAR8AAYcBHwABhwEfAAGBAR8AAYEBGwABgQEDAAGBARsAAoEBAQABhwEBgQEbAAKBAQOHAR8AAYcBHgABgQEBiAEeAAGBAdQEAAQCAQABAgIAAbMHFwABiAEEswcCIhkAAYgBAbMHAiIcAAGHAR8AAYcBgwcAAQIfAAEiARzXrwEA")
          }]),
          ruinStoneMedium10: bm("ruinStoneMedium10", {
            x: 13,
            y: 30,
            z: 28
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }]),
          ruinStoneMedium11: bm("ruinStoneMedium11", {
            x: 11,
            y: 20,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwBgQEBHAGBAQEdAhwBHQGBAQEcAR0BHAKBAQEdARwBHQGIAQEdARwBHQcAAYEBAxwCgQEBHQEcAQABHAKBAQIdAgABgQEBHQEcAh0BgQEBHAIdCAACgQEBHQIcAYEBAR0DgQEBHAGBAQEcAYEBAxwBgQEBHAGIAQEcAR0BAAHbAQoAAYEBAR0DgQECHQEAAYEBARwBgQEBHAGBAQEAAR0BHAEAARwBgQECAAHbAQkAAYEBARwBiAEBHAHeAQGBAQEcAYEBAR0BgQECHAGBAQIdAYEBAR0BHAEdARwCAAHbAQsAAYEBARwBgQECAAEdAYEBAQABiAEBgQEBiAEBHQGBAQEAAYgBAYEBAYgBAoEBARwB2wEMAAEcBIEBAYgBAoEBARwFgQEBHAGIAQEcAYEBAYgBCwAEiAEBHAiBAQEcA4gBAoEBAYgBCwABiAEBgQEBHAKBAQGIAQiBAQKIAQEcAYEBAogBAYEBCwADgQEBiAEDgQEBiAEDgQEBiAEHgQEBiAECgQEKAAGBAQGIAQaBAQEAAYEBAYgBAoEBAYgBAoEBAYgBA4EBAQABgQEKAAiBAQGIAQEABIEBAYgBBIEBAcwBDAABiAEBgQEBiAECgQEBiAECgQEBAAmBARAAB4EBAQACgQECAAaBAQ8AAYEBAogBAoEBBgADgQEBiAEEgQENAAGIAQEAAYEBAQABgQEGAAGBAQEAAYgBAQABgQEBAAGBAcwDAAECAgABAgwAAgINAAJCAQACQgwAAkIBAAJCCgABQgE/AUIBOwFCAQAC3AECAAEzBgABQgE7AUIBPwFCCwABQgE7AkIBAALcAQEAAVQCMwUAAkIBOwFCCwABQgE7AUIBOwEzAUIC3AECVAIzAVQDAAFCATMBOwFCATsBQgsAAkIDMwFCAdwBAlQCMwJUAQABQgMzAUIB3AEBQg0AAUIDMwFCAlQCMwJUAUIDMwFCAQAC3AEKAAQMAUICMwFCAlQCMwJUAUIBMwEvAUICDALcAQoAAoMBAQACgwEDQgJUAjMBvQcB3AEDQgWDAQoABwwBGgJUATMBvQcBAAHcAQEaBwwKAAaBAQEaAQwCVAIzAQAB3AEBDAEaA4EBA4gBCgAGVAEMARQCVAHNAQEzAVQB3AEBFAEMBFQBAAFUDAAGFAJUAjMCVAYUDwAFVAYfBVQXAAKBARwAAYEBAVQCFAFUAYEBGQABgQEGAAGIAfIDAAEUBAACFAEAARQBAAQUAQACFBoAAtwBBgAB3AENAAHcAQkAAtwBBgAC3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBFAAB3AEJAALcARQAAdwBCQAC3AEyAAGBAUEAAYgBIAABiAEgAAGIASAAAYEBBAACgQEaAAOBAQFUAhQBVAKBAQGIARcAAYgBAwAB0QwBAAHdAQGBAfEDAAEcAQABHAcAARwBAAIcAQACHAEAAhwWAAHRDJYCAAGIASAAAYgBIAABgQEgAAGBASAAAYgBBAACgQEEAAGIARUAAoEBAYgBAVQCFAEAAYgBAYEBAYgBFwABgQEFAAHdAQGBAfUDAAECAgABAgYAAQIVAAFUAgABgwEBvQcDAAGDAQEAAYMBAb0HAYMBAVQB2wERAAGBAQgAARwBAAGBAQEAARwB2wEQAAHdAQGBAQgAAdwBAwABgQEB2wEQAAHdAQEcCAAB3AEDAAGIAQHbARAAAd0BARwIAAHcAQMAARwB2wEQAAHdAQEcCAAB3AEVAAHdAQGIAQgAAdwBAwABiAERAAHdAQGIAQgAAdwBAwABiAEOAAGBAQIAAd0BAYgBCAAB3AEDAAGBAQ4AASMBgQEBAAHdAQGBAQgAAdwBAwABgQEPAAEjAYEBAd0BAYEBCAAB3AEDAAGBARAAASMCgQEIAAHcAQMAAoEBEAABIwGBAQgAAdwBAwABgQEBIxEAASMBgQEEAAKBAQEAAdwBAgABgQEBIxMAASMCgQEBiAEBVAEvARQBVAHcAQKBAQEjFQABIwGIAQUAAd0BAYEBASOfBAAB3AEfAALcAR8AAdwBEAAB3AEOAAHcARAAAdwBDgAB3AEQAALcAQ0AAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEQAB3AEBAAHcAQsAAdwBHwAB3AEfAAHcARkAAoEBBAAB3AEWAAGBAQGIAQFUAc8BARQBVAGIAQGBAR4AAd0BAYEBmwUAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBAYEBHAABgQEBAAIUAVQBiAEBgQEfAAGBAbsHAAKBAR0AAVQCFAFUAoEBHwABgQG7BwACgQEgAAFUj7QBAA==")
          }]),
          ruinStoneMedium2: bm("ruinStoneMedium2", {
            x: 19,
            y: 15,
            z: 19
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }]),
          ruinStoneMedium3: bm("ruinStoneMedium3", {
            x: 16,
            y: 18,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }]),
          ruinStoneMedium4: bm("ruinStoneMedium4", {
            x: 20,
            y: 15,
            z: 23
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }]),
          ruinStoneMedium5: bm("ruinStoneMedium5", {
            x: 16,
            y: 24,
            z: 18
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }]),
          ruinStoneMedium6: bm("ruinStoneMedium6", {
            x: 21,
            y: 15,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }]),
          ruinStoneMedium7: bm("ruinStoneMedium7", {
            x: 16,
            y: 23,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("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")
          }]),
          ruinStoneMedium8: bm("ruinStoneMedium8", {
            x: 14,
            y: 18,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB1QgeAAHeAQHWCBwAAbMHAQAB3gEdAAGzBwEAAd4BHQABHQEAAhwcAAEdAQACHBwAAR0BAAKzBxwAAR0BAAIdHAABswcBAAIdHgACHfsEAAcCGAABZAciGQABgQEFIgGBARsAAd0BAhwcAAGzBwEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABswcBAAIdHAABHQEAAh0cAAGzBwEAAh0eAAIdHQAEHBwAAxwdAAIcnAQAAQICAAMCGgABhwEFIgGHARoABSIbAAGzBwEAAhwcAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwBzAEBAAEcugQAAQICAAMCGgAGIhoAAYgBAc4BAyIBBBsAAbMHAcwBAgABlgEbAAEdAdsBHgABHQHbAR4AAR0B2wEeAAGzBwEvArMHHAABHQHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwCAAEcugQAAQIBAAECAQABAhsAAYgBBSIbAAECAyIBBBsAAbMHAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHNoEAAICAQABAgEAAQIaAAYiGgABgQEFIhwAAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAEdAd0BArMHHAABHQHdAQKzBxwAAR0B3QECswccAAGzBwHdAQIdHAABHQHdAQIdHAABswcB3QECHR4AAh0dAAQcHgACHL0EAAICGgABZAGBAQUiAYcBGgABBAEiAQQBIgEEGwAB3AEfAAHcAR8AAbMHHwABswcfAAEdAQACHBwAAR0BAAIcHAABHQEAArMHHAABHQEAAh0cAAGzBwEAAh0eAAId/QQABQIZAAciGQABgQEBIgIEASIBBAGIARoAAdwBAQAB0QwBAAGWARsAAdwBHwAB3AEfAAGzBx8AAbMHAQACHBwAAbMHAQACHBwAAbMHAQACswccAAGzBwEAAh0cAAGzBwEAAh0eAAId+wQAAgIBAAMCGgABiAEFIgGIARoAASIBBAMiHAABlgGgBwACAhwAASIBgQEBIgGBAQEiGwABiAEBAAGBAQEAAYEBuZcBAA==")
          }]),
          ruinStoneMedium9: bm("ruinStoneMedium9", {
            x: 14,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGBAQUAAYgBHwABgQHcBgABAgIAAQIZAAGzBwETARkDEwGBARkAAYEBAgAB0QwCAAGIARkAAeIHBQABgQEfAAGBAfoGAAICAQACAgEAAgIBAAICFAABgQEBGQQTAQACgQEDHAGBARMAARwGAAOBARYAAYEBBgABiAGZBwABzQEKAAECFAABgQECAAETARkGAAGzBxQAAYEBHwABiAEfAAGIAR8AAYEBHwABgQHABgADAh0AAbMHAYEBARMHAAGBARUAAYEBARwIAAEcFQABHAGHAR4AAoEBHgABiAEBgQEfAAGBAcAGAAECBQABAgEAAQIXAAGHAQUAARMBGQGzBxYAAWQBgQEHAAGHARYAAZYBARwfAAGBAf8GAAMCAwADAhcAAYEBARkBEwEAAxMBGQGzBxcAAR0HAAGIARcAAYEBnwcABAICAAMCFwABswcFEwEZARMBswcXAAEdBAAB0QwCAAEcHwABgQGaBwAFAhgAAYcBAgAFEwGHAR4AAaAIARwfAAGBAR8AAYgB9wYAAQICAAICAgACAhcAAYcBAgACEwEZAhMBswccAAGkAQEAAc4BAYEBHwABgQEfAAGBAfcGAAQCAQACAgEAAQIXAAGzBwGHAQOzBwEdAbMHAh0ZAAGBAQMdAocBAR0ZAAGBAQGIAQGBAQLiBwEdARwbAAGBAQGIAQOBAR0AAoEBAYgB+wYAAmQfAAGWAbaXAQA=")
          }]),
          ruinStoneSmall1: bm("ruinStoneSmall1", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHRDAMAAYgBFgABZAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQYAAWQBhwEXAAGBAQcAAYcBtwYAAbMHAR0F6AcBHAGzBxUAAmRIAAFkHwABZBcAAYEBBgABZAGHAR8AAWS4BgACHQPoBwEdAbMHmQEAAYcBBQABgQEBZB4AAWS5BgABAgGzBwEAAR0BHAEdGgABiAECAAHPAQIAAYgBGQABgQEFAAGIARkAAYEBBQABiAEZAAGGAQUAAYYBGQAChwEDAAKBARkAAYcBBQABgQG7BgABswcBAgEdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGHAQGBAdmuAQA=")
          }]),
          ruinStoneSmall2: bm("ruinStoneSmall2", {
            x: 11,
            y: 8,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8BAgIBswcZAAGzBwMdAbMHAYgBAmQZAAGzBwEcAiIBiAEdAAEingcAArMHAQACAhkAAbMHAYgBAdEMAgABHQGIAQFkGAABswcBiAEDAAGzBwGBAQFkGQABgQEDAAEiAYcBGgABhgEEAAGHARoAAYcB3wYAArMHAgABswcBAhgAAWQBswcBzQEEAAEiAmQXAAEcBQABswe5BwABAgIAAbMHGgACZAEdBQABswcYAAFkAbMHBQABHBkAASKfBwABswcBAh4AAWQCswceAAGzBwEcurcBAA==")
          }]),
          ruinStoneSmall3: bm("ruinStoneSmall3", {
            x: 12,
            y: 9,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcAAWQCswcEAAGHAQGzBxcAAWQBIgGzBwUAAbMHGQABIgUAASKYBwABAgHNAQGzBwEdAgABswcXAAJkAYEBARwFAAGzBxgAAYEBBgABIhgAAYgBBgABIhgAAYYBBgABIhgAAocBHwABhwHABgABswcCAAGzBwEdAQIXAAFkAbMHAdEMBQACHRcAASIHAAEiFwABIgcAASKZBwACAgIAAbMHAQIYAAFkArMHARwDAAEcAbMHGAABHAEiBQABswcfAAEimAcAAwIDAAGzBwECGAAChwEBgQEEAAGHARkAAocBBAABiAEfAAGBAR8AAYYB/wYAAS4eAAGIAQGHAV8AAYcB9K4BAA==")
          }]),
          ruinStoneSmall4: bm("ruinStoneSmall4", {
            x: 9,
            y: 10,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMHAWQdAAHOAQEiHwABIpwHAAEuAQACAhwAAbMHAh0BHBwAARwBAAGzBx8AASKbzwEA")
          }]),
          ruinStoneSmall5: bm("ruinStoneSmall5", {
            x: 13,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMCAQAEAhUAAbMHAhUDDwMVAQ8BswcUAAHdAQEdAwABDwMAAc0BAQABHRQAAd0BAYEBBAABFQQAAR0UAAHdAQGBAQUAARUDAAGIARQAAd0BAYgBBgABDwIAAYEBHQACDwGIAR8AAYEBlQYAAQIBAAQCAQACAgEAAQIUAAFkARwCFQMPAhUBDwEVARwVAAGBAQMAARUFAAGBARUAAeIHBAABDwQAAeIHFQABiAEFAAEPAwABiAEcAAEPAgABgQEcAAG9BwEVAQ8BgQEfAAGBAR8AAYEB9QUAAgIBAAICAwABAhcAAR0BDwEVBA8CFQEPAR0VAAEdCQABHRUAAeIHCQAB4gcVAAGBAQkAAR0fAAGBARsABBUBgQEfAAGIAZUGAAcCAQABAhcAAbMHAw8BFQHMAQEPARUBDwEVAbMHFQABgQEBpAEBAAHeAQEAAQkEAAEdFQAB4gcCAAHeAQEAAQkEAAHiBxUAAYEBAgAB3gEBAAEJBAABgQEYAAHeAQEAAQkEAAGBARgAAd4BAQ8CFQEPARUBDwGIAR8AAYEBHwABgQH2BQACAgEAAwIBAAECAQABAhUAAbMHAQ8BFQMPARUBAAEVAQ8BswcVAAEdAQAB3QECAAGgCAQAAYEBFQABgQEBAAHdAQIAAaAIBAABgQEVAAGBAQEAAd0BBwABiAEXAAHdAQcAAYgBFwAB3QEBDwEVBA8BAAGBARkAAdEMAQABzwEDAAGBAZUGAAMCAgAFAhYAAbMHAQ8DFQEPBBUBHBUAAYEBBAABoAgEAAGzBxUAAYEBCQABHRcAAd0BBwABiAEXAAHdAQcAAYEBFwAB3QEBDwIVAg8CAAGIAR8AAYEBHwABgQH1BQABAgIABAICAAECFgABiAEDFQIPARUBAAEVAQ8BHRUAAR0JAAGIARUAAR0JAAGzBx8AAR0YAAHcAQYAAYEBGAAB3AEGAAGIAR8AAYgBlgYAAwIBAAECAwACAhYAAw8BAAEJAwABFQGzBxoAAQkEAAGzBxoAAQkEAAEdHwABHR8AAYEBHwABgQEfAAGBAR8AAYEB9gUAAQIfAAEVBwABFQGzBx8AAR0fAAGIAR8AAYEBHwABgQEfAAGBAb8GAAECHwABgQEfAAGIAR8AAYEBnwcAAQIfAAEdHwABgQG0nwEA")
          }]),
          ruinStoneSmall6: bm("ruinStoneSmall6", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, cm.b)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEBHwABgQEcAAEYAhIBgQEeAAHOAQGHAbcGAAICAgABAgEAAQIBAAICFgABswcBhwECAAEaAxQBGgEdFwABhwEB2wEEAAGgCAEAAYcBFwABgQEB2wEGAAGIAR0AAb0HAQABgQEXAAGBAQIAARIBGAESARgBEgGHAdcGAAECAgADAgEAAgIWAAGzBwGIAQEAARoDFAHOAQEUAbMHHAAB2QEBCwHPAQGIARwAAdkBAQsBAAGGARcAAYEBBQABCwEAAYEBFwABiAECAAISAd4EAhIBhwEfAAGHAbYGAAoCFgABswcBhwEDFAEaAxQBswcBZBYAAYcBBQABoAgBAAGBARcAAYcBBwABgQEXAAGBAQcAAYEBFwABgQECAAEYAxIBGAGHAdgGAAcCGQABhwEBGgIUARoBFAGBAR8AAYEBHwABgQEfAAGBARkAAYcBAQABGAESAhgBgQEZAAGHAQIAAdEMAgABgQG6BgACAgEAAQIbAAGHAQGzBwEaARQBGgKzBx4AAYEBAYgBHgABgQEBhgEeAAKBARoAAYcBAhIBGAGBAQGIARoAAYcBAwABgQG9BgACAhwAAWQBswcBhwEBswcBAAFkHQABgQEeAAHiBwGIAR0AAYEBAeIHAYEBHQABgQEBiAEBgQH+BgAC3AEeAALcAR0AA9wBHQAD3AEdAAPcAdmuAQA=")
          }])
        };
        var Dm = Qm(4808);

        function um(mm, xm, Qm) {
          const am = new Ym.b;
          for (const Om of Qm) {
            const mm = am.get(Om.chunkX, Om.chunkY, Om.chunkZ);
            if (!(0, Xm.F)(mm)) throw new Error(`Duplicate chunk at ${Om.chunkX}, ${Om.chunkY}, ${Om.chunkZ}`);
            am.set(Om.chunkX, Om.chunkY, Om.chunkZ, Om.rle)
          }
          return new gm.e(mm, {
            x: 0,
            y: 0,
            z: 0
          }, xm, am)
        }
        const Pm = {
            dungeonDraugrLarge1: um("dungeonDraugrLarge1", {
              x: 21,
              y: 14,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, cm.b)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, cm.b)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABhwaAAgcGAAIHBgABBwCHQIcGAADfwIAAx0YAAN/AQAEHRgAA38CwgIDHRgAA38FHRkAARwBHx0ABB0cAAHCAgMdHgACHR8AAR0fAAEd3AQABhwaAAgcGAAIHBgACBwYAAJ/AR8DfwEfAR0YAAJ/AYEBA38BgQEBHRgAAn8BgQEDfwGBAQEdGAACfwEfA38BHwEdGAAHHxkAAn8BHwEdHAACfwGBAQEdHAACfwGBAQEdHAABfwG9BwEfAR0cAAMfAR3cBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/GQAHfwEdGAAHfwEdGAACfwEfAxwBHxkAA38BHRwAA38BHRwAAn8BvQcBHRwAAX8CvQcBHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/GQAHfxkAB38BHRgAAX8BvRMFfwEdGAABfwHJEwEfAQACHAEfAR0YAAN/AR0cAAN/AR0cAAN/AR0cAAJ/Ab0HAR0cAAIcAR8BHdwEAAccGQAIHBgACBwYAAccAR0YAAd/GQAHfwEdGAAHfwHCAhgAB38BHRgAAn8BHAMAAR8BHRgAA38dAAN/AR0cAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAHHAEdGAAHfwEdGAAHfwHCAhgAB38BwgIYAAd/GQACfwEcAwABHwEdGAADfx0AA38dAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAIHBgABn8BzgEBHRgAB38BwgIYAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfx0AA38BHRwAA38BHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfwEdHAADfwEdHAADfwEdHgABHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/AR0YAAd/GQACfwEfAQACHAEfGQADfwEdHAADfwEdHAADfwEdHAADfx8AAR/dBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/AR0YAAd/AR0YAAF/Ab0TBX8BwgIYAAF/AckTAR8DHAEfGQADfwHCAhwAA38BHRwAA38dAAN/HwABH90EAAccGQAIHBgACBwYAAgcGAAHfxkAB38ZAAd/AR0YAAd/AcICGAACfwEfAxwBHxkAA38BwgIcAAN/AcICHAADfx0AA38eAAEcAR/dBAAGHBoACBwYAAgcGAAIHBgAAn8BHwN/AR8ZAAJ/AYEBA38BgQEZAAJ/AYEBA38BgQEBHRgAAn8BHwN/AR8BHRgABx8ZAAJ/AR8BHRwAAn8BgQEBHRwAAn8BgQEBHRwAAn8BHx0AAx/dBAAGHBoACBwYAAgcGAAIHBgAA38BAALCAgEdGQADfwEAAR0BwgICHRgAA38FHRgAA38CHRwAARwBHz0AAR0CAAEdHAAEHRwAAR0BwgICHRwABB3cBAAGHBoABxwZAAgcGAAIHBgAA38dAAN/AR0cAAN/AR0cAAN/AR0cAAIcAR/9BQAFHBsABxwZAAgcGAAIHBgAA38BHRwAA38BHRwAA38BwgIcAAN/AcICHAACHAEf/QUAAhweAAYcGgAIHBgACBwYAAJ/AR8BHRwAAn8BgQEBHRwAAX8BvQcBgQEBHRwAAr0HAR8BHRwAAx+dBgAEHBwABxwZAAEcAx0EHBgAAsICAh0cAAEdAcICAh0cAAEdAgABHbxeAA==")
            }]),
            dungeonDraugrMedium1: um("dungeonDraugrMedium1", {
              x: 27,
              y: 14,
              z: 27
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, cm.b)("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")
            }]),
            dungeonDraugrSmall1: um("dungeonDraugrSmall1", {
              x: 11,
              y: 7,
              z: 11
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, cm.b)("AgAGHBoAAsICBgABHRYAAh0CwgICAAIdAQABHRUABR0BAAMdFwADHQMAAh0BwgIBHRYAAR0FAAEdAsICAR0dAAMdtwYACRwXAAEfB38BHwEdFQABHQGBAQd/AYEBAR0VAAEdAYEBB38BgQEBHRUAAR0BgQEHfwGBAQEdFQABHQGBAQd/AYEBFgABHQUfAhwCHwEdtgYACRwBHRYACX8BHRUAAR0JfwEdFQABHQG9Bwh/AcICFQABHQG9Bwh/AR0VAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYAChwBHRYACX8BHRUAAcICCX8BHRUAAcICCX8BwgIVAAEdAb0HCH8BwgIVAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYABBwDHwMcAR0WAAl/AR0WAAl/FgABwgIJfxYAAR0JfwHCAhYACX8BHRYAAR8BHAYAAR8BHbUGAAQcAx8EHBYABH8B0QwEfxcACX8XAAl/FwAJfxcACX8XAAEfBwABHLYGAAQcAx8EHBUAAR0JfwEdFQABHQl/AR0WAAl/FwAJfxcACX8XAAEfBgACHLYGAAEdCRwBHRUAAR0BzAEIfwHCAhUAAR0JfwEdFQABHQl/FwAJfwEdFgAJfwEdFgABHAQAAxwBHwEdtgYACRwBHRUAAcICCX8BwgIVAAEdCX8WAAEdCX8XAAh/Ab0HAR0WAAl/AR0WAAEfAwAEHAEfAR22BgAJHBYAAR0BHwd/AR8WAAEdAYEBB38BgQEXAAGBAQd/AYEBFwABgQEHfwGBARYAAR0BgQEHfwGBAQEdFQABHQYfARwCHwEdtwYAAx0DHBgABR0FAAEdFQADHQLCAgIAAh0ZAALCAgIABB0cAAIdAcICAR0WAAEdBQABHQLCAhcAAh0FAAMdtq4BAA==")
            }]),
            dungeonMagmaLarge1: um("dungeonMagmaLarge1", {
              x: 40,
              y: 23,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, cm.b)("RQAbHAIAHhwCAB4cAQAfHOYGABocBAAcHAIAXhw2AAJ/GgAHfxcACX8XAAl/GAAIfxgAB38aAAR/7QQAHRwBAB8cAQBfHDYABH8YAAh/EwAOfxEAD38RAA9/EQAPfxIADX8TAA1/FAALfxcAA38CAAJ/8AMAGRwCAB4cAQB/HDUAB38XAAp/DgASfw0AFH8MABR/CwAVfwsAFX8LABR/DQATfw0ACX8CAAd/DwAHfwYAA38RAAR/tQMAGxwCAB4cAQB/HBMAAxwHAAF/FQADHAl/FAADHAl/CQALfwMcCn8HAAx/AxwKfwcADH8CHAt/BwAMfwIAC38HAAx/AgALfwcADH8CAAp/CAAMfwMACX8JAAt/AwAJfwkACn8FAAd/CwAIfwkAA38OAAN/lgMAHBwBAB8cAQB/HBIABBwGAAR/EgAEHAEACX8SAAQcCn8HAAt/BBwKfwcAC38EHAp/BgANfwMcCn8GAA1/AhwBAAp/BgANfwMACn8GAAx/BAAKfwYADH8EAAp/BgAMfwUACX8HAAt/BQAJfwcACn8HAAd/CQAIfwgABn+GAwAcHAEAnwEcEgAEHAUABX8SAAQcAQAJfxIABBwKfwYADH8EHAp/BgAMfwQcCn8GAAx/BBwKfwYADH8BAAIcAQAKfwYADH8EAAp/BgAMfwQACn8GAAx/BAAKfwYADH8FAAl/BgALfwYACX8GAAt/BgAJfwYAC38HAAh/CgAEfwwAA3/mAgAdHAEAnwEcEgAEHAMAB38SAAQcCn8SAAQcCn8GAAx/BBwKfwYADH8DHAt/BgAMfwMcC38FAA1/AQACHAt/BQANfwQACn8FAA1/BAAKfwUADX8EAAp/BQANfwQACn8GAAt/BgAJfwYAC38GAAl/BgALfwcACH8IAAd/CgAGf+QCAB0cAQBNHALXAwgcAtcDExwE1wMGHATXAyUcFgAKfxYACn8VAAt/BQAbfwUAG38FABt/BQAbfwUAG38FAA5/AgALfwUADX8DAAt/BQANfwQACn8FAA1/BAAKfwUADH8GAAl/BgALfwYACX8HAAh/CQAIf+MCAB0cAQAsHAXXAwUcBdcDEBwC1wMC0wsD1wMDHALXAwLTCwPXAw4cAtcDBNMLBtcDBNMLAtcDEBwE1wMGHATXAwUcDQAEfwQAC38NAAV/AgAMfwwAFH8EABx/BAAcfwQAHH8EABx/BAAcfwQAHH8EABx/BQAbfwUAG38FAA5/AgALfwUADX8EAAp/BwAJfwgACH8LAAN/1QIAHRwBAAwcBdcDBRwF1wMPHALXAwXTCwLXAwIcAdcDBdMLAdcDDRwC1wMH0wsD1wMH0wsB1wMMHAHXAxLTCwHXAw0cEtcDAxwLABV/CwAVfwsAFX8EABx/AwAdfwMAHX8DAB1/AwAdfwMAHX8EABx/BAAcfwQAHH8FABt/BQAbfwYADn8DAAl/CgAFfwsAA3/GAgAdHAEAChwE1wMCAAPXAwMcBtcDDRwB1wMJ0wsD1wMG0wsB1wMLHAHXAxPTCwHXAwscAdcDFNMLAdcDCxwU1wMCHAoAFn8KABZ/CgAWfwMAHX8DAB1/AgAefwIAHn8DAB1/AwAdfwMAHX8DAB1/BAAcfwQAHH8FABt/BgAafwoABn8JAAV/xQIAHRwBAAkcBNcDAQAB0QMCAAvXAwwcAdcDE9MLAdcDCxwB1wMU0wsB1wMKHAHXAxTTCwHXAwscB9cDAtMLBNcDAtMLBdcDAhwKAAJ/AdEMDn8B0QwEfwoAFn8KABZ/AwAdfwIAHn8CAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwUAG38GABp/CgAIfwUAB3/FAgAKHAXXAwQcBNcDBhwBAAkcA9cDBdMLBNcDBNMLBNcDCxwB1wMU0wsB1wMKHAHXAxTTCwHXAwocAdcDFdMLAdcDChwI1wMB0wsE1wMB0wsH1wMBHAoAFn8JABd/CQAXfwIAHn8CAB5/AgAefwIAHn8CAB5/AgAefwIAHn8DAB1/AwAdfwMAHX8FABt/BwAZfwoAFH/FAgAJHA/XAwUcAQAJHALXAw/TCwEAAtcDCxwB1wMU0wsB1wMJHAHXAxbTCwHXAwgcAdcDFtMLAdcDCRwG1wMB0wsC1wMD0wsC1wMB0wsH1wMBHAkAF38JABd/CQAXfwIAHn8CAB5/AgAefwIAHn8CAB5/AgAefwIAHn8DAB1/AwAdfwMAHX8FABt/BwAZfwsAEn/GAgAJHAvXAwEAA9cDBRwBAAgcA9cDD9MLAdEDAQAB1wMKHAHXAxXTCwHXAwkcAdcDFtMLAdcDCBwB1wMW0wsB1wMJHAbXAwnTCwPXAwHTCwPXAwEcCQAXfwkAF38JABd/AgAefwEAH38BAB9/AQAffwIAHn8CAB5/AgAefwIAHn8DAB1/BAAcfwYAGn8JABd/DAARfxQABX+tAgAJHAXXAwEABNcDAQABLQPXAwUcAQAJHALXAw/TCwEAAtcDCxwB1wMU0wsB1wMJHAHXAxXTCwHXAwkcAdcDFtMLAdcDCRwD1wMB0wsC1wMN0wsD1wMBHAkAF38JABd/CQAXfwEAH38BAB9/AQAffwEAH38BAB9/AgAefwIAHn8CAB5/AwAdfwYAGn8IABh/CwAUfw0AEH8UAAd/rAIAChwD1wMBAAEtBNcDAgAD1wMFHAEACRwD1wMO0wsD1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHALXAwbTCwPXAwTTCwLXAwHTCwLXAwIcCgAWfwkAF38JABd/AQAffwEAH38BAB9/AQAffwEAH38CAB5/AgAefwIAA38CABl/CAAYfwkAF38JABZ/DAAUfw4ADn8VAAh/qwIAChwD1wMBLQEABdcDAQAD1wMFHAEAChwC1wMO0wsC1wMNHAHXAxLTCwHXAwscAdcDFNMLAdcDChwB1wMU0wsB1wMLHATXAwTTCwTXAwPTCwXXAwIcBAAEHAIAFX8FAAQcAgAVfwUABBwBABd/AQADfwQcGH8BAAN/AxwZfwEABH8CHBl/AQAEfwIAGX8BAAR/AwAYfwIAA38DABh/AgACfwQAF38KABZ/CgAWfwoAFn8LABV/DAATfw8ADn8UAAl/qwIAChwD1wMBAArXAwUcAQAKHALXAw7TCwLXAw0cAdcDEtMLAdcDDBwB1wMT0wsB1wMKHAHXAxTTCwHXAwscBNcDA9MLBdcDA9MLBdcDAhwEAAQcAgAKfwHMAQl/BgAEHAIAFX8FAAQcAQAWfwIAA38EHBh/AQADfwQcGH8BAAN/BBwYfwEAA38BAAMcGH8BAAN/BAAYfwIAAn8FABZ/AwACfwUAFn8KABZ/CgAWfwsAFH8MABR/DQATfw8ADn8UAAl/qwIAChwO1wMFHAEAChwC1wMO0wsC1wMNHAHXAxLTCwHXAwwcAdcDE9MLAdcDChwB1wMU0wsB1wMLHATXAwPTCwXXAwXTCwPXAwIcBAAEHAIACH8BzgELfwYABBwBABV/BgAEHAEAFn8CAAN/BBwYfwEAA38EHBh/AQADfwQcGH8BAAN/AQADHBh/AgABfwUAGH8JABZ/CgAWfwoAFn8KABZ/CwAUfwwAFH8NABJ/EAAOfxUACX+qAgAKHA7XAwUcAQAKHALXAw7TCwLXAw0cAdcDEtMLAdcDDBwB1wMT0wsB1wMKHAHXAxTTCwHXAwscAtcDBdMLBNcDBdMLBNcDAhwEAAQcAQAVfwYABBwBABV/BgAEHBd/AgAEfwMcGH8BAAR/AxwYfwEABX8CHBh/AQAFfwIAGH8CAAR/AgAYfwIAA38DABh/CQAXfwkAFn8KABZ/CgAWfwsAFH8NABJ/EAAOfxUACX+qAgAJHArXAwEAAS0D1wMFHAEAChwB1wMP0wsD1wMMHAHXAxPTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHAXXAwPTCwPXAwXTCwTXAwIcCAAWfwgAGX8EABx/AgAffwEAH38BAB9/AQAffwIAHn8CAB5/AwAdfwQAAn8CABh/CQAXfwkAFn8KABZ/DAASfxAADn8VAAh/qwIACRwC1wMBAAfXAwItAQAD1wMEHAEACRwC1wMQ0wsC1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDCRwB1wMW0wsB1wMJHAbXAw3TCwPXAwEcBwAYfwYAGn8CAB5/AgAffwEAH38BAB9/AQAffwIAHn8CAB5/AwAdfwQAHH8EABx/BQAbfwcAGX8KABN/DwAQfxUAB3+rAgAJHALXAwEtB9cDAQAF1wMEHAEACRwC1wMQ0wsBAAHXAwscAdcDFNMLAdcDCRwB1wMW0wsB1wMIHAHXAxbTCwHXAwkcBNcDDNMLAtcDAdMLA9cDARwGABl/BQAbfwIAHn8CAB9/AQAffwEAH38CAB5/AgAefwIAHn8DAB1/AwAdfwQAHH8EABx/BQAbfwcAGH8MABF/FgAFf6wCAAkcENcDBBwBAAkcAdcDAQAQ0wsB0QMB1wMLHAHXAxTTCwHXAwkcAdcDFtMLAdcDCBwB1wMW0wsB1wMJHATXAwHTCwPXAwHTCwLXAwLTCwLXAwHTCwbXAwEcBgAZfwMAHX8CAB5/AgAffwEAH38BAB9/AgAefwIAHn8CAB5/AwAdfwMAHX8EABx/BAAcfwUAG38GABp/CwASf8YCAAkcAQAO1wMFHAEACRwB1wMB0QMP0wsB0QMBAAHXAwscAdcDFNMLAdcDChwB1wMU0wsB1wMJHAHXAxXTCwHXAwocCNcDAdMLA9cDAdMLAtcDAdMLBdcDAhwFABl/BAAdfwMAHX8CAB9/AQAffwIAHn8CAB5/AgAefwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwYAGn8KABR/xQIAChwG1wMDHATXAwYcAQAJHAHXAwEAAdEDBtMLA9cDBNMLAdcDAQAC1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHAbXAwPTCwLXAwHTCwjXAwIcAwAJfwHRDA5/AdEMAn8EABx/BAAcfwQAHn8CAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BgAafwoAB38FAAh/xQIADBwC1wMPHAEAChwB1wMCAAHXAwLTCwzXAw0cAdcDEtMLAdcDCxwB1wMT0wsB1wMLHAHXAxTTCwHXAwscFNcDAhwDABt/BAAcfwQAHH8EAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BQAbfwYAGn8KAAV/CQAGf8UCAB0cAQALHAbXAwUcBdcDDxwB1wMG0wsF1wMF0wsB1wMNHALXAwfTCwPXAwfTCwHXAwwcAdcDEtMLAdcDDRwS1wMDHAMAGn8GABp/BgAafwUAHn8CAB5/AwAdfwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwQAHH8FABt/BgALfwMADH8LAAN/CwAFf8UCAB0cAQANHALXAxwcAtcDAtMLAtcDBRwF1wMQHAHXAwTTCwLXAwMcAtcDA9MLAtcDDhwC1wME0wsG1wME0wsC1wMQHATXAwYcBNcDBRwEAA9/BAAEfwkAEH8CAAV/CAAZfwcAHX8DAB1/AwAdfwMAHX8EABx/BAAcfwQAHH8EABx/BAAcfwUADn8CAAt/BQANfwQACn8GAAp/CAAIfxoAA3/GAgAdHAEALRwC1wMdHATXAwccA9cDEhwF1wMFHATXAyUcBQANfxIADn8SAA9/EQAcfwQAHH8EABx/BAAcfwQAHH8EAA9/AgALfwQAD38DAAp/BQANfwQACn8FAA1/BAAKfwUADH8GAAl/BQAMfwYACX8HAAl/CQAHf+ACAA==")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, cm.b)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, cm.b)("AwAdHAEAnwEcBQAJfwQABBwPAA1/BBwPAA1/BBwPAA1/BBwKfwQAD38DHAp/BAAPfwMcCn8EAA9/AhwBAAp/BQANfwQACn8FAA1/BAAKfwUADX8EAAp/BQANfwQACn8GAAt/BgAJfwYAC38GAAl/BgAKfwcACX8JAAZ/CgAHf+QCABwcAQCfARwGAAF/Ac8BBX8FAAQcDwANfwQcDwANfwQcDwANfwQcCn8FAA1/BBwKfwUADX8EHAp/BQANfwEAAhwBAAp/BQANfwQACn8FAA1/BAAKfwYADH8EAAp/BgALfwUACn8GAAt/BgAJfwcACn8GAAl/CAAIfwcACX8LAAN/DAAEf+YCABwcAgCeARwIAAN/BwAEHBEAC38EHBAADH8EHBAADH8EHAp/BgAMfwQcCn8GAAx/AxwLfwYADH8BAAIcC38HAAt/AwALfwcAC38EAAp/BwALfwQACn8IAAl/BQAKfwgACX8FAAp/CQAHfwcACX8KAAZ/CAAIf4UDABscAgAeHAEAfxwSAAQcEwAHfwIABBwTAAl/BBwSAAp/AxwLfwgACn8DHAt/CAALfwIcC38IAAt/AgALfwgAC38CAAt/CQAKfwIAC38JAAl/AwALfwkACX8DAAt/CgAHfwUACn8LAAN/CQAIfxsAA3+KAwAZHAIAHhwCAH4cLAADfxwACX8XABN/DAAUfwwAFH8MABV/CwAVfwwAFH8MABN/DgAHfwIACX8PAAN/BgAHfxsABH/HAwAdHAIAfhwuAAF/HwAFfxoADn8SAA9/EQAPfxEAD38SAA1/EwANfxQAC38XAAJ/AgADf40EABscAgAeHAIAHhwBAD8cTwAEfxwACX8XAAl/FwAIfxkAB38bAAR/kAUAGhwDAB0cAQAfHAEAHxzAxgEA")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, cm.b)("BRwbAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AA38dAAN/HQADfx0AA38dAAN/HQACfx4AAn8eAAJ/ngMABBwcAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/ngMABBwcAAccGQAHHBkACBwYAAgcGAAIHHgAAX8fAAF/HwACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgABfx8AAX+/AwADHB0ABhwaAAccGQAIHBgACBwYAAgceAABfx8AAX8fAAF/HwABfx8AAX8fAAF/HwABf58EAAEcHwAGHBoABxwZAAgcGAAIHBgACBz4BgAFHBsABxwZAAccGQAIHBgACBz4BgACHB4ABBwcAAYcGgAIHBgACByYBwADHB0ABhwaAAYcGgAHHNnGAQA=")
            }])
          },
          tm = {
            treeMapleLarge1: {
              schematic: ym.treeMapleLarge1,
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
              schematic: ym.treeMapleLarge2,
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
              schematic: ym.treeSpectralLarge1,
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
              schematic: ym.treeSpectralLarge2,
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
              schematic: ym.treePineLarge1,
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
              schematic: ym.treePineLarge2,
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
              schematic: ym.treeJungleLarge1,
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
              schematic: ym.treeJungleLarge2,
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
              schematic: ym.treePalmLarge1,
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
              schematic: ym.treePalmLarge2,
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
              schematic: Fm.rockSnowLarge1,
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
              schematic: Fm.rockSnowLarge2,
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
              schematic: Fm.rockSnowLarge3,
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
              schematic: Fm.rockJungleLarge1,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 4,
                localZ: 13,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 16,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 22,
                localY: 4,
                localZ: 9,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge2: {
              schematic: Fm.rockJungleLarge2,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge3: {
              schematic: Fm.rockJungleLarge3,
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
              schematic: Fm.rockJungleLarge4,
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
              schematic: Fm.rockJungleLarge5,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge6: {
              schematic: Fm.rockJungleLarge6,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            ruinSnowSmall1: {
              schematic: Vm.ruinSnowSmall1,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 6,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 2,
                localZ: 6,
                mobTypeDistribution: new Dm.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall2: {
              schematic: Vm.ruinSnowSmall2,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 9,
                localZ: 8,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 2,
                localY: 4,
                localZ: 8,
                mobTypeDistribution: new Dm.f([{
                  value: "Frost Golem",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall3: {
              schematic: Vm.ruinSnowSmall3,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 10,
                localY: 7,
                localZ: 5,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 2,
                localZ: 5,
                mobTypeDistribution: new Dm.f([{
                  value: "Frost Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall4: {
              schematic: Vm.ruinSnowSmall4,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new Dm.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium1: {
              schematic: Vm.ruinSnowMedium1,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 4,
                localZ: 21,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 6,
                localZ: 8,
                mobTypeDistribution: new Dm.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium2: {
              schematic: Vm.ruinSnowMedium2,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 6,
                localZ: 3,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 6,
                localZ: 13,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 15,
                localY: 2,
                localZ: 8,
                mobTypeDistribution: new Dm.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge1: {
              schematic: Vm.ruinSnowLarge1,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 21,
                localY: 20,
                localZ: 27,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 21,
                localY: 20,
                localZ: 14,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge2: {
              schematic: Vm.ruinSnowLarge2,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 27,
                localZ: 2,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 16,
                localY: 25,
                localZ: 9,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall1: {
              schematic: Vm.ruinStoneSmall1,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 0,
                localZ: 4,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 6,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall2: {
              schematic: Vm.ruinStoneSmall2,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 1,
                localZ: 4,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 6,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall3: {
              schematic: Vm.ruinStoneSmall3,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 0,
                localZ: 4,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 1,
                localZ: 4,
                mobTypeDistribution: new Dm.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall4: {
              schematic: Vm.ruinStoneSmall4,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 0,
                localZ: 1,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 1,
                localY: 2,
                localZ: 2,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall5: {
              schematic: Vm.ruinStoneSmall5,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 7,
                localZ: 7,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 6,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 7,
                localZ: 5,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall6: {
              schematic: Vm.ruinStoneSmall6,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 8,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 7,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium1: {
              schematic: Vm.ruinStoneMedium1,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 2,
                localZ: 5,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 9,
                localZ: 13,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium2: {
              schematic: Vm.ruinStoneMedium2,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 16,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 0,
                localZ: 9,
                mobTypeDistribution: new Dm.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 7,
                localZ: 10,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium3: {
              schematic: Vm.ruinStoneMedium3,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 5,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 6,
                localZ: 25,
                mobTypeDistribution: new Dm.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium4: {
              schematic: Vm.ruinStoneMedium4,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }])
              }, {
                localX: 3,
                localY: 1,
                localZ: 10,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 6,
                localZ: 19,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium5: {
              schematic: Vm.ruinStoneMedium5,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 4,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium6: {
              schematic: Vm.ruinStoneMedium6,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 3,
                localZ: 20,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 12,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 9,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 16,
                mobTypeDistribution: new Dm.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium7: {
              schematic: Vm.ruinStoneMedium7,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 18,
                localZ: 9,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 5,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium8: {
              schematic: Vm.ruinStoneMedium8,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 6,
                localY: 14,
                localZ: 4,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 2,
                localZ: 2,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.RARE,
                  weight: 1
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new Dm.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium9: {
              schematic: Vm.ruinStoneMedium9,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 2,
                localZ: 11,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 1,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 2,
                localZ: 3,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 2,
                localZ: 9,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium10: {
              schematic: Vm.ruinStoneMedium10,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 11,
                localZ: 13,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 23,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 19,
                localZ: 23,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.RARE,
                  weight: 1
                }, {
                  value: Xm.c.EPIC,
                  weight: 2
                }, {
                  value: Xm.c.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 15,
                localZ: 23,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 20,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 3,
                localZ: 2,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium11: {
              schematic: Vm.ruinStoneMedium11,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 11,
                localZ: 14,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 14,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 16,
                localZ: 15,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 1,
                localZ: 14,
                mobTypeDistribution: new Dm.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge1: {
              schematic: Vm.ruinStoneLarge1,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 13,
                localZ: 11,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 22,
                localZ: 19,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.RARE,
                  weight: 1
                }, {
                  value: Xm.c.EPIC,
                  weight: 2
                }, {
                  value: Xm.c.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 18,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.RARE,
                  weight: 1
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 22,
                localZ: 17,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 14,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 16,
                localZ: 14,
                mobTypeDistribution: new Dm.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge2: {
              schematic: Vm.ruinStoneLarge2,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 13,
                localZ: 21,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 22,
                localZ: 22,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 23,
                localZ: 30,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 20,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.EPIC,
                  weight: 1
                }, {
                  value: Xm.c.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 11,
                localZ: 26,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.RARE,
                  weight: 1
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 25,
                localZ: 26,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 16,
                localZ: 24,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 2,
                localZ: 26,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 7,
                localZ: 8,
                mobTypeDistribution: new Dm.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge3: {
              schematic: Vm.ruinStoneLarge3,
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
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 24,
                localZ: 31,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.EPIC,
                  weight: 1
                }, {
                  value: Xm.c.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 13,
                localZ: 5,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 15,
                localZ: 20,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 1,
                localZ: 22,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 32,
                localY: 2,
                localZ: 23,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 17,
                localY: 2,
                localZ: 13,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 30,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 15,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 25,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 24,
                localZ: 31,
                mobTypeDistribution: new Dm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrSmall1: {
              schematic: Pm.dungeonDraugrSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                Zx: -15,
                Ax: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 1,
                localZ: 1,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.COMMON,
                  weight: 1
                }, {
                  value: Xm.c.UNCOMMON,
                  weight: 2
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new Dm.f([{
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
              schematic: Pm.dungeonDraugrMedium1,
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
                Zx: -40,
                Ax: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 1,
                localZ: 8,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 1,
                localZ: 18,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 13,
                localY: 1,
                localZ: 13,
                mobTypeDistribution: new Dm.f([{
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
              schematic: Pm.dungeonDraugrLarge1,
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
                Zx: -60,
                Ax: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 4,
                localZ: 30,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }, {
                  value: Xm.c.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 1,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }, {
                  value: Xm.c.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 4,
                localZ: 9,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 38,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 2
                }, {
                  value: Xm.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 10,
                localY: 4,
                localZ: 9,
                mobTypeDistribution: new Dm.f([{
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
                mobTypeDistribution: new Dm.f([{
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
              schematic: Pm.dungeonMagmaLarge1,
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
                Zx: -70,
                Ax: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 6,
                localZ: 32,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 33,
                localY: 6,
                localZ: 7,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.UNCOMMON,
                  weight: 1
                }, {
                  value: Xm.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 6,
                localZ: 20,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.EPIC,
                  weight: 2
                }, {
                  value: Xm.c.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 6,
                localZ: 18,
                qualityDistribution: new Dm.f([{
                  value: Xm.c.EPIC,
                  weight: 2
                }, {
                  value: Xm.c.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 12,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new Dm.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new Dm.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new Dm.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new Dm.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }]
            }
          },
          Jm = [{
            Dx: "ruinStoneSmall1",
            frequency: .15
          }, {
            Dx: "ruinStoneSmall2",
            frequency: .15
          }, {
            Dx: "ruinStoneSmall3",
            frequency: .15
          }, {
            Dx: "ruinStoneSmall4",
            frequency: .15
          }, {
            Dx: "ruinStoneMedium1",
            frequency: .15
          }, {
            Dx: "ruinStoneSmall5",
            frequency: .15
          }, {
            Dx: "ruinStoneSmall6",
            frequency: .15
          }, {
            Dx: "ruinStoneMedium2",
            frequency: .15
          }, {
            Dx: "ruinStoneMedium3",
            frequency: .15
          }, {
            Dx: "ruinStoneMedium4",
            frequency: .15
          }, {
            Dx: "ruinStoneMedium5",
            frequency: .15
          }, {
            Dx: "ruinStoneMedium6",
            frequency: .15
          }, {
            Dx: "ruinStoneMedium7",
            frequency: .15
          }, {
            Dx: "ruinStoneMedium8",
            frequency: .15
          }, {
            Dx: "ruinStoneMedium9",
            frequency: .15
          }, {
            Dx: "ruinStoneMedium10",
            frequency: .15
          }, {
            Dx: "ruinStoneMedium11",
            frequency: .15
          }, {
            Dx: "ruinStoneLarge1",
            frequency: .15
          }, {
            Dx: "ruinStoneLarge2",
            frequency: .15
          }, {
            Dx: "ruinStoneLarge3",
            frequency: .15
          }],
          Am = [{
            Dx: "treeMapleLarge1",
            frequency: 1
          }, {
            Dx: "treeMapleLarge2",
            frequency: 1.5
          }],
          Zm = {
            ruins: [{
              Dx: "ruinStoneSmall1",
              frequency: .3
            }, {
              Dx: "ruinStoneSmall2",
              frequency: .3
            }, {
              Dx: "ruinStoneSmall3",
              frequency: .3
            }, {
              Dx: "ruinStoneSmall4",
              frequency: .3
            }, {
              Dx: "ruinStoneMedium1",
              frequency: .3
            }, {
              Dx: "ruinStoneSmall5",
              frequency: .3
            }, {
              Dx: "ruinStoneSmall6",
              frequency: .3
            }, {
              Dx: "ruinStoneMedium2",
              frequency: .3
            }, {
              Dx: "ruinStoneMedium3",
              frequency: .3
            }, {
              Dx: "ruinStoneMedium4",
              frequency: .3
            }, {
              Dx: "ruinStoneMedium5",
              frequency: .3
            }, {
              Dx: "ruinStoneMedium6",
              frequency: .3
            }, {
              Dx: "ruinStoneMedium7",
              frequency: .3
            }, {
              Dx: "ruinStoneMedium8",
              frequency: .3
            }, {
              Dx: "ruinStoneMedium9",
              frequency: .3
            }, {
              Dx: "ruinStoneMedium10",
              frequency: .3
            }, {
              Dx: "ruinStoneMedium11",
              frequency: .3
            }, {
              Dx: "ruinStoneLarge1",
              frequency: .3
            }, {
              Dx: "ruinStoneLarge2",
              frequency: .3
            }, {
              Dx: "ruinStoneLarge3",
              frequency: .3
            }],
            trees: [{
              Dx: "treeMapleLarge1",
              frequency: 2
            }, {
              Dx: "treeMapleLarge2",
              frequency: 3
            }]
          },
          km = {
            ruins: Zm.ruins,
            trees: [{
              Dx: "treePineLarge1",
              frequency: 5
            }, {
              Dx: "treePineLarge2",
              frequency: 5
            }]
          },
          om = [{
            Dx: "dungeonDraugrSmall1",
            frequency: 45
          }, {
            Dx: "dungeonDraugrMedium1",
            frequency: 10
          }, {
            Dx: "dungeonDraugrLarge1",
            frequency: 10
          }, {
            Dx: "dungeonMagmaLarge1",
            frequency: 25
          }],
          Sm = Jm.map((mm => {
            let {
              Dx: xm
            } = mm;
            return xm
          }));

        function Tm(mm) {
          for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
          return rm(mm, Qm.flat().map((mm => {
            let {
              Dx: xm,
              frequency: Qm
            } = mm;
            return {
              prefab: xm,
              frequency: Qm
            }
          })))
        }

        function rm(mm, xm) {
          let Qm = 0;
          for (const am of xm) Qm += am.frequency;
          if (Qm > 100) throw new Error(`Total frequency of prefabs exceeds 100: ${Qm}`);
          return {
            density: mm,
            frequencyParams: {
              noPrefabFrequency: 100 - Qm,
              prefabFrequencies: xm
            }
          }
        }
        class dm {
          constructor(mm, xm, Qm, am, Xm) {
            let {
              oreGenerator: Om
            } = Xm, gm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
            this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.vy = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightmapSimplex = void 0, this.worldGenerator = void 0, this.oreGenerator = void 0, this.floraGenerator = void 0, this.maxCactusHeight = 4, this.grassChance = .0225, this.tallGrassChance = .0025, this.cornChance = 0, this.spectralGrassChance = 0, this.pineGrassChance = 0, this.pineFernChance = 0, this.jungleTallGrassChance = 0, this.catnipChance = 0, this.autumnFernChance = 0, this.maxFloraHeight = this.maxCactusHeight, this.flowerPatchDistApart = 35, this.defaultFlowerInsidePatchSpawnChance = .5, this.defaultFlowerPatchRadius = 3, this.poppyChance = 100, this.daisyChance = 100, this.pinkTulipChance = 100, this.cactusChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.bluebellChance = 0, this.alliumChance = 0, this.fallenMapleLeavesChance = 0, this.fallenCherryLeavesChance = 0, this.melonChance = 0, this.watermelonChance = 0, this.pumpkinChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cottonChance = 0, this.chiliPepperChance = 0, this.lavaChiliPepperChance = 0, this.shadowRoseChance = 0, this.fallenPineConeChance = 0, this.mapleTreeChance = 1, this.pineTreeChance = 0, this.plumTreeChance = 0, this.cedarTreeChance = 0, this.aspenTreeChance = 0, this.jungleTreeChance = 0, this.palmTreeChance = 0, this.autumnMapleTreeChance = 0, this.pearTreeChance = 0, this.cherryTreeChance = 0, this.spectralTreeChance = 0, this.mangoTreeChance = 0, this.autumnAspenTreeChance = 0, this.deadTreeChance = 0, this.fallenLogChance = 0, this.waterKept = 1, this.strataDepth = 0, this.maxSurfacePrefabRelief = null, this.key = "base", this.seed = void 0, this.tags = [], this.totalTreeChance = void 0, this.treeChances = void 0, this.prefabDataPerType = void 0, this.vy = mm, this.blockMetadata = xm, this.seed = am, this.topsoilBlockType = xm["Grass Block"].id, this.lowsoilBlockType = xm.Dirt.id, this.topwaterBlockType = xm.Water.id, this.worldGenerator = Qm, this.oreGenerator = Om;
            const Ym = Math.ceil(Qm.prefabSize / 2),
              cm = {
                [nm.k.SURFACE]: gm,
                [nm.k.UNDERGROUND]: Tm(nm.i.MEDIUM, om)
              };
            this.prefabDataPerType = Object.fromEntries(Object.values(nm.k).filter((mm => Number.isInteger(mm))).map((mm => Number(mm))).map((mm => {
              const xm = cm[mm];
              if (!xm || 0 === xm.frequencyParams.prefabFrequencies.length) return [mm, null];
              const {
                density: am,
                frequencyParams: Xm
              } = xm;
              return [mm, {
                density: am,
                distribution: new Dm.f([...Xm.noPrefabFrequency > 0 ? [{
                  weight: Xm.noPrefabFrequency,
                  value: null
                }] : [], ...Xm.prefabFrequencies.map((mm => {
                  let {
                    prefab: xm,
                    frequency: am
                  } = mm;
                  const Xm = "string" === typeof xm ? {
                      ...tm[xm],
                      name: xm
                    } : xm,
                    Om = Xm.name;
                  if ("string" !== typeof xm && Object.hasOwn(tm, Om)) throw new Error(`Prefab definition "${Om}" has a built-in prefab's name`);
                  const nm = Math.floor(Math.sqrt(Xm.clearingRadiusSquared));
                  if (nm > Ym) throw new Error(`Prefab ${Om} has clearing radius ${nm} which is greater than the world generator's prefab radius ${Ym}`);
                  if (Xm.groundingRadius > Qm.maxPrefabGroundingRadius) throw new Error(`Prefab ${Om} has grounding radius ${Xm.groundingRadius} which is greater than the world generator's max prefab grounding radius of ${Qm.maxPrefabGroundingRadius}`);
                  if ("centre" !== Xm.groundingPoints && 0 === Xm.groundingPoints.length) throw new Error(`Prefab ${Om} has no grounding points`);
                  const gm = Xm.schematic.dimensions;
                  if (gm.x > Qm.prefabSize || gm.y > Qm.prefabSize || gm.z > Qm.prefabSize) throw new Error(`Prefab ${Om} has dimensions ${JSON.stringify(gm)} which are too large for the world generator's prefab size of ${Qm.prefabSize}`);
                  return {
                    weight: am,
                    value: {
                      ...Xm,
                      dimensionX: gm.x,
                      dimensionY: gm.y,
                      dimensionZ: gm.z
                    }
                  }
                }))])
              }]
            })))
          }
          init() {
            this.floraGenerator = new Om.d(this.blockMetadata, this.vy, `${this.seed}flora`, this.grassChance, this.tallGrassChance, this.cornChance, this.spectralGrassChance, this.pineGrassChance, this.pineFernChance, this.jungleTallGrassChance, this.catnipChance, this.autumnFernChance, {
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
              treeType: Xm.m.Maple,
              chance: this.mapleTreeChance
            }, {
              treeType: Xm.m.Pine,
              chance: this.pineTreeChance
            }, {
              treeType: Xm.m.Plum,
              chance: this.plumTreeChance
            }, {
              treeType: Xm.m.Cedar,
              chance: this.cedarTreeChance
            }, {
              treeType: Xm.m.Aspen,
              chance: this.aspenTreeChance
            }, {
              treeType: Xm.m.Jungle,
              chance: this.jungleTreeChance
            }, {
              treeType: Xm.m.Palm,
              chance: this.palmTreeChance
            }, {
              treeType: Xm.m.AutumnMaple,
              chance: this.autumnMapleTreeChance
            }, {
              treeType: Xm.m.Pear,
              chance: this.pearTreeChance
            }, {
              treeType: Xm.m.Cherry,
              chance: this.cherryTreeChance
            }, {
              treeType: Xm.m.Spectral,
              chance: this.spectralTreeChance
            }, {
              treeType: Xm.m.Mango,
              chance: this.mangoTreeChance
            }, {
              treeType: Xm.m.AutumnAspen,
              chance: this.autumnAspenTreeChance
            }, {
              treeType: Xm.m.Dead,
              chance: this.deadTreeChance
            }, {
              treeType: Xm.m.FallenLog,
              chance: this.fallenLogChance
            }], this.totalTreeChance = 0;
            for (const {
                chance: mm
              }
              of this.treeChances) this.totalTreeChance += mm
          }
          xzId(mm, xm) {
            return `${mm}|${xm}`
          }
          getHeightmapVal(mm, xm) {
            return this.offsettedHeight + this._heightmapSimplex.getOctaves(mm, xm)
          }
          carveGround(mm, xm, Qm) {
            return null
          }
          getTopsoilBlock(mm, xm, Qm) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(mm, xm, Qm, am) {
            return this.lowsoilBlockType
          }
          getStrataBlock(mm, xm, Qm, am) {
            return 0
          }
          wastelandTables() {
            return null
          }
          getDryBedBlock(mm, xm, Qm) {
            return this.getTopsoilBlock(mm, xm, Qm)
          }
          getTotalTreeChance() {
            return this.totalTreeChance
          }
          hasPrefabs(mm, xm) {
            const Qm = this.prefabDataPerType[mm];
            return null !== Qm && Qm.density === xm
          }
          canPlaceSurfacePrefab(mm, xm) {
            return !0
          }
          allowsPrefab(mm, xm, Qm, am, Xm) {
            return !0
          }
          getRandomPrefab(mm, xm, Qm) {
            const am = this.prefabDataPerType[xm];
            return null === am || am.density !== Qm ? null : am.distribution.sample(mm)
          }
        }
        class sm extends dm {
          constructor(mm, xm, Qm, Xm, Om) {
            super(mm, xm, Qm, `${Xm}Desert`, Om, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.treeMinDist = null, this.topsoilBlockType = xm.Sand.id, this.lowsoilBlockType = xm.Sand.id, this._heightmapSimplex = new am.g([{
              amplitude: 2,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${Xm}DesertBiomeHeightMap`)
          }
        }
        class Gm extends sm {
          constructor() {
            super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
          }
        }
        class fm extends sm {
          constructor(mm, xm, Qm, Om, gm) {
            super(mm, xm, Qm, Om, gm, Tm(nm.i.VERY_HIGH, [{
              Dx: "treePalmLarge1",
              frequency: 45
            }, {
              Dx: "treePalmLarge2",
              frequency: 45
            }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(Xm.b.OASIS), this._heightmapSimplex = new am.g([{
              amplitude: 1,
              frequency: 1 / 90
            }, {
              amplitude: .5,
              frequency: 1 / 35
            }], `${Om}OasisBiomeHeightMap`)
          }
          canPlaceSurfacePrefab(mm, xm) {
            return !(this.worldGenerator.getDistToLakeEdge(mm, xm, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
          }
        }
        class hm extends sm {
          constructor(mm, xm, Qm, am, Xm) {
            super(mm, xm, Qm, `${am}RedDesert`, Xm), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = xm["Red Sand"].id, this.lowsoilBlockType = xm["Red Sand"].id
          }
        }
        class Um extends dm {
          constructor(mm, xm, Qm, Om, gm) {
            super(mm, xm, Qm, `${Om}Plains`, gm, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Tm(nm.i.MEDIUM, Jm, Am)), this.key = "plains", this.grassChance = .162, this.tallGrassChance = .016, this.flowerPatchDistApart = 20, this.forgetMeNotChance = 100, this.whiteTulipChance = 100, this.orangeTulipChance = 100, this.redTulipChance = 100, this.dandelionChance = 100, this.alliumChance = 100, this.watermelonChance = 20, this.cottonChance = 30, this.tags.push(Xm.b.PLAINS), this.topsoilBlockType = xm["Grass Block"].id, this.lowsoilBlockType = xm.Dirt.id, this.treeMinDist = 75, this._heightmapSimplex = new am.g([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Om}PlainsBiomeHeightMap`)
          }
        }
        class Nm extends Um {
          constructor() {
            super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
          }
        }
        class wm extends Um {
          constructor(mm, xm, Qm, am, Xm) {
            super(mm, xm, Qm, am, Xm, Tm(nm.i.MEDIUM, [{
              Dx: "treeMapleLarge1",
              frequency: 6
            }, {
              Dx: "treeMapleLarge2",
              frequency: 9
            }])), this.key = "meadowPlains", this.grassChance = .12, this.tallGrassChance = .24, this.cornChance = 25e-5, this.flowerPatchDistApart = 5
          }
        }
        class Im extends Um {
          constructor(mm, xm, Qm, am, Xm) {
            super(mm, xm, Qm, am, Xm, Tm(nm.i.MEDIUM, Am)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 10, this.cottonChance = 0, this.topsoilBlockType = xm.Snow.id, this.topwaterBlockType = xm.Ice.id
          }
        }
        class Em extends dm {
          constructor(mm, xm, Qm, Xm, Om) {
            super(mm, xm, Qm, `${Xm}Forest`, Om, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Tm(nm.i.MEDIUM, Zm.ruins, Zm.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance = 8, this.brownMushroomChance = 8, this.fatRedMushroomChance = 8, this.fatBrownMushroomChance = 8, this.melonChance = 30, this.topsoilBlockType = xm["Grass Block"].id, this.lowsoilBlockType = xm.Dirt.id, this.treeMinDist = 6, this._heightmapSimplex = new am.g([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Xm}ForestBiomeHeightMap`)
          }
        }
        class Bm extends Em {
          constructor() {
            super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
          }
        }
        class pm extends Em {
          constructor() {
            super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
          }
        }
        class lm extends Em {
          constructor(mm, xm, Qm, am, Om) {
            super(mm, xm, Qm, am, Om, Tm(nm.i.MEDIUM, Zm.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autumnAspenTreeChance = 1, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.tags.push(Xm.b.AUTUMN)
          }
        }
        class Mm extends Em {
          constructor(mm, xm, Qm, am, Xm) {
            super(mm, xm, Qm, am, Xm, Tm(nm.i.HIGH, [{
              Dx: "treeJungleLarge1",
              frequency: 20
            }, {
              Dx: "treeJungleLarge2",
              frequency: 20
            }, {
              Dx: "rockJungleLarge1",
              frequency: 8
            }, {
              Dx: "rockJungleLarge2",
              frequency: 8
            }, {
              Dx: "rockJungleLarge3",
              frequency: 8
            }, {
              Dx: "rockJungleLarge4",
              frequency: 8
            }, {
              Dx: "rockJungleLarge5",
              frequency: 8
            }, {
              Dx: "rockJungleLarge6",
              frequency: 8
            }])), this.key = "jungleForest", this.minDistanceFromOrigin = 200, this.grassChance = .01, this.tallGrassChance = .02, this.jungleTallGrassChance = .04, this.catnipChance = .02, this.flowerPatchDistApart = 12, this.melonChance = 0, this.fatRedMushroomChance = 12, this.fatBrownMushroomChance = 12, this.aspenTreeChance = 0, this.mapleTreeChance = 0, this.jungleTreeChance = 10, this.palmTreeChance = 2, this.mangoTreeChance = 2, this.topsoilBlockType = xm["Jungle Grass Block"].id
          }
        }
        class im extends Em {
          constructor(mm, xm, Qm, am, Xm) {
            super(mm, xm, Qm, am, Xm, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Tm(nm.i.MEDIUM, km.ruins, km.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this.pineFernChance = .01, this.flowerPatchDistApart = 15, this.melonChance = 0, this.fallenPineConeChance = 250, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.pineTreeChance = 15, this.cedarTreeChance = 1, this.cranberryChance = 1, this.topsoilBlockType = xm["Pine Grass Block"].id
          }
        }
        class Wm extends im {
          constructor(mm, xm, Qm, am, Xm) {
            super(mm, xm, Qm, am, Xm), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChance = 10, this.fallenPineConeChance = 5, this.pineGrassChance = .004, this.pineFernChance = .001, this.topsoilBlockType = xm.Snow.id, this.topwaterBlockType = xm.Ice.id
          }
        }
        class jm extends Em {
          constructor(mm, xm, Qm, am, Xm) {
            super(mm, xm, Qm, `${am}Blue`, Xm), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class qm extends Em {
          constructor(mm, xm, Qm, am, Xm) {
            super(mm, xm, Qm, am, Xm, Tm(nm.i.MEDIUM, Zm.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadius = 10, this.fallenCherryLeavesChance = 500, this.melonChance = 0, this.poppyChance = 0, this.daisyChance = 50, this.pinkTulipChance = 150, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class zm extends dm {
          constructor(mm, xm, Qm, Xm, Om) {
            super(mm, xm, Qm, `${Xm}RollingHills`, Om), this.key = "rollingHills", this.riceChance = 30, this.topsoilBlockType = xm["Grass Block"].id, this.treeMinDist = 25, this.offsettedHeight = 20, this._heightmapSimplex = new am.g([{
              amplitude: 20,
              frequency: .005
            }, {
              amplitude: 4,
              frequency: 1 / 70
            }], `${Xm}RollingHillsBiomeHeightMap`)
          }
        }
        class Lm extends dm {
          constructor(mm, xm, Qm, Xm, Om) {
            super(mm, xm, Qm, `${Xm}SnowyMountains`, Om), this.key = "snowyMountains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.ridgedNoiseAmplitude = void 0, this.ridgedNoiseOctave1 = void 0, this.ridgedNoiseOctave2 = void 0, this.nonRidgedNoise = void 0, this.treeMinDist = 50, this.offsettedHeight = 0, this.ridgedNoiseOctave1 = new am.g([{
              amplitude: 80,
              frequency: .005
            }], `${Xm}SnowyMountainsBiomeRidgedNoise`), this.ridgedNoiseOctave2 = new am.g([{
              amplitude: 20,
              frequency: 1 / 120
            }], `${Xm}SnowyMountainsBiomeRidgedNoiseOctave2`), this.nonRidgedNoise = new am.g([{
              amplitude: 8,
              frequency: 1 / 120
            }], `${Xm}SnowyMountainsBiomeNonRidgedNoise`), this.ridgedNoiseAmplitude = (0, am.y)(this.ridgedNoiseOctave1) + (0, am.y)(this.ridgedNoiseOctave2)
          }
          getHeightmapVal(mm, xm) {
            const Qm = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(mm, xm)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(mm, xm));
            return this.offsettedHeight + Qm + this.nonRidgedNoise.getOctaves(mm, xm)
          }
          getTopsoilBlock(mm, xm, Qm) {
            return xm > 80 ? this.blockMetadata.Snow.id : xm > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
          }
          getLowsoilBlockType(mm, xm, Qm, am) {
            return xm > 85 && xm >= am - 2 ? this.blockMetadata.Snow.id : xm > 57 ? this.blockMetadata.Stone.id : xm > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
          }
        }
        class Cm extends Um {
          constructor(mm, xm, Qm, Xm, Om) {
            super(mm, xm, Qm, Xm, Om, Tm(nm.i.HIGH, [{
              Dx: "treeSpectralLarge1",
              frequency: 4
            }, {
              Dx: "treeSpectralLarge2",
              frequency: 4
            }, {
              Dx: "rockSnowLarge1",
              frequency: 18
            }, {
              Dx: "rockSnowLarge2",
              frequency: 18
            }, {
              Dx: "rockSnowLarge3",
              frequency: 18
            }, {
              Dx: "ruinSnowSmall1",
              frequency: 4
            }, {
              Dx: "ruinSnowSmall2",
              frequency: 4
            }, {
              Dx: "ruinSnowSmall3",
              frequency: 4
            }, {
              Dx: "ruinSnowSmall4",
              frequency: 4
            }, {
              Dx: "ruinSnowMedium1",
              frequency: 4
            }, {
              Dx: "ruinSnowMedium2",
              frequency: 4
            }, {
              Dx: "ruinSnowLarge1",
              frequency: 3
            }, {
              Dx: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsPlains", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .02, this.spectralTreeChance = 1, this.shadowRoseChance = 8, this.topsoilBlockType = xm["Packed Snow"].id, this.lowsoilBlockType = xm.Snow.id, this.topwaterBlockType = xm.Ice.id, this._heightmapSimplex = new am.g([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${Xm}FrozenBadlandsPlainsHeightMap`)
          }
        }
        class Rm extends Em {
          constructor(mm, xm, Qm, Xm, Om) {
            super(mm, xm, Qm, Xm, Om, Tm(nm.i.HIGH, [{
              Dx: "treeSpectralLarge1",
              frequency: 8
            }, {
              Dx: "treeSpectralLarge2",
              frequency: 8
            }, {
              Dx: "rockSnowLarge1",
              frequency: 4
            }, {
              Dx: "rockSnowLarge2",
              frequency: 4
            }, {
              Dx: "rockSnowLarge3",
              frequency: 4
            }, {
              Dx: "ruinSnowSmall1",
              frequency: 6
            }, {
              Dx: "ruinSnowSmall2",
              frequency: 6
            }, {
              Dx: "ruinSnowSmall3",
              frequency: 6
            }, {
              Dx: "ruinSnowSmall4",
              frequency: 6
            }, {
              Dx: "ruinSnowMedium1",
              frequency: 4
            }, {
              Dx: "ruinSnowMedium2",
              frequency: 4
            }, {
              Dx: "ruinSnowLarge1",
              frequency: 3
            }, {
              Dx: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsForest", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.melonChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.brownMushroomChance = 0, this.fatBrownMushroomChance = 0, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .08, this.spectralTreeChance = 8, this.shadowRoseChance = 8, this.topsoilBlockType = xm["Packed Snow"].id, this.lowsoilBlockType = xm.Snow.id, this.topwaterBlockType = xm.Ice.id, this.treeMinDist = 7, this._heightmapSimplex = new am.g([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${Xm}FrozenBadlandsForestHeightMap`)
          }
        }
        class Hm extends dm {
          constructor(mm, xm, Qm, Om, nm, gm) {
            super(mm, xm, Qm, `${Om}Custom_${gm.Cx}_${gm.Rx}`, nm), this.key = "custom", this.grassChance = 0, this.tallGrassChance = 0, this.mapleTreeChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.flowerPatchDistApart = null, this.treeMinDist = null, this.topsoilBlockType = (0, Xm.B)(gm.Cx, xm), this.lowsoilBlockType = (0, Xm.B)(gm.Rx, xm), this._heightmapSimplex = new am.g([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Om}CustomBiomeHeightMap`)
          }
        }
      },
      66708: (mm, xm, Qm) => {
        Qm.d(xm, {
          d: () => Km,
          g: () => Vm,
          k: () => bm,
          n: () => em
        });
        var am = Qm(66655),
          Xm = Qm(66663),
          Om = Qm(66600),
          nm = Qm(447),
          gm = Qm(66596),
          Ym = Qm(4808),
          cm = Qm(66648);
        class Km {
          constructor(mm, xm, Qm, Xm, nm, Ym) {
            this.biomePointGen = void 0, this.biomeOffsetSimplex = void 0, this.biomeOffsetBound = void 0, this.veryHighSurfacePrefabCells = new WeakMap, this.baseBiome = void 0, this.biomesTotalFrequency = void 0, this.zx = void 0, this.anyStrata = void 0, this.biomeFrequencies = void 0, this.seed = void 0, this.blockMetadata = void 0, this.vy = void 0, this.mostRecentlyAccessedPtForBiome = [0, 0], this.mostRecentlyAccessedBiome = void 0, this.biomesByPoint = new Map, this.mostRecentlyAccessedModifierPt = [0, 0], this.mostRecentlyAccessedModifier = void 0, this.lastBiomeOffsetAtX = NaN, this.lastBiomeOffsetAtZ = NaN, this.lastBiomeOffsets = [0, 0], this.lastScatteredLakeCellX = NaN, this.lastScatteredLakeCellZ = NaN, this.lastScatteredLakeCellResult = !1, this.seed = Qm, this.blockMetadata = nm, this.vy = Xm, this.biomePointGen = new gm.d("biome", 150, !1, !0, Qm, 3, Xm), this.biomeOffsetSimplex = new Om.g([{
              amplitude: 1,
              frequency: .2
            }, {
              amplitude: 5,
              frequency: 1 / 70
            }], `${Qm}BiomeOffsetSimplex`), this.biomeOffsetBound = Math.ceil((0, Om.y)(this.biomeOffsetSimplex)), this.baseBiome = new am.h(Xm, nm, mm, Qm, {
              oreGenerator: xm
            }), this.baseBiome.init(), this.zx = Ym, this.anyStrata = Ym.some((mm => {
              let {
                biome: xm
              } = mm;
              return xm.strataDepth > 0
            })), this.biomesTotalFrequency = 0, this.biomeFrequencies = new Array(this.zx.length);
            for (let am = 0; am < this.zx.length; am++) {
              const mm = this.zx[am],
                {
                  biome: xm,
                  frequency: Qm,
                  altBiome: Xm
                } = mm;
              if (this.biomeFrequencies[am] = Qm, null !== Xm) {
                if (Xm.init(), Xm.minDistanceFromOrigin > 0) throw new Error(`Alt Biomes cannot have non-zero minDistanceFromOrigin: biomeId = ${am}`);
                let mm = !1;
                for (let xm = 0; xm < this.zx.length; xm++)
                  if (this.zx[xm].biome === Xm) {
                    mm = !0;
                    break
                  } if (!mm) throw new Error(`Alt Biome not found in list of biomes: biomeId = ${am}`)
              } else if (xm.minDistanceFromOrigin > 0) throw new Error(`Biome has non-zero minDistanceFromOrigin, but no altBiome: biomeId = ${am}`);
              this.biomesTotalFrequency += Qm, xm.init()
            }
          }
          generate(mm, xm) {
            const [Qm, am] = this.getBiomeOffsets(mm, xm), Xm = this.biomePointGen.getKClosestPointsWithWeights(mm + Qm, xm + am, 60), Om = [];
            for (let nm = 0; nm < Xm.length; nm++) {
              const mm = Xm[nm],
                {
                  biome: xm,
                  biomeId: Qm
                } = this.getBiomeForBiomePoint(mm.pt),
                am = {
                  weight: mm.weight,
                  biome: xm,
                  biomeId: Qm,
                  biomeModifiers: null
                };
              0 === nm && (am.biomeModifiers = this.getBiomeModifiersForBiomePoint(mm.pt)), Om.push(am)
            }
            return Om
          }
          getBiome(mm, xm) {
            const [Qm, am] = this.getBiomeOffsets(mm, xm), Xm = this.biomePointGen.getClosestPoint(mm + Qm, xm + am);
            return this.getBiomeForBiomePoint(Xm)
          }
          regionMayHaveScatteredLakes(mm, xm) {
            const Qm = this.biomePointGen.gridSize;
            if (mm >= this.lastScatteredLakeCellX * Qm + this.biomeOffsetBound && mm < (this.lastScatteredLakeCellX + 1) * Qm - this.biomeOffsetBound && xm >= this.lastScatteredLakeCellZ * Qm + this.biomeOffsetBound && xm < (this.lastScatteredLakeCellZ + 1) * Qm - this.biomeOffsetBound) return this.lastScatteredLakeCellResult;
            const [am, Xm] = this.getBiomeOffsets(mm, xm), Om = mm + am, nm = xm + Xm, gm = this.biomePointGen.getCellCoordFromGlobalCoord(Om, nm), Ym = gm[0], cm = gm[1];
            if (Ym === this.lastScatteredLakeCellX && cm === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
            let Km = !1;
            for (const ym of this.biomePointGen.getPointsAroundPoint(Om, nm))
              if (this.getBiomeForBiomePoint(ym).biome.hasScatteredLakes) {
                Km = !0;
                break
              } return this.lastScatteredLakeCellX = Ym, this.lastScatteredLakeCellZ = cm, this.lastScatteredLakeCellResult = Km, Km
          }
          regionMayHaveVeryHighSurfacePrefabs(mm, xm, Qm, am) {
            const Om = this.biomePointGen.gridSize,
              nm = Math.floor((mm - this.biomeOffsetBound) / Om),
              gm = Math.floor((xm - this.biomeOffsetBound) / Om),
              Ym = Math.floor((Qm + this.biomeOffsetBound) / Om),
              cm = Math.floor((am + this.biomeOffsetBound) / Om);
            for (let Km = nm; Km <= Ym; Km++)
              for (let mm = gm; mm <= cm; mm++) {
                const xm = this.biomePointGen.getPointsAroundPoint(Km * Om, mm * Om);
                let Qm = this.veryHighSurfacePrefabCells.get(xm);
                if (void 0 === Qm) {
                  Qm = !1;
                  for (const mm of xm)
                    if (this.getBiomeForBiomePoint(mm).biome.hasPrefabs(Xm.k.SURFACE, Xm.i.VERY_HIGH)) {
                      Qm = !0;
                      break
                    } this.veryHighSurfacePrefabCells.set(xm, Qm)
                }
                if (Qm) return !0
              }
            return !1
          }
          getBiomeOffsets(mm, xm) {
            if (mm === this.lastBiomeOffsetAtX && xm === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
            const Qm = Math.floor(this.biomeOffsetSimplex.getOctaves(mm, xm)),
              am = Math.floor(this.biomeOffsetSimplex.getOctaves(mm + 500, xm + 860));
            return this.lastBiomeOffsetAtX = mm, this.lastBiomeOffsetAtZ = xm, this.lastBiomeOffsets[0] = Qm, this.lastBiomeOffsets[1] = am, this.lastBiomeOffsets
          }
          getBiomeForBiomePoint(mm) {
            if (this.mostRecentlyAccessedBiome && mm[0] === this.mostRecentlyAccessedPtForBiome[0] && mm[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
            const xm = (0, cm.e)(mm[0], mm[1]);
            let Qm = this.biomesByPoint.get(xm);
            return void 0 === Qm && (Qm = this.pickBiomeForBiomePoint(mm), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(xm, Qm)), this.mostRecentlyAccessedBiome = Qm, this.mostRecentlyAccessedPtForBiome[0] = mm[0], this.mostRecentlyAccessedPtForBiome[1] = mm[1], Qm
          }
          pickBiomeForBiomePoint(mm) {
            const xm = Math.max(Math.abs(mm[0]), Math.abs(mm[1])),
              Qm = new Ym.h(`${mm[0]}|${mm[1]}|${this.seed}`);
            let am = Fm(this.biomeFrequencies, this.biomesTotalFrequency, Qm),
              Xm = this.zx[am].biome;
            if (xm < Xm.minDistanceFromOrigin) {
              Xm = this.zx[am].altBiome;
              for (let mm = 0; mm < this.zx.length; mm++)
                if (this.zx[mm].biome === Xm) {
                  am = mm;
                  break
                }
            }
            return {
              biome: Xm,
              biomeId: am
            }
          }
          getBiomeModifiersForBiomePoint(mm) {
            if (this.mostRecentlyAccessedModifier && mm[0] === this.mostRecentlyAccessedModifierPt[0] && mm[1] === this.mostRecentlyAccessedModifierPt[1]) return this.mostRecentlyAccessedModifier;
            const {
              biomeId: xm
            } = this.getBiomeForBiomePoint(mm), {
              Hx: Qm,
              stoneFrequencies: am,
              stonesTotalFrequency: Xm
            } = this.zx[xm], Om = {
              stoneTypeId: Qm[Fm(am, Xm, new Ym.h(`${mm[0]}|${mm[1]}|${this.seed}Modifiers`))].stoneId
            };
            return this.mostRecentlyAccessedModifier = Om, this.mostRecentlyAccessedModifierPt[0] = mm[0], this.mostRecentlyAccessedModifierPt[1] = mm[1], Om
          }
          getBiomeInfoForChunkFill(mm, xm, Qm) {
            const am = {
              biomeIds: new Om.f(this.vy, [mm, xm]),
              stoneTypeIds: new Om.f(this.vy, [mm, xm])
            };
            for (let Xm = mm; Xm < mm + this.vy; Xm++)
              for (let mm = xm; mm < xm + this.vy; mm++) am.biomeIds.set(Xm, mm, Qm.biomeId(Xm, mm)), am.stoneTypeIds.set(Xm, mm, Qm.stoneTypeId(Xm, mm));
            return am
          }
          getBiomeFromId(mm) {
            return this.zx[mm].biome
          }
        }

        function ym(mm) {
          let xm = 0;
          const Qm = [];
          for (const am of mm) xm += am.frequency, Qm.push(am.frequency);
          return {
            Hx: mm,
            stoneFrequencies: Qm,
            stonesTotalFrequency: xm
          }
        }

        function em(mm) {
          return ym(function(mm) {
            return [{
              stoneId: mm.Stone.id,
              frequency: 100
            }, {
              stoneId: mm.Andesite.id,
              frequency: 4
            }, {
              stoneId: mm.Diorite.id,
              frequency: 2
            }, {
              stoneId: mm.Granite.id,
              frequency: 1
            }]
          }(mm))
        }

        function Fm(mm, xm, Qm) {
          const am = Qm.next() * xm;
          let Xm = 0,
            Om = 0;
          for (; Xm <= am;) Xm += mm[Om], Om++;
          return Om - 1
        }

        function bm(mm) {
          let {
            vy: xm,
            blockMetadata: Qm,
            worldGenerator: Xm,
            seed: Om,
            biomeOpts: nm
          } = mm;
          const gm = new am.r(xm, Qm, Xm, Om, nm),
            Ym = new am.x(xm, Qm, Xm, Om, nm),
            cm = new am.C(xm, Qm, Xm, Om, nm),
            Km = new am.S(xm, Qm, Xm, Om, nm),
            ym = new am.K(xm, Qm, Xm, Om, nm),
            Fm = new am.t(xm, Qm, Xm, Om, nm),
            bm = new am.O(xm, Qm, Xm, Om, nm),
            Vm = new am.D(xm, Qm, Xm, Om, nm),
            Dm = new am.H(xm, Qm, Xm, Om, nm),
            um = new am.X(xm, Qm, Xm, Om, nm),
            Pm = new am.w(xm, Qm, Xm, Om, nm),
            tm = new am.d(xm, Qm, Xm, Om, nm),
            Jm = new am.U(xm, Qm, Xm, Om, nm),
            Am = new am.V(xm, Qm, Xm, Om, nm),
            Zm = new am.i(xm, Qm, Xm, Om, nm),
            km = new am.m(xm, Qm, Xm, Om, nm),
            om = new am.Y(xm, Qm, Xm, Om, nm),
            Sm = new am.Z(xm, Qm, Xm, Om, nm),
            Tm = new am.z(xm, Qm, Xm, Om, nm),
            rm = new am.v(xm, Qm, Xm, Om, nm),
            dm = new am.u(xm, Qm, Xm, Om, nm),
            sm = em(Qm);
          return [{
            biome: Pm,
            frequency: 2,
            altBiome: Fm
          }, {
            biome: gm,
            frequency: 23,
            altBiome: null
          }, {
            biome: cm,
            frequency: 8,
            altBiome: null
          }, {
            biome: rm,
            frequency: 2,
            altBiome: ym
          }, {
            biome: Ym,
            frequency: 1,
            altBiome: null
          }, {
            biome: Km,
            frequency: 4,
            altBiome: null
          }, {
            biome: Pm,
            frequency: 6,
            altBiome: Fm
          }, {
            biome: ym,
            frequency: 62,
            altBiome: null
          }, {
            biome: rm,
            frequency: 2,
            altBiome: ym
          }, {
            biome: Tm,
            frequency: 4,
            altBiome: null
          }, {
            biome: Sm,
            frequency: 2,
            altBiome: null
          }, {
            biome: om,
            frequency: 4,
            altBiome: null
          }, {
            biome: Fm,
            frequency: 16,
            altBiome: null
          }, {
            biome: km,
            frequency: 4,
            altBiome: null
          }, {
            biome: Vm,
            frequency: 6,
            altBiome: null
          }, {
            biome: tm,
            frequency: 6,
            altBiome: null
          }, {
            biome: bm,
            frequency: 24,
            altBiome: null
          }, {
            biome: dm,
            frequency: 2,
            altBiome: Fm
          }, {
            biome: km,
            frequency: 2,
            altBiome: null
          }, {
            biome: Pm,
            frequency: 4,
            altBiome: Fm
          }, {
            biome: Dm,
            frequency: 12,
            altBiome: Fm
          }, {
            biome: dm,
            frequency: 2,
            altBiome: Fm
          }, {
            biome: um,
            frequency: 2,
            altBiome: Fm
          }, {
            biome: Jm,
            frequency: 32,
            altBiome: null
          }, {
            biome: Am,
            frequency: 16,
            altBiome: null
          }, {
            biome: Zm,
            frequency: 4,
            altBiome: null
          }].map((mm => ({
            ...mm,
            ...sm
          })))
        }

        function Vm(mm, xm) {
          let {
            vy: Qm,
            blockMetadata: Xm,
            worldGenerator: Om,
            seed: gm,
            biomeOpts: Ym
          } = xm;
          if (0 === mm.length) throw new Error("buildCustomBiomes requires at least one custom biome");
          return mm.map((mm => {
            const xm = new am.n(Qm, Xm, Om, gm, Ym, mm),
              cm = mm.Hx.map((mm => ({
                stoneId: (0, nm.B)(mm.blockName, Xm),
                frequency: mm.frequency
              })));
            return {
              biome: xm,
              frequency: mm.frequency,
              altBiome: null,
              ...ym(cm)
            }
          }))
        }
      },
      66693: (mm, xm, Qm) => {
        Qm.d(xm, {
          c: () => um
        });
        var am = Qm(66663),
          Xm = Qm(66600),
          Om = Qm(2229),
          nm = Qm.n(Om),
          gm = Qm(447),
          Ym = Qm(66553),
          cm = Qm.n(Ym),
          Km = Qm(43708),
          ym = Qm(66666),
          em = Qm(66670),
          Fm = Qm(66677);

        function bm(mm, xm, Qm) {
          const am = new em.b;
          for (const Xm of Qm) {
            const mm = am.get(Xm.chunkX, Xm.chunkY, Xm.chunkZ);
            if (!(0, gm.F)(mm)) throw new Error(`Duplicate chunk at ${Xm.chunkX}, ${Xm.chunkY}, ${Xm.chunkZ}`);
            am.set(Xm.chunkX, Xm.chunkY, Xm.chunkZ, Xm.rle)
          }
          return new ym.e(mm, {
            x: 0,
            y: 0,
            z: 0
          }, xm, am)
        }
        const Vm = {
            platformStone: bm("platformStone", {
              x: 41,
              y: 14,
              z: 41
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Fm.b)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Fm.b)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB1gjdBgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAApYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBHRoABQQBgQEfAAEf+gYABQIBgQEaAAUCAYEBGgAFAgGIARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAHVCAEfHgAB1gjbBgAFAgGBARoABQIBiAEaAAUCAYEBGgAFBAGBAR4AAZYBAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgKBARkABQICgQEZAAUCAYEBAR0ZAAUEAYEBAYgBHQADgQEdAAMfHQADHB0AAxwdAAEcAh0dAAId2gUABQICgQEZAAUCAoEBGQAFAgKBARkABB8BAgKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHQEcHgACHboFAAUcBIEBFwAFHAOBAQEfFwAFHAKBAQEfGAAFHAKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHAIdHQACHboFAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAGHAEiGQAGHJoHAAkcFwAHHAEiGAAGHAEiGQAGHJoHAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAHHBkABhyaBwAJHBcACBwYAAYcASIZAAYcmgcACRwXAAgcGAAGHAEiGQADHAIiARyaBwAFHASBARcABRwDgQEBHxcABRwCgQEBHxgAASIBHAIiARwCgQEdAAKBAQGIAR0AAx8dAAMcHQABHQIcHQACHQEcHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAQfAQICgQEdAAOBAR0AAx8dAAMcHQABHQIcHgABHAEdHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAUEAoEBHQADgQEdAAMfHQADHB0AAh0BHB4AAh35BQAFAgEdGgAFAgGIARoABQIBgQEaAAUEAYEBHgAB1QgBHx4AAdYI2wYABQIBiAEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBARoAApYBAwABHfoGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBGgAB1QgBlgEDAAEfGgAB1gjfBgA=")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Fm.b)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwBIgIcAR8GBAMAAR0BlgECAAGWAQYAAZYB9AYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYgBCwQBHwkcAR8GBA0AAZYBAdUICwABlgETAAHWCNQGAAKBAQsCCRwHAgMAAoEBCwIJHAcCAwACgQELAgkcBwIDAAEdAYgBCgQBAgEcASIHHAECBgQGAAKWAQMAAZYBAQAB1QgDgQEHAAOBAQHVCAGWARAAAdYIAx8HAAMfAdYIEgADHAcAAxwTAAMdBwADHBUAAR0HAAMcHQABHAIdHQACHaoFAA2BAQccCIEBBAAHgQEBiAEFgQEHHAiBAQQABoEBAYgBAR0FgQEHHAiBAQQAAR0BiAELgQECIgUcCIEBBwABHQYfA4EBBwADgQEFHw4AAx8HAAMfEwADHAcAAxwTAAEdAhwHAAMcEwABHQEcAR0HAAIcAR0UAAIdBwABHQEcAR0dAAIdtAUAA4EBBxwDgQETAAOBAQccAoEBAYgBEwADgQECIgIcAiIBHAKBAQEdEwADgQEHAAKBAQGIARMAAYgBAoEBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAIdARwHAAMdFAACHQcAAR3XBQABgQEHHAGBARcAAYEBBBwBIgIcAYEBFwABHwcAAR+3BwABgQEHHAGBARcAAR8HAAEfx78BAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Fm.b)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAdYI3QYABYEBGwAFgQEbAAOBAQGIAQEdGwAEgQEBiAEbAAUf+9YBAA==")
            }]),
            smp2SpawnHub: bm("smp2SpawnHub", {
              x: 64,
              y: 24,
              z: 64
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Fm.b)("IATgBwAHBAwCBwQGAgcADAQHAAYECwABlgG0BwADBBICAwQIAgMAEgQDAAKBAQYCDAABlgELAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAIEHgICABYECAIXAAGWAQWBAQMcGAAFgQEDHBgAAR8DgQEBHxwAAxwdAAMcHQACHAEdHQACHB4AAhwBHR0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARsAAYEBARwBgQEBHASBARgAAYEBBBwBgQECHBgAAYgBA4EBARwDgQEbAAGBAQQcGwAFgQGAAgACBB4CAgAWBAgCEwABmwEEAAWBAQMcGAAFgQEDHBgAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAiBARgACIEBGAAIgQEbAAWBARsABYEBgAIAAgQeAgIAFgQIAhUAAZsBAgAFgQEDHBgAAYgBBIEBAxwYAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHAABHwMcAR8bAAGIAQEcAYEBARwBgQEbAAGBAQEcAYEBARwEgQEYAAGBAQQcAYEBAhwYAASBAQEcA4EBGwABgQEEHBsAAYgBBIEBgAIAAgQeAgIAFgQIAhgAAYgBA4EBAYgBAxwYAAEdAYgBA4EBGwAFH5sDAAUfGwABHQEAAYEBAQABgQEbAAGIAQEAAYEBAQAEgQEYAAGBAQQAAYEBGgAEgQEBAAKBAQGIARsAAYgBHwABHQGIAQOBAYACAAEEHwIBABsEAR8DAgUAAZYBBwAFHwEAAZsBBQABlgGmBwABBB8CAQAbBAEfAwINAAEfA4EBAR8cAAMfHQADL+8GAAEEHwIBABsEAR8DAgwAAZYBAR8DgQEBHwGWARsAAx8dAAMv7wYAAQQfAgEAEQQBAgkEAR0DAgoABB8DgQEBHxwAAx8dAAMv7wYAAQQfAgEAEQQOAgoAAR8DgQEEHxkAA4EBHQADgQEdAAMfHQADrAGyBgABBB8CAQAOBBECCgABHwOBAQEfHAADgQEdAAOBAR0AAx8dAAOsAbIGAAIEHgICAA0EBQIIBAQCBwAEHwOBAQEfHAADgQEdAAOBAR0AAx8dAAOsAbIGAAIEHgICAA0EBAIJBAEdAwIHAAEfA4EBBB8ZAAOBAR0AAx8dAAMw1QYAAwQdAgMACQQHAgkEAR8DAgcAAR8DgQEBHxwAA4EBHQADHx0AAzDVBgADBB0CAwAJBAcCCQQBHwMCBgABlgEBHwOBAQEfHAADgQEdAAMfHQADMNUGAAMEHQIDAAkEBwIJBAEfAwIHAAUftAcAAwQdAgMABwQIAgoEAR8DAsAHAAIEHgICAAkEAwIOBAEfAwLABwACBB4CAgAJBAICDwQBHwMCCAABnAG3BwABBB8CAQAKBAICDwQBHwMCBwABnAG4BwABBB8CAQAKBAICDwQBHwMCEwABlgEFAAGWAaYHAAEEHwIBAAoEAgIPBAEfAwIEAAGWAQ0AAZYBrQcAAQQfAgEAAQQFAgQEAgIPBAEfAwICAAOBAQGIAQEdGwABiAEDgQEBiAEbAAUfmwMABR8bAAEdBIEBGwAFgQEbAASBAQGIARsAA4EBAYgBAR3ZAgABBB8CAQABBAUCBAQCAgwEBB8DAgIABIEBAYgBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAIcAR0dAAIcHgACHAEdHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAHNFwGBAQHNFx0AAc0XAYEBAc0XHQABzRcBgQEBzRccAASBAQGIAdkCAAEEHwIBAAEEBQIEBAICDAQBHwYCAgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAAc0XAYEBAc0XHAAFgQHZAgABBB8CAQABBAUCBAQCAgwEAR8GAgIAAYgBBIEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxwAAc0XAYEBAc0XHQABzRcBgQEBzRcdAAHNFwGBAQHNFxwABYEBGwABiAEEgQEbAAEdAYgBA4EBmQIAAQQfAgEAAQQFAgMfAR0DAgEdAR8BHQkfBgICAAEdA4EBAYgBFQAEHAIAAYgBBIEBGwAFHx0AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx0ABR8bAAWBARsABYEBHAABzRcBgQEBzRcdAAHNFwGBAQHNFx0AAc0XAYEBAc0XHAABiAEEgQGZAgABBB8CAQABBB4CAgABHQMcAR0VAAQcAwABHQIcFwABHQIcBAAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHQAFgQEbAAWBARsAAYgBBIEBHAABzRcBgQEBzRccAAWBAZkCAAEEHwIBAAEEHgICAAQcAR0VAAEdAxwDAAIcAR0XAAEdAhwEAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8dAAWBARwAAc0XAYEBAc0XHAABHQOBAQGIARwAAc0XAYEBAc0XHAAFgQGZAgABBB8CAQABBB4CAgAFHBUAAR0DHAMAAhwBHRcAAxwEAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8dAAWBARwAAc0XAYEBAc0XHAABiAEDgQEBHRwAAc0XAYEBAc0XHAAFgQGZAgA=")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Fm.b)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Fm.b)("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AgEAGwQBHwMCDgABlwGxBwABBB8CAQAXBAgCCQABlgEOAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAEEHwIBABcECAICAAGWAQUAAZYBAwABlwEKAAGWAQWBAQMcGAAFgQEDHBgAAR8DgQEBHxwAAxwdAAMcHQACHAEdHQACHB4AAhwBHR0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARsAAYEBARwBgQEBHASBARgAAYEBBBwBgQECHBgAAYgBA4EBARwDgQEbAAGBAQQcGwAFgQGAAgACBB4CAgAWBAgCGAAFgQEDHBgABYEBAxwYAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGwAIgQEYAAiBARgACIEBGwAFgQEbAAWBAYACAAIEHgICABYECAIWAAGWAQEABYEBAxwYAAGIAQSBAQMcGAABHwOBAQEfHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHgACHB0AAR0CHB0AAxwdAAMcHQADHBwAAR8DHAEfGwABiAEBHAGBAQEcAYEBGwABgQEBHAGBAQEcBIEBGAABgQEEHAGBAQIcGAAEgQEBHAOBARsAAYEBBBwbAAGIAQSBAYACAAMEDAIGBAsCAwAMBAYAAwQIAhgAAYgBA4EBAYgBAxwYAAEdAYgBA4EBGwAFH5sDAAUfGwABHQEAAYEBAQABgQEbAAGIAQEAAYEBAQAEgQEYAAGBAQQAAYEBGgAEgQEBAAKBAQGIARsAAYgBHwABHQGIAQOBAYACAAcEBQIKBAoCBwAFBAoACgTABwAgBOAHAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Fm.b)("HwIBBB4CAQQBAAQcFQAFHAIAAxwXAAEdAhz8AwAFgQEcAAEcAYEBARwcAAEdA4EBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAUcAgADHBcAAxz8AwAFgQEcAAEcAYEBARwcAAGIAQOBAQEdHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAQcAR0CAAEdAhwXAAIcAR38AwAFgQEbAAWBARsABIEBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEBgIMHwEdAwIBHQIfBQIBBAEAAh0CHBUAAYgBA4EBAR0bAASBAQGIARsABR+bAwAFHxsABYEBGwAFgQEcAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAASBAQGIAYICAB8CAQQGAgEfDAQCAgQEBQIBBBoABIEBAYgBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxwAARwBgQEBHB0AARwBgQEBHB0AARwBgQEBHBwABYEBGwAEgQEBiAEbAAOBAQGIAQEdggIAHwIBBAYCAR8MBAICBAQFAgEEGgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAARwBgQEBHBwABYEBwgIAHgICBAMCBB8MBAICBAQEAgGBARsAAYgBBIEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAGIAQSBAcICAB4CAgQDAgEfDwQCAgQEBAIBgQENAAGWAQ0AAR0BiAEDgQEbAAGIAQOBAQGIARsABR+bAwAFHxsABIEBAR0bAAWBARsAAYgBBIEBGwABHQGIAQOBAcICAB4CAgQDAgEfDwQCAgkEHQABlgGkBwAeAgIEAwIBHw8EAgIJBMIHAB4CAgQDAgEfDwQCAgkECwABmwG2BwAeAgIEAwIBHw8EAgIJBAwAAZsBBAABlgGwBwAeAgIEAwIBHw8EAgIJBAkAAZYBuAcAHwIBBAMCAR8PBAICCgQHAAGWARYAAZYBogcAHwIBBAMCAR8PBAICCgQdAAGWAaMHAB8CAQQDAgEfDwQCAgoEwQcAHwIBBAMCAR0PBAICCgQPAAIwsAcAHwIBBAMCAR8PBAICCgQPAAIwsAcAHwIBBAMCAR0OBAMCCgQbAAGdAaUHAB4CAgQVAgkEGwABnQEBAAGdAaQHAB4CAgQUAgoEwgcAHgICBAQCCAQGAgwEwgcAHQIDBAMCAR0ZBA4AARkGEwEZGAABGQYAARkYAAEZBgABGRcAAdUQARkGAAEZAdMQFgAB4RACNAQAAjQB3xAYAAY0jgYAHQIDBAMCAR8IBAYCCwQOAAETBgABEwGWAVYAAZ0RCAABmxEWAAGpEQI3BAACNwGnERgABjeOBgAcAgQEAwIBHwgEBgIKBA8AARMGAAETVwAB1RAIAAHTEBYAAeEQAjQEAAI0Ad8QGAAGNI4GABsCBQQIAgQEBgIJBAUAAxwBHQGIAQOBAQMAARMGAAETEAABiAEDgQEBiAEbAAUfIgABnREIAAGbERYAAakRAjcEAAI3AacRGAAGN7ECAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAGwIFBAgCEwQFAAMcBYEBAwABGQYTARkNAAMcBYEBAwABGQYAARkQAAEfA4EBAR8DAAEZBgABGREAAxwDAAHVEAEZBgABGQHTEBAAAxwDAAHhEAI0BAACNAHfEBAAAxwFAAY0EgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8bAAGBAQEcAYEBARwBgQEYAASBAQEcAYEBARwBgQEYAAIcAYEBBBwBgQEYAAOBAQEcBIEBGAAEHAGBARsABIEBAYgBmwIAGwIFBAgCEwQFAAMcBYEBBAABlgELAAGWAQcAAxwFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGAAIgQEYAAiBARgACIEBGAAFgQEbAAWBAZsCABoCBgQIAhIEBgADHASBAQGIAREAAZYBBgADHAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARgABIEBARwBgQEBHAGBARgAAhwBgQEEHAGBARgAA4EBARwDgQEBiAEYAAQcAYEBGwAFgQGbAgAYAggECAIQBAgAAxwBiAECgQEBiAEBHRsABIEBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAYEBGAAEgQEBAAGBAQEAAYEBGgABgQEEAAGIARgAAR0BiAEBgQEBAAKBAQGIAQEdHAABgQEbAAWBAZsCAAoCBAQGAhYEBAAGBAgAAZwBCAABlgG6BwAgBBsAAZwBxAcA")
            }])
          },
          Dm = [];
        class um {
          constructor(mm, xm) {
            this.vy = xm, this.chunkToFixedPointPrefabs = void 0;
            const Qm = {},
              am = xm + tm;
            for (const {
                Dx: Xm,
                x: Om,
                y: nm,
                z: gm
              }
              of mm) {
              const mm = Vm[Xm];
              if (void 0 === mm) throw new Error(`Fixed-point prefab "${Xm}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
              const {
                dimensions: Ym
              } = mm, cm = Ym.x, Km = Ym.y, ym = Ym.z, em = Om - (cm >> 1), Fm = gm - (ym >> 1), bm = em + cm - 1, Dm = Fm + ym - 1, um = {
                schematic: mm,
                bottomLeftX: em,
                bottomLeftZ: Fm,
                floorY: nm,
                ceilingY: nm + Km - 1,
                topRightX: bm,
                topRightZ: Dm
              }, Pm = em - am, tm = bm + am, Jm = Fm - am, Am = Dm + am, Zm = Math.floor(Pm / xm) * xm, km = Math.floor(Jm / xm) * xm;
              for (let am = Zm; am <= tm; am += xm)
                for (let mm = km; mm <= Am; mm += xm) {
                  const xm = this.getKeyForChunk(am, mm);
                  Qm[xm] ??= [], Qm[xm].push(um)
                }
            }
            this.chunkToFixedPointPrefabs = Qm
          }
          fixedPointPrefabsForChunk(mm, xm) {
            var Qm;
            return null !== (Qm = this.chunkToFixedPointPrefabs[this.getKeyForChunk(mm, xm)]) && void 0 !== Qm ? Qm : Dm
          }
          getFixedPointPrefabInfoForChunk(mm, xm) {
            const Qm = this.getKeyForChunk(mm, xm),
              Om = this.chunkToFixedPointPrefabs[Qm];
            if (void 0 === Om) return {
              fixedPointPrefabsForChunk: Dm,
              nearestFixedPrefabInfoForChunk: null
            };
            const nm = new Pm(Om);
            return {
              fixedPointPrefabsForChunk: Om,
              nearestFixedPrefabInfoForChunk: Xm.r.create(this.vy, [mm, xm], am.f.NumFields, nm)
            }
          }
          static smoothHeightmapForFixedPointPrefab(mm, xm, Qm, Xm) {
            if (null === Xm) return null;
            const Om = Xm.getOrGenerate(mm, xm, am.f.DistanceToNearestFixedPrefab);
            if (Om > tm) return null;
            let nm = Om / tm;
            nm *= nm;
            const gm = Xm.getOrGenerate(mm, xm, am.f.HeightOfNearestFixedPrefab);
            return Math.floor(Qm * nm + (1 - nm) * gm)
          }
          static isNearFixedPointPrefab(mm, xm, Qm) {
            if (null === Qm) return !1;
            return Qm.getOrGenerate(mm, xm, am.f.DistanceToNearestFixedPrefab) <= tm
          }
          static isWithinFixedPointPrefab(mm, xm, Qm) {
            if (null === Qm) return !1;
            return 0 === Qm.getOrGenerate(mm, xm, am.f.DistanceToNearestFixedPrefab)
          }
          static getBlockFromFixedPointPrefab(mm, xm, Qm, am, Xm) {
            const {
              bottomLeftX: Om,
              bottomLeftZ: nm,
              floorY: gm,
              ceilingY: Ym,
              topRightX: cm,
              topRightZ: Km
            } = am;
            if (mm < Om || cm < mm || xm < gm || Ym < xm || Qm < nm || Km < Qm) return 0;
            const ym = mm - Om,
              em = xm - gm,
              Fm = Qm - nm;
            return Xm.get(ym, em, Fm)
          }
          getKeyForChunk(mm, xm) {
            return `${mm}|${xm}`
          }
          static getDecodedPrefabSchematic(mm) {
            const xm = mm.name,
              Qm = um.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(xm);
            if (!(0, gm.F)(Qm)) return Qm;
            const {
              dimensions: am
            } = mm, Xm = cm()(new Uint16Array(am.x * am.y * am.z), [am.x, am.y, am.z]);
            for (let Om = 0; Om < am.x; Om += gm.t)
              for (let xm = 0; xm < am.y; xm += gm.t)
                for (let Qm = 0; Qm < am.z; Qm += gm.t) {
                  const nm = cm()(new Uint16Array(gm.t * gm.t * gm.t), [gm.t, gm.t, gm.t]),
                    Ym = mm.getRLEChunk((0, gm.M)(Om), (0, gm.M)(xm), (0, gm.M)(Qm));
                  Km.decode(Ym, nm.data);
                  const ym = Math.min(gm.t, am.x - Om),
                    em = Math.min(gm.t, am.y - xm),
                    Fm = Math.min(gm.t, am.z - Qm);
                  for (let mm = 0; mm < ym; mm++)
                    for (let am = 0; am < em; am++)
                      for (let gm = 0; gm < Fm; gm++) {
                        const Ym = nm.get(mm, am, gm),
                          cm = Om + mm,
                          Km = xm + am,
                          ym = Qm + gm;
                        Xm.set(cm, Km, ym, Ym)
                      }
                }
            return um.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.set(xm, Xm), Xm
          }
        }
        um.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE = new(nm())({
          max: 100,
          ttl: 6e4,
          updateAgeOnGet: !0
        });
        class Pm {
          constructor(mm) {
            this.fixedPointPrefabsForChunk = mm
          }
          generateAndSet(mm, xm, Qm) {
            let Xm = tm + 1,
              Om = 0;
            for (const am of this.fixedPointPrefabsForChunk) {
              const {
                bottomLeftX: Qm,
                bottomLeftZ: nm,
                topRightX: gm,
                topRightZ: Ym
              } = am, cm = Math.max(Qm - mm, 0, mm - gm) + Math.max(nm - xm, 0, xm - Ym);
              cm < Xm && (Xm = cm, Om = am.floorY)
            }
            Qm.set(mm, xm, am.f.DistanceToNearestFixedPrefab, Xm), Qm.set(mm, xm, am.f.HeightOfNearestFixedPrefab, Om)
          }
        }
        const tm = 12
      },
      66657: (mm, xm, Qm) => {
        Qm.d(xm, {
          d: () => nm
        });
        var am = Qm(66600),
          Xm = Qm(66596),
          Om = Qm(4808);
        class nm {
          constructor(mm, xm, Qm, am, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm) {
            let {
              cactusChance: Dm,
              maxCactusHeight: um
            } = bm;
            this.columnRandom = new Om.h(""), this.flowerPatchRandom = new Om.h(""), this.cactusRandom = new Om.h(""), this.blockMetadata = void 0, this.seed = void 0, this.grassChance = void 0, this.tallGrassChance = void 0, this.cornChance = void 0, this.spectralGrassChance = void 0, this.pineGrassChance = void 0, this.pineFernChance = void 0, this.jungleTallGrassChance = void 0, this.catnipChance = void 0, this.autumnFernChance = void 0, this.cactusChance = void 0, this.maxCactusHeight = void 0, this.doFlowerGen = void 0, this.flowerInfos = void 0, this.totalFlowerPatchChance = void 0, this.flowerPatchPointGen = void 0, this.vy = void 0, this.maxPatchRadius = void 0, this.grassId = void 0, this.tallGrassId = void 0, this.tallGrassTopId = void 0, this.cornSeedsId = void 0, this.cornPlantId = void 0, this.spectralGrassId = void 0, this.pineGrassId = void 0, this.pineFernId = void 0, this.jungleTallGrassId = void 0, this.jungleTallGrassTopId = void 0, this.catnipId = void 0, this.autumnFernId = void 0, this.cactusId = void 0, this.fatCactusId = void 0, this.blockMetadata = mm, this.seed = Qm, this.grassChance = am, this.tallGrassChance = nm, this.cornChance = gm, this.spectralGrassChance = Ym, this.pineGrassChance = cm, this.pineFernChance = Km, this.jungleTallGrassChance = ym, this.catnipChance = em, this.autumnFernChance = Fm, this.cactusChance = Dm, this.maxCactusHeight = um, this.vy = xm, this.flowerInfos = [{
              flower: "Dandelion",
              patchChance: Vm.dandelionChance,
              insidePatchSpawnChance: Vm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Vm.defaultFlowerPatchRadius
            }, {
              flower: "Poppy",
              patchChance: Vm.poppyChance,
              insidePatchSpawnChance: Vm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Vm.defaultFlowerPatchRadius
            }, {
              flower: "Forget-me-not",
              patchChance: Vm.forgetMeNotChance,
              insidePatchSpawnChance: Vm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Vm.defaultFlowerPatchRadius
            }, {
              flower: "Red Tulip",
              patchChance: Vm.redTulipChance,
              insidePatchSpawnChance: Vm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Vm.defaultFlowerPatchRadius
            }, {
              flower: "Pink Tulip",
              patchChance: Vm.pinkTulipChance,
              insidePatchSpawnChance: Vm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Vm.defaultFlowerPatchRadius
            }, {
              flower: "White Tulip",
              patchChance: Vm.whiteTulipChance,
              insidePatchSpawnChance: Vm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Vm.defaultFlowerPatchRadius
            }, {
              flower: "Orange Tulip",
              patchChance: Vm.orangeTulipChance,
              insidePatchSpawnChance: Vm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Vm.defaultFlowerPatchRadius
            }, {
              flower: "Daisy",
              patchChance: Vm.daisyChance,
              insidePatchSpawnChance: Vm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Vm.defaultFlowerPatchRadius
            }, {
              flower: "Allium",
              patchChance: Vm.alliumChance,
              insidePatchSpawnChance: Vm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Vm.defaultFlowerPatchRadius
            }, {
              flower: "Shadow Rose",
              patchChance: Vm.shadowRoseChance,
              insidePatchSpawnChance: Vm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Vm.defaultFlowerPatchRadius
            }, {
              flower: "Bluebell",
              patchChance: Vm.bluebellChance,
              insidePatchSpawnChance: .85,
              patchRadius: 8
            }, {
              flower: "Fallen Maple Leaves",
              patchChance: Vm.fallenMapleLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fallen Cherry Leaves",
              patchChance: Vm.fallenCherryLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Melon",
              patchChance: Vm.melonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Watermelon",
              patchChance: Vm.watermelonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Pumpkin",
              patchChance: Vm.pumpkinChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Rice|FreshlyGrown",
              patchChance: Vm.riceChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cranberries_stage2",
              patchChance: Vm.cranberryChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Red Mushroom",
              patchChance: Vm.redMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Brown Mushroom",
              patchChance: Vm.brownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Red Mushroom",
              patchChance: Vm.fatRedMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Brown Mushroom",
              patchChance: Vm.fatBrownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cotton_stage3",
              patchChance: Vm.cottonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 3
            }, {
              flower: "Chili Pepper Plant|FreshlyGrown",
              patchChance: Vm.chiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Chili Pepper Plant|Lava|FreshlyGrown",
              patchChance: Vm.lavaChiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Fallen Pine Cone",
              patchChance: Vm.fallenPineConeChance,
              insidePatchSpawnChance: .4,
              patchRadius: 3
            }], this.maxPatchRadius = 0;
            for (const {
                patchRadius: Xm
              }
              of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, Xm);
            this.totalFlowerPatchChance = 0;
            for (const {
                patchChance: Xm
              }
              of this.flowerInfos) this.totalFlowerPatchChance += Xm;
            this.doFlowerGen = null !== Vm.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new Xm.d("flwrPtch", Vm.flowerPatchDistApart, !1, !0, Qm, 4, xm)), this.grassId = mm.Grass.id, this.tallGrassId = mm["Tall Grass"].id, this.tallGrassTopId = mm["Tall Grass|Top"].id, this.cornSeedsId = mm["Corn Seeds|FreshlyGrown"].id, this.cornPlantId = mm["Corn Plant|FreshlyGrown"].id, this.spectralGrassId = mm["Spectral Grass"].id, this.pineGrassId = mm["Pine Grass"].id, this.pineFernId = mm["Pine Fern"].id, this.jungleTallGrassId = mm["Jungle Tall Grass"].id, this.jungleTallGrassTopId = mm["Jungle Tall Grass|Top"].id, this.catnipId = mm.Catnip.id, this.autumnFernId = mm["Autumn Fern"].id, this.cactusId = mm.Cactus.id, this.fatCactusId = mm["Fat Cactus"].id
          }
          addBiomeFloraToColumn(mm, xm, Qm, Xm, Om, nm, gm) {
            if (gm + 3 >= Om && gm + 1 < Om + this.vy) {
              const Ym = this.columnRandom;
              Ym.reseed(`${Xm}${nm}${this.seed}flora`);
              const cm = Ym.next();
              if (cm < this.grassChance) {
                const am = gm + 1 - Om;
                0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.grassId)
              } else {
                if (cm < this.grassChance + this.tallGrassChance) {
                  {
                    const am = gm + 1 - Om;
                    0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.tallGrassId)
                  } {
                    const am = gm + 2 - Om;
                    0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.tallGrassTopId)
                  }
                  return
                }
                if (cm < this.grassChance + this.tallGrassChance + this.cornChance) {
                  {
                    const am = gm + 1 - Om;
                    0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.cornSeedsId)
                  } {
                    const am = gm + 2 - Om;
                    0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.cornPlantId)
                  } {
                    const am = gm + 3 - Om;
                    0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.cornPlantId)
                  }
                  return
                }
                if (cm < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance) {
                  const am = gm + 1 - Om;
                  0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.spectralGrassId)
                } else if (cm < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance) {
                  const am = gm + 1 - Om;
                  0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.pineGrassId)
                } else if (cm < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance) {
                  const am = gm + 1 - Om;
                  0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.pineFernId)
                } else {
                  if (cm < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance) {
                    {
                      const am = gm + 1 - Om;
                      0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.jungleTallGrassId)
                    } {
                      const am = gm + 2 - Om;
                      0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.jungleTallGrassTopId)
                    }
                    return
                  }
                  if (cm < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance) {
                    const am = gm + 1 - Om;
                    0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.catnipId)
                  } else if (cm < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance + this.autumnFernChance) {
                    const am = gm + 1 - Om;
                    0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.autumnFernId)
                  }
                }
              }
              if (this.doFlowerGen && this.totalFlowerPatchChance > 0 && gm + 1 >= Om) {
                const cm = this.flowerPatchPointGen.getClosestPoint(Xm, nm),
                  Km = (0, am.C)(cm, Xm, nm);
                if (Km < this.maxPatchRadius) {
                  const am = this.flowerPatchRandom;
                  am.reseed(`${cm[0]}${cm[1]}${this.seed}flowerpatch`);
                  const ym = Math.floor(am.next() * this.totalFlowerPatchChance);
                  let em = 0,
                    Fm = 0;
                  for (; em <= ym;) em += this.flowerInfos[Fm].patchChance, Fm++;
                  const bm = this.flowerInfos[Fm - 1];
                  if (Km < bm.patchRadius && Ym.next() < bm.insidePatchSpawnChance) {
                    const am = bm.flower;
                    mm.set(Xm - xm, gm + 1 - Om, nm - Qm, this.blockMetadata[am].id)
                  }
                }
              }
            }
            if (0 !== this.cactusChance) {
              const am = this.cactusRandom;
              am.reseed(`${Xm}${nm}${this.seed}cactus`);
              const Ym = am.next();
              if (Ym < this.cactusChance) {
                const cm = Math.floor(am.next() * (this.maxCactusHeight - 1)) + 1,
                  Km = Math.min(gm + cm + 1, Om + this.vy),
                  ym = Ym < this.cactusChance * (2 / 3);
                for (let am = Math.max(gm + 1, Om); am < Km; am++) mm.set(Xm - xm, am - Om, nm - Qm, ym ? this.fatCactusId : this.cactusId)
              }
            }
          }
        }
      },
      66686: (mm, xm, Qm) => {
        Qm.d(xm, {
          d: () => Km,
          e: () => cm,
          g: () => Ym
        });
        var am = Qm(66600),
          Xm = Qm(66663),
          Om = Qm(66576),
          nm = Qm(66693),
          gm = Qm(66701);

        function Ym(mm) {
          return new am.g([{
            amplitude: 11,
            frequency: 1 / 4e3
          }, {
            amplitude: 4,
            frequency: .001
          }], `${mm}GlobalHeightmapOffset`)
        }
        class cm {
          constructor(mm) {
            this.globalHeightmap = mm
          }
          getNoWaterHeightmapVal(mm, xm, Qm) {
            const am = mm,
              Xm = xm;
            let Om = 0;
            for (const {
                biome: gm,
                weight: Ym
              }
              of Qm) Om += gm.getHeightmapVal(am, Xm) * Ym;
            const nm = this.globalHeightmap.getOctaves(am, Xm);
            return Math.floor(Om) + Math.floor(nm)
          }
        }
        class Km {
          constructor(mm, xm, Qm, am, Xm, Om) {
            this.closestBiomesForChunk = mm, this.nearestFixedPrefabInfoForChunk = xm, this.noWaterHeightmapGenerator = Qm, this.heightmapPerturb = am, this.waterBodyGenerator = Xm, this.caveFree = Om
          }
          generateAndSet(mm, xm, Qm) {
            const am = this.closestBiomesForChunk.getOrGenerate(mm, xm),
              Xm = Math.floor(this.heightmapPerturb.getOctaves(mm, xm)),
              nm = Math.floor(this.heightmapPerturb.getOctaves(mm + 200, xm + 778)),
              gm = this.waterBodyGenerator.columnMayHaveScatteredLakes(am, mm, xm),
              Ym = this.getWithWaterHeightmapVal(mm + Xm, xm + nm, am, gm);
            let {
              groundHeight: cm,
              waterHeight: Km,
              cavesAllowedBelowY: ym,
              isLake: em
            } = Ym;
            const Fm = am[0].biome.carveGround(mm, xm, cm);
            null !== Fm && (cm = Fm, Km = Om.m, ym = Fm - Om.f, em = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(mm, xm, Xm, nm, Qm, cm, Km, ym, em)
          }
          getWithWaterHeightmapVal(mm, xm, Qm, am) {
            const Xm = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(mm, xm, Qm),
              {
                distFromWater: nm,
                waterRadius: gm,
                waterHeight: Ym,
                waterbedHeight: cm,
                isLake: Km,
                needOutsideWaterDist: ym
              } = this.waterBodyGenerator.getInfoNeededForWaterGen(mm, xm, am);
            let em = 0,
              Fm = Om.m,
              bm = Om.j,
              Vm = 0;
            const Dm = gm + ym;
            if (nm <= Dm) {
              const mm = gm + 4,
                xm = Ym + 2;
              if (nm <= gm) {
                let mm = nm / gm;
                Km ? (mm *= mm * mm, em = Math.floor(cm + (Ym - cm) * mm - 2)) : (mm *= mm, em = Math.floor(cm + (Ym - cm) * mm)), Fm = Ym, Vm = Km ? 1 : 0;
                const xm = Qm[0].biome.waterKept;
                xm < 1 && (Fm = cm + Math.floor((Ym - cm) * xm), em >= Fm && (Fm = Om.m, Vm = Om.h))
              } else if (nm <= mm) {
                const Qm = (nm - gm) / (mm - gm);
                em = Ym + Math.ceil((xm - Ym) * Qm)
              } else {
                const Qm = (nm - mm) / (Dm - mm);
                em = xm + Math.ceil((Xm - xm) * Qm)
              }
              bm = em - Om.f
            } else em = Xm;
            return {
              groundHeight: em,
              waterHeight: Fm,
              cavesAllowedBelowY: bm,
              isLake: Vm
            }
          }
          setHeightmapValuesWithFixedPrefabSmoothing(mm, xm, Qm, am, gm, Ym, cm, Km, ym) {
            const em = nm.c.smoothHeightmapForFixedPointPrefab(Math.round(mm + Qm / 4), Math.round(xm + am / 4), Ym, this.nearestFixedPrefabInfoForChunk);
            null !== em && cm > (Ym = em) && (cm = Om.m, ym = 0), gm.set(mm, xm, Xm.d.GroundHeight, Ym), gm.set(mm, xm, Xm.d.WaterHeight, cm), gm.set(mm, xm, Xm.d.CavesAllowedBelowY, Km), gm.set(mm, xm, Xm.d.IsLake, ym), this.shouldCurtailCave(mm, xm, null !== em) && gm.set(mm, xm, Xm.d.CavesAllowedBelowY, Ym - Om.f)
          }
          shouldCurtailCave(mm, xm, Qm) {
            return Qm || (0, gm.g)(this.caveFree, mm, xm)
          }
        }
      },
      66596: (mm, xm, Qm) => {
        Qm.d(xm, {
          d: () => Km
        });
        var am = Qm(66600),
          Xm = Qm(66613),
          Om = Qm.n(Xm),
          nm = Qm(4808),
          gm = Qm(66648),
          Ym = Qm(66604);
        const cm = new gm.c("point cells", 500, 6e4);
        class Km {
          constructor(mm, xm, Qm, am, Xm, Om, nm) {
            let gm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Km = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              ym = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : void 0;
            if (this.name = mm, this.seed = Xm, this.minDist = void 0, this.variableDensitySettings = void 0, this.gridSize = void 0, this.cachedCells = cm.partition(), this._tempCellCoord = [0, 0], this.useIsPoint = void 0, this.useKthClosestPoint = void 0, this.useJitteredGrid = void 0, this.customCellGap = void 0, this.mostRecentlyAccessedCell = null, this.backend = (0, Ym.mb)(), console.assert(Number.isInteger(xm)), this.minDist = xm, this.variableDensitySettings = gm, this.customCellGap = ym, this.useJitteredGrid = Km, this.gridSize = Math.floor(Math.sqrt(Om * Math.pow(xm, 2))), Km) {
              const mm = this.gridSize % xm;
              0 !== mm && (this.gridSize += xm - mm)
            } else {
              const mm = this.gridSize % nm;
              0 !== mm && (this.gridSize += nm - mm)
            }
            this.useIsPoint = Qm, this.useKthClosestPoint = am
          }
          assertReachableFromChunkCentre(mm, xm) {
            const Qm = mm / 2 + xm - 1;
            if (this.gridSize < Qm) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${Qm} (chunkSize=${mm}, halfBox=${xm}). Points near chunk edges would be missed.`)
          }
          isPoint(mm, xm) {
            const Qm = this.getCellCoordFromGlobalCoord(mm, xm),
              {
                pointsSet: am
              } = this.getCell(Qm[0], Qm[1]);
            return !!am.has((0, gm.e)(mm, xm))
          }
          getClosestPoint(mm, xm) {
            const Qm = this.getCellCoordFromGlobalCoord(mm, xm),
              Xm = this.getCell(Qm[0], Qm[1]),
              Om = this._getPointsSurroundingCell(Qm, Xm);
            let nm = [0, 0],
              gm = 1e4;
            for (const Ym of Om) {
              const Qm = (0, am.I)(Ym, mm, xm);
              Qm < gm && (nm = Ym, gm = Qm)
            }
            return nm
          }
          getKClosestPointsWithWeights(mm, xm, Qm) {
            const am = this.getCellCoordFromGlobalCoord(mm, xm),
              Xm = this.getCell(am[0], am[1]);
            return this._getPointsSurroundingCell(am, Xm), this._getClosestPointsForGeneratedCell(Xm, mm, xm, Qm)
          }
          getPointsAroundPoint(mm, xm) {
            const Qm = this.getCellCoordFromGlobalCoord(mm, xm),
              am = this.getCell(Qm[0], Qm[1]);
            return this._getPointsSurroundingCell(Qm, am)
          }
          _getPointsSurroundingCell(mm, xm) {
            if (!xm.surroundingPoints) {
              const Om = [...xm.points];
              for (let xm = mm[0] - 1; xm <= mm[0] + 1; xm++)
                for (let nm = mm[1] - 1; nm <= mm[1] + 1; nm++) am = xm, Xm = nm, ((Qm = mm)[0] !== am || Qm[1] !== Xm) && Om.push(...this.getCell(xm, nm).points);
              xm.surroundingPoints = Om
            }
            var Qm, am, Xm;
            return xm.surroundingPoints
          }
          _getClosestPointsForGeneratedCell(mm, xm, Qm, Xm) {
            let Om = [0, 0],
              nm = 1e5;
            for (const cm of mm.surroundingPoints) {
              const mm = (0, am.I)(cm, xm, Qm);
              mm < nm && (Om = cm, nm = mm)
            }
            const gm = [{
              pt: Om,
              distDiffFromFirstPt: 0,
              weight: 0
            }];
            let Ym = Xm;
            for (let cm = 0; cm < mm.surroundingPoints.length; cm++) {
              const Km = mm.surroundingPoints[cm];
              if (Km[0] === Om[0] && Km[1] === Om[1]) continue;
              const ym = (0, am.I)(Km, xm, Qm) - nm;
              ym < Xm && (gm.push({
                pt: Km,
                distDiffFromFirstPt: ym,
                weight: 0
              }), Ym += Xm - ym)
            }
            for (const am of gm) am.weight = (Xm - am.distDiffFromFirstPt) / Ym;
            return gm
          }
          getCellCoordFromGlobalCoord(mm, xm) {
            return this._tempCellCoord[0] = Math.floor(mm / this.gridSize), this._tempCellCoord[1] = Math.floor(xm / this.gridSize), this._tempCellCoord
          }
          getCell(mm, xm) {
            if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === mm && this.mostRecentlyAccessedCell.coord[1] === xm) return this.mostRecentlyAccessedCell;
            const Qm = this.cachedCells.get(mm, xm);
            if (Qm) return this.mostRecentlyAccessedCell = Qm, Qm;
            const {
              points: am,
              pointsSet: Xm
            } = this.generateRandomPointsForCell(mm, xm), Om = {
              coord: [mm, xm],
              points: am,
              pointsSet: Xm,
              surroundingPoints: null
            };
            return this.cachedCells.set(mm, xm, Om), this.mostRecentlyAccessedCell = Om, Om
          }
          generateRandomPointsForCell(mm, xm) {
            const Qm = mm * this.gridSize,
              am = xm * this.gridSize;
            let Xm;
            const Ym = this.useJitteredGrid ? null : this.poissonCell(mm, xm, Qm, am),
              cm = null === Ym ? null : this.backendPoints(Ym, Qm, am);
            if (null !== cm) {
              Xm = [];
              for (let mm = 0; mm + 1 < cm.length; mm += 2) Xm.push([cm[mm], cm[mm + 1]])
            } else if (null !== Ym) {
              const mm = new nm.h(Ym.seed),
                xm = () => mm.next();
              let gm;
              const {
                shapeSize: cm,
                variable: Km
              } = Ym;
              gm = null === Km ? new(Om())({
                shape: [cm, cm],
                minDistance: this.minDist,
                maxDistance: this.minDist,
                tries: 40
              }, xm) : new(Om())({
                shape: [cm, cm],
                minDistance: Km.min,
                maxDistance: Km.max,
                tries: 10,
                distanceFunction: mm => Km.Ig(mm[0], mm[1])
              }, xm);
              Xm = gm.fill().map((mm => [Math.floor(Qm + mm[0]), Math.floor(am + mm[1])]))
            } else {
              const Om = new nm.h(`${mm}${xm}${this.seed}jitter`);
              Xm = [];
              const gm = Qm + this.gridSize,
                Ym = am + this.gridSize;
              for (let mm = Qm; mm < gm; mm += this.minDist)
                for (let xm = am; xm < Ym; xm += this.minDist) {
                  const Qm = mm + Math.floor(Om.next() * this.minDist),
                    am = xm + Math.floor(Om.next() * this.minDist);
                  Xm.push([Qm, am])
                }
            }
            let Km;
            if (this.useIsPoint) {
              Km = new Set;
              for (const mm of Xm) Km.add((0, gm.e)(mm[0], mm[1]))
            }
            return {
              pointsSet: Km,
              points: this.useKthClosestPoint ? Xm : null
            }
          }
          poissonCell(mm, xm, Qm, am) {
            const Xm = `${mm}${xm}${this.seed}pts`,
              Om = this.gridSize - (this.customCellGap || this.minDist);
            if (null === this.variableDensitySettings) return {
              seed: Xm,
              shapeSize: Om,
              variable: null
            };
            const {
              func: nm,
              min: gm,
              max: Ym
            } = this.variableDensitySettings, cm = Ym - gm;
            return {
              seed: Xm,
              shapeSize: Om,
              variable: {
                min: gm,
                max: Ym,
                Ig: (mm, xm) => (nm([mm + Qm, xm + am]) - gm) / cm
              }
            }
          }
          backendPoints(mm, xm, Qm) {
            let {
              seed: am,
              shapeSize: Xm,
              variable: Om
            } = mm;
            const nm = this.backend;
            return null === nm ? null : null === Om ? nm.poissonCell(am, xm, Qm, Xm, this.minDist) : nm.poissonCellVariable(am, xm, Qm, Xm, Om.min, Om.max, Om.Ig)
          }
        }
      },
      66713: (mm, xm, Qm) => {
        Qm.r(xm), Qm.d(xm, {
          WorldGenerator: () => Ta
        });
        var am = Qm(66600),
          Xm = Qm(66596),
          Om = Qm(66663),
          nm = Qm(66576),
          gm = Qm(43708),
          Ym = Qm(447),
          cm = Qm(4808);
        class Km {
          constructor(mm, xm, Qm, am) {
            this.vy = mm, this.pointsGenerator = xm, this.seed = am, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * Qm / this.vy) + 1
          }
          getChunkCoordFromGlobalCoord(mm, xm) {
            return this.tempChunkCoord[0] = Math.floor(mm / this.vy), this.tempChunkCoord[1] = Math.floor(xm / this.vy), this.tempChunkCoord
          }
          getSurroundingFeatures(mm, xm) {
            const Qm = this.getChunkCoordFromGlobalCoord(mm, xm),
              am = [];
            for (let Xm = Qm[0] - this.chunkSearchRadius; Xm <= Qm[0] + this.chunkSearchRadius; Xm++)
              for (let mm = Qm[1] - this.chunkSearchRadius; mm <= Qm[1] + this.chunkSearchRadius; mm++) this.pointsGenerator.isPoint(Xm, mm) && am.push(this.getRandomPointInChunk(Xm, mm));
            return am
          }
          getRandomPointInChunk(mm, xm) {
            const Qm = mm * this.vy,
              am = xm * this.vy,
              Xm = new cm.h(`${mm}|${xm}|${this.seed}`);
            return [Qm + Math.floor(Xm.next() * this.vy), am + Math.floor(Xm.next() * this.vy)]
          }
        }
        var ym = Qm(66648),
          em = Qm(66604);
        class Fm {
          constructor(mm, xm, Qm, am) {
            this.numCaveTypes = mm, this.caveTypeToBlockIds = xm, this.caveTypePrioritization = Qm, this.vy = am
          }
        }
        class bm extends Fm {
          constructor(mm, xm, Qm, am, Xm) {
            super(mm, xm, Qm, am), this.data = Xm
          }
          getOrGenerate(mm, xm, Qm, am) {
            return this.data.getOrGenerate(mm, xm, Qm, am)
          }
          viewJustInnerChunk() {
            return new Vm(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.vy, this.data.viewJustInnerChunk())
          }
        }
        class Vm extends Fm {
          constructor(mm, xm, Qm, am, Xm) {
            super(mm, xm, Qm, am), this.data = Xm
          }
          getOrGenerate(mm, xm, Qm, am) {
            return this.data.get(mm, xm, Qm, am)
          }
          int16DataAt(mm, xm) {
            var Qm, am, Xm;
            return null !== (Qm = null === (am = (Xm = this.data).int16DataAt) || void 0 === am ? void 0 : am.call(Xm, mm, xm)) && void 0 !== Qm ? Qm : null
          }
        }

        function Dm(mm) {
          const xm = mm.high - mm.low;
          return {
            low: mm.low,
            high: mm.high,
            midpoint: (mm.low + mm.high) / 2,
            width: xm,
            halfWidth: xm / 2
          }
        }
        const um = new Float64Array(2 * Ym.t * Ym.t);
        class Pm {
          constructor(mm, xm, Qm, am) {
            this.vy = xm, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new km(mm, xm, Qm, am), this.native = xm === Ym.t && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, em.$)(mm) : null
          }
          get nativeCaves() {
            return this.native
          }
          static isInCave(mm, xm, Qm, am) {
            for (let Xm = 0; Xm < am.numCaveTypes; Xm++) {
              const nm = am.getOrGenerate(mm, Qm, Xm, Om.c.FloorY),
                gm = am.getOrGenerate(mm, Qm, Xm, Om.c.CeilingY);
              if (nm <= xm && xm <= gm) return !0
            }
            return !1
          }
          static addCavesToChunk(mm, xm, Qm, am, Xm, gm) {
            const Ym = new cm.h(`caveBlocks${xm}|${Qm}|${am}`);
            for (let cm = xm; cm < xm + gm.vy; cm++)
              for (let Km = am; Km < am + gm.vy; Km++) {
                const ym = Xm.get(cm, Km, Om.d.GroundHeight);
                for (const Xm of gm.caveTypePrioritization) {
                  const em = gm.getOrGenerate(cm, Km, Xm, Om.c.FloorY);
                  if (em === nm.k) continue;
                  const Fm = gm.getOrGenerate(cm, Km, Xm, Om.c.CeilingY),
                    bm = Math.min(Fm + 1, Qm + gm.vy, ym + 1),
                    Vm = gm.caveTypeToBlockIds[Xm];
                  for (let Xm = Math.max(em, Qm); Xm < bm; Xm++) {
                    const Om = "number" === typeof Vm ? Vm : Vm.sample(Ym);
                    mm.set(cm - xm, Xm - Qm, Km - am, Om)
                  }
                }
              }
          }
          getCaveHeightmapVals(mm, xm, Qm) {
            const Xm = null === this.native ? null : Pm.nativeChunk(this.native, mm, xm, Qm);
            if (null !== Xm) return this.getCaveHeightmapValsFromInner(mm, xm, Qm, Xm);
            const nm = new Jm(this.caveMetadataForChunkCache, Qm, this.vy),
              {
                numCaveTypes: gm,
                caveTypeToBlockId: Ym,
                caveTypePrioritization: cm
              } = this.caveMetadataForChunkCache,
              Km = am.b.create(this.vy, [mm, xm], gm, Om.c.NumFields, nm);
            return new bm(gm, Ym, cm, this.vy, Km)
          }
          getCaveHeightmapValsFromInner(mm, xm, Qm, Xm) {
            const nm = new Jm(this.caveMetadataForChunkCache, Qm, this.vy),
              {
                numCaveTypes: gm,
                caveTypeToBlockId: Ym,
                caveTypePrioritization: cm
              } = this.caveMetadataForChunkCache,
              Km = null === this.native ? nm : new tm(this.native, Qm, nm),
              ym = am.b.fromInner(Xm, this.vy, [mm, xm], gm, Om.c.NumFields, Km);
            return new bm(gm, Ym, cm, this.vy, ym)
          }
          static nativeChunk(mm, xm, Qm, am) {
            const Xm = um,
              nm = Ym.t * Ym.t;
            let gm = 0;
            for (let cm = xm; cm < xm + Ym.t; cm++)
              for (let mm = Qm; mm < Qm + Ym.t; mm++) Xm[gm] = am.getOrGenerate(cm, mm, Om.d.GroundHeight), Xm[nm + gm] = am.getOrGenerate(cm, mm, Om.d.CavesAllowedBelowY), gm++;
            return mm.chunk(xm, Qm, Xm)
          }
        }
        class tm {
          constructor(mm, xm, Qm) {
            this.native = mm, this.heightmapVals = xm, this.js = Qm
          }
          generateAndSet(mm, xm, Qm) {
            const am = this.heightmapVals.getOrGenerate(mm, xm, Om.d.GroundHeight),
              Xm = this.heightmapVals.getOrGenerate(mm, xm, Om.d.CavesAllowedBelowY),
              nm = this.native.column(mm, xm, am, Xm);
            if (null !== nm)
              for (let gm = 0; gm < 16; gm++) Qm.set(mm, xm, gm, Om.c.FloorY, nm[2 * gm]), Qm.set(mm, xm, gm, Om.c.CeilingY, nm[2 * gm + 1]);
            else this.js.generateAndSet(mm, xm, Qm)
          }
        }
        class Jm {
          constructor(mm, xm, Qm) {
            if (this.caveMetadataForChunkCache = mm, this.heightmapVals = xm, this.caveGeneratorsPerChunk = [], Qm !== Ym.t) throw new Error(`Cave generation is not supported for chunk sizes other than ${Ym.t}`)
          }
          generateAndSet(mm, xm, Qm) {
            const am = (0, Ym.M)(mm),
              Xm = (0, Ym.M)(xm);
            this.getOrCreateCaveGeneratorForChunk(am, Xm).generateAndSet(mm, xm, Qm)
          }
          getOrCreateCaveGeneratorForChunk(mm, xm) {
            return void 0 === this.caveGeneratorsPerChunk[mm] && (this.caveGeneratorsPerChunk[mm] = []), void 0 === this.caveGeneratorsPerChunk[mm][xm] && (this.caveGeneratorsPerChunk[mm][xm] = this.caveMetadataForChunkCache.getOrCreateCaveGeneratorForChunk(mm, xm, this.heightmapVals)), this.caveGeneratorsPerChunk[mm][xm]
          }
        }
        class Am {
          constructor(mm, xm, Qm, am, Xm, Om) {
            this.heightmapVals = mm, this.spaghettiCaveMetadataForChunk = xm, this.pitCaveMetadataForChunk = Qm, this.ravineCaveMetadataForChunk = am, this.sphereCaveMetadataForChunk = Xm, this.numCaveTypes = Om
          }
          generateAndSet(mm, xm, Qm) {
            this.setDefaultCaves(mm, xm, Qm), this.generateAndSetSpaghettiCaves(mm, xm, Qm), this.generateAndSetPitCaves(mm, xm, Qm), this.generateAndSetRavineCaves(mm, xm, Qm), this.generateAndSetSphereCaves(mm, xm, Qm), this.removeCavesNearWater(mm, xm, Qm)
          }
          setDefaultCaves(mm, xm, Qm) {
            for (let am = 0; am < this.numCaveTypes; am++) Qm.set(mm, xm, am, Om.c.FloorY, nm.k), Qm.set(mm, xm, am, Om.c.CeilingY, nm.k)
          }
          generateAndSetSpaghettiCaves(mm, xm, Qm) {
            for (const am of this.spaghettiCaveMetadataForChunk) {
              const Xm = am.caveEdgeNoiseGenerator.getOctaves(mm, xm);
              if (Xm >= Am.SPAGHETTI_CAVE_EDGE_CUTOFF) continue;
              const gm = am.caveHeightNoiseGenerator.getOctaves(mm, xm);
              if (gm === nm.e) continue;
              if (!(am.caveHeightThreshold.low < gm && gm < am.caveHeightThreshold.high)) continue;
              let Ym;
              {
                let mm = 1 - Math.abs(gm - am.caveHeightThreshold.midpoint) / am.caveHeightThreshold.halfWidth;
                mm = Math.min(am.caveHeightPercentageUpperBound, mm), Ym = am.caveHeightMax * mm
              }
              Xm > 0 && (Ym *= (Am.SPAGHETTI_CAVE_EDGE_CUTOFF - Xm) / Am.SPAGHETTI_CAVE_EDGE_CUTOFF);
              const cm = am.caveXZPerturbNoiseGenerator.getOctaves(mm, xm),
                Km = am.caveXZPerturbNoiseGenerator.getOctaves(mm + 980, xm - 370),
                ym = am.caveYPerturbNoiseGenerator.getOctaves(mm + cm, xm + Km),
                em = Math.floor(am.caveCentreY + ym - Ym);
              let Fm = Math.floor(am.caveCentreY + ym + Ym);
              Fm + 1 === this.heightmapVals.getOrGenerate(mm, xm, Om.d.GroundHeight) && Fm++, Qm.set(mm, xm, am.caveType, Om.c.FloorY, em), Qm.set(mm, xm, am.caveType, Om.c.CeilingY, Fm)
            }
          }
          generateAndSetPitCaves(mm, xm, Qm) {
            for (const am of this.pitCaveMetadataForChunk) {
              const Xm = am.pitMinX,
                nm = am.pitMaxX,
                gm = am.pitMinZ,
                Ym = am.pitMaxZ;
              if (mm < am.reachMinX || mm > am.reachMaxX || xm < am.reachMinZ || xm > am.reachMaxZ) continue;
              const cm = mm + am.pitXZPerturbNoiseGenerator.getOctaves(mm, xm),
                Km = xm + am.pitXZPerturbNoiseGenerator.getOctaves(mm + 430, xm - 330);
              if (cm < Xm || cm > nm || Km < gm || Km > Ym) continue;
              const ym = null === am.pitHeightPerturbNoiseGenerator,
                em = am.pitFloorYPerturbNoiseGenerator.getOctaves(mm, xm),
                Fm = ym ? 0 : am.pitHeightPerturbNoiseGenerator.getOctaves(mm, xm);
              let bm = am.pitFloorY + em,
                Vm = am.pitFloorY + am.pitHeight + Fm;
              const Dm = 4,
                um = Math.min(cm - Xm, nm - cm),
                Pm = Math.min(Km - gm, Ym - Km),
                tm = Math.min(um, Pm);
              if (tm < Dm) {
                const Qm = 1 - tm / Dm;
                bm += (5 + am.pitMidpointYPerturbNoiseGenerator.getOctaves(mm, xm)) * Qm, ym || (Vm -= (Vm - bm) * Qm)
              }
              bm = Math.floor(bm), Vm = Math.floor(Vm), (ym || Vm + 1 === this.heightmapVals.getOrGenerate(mm, xm, Om.d.GroundHeight)) && Vm++;
              let Jm = am.caveType;
              null !== am.wallType && (um <= .9 || Pm <= .9) ? Jm = am.wallType : am.pitCeilingThickness > 0 && (Vm -= am.pitCeilingThickness, Qm.set(mm, xm, am.ceilingType, Om.c.FloorY, Vm), Qm.set(mm, xm, am.ceilingType, Om.c.CeilingY, Vm + am.pitCeilingThickness)), Qm.set(mm, xm, Jm, Om.c.FloorY, bm), Qm.set(mm, xm, Jm, Om.c.CeilingY, Vm)
            }
          }
          generateAndSetRavineCaves(mm, xm, Qm) {
            for (const Xm of this.ravineCaveMetadataForChunk) {
              const nm = Xm.ravineCentre,
                gm = Xm.ravineWidth,
                Ym = Xm.ravineLength,
                cm = mm - nm[0],
                Km = xm - nm[1];
              if (cm * cm + Km * Km > Xm.reachDistanceSquared) continue;
              if (Math.abs(cm * Xm.axisNormalX + Km * Xm.axisNormalZ) > Xm.reachFromAxis) continue;
              const ym = mm + Xm.ravineXZPerturbNoiseGenerator.getOctaves(mm, xm),
                em = xm + Xm.ravineXZPerturbNoiseGenerator.getOctaves(mm + 430, xm - 330),
                Fm = (0, am.I)(nm, ym, em);
              if (Fm > Ym) continue;
              const bm = [ym, em],
                Vm = nm,
                Dm = [nm[0] + Xm.ravineDirection[0], nm[1] + Xm.ravineDirection[1]],
                um = (0, am.u)(bm, Vm, Dm),
                Pm = gm * (1 - Fm / Ym);
              if (um > Pm) continue;
              const tm = Xm.ravineYPerturbNoiseGenerator.getOctaves(mm, xm);
              let Jm = Xm.ravineFloorY + tm,
                Am = Xm.ravineFloorY + Xm.ravineHeight + tm;
              const Zm = 3,
                km = Pm - um;
              if (km < Zm) {
                const mm = 1 - km / Zm;
                Jm += Xm.ravineHeight * mm
              }
              Jm = Math.floor(Jm), Am = Math.floor(Am), Am + 1 === this.heightmapVals.getOrGenerate(mm, xm, Om.d.GroundHeight) && Am++, Qm.set(mm, xm, Xm.caveType, Om.c.FloorY, Jm), Qm.set(mm, xm, Xm.caveType, Om.c.CeilingY, Am)
            }
          }
          generateAndSetSphereCaves(mm, xm, Qm) {
            for (const am of this.sphereCaveMetadataForChunk) {
              const Xm = mm - am.sphereCentreX,
                nm = xm - am.sphereCentreZ;
              if (Xm * Xm + nm * nm > am.reachDistanceSquared) continue;
              const gm = mm + am.sphereXZPerturbNoiseGenerator.getOctaves(mm, xm),
                Ym = xm + am.sphereXZPerturbNoiseGenerator.getOctaves(mm + 430, xm - 330),
                cm = am.sphereCentreX - gm,
                Km = am.sphereCentreZ - Ym,
                ym = cm * cm + Km * Km;
              if (ym > am.sphereRadiusSquared) continue;
              const em = Math.sqrt(am.sphereRadiusSquared - ym),
                Fm = Math.floor(am.sphereCentreY - em);
              let bm = Math.floor(am.sphereCentreY + em);
              bm + 1 === this.heightmapVals.getOrGenerate(mm, xm, Om.d.GroundHeight) && bm++, Qm.set(mm, xm, am.caveType, Om.c.FloorY, Fm), Qm.set(mm, xm, am.caveType, Om.c.CeilingY, bm)
            }
          }
          removeCavesNearWater(mm, xm, Qm) {
            const am = this.heightmapVals.getOrGenerate(mm, xm, Om.d.CavesAllowedBelowY);
            if (am !== nm.j)
              for (let Xm = 0; Xm < this.numCaveTypes; Xm++) {
                if (Qm.get(mm, xm, Xm, Om.c.CeilingY) <= am) continue;
                Qm.get(mm, xm, Xm, Om.c.FloorY) <= am ? Qm.set(mm, xm, Xm, Om.c.CeilingY, am) : (Qm.set(mm, xm, Xm, Om.c.FloorY, nm.k), Qm.set(mm, xm, Xm, Om.c.CeilingY, nm.k))
              }
          }
        }
        Am.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
        const Zm = new ym.c("cave chunk metadata", 100, 6e4);
        class km {
          constructor(mm, xm, Qm, Om) {
            this.seed = mm, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCache = Zm.partition();
            let nm = 0;
            const gm = [],
              ym = [];
            {
              const {
                spaghettiCaveMetadata: xm,
                nextCaveType: Qm
              } = function(mm, xm) {
                const Qm = {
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
                  Xm = [...[{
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
                  }].map((mm => ({
                    ...Qm,
                    ...mm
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
                  Om = [];
                for (let nm = 0; nm < Xm.length; nm++) {
                  const Qm = Xm[nm];
                  let gm = 0;
                  for (const mm of Qm.caveYPerturbNoiseParams) gm += mm.amplitude;
                  for (let Xm = 0; Xm < Qm.count; Xm++) Om.push({
                    caveType: xm++,
                    caveEdgeNoiseGenerator: new am.g(Qm.caveEdgeNoiseParams, `${mm}CaveCutoff${nm}${Xm}`),
                    caveHeightNoiseGenerator: new am.j(Qm.caveHeightNoiseParams, Qm.caveHeightNoiseThresholdParams, `${mm}Cave${nm}${Xm}`),
                    caveHeightThreshold: Dm(Qm.caveHeightNoiseThresholdParams),
                    caveHeightMax: Qm.caveHeightMax,
                    caveHeightPercentageUpperBound: Qm.caveHeightPercentageUpperBound,
                    caveXZPerturbNoiseGenerator: new am.g(Qm.caveXZPerturbNoiseParams, `${mm}CaveHeightPerturb${nm}${Xm}`),
                    caveYPerturbNoiseGenerator: new am.g(Qm.caveYPerturbNoiseParams, `${mm}CaveHeightNoise${nm}${Xm}`),
                    caveCentreY: Qm.caveCentreYMin + gm
                  })
                }
                return {
                  spaghettiCaveMetadata: Om,
                  nextCaveType: xm
                }
              }(mm, nm);
              this.spaghettiCaveMetadata = xm, nm = Qm
            } {
              const {
                pitCaveMetadata: em,
                nextCaveType: Fm
              } = function(mm, xm, Qm, Om, nm, gm, ym) {
                const em = [{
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
                    fillBlockId: (0, Ym.B)(Om, Qm),
                    wallBlockIds: new cm.f([{
                      value: Qm.Stone.id,
                      weight: 3
                    }, {
                      value: Qm["Compressed Messy Stone"].id,
                      weight: 5
                    }, {
                      value: Qm.Magma.id,
                      weight: 1
                    }]),
                    ceilingParams: {
                      blockIds: 0,
                      minThickness: 2,
                      maxThickness: 5
                    },
                    numChunksBetweenPits: 2
                  }],
                  Fm = [];
                for (const Ym of em) {
                  let Qm = 0;
                  for (const mm of Ym.pitXZPerturbNoiseParams) Qm += mm.amplitude;
                  for (let Om = 0; Om < Ym.count; Om++) {
                    const Om = Fm.length,
                      em = new am.g(Ym.pitXZPerturbNoiseParams, `${mm}DistPitPerturb${Om}`),
                      bm = `${mm}PitGen${Om}`,
                      Vm = new Xm.d("cavePit", Ym.numChunksBetweenPits, !0, !1, bm, 100, xm),
                      Dm = new Km(xm, Vm, Ym.pitMaxWidth + 2 * Qm, bm);
                    console.assert(Dm.chunkSearchRadius <= Ym.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${Dm.chunkSearchRadius} ${Ym.numChunksBetweenPits/2}`);
                    const um = new cm.k(Ym.pitMinWidth, Ym.pitMaxWidth),
                      Pm = new cm.k(Ym.pitMinFloorY, Ym.pitMaxFloorY),
                      tm = new cm.k(Ym.pitMinHeight, Ym.pitMaxHeight),
                      Jm = new am.g(Ym.pitFloorYPerturbNoiseParams, `${mm}yPitPerturb${Om}`);
                    let Am = null;
                    null !== Ym.pitHeightPerturbNoiseParams && (Am = new am.g(Ym.pitHeightPerturbNoiseParams, `${mm}heightPitPerturb${Om}`));
                    const Zm = new am.g(Ym.pitMidpointNoiseParams, `${mm}edgesPitPerturb${Om}`),
                      km = nm++;
                    gm[km] = Ym.fillBlockId;
                    let om = null;
                    null !== Ym.wallBlockIds && (om = nm++, gm[om] = Ym.wallBlockIds);
                    let Sm = null,
                      Tm = null;
                    null !== Ym.ceilingParams && (Sm = nm++, Tm = new cm.k(Ym.ceilingParams.minThickness, Ym.ceilingParams.maxThickness), gm[Sm] = Ym.ceilingParams.blockIds), void 0 !== Ym.priority && (ym[km] = Ym.priority, null !== om && (ym[om] = Ym.priority), null !== Sm && (ym[Sm] = Ym.priority)), Fm.push({
                      caveType: km,
                      wallType: om,
                      ceilingType: Sm,
                      pitCeilingThicknessDistribution: Tm,
                      pitPointGenerator: Dm,
                      pitXZPerturbNoiseGenerator: em,
                      pitWidthDistribution: um,
                      pitLengthDistribution: um,
                      pitFloorYDistribution: Pm,
                      pitHeightDistribution: tm,
                      pitFloorYPerturbNoiseGenerator: Jm,
                      pitHeightPerturbNoiseGenerator: Am,
                      pitMidpointYPerturbNoiseGenerator: Zm
                    })
                  }
                }
                return {
                  pitCaveMetadata: Fm,
                  nextCaveType: nm
                }
              }(mm, xm, Qm, Om, nm, gm, ym);
              this.pitCaveMetadata = em, nm = Fm
            } {
              const {
                ravineCaveMetadata: Qm,
                nextCaveType: Om
              } = function(mm, xm, Qm) {
                const Om = {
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
                  nm = [];
                for (let gm = 0; gm < Om.count; gm++) {
                  const Ym = Om,
                    ym = new am.g(Ym.ravineXZPerturbNoiseParams, `${mm}DistRavPerturb${gm}`);
                  let em = 0;
                  for (const mm of Ym.ravineXZPerturbNoiseParams) em += mm.amplitude;
                  const Fm = new am.g(Ym.ravineYPerturbNoiseParams, `${mm}yRavinePerturb${gm}`),
                    bm = `${mm}RavineGen${gm}`,
                    Vm = new Xm.d("caveRav", Ym.numChunksBetweenRavines, !0, !1, bm, 100, xm),
                    Dm = new Km(xm, Vm, Math.max(Ym.ravineMaxLength, Ym.ravineMaxWidth) + 2 * em, bm);
                  console.assert(Dm.chunkSearchRadius <= Ym.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${Dm.chunkSearchRadius} ${Ym.numChunksBetweenRavines/2}`);
                  const um = new cm.k(Ym.ravineMinWidth, Ym.ravineMaxWidth),
                    Pm = new cm.k(Ym.ravineMinLength, Ym.ravineMaxLength),
                    tm = new cm.k(Ym.ravineMinFloorY, Ym.ravineMaxFloorY, !0),
                    Jm = new cm.k(Ym.ravineMinHeight, Ym.ravineMaxHeight),
                    Am = new cm.m(-1, 1);
                  nm.push({
                    caveType: Qm++,
                    ravinePointGenerator: Dm,
                    ravineXZPerturbNoiseGenerator: ym,
                    ravineYPerturbNoiseGenerator: Fm,
                    ravineWidthDistribution: um,
                    ravineLengthDistribution: Pm,
                    ravineFloorYDistribution: tm,
                    ravineHeightDistribution: Jm,
                    ravineXZDirectionDistribution: Am
                  })
                }
                return {
                  ravineCaveMetadata: nm,
                  nextCaveType: Qm
                }
              }(mm, xm, nm);
              this.ravineCaveMetadata = Qm, nm = Om
            } {
              const {
                sphereCaveMetadata: Qm,
                nextCaveType: Om
              } = function(mm, xm, Qm) {
                const Om = {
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
                  nm = [];
                for (let gm = 0; gm < Om.count; gm++) {
                  const Ym = Om,
                    ym = new am.g(Ym.sphereXZPerturbNoiseParams, `${mm}DistSpherePerturb${gm}`);
                  let em = 0;
                  for (const mm of Ym.sphereXZPerturbNoiseParams) em += mm.amplitude;
                  const Fm = `${mm}SphereGen${gm}`,
                    bm = new Xm.d("caveSph", Ym.numChunksBetweenSpheres, !0, !1, Fm, 100, xm),
                    Vm = new Km(xm, bm, 2 * (Ym.sphereMaxRadius + em), Fm);
                  console.assert(Vm.chunkSearchRadius <= Ym.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${Vm.chunkSearchRadius} ${Ym.numChunksBetweenSpheres/2}`);
                  const Dm = new cm.k(Ym.sphereMinRadius, Ym.sphereMaxRadius, !0),
                    um = new cm.k(Ym.sphereMinCentreY, Ym.sphereMaxCentreY);
                  nm.push({
                    caveType: Qm,
                    spherePointGenerator: Vm,
                    sphereXZPerturbNoiseGenerator: ym,
                    sphereRadiusDistribution: Dm,
                    sphereCentreYDistribution: um
                  })
                }
                return {
                  sphereCaveMetadata: nm,
                  nextCaveType: Qm
                }
              }(mm, xm, nm);
              this.sphereCaveMetadata = Qm, nm = Om
            }
            this.numCaveTypes = nm;
            for (let am = 0; am < this.numCaveTypes; am++) void 0 === gm[am] && (gm[am] = 0), void 0 === ym[am] && (ym[am] = 0);
            this.caveTypeToBlockId = gm, this.caveTypePrioritization = ym.map(((mm, xm) => ({
              caveType: xm,
              priority: mm
            }))).sort(((mm, xm) => mm.priority - xm.priority)).map((mm => {
              let {
                caveType: xm
              } = mm;
              return xm
            }))
          }
          getOrCreateCaveGeneratorForChunk(mm, xm, Qm) {
            const am = this.getOrBuildCaveMetadataForChunk(mm, xm);
            return new Am(Qm, am.spaghettiCaveMetadataForChunk, am.pitCaveMetadataForChunk, am.ravineCaveMetadataForChunk, am.sphereCaveMetadataForChunk, this.numCaveTypes)
          }
          getOrBuildCaveMetadataForChunk(mm, xm) {
            const Qm = this.perChunkCache.get(mm, xm);
            if (!(0, Ym.F)(Qm)) return Qm;
            const am = [(0, Ym.p)(mm), (0, Ym.p)(xm)],
              Xm = {
                spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
                pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(am),
                ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(am),
                sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(am)
              };
            return this.perChunkCache.set(mm, xm, Xm), Xm
          }
          buildPitCaveMetadataForChunk(mm) {
            const xm = [];
            for (let Xm = 0; Xm < this.pitCaveMetadata.length; Xm++) {
              const Om = this.pitCaveMetadata[Xm],
                nm = Om.pitPointGenerator.getSurroundingFeatures(mm[0], mm[1]);
              for (const mm of nm) {
                var Qm, am;
                const nm = mm[0],
                  gm = mm[1],
                  Ym = new cm.h(`pit${nm}|${gm}|${Xm}${this.seed}`),
                  Km = Om.pitWidthDistribution.sample(Ym) >> 1,
                  ym = Om.pitLengthDistribution.sample(Ym) >> 1,
                  em = nm - Km,
                  Fm = nm + Km,
                  bm = gm - ym,
                  Vm = gm + ym,
                  Dm = Om.pitXZPerturbNoiseGenerator.maxMagnitude(),
                  um = Om.pitFloorYDistribution.sample(Ym),
                  Pm = Om.pitHeightDistribution.sample(Ym),
                  tm = null !== (Qm = null === (am = Om.pitCeilingThicknessDistribution) || void 0 === am ? void 0 : am.sample(Ym)) && void 0 !== Qm ? Qm : 0;
                xm.push({
                  caveType: Om.caveType,
                  wallType: Om.wallType,
                  ceilingType: Om.ceilingType,
                  pitCeilingThickness: tm,
                  pitMinX: em,
                  pitMaxX: Fm,
                  pitMinZ: bm,
                  pitMaxZ: Vm,
                  reachMinX: em - Dm,
                  reachMaxX: Fm + Dm,
                  reachMinZ: bm - Dm,
                  reachMaxZ: Vm + Dm,
                  pitFloorY: um,
                  pitHeight: Pm,
                  pitXZPerturbNoiseGenerator: Om.pitXZPerturbNoiseGenerator,
                  pitFloorYPerturbNoiseGenerator: Om.pitFloorYPerturbNoiseGenerator,
                  pitHeightPerturbNoiseGenerator: Om.pitHeightPerturbNoiseGenerator,
                  pitMidpointYPerturbNoiseGenerator: Om.pitMidpointYPerturbNoiseGenerator
                })
              }
            }
            return xm
          }
          buildRavineCaveMetadataForChunk(mm) {
            const xm = [];
            for (let Qm = 0; Qm < this.ravineCaveMetadata.length; Qm++) {
              const Xm = this.ravineCaveMetadata[Qm],
                Om = Xm.ravinePointGenerator.getSurroundingFeatures(mm[0], mm[1]);
              for (const mm of Om) {
                const Om = mm[0],
                  nm = mm[1],
                  gm = new cm.h(`rav${Om}|${nm}|${Qm}${this.seed}`),
                  Ym = Xm.ravineWidthDistribution.sample(gm),
                  Km = Xm.ravineLengthDistribution.sample(gm),
                  ym = Xm.ravineFloorYDistribution.sample(gm),
                  em = Xm.ravineHeightDistribution.sample(gm),
                  Fm = [Xm.ravineXZDirectionDistribution.sample(gm), Xm.ravineXZDirectionDistribution.sample(gm)];
                (0, am.E)(Fm);
                const bm = Math.SQRT2 * Xm.ravineXZPerturbNoiseGenerator.maxMagnitude(),
                  Vm = Km + bm,
                  Dm = Math.hypot(Fm[0], Fm[1]);
                xm.push({
                  caveType: Xm.caveType,
                  ravineCentre: mm,
                  ravineWidth: Ym,
                  ravineLength: Km,
                  ravineFloorY: ym,
                  ravineHeight: em,
                  ravineDirection: Fm,
                  reachDistanceSquared: Vm * Vm,
                  axisNormalX: -Fm[1] / Dm,
                  axisNormalZ: Fm[0] / Dm,
                  reachFromAxis: Math.max(Ym, 0) + bm,
                  ravineXZPerturbNoiseGenerator: Xm.ravineXZPerturbNoiseGenerator,
                  ravineYPerturbNoiseGenerator: Xm.ravineYPerturbNoiseGenerator
                })
              }
            }
            return xm
          }
          buildSphereCaveMetadataForChunk(mm) {
            const xm = [];
            for (let Qm = 0; Qm < this.sphereCaveMetadata.length; Qm++) {
              const am = this.sphereCaveMetadata[Qm],
                Xm = am.spherePointGenerator.getSurroundingFeatures(mm[0], mm[1]);
              for (const mm of Xm) {
                const Xm = mm[0],
                  Om = mm[1],
                  nm = new cm.h(`sph${Xm}|${Om}|${Qm}${this.seed}`),
                  gm = am.sphereRadiusDistribution.sample(nm),
                  Ym = gm * gm,
                  Km = am.sphereCentreYDistribution.sample(nm),
                  ym = gm + Math.SQRT2 * am.sphereXZPerturbNoiseGenerator.maxMagnitude();
                xm.push({
                  caveType: am.caveType,
                  sphereRadiusSquared: Ym,
                  sphereCentreX: Xm,
                  sphereCentreY: Km,
                  sphereCentreZ: Om,
                  reachDistanceSquared: ym * ym,
                  sphereXZPerturbNoiseGenerator: am.sphereXZPerturbNoiseGenerator
                })
              }
            }
            return xm
          }
        }
        var om = Qm(422),
          Sm = Qm(66670);
        class Tm {
          constructor(mm) {
            this.itemMetadata = mm
          }
          getPossibleEnchantmentsForItem(mm) {
            var xm, Qm;
            if (!Object.hasOwn(this.itemMetadata, mm)) return [];
            const am = this.itemMetadata[mm].name;
            return null !== (xm = null !== (Qm = rm[am]) && void 0 !== Qm ? Qm : rm[am.slice(am.lastIndexOf(" ") + 1)]) && void 0 !== xm ? xm : []
          }
          chooseRandomEnchantmentAttributes(mm, xm, Qm, am) {
            const Xm = [...Qm],
              Om = {
                enchantments: {},
                enchantmentTier: xm,
                id: am
              },
              nm = dm[xm];
            for (let Ym = 0; Ym < nm; Ym++) {
              var gm;
              if (0 === Xm.length) {
                console.warn("Ran out of enchantments to choose from");
                break
              }
              const {
                enchantments: xm
              } = Om, Qm = Xm[Math.floor(mm.next() * Xm.length)];
              xm[Qm] = (null !== (gm = xm[Qm]) && void 0 !== gm ? gm : 0) + 1, xm[Qm] >= sm && Xm.splice(Xm.indexOf(Qm), 1)
            }
            return Om
          }
        }
        const rm = {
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
          dm = {
            "Tier 1": 1,
            "Tier 2": 2,
            "Tier 3": 3,
            "Tier 4": 4,
            "Tier 5": 5
          },
          sm = 3;
        const Gm = [0, 90, 180, 270],
          fm = /^(meta\|rot\d)\|([lrud]+)$/,
          hm = "nesw",
          Um = /^meta\|([nesw]*)\|?(Stacked)?$/,
          Nm = ["nx", "px", "ny", "py", "nz", "pz"],
          wm = [
            [-1, 0, 0],
            [1, 0, 0],
            [0, -1, 0],
            [0, 1, 0],
            [0, 0, -1],
            [0, 0, 1]
          ],
          Im = /^meta\|conn\|([a-z_]+)$/;

        function Em(mm, xm, Qm) {
          const am = new Set(mm.split("_").map((mm => {
            const [am, Xm, Om] = wm[Nm.indexOf(mm)];
            let [nm, gm] = [am, Om];
            Qm && ([nm, gm] = [gm, nm]);
            for (let Qm = 0; Qm < xm; Qm++)[nm, gm] = [-gm, nm];
            return wm.findIndex((mm => mm[0] === nm && mm[1] === Xm && mm[2] === gm))
          })));
          return Nm.filter(((mm, xm) => am.has(xm))).join("_")
        }
        const Bm = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
          pm = /(?:^| )Glass Pane$/,
          lm = /^Patterned .+ Glass Pane$/,
          Mm = /^meta\|([xz])(?:\|([a-z_]+))?$/,
          im = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
          Wm = {
            x: "ny_py_nz_pz",
            z: "nx_px_ny_py"
          };

        function jm(mm) {
          const xm = mm.split("_").filter((mm => !mm.endsWith("y")));
          return 2 !== xm.length ? void 0 : xm[0][0] === xm[1][0] ? "z" : "x"
        }
        const qm = function(mm) {
          const xm = new WeakMap;
          return (Qm, am) => {
            let Xm = xm.get(Qm);
            return void 0 === Xm && (Xm = mm(Qm, am), xm.set(Qm, Xm)), Xm
          }
        }((mm => new zm(mm)));
        class zm {
          constructor(mm) {
            this.blockMetadata = mm, this.blockIdMappings = new Map, this.maxBlockId = void 0;
            const xm = new Set(Object.keys(mm).map((xm => mm[xm].id)));
            xm.add(0), this.maxBlockId = Math.max(...xm)
          }
          static
          for (mm) {
            return qm(mm)
          }
          getBlockIdMapping(mm, xm) {
            const Qm = this.getBlockIdMappingKey(mm, xm);
            let am = this.blockIdMappings.get(Qm);
            return void 0 === am && Gm.includes(mm) && (am = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, mm, xm), this.blockIdMappings.set(Qm, am)), am
          }
          turnBlockId(mm, xm, Qm) {
            return this.mapBlockId(this.blockMetadata[mm], xm, this.getRotationMapping(xm, Qm), Qm)
          }
          getBlockIdMappingKey(mm, xm) {
            return `r${mm}|m${Number(xm)}`
          }
          createBlockIdMapping(mm, xm, Qm, am) {
            const Xm = new Uint16Array(xm + 1),
              Om = this.getRotationMapping(Qm, am);
            for (const nm in mm) {
              const xm = mm[nm];
              Xm[xm.id] = this.mapBlockId(xm, Qm, Om, am)
            }
            return Xm
          }
          getRotationMapping(mm, xm) {
            const Qm = Math.round(mm / 90),
              am = new Uint8Array(4);
            for (let Xm = 0; Xm < 4; Xm++) am[Xm] = (4 + Xm - Qm) % 4;
            if (xm) {
              let mm = am[0];
              am[0] = am[1], am[1] = mm, mm = am[2], am[2] = am[3], am[3] = mm
            }
            return am
          }
          mapBlockId(mm, xm, Qm, am) {
            var Xm, Om, nm, gm;
            const {
              blockMetadata: Ym
            } = this, cm = Math.round(xm / 90), {
              id: Km,
              meta: ym
            } = mm, {
              rot: em,
              rootName: Fm,
              metaStr: bm
            } = ym;
            let Vm;
            const [, Dm, um] = null !== (Xm = Um.exec(bm)) && void 0 !== Xm ? Xm : [], Pm = !0 === (null === (Om = Ym[Fm]) || void 0 === Om ? void 0 : Om.connectedTexture) ? null === (nm = Im.exec(bm)) || void 0 === nm ? void 0 : nm[1] : void 0, tm = !0 === (null === (gm = Ym[Fm]) || void 0 === gm ? void 0 : gm.connectedTexture) ? Bm.exec(bm) : null;
            if (null !== tm) {
              var Jm, Am, Zm;
              const [, mm, Xm] = tm, Om = `${Fm}|${mm}`, nm = Ym[Fm], gm = null !== (Jm = Ym[Om]) && void 0 !== Jm ? Jm : nm.rootMetaDesc === Om ? nm : void 0, ym = void 0 === gm ? void 0 : Ym[this.mapBlockId(gm, xm, Qm, am)], em = null === ym || void 0 === ym ? void 0 : ym.name;
              Vm = null !== (Am = null === (Zm = Ym[`${void 0===em||em.includes("|meta|")?em:`${em}|meta|rot1`}|conn|${Em(Xm,cm,am)}`]) || void 0 === Zm ? void 0 : Zm.id) && void 0 !== Am ? Am : Km
            } else if (pm.test(Fm)) {
              var km, om;
              Vm = null !== (km = null === (om = Ym[function(mm, xm, Qm, am) {
                var Xm, Om;
                const nm = mm => (Number(am) + Qm) % 2 === 0 ? mm : "x" === mm ? "z" : "x",
                  [, gm, Ym] = null !== (Xm = im.exec(xm)) && void 0 !== Xm ? Xm : [];
                if (void 0 !== gm) {
                  const xm = Em(gm, Qm, am),
                    Xm = null !== Ym && void 0 !== Ym ? Ym : jm(gm),
                    Om = Xm && nm(Xm);
                  return `${mm}|meta|arms|${xm}${Om===jm(xm)?"":`|${Om}`}`
                }
                const [, cm = "z", Km] = null !== (Om = Mm.exec(xm)) && void 0 !== Om ? Om : [], ym = nm(cm);
                if (lm.test(mm)) return "z" === ym ? mm : `${mm}|meta|x`;
                const em = null !== Km && void 0 !== Km ? Km : Wm[cm],
                  Fm = "none" === em ? "" : Em(em, Qm, am);
                return "z" === ym && Fm === Wm.z ? mm : `${mm}|meta|${ym}|${""===Fm?"none":Fm}`
              }(Fm, bm, cm, am)]) || void 0 === om ? void 0 : om.id) && void 0 !== km ? km : Km
            } else if (void 0 !== Pm) {
              var Sm, Tm;
              Vm = null !== (Sm = null === (Tm = Ym[`${Fm}|meta|conn|${Em(Pm,cm,am)}`]) || void 0 === Tm ? void 0 : Tm.id) && void 0 !== Sm ? Sm : Km
            } else if (void 0 !== Dm) {
              var rm, dm;
              Vm = null !== (rm = null === (dm = Ym[`${Fm}|meta|${[hm.split("").filter(((mm,xm)=>Dm.split("").some((mm=>{const Qm=hm.indexOf(mm);return((am?3-Qm:Qm)+cm)%4===xm})))).join(""),um].filter(Boolean).join("|")}`]) || void 0 === dm ? void 0 : dm.id) && void 0 !== rm ? rm : Km
            } else if (null === em) Vm = Km;
            else {
              var sm, Gm, Nm;
              const mm = Qm[em - 1] + 1;
              let xm = bm.replace(`rot${em}`, `rot${mm}`);
              am && ym.stairsCorner && (xm = xm.replace(/(Left|Right)$/, (mm => "Left" === mm ? "Right" : "Left"))), am && "Chest" === Fm && (xm = xm.replace(/\|(left|right)$/, ((mm, xm) => "left" === xm ? "|right" : "|left"))), am && "door" === (null === (sm = Ym[Fm]) || void 0 === sm ? void 0 : sm.model) && (xm = xm.endsWith("|right") ? xm.slice(0, -6) : `${xm}|right`);
              const Xm = fm.exec(xm);
              if (am && null !== Xm) {
                const mm = "lrud".split("").filter((mm => Xm[2].includes("l" === mm ? "r" : "r" === mm ? "l" : mm)));
                xm = `${Xm[1]}|${mm.join("")}`
              }
              const Om = `${Fm}|${xm}`;
              if (Vm = null !== (Gm = null === (Nm = Ym[Om]) || void 0 === Nm ? void 0 : Nm.id) && void 0 !== Gm ? Gm : null, null === Vm) {
                const mm = Ym[Fm];
                Vm = mm.rootMetaDesc === Om ? mm.id : Km
              }
            }
            return Vm
          }
        }
        var Lm = Qm(66553),
          Cm = Qm.n(Lm);
        let Rm = (mm, xm, Qm) => {
            let am = (2 << Math.log(mm.length - 1) / Math.LN2) - 1,
              Xm = -~(1.6 * am * xm / mm.length);
            return function() {
              let Om = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm,
                nm = "";
              for (;;) {
                let xm = Qm(Xm),
                  gm = 0 | Xm;
                for (; gm--;)
                  if (nm += mm[xm[gm] & am] || "", nm.length === Om) return nm
              }
            }
          },
          Hm = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
        var mx = Qm(66693),
          xx = Qm(66593),
          Qx = Qm(66708);
        const ax = [0, -1, 0],
          Xx = [0, 1, 0],
          Ox = [-1, 0, 0],
          nx = [1, 0, 0],
          gx = [0, 0, -1],
          Yx = [0, 0, 1];

        function vx(mm, xm) {
          const {
            Ex: Qm,
            Wx: am,
            shallowClusterY: Xm,
            deepClusterY: Om
          } = mm;
          if (void 0 === am || void 0 === Xm || void 0 === Om) return Qm;
          return Qm + (am - Qm) * Math.max(0, Math.min(1, (Xm - xm) / (Xm - Om)))
        }

        function cx(mm, xm, Qm) {
          const am = [];
          return Qm.Nx && am.push({
            offset: ax,
            qY: mm[xm].id
          }), Qm.wx && am.push({
            offset: Ox,
            qY: mm[`${xm}|meta|rot2|side`].id
          }, {
            offset: nx,
            qY: mm[`${xm}|meta|rot4|side`].id
          }, {
            offset: gx,
            qY: mm[`${xm}|meta|rot1|side`].id
          }, {
            offset: Yx,
            qY: mm[`${xm}|meta|rot3|side`].id
          }), Qm.Ix && am.push({
            offset: Xx,
            qY: mm[`${xm}|meta|rot1|top`].id
          }), am
        }

        function Kx(mm, xm) {
          return null === xm ? function(mm) {
            return [{
              seedPrefix: "crystal",
              anchorOptions: cx(mm, "Crystal", {
                Nx: !0,
                wx: !0,
                Ix: !0
              }),
              clusterBoxSize: 4,
              Bx: .8,
              lx: 0,
              Ex: .12,
              Wx: .25,
              shallowClusterY: -20,
              deepClusterY: -85
            }, {
              seedPrefix: "mushroom",
              anchorOptions: cx(mm, "Glowing Mushroom", {
                Nx: !0,
                wx: !0,
                Ix: !1
              }),
              clusterBoxSize: 4,
              Bx: .7,
              lx: 2,
              Ex: .58
            }]
          }(mm) : xm.map((xm => function(mm, xm) {
            const Qm = xm.Mx;
            return {
              seedPrefix: xm.blockName,
              anchorOptions: cx(mm, xm.blockName, {
                Nx: xm.Nx,
                wx: xm.wx,
                Ix: xm.Ix
              }),
              clusterBoxSize: 4,
              Bx: xm.Bx,
              lx: xm.lx,
              Ex: xm.Ex,
              Wx: null === Qm || void 0 === Qm ? void 0 : Qm.Wx,
              shallowClusterY: null === Qm || void 0 === Qm ? void 0 : Qm.jx,
              deepClusterY: null === Qm || void 0 === Qm ? void 0 : Qm.qx
            }
          }(mm, xm)))
        }

        function yx(mm, xm, Qm, am, Xm) {
          for (let gm = 0; gm < Qm.numCaveTypes; gm++) {
            if (am && 0 !== Qm.caveTypeToBlockIds[gm]) continue;
            const Ym = Qm.getOrGenerate(mm, xm, gm, Om.c.FloorY);
            if (Ym === nm.k) continue;
            Fx(Xm, Ym, Qm.getOrGenerate(mm, xm, gm, Om.c.CeilingY))
          }
        }

        function ex(mm, xm, Qm, am) {
          const Xm = [];
          return yx(mm, xm, Qm, am, Xm), Xm
        }

        function Fx(mm, xm, Qm) {
          let am = 0;
          for (; am < mm.length;) {
            const Xm = mm[am];
            if (xm > Xm.ceilingY) break;
            Qm < Xm.floorY ? am++ : (xm = Math.min(Xm.floorY, xm), Qm = Math.max(Xm.ceilingY, Qm), mm.splice(am, 1))
          }
          mm.splice(am, 0, {
            floorY: xm,
            ceilingY: Qm
          })
        }
        class bx {
          constructor(mm) {
            this.caveHeightmapVals = mm
          }
          generate(mm, xm) {
            return ex(mm, xm, this.caveHeightmapVals, !1)
          }
        }
        class Vx {
          constructor(mm, xm, Qm, am) {
            this.caveHeightmapVals = mm, this.heightmapVals = xm, this.surfaceMargin = Qm, this.minCaveHeight = am
          }
          generate(mm, xm) {
            const Qm = ex(mm, xm, this.caveHeightmapVals, !0);
            if (0 === Qm.length) return Qm;
            const am = this.heightmapVals.getOrGenerate(mm, xm, Om.d.GroundHeight) - this.surfaceMargin,
              {
                minCaveHeight: Xm
              } = this,
              nm = [];
            for (const Om of Qm) {
              const mm = Math.min(Om.ceilingY, am);
              mm - Om.floorY + 1 < Xm || nm.push(mm === Om.ceilingY ? Om : {
                floorY: Om.floorY,
                ceilingY: mm
              })
            }
            return nm
          }
        }
        class Dx {
          constructor(mm, xm, Qm, Xm) {
            this.heightmapVals = mm, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new am.n(new bx(xm)), this.decoratableCavesCache = new am.n(new Vx(xm, mm, Qm, Xm))
          }
          getAllCaves(mm, xm) {
            return this.allCavesCache.getOrGenerate(mm, xm)
          }
          getGroundHeight(mm, xm) {
            return this.heightmapVals.getOrGenerate(mm, xm, Om.d.GroundHeight)
          }
          getDecoratableCaves(mm, xm) {
            return this.decoratableCavesCache.getOrGenerate(mm, xm)
          }
        }

        function ux(mm, xm, Qm, am) {
          if (xm > am.getGroundHeight(mm, Qm)) return !1;
          const Xm = am.getAllCaves(mm, Qm);
          for (const Om of Xm)
            if (xm >= Om.floorY && xm <= Om.ceilingY) return !1;
          return !0
        }

        function Px(mm, xm, Qm, am, Xm, Om) {
          let nm = null;
          const gm = [];
          for (const Ym of am) {
            ux(mm + Ym.offset[0], xm + Ym.offset[1], Qm + Ym.offset[2], Om) && (Ym.offset === ax ? nm = Ym : gm.push(Ym))
          }
          return null !== nm ? nm : 0 === gm.length ? null : gm[Math.floor(Xm * gm.length)]
        }
        class tx {
          constructor(mm, xm, Qm) {
            let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            this.vy = xm, this.seed = Qm, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
            const Om = Kx(mm, am);
            let nm = 0,
              gm = 0;
            for (const Xm of Om) {
              var Ym;
              if (!Number.isInteger(Xm.clusterBoxSize) || Xm.clusterBoxSize < 2 || Xm.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${Xm.seedPrefix}" has invalid clusterBoxSize (${Xm.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs at least one cell per axis).`);
              const mm = Xm.clusterBoxSize >> 1;
              mm > nm && (nm = mm), gm += Math.max(Xm.Ex, null !== (Ym = Xm.Wx) && void 0 !== Ym ? Ym : Xm.Ex)
            }
            if (gm > 1) throw new Error(`Cave decoration cluster chances sum to ${gm} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
            this.pointsGen = new Xm.d("caveDeco", 10, !1, !0, Qm, 4, xm, null, !0), this.pointsGen.assertReachableFromChunkCentre(xm, nm), this.configs = Om, this.maxHalfBox = nm
          }
          getDecorationsForChunkColumn(mm, xm, Qm, am) {
            const Xm = [],
              Om = this.vy,
              nm = mm + Om,
              gm = xm + Om,
              Ym = new Dx(Qm, am, 4, 3),
              cm = mm + (Om >> 1),
              Km = xm + (Om >> 1),
              ym = this.pointsGen.getPointsAroundPoint(cm, Km),
              em = this.maxHalfBox;
            for (const Fm of ym) {
              const Qm = Fm[0],
                am = Fm[1];
              Qm + em <= mm || Qm - em >= nm || am + em <= xm || am - em >= gm || this.collectClusterPlacements(Qm, am, mm, nm, xm, gm, Ym, Xm)
            }
            return Xm
          }
          static addCaveDecorationsToChunk(mm, xm, Qm, am, Xm, Om) {
            const nm = Qm + Xm;
            for (const gm of Om) gm.y >= Qm && gm.y < nm && mm.set(gm.x - xm, gm.y - Qm, gm.z - am, gm.qY)
          }
          collectClusterPlacements(mm, xm, Qm, am, Xm, Om, nm, gm) {
            const Ym = nm.getDecoratableCaves(mm, xm);
            if (0 === Ym.length) return;
            const Km = new cm.h(`${this.seed}|${mm}|${xm}|cluster`),
              ym = Km.next(),
              em = Km.next(),
              Fm = Km.next(),
              bm = Ym[Math.floor(ym * Ym.length)],
              Vm = bm.floorY + Math.floor(em * (bm.ceilingY - bm.floorY + 1));
            let Dm = 0,
              um = null;
            for (const cm of this.configs)
              if (Dm += vx(cm, Vm), Fm < Dm) {
                um = cm;
                break
              } if (null === um) return;
            const Pm = [];
            if (this.scatterClusterCells(mm, Vm, xm, um, nm, Km, Pm), !(Pm.length < um.lx))
              for (const cm of Pm) cm.x >= Qm && cm.x < am && cm.z >= Xm && cm.z < Om && gm.push(cm)
          }
          scatterClusterCells(mm, xm, Qm, am, Xm, Om, nm) {
            const {
              clusterBoxSize: gm,
              Bx: Ym,
              anchorOptions: cm
            } = am, Km = gm >> 1, ym = mm - Km, em = xm - Km, Fm = Qm - Km;
            for (let bm = 0; bm < Km; bm++)
              for (let mm = 0; mm < Km; mm++)
                for (let xm = 0; xm < Km; xm++) {
                  const Qm = Om.next(),
                    am = Om.next(),
                    gm = Om.next();
                  if (Qm >= Ym) continue;
                  const Km = Math.floor(8 * am),
                    Vm = ym + 2 * bm + (1 & Km),
                    Dm = em + 2 * mm + (Km >> 1 & 1),
                    um = Fm + 2 * xm + (Km >> 2 & 1);
                  if (!Jx(Vm, Dm, um, Xm)) continue;
                  const Pm = Px(Vm, Dm, um, cm, gm, Xm);
                  null !== Pm && nm.push({
                    x: Vm,
                    y: Dm,
                    z: um,
                    qY: Pm.qY
                  })
                }
          }
        }

        function Jx(mm, xm, Qm, am) {
          const Xm = am.getDecoratableCaves(mm, Qm);
          for (const Om of Xm)
            if (xm >= Om.floorY && xm <= Om.ceilingY) return !0;
          return !1
        }
        var Ax = Qm(66657),
          Zx = Qm(66585);
        const kx = [{
          blockName: "Moonstone Ore",
          radius: 2,
          aQ: 40,
          Ax: -85,
          Zx: -85,
          OQ: .5
        }, {
          blockName: "Diamond Ore",
          radius: 2,
          aQ: 13,
          Ax: -100,
          Zx: -85,
          OQ: .28
        }, {
          blockName: "Gold Ore",
          radius: 2,
          aQ: 10,
          Ax: -100,
          Zx: -75,
          OQ: .4
        }, {
          blockName: "Iron Ore",
          radius: 2,
          aQ: 5,
          Ax: -80,
          Zx: 15,
          OQ: .5
        }, {
          blockName: "Coal Ore",
          radius: 3,
          aQ: 4,
          Ax: -60,
          Zx: 40,
          OQ: .5
        }];
        class ox {
          constructor(mm, xm, Qm, am) {
            this.seed = xm, this.vy = Qm, this.xQ = void 0, this.xQ = am.map((am => {
              const Om = new Xm.d("ore", am.aQ, !1, !0, `${xm}${am.blockName}`, 20, Qm, null, !0);
              return Om.assertReachableFromChunkCentre(Qm, am.radius), {
                qY: (0, Ym.B)(am.blockName, mm),
                radius: am.radius,
                aQ: am.aQ,
                Ax: am.Ax,
                Zx: am.Zx,
                OQ: am.OQ,
                pointGenerator: Om
              }
            }))
          }
          getOreBlocksForChunk(mm, xm) {
            const Qm = [],
              Xm = new cm.h(`${mm}${xm}${this.seed}oreExists`);
            for (const Om of this.xQ) {
              const nm = Om.pointGenerator.getPointsAroundPoint(mm + this.vy / 2, xm + this.vy / 2),
                gm = mm + this.vy + Om.radius,
                Ym = mm - Om.radius - 1,
                Km = xm + this.vy + Om.radius,
                ym = xm - Om.radius - 1;
              for (const em of nm) {
                if (em[0] >= gm || em[0] <= Ym || em[1] >= Km || em[1] <= ym) continue;
                const nm = new cm.h(`${em[0]}${em[1]}${this.seed}ore`),
                  Fm = Math.floor(nm.next() * (Om.Zx + 1 - Om.Ax)) + Om.Ax,
                  bm = Math.max(mm, em[0] - Om.radius),
                  Vm = Math.min(mm + this.vy - 1, em[0] + Om.radius),
                  Dm = Math.max(xm, em[1] - Om.radius),
                  um = Math.min(xm + this.vy - 1, em[1] + Om.radius);
                for (let mm = bm; mm <= Vm; mm++)
                  for (let xm = Dm; xm <= um; xm++) {
                    (0, am.C)(em, mm, xm) > Om.radius || (Xm.next() >= Om.OQ || Qm.push(mm, Fm, xm, Om.qY))
                  }
              }
            }
            return new Int32Array(Qm)
          }
          addOresToChunk(mm, xm, Qm, am, Xm, nm, gm) {
            const Ym = Qm + this.vy,
              cm = gm.length;
            for (let Km = 0; Km < cm; Km += 4) {
              const cm = gm[Km + 1];
              if (cm < Qm || cm >= Ym) continue;
              const ym = gm[Km],
                em = gm[Km + 2];
              if (cm < nm.get(ym, em, Om.d.GroundHeight) - Xm) {
                const Xm = gm[Km + 3];
                mm.set(ym - xm, cm - Qm, em - am, Xm)
              }
            }
          }
        }
        class Sx {
          constructor() {
            this.blocks = [], this.startY = 0
          }
          set(mm, xm, Qm, am) {
            return this.blocks.push(mm, this.startY + xm, Qm, am), am
          }
        }
        class Tx {
          constructor(mm, xm, Qm, am) {
            this.vy = mm, this.biomeSelector = xm, this.seed = Qm, this.random = new cm.h(""), this.lilyPadId = void 0, this.lilyPadId = am["Lily Pad"].id
          }
          getInfoForChunkColumn(mm, xm, Qm, am, Xm, gm) {
            const Ym = [],
              cm = [],
              Km = [],
              ym = new Sx;
            let em = 1 / 0,
              Fm = -1 / 0,
              bm = !1;
            for (let Vm = mm; Vm < mm + this.vy; Vm++)
              for (let Dm = xm; Dm < xm + this.vy; Dm++) {
                const um = this.biomeSelector.getBiomeFromId(Xm.biomeIds.get(Vm, Dm)),
                  tm = Qm.getOrGenerate(Vm, Dm, Om.d.GroundHeight),
                  Jm = Qm.getOrGenerate(Vm, Dm, Om.d.WaterHeight);
                em = Math.min(em, tm), Fm = Math.max(Fm, tm);
                const Am = Vm - mm,
                  Zm = Dm - xm;
                if (Jm !== nm.m) {
                  bm = !0, tm < Jm && Ym.push(Am, Zm, tm + 1, Jm, um.topwaterBlockType), um.hasScatteredLakes && 1 === Qm.getOrGenerate(Vm, Dm, Om.d.IsLake) && (this.random.reseed(`${Vm}|${Dm}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(Vm, Dm, Qm) && Km.push(Am, Jm + 1, Zm, this.lilyPadId));
                  continue
                }
                let km = um.floraGenerator;
                if (um.hasScatteredLakes && this.isBesideLake(Vm, Dm, Qm) && (this.random.reseed(`${Vm}|${Dm}|${this.seed}oasisShore`), this.random.next() < .85 && (cm.push(Am, tm, Zm), km = this.biomeSelector.baseBiome.floraGenerator)), !Pm.isInCave(Vm, tm, Dm, am) && !mx.c.isWithinFixedPointPrefab(Vm, Dm, gm))
                  for (let Qm = tm + 1; Qm <= tm + um.maxFloraHeight; Qm += this.vy) ym.startY = Qm, km.addBiomeFloraToColumn(ym, mm, xm, Vm, Qm, Dm, tm)
              }
            return {
              minTerrainHeight: em,
              maxTerrainHeight: Fm,
              hasWater: bm,
              water: new Int32Array(Ym),
              banks: new Int32Array(cm),
              flora: new Int32Array(ym.blocks),
              lilyPads: new Int32Array(Km)
            }
          }
          static hasFloraAt(mm, xm, Qm, am) {
            let {
              flora: Xm
            } = mm;
            for (let Om = 0; Om < Xm.length; Om += 4)
              if (Xm[Om] === xm && Xm[Om + 2] === Qm && am.has(Xm[Om + 3])) return !0;
            return !1
          }
          isInsideWater(mm, xm, Qm) {
            return Qm.getOrGenerate(mm + 1, xm, Om.d.WaterHeight) !== nm.m && Qm.getOrGenerate(mm - 1, xm, Om.d.WaterHeight) !== nm.m && Qm.getOrGenerate(mm, xm + 1, Om.d.WaterHeight) !== nm.m && Qm.getOrGenerate(mm, xm - 1, Om.d.WaterHeight) !== nm.m
          }
          isBesideLake(mm, xm, Qm) {
            return this.isLakeWater(mm + 1, xm, Qm) || this.isLakeWater(mm - 1, xm, Qm) || this.isLakeWater(mm, xm + 1, Qm) || this.isLakeWater(mm, xm - 1, Qm)
          }
          isLakeWater(mm, xm, Qm) {
            return Qm.getOrGenerate(mm, xm, Om.d.WaterHeight) !== nm.m && 1 === Qm.getOrGenerate(mm, xm, Om.d.IsLake)
          }
        }
        const rx = 32,
          dx = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];

        function sx(mm) {
          return 65535 & mm
        }

        function Gx(mm, xm, Qm) {
          return "object" === typeof mm && null !== mm && mm.constructor === xm && Qm.every((Qm => mm[Qm] === xm.prototype[Qm]))
        }

        function fx(mm) {
          return 0 | mm
        }

        function hx(mm) {
          const xm = [];
          for (const Qm of mm) {
            const mm = (0, xx.c)(Qm);
            if (null === mm) return null;
            xm.push(mm)
          }
          return xm
        }

        function Ux(mm) {
          if (!Gx(mm, Xm.d, dx)) return null;
          const xm = mm,
            Qm = (0, xx.c)(xm.gridSize),
            am = (0, xx.c)(xm.minDist);
          return xm.useJitteredGrid && xm.useKthClosestPoint && "string" === typeof xm.seed && null !== Qm && null !== am ? {
            seed: xm.seed,
            gridSize: Qm,
            minDistance: am
          } : null
        }

        function Nx(mm) {
          const xm = [];
          for (const ym of mm.anchorOptions) {
            const mm = hx([ym.offset[0], ym.offset[1], ym.offset[2], ym.qY]);
            if (null === mm) return null;
            const [Qm, am, Xm, Om] = mm;
            xm.push({
              offset: [Qm, am, Xm],
              qY: Om,
              below: ym.offset === ax
            })
          }
          const Qm = hx([mm.clusterBoxSize, mm.Bx, mm.lx, mm.Ex]);
          if (null === Qm) return null;
          const [am, Xm, Om, nm] = Qm, {
            Wx: gm,
            shallowClusterY: Ym,
            deepClusterY: cm
          } = mm;
          let Km = null;
          if (void 0 !== gm && void 0 !== Ym && void 0 !== cm) {
            const mm = hx([gm, Ym, cm]);
            if (null === mm) return null;
            Km = [mm[0], mm[1], mm[2]]
          }
          return {
            anchors: xm,
            clusterBoxSize: am,
            Bx: Xm,
            lx: Om,
            Ex: nm,
            ramp: Km
          }
        }

        function wx(mm) {
          if (!Gx(mm, Ax.d, ["addBiomeFloraToColumn"])) return null;
          const xm = mm,
            Qm = hx([xm.grassChance, xm.tallGrassChance, xm.cornChance, xm.spectralGrassChance, xm.pineGrassChance, xm.pineFernChance, xm.jungleTallGrassChance, xm.catnipChance, xm.autumnFernChance]),
            am = hx([xm.cactusChance, xm.maxCactusHeight]),
            Om = function(mm) {
              const xm = (0, xx.c)(mm.totalFlowerPatchChance);
              if (null === xm) return;
              if (!mm.doFlowerGen || !(xm > 0)) return null;
              const Qm = mm.flowerPatchPointGen,
                am = Gx(Qm, Xm.d, dx) ? (0, xx.i)(Qm) : null,
                Om = (0, xx.c)(mm.maxPatchRadius);
              if (null === am || null === Om || !Array.isArray(mm.flowerInfos)) return;
              const nm = [];
              for (const Xm of mm.flowerInfos) {
                var gm, Ym;
                const xm = hx([null === Xm || void 0 === Xm ? void 0 : Xm.patchChance, null === Xm || void 0 === Xm ? void 0 : Xm.insidePatchSpawnChance, null === Xm || void 0 === Xm ? void 0 : Xm.patchRadius]),
                  Qm = (0, xx.c)(null === (gm = mm.blockMetadata) || void 0 === gm || null === (Ym = gm[null === Xm || void 0 === Xm ? void 0 : Xm.flower]) || void 0 === Ym ? void 0 : Ym.id);
                if (null === xm || null === Qm) return;
                const [am, Om, cm] = xm;
                nm.push({
                  patchChance: am,
                  insidePatchSpawnChance: Om,
                  patchRadius: cm,
                  qY: fx(Qm)
                })
              }
              return {
                points: am,
                flowers: nm,
                maxPatchRadius: Om,
                totalPatchChance: xm
              }
            }(xm);
          if (xm.vy !== rx || "string" !== typeof xm.seed || null === Qm || null === am || void 0 === Om) return null;
          const nm = [xm.grassId, xm.tallGrassId, xm.tallGrassTopId, xm.cornSeedsId, xm.cornPlantId, xm.spectralGrassId, xm.pineGrassId, xm.pineFernId, xm.jungleTallGrassId, xm.jungleTallGrassTopId, xm.catnipId, xm.autumnFernId, xm.cactusId, xm.fatCactusId].map(fx);
          return {
            seed: xm.seed,
            chances: Qm,
            ids: nm,
            cactusChance: am[0],
            maxCactusHeight: am[1],
            flowers: Om
          }
        }

        function Ix(mm) {
          const {
            biomeSelector: xm,
            surfaceGenerator: Qm,
            caveDecorationGenerator: am,
            chunkFiller: Xm
          } = mm, Om = Xm.oreGenerator;
          if (mm.vy !== rx || !Gx(xm, Qx.d, ["getBiomeFromId"]) || !Gx(Qm, Tx, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || Qm.vy !== rx || Qm.biomeSelector !== xm || "string" !== typeof Qm.seed || Om.seed !== Qm.seed || am.seed !== Qm.seed) return null;
          const nm = function(mm) {
              if (!Gx(mm, ox, ["getOreBlocksForChunk"]) || mm.vy !== rx) return null;
              const xm = [];
              for (const Qm of mm.xQ) {
                const mm = Ux(Qm.pointGenerator),
                  am = hx([Qm.radius, Qm.Ax, Qm.Zx, Qm.OQ]);
                if (null === mm || null === am) return null;
                const [Xm, Om, nm, gm] = am;
                xm.push({
                  qY: fx(Qm.qY),
                  radius: Xm,
                  Ax: Om,
                  Zx: nm,
                  OQ: gm,
                  points: mm
                })
              }
              return xm
            }(Om),
            gm = function(mm, xm) {
              if (!Gx(mm, tx, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || mm.vy !== rx) return null;
              const Qm = Ux(mm.pointsGen),
                am = (0, xx.c)(mm.maxHalfBox),
                {
                  numCaveTypes: Xm,
                  caveTypeToBlockId: Om
                } = xm.caveMetadataForChunkCache;
              if (null === Qm || null === am || 16 !== Xm) return null;
              const nm = [];
              for (const Ym of mm.configs) {
                const mm = Nx(Ym);
                if (null === mm) return null;
                nm.push(mm)
              }
              const gm = [];
              for (let Ym = 0; Ym < 16; Ym++) gm.push(0 === Om[Ym]);
              return {
                points: Qm,
                configs: nm,
                maxHalfBox: am,
                air: gm
              }
            }(am, mm.caveGenerator);
          if (null === nm || null === gm) return null;
          const Ym = [],
            cm = [],
            Km = mm => {
              let xm = Ym.indexOf(mm);
              if (-1 === xm) {
                const Qm = wx(mm);
                if (null === Qm) return -1;
                xm = Ym.length, Ym.push(mm), cm.push(Qm)
              }
              return xm
            },
            ym = Km(xm.baseBiome.floraGenerator);
          if (-1 === ym) return null;
          const em = [];
          for (const {
              biome: Fm
            }
            of xm.zx) {
            const mm = Fm.wastelandTables(),
              xm = null === mm ? Km(Fm.floraGenerator) : (0, Zx.m)(mm),
              Qm = (0, xx.c)(Fm.maxFloraHeight);
            if (Fm.oreGenerator !== Om || -1 === xm || null === xm || null === Qm) return null;
            em.push({
              topwaterBlock: fx(Fm.topwaterBlockType),
              hasScatteredLakes: Boolean(Fm.hasScatteredLakes),
              maxFloraHeight: Qm,
              flora: xm
            })
          }
          return {
            seed: Qm.seed,
            xQ: nm,
            hx: gm,
            floras: cm,
            zx: em,
            baseFlora: ym,
            lilyPadId: fx(Qm.lilyPadId)
          }
        }
        var Ex = Qm(66655);
        let Bx = null;
        class px {
          constructor(mm, xm, Qm, Om, nm, gm, Ym, cm) {
            this.biomeSelector = mm, this.noWaterHeightmapGenerator = xm, this.hydrology = Qm, this.lakeRadiusNoiseModifier = Om, this.seed = nm, this.needOutsideWaterDist = Ym, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, this.pointGenerator = void 0, this.lakes = void 0, this.lakeRadiusNoiseAmplitude = void 0, Bx || (Bx = new ym.c("scattered lakes", cm ? 4e3 : 500, 6e4)), this.lakes = Bx.partition(), this.pointGenerator = new Xm.d("oasisLake", this.distApart, !1, !0, `${nm}oasisLake`, 6, gm), this.lakeRadiusNoiseAmplitude = (0, am.y)(Om)
          }
          getWaterGenInfo(mm, xm, Qm) {
            const Xm = this.maxRadius + Qm,
              Om = Xm * Xm;
            let nm, gm = null,
              Ym = 0,
              cm = 0,
              Km = 1e4;
            for (const ym of this.pointGenerator.getPointsAroundPoint(mm, xm)) {
              if ((0, am.K)(ym, mm, xm) > Om) continue;
              const Qm = this.getLakeAtOrigin(ym);
              if (null === Qm) continue;
              void 0 === nm && (nm = this.lakeRadiusNoiseModifier.getOctaves(mm, xm) + this.lakeRadiusNoiseAmplitude);
              const Xm = (0, am.I)(Qm.origin, mm, xm),
                em = nm * (Qm.radius / this.maxRadius),
                Fm = Qm.radius - em,
                bm = Xm - Fm;
              bm >= Km || (Km = bm, gm = Qm, Ym = Xm, cm = Fm)
            }
            return null === gm ? null : {
              distFromWater: Ym,
              waterRadius: cm,
              waterHeight: gm.waterHeight,
              waterbedHeight: gm.bedHeight,
              isLake: !0,
              needOutsideWaterDist: this.needOutsideWaterDist
            }
          }
          getLakeAtOrigin(mm) {
            const xm = this.lakes.get(mm[0], mm[1]);
            if (!(0, Ym.F)(xm)) return xm.lake;
            const Qm = this.buildLake(mm);
            return this.lakes.set(mm[0], mm[1], {
              lake: Qm
            }), Qm
          }
          buildLake(mm) {
            const xm = this.biomeSelector.generate(mm[0], mm[1]);
            if (!xm[0].biome.hasScatteredLakes) return null;
            const {
              minRadius: Qm,
              maxRadius: am,
              minGapFromHydrologyWater: Xm
            } = this, Om = new cm.h(`${mm[0]}|${mm[1]}${this.seed}oasisLake`), nm = this.hydrology.getHydrologyWaterGenInfo(mm[0], mm[1]), gm = Math.floor(nm.distFromWater - nm.waterRadius - Xm);
            if (gm < Qm) return null;
            const Ym = Math.min(Qm + Math.floor(Om.next() * (am - Qm + 1)), gm),
              Km = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(mm[0], mm[1], xm) - 7);
            return {
              origin: [mm[0], mm[1]],
              radius: Ym,
              waterHeight: Km,
              bedHeight: Math.floor(Km - (4 + .35 * Ym))
            }
          }
        }
        class lx {
          constructor() {
            this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
          }
        }
        let Mx = null;
        class ix {
          constructor(mm, xm, Qm, Xm, Om, nm, gm, Ym) {
            this.biomeSelector = mm, this.noWaterHeightmapGenerator = xm, this.needOutsideWaterBodyDist = nm, this.ox = Ym, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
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
            }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, Mx || (Mx = new ym.c("water cells", gm ? 800 : 60, 6e4)), this.waterBodyInfos = Mx.partition();
            const cm = Math.max(this.lakeSettings.maxRadius, this.maxRiverSettings.width / 2 + this.widthOffset) + nm + Om;
            this.cellCenterMaxOffset = this.gridSize / 2 - cm, this.seed = Qm, this.lakeRadiusNoiseModifier = new am.g([{
              amplitude: 10,
              frequency: 1 / 55
            }, {
              amplitude: 4,
              frequency: .04
            }], `${Qm}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, am.y)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new px(mm, xm, this, this.lakeRadiusNoiseModifier, Qm, Xm, nm, gm)
          }
          getInfoNeededForWaterGen(mm, xm) {
            let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (!this.ox) return jx(this.needOutsideWaterBodyDist);
            const am = this.getHydrologyWaterGenInfo(mm, xm);
            if (!Qm) return am;
            const Xm = this.scatteredLakes.getWaterGenInfo(mm, xm, this.needOutsideWaterBodyDist);
            return null === Xm || Wx(am) <= Wx(Xm) ? am : Xm
          }
          columnMayHaveScatteredLakes(mm, xm, Qm) {
            for (const {
                biome: am
              }
              of mm)
              if (am.hasScatteredLakes) return !0;
            return this.biomeSelector.regionMayHaveScatteredLakes(xm, Qm)
          }
          getDistToScatteredLakeEdge(mm, xm, Qm) {
            const am = this.scatteredLakes.getWaterGenInfo(mm, xm, Qm);
            return null === am ? 1e4 : Wx(am)
          }
          getHydrologyWaterGenInfo(mm, xm) {
            const Qm = [mm, xm],
              Xm = this.getWaterInfo(mm, xm, !0);
            let Om = 1e4,
              nm = 0,
              gm = 0,
              Ym = 0,
              cm = 0,
              Km = 0,
              ym = 0;
            if (Xm.downhill) {
              const {
                Ig: mm,
                fracAlong: xm,
                lineSegmentLength: em
              } = (0, am.v)(Qm, Xm.origin, Xm.downhill.origin);
              nm = Math.floor(mm);
              let Fm = Xm.incomingFlux;
              if (Fm += xm * Xm.selfFlux, Ym = Math.min(1, Fm / this.maxRiverSettings.atFlux), gm = Math.max(1, Math.ceil(Ym * this.maxRiverSettings.width)), Om = nm - gm / 2, Km = Xm.originNoWaterHeight + -3, Xm.downhill.lakeInfo.hasLake) {
                ym = Xm.downhill.lakeInfo.lakeWaterHeight;
                const mm = em - Xm.downhill.lakeInfo.lakeRadius,
                  Qm = em * xm;
                cm = Math.min(1, Qm / mm)
              } else ym = Xm.downhill.originNoWaterHeight + -3, cm = xm
            }
            for (const em of Xm.uphills) {
              const {
                Ig: mm,
                fracAlong: xm,
                lineSegmentLength: Fm
              } = (0, am.v)(Qm, em.origin, Xm.origin), bm = Math.floor(mm);
              let Vm = em.incomingFlux;
              Vm += xm * em.selfFlux;
              const Dm = Math.min(1, Vm / this.maxRiverSettings.atFlux),
                um = Math.max(1, Math.ceil(Dm * this.maxRiverSettings.width)),
                Pm = bm - um / 2;
              if (Pm < Om)
                if (Om = Pm, nm = bm, Ym = Dm, gm = um, Km = em.originNoWaterHeight + -3, Xm.lakeInfo.hasLake) {
                  ym = Xm.lakeInfo.lakeWaterHeight;
                  const mm = Fm - Xm.lakeInfo.lakeRadius,
                    Qm = Fm * xm;
                  cm = Math.min(1, Qm / mm)
                } else ym = Xm.originNoWaterHeight + -3, cm = xm
            }
            if (1e4 !== Om) {
              let Qm = 1e4,
                em = 0;
              if (Xm.lakeInfo.hasLake) {
                const Om = Xm.lakeInfo;
                let nm = this.lakeRadiusNoiseModifier.getOctaves(mm, xm);
                nm += this.lakeRadiusNoiseAmplitude;
                nm *= Om.lakeRadius / this.lakeSettings.maxRadius, em = Om.lakeRadius - nm, Qm = (0, am.I)(Xm.origin, mm, xm) - em
              }
              const Fm = Math.floor(ym + (Km - ym) * (1 - cm)),
                bm = Fm - (Math.ceil(10 * Ym) + 2);
              if (Om < Qm) {
                return {
                  distFromWater: nm,
                  waterRadius: (gm + this.widthOffset) / 2,
                  waterHeight: Fm,
                  waterbedHeight: bm,
                  isLake: !1,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              } {
                const Qm = (0, am.I)(Xm.origin, mm, xm),
                  Om = Xm.lakeInfo;
                return {
                  distFromWater: Qm,
                  waterRadius: em,
                  waterHeight: Om.lakeWaterHeight,
                  waterbedHeight: Om.lakeBedHeight,
                  isLake: !0,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              }
            }
            return jx(this.needOutsideWaterBodyDist)
          }
          getWaterInfo(mm, xm, Qm) {
            const am = Math.floor(mm / this.gridSize),
              Xm = Math.floor(xm / this.gridSize),
              Om = this.getCellInfo(am, Xm);
            if (Om.uphills || this.fillInUphillInfo(am, Xm, Om), Om.downhill || Om.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(Om), Om.lakeInfo.lakeCreationHasBeenAttempted = !0), Qm && Om.downhill) {
              const mm = this.getWaterInfo(Om.downhill.origin[0], Om.downhill.origin[1], !1);
              Om.downhill.lakeInfo = mm.lakeInfo
            }
            return Om
          }
          getCellInfo(mm, xm) {
            if (mm === this.lastReadInfo.cellX && xm === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
            const Qm = this.waterBodyInfos.get(mm, xm);
            if (!(0, Ym.F)(Qm)) return this.lastReadInfo.cellX = mm, this.lastReadInfo.cellZ = xm, this.lastReadInfo.info = Qm, Qm;
            const am = this.getCellOrigin(mm, xm),
              Xm = this.biomeSelector.generate(am[0], am[1]),
              Om = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(am[0], am[1], Xm),
              nm = {
                origin: am,
                originNoWaterHeight: Om,
                downhill: this.getDownhillFromCell(mm, xm, Om),
                uphills: null,
                incomingFlux: null,
                selfFlux: this.getRainfall(am[0], am[1]),
                lakeInfo: new lx
              };
            return this.lastReadInfo.cellX = mm, this.lastReadInfo.cellZ = xm, this.lastReadInfo.info = nm, this.waterBodyInfos.set(mm, xm, nm), nm
          }
          fillInUphillInfo(mm, xm, Qm) {
            const am = this.getUphillsFromCell(mm, xm);
            let Xm = 0;
            for (const {
                incomingFlux: Om,
                selfFlux: nm
              }
              of am) Xm += Om + nm;
            Qm.uphills = am, Qm.incomingFlux = Xm
          }
          getUphillsFromCell(mm, xm) {
            const Qm = [];
            for (let Om = -1; Om <= 1; Om++)
              for (let nm = -1; nm <= 1; nm++) {
                var am, Xm;
                const gm = mm + Om,
                  Ym = xm + nm,
                  cm = Math.abs(Om) + Math.abs(nm);
                if (2 === cm || 0 === cm) continue;
                const Km = this.getCellInfo(gm, Ym);
                (null === (am = Km.downhill) || void 0 === am ? void 0 : am.cell[0]) === mm && (null === (Xm = Km.downhill) || void 0 === Xm ? void 0 : Xm.cell[1]) === xm && (Km.uphills || this.fillInUphillInfo(gm, Ym, Km), Qm.push({
                  incomingFlux: Km.incomingFlux,
                  selfFlux: Km.selfFlux,
                  origin: Km.origin,
                  originNoWaterHeight: Km.originNoWaterHeight
                }))
              }
            return Qm
          }
          getDownhillFromCell(mm, xm, Qm) {
            const am = {
              cell: [0, 0],
              origin: null,
              originNoWaterHeight: 0,
              lakeInfo: new lx
            };
            let Xm = -1;
            for (let Om = -1; Om <= 1; Om++)
              for (let nm = -1; nm <= 1; nm++) {
                const gm = mm + Om,
                  Ym = xm + nm,
                  cm = Math.abs(Om) + Math.abs(nm);
                if (2 === cm || 0 === cm) continue;
                const Km = this.getCellOrigin(gm, Ym),
                  ym = this.biomeSelector.generate(Km[0], Km[1]),
                  em = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(Km[0], Km[1], ym),
                  Fm = Qm - em;
                Fm > 0 && Fm > Xm && (Xm = Fm, am.cell[0] = gm, am.cell[1] = Ym, am.origin = Km, am.originNoWaterHeight = em)
              }
            return -1 !== Xm ? am : null
          }
          getCellOrigin(mm, xm) {
            const Qm = mm * this.gridSize + this.gridSize / 2,
              am = xm * this.gridSize + this.gridSize / 2,
              Xm = new cm.h(`${mm}${xm}${this.seed}riverCell`);
            return [Qm + Math.floor(Xm.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), am + Math.floor(Xm.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
          }
          fillInLakeInfo(mm) {
            const xm = mm.lakeInfo,
              Qm = mm.incomingFlux + mm.selfFlux;
            if (Qm < this.lakeSettings.noLakeFluxCutoff) return;
            xm.hasLake = !0;
            const am = Qm / this.lakeSettings.maxRadiusAtFlux,
              Xm = this.lakeSettings.minRadius + Math.ceil(am * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
            xm.lakeRadius = Xm, xm.lakeWaterHeight = Math.floor(mm.originNoWaterHeight - 7);
            const Om = 4 + .35 * Xm;
            xm.lakeBedHeight = Math.floor(xm.lakeWaterHeight - Om)
          }
          getRainfall(mm, xm) {
            return 100
          }
        }

        function Wx(mm) {
          let {
            distFromWater: xm,
            waterRadius: Qm
          } = mm;
          return xm - Qm
        }

        function jx(mm) {
          return {
            distFromWater: 1e4,
            waterRadius: 0,
            waterHeight: 0,
            waterbedHeight: 0,
            isLake: !1,
            needOutsideWaterDist: mm
          }
        }
        const qx = [0, 90, 180, 270];

        function zx(mm) {
          var xm;
          return null === mm ? null : null !== (xm = (0, xx.c)(mm)) && void 0 !== xm ? xm : void 0
        }

        function Lx(mm) {
          if (!Gx(mm, cm.f, ["sample"])) return null;
          const xm = mm.distribution;
          if (!Array.isArray(xm) || 0 === xm.length) return null;
          const Qm = [],
            am = [];
          for (const Xm of xm) {
            const mm = (0, xx.c)(Xm.cumulativeProbability);
            if (null === mm) return null;
            Qm.push(mm), am.push(Xm.value)
          }
          return {
            spec: {
              cumulative: Qm
            },
            values: am
          }
        }

        function Cx(mm, xm) {
          if (!Array.isArray(mm)) return null;
          const Qm = [];
          for (const am of mm) {
            const mm = (0, xx.c)(am.localX),
              Xm = (0, xx.c)(am.localY),
              Om = (0, xx.c)(am.localZ),
              nm = Lx(am[xm]);
            if (null === mm || null === Xm || null === Om || null === nm) return null;
            Qm.push({
              local: [mm, Xm, Om],
              Ig: nm.spec
            })
          }
          return Qm
        }

        function Rx(mm, xm) {
          if (null === mm) return null;
          if ("object" !== typeof mm || void 0 === mm) return;
          const {
            density: Qm,
            distribution: am
          } = mm, Xm = (0, xx.c)(Qm), Om = Lx(am);
          if (null === Xm || null === Om) return;
          const nm = [];
          for (const gm of Om.values) {
            const mm = null === gm ? -1 : xm(gm);
            if (-2 === mm) return;
            nm.push(mm)
          }
          return {
            density: Xm,
            Ig: Om.spec,
            prefabs: nm
          }
        }

        function Hx(mm) {
          var xm, Qm, am;
          const {
            biomeSelector: nm,
            treeGenerator: gm,
            prefabGenerator: cm
          } = mm, Km = cm, ym = gm;
          if (32 !== mm.vy || 32 !== Km.vy || !Gx(mm, Ta, ["getDistToLakeEdge"]) || !Gx(mm.waterBodyGenerator, ix, ["getDistToScatteredLakeEdge"]) || !Gx(cm, hQ, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getCaveGroundingInfoFromGroundingPoints", "prefabAtPoint"]) || !Gx(nm, Qx.d, ["getBiome", "regionMayHaveVeryHighSurfacePrefabs", "getBiomeForBiomePoint", "getBiomeOffsets", "getBiomeFromId"]) || "string" !== typeof Km.seed) return null;
          const Fm = Km.seed,
            bm = (0, xx.c)(Km.prefabRadius),
            Vm = Lx(nQ),
            Dm = Lx(gQ);
          if (null === bm || null === Vm || null === Dm || !Vm.values.every((mm => qx.includes(mm))) || !Dm.values.every((mm => "boolean" === typeof mm))) return null;
          const um = [],
            Pm = Km.prefabCentrePointGeneratorPerDensityPerType;
          for (const Xm in Pm) {
            const mm = Pm[Xm];
            for (const xm in mm) {
              const Qm = mm[xm];
              if (null === Qm) continue;
              const am = Ux(Qm);
              if (null === am) return null;
              um.push({
                prefabType: Number(Xm),
                density: Number(xm),
                points: am
              })
            }
          }
          const tm = [],
            Jm = [],
            Am = mm => {
              let xm = tm.indexOf(mm);
              if (-1 === xm) {
                const Qm = "object" === typeof mm && null !== mm ? function(mm) {
                  const xm = [(0, xx.c)(mm.dimensionX), (0, xx.c)(mm.dimensionY), (0, xx.c)(mm.dimensionZ)],
                    Qm = (0, xx.c)(mm.groundingRadius),
                    am = (0, xx.c)(mm.yOffset),
                    Xm = (0, xx.c)(mm.clearingRadiusSquared);
                  if (xm.includes(null) || null === Qm || null === am || null === Xm) return null;
                  const Om = "centre" === mm.groundingPoints,
                    nm = [];
                  if (!Om) {
                    if (!Array.isArray(mm.groundingPoints)) return null;
                    for (const xm of mm.groundingPoints) {
                      const mm = (0, xx.c)(xm.localX),
                        Qm = (0, xx.c)(xm.localZ);
                      if (null === mm || null === Qm) return null;
                      nm.push([mm, Qm])
                    }
                  }
                  const gm = mm.undergroundYInterval;
                  let Ym = null;
                  if (null !== gm) {
                    if ("object" !== typeof gm || void 0 === gm) return null;
                    const {
                      Ax: mm,
                      Zx: xm
                    } = gm, Qm = (0, xx.c)(mm), am = (0, xx.c)(xm);
                    if (null === Qm || null === am) return null;
                    Ym = [Qm, am]
                  }
                  const cm = Cx(mm.chestLocations, "qualityDistribution"),
                    Km = Cx(mm.spawnerBlockLocations, "mobTypeDistribution");
                  return null === cm || null === Km ? null : {
                    dims: xm,
                    centreGrounding: Om,
                    groundingPoints: nm,
                    groundingRadius: Qm,
                    underground: Ym,
                    yOffset: am,
                    transformations: Boolean(mm.transformationsEnabled),
                    clearingRadiusSq: Xm,
                    chests: cm,
                    spawners: Km
                  }
                }(mm) : null;
                if (null === Qm) return -2;
                xm = tm.length, tm.push(mm), Jm.push(Qm)
              }
              return xm
            };
          let Zm = !0;
          const km = Gx(gm, WQ, ["getTreesForChunk", "getRandTreeInfo"]) && ym.seed === Fm ? function(mm) {
              const xm = mm.variableDensitySettings;
              if (!Gx(mm, Xm.d, [...dx, "isPoint", "poissonCell", "backendPoints"]) || mm.useJitteredGrid || !mm.useIsPoint || null === xm || "string" !== typeof mm.seed) return null;
              const Qm = (0, xx.c)(mm.gridSize),
                am = (0, xx.c)(mm.minDist),
                Om = (0, xx.c)(mm.gridSize - (mm.customCellGap || mm.minDist)),
                nm = (0, xx.c)(xm.min),
                gm = (0, xx.c)(xm.max);
              return null === Qm || null === am || null === Om || null === nm || null === gm ? null : {
                cells: {
                  seed: mm.seed,
                  gridSize: Qm,
                  minDistance: am,
                  shapeSize: Om
                },
                min: nm,
                max: gm
              }
            }(ym.treePointGen) : null,
            om = (0, xx.c)(ym.maxTreeRadius);
          null !== km && null !== om || (Zm = !1);
          const Sm = null !== (xm = null === km || void 0 === km ? void 0 : km.max) && void 0 !== xm ? xm : 0,
            Tm = function(mm) {
              const xm = (0, xx.c)(mm.minTreeHeight),
                Qm = (0, xx.c)(mm.maxTreeHeight);
              if (null === xm || null === Qm || "object" !== typeof mm.treeInfos || null === mm.treeInfos) return null;
              const am = {};
              for (const Xm of Object.keys(mm.treeInfos)) {
                const Om = mm.treeInfos[Xm],
                  nm = Number(Xm);
                if (void 0 === Om || !Number.isInteger(nm) || nm < 0 || nm > 255) return null;
                const gm = void 0 === Om.minHeight || null === Om.minHeight ? xm : (0, xx.c)(Om.minHeight),
                  Ym = void 0 === Om.maxHeight || null === Om.maxHeight ? Qm : (0, xx.c)(Om.maxHeight),
                  cm = (0, xx.c)(Om.vineProbability);
                if (null === gm || null === Ym || null === cm) return null;
                am[nm] = {
                  minHeight: gm,
                  maxHeight: Ym,
                  vineProbability: cm
                }
              }
              return am
            }(ym);
          null === Tm && (Zm = !1);
          const rm = [];
          for (const {
              biome: Xm
            }
            of nm.zx) {
            const xm = (0, Zx.f)(Xm);
            if (Xm.getRandomPrefab !== Ex.h.prototype.getRandomPrefab || Xm.hasPrefabs !== Ex.h.prototype.hasPrefabs || !xm && Xm.allowsPrefab !== Ex.h.prototype.allowsPrefab) return null;
            let Qm = null;
            if (Xm.canPlaceSurfacePrefab !== Ex.h.prototype.canPlaceSurfacePrefab) {
              const xm = Xm;
              if (Qm = (0, xx.c)(xm.maxPrefabDistFromLakeEdge), !(Xm instanceof Ex.C) || Xm.canPlaceSurfacePrefab !== Ex.C.prototype.canPlaceSurfacePrefab || xm.worldGenerator !== mm || null === Qm) return null
            }
            const am = Xm.prefabDataPerType,
              nm = Rx(am[Om.k.SURFACE], Am),
              gm = Rx(am[Om.k.UNDERGROUND], Am),
              Ym = zx(Xm.maxSurfacePrefabRelief);
            if (void 0 === nm || void 0 === gm || void 0 === Ym) return null;
            const cm = zx(Xm.treeMinDist),
              Km = [];
            let ym = 0;
            if (void 0 !== cm && Xm.getTotalTreeChance === Ex.h.prototype.getTotalTreeChance && Array.isArray(Xm.treeChances)) {
              const mm = (0, xx.c)(Xm.getTotalTreeChance());
              ym = null !== mm && void 0 !== mm ? mm : 0;
              for (const xm of Xm.treeChances) {
                const mm = (0, xx.c)(xm.treeType),
                  Qm = (0, xx.c)(xm.chance);
                if (null === mm || null === Qm || null !== Tm && void 0 === Tm[mm]) {
                  Zm = !1;
                  break
                }
                Km.push([mm, Qm])
              }
              null === cm || null !== mm && Number.isFinite(mm) && mm > 0 || (Zm = !1)
            } else Zm = !1;
            rm.push({
              tables: [nm, gm],
              lakeEdgeMax: Qm,
              maxRelief: Ym,
              clearsSinkholes: xm,
              treeMinDist: null !== cm && void 0 !== cm ? cm : null,
              densityDist: (null !== cm && void 0 !== cm ? cm : 0) || Sm,
              treeChances: Km,
              totalTreeChance: ym
            })
          }
          const dm = {
              seed: Fm,
              prefabRadius: bm,
              wG: um,
              rotation: Vm.spec,
              mirror: Dm.spec,
              rotationValues: Vm.values,
              mirrorValues: Dm.values,
              prefabs: Jm,
              zx: rm,
              treePoints: null !== (Qm = null === km || void 0 === km ? void 0 : km.cells) && void 0 !== Qm ? Qm : {
                seed: Fm,
                gridSize: 128,
                minDistance: 6,
                shapeSize: 126
              },
              treeMin: null !== (am = null === km || void 0 === km ? void 0 : km.min) && void 0 !== am ? am : 0,
              treeMax: Sm,
              maxTreeRadius: null !== om && void 0 !== om ? om : 0,
              treeInfos: mQ(Tm),
              fallenLogType: Ym.m.FallenLog
            },
            sm = {
              prefabs: tm,
              rotationValues: Vm.values,
              mirrorValues: Dm.values
            };
          return !rm.some((mm => {
            let {
              treeMinDist: xm
            } = mm;
            return null !== xm
          })) || null === km || km.max > km.min || (Zm = !1), {
            spec: dm,
            live: sm,
            stages: em.J | (Zm ? em.N : 0)
          }
        }

        function mQ(mm) {
          const xm = [];
          if (null === mm) return xm;
          const Qm = Math.max(-1, ...Object.keys(mm).map(Number));
          for (let Xm = 0; Xm <= Qm; Xm++) {
            var am;
            xm.push(null !== (am = mm[Xm]) && void 0 !== am ? am : {
              minHeight: 0,
              maxHeight: 0,
              vineProbability: 0
            })
          }
          return xm
        }

        function xQ(mm) {
          return JSON.stringify(mm).slice(1, -1)
        }

        function QQ(mm) {
          if (!Gx(mm, cm.k, ["sample"])) return null;
          const xm = mm.uniformRealDistribution;
          if (!Gx(xm, cm.m, ["sample"])) return null;
          const {
            multiplier: Qm,
            offset: am
          } = xm, Xm = (0, xx.c)(Qm), Om = (0, xx.c)(am);
          return null !== Xm && null !== Om && Number.isFinite(Xm) && Number.isFinite(Om) ? {
            multiplier: Xm,
            offset: Om
          } : null
        }

        function aQ(mm, xm) {
          if ("object" !== typeof mm || null === mm) return null;
          const {
            name: Qm,
            amountDistribution: am,
            attributesDistribution: Xm
          } = mm;
          if ("string" !== typeof Qm) return null;
          const Om = null === am ? null : QQ(am);
          if (null !== am && null === Om) return null;
          let nm = null;
          if (null !== Xm) {
            if (!Gx(Xm, yQ, ["sample"])) return null;
            const mm = Xm.mobType;
            if ("string" !== typeof mm) return null;
            nm = xQ(mm)
          }
          const gm = xm.getPossibleEnchantmentsForItem(Qm);
          return Array.isArray(gm) && new Set(gm).size === gm.length && gm.every((mm => "string" === typeof mm && ! function(mm) {
            return /^(0|[1-9][0-9]*)$/.test(mm) && Number(mm) < 2 ** 32 - 1
          }(mm))) ? {
            name: xQ(Qm),
            amount: Om,
            mob: nm,
            perks: gm.map(xQ)
          } : null
        }

        function XQ(mm, xm) {
          if (!Gx(mm, eQ, ["sample", "getEnchantmentAttributesForItem"])) return null;
          const {
            itemCategoryDistributions: Qm,
            shouldEnchantDistribution: am,
            enchantmentTier: Xm
          } = mm;
          if (!Array.isArray(Qm) || !Gx(am, cm.c, ["sample"]) || "string" !== typeof Xm) return null;
          const Om = (0, xx.c)(am.probability),
            nm = Object.hasOwn(dm, Xm) ? (0, xx.c)(dm[Xm]) : null;
          if (null === Om || null === nm) return null;
          const gm = [];
          for (const Ym of Qm) {
            const mm = QQ(Ym.numItemsDistribution),
              Qm = Lx(Ym.itemDistribution);
            if (null === mm || null === Qm) return null;
            const am = [];
            for (const Xm of Qm.values) {
              const mm = aQ(Xm, xm);
              if (null === mm) return null;
              am.push(mm)
            }
            gm.push({
              numItems: mm,
              Ig: Qm.spec,
              items: am
            })
          }
          return {
            categories: gm,
            enchantProbability: Om,
            tier: xQ(Xm),
            enchantments: nm
          }
        }

        function OQ() {
          const mm = cQ();
          if (void 0 === mm || !Gx(mm, Tm, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== sm || ! function() {
              let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rm;
              const xm = [],
                Qm = Uint8Array.from({
                  length: 34
                }, ((mm, xm) => 7 * xm + 3)),
                am = mm(Hm, 21, (mm => (xm.push(mm), Qm.slice(0, mm))))();
              let Xm = "";
              for (let Om = 33; Om >= 13; Om--) Xm += Hm[63 & Qm[Om]];
              return 1 === xm.length && 34 === xm[0] && am === Xm
            }()) return null;
          const xm = [];
          for (const am of [Ym.c.COMMON, Ym.c.UNCOMMON, Ym.c.RARE, Ym.c.EPIC, Ym.c.LEGENDARY]) {
            if (am !== xm.length) return null;
            const Qm = XQ(sQ[am], mm);
            if (null === Qm) return null;
            xm.push(Qm)
          }
          const Qm = Lx(KQ);
          return null !== Qm && Qm.values.every((mm => "string" === typeof mm)) ? {
            slots: Ym.d,
            qualities: xm,
            adjectives: Qm.spec,
            adjectiveNames: Qm.values.map(xQ),
            alphabet: Hm
          } : null
        }
        const nQ = new cm.f([{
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
          gQ = new cm.f([{
            value: !1,
            weight: 1
          }, {
            value: !0,
            weight: 1
          }]);
        let YQ, vQ = function(mm) {
          return mm[mm.GUARANTEED_AIR = -1] = "GUARANTEED_AIR", mm
        }({});

        function cQ() {
          return YQ
        }
        const KQ = new cm.f(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Otherworldly", "Runic", "Fabled", "Primordial", "Cosmic", "Enkindled"].map((mm => ({
          value: mm,
          weight: 1
        }))));
        class yQ {
          constructor(mm) {
            this.mobType = mm
          }
          sample(mm) {
            const xm = `${KQ.sample(mm)} ${this.mobType}`;
            return {
              customDisplayName: xm,
              customAttributes: {
                mobSettings: {
                  name: xm
                }
              }
            }
          }
        }
        class eQ {
          constructor(mm) {
            this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
            const xm = [];
            for (const am of mm.itemCategories) {
              const mm = new cm.k(am.minItems, am.maxItems + 1),
                Xm = [];
              for (const xm of am.items) {
                var Qm;
                const mm = xm.amount ? new cm.k(xm.amount.min, xm.amount.max + 1) : null,
                  am = null !== (Qm = xm.itemAttributesDistribution) && void 0 !== Qm ? Qm : null;
                Xm.push({
                  weight: xm.frequency,
                  value: {
                    name: xm.name,
                    amountDistribution: mm,
                    attributesDistribution: am
                  }
                })
              }
              const Om = new cm.f(Xm);
              xm.push({
                numItemsDistribution: mm,
                itemDistribution: Om
              })
            }
            this.itemCategoryDistributions = xm, this.shouldEnchantDistribution = new cm.c(mm.enchantmentProbability), this.enchantmentTier = mm.enchantmentTier
          }
          sample(mm, xm) {
            const Qm = Array(Ym.d).fill(null);
            let am = 0;
            for (const Ym of this.itemCategoryDistributions) {
              const cm = Ym.numItemsDistribution.sample(mm);
              for (let em = 0; em < cm; em++, am++) {
                var Xm, Om, nm, gm, Km, ym;
                const cm = Ym.itemDistribution.sample(mm),
                  em = cm.name,
                  Fm = null !== (Xm = null === (Om = cm.amountDistribution) || void 0 === Om ? void 0 : Om.sample(mm)) && void 0 !== Xm ? Xm : null,
                  bm = null !== (nm = null === (gm = cm.attributesDistribution) || void 0 === gm ? void 0 : gm.sample(mm)) && void 0 !== nm ? nm : {},
                  Vm = null !== (Km = this.getEnchantmentAttributesForItem(mm, xm, em)) && void 0 !== Km ? Km : {};
                Qm[am] = {
                  name: em,
                  amount: Fm,
                  attributes: {
                    ...bm,
                    customAttributes: {
                      ...null !== (ym = bm.customAttributes) && void 0 !== ym ? ym : {},
                      ...Vm
                    }
                  }
                }
              }
            }
            return (0, cm.q)(Qm, mm), Qm
          }
          getEnchantmentAttributesForItem(mm, xm, Qm) {
            if (!this.shouldEnchantDistribution.sample(mm)) return null;
            const am = YQ.getPossibleEnchantmentsForItem(Qm);
            return 0 === am.length ? null : YQ.chooseRandomEnchantmentAttributes(mm, this.enchantmentTier, am, xm())
          }
        }

        function FQ(mm, xm) {
          let Qm = 0;
          for (const Om of mm) Qm += Om.frequency;
          const am = xm / Qm,
            Xm = [];
          for (const Om of mm) Xm.push({
            ...Om,
            frequency: Om.frequency * am
          });
          return Xm
        }
        var bQ = function(mm) {
          return mm.WOOD = "Wood", mm.STONE = "Stone", mm.IRON = "Iron", mm.GOLD = "Gold", mm.DIAMOND = "Diamond", mm
        }(bQ || {});
        const VQ = {
            name: "Coal",
            frequency: 1,
            amount: {
              min: 5,
              max: 15
            }
          },
          DQ = {
            name: "Iron Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          uQ = {
            name: "Gold Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          PQ = {
            name: "Diamond",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          },
          tQ = {
            name: "Spirit Saddle",
            frequency: .5,
            amount: null
          };

        function JQ(mm) {
          return FQ([{
            name: "Aura XP Potion",
            frequency: 4,
            amount: null
          }, {
            name: "Aura XP Potion II",
            frequency: 1,
            amount: null
          }], mm)
        }

        function AQ(mm) {
          return FQ([...FQ([{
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
          }], 4), ...FQ([{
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
          }], 2), ...FQ([{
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
          }], 1), ...FQ([{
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
          }], 2)], mm)
        }

        function ZQ(mm) {
          const xm = {
              min: 2,
              max: 4
            },
            Qm = [{
              name: "Carrot",
              frequency: 1,
              amount: xm
            }, {
              name: "Raw Potato",
              frequency: 1,
              amount: xm
            }, {
              name: "Beetroot",
              frequency: 1,
              amount: xm
            }];
          return FQ([...FQ([{
            name: "Apple",
            frequency: 1,
            amount: xm
          }, {
            name: "Bowl of Rice",
            frequency: 1,
            amount: null
          }, {
            name: "Bread",
            frequency: 1,
            amount: xm
          }, {
            name: "Cherry",
            frequency: 1,
            amount: xm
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
            amount: xm
          }, {
            name: "Plum",
            frequency: 1,
            amount: xm
          }, {
            name: "Pumpkin Pie",
            frequency: 1,
            amount: xm
          }], 2), ...FQ(Qm, 1)], mm)
        }

        function kQ(mm) {
          return FQ([{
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
          }], mm)
        }

        function oQ(mm) {
          const xm = [
              ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Red Concrete", "Black Concrete"],
              ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
              ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned Cyan Glass", "Patterned Light Blue Glass", "Patterned Blue Glass", "Patterned Purple Glass", "Patterned Magenta Glass", "Patterned Pink Glass"],
              ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Clay", "Green Baked Clay", "Red Baked Clay", "Black Baked Clay"],
              ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "Black Ceramic"],
              ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone", "Engraved Red Sandstone", "Marked Red Sandstone", "Red Sandstone Bricks", "Engraved Diorite", "Diorite Bricks", "Engraved Andesite", "Andesite Bricks", "Engraved Granite", "Granite Bricks", "Ice Bricks", "Dark Red Stone", "Dark Red Brick"],
              ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
            ],
            Qm = [];
          for (const Om of xm) {
            const mm = [];
            for (const xm of Om) mm.push({
              name: xm,
              frequency: 1,
              amount: {
                min: 10,
                max: 25
              }
            });
            Qm.push(...FQ(mm, 1))
          }
          const am = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
            Xm = [];
          for (const Om of am) Xm.push({
            name: Om,
            frequency: 1,
            amount: {
              min: 1,
              max: 1
            }
          });
          return [...FQ(Qm, .999 * mm), ...FQ(Xm, .001 * mm)]
        }

        function SQ(mm, xm) {
          return FQ([{
            name: `${mm} Pickaxe`,
            frequency: 1,
            amount: null
          }, {
            name: `${mm} Axe`,
            frequency: .9,
            amount: null
          }, {
            name: `${mm} Spade`,
            frequency: .7,
            amount: null
          }, {
            name: `${mm} Hoe`,
            frequency: .2,
            amount: null
          }], xm)
        }

        function TQ(mm, xm) {
          if (xm < 0 || xm > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${xm}`);
          const Qm = [{
              name: "Arrow",
              frequency: 1 - xm,
              amount: {
                min: 15,
                max: 25
              }
            }],
            am = ["Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Instant Damage"],
            Xm = [];
          for (const Om of am) Xm.push({
            name: Om,
            frequency: 1,
            amount: {
              min: 10,
              max: 15
            }
          });
          return Qm.push(...FQ(Xm, xm)), FQ(Qm, mm)
        }

        function rQ(mm, xm) {
          return FQ([{
            name: `${mm} Sword`,
            frequency: .75,
            amount: null
          }, {
            name: `${mm} Bow`,
            frequency: .6,
            amount: null
          }, {
            name: `${mm} Crossbow`,
            frequency: .15,
            amount: null
          }, ...TQ(1, {
            [bQ.WOOD]: .05,
            [bQ.STONE]: .1,
            [bQ.IRON]: .3,
            [bQ.GOLD]: .5,
            [bQ.DIAMOND]: .7
          } [mm])], xm)
        }

        function dQ(mm, xm) {
          if (mm === bQ.STONE) throw new Error(`${mm} armour is not supported`);
          const Qm = [{
              name: `${mm} Helmet`,
              frequency: 1,
              amount: null
            }, {
              name: `${mm} Chestplate`,
              frequency: 1,
              amount: null
            }, {
              name: `${mm} Gauntlets`,
              frequency: 1,
              amount: null
            }, {
              name: `${mm} Leggings`,
              frequency: 1,
              amount: null
            }, {
              name: `${mm} Boots`,
              frequency: 1,
              amount: null
            }],
            am = [...rQ(mm, 1), ...FQ(Qm, 1.5)];
          return FQ(am, xm)
        }
        const sQ = {
          [Ym.c.COMMON]: new eQ({
            enchantmentTier: "Tier 1",
            enchantmentProbability: 1,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: JQ(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: AQ(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: ZQ(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: kQ(1)
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...SQ(bQ.WOOD, 1), ...SQ(bQ.STONE, 1), ...dQ(bQ.WOOD, 1), ...rQ(bQ.STONE, 1)]
            }, {
              minItems: 1,
              maxItems: 2,
              items: [VQ]
            }]
          }),
          [Ym.c.UNCOMMON]: new eQ({
            enchantmentTier: "Tier 2",
            enchantmentProbability: .9,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: JQ(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: AQ(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: ZQ(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...kQ(2), ...oQ(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...SQ(bQ.STONE, 1), ...SQ(bQ.IRON, 1), ...rQ(bQ.STONE, 1), ...dQ(bQ.IRON, 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [VQ, DQ]
            }]
          }),
          [Ym.c.RARE]: new eQ({
            enchantmentTier: "Tier 3",
            enchantmentProbability: .75,
            itemCategories: [{
              minItems: 2,
              maxItems: 3,
              items: JQ(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: AQ(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: ZQ(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...oQ(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...SQ(bQ.IRON, 1), ...SQ(bQ.GOLD, 1), ...dQ(bQ.IRON, 1), ...dQ(bQ.GOLD, 1)]
            }, {
              minItems: 2,
              maxItems: 4,
              items: [VQ, DQ, uQ, tQ]
            }]
          }),
          [Ym.c.EPIC]: new eQ({
            enchantmentTier: "Tier 4",
            enchantmentProbability: .6,
            itemCategories: [{
              minItems: 3,
              maxItems: 4,
              items: JQ(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: AQ(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: ZQ(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...oQ(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...SQ(bQ.GOLD, 1), ...SQ(bQ.DIAMOND, 1), ...dQ(bQ.GOLD, 1), ...dQ(bQ.DIAMOND, 1), ...FQ([{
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
              items: [uQ, PQ, tQ]
            }]
          }),
          [Ym.c.LEGENDARY]: new eQ({
            enchantmentTier: "Tier 5",
            enchantmentProbability: .5,
            itemCategories: [{
              minItems: 4,
              maxItems: 5,
              items: JQ(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...oQ(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...SQ(bQ.DIAMOND, 1), ...dQ(bQ.DIAMOND, 2), ...FQ([{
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
              items: [uQ, PQ, {
                name: "Moonstone",
                frequency: 1,
                amount: {
                  min: 2,
                  max: 4
                }
              }, tQ]
            }, {
              minItems: 1,
              maxItems: 1,
              items: (GQ = 1, FQ([{
                name: "Caught Mob Spirit_Golem Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new yQ("Spirit Golem")
              }, {
                name: "Caught Mob Spirit_Wolf Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new yQ("Spirit Wolf")
              }, {
                name: "Caught Mob Spirit_Bear Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new yQ("Spirit Bear")
              }, {
                name: "Caught Mob Spirit_Stag Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new yQ("Spirit Stag")
              }, {
                name: "Caught Mob Spirit_Gorilla Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new yQ("Spirit Gorilla")
              }], GQ))
            }, {
              minItems: 2,
              maxItems: 3,
              items: function(mm) {
                return FQ([{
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
                }], mm)
              }(1)
            }]
          })
        };
        var GQ;
        class fQ {
          constructor(mm, xm, Qm, am, Xm, Om, nm) {
            this.lootChestBlockId = mm, this.seed = xm, this.x = Qm, this.y = am, this.z = Xm, this.chestQuality = Om, this.nativeLoot = nm, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = sQ[Om]
          }
          getBlockId() {
            return this.lootChestBlockId
          }
          generate() {
            var mm, xm;
            return {
              data: {
                persisted: {
                  chestStr: null !== (mm = null === (xm = this.nativeLoot) || void 0 === xm ? void 0 : xm.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== mm ? mm : this.jsChestStr(),
                  lootQuality: this.chestQuality
                }
              },
              persisted: !0
            }
          }
          jsChestStr() {
            const mm = `${this.seed}|${this.x}|${this.y}|${this.z}`,
              xm = new cm.h(`${mm}|lootChestIds`),
              Qm = Rm(Hm, 21, (mm => Uint8Array.from({
                length: mm
              }, (() => Math.floor(256 * xm.next()))))),
              am = this.lootChestInventoryDistribution.sample(new cm.h(`${mm}|lootChest`), Qm);
            return (0, Ym.x)(am)
          }
        }
        class hQ {
          constructor(mm) {
            this.seed = void 0, this.vy = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot = void 0, this.prefabCentrePointGeneratorPerDensityPerType = void 0;
            const {
              seed: xm,
              vy: Qm,
              blockMetadata: am,
              itemMetadata: nm,
              prefabSize: gm,
              typeSettings: Ym
            } = mm;
            hQ.BLOCK_ID_MAPPINGS || (hQ.BLOCK_ID_MAPPINGS = new zm(am)), YQ || (YQ = new Tm(nm)), this.seed = xm, this.vy = Qm, this.nativeLoot = em.B ? (0, em.ab)((() => function(mm) {
              const xm = OQ();
              return null === xm ? null : {
                seed: mm,
                ...xm
              }
            }(xm))) : null, this.invisibleSolidBlockId = am["Invisible Solid"].id, this.emptySpawnerBlockId = am["Empty Spawner Block"].id, this.chestToLootChestBlockId = new om.e({
              [am.Chest.id]: am["Loot Chest"].id,
              [am["Chest|meta|rot2"].id]: am["Loot Chest|meta|rot2"].id,
              [am["Chest|meta|rot3"].id]: am["Loot Chest|meta|rot3"].id,
              [am["Chest|meta|rot4"].id]: am["Loot Chest|meta|rot4"].id
            }, "number");
            const cm = {};
            for (const Xm of Om.l) cm[Xm] = am[`${Xm} Spawner Block`].id;
            this.mobTypeToSpawnerBlockId = cm, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[hQ.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(gm / 2);
            const Km = {};
            for (const Om in Ym) {
              const mm = Number(Om);
              Km[mm] = {};
              const {
                densitySettings: am
              } = Ym[mm];
              for (const Om in am) {
                const nm = Number(Om),
                  gm = am[nm];
                let Ym = null;
                if (null !== gm) {
                  const am = Math.ceil(400 / gm.minDistanceBetweenPrefabs);
                  Ym = new Xm.d(`prefab|${mm}|${nm}`, gm.minDistanceBetweenPrefabs, !1, !0, xm, am, Qm, null, !0)
                }
                Km[mm][nm] = Ym
              }
            }
            this.prefabCentrePointGeneratorPerDensityPerType = Km
          }
          static isWithinPrefabClearing(mm, xm, Qm) {
            for (const am of Qm) {
              if ((mm - am.centreX) ** 2 + (xm - am.centreZ) ** 2 < am.prefab.clearingRadiusSquared) return !0
            }
            return !1
          }
          prefabRandomAt(mm, xm) {
            return new cm.h(`${mm}|${xm}|${this.seed}|prefabGenerator`)
          }
          getLootPrefabCentres(mm, xm, Qm, am, Xm) {
            const Om = [];
            for (const nm in this.prefabCentrePointGeneratorPerDensityPerType) {
              const gm = Number(nm),
                Ym = this.prefabCentrePointGeneratorPerDensityPerType[gm];
              for (const nm in Ym) {
                const cm = Number(nm),
                  Km = Ym[cm];
                if (null === Km) continue;
                const ym = Km.gridSize;
                for (let nm = Math.floor(mm / ym); nm <= Math.floor((Qm - 1) / ym); nm++)
                  for (let Ym = Math.floor(xm / ym); Ym <= Math.floor((am - 1) / ym); Ym++)
                    for (const [ym, em] of Km.getCell(nm, Ym).points) {
                      if (ym < mm || ym >= Qm || em < xm || em >= am) continue;
                      const nm = Xm.generate(ym, em)[0].biome.getRandomPrefab(this.prefabRandomAt(ym, em), gm, cm);
                      null !== nm && nm.chestLocations.length > 0 && Om.push({
                        x: ym,
                        z: em,
                        prefab: nm
                      })
                    }
              }
            }
            return Om
          }
          getPrefabsForChunk(mm, xm, Qm, am, Xm, nm, gm) {
            const Ym = [],
              cm = this.vy >> 1,
              Km = mm - this.prefabRadius,
              ym = mm + this.vy + this.prefabRadius,
              em = xm - this.prefabRadius,
              Fm = xm + this.vy + this.prefabRadius;
            for (const bm in this.prefabCentrePointGeneratorPerDensityPerType) {
              const Vm = Number(bm),
                Dm = this.prefabCentrePointGeneratorPerDensityPerType[Vm];
              for (const bm in Dm) {
                const um = Number(bm),
                  Pm = Dm[um];
                if (null === Pm) continue;
                if (Vm === Om.k.SURFACE && um === Om.i.VERY_HIGH && !gm.regionMayHaveVeryHighSurfacePrefabs(Km, em, ym, Fm)) continue;
                const tm = Pm.getPointsAroundPoint(mm + cm, xm + cm);
                for (const mm of tm) {
                  const xm = mm[0],
                    gm = mm[1];
                  if (xm < Km || xm >= ym || gm < em || gm >= Fm) continue;
                  const cm = am.biome(xm, gm),
                    bm = this.prefabRandomAt(xm, gm),
                    Dm = cm.getRandomPrefab(bm, Vm, um);
                  if (null === Dm) continue;
                  if (Vm === Om.k.SURFACE && !cm.canPlaceSurfacePrefab(xm, gm)) continue;
                  const Pm = Dm.transformationsEnabled ? nQ.sample(bm) : 0,
                    tm = !!Dm.transformationsEnabled && gQ.sample(bm),
                    Jm = wQ(Dm, xm, gm, Pm, tm),
                    {
                      anchorY: Am,
                      isOnSolidGround: Zm
                    } = this.getPrefabGroundingInfo(Jm, bm, Qm, Xm, nm);
                  if (!Zm) continue;
                  if (Vm === Om.k.SURFACE && null !== cm.maxSurfacePrefabRelief) {
                    const mm = Jm.shouldSwapXZ ? Dm.dimensionZ : Dm.dimensionX,
                      am = Jm.shouldSwapXZ ? Dm.dimensionX : Dm.dimensionZ;
                    if (hQ.footprintRelief(xm, gm, mm, am, Qm) > cm.maxSurfacePrefabRelief) continue
                  }
                  const km = Math.ceil(Math.sqrt(Dm.dimensionX * Dm.dimensionX + Dm.dimensionZ * Dm.dimensionZ) / 2);
                  if (!cm.allowsPrefab(xm, gm, km, Am, Am + Dm.dimensionY - 1)) continue;
                  const om = [];
                  for (const mm of Dm.chestLocations) om.push(mm.qualityDistribution.sample(bm));
                  const Sm = [];
                  for (const mm of Dm.spawnerBlockLocations) Sm.push(mm.mobTypeDistribution.sample(bm));
                  Ym.push(this.prefabAtPoint(Jm, Pm, tm, Am, om, Sm))
                }
              }
            }
            return Ym
          }
          prefabAtPoint(mm, xm, Qm, am, Xm, Om) {
            const nm = mm.prefab,
              gm = new Sm.b;
            for (let Km = 0; Km < nm.chestLocations.length; Km++) {
              const xm = nm.chestLocations[Km],
                Qm = EQ(mm, xm.localX, xm.localZ),
                Om = BQ(mm, xm.localX, xm.localZ),
                Ym = am + xm.localY;
              gm.set(Qm, Ym, Om, Xm[Km])
            }
            const Ym = new Sm.b;
            for (let Km = 0; Km < nm.spawnerBlockLocations.length; Km++) {
              const xm = nm.spawnerBlockLocations[Km],
                Qm = EQ(mm, xm.localX, xm.localZ),
                Xm = BQ(mm, xm.localX, xm.localZ),
                gm = am + xm.localY,
                cm = this.mobTypeToSpawnerBlockId[Om[Km]];
              Ym.set(Qm, gm, Xm, cm)
            }
            let cm = null;
            return (0 !== xm || Qm) && (cm = hQ.BLOCK_ID_MAPPINGS.getBlockIdMapping(xm, Qm)), {
              ...mm,
              anchorY: am,
              chestLocationToQuality: gm,
              spawnerBlockLocationToBlockId: Ym,
              blockIdMapping: cm,
              worldBox: IQ(mm, am)
            }
          }
          static footprintRelief(mm, xm, Qm, am, Xm) {
            let nm = 1 / 0,
              gm = -1 / 0;
            const Ym = Qm >> 1,
              cm = am >> 1;
            for (let Km = -Ym; Km <= Ym; Km += Math.max(1, Ym))
              for (let Qm = -cm; Qm <= cm; Qm += Math.max(1, cm)) {
                const am = Xm.getOrGenerate(mm + Km, xm + Qm, Om.d.GroundHeight);
                nm = Math.min(nm, am), gm = Math.max(gm, am)
              }
            return gm - nm
          }
          getPrefabGroundingInfo(mm, xm, Qm, am, Xm) {
            const Om = mm.prefab,
              nm = mm.centreX,
              gm = mm.centreZ,
              Ym = [];
            if ("centre" === Om.groundingPoints) Ym.push([nm, gm]);
            else
              for (const ym of Om.groundingPoints) {
                const xm = EQ(mm, ym.localX, ym.localZ),
                  Qm = BQ(mm, ym.localX, ym.localZ);
                Ym.push([xm, Qm])
              }
            let cm;
            const Km = Om.undergroundYInterval;
            if (null !== Km) {
              const {
                Ax: mm,
                Zx: Qm
              } = Km;
              cm = this.getCaveGroundingInfoFromGroundingPoints(Ym, Om.groundingRadius, xm, mm, Qm, am)
            } else cm = this.getSurfaceGroundingInfoFromGroundingPoints(Ym, Om.groundingRadius, Qm, am, Xm);
            return cm.anchorY += Om.yOffset, cm
          }
          getSurfaceGroundingInfoFromGroundingPoints(mm, xm, Qm, am, Xm) {
            let gm = 1e4;
            for (const Ym of mm) {
              const mm = Ym[0],
                cm = Ym[1];
              for (let Ym = mm - xm; Ym < mm + xm; Ym++)
                for (let mm = cm - xm; mm < cm + xm; mm++) {
                  if (Qm.getOrGenerate(Ym, mm, Om.d.WaterHeight) !== nm.m) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  const xm = Qm.getOrGenerate(Ym, mm, Om.d.GroundHeight);
                  if (Pm.isInCave(Ym, xm, mm, am)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  if (mx.c.isNearFixedPointPrefab(Ym, mm, Xm)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  gm = Math.min(gm, xm)
                }
            }
            return {
              anchorY: gm,
              isOnSolidGround: !0
            }
          }
          getCaveGroundingInfoFromGroundingPoints(mm, xm, Qm, am, Xm, Om) {
            const nm = [];
            for (const Ym of mm) {
              const mm = Ym[0],
                Qm = Ym[1];
              for (let am = mm - xm; am < mm + xm; am++)
                for (let mm = Qm - xm; mm < Qm + xm; mm++) yx(am, mm, Om, !1, nm)
            }

            function gm(mm, xm) {
              return Math.floor(Qm.next() * (xm - mm + 1)) + mm
            }
            if (0 === nm.length) return {
              anchorY: gm(am, Xm),
              isOnSolidGround: !0
            };
            if (function(mm, xm, Qm) {
                for (let am = 0; am < mm.length; am++) {
                  const Xm = mm[am];
                  (Xm.floorY < xm || Xm.floorY > Qm) && (mm.splice(am, 1), am--)
                }
              }(nm, am, Xm), 0 === nm.length) return {
              anchorY: -1e4,
              isOnSolidGround: !1
            };
            return {
              anchorY: nm[gm(0, nm.length - 1)].floorY,
              isOnSolidGround: !0
            }
          }
          specialBlockIds() {
            return [this.invisibleSolidBlockId, this.emptySpawnerBlockId, this.defaultSpawnerBlockId, ...this.chestToLootChestBlockId.entries().flat()]
          }
          isLootChest(mm) {
            return void 0 !== this.chestToLootChestBlockId.reverseGet(mm)
          }
          lootChestData(mm, xm, Qm, am) {
            return new fQ(0, this.seed, mm, xm, Qm, am, this.nativeLoot).generate()
          }
          getBlockFromPrefabAtPoint(mm, xm, Qm, am, Xm, Om) {
            var nm, gm;
            let Ym = this.getPrefabBlock(mm, xm, Qm, am, Xm);
            if (0 === Ym) return Ym;
            var cm;
            if (Ym === this.emptySpawnerBlockId && (Ym = null !== (cm = am.spawnerBlockLocationToBlockId.get(mm, xm, Qm)) && void 0 !== cm ? cm : this.defaultSpawnerBlockId), Ym < 0) return Ym;
            if (Ym = null !== (nm = null === (gm = am.blockIdMapping) || void 0 === gm ? void 0 : gm[Ym]) && void 0 !== nm ? nm : Ym, this.isLootChest(Ym)) {
              var Km;
              const Xm = null !== (Km = am.chestLocationToQuality.get(mm, xm, Qm)) && void 0 !== Km ? Km : hQ.DEFAULT_CHEST_QUALITY,
                nm = new fQ(Ym, this.seed, mm, xm, Qm, Xm, this.nativeLoot);
              Om.set(mm, xm, Qm, nm)
            }
            return Ym
          }
          getPrefabBlock(mm, xm, Qm, am, Xm) {
            const Om = am.prefab,
              nm = xm - am.anchorY;
            if (nm < 0 || nm >= Om.dimensionY) return 0;
            const gm = function(mm, xm, Qm) {
                if (mm.shouldSwapXZ) return NQ(mm, Qm);
                return UQ(mm, xm)
              }(am, mm, Qm),
              Ym = function(mm, xm, Qm) {
                if (mm.shouldSwapXZ) return UQ(mm, xm);
                return NQ(mm, Qm)
              }(am, mm, Qm);
            return gm < 0 || gm >= Om.dimensionX || Ym < 0 || Ym >= Om.dimensionZ ? 0 : Xm.get(gm, nm, Ym)
          }
          getDecodedPrefabSchematic(mm) {
            const xm = hQ.DECODED_PREFAB_SCHEMATIC_CACHE.get(mm.schematic);
            if (void 0 !== xm) return xm;
            const {
              dimensionX: Qm,
              dimensionY: am,
              dimensionZ: Xm
            } = mm, Om = Cm()(new Int32Array(Qm * am * Xm), [Qm, am, Xm]), nm = new Sm.b;
            for (const gm of mm.chestLocations) nm.set(gm.localX, gm.localY, gm.localZ, !0);
            const cm = new Sm.b;
            for (const gm of mm.spawnerBlockLocations) cm.set(gm.localX, gm.localY, gm.localZ, !0);
            for (let Km = 0; Km < Qm; Km += Ym.t)
              for (let xm = 0; xm < am; xm += Ym.t)
                for (let ym = 0; ym < Xm; ym += Ym.t) {
                  const em = Cm()(new Uint16Array(Ym.t * Ym.t * Ym.t), [Ym.t, Ym.t, Ym.t]),
                    Fm = mm.schematic.getRLEChunk((0, Ym.M)(Km), (0, Ym.M)(xm), (0, Ym.M)(ym));
                  gm.decode(Fm, em.data);
                  const bm = Math.min(Ym.t, Qm - Km),
                    Vm = Math.min(Ym.t, am - xm),
                    Dm = Math.min(Ym.t, Xm - ym);
                  for (let Qm = 0; Qm < bm; Qm++)
                    for (let am = 0; am < Vm; am++)
                      for (let Xm = 0; Xm < Dm; Xm++) {
                        let gm = em.get(Qm, am, Xm);
                        const Ym = Km + Qm,
                          Fm = xm + am,
                          bm = ym + Xm;
                        if (this.invisibleSolidBlockId === gm) gm = vQ.GUARANTEED_AIR;
                        else if (this.emptySpawnerBlockId === gm) cm.get(Ym, Fm, bm) || console.error(`Empty spawner block found in prefab ${mm.schematic.name} at (${Ym}, ${Fm}, ${bm}) with no mob type specified. Defaulting to "${hQ.DEFAULT_MOB_TYPE}" mob type.`);
                        else {
                          const xm = this.chestToLootChestBlockId.get(gm);
                          void 0 !== xm && (nm.get(Ym, Fm, bm) || console.error(`Chest found in prefab ${mm.schematic.name} at (${Ym}, ${Fm}, ${bm}) with no quality specified. Defaulting to "${hQ.DEFAULT_CHEST_QUALITY}" quality.`), gm = xm)
                        }
                        Om.set(Ym, Fm, bm, gm)
                      }
                }
            return hQ.DECODED_PREFAB_SCHEMATIC_CACHE.set(mm.schematic, Om), Om
          }
        }

        function UQ(mm, xm) {
          let Qm = xm - mm.anchorX;
          return null !== mm.xRotationOffset && (Qm = mm.xRotationOffset - Qm), Qm
        }

        function NQ(mm, xm) {
          let Qm = xm - mm.anchorZ;
          return null !== mm.zRotationOffset && (Qm = mm.zRotationOffset - Qm), Qm
        }

        function wQ(mm, xm, Qm, am, Xm) {
          let Om = null,
            nm = null,
            gm = Xm;
          switch (am) {
            case 0:
              break;
            case 90:
              Om = mm.dimensionX - 1, gm = !gm;
              break;
            case 180:
              Om = mm.dimensionX - 1, nm = mm.dimensionZ - 1;
              break;
            case 270:
              nm = mm.dimensionZ - 1, gm = !gm;
              break;
            default:
              console.error(`Invalid prefab rotation: ${am}`)
          }
          return {
            centreX: xm,
            centreZ: Qm,
            anchorX: xm - (mm.dimensionX >> 1),
            anchorZ: Qm - (mm.dimensionZ >> 1),
            prefab: mm,
            xRotationOffset: Om,
            zRotationOffset: nm,
            shouldSwapXZ: gm
          }
        }

        function IQ(mm, xm) {
          const {
            prefab: Qm
          } = mm, am = Qm.dimensionX - 1, Xm = Qm.dimensionZ - 1, Om = EQ(mm, 0, 0), nm = EQ(mm, am, Xm), gm = BQ(mm, 0, 0), Ym = BQ(mm, am, Xm);
          return {
            minX: Math.min(Om, nm),
            maxX: Math.max(Om, nm),
            Ax: xm,
            Zx: xm + Qm.dimensionY - 1,
            minZ: Math.min(gm, Ym),
            maxZ: Math.max(gm, Ym)
          }
        }

        function EQ(mm, xm, Qm) {
          return function(mm, xm) {
            null !== mm.xRotationOffset && (xm = mm.xRotationOffset - xm);
            return xm + mm.anchorX
          }(mm, mm.shouldSwapXZ ? Qm : xm)
        }

        function BQ(mm, xm, Qm) {
          return function(mm, xm) {
            null !== mm.zRotationOffset && (xm = mm.zRotationOffset - xm);
            return xm + mm.anchorZ
          }(mm, mm.shouldSwapXZ ? xm : Qm)
        }
        hQ.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, hQ.BLOCK_ID_MAPPINGS = void 0, hQ.DEFAULT_MOB_TYPE = "Draugr Zombie", hQ.DEFAULT_CHEST_QUALITY = Ym.c.COMMON;
        var pQ = function(mm) {
            return mm[mm.STANDARD = 0] = "STANDARD", mm[mm.FRILLED = 1] = "FRILLED", mm[mm.TALL = 2] = "TALL", mm[mm.FLAT = 3] = "FLAT", mm[mm.DROOPY = 4] = "DROOPY", mm
          }(pQ || {}),
          lQ = function(mm) {
            return mm[mm.TOP = 0] = "TOP", mm[mm.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", mm[mm.MIDDLE = 2] = "MIDDLE", mm[mm.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", mm[mm.BOTTOM = 4] = "BOTTOM", mm
          }(lQ || {}),
          MQ = function(mm) {
            return mm[mm.CIRCLE = 0] = "CIRCLE", mm[mm.DIAMOND = 1] = "DIAMOND", mm
          }(MQ || {}),
          iQ = function(mm) {
            return mm[mm.ALWAYS = 0] = "ALWAYS", mm[mm.SOMETIMES = 1] = "SOMETIMES", mm[mm.NEVER = 2] = "NEVER", mm
          }(iQ || {});
        class WQ {
          static initCanopyGenerationSchemaByShape(mm, xm, Qm, am) {
            return this.initCanopyGenerationSchemaByFunction(Qm, ((Qm, Xm) => {
              const Om = am === MQ.CIRCLE ? Math.sqrt(Qm * Qm + Xm * Xm) : Math.max(Math.abs(Qm - Xm), Math.abs(Qm + Xm));
              return Om < mm ? iQ.ALWAYS : Om < xm ? iQ.SOMETIMES : iQ.NEVER
            }))
          }
          static initCanopyGenerationSchemaByFunction(mm, xm) {
            const Qm = new am.f(2 * mm + 1, [-mm, -mm]);
            for (let am = -mm; am <= mm; am++)
              for (let Xm = -mm; Xm <= mm; Xm++) {
                const mm = xm(am, Xm);
                Qm.set(am, Xm, mm)
              }
            return Qm
          }
          constructor(mm, xm, Qm, am, Om) {
            this.vy = Qm, this.seed = am, this.blockMetadata = Om, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
            const nm = 1 / 30;
            if (this.treeInfos = {
                [Ym.m.Maple]: {
                  trunkBlockId: Om["Maple Log"].id,
                  trunkBaseId: Om["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: Om["Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Om["Fruity Maple Leaves"].id,
                  canopyType: pQ.STANDARD,
                  vineProbability: nm
                },
                [Ym.m.Pine]: {
                  trunkBlockId: Om["Pine Log"].id,
                  trunkBaseId: Om["Pine Log|TreeBase|Pine"].id,
                  canopyLeavesId: Om["Pine Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Om["Pine Cone Leaves"].id,
                  canopyType: pQ.FRILLED,
                  vineProbability: 0,
                  minHeight: 5,
                  maxHeight: 7
                },
                [Ym.m.Plum]: {
                  trunkBlockId: Om["Plum Log"].id,
                  trunkBaseId: Om["Plum Log|TreeBase|Plum"].id,
                  canopyLeavesId: Om["Plum Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Om["Fruity Plum Leaves"].id,
                  canopyType: pQ.STANDARD,
                  vineProbability: nm
                },
                [Ym.m.Cedar]: {
                  trunkBlockId: Om["Cedar Log"].id,
                  trunkBaseId: Om["Cedar Log|TreeBase|Cedar"].id,
                  canopyLeavesId: Om["Cedar Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: pQ.STANDARD,
                  vineProbability: nm
                },
                [Ym.m.Aspen]: {
                  trunkBlockId: Om["Aspen Log"].id,
                  trunkBaseId: Om["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: Om["Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: pQ.FRILLED,
                  vineProbability: nm,
                  minHeight: 5,
                  maxHeight: 6
                },
                [Ym.m.Jungle]: {
                  trunkBlockId: Om["Jungle Log"].id,
                  trunkBaseId: Om["Jungle Log|TreeBase|Jungle"].id,
                  canopyLeavesId: Om["Jungle Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: pQ.FLAT,
                  vineProbability: .5,
                  minHeight: 2,
                  maxHeight: 7
                },
                [Ym.m.Palm]: {
                  trunkBlockId: Om["Palm Log"].id,
                  trunkBaseId: Om["Palm Log|TreeBase|Palm"].id,
                  canopyLeavesId: Om["Palm Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Om["Fruity Palm Leaves"].id,
                  canopyType: pQ.DROOPY,
                  vineProbability: 1 / 3,
                  minHeight: 4,
                  maxHeight: 6
                },
                [Ym.m.AutumnMaple]: {
                  trunkBlockId: Om["Maple Log"].id,
                  trunkBaseId: Om["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: Om["Autumn Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: pQ.STANDARD,
                  vineProbability: nm
                },
                [Ym.m.Pear]: {
                  trunkBlockId: Om["Pear Log"].id,
                  trunkBaseId: Om["Pear Log|TreeBase|Pear"].id,
                  canopyLeavesId: Om["Pear Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Om["Fruity Pear Leaves"].id,
                  canopyType: pQ.TALL,
                  vineProbability: nm,
                  minHeight: 3,
                  maxHeight: 5
                },
                [Ym.m.Cherry]: {
                  trunkBlockId: Om["Cherry Log"].id,
                  trunkBaseId: Om["Cherry Log|TreeBase|Cherry"].id,
                  canopyLeavesId: Om["Cherry Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Om["Fruity Cherry Leaves"].id,
                  canopyType: pQ.DROOPY,
                  vineProbability: 0,
                  minHeight: 4,
                  maxHeight: 6
                },
                [Ym.m.Spectral]: {
                  trunkBlockId: Om["Spectral Log"].id,
                  trunkBaseId: Om["Spectral Log|TreeBase|Spectral"].id,
                  canopyLeavesId: Om["Spectral Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: pQ.STANDARD,
                  vineProbability: 0
                },
                [Ym.m.Mango]: {
                  trunkBlockId: Om["Mango Log"].id,
                  trunkBaseId: Om["Mango Log|TreeBase|Mango"].id,
                  canopyLeavesId: Om["Mango Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Om["Fruity Mango Leaves"].id,
                  canopyType: pQ.TALL,
                  vineProbability: .2,
                  minHeight: 3,
                  maxHeight: 6
                },
                [Ym.m.AutumnAspen]: {
                  trunkBlockId: Om["Aspen Log"].id,
                  trunkBaseId: Om["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: Om["Autumn Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: pQ.FRILLED,
                  vineProbability: nm,
                  minHeight: 5,
                  maxHeight: 6
                },
                [Ym.m.Dead]: {
                  trunkBlockId: Om["Barkless Maple Log"].id,
                  trunkBaseId: Om["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: pQ.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 7
                },
                [Ym.m.FallenLog]: {
                  trunkBlockId: Om["Barkless Maple Log"].id,
                  trunkBaseId: Om["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: pQ.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 6
                }
              }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((mm => Om[mm].id)), this.maxTreeRadius = mm.maxTreeRadius, this.vy <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk size");
            if (this.vy <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
            this.canopyInfos = {
              [pQ.STANDARD]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [lQ.TOP]: WQ.initCanopyGenerationSchemaByShape(.2, 1.1, 2, MQ.CIRCLE),
                  [lQ.UPPER_MIDDLE]: null,
                  [lQ.MIDDLE]: WQ.initCanopyGenerationSchemaByShape(1.2, 1.7, 2, MQ.CIRCLE),
                  [lQ.LOWER_MIDDLE]: null,
                  [lQ.BOTTOM]: WQ.initCanopyGenerationSchemaByShape(2.8, 3, 2, MQ.CIRCLE)
                }
              },
              [pQ.FRILLED]: {
                canopyBottomOffset: -3,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [lQ.TOP]: WQ.initCanopyGenerationSchemaByShape(.1, .1, 2, MQ.CIRCLE),
                  [lQ.UPPER_MIDDLE]: WQ.initCanopyGenerationSchemaByShape(2, 2, 2, MQ.DIAMOND),
                  [lQ.MIDDLE]: null,
                  [lQ.LOWER_MIDDLE]: WQ.initCanopyGenerationSchemaByShape(3, 3, 2, MQ.DIAMOND),
                  [lQ.BOTTOM]: WQ.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, MQ.CIRCLE)
                }
              },
              [pQ.TALL]: {
                canopyBottomOffset: -1,
                canopyTopOffset: 2,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [lQ.TOP]: WQ.initCanopyGenerationSchemaByShape(.8, 2, 2, MQ.DIAMOND),
                  [lQ.UPPER_MIDDLE]: WQ.initCanopyGenerationSchemaByShape(1.7, 1.7, 2, MQ.CIRCLE),
                  [lQ.MIDDLE]: null,
                  [lQ.LOWER_MIDDLE]: WQ.initCanopyGenerationSchemaByShape(1.7, 2.2, 2, MQ.CIRCLE),
                  [lQ.BOTTOM]: WQ.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, MQ.CIRCLE)
                }
              },
              [pQ.FLAT]: {
                canopyBottomOffset: 0,
                canopyTopOffset: 1,
                radius: 3,
                canopyLevelToGenerationSchema: {
                  [lQ.TOP]: WQ.initCanopyGenerationSchemaByShape(2.2, 2.5, 3, MQ.CIRCLE),
                  [lQ.UPPER_MIDDLE]: WQ.initCanopyGenerationSchemaByFunction(3, ((mm, xm) => {
                    if (Math.sqrt(mm * mm + xm * xm) > 3.2) return iQ.NEVER;
                    const Qm = Math.abs(mm),
                      am = Math.abs(xm);
                    return 1 === Qm && 3 === am || 3 === Qm && 1 === am ? iQ.SOMETIMES : iQ.ALWAYS
                  })),
                  [lQ.MIDDLE]: null,
                  [lQ.LOWER_MIDDLE]: null,
                  [lQ.BOTTOM]: null
                }
              },
              [pQ.DROOPY]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [lQ.TOP]: WQ.initCanopyGenerationSchemaByShape(2, 2, 2, MQ.CIRCLE),
                  [lQ.UPPER_MIDDLE]: WQ.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, MQ.CIRCLE),
                  [lQ.MIDDLE]: null,
                  [lQ.LOWER_MIDDLE]: WQ.initCanopyGenerationSchemaByFunction(2, ((mm, xm) => 2 === Math.abs(mm) && 2 === Math.abs(xm) ? iQ.SOMETIMES : iQ.ALWAYS)),
                  [lQ.BOTTOM]: WQ.initCanopyGenerationSchemaByFunction(2, ((mm, xm) => {
                    const Qm = Math.abs(mm),
                      am = Math.abs(xm);
                    return 2 === Qm && 2 === am || 0 === Qm && 1 === am || 1 === Qm && 0 === am ? iQ.ALWAYS : iQ.NEVER
                  }))
                }
              }
            };
            for (const Xm in this.canopyInfos) {
              const mm = this.canopyInfos[Xm];
              if (mm.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${mm.radius} for canopy type "${Xm}" is larger than tree radius ${this.maxTreeRadius}`)
            }
            let gm = 1e5,
              cm = 0;
            for (const Xm of mm.biomeSelector.zx) Xm.biome.treeMinDist && (gm = Math.min(gm, Xm.biome.treeMinDist), cm = Math.max(cm, Xm.biome.treeMinDist));
            this.treePointGen = new Xm.d("tree", 6, !0, !1, am, 300, Qm, {
              func: mm => xm.getBiome(mm[0], mm[1]).biome.treeMinDist || cm,
              min: gm,
              max: cm
            }, !1, 2)
          }
          getTreesForChunk(mm, xm, Qm, am, Xm, gm, Km) {
            const ym = [];
            for (let em = mm - this.maxTreeRadius; em < mm + this.vy + this.maxTreeRadius; em++)
              for (let mm = xm - this.maxTreeRadius; mm < xm + this.vy + this.maxTreeRadius; mm++) {
                if (!this.treePointGen.isPoint(em, mm)) continue;
                const xm = am.biome(em, mm);
                if (null !== xm.treeMinDist) {
                  if (xm.getTotalTreeChance() <= 0 && console.error("Biome", xm, "has 0 total tree chance"), Qm.getOrGenerate(em, mm, Om.d.WaterHeight) !== nm.m) continue;
                  const am = Qm.getOrGenerate(em, mm, Om.d.GroundHeight);
                  if (Pm.isInCave(em, am, mm, Xm)) continue;
                  if (hQ.isWithinPrefabClearing(em, mm, gm)) continue;
                  if (mx.c.isNearFixedPointPrefab(em, mm, Km)) continue;
                  const Fm = new cm.h(`${em}${mm}${this.seed}treeHeight`),
                    bm = WQ.getTreeTypeFromBiome(xm, Fm);
                  let {
                    height: Vm,
                    vineDir: Dm
                  } = this.getRandTreeInfo(Fm, bm);
                  if (bm === Ym.m.FallenLog) {
                    Dm = Fm.next() < .5 ? 0 : 1;
                    for (let xm = -1; xm < Vm - 1; xm++) {
                      if (Qm.getOrGenerate(0 === Dm ? em + xm : em, 0 === Dm ? mm : mm + xm, Om.d.GroundHeight) !== am) {
                        Vm = 1;
                        break
                      }
                    }
                  }
                  ym.push({
                    treeX: em,
                    treeZ: mm,
                    trunkBase: am + 1,
                    height: Vm,
                    vineDir: Dm,
                    treeType: bm
                  })
                }
              }
            return ym
          }
          getRandTreeInfo(mm, xm) {
            var Qm, am;
            const Xm = this.treeInfos[xm],
              Om = null !== (Qm = Xm.minHeight) && void 0 !== Qm ? Qm : this.minTreeHeight,
              nm = null !== (am = Xm.maxHeight) && void 0 !== am ? am : this.maxTreeHeight;
            return {
              height: Math.floor(mm.next() * (nm - Om)) + Om,
              vineDir: mm.next() < Xm.vineProbability ? Math.floor(4 * mm.next()) : -1
            }
          }
          static getTreeTypeFromBiome(mm, xm) {
            const Qm = Math.floor(xm.next() * mm.getTotalTreeChance());
            let am = 0,
              Xm = 0;
            for (; am <= Qm;) am += mm.treeChances[Xm].chance, Xm++;
            return mm.treeChances[Xm - 1].treeType
          }
          addTreesToChunk(mm, xm, Qm, am, Xm) {
            for (const Om of Xm) {
              const Xm = new cm.h(`${Om.treeX}|${Om.treeZ}|${Om.trunkBase}|tree`);
              if (Om.treeType === Ym.m.Dead || Om.treeType === Ym.m.FallenLog) {
                this.addDeadTreeToChunk(mm, xm, Qm, am, Om, Xm);
                continue
              }
              const nm = this.addTreeCanopyToChunk(mm, xm, Qm, am, Om, Xm);
              this.addTreeTrunkToChunk(mm, xm, Qm, am, Om, nm)
            }
          }
          addDeadTreeToChunk(mm, xm, Qm, am, Xm, Om) {
            const nm = this.deadWoodIds[Math.floor(Om.next() * this.deadWoodIds.length)],
              {
                treeX: gm,
                treeZ: cm,
                trunkBase: Km,
                height: ym
              } = Xm,
              em = (Xm, Om, gm) => {
                Xm >= xm && Xm < xm + this.vy && Om >= Qm && Om < Qm + this.vy && gm >= am && gm < am + this.vy && mm.set(Xm - xm, Om - Qm, gm - am, nm)
              };
            if (Xm.treeType === Ym.m.FallenLog) {
              if (ym <= 1) return void em(gm, Km, cm);
              for (let mm = -1; mm < ym - 1; mm++) em(0 === Xm.vineDir ? gm + mm : gm, Km, 0 === Xm.vineDir ? cm : cm + mm);
              return
            }
            for (let Ym = Km; Ym < Km + ym; Ym++) em(gm, Ym, cm);
            const Fm = ym <= 3 ? 1 : 1 + Math.floor(3 * Om.next()),
              bm = Km + (ym >> 1);
            for (let Ym = 0; Ym < Fm; Ym++) {
              const mm = bm + Math.floor(Om.next() * (Km + ym - bm)),
                xm = Math.floor(4 * Om.next()),
                Qm = 0 === xm ? 1 : 1 === xm ? -1 : 0,
                am = 2 === xm ? 1 : 3 === xm ? -1 : 0;
              em(gm + Qm, mm, cm + am), Om.next() < .5 && em(gm + 2 * Qm, mm + (Om.next() < .6 ? 1 : 0), cm + 2 * am)
            }
            Om.next() < .35 && em(gm, Km + ym, cm)
          }
          addTreeCanopyToChunk(mm, xm, Qm, am, Xm, Om) {
            const nm = Xm.treeX,
              gm = Xm.treeZ,
              Ym = Xm.trunkBase,
              cm = Ym + Xm.height - 1,
              Km = this.treeInfos[Xm.treeType],
              ym = this.canopyInfos[Km.canopyType],
              em = Ym + Xm.height + ym.canopyBottomOffset,
              Fm = Ym + Xm.height + ym.canopyTopOffset,
              bm = Math.max(em, Qm),
              Vm = Math.min(Fm, Qm + this.vy - 1);
            if (Vm < bm) return em;
            const Dm = Math.max(nm - ym.radius, xm),
              um = Math.min(nm + ym.radius, xm + this.vy - 1);
            if (Dm > um) return em;
            const Pm = Math.max(gm - ym.radius, am),
              tm = Math.min(gm + ym.radius, am + this.vy - 1);
            if (Pm > tm) return em;
            const Jm = Km.canopyLeavesId,
              Am = Km.canopyLeavesWithDropId;
            return Km.canopyType === pQ.FRILLED ? this.addFrilledCanopyToChunk(mm, xm, Qm, am, nm, gm, Dm, um, Pm, tm, cm, Jm, Am, bm, Vm, Fm, ym.canopyLevelToGenerationSchema, Om) : Km.canopyType === pQ.TALL || Km.canopyType === pQ.DROOPY ? this.addTallOrDroopyCanopyToChunk(mm, xm, Qm, am, nm, gm, Dm, um, Pm, tm, cm, Jm, Am, bm, Vm, Fm, ym.canopyLevelToGenerationSchema, Om) : Km.canopyType === pQ.FLAT ? this.addFlatCanopyToChunk(mm, xm, Qm, am, nm, gm, Dm, um, Pm, tm, cm, Jm, Am, bm, Vm, Fm, ym.canopyLevelToGenerationSchema, Om) : this.addStandardCanopyToChunk(mm, xm, Qm, am, nm, gm, Dm, um, Pm, tm, cm, Jm, Am, bm, Vm, Fm, ym.canopyLevelToGenerationSchema, Om), em
          }
          addStandardCanopyToChunk(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um) {
            for (let Pm = nm; Pm <= gm; Pm++) {
              const nm = Pm - Xm;
              for (let Xm = Fm; Xm <= bm; Xm++) {
                let gm;
                gm = Xm === Vm ? lQ.TOP : Xm === Vm - 1 ? lQ.MIDDLE : lQ.BOTTOM;
                const Fm = Dm[gm];
                for (let bm = Ym; bm <= cm; bm++) {
                  const gm = bm - Om;
                  this.applyCanopyGenerationSchema(mm, xm, Qm, am, Pm, Xm, bm, Km, ym, em, nm, gm, Fm, um)
                }
              }
            }
          }
          addFrilledCanopyToChunk(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um) {
            const Pm = um.next() < .7;
            for (let tm = nm; tm <= gm; tm++) {
              const nm = tm - Xm;
              for (let Xm = Fm; Xm <= bm; Xm++) {
                const gm = Vm - Xm;
                let Fm;
                if (0 === gm) Fm = lQ.TOP;
                else if (2 === gm) {
                  if (!Pm) continue;
                  Fm = lQ.LOWER_MIDDLE
                } else Fm = 4 === gm ? lQ.BOTTOM : lQ.UPPER_MIDDLE;
                const bm = Dm[Fm];
                for (let Vm = Ym; Vm <= cm; Vm++) {
                  const gm = Vm - Om;
                  this.applyCanopyGenerationSchema(mm, xm, Qm, am, tm, Xm, Vm, Km, ym, em, nm, gm, bm, um)
                }
              }
            }
          }
          addTallOrDroopyCanopyToChunk(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um) {
            for (let Pm = nm; Pm <= gm; Pm++) {
              const nm = Pm - Xm;
              for (let Xm = Fm; Xm <= bm; Xm++) {
                let gm;
                gm = Xm === Vm ? lQ.TOP : Xm === Vm - 1 ? lQ.UPPER_MIDDLE : Xm === Vm - 2 ? lQ.LOWER_MIDDLE : lQ.BOTTOM;
                const Fm = Dm[gm];
                for (let bm = Ym; bm <= cm; bm++) {
                  const gm = bm - Om;
                  this.applyCanopyGenerationSchema(mm, xm, Qm, am, Pm, Xm, bm, Km, ym, em, nm, gm, Fm, um)
                }
              }
            }
          }
          addFlatCanopyToChunk(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um) {
            for (let Pm = nm; Pm <= gm; Pm++) {
              const nm = Pm - Xm;
              for (let Xm = Fm; Xm <= bm; Xm++) {
                let gm;
                Xm === Vm ? gm = lQ.TOP : Xm === Vm - 1 && (gm = lQ.UPPER_MIDDLE);
                const Fm = Dm[gm];
                for (let bm = Ym; bm <= cm; bm++) {
                  const gm = bm - Om;
                  this.applyCanopyGenerationSchema(mm, xm, Qm, am, Pm, Xm, bm, Km, ym, em, nm, gm, Fm, um)
                }
              }
            }
          }
          applyCanopyGenerationSchema(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm) {
            if (Om <= gm && 0 === Km && 0 === ym) return;
            let bm;
            const Vm = em.get(Km, ym);
            if (Vm === iQ.ALWAYS) bm = Ym;
            else {
              if (Vm === iQ.NEVER) return;
              if (Vm !== iQ.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${Vm}`);
              if (!(Fm.next() < .8)) return;
              bm = Ym
            }
            null !== cm && Fm.next() < 1 / 15 && (bm = cm), mm.set(Xm - xm, Om - Qm, nm - am, bm)
          }
          addTreeTrunkToChunk(mm, xm, Qm, am, Xm, Om) {
            const nm = xm + this.vy,
              gm = Qm + this.vy,
              Ym = am + this.vy,
              cm = Xm.treeX,
              Km = Xm.trunkBase,
              ym = Xm.treeZ,
              em = this.treeInfos[Xm.treeType],
              Fm = xm <= cm && cm < nm && am <= ym && ym < Ym,
              bm = Qm <= Km && Km < gm,
              Vm = Math.max(Km + 1, Qm),
              Dm = Math.min(Km + Xm.height, gm) - 1;
            if (Om = Math.min(Om, gm), Fm) {
              bm && mm.set(cm - xm, Km - Qm, ym - am, em.trunkBaseId);
              for (let Xm = Vm; Xm <= Dm; Xm++) mm.set(cm - xm, Xm - Qm, ym - am, em.trunkBlockId)
            }
            const um = Xm.vineDir;
            if (-1 === um) return;
            let Pm, tm = 0,
              Jm = 0;
            0 === um ? (tm = -1, Pm = this.blockMetadata["Vines|meta|rot4"].id) : 1 === um ? (Jm = 1, Pm = this.blockMetadata.Vines.id) : 2 === um ? (tm = 1, Pm = this.blockMetadata["Vines|meta|rot2"].id) : 3 === um && (Jm = -1, Pm = this.blockMetadata["Vines|meta|rot3"].id);
            const Am = cm + tm,
              Zm = ym + Jm;
            if (!(Am < xm || Am >= nm || Zm < am || Zm >= Ym)) {
              bm && mm.set(Am - xm, Km - Qm, Zm - am, Pm);
              for (let Xm = Vm; Xm < Om; Xm++) mm.set(Am - xm, Xm - Qm, Zm - am, Pm)
            }
          }
          getAllBlocksForTree(mm) {
            const xm = this.vy >> 1,
              Qm = mm.treeX - xm,
              am = mm.trunkBase,
              Xm = mm.treeZ - xm,
              Om = [],
              nm = new jQ(Om, Qm, am, Xm);
            return this.addTreesToChunk(nm, Qm, am, Xm, [mm]), Om
          }
        }
        class jQ {
          constructor(mm, xm, Qm, am) {
            this.treeBlocks = mm, this.startX = xm, this.startY = Qm, this.startZ = am
          }
          set(mm, xm, Qm, am) {
            this.treeBlocks.push({
              x: mm + this.startX,
              y: xm + this.startY,
              z: Qm + this.startZ,
              id: am
            })
          }
        }
        class qQ {
          constructor(mm, xm, Qm, am, Om, nm, gm, Ym) {
            this.prefabGenerator = am, this.seed = void 0, this.vy = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, this.spanWaterId = void 0, this.stillWaterId = void 0, this.sandId = void 0, this.clayId = void 0, this.chalkId = void 0, this.grassBlockId = void 0, this.dirtId = void 0, this.seed = gm, this.vy = mm, this.biomeSelector = xm, this.treeGenerator = Qm, this.blockMetadata = Om, this.oreGenerator = nm, this.bedrockId = Om.Bedrock.id, this.stillWaterId = Om.Water.id, this.spanWaterId = Ym ? Om["River Water"].id : this.stillWaterId, this.sandId = Om.Sand.id, this.clayId = Om.Clay.id, this.chalkId = Om.Chalk.id, this.grassBlockId = Om["Grass Block"].id, this.dirtId = Om.Dirt.id, this.riverbedFeatureGenerator = new Xm.d("clay", 50, !1, !0, gm, 4, mm, null, !0)
          }
          fillChunk(mm, xm, Qm, am, Xm) {
            var Om, gm;
            if (Qm + this.vy <= nm.p.bedrockLevel) return {
              specialBlocks: []
            };
            const Ym = null !== (Om = null === (gm = this.nativeFill) || void 0 === gm ? void 0 : gm.fill(mm, xm, Qm, am, Xm)) && void 0 !== Om ? Om : "none";
            if ("object" === typeof Ym) return {
              specialBlocks: Ym
            };
            "none" === Ym && this.fillBaseJs(mm, xm, Qm, am, Xm);
            const cm = new Sm.b;
            this.fillPrefabsJs(mm, xm, Qm, am, Xm.chunkPrefabs, cm), this.fillOverlaysJs(mm, xm, Qm, am, Xm), this.fillFixedPointPrefabsJs(mm, xm, Qm, am, Xm.fixedPointPrefabsForChunk);
            const Km = [];
            for (const nm of cm) {
              const Xm = nm.val;
              if (mm.get(nm.x - xm, nm.y - Qm, nm.z - am) !== Xm.getBlockId()) continue;
              const Om = Xm.generate(),
                gm = [nm.x, nm.y, nm.z];
              Km.push({
                pos: gm,
                ...Om
              })
            }
            return {
              specialBlocks: Km
            }
          }
          fillBaseJs(mm, xm, Qm, am, Xm) {
            const {
              heightmapVals: gm,
              caveHeightmapVals: Ym,
              chunkOres: cm,
              biomeInfos: Km,
              caveDecorations: ym,
              surface: em
            } = Xm, Fm = em.minTerrainHeight, bm = em.maxTerrainHeight;
            if (bm >= Qm && Fm < Qm + this.vy)
              for (let Dm = xm; Dm < xm + this.vy; Dm++)
                for (let Xm = am; Xm < am + this.vy; Xm++) {
                  const Ym = Km.biomeIds.get(Dm, Xm),
                    cm = this.biomeSelector.getBiomeFromId(Ym),
                    ym = gm.get(Dm, Xm, Om.d.GroundHeight);
                  if (ym >= Qm && ym < Qm + this.vy) {
                    const Ym = gm.get(Dm, Xm, Om.d.IsLake) === nm.h ? cm.getDryBedBlock(Dm, ym, Xm) : cm.getTopsoilBlock(Dm, ym, Xm);
                    mm.set(Dm - xm, ym - Qm, Xm - am, Ym)
                  }
                }
            if (bm + 1 >= Qm && Fm - 4 < Qm + this.vy)
              for (let nm = xm; nm < xm + this.vy; nm++)
                for (let Xm = am; Xm < am + this.vy; Xm++) {
                  const Ym = Km.biomeIds.get(nm, Xm),
                    cm = this.biomeSelector.getBiomeFromId(Ym),
                    ym = gm.get(nm, Xm, Om.d.GroundHeight),
                    em = Math.min(ym, Qm + this.vy);
                  for (let Om = Math.max(ym - 4, Qm); Om < em; Om++) mm.set(nm - xm, Om - Qm, Xm - am, cm.getLowsoilBlockType(nm, Om, Xm, ym))
                }
            const Vm = em.banks;
            for (let Om = 0; Om < Vm.length; Om += 3) {
              const xm = Vm[Om],
                am = Vm[Om + 1] - Qm,
                Xm = Vm[Om + 2];
              for (let Qm = Math.max(am - 4, 0); Qm < Math.min(am, this.vy); Qm++) mm.set(xm, Qm, Xm, this.dirtId);
              am >= 0 && am < this.vy && mm.set(xm, am, Xm, this.grassBlockId)
            }
            if (bm - 4 >= Qm) {
              const Xm = this.biomeSelector.anyStrata;
              for (let nm = xm; nm < xm + this.vy; nm++)
                for (let Ym = am; Ym < am + this.vy; Ym++) {
                  const cm = Km.stoneTypeIds.get(nm, Ym),
                    ym = gm.get(nm, Ym, Om.d.GroundHeight),
                    em = Math.min(ym - 4, Qm + this.vy),
                    Fm = Xm ? this.biomeSelector.getBiomeFromId(Km.biomeIds.get(nm, Ym)) : null,
                    bm = null !== Fm && Fm.strataDepth > 0 ? ym - 4 - Fm.strataDepth : em;
                  for (let Xm = Qm; Xm < em; Xm++) {
                    const Om = Xm >= bm ? Fm.getStrataBlock(nm, Xm, Ym, ym) : 0;
                    mm.set(nm - xm, Xm - Qm, Ym - am, 0 !== Om ? Om : cm)
                  }
                }
            }
            if (bm - 4 >= Qm && this.oreGenerator.addOresToChunk(mm, xm, Qm, am, 4, gm, cm), bm >= Qm && (Pm.addCavesToChunk(mm, xm, Qm, am, gm, Ym), tx.addCaveDecorationsToChunk(mm, xm, Qm, am, this.vy, ym)), nm.p.bedrockLevel >= Qm && nm.p.bedrockLevel < Qm + this.vy)
              for (let Om = xm; Om < xm + this.vy; Om++)
                for (let Xm = am; Xm < am + this.vy; Xm++) mm.set(Om - xm, nm.p.bedrockLevel - Qm, Xm - am, this.bedrockId);
            this.addSurfaceBlocks(mm, Qm, em.flora)
          }
          fillPrefabsJs(mm, xm, Qm, am, Xm, Om) {
            for (const nm of Xm) {
              const Xm = nm.worldBox,
                gm = Math.min(xm + this.vy - 1, Xm.maxX),
                Ym = Math.min(Qm + this.vy - 1, Xm.Zx),
                cm = Math.min(am + this.vy - 1, Xm.maxZ),
                Km = this.prefabGenerator.getDecodedPrefabSchematic(nm.prefab);
              for (let ym = Math.max(xm, Xm.minX); ym <= gm; ym++)
                for (let gm = Math.max(Qm, Xm.Ax); gm <= Ym; gm++)
                  for (let Ym = Math.max(am, Xm.minZ); Ym <= cm; Ym++) {
                    const Xm = this.prefabGenerator.getBlockFromPrefabAtPoint(ym, gm, Ym, nm, Km, Om);
                    0 !== Xm && mm.set(ym - xm, gm - Qm, Ym - am, Xm === vQ.GUARANTEED_AIR ? 0 : Xm)
                  }
            }
          }
          fillOverlaysJs(mm, xm, Qm, Xm, gm) {
            const {
              heightmapVals: Ym,
              treesForChunk: Km,
              biomeInfos: ym,
              surface: em
            } = gm, Fm = em.minTerrainHeight, bm = em.maxTerrainHeight, Vm = em.hasWater;
            bm + this.treeGenerator.maxTreeHeight >= Qm && this.treeGenerator.addTreesToChunk(mm, xm, Qm, Xm, Km);
            const Dm = em.water;
            for (let am = 0; am < Dm.length; am += 5) {
              const xm = Dm[am],
                Xm = Dm[am + 1],
                Om = Dm[am + 2] - Qm,
                nm = Dm[am + 3] - Qm;
              for (let Qm = Math.max(Om, 0); Qm < Math.min(nm, this.vy); Qm++) mm.set(xm, Qm, Xm, this.spanWaterId);
              if (nm >= 0 && nm < this.vy) {
                const Qm = Dm[am + 4];
                mm.set(xm, nm, Xm, Qm === this.stillWaterId ? this.spanWaterId : Qm)
              }
            }
            let um, Pm, tm;
            if (this.addSurfaceBlocks(mm, Qm, em.lilyPads), Vm && bm >= Qm && Fm < Qm + this.vy)
              for (let Jm = xm; Jm < xm + this.vy; Jm++)
                for (let gm = Xm; gm < Xm + this.vy; gm++) {
                  const Km = Ym.get(Jm, gm, Om.d.WaterHeight),
                    em = Ym.get(Jm, gm, Om.d.GroundHeight);
                  if (Km !== nm.m && em >= Qm && em < Qm + this.vy)
                    if (Km === em) mm.set(Jm - xm, em - Qm, gm - Xm, this.sandId);
                    else {
                      const Om = this.riverbedFeatureGenerator.getClosestPoint(Jm, gm);
                      if ((0, am.K)(Om, Jm, gm) < 100) um === Om[0] && Pm === Om[1] || (um = Om[0], Pm = Om[1], tm = new cm.h(`${this.seed}${um}${Pm}`).next() < .3 ? this.chalkId : this.clayId), mm.set(Jm - xm, em - Qm, gm - Xm, tm), em - 1 >= Qm && mm.set(Jm - xm, em - 1 - Qm, gm - Xm, tm), em - 2 >= Qm && mm.set(Jm - xm, em - 2 - Qm, gm - Xm, tm);
                      else {
                        const am = ym.biomeIds.get(Jm, gm),
                          Om = this.biomeSelector.getBiomeFromId(am);
                        mm.set(Jm - xm, em - Qm, gm - Xm, Om.getLowsoilBlockType(Jm, em, gm, em))
                      }
                    }
                }
          }
          fillFixedPointPrefabsJs(mm, xm, Qm, am, Xm) {
            for (const Om of Xm) {
              const Xm = mx.c.getDecodedPrefabSchematic(Om.schematic);
              for (let nm = xm; nm < xm + this.vy; nm++)
                for (let gm = Qm; gm < Qm + this.vy; gm++)
                  for (let Ym = am; Ym < am + this.vy; Ym++) {
                    const cm = mx.c.getBlockFromFixedPointPrefab(nm, gm, Ym, Om, Xm);
                    0 !== cm && mm.set(nm - xm, gm - Qm, Ym - am, cm)
                  }
            }
          }
          addSurfaceBlocks(mm, xm, Qm) {
            for (let am = 0; am < Qm.length; am += 4) {
              const Xm = Qm[am + 1] - xm;
              Xm >= 0 && Xm < this.vy && mm.set(Qm[am], Xm, Qm[am + 2], Qm[am + 3])
            }
          }
        }
        var zQ = Qm(66686);
        class LQ {
          constructor(mm) {
            this.closest = mm
          }
          biome(mm, xm) {
            return this.closest.getOrGenerate(mm, xm)[0].biome
          }
          biomeId(mm, xm) {
            return this.closest.getOrGenerate(mm, xm)[0].biomeId
          }
          stoneTypeId(mm, xm) {
            return this.closest.getOrGenerate(mm, xm)[0].biomeModifiers.stoneTypeId
          }
        }
        class CQ {
          constructor(mm, xm, Qm, am, Xm) {
            this.native = mm, this.chunkX = xm, this.chunkZ = Qm, this.fixed = am, this.caveFree = Xm, this.columns = []
          }
          get(mm, xm) {
            const Qm = this.columns[mm] ??= [];
            let am = Qm[xm];
            if (void 0 === am) {
              const Xm = this.native.column(this.chunkX, this.chunkZ, mm, xm, this.fixed, this.caveFree);
              am = null === Xm ? null : Float64Array.from(Xm), Qm[xm] = am
            }
            return am
          }
        }
        const RQ = Om.d.NumFields,
          HQ = Om.d.NumFields + 1;
        class ma {
          constructor(mm, xm) {
            this.outer = mm, this.makeJs = xm, this.js = null
          }
          generateAndSet(mm, xm, Qm) {
            const am = this.outer.get(mm, xm);
            if (null === am) return this.js ??= this.makeJs(), void this.js.generateAndSet(mm, xm, Qm);
            Qm.set(mm, xm, Om.d.GroundHeight, am[Om.d.GroundHeight]), Qm.set(mm, xm, Om.d.WaterHeight, am[Om.d.WaterHeight]), Qm.set(mm, xm, Om.d.CavesAllowedBelowY, am[Om.d.CavesAllowedBelowY]), Qm.set(mm, xm, Om.d.IsLake, am[Om.d.IsLake])
          }
        }
        class xa {
          constructor(mm, xm, Qm, am, Xm, Om, nm, gm) {
            this.biomeSelector = mm, this.chunkX = xm, this.chunkZ = Qm, this.vy = am, this.biomeIds = Xm, this.stoneIds = Om, this.outer = nm, this.js = gm
          }
          inner(mm, xm) {
            return mm >= this.chunkX && mm < this.chunkX + this.vy && xm >= this.chunkZ && xm < this.chunkZ + this.vy
          }
          biome(mm, xm) {
            if (this.inner(mm, xm)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(mm, xm));
            const Qm = this.outer.get(mm, xm);
            return null === Qm ? this.js.getOrGenerate(mm, xm)[0].biome : this.biomeSelector.getBiomeFromId(Qm[RQ])
          }
          biomeId(mm, xm) {
            if (this.inner(mm, xm)) return this.biomeIds.get(mm, xm);
            const Qm = this.outer.get(mm, xm);
            return null === Qm ? this.js.getOrGenerate(mm, xm)[0].biomeId : Qm[RQ]
          }
          stoneTypeId(mm, xm) {
            if (this.inner(mm, xm)) return this.stoneIds.get(mm, xm);
            const Qm = this.outer.get(mm, xm);
            return null === Qm ? this.js.getOrGenerate(mm, xm)[0].biomeModifiers.stoneTypeId : Qm[HQ]
          }
        }
        class Qa {
          constructor(mm, xm) {
            this.native = mm, this.parts = xm
          }
          make(mm, xm) {
            const {
              parts: Qm
            } = this, Xm = Qm.fixedPointPrefabTracker.fixedPointPrefabsForChunk(mm, xm);
            if (Xm.length > em.u) return null;
            const nm = Qm.caveFreeCentre(mm, xm),
              gm = this.native.chunk(mm, xm, Xm, nm);
            if (null === gm) return null;
            const Ym = gm.heightmap.slice(),
              cm = new am.f(Qm.vy, [mm, xm], gm.biomeIds.slice()),
              Km = new am.f(Qm.vy, [mm, xm], gm.stoneIds.slice()),
              ym = null === gm.Sx ? null : gm.Sx.slice(),
              Fm = (this.native.hasSurface ? em.H : 0) | (null === this.native.placement ? 0 : em.E & this.native.placement.stages),
              bm = null !== ym && 0 !== Fm ? this.native.surface(mm, xm, Fm) : null,
              {
                nearestFixedPrefabInfoForChunk: Vm,
                fixedPointPrefabsForChunk: Dm
              } = Qm.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(mm, xm),
              um = new CQ(this.native, mm, xm, Xm, nm),
              Pm = new am.n(Qm.biomeSelector),
              tm = new ma(um, (() => Qm.heightmapGenerator(Pm, Vm, nm))),
              Jm = am.r.fromInner(Ym, Qm.vy, [mm, xm], Om.d.NumFields, tm),
              Am = null === ym ? Qm.caveGenerator.getCaveHeightmapVals(mm, xm, Jm) : Qm.caveGenerator.getCaveHeightmapValsFromInner(mm, xm, Jm, ym);
            return {
              mainBiomes: new xa(Qm.biomeSelector, mm, xm, Qm.vy, cm, Km, um, Pm),
              nearestFixedPrefabInfoForChunk: Vm,
              fixedPointPrefabsForChunk: Dm,
              heightmapVals: Jm,
              caveHeightmapVals: Am,
              biomeInfos: () => ({
                biomeIds: cm,
                stoneTypeIds: Km
              }),
              native: bm
            }
          }
        }

        function aa(mm) {
          for (const xm in mm)
            if (null === (0, xx.c)(mm[xm])) return null;
          return mm
        }

        function Xa(mm, xm) {
          if (null === xm && mm.carveGround !== Ex.h.prototype.carveGround) return null;
          let Qm = null;
          if (null !== xm) {
            const am = (0, Zx.j)(mm, xm);
            Qm = null === am ? null : {
              kind: "wasteland",
              tables: am
            }
          } else if (mm.getHeightmapVal === Ex.h.prototype.getHeightmapVal) {
            const xm = (0, xx.f)(mm._heightmapSimplex);
            Qm = null === xm ? null : {
              kind: "octaves",
              octaves: xm
            }
          } else if (mm instanceof Ex.V && mm.getHeightmapVal === Ex.V.prototype.getHeightmapVal) {
            const xm = (0, xx.c)(mm.ridgedNoiseAmplitude),
              am = (0, xx.f)(mm.ridgedNoiseOctave1),
              Xm = (0, xx.f)(mm.ridgedNoiseOctave2),
              Om = (0, xx.f)(mm.nonRidgedNoise);
            null !== xm && null !== am && null !== Xm && null !== Om && (Qm = {
              kind: "snowyMountains",
              ridgedAmplitude: xm,
              ridged1: am,
              ridged2: Xm,
              nonRidged: Om
            })
          }
          const am = (0, xx.c)(mm.offsettedHeight),
            Xm = (0, xx.c)(mm.minDistanceFromOrigin),
            Om = (0, xx.c)(mm.waterKept);
          return null === Qm || null === am || null === Xm || null === Om ? null : {
            height: Qm,
            offsettedHeight: am,
            hasScatteredLakes: Boolean(mm.hasScatteredLakes),
            minDistanceFromOrigin: Xm,
            waterKept: Om
          }
        }

        function Oa(mm) {
          const {
            biomeSelector: xm,
            noWaterHeightmapGenerator: Qm,
            waterBodyGenerator: am
          } = mm;
          if (32 !== mm.vy || xm.constructor !== Qx.d || 32 !== xm.vy || Qm.getNoWaterHeightmapVal !== zQ.e.prototype.getNoWaterHeightmapVal || "string" !== typeof xm.seed) return null;
          const Xm = [],
            Om = [],
            nm = [];
          let gm = null;
          const Ym = xm.zx;
          for (let Pm = 0; Pm < Ym.length; Pm++) {
            const {
              biome: mm,
              altBiome: Qm,
              Hx: am,
              stoneFrequencies: cm
            } = Ym[Pm];
            let Km = Xm.indexOf(mm);
            if (-1 === Km) {
              const xm = mm.wastelandTables(),
                Qm = Xa(mm, xm);
              if (null === Qm) return null;
              if (null !== xm) {
                if (null !== gm && gm !== xm.shared) return null;
                gm = xm.shared
              }
              Km = Xm.length, Xm.push(mm), Om.push(Qm)
            }
            let ym = -1;
            if (null !== Qm && (ym = Ym.findIndex((mm => mm.biome === Qm)), -1 === ym)) return null;
            const em = (0, xx.c)(xm.biomeFrequencies[Pm]),
              Fm = (0, xx.c)(Ym[Pm].stonesTotalFrequency),
              bm = am.map((mm => {
                let {
                  stoneId: xm
                } = mm;
                return (0, xx.c)(xm)
              })),
              Vm = cm.map(xx.c);
            if (null === em || null === Fm || bm.length !== Vm.length || [...bm, ...Vm].some((mm => null === mm))) return null;
            nm.push({
              biome: Km,
              frequency: em,
              altEntry: ym,
              stoneIds: bm,
              stoneFrequencies: Vm,
              stonesTotalFrequency: Fm
            })
          }
          const cm = null === gm ? null : (0, Zx.o)(gm, xm.blockMetadata),
            Km = (0, xx.i)(xm.biomePointGen),
            ym = (0, xx.f)(xm.biomeOffsetSimplex),
            em = (0, xx.f)(Qm.globalHeightmap),
            Fm = (0, xx.f)(mm.heightmapPerturb),
            bm = function(mm) {
              const xm = (0, xx.f)(mm.lakeRadiusNoiseModifier),
                Qm = aa({
                  gridSize: mm.gridSize,
                  cellCenterMaxOffset: mm.cellCenterMaxOffset,
                  riverMaxWidth: mm.maxRiverSettings.width,
                  riverMaxWidthAtFlux: mm.maxRiverSettings.atFlux,
                  lakeMinRadius: mm.lakeSettings.minRadius,
                  lakeMaxRadius: mm.lakeSettings.maxRadius,
                  lakeMaxRadiusAtFlux: mm.lakeSettings.maxRadiusAtFlux,
                  noLakeFluxCutoff: mm.lakeSettings.noLakeFluxCutoff,
                  widthOffset: mm.widthOffset,
                  needOutsideWaterDist: mm.needOutsideWaterBodyDist,
                  lakeRadiusNoiseAmplitude: mm.lakeRadiusNoiseAmplitude
                });
              if (mm.constructor !== ix || null === xm || "string" !== typeof mm.seed || null === Qm) return null;
              const {
                lakeRadiusNoiseAmplitude: am,
                ...Xm
              } = Qm;
              return {
                seed: mm.seed,
                ...Xm,
                lakeRadiusNoise: xm,
                lakeRadiusNoiseAmplitude: am
              }
            }(am),
            Vm = function(mm) {
              const xm = (0, xx.i)(mm.pointGenerator),
                Qm = (0, xx.f)(mm.lakeRadiusNoiseModifier),
                am = aa({
                  minRadius: mm.minRadius,
                  maxRadius: mm.maxRadius,
                  minGapFromHydrologyWater: mm.minGapFromHydrologyWater,
                  needOutsideWaterDist: mm.needOutsideWaterDist,
                  lakeRadiusNoiseAmplitude: mm.lakeRadiusNoiseAmplitude
                });
              if (mm.constructor !== px || null === xm || null === Qm || "string" !== typeof mm.seed || null === am) return null;
              const {
                lakeRadiusNoiseAmplitude: Xm,
                ...Om
              } = am;
              return {
                seed: mm.seed,
                points: xm,
                ...Om,
                lakeRadiusNoise: Qm,
                lakeRadiusNoiseAmplitude: Xm
              }
            }(am.scatteredLakes),
            Dm = (0, xx.c)(xm.biomesTotalFrequency),
            um = (0, xx.c)(xm.biomeOffsetBound);
          return null === Km || null === ym || null === em || null === Fm || null === bm || null === Vm || null === Dm || null === um || null !== gm && null === cm ? null : {
            seed: xm.seed,
            zx: Om,
            entries: nm,
            biomesTotalFrequency: Dm,
            biomePoints: Km,
            biomeOffset: ym,
            biomeOffsetBound: um,
            globalOffset: em,
            perturb: Fm,
            ox: Boolean(am.ox),
            water: bm,
            scatteredLakes: Vm,
            wasteland: cm
          }
        }
        const na = ["Vines|meta|rot4", "Vines", "Vines|meta|rot2", "Vines|meta|rot3"],
          ga = ["addTreesToChunk", "addDeadTreeToChunk", "addTreeCanopyToChunk", "addTreeTrunkToChunk", "addStandardCanopyToChunk", "addFrilledCanopyToChunk", "addTallOrDroopyCanopyToChunk", "addFlatCanopyToChunk", "applyCanopyGenerationSchema"];

        function Ya(mm) {
          const {
            seed: xm,
            spanWaterId: Qm,
            stillWaterId: am,
            sandId: Xm,
            clayId: Om,
            chalkId: nm
          } = mm, gm = function(mm) {
            const xm = mm;
            if (!Gx(mm, WQ, ga) || xm.vy !== rx || !Array.isArray(xm.deadWoodIds)) return null;
            const Qm = [];
            for (let nm = 0; nm < 5; nm++) {
              const mm = xm.canopyInfos[nm];
              if (void 0 === mm) return null;
              const {
                canopyBottomOffset: Xm,
                canopyTopOffset: Om,
                radius: gm,
                canopyLevelToGenerationSchema: Ym
              } = mm;
              if (![gm, Xm, Om].every(Number.isInteger)) return null;
              const cm = [];
              for (let xm = 0; xm < 5; xm++) {
                var am;
                const mm = null !== (am = Ym[xm]) && void 0 !== am ? am : null,
                  Qm = [];
                if (null !== mm)
                  for (let xm = -gm; xm <= gm; xm++)
                    for (let am = -gm; am <= gm; am++) Qm.push(mm.get(xm, am));
                cm.push(null === mm ? null : Qm)
              }
              Qm.push({
                bottomOffset: Xm,
                topOffset: Om,
                radius: gm,
                levels: cm
              })
            }
            const Xm = [];
            for (const nm of Object.keys(xm.treeInfos)) {
              const {
                trunkBlockId: mm,
                trunkBaseId: am,
                canopyLeavesId: Om,
                canopyLeavesWithDropId: gm,
                canopyType: Ym
              } = xm.treeInfos[nm], cm = Number(nm);
              if (!Number.isInteger(cm) || cm < 0 || cm > 255 || !Qm[Ym] || void 0 === gm) return null;
              for (; Xm.length <= cm;) Xm.push(null);
              Xm[cm] = {
                trunk: sx(mm),
                trunkBase: sx(am),
                leaves: sx(Om),
                leavesWithDrop: null === gm ? null : sx(gm),
                canopy: Ym
              }
            }
            const Om = [];
            for (const nm of na) {
              const mm = xm.blockMetadata[nm];
              if (void 0 === mm || null === mm) return null;
              Om.push(sx(mm.id))
            }
            return {
              maxHeight: mm.maxTreeHeight,
              types: Xm,
              canopies: Qm,
              dead: Ym.m.Dead,
              fallenLog: Ym.m.FallenLog,
              deadWoods: xm.deadWoodIds.map(sx),
              vines: Om
            }
          }(mm.treeGenerator), cm = Ux(mm.riverbedFeatureGenerator);
          return null !== gm && null !== cm && Gx(mm, qQ, ["fillOverlaysJs", "fillPrefabsJs", "fillFixedPointPrefabsJs"]) && Gx(mm.prefabGenerator, hQ, ["getBlockFromPrefabAtPoint", "getPrefabBlock", "getDecodedPrefabSchematic"]) && "string" === typeof xm && (0 | am) === am ? {
            trees: gm,
            seed: xm,
            riverbed: cm,
            spanWater: sx(Qm),
            stillWater: am,
            sand: sx(Xm),
            clay: sx(Om),
            chalk: sx(nm)
          } : null
        }
        const va = new WeakMap;

        function ca(mm, xm, Qm) {
          let am = va.get(mm);
          void 0 === am && (am = new WeakMap, va.set(mm, am));
          let Xm = am.get(Qm);
          return void 0 === Xm && (Xm = new em.b(mm, (() => {
            const mm = function(mm) {
                const {
                  dimensions: xm
                } = mm, Qm = [], am = [];
                let Xm = 0;
                for (let nm = 0; nm < xm.x; nm += Ym.t)
                  for (let Om = 0; Om < xm.y; Om += Ym.t)
                    for (let gm = 0; gm < xm.z; gm += Ym.t) {
                      const xm = mm.getRLEChunk((0, Ym.M)(nm), (0, Ym.M)(Om), (0, Ym.M)(gm));
                      if (!(xm instanceof Uint8Array)) return null;
                      Qm.push(xm), Xm += xm.length, am.push(Xm)
                    }
                const Om = new Uint8Array(Xm);
                return Qm.forEach(((mm, xm) => {
                  Om.set(mm, am[xm] - mm.length)
                })), {
                  bytes: Om,
                  ends: Uint32Array.from(am)
                }
              }(Qm),
              {
                x: am,
                y: Xm,
                z: Om
              } = Qm.dimensions;
            return null === mm ? -1 : xm.addSchematic(am, Xm, Om, mm.bytes, mm.ends)
          })), am.set(Qm, Xm)), Xm.idNow()
        }
        const Ka = new Uint16Array(0),
          ya = "fixed",
          ea = new WeakMap;

        function Fa(mm, xm) {
          let Qm = ea.get(mm);
          void 0 === Qm && (Qm = new Map, ea.set(mm, Qm));
          const am = xm.join();
          let Xm = Qm.get(am);
          return void 0 === Xm && (Xm = new WeakMap, Qm.set(am, Xm)), Xm
        }
        class ba {
          constructor(mm, xm, Qm) {
            var am;
            this.methods = xm, this.prefabGenerator = Qm, this.shared = null, this.backend = void 0, this.backend = null !== (am = mm.prefabOwner) && void 0 !== am ? am : mm
          }
          lookIndex(mm, xm) {
            if (null === this.shared) {
              const mm = Uint16Array.from(this.prefabGenerator.specialBlockIds());
              this.shared = {
                special: mm,
                looks: Fa(this.backend, mm)
              }
            }
            const {
              shared: Qm
            } = this;
            let am = Qm.looks.get(mm);
            void 0 === am && (am = new Map, Qm.looks.set(mm, am));
            let Xm = am.get(xm);
            if (void 0 === Xm) {
              const {
                backend: Om,
                methods: nm
              } = this, gm = xm === ya ? Ka : Qm.special, Ym = xm === ya || null === xm ? Ka : xm;
              Xm = new em.b(Om, (() => {
                const xm = ca(Om, nm, mm);
                return -1 === xm ? -1 : nm.addLook(xm, gm, Ym)
              })), am.set(xm, Xm)
            }
            return Xm.idNow()
          }
          columnValues(mm, xm, Qm, am) {
            const Xm = [],
              Om = (Qm, am, Xm, Om) => Qm < mm + rx && am >= mm && Xm < xm + rx && Om >= xm;
            for (const gm of Qm) {
              const {
                prefab: mm,
                worldBox: xm,
                blockIdMapping: Qm,
                chestLocationToQuality: am,
                spawnerBlockLocationToBlockId: nm
              } = gm;
              if (!Om(xm.minX, xm.maxX, xm.minZ, xm.maxZ)) continue;
              const {
                x: Ym,
                y: cm,
                z: Km
              } = mm.schematic.dimensions, ym = this.lookIndex(mm.schematic, Qm);
              if (-1 === ym || Ym !== mm.dimensionX || cm !== mm.dimensionY || Km !== mm.dimensionZ) return null;
              const em = (gm.shouldSwapXZ ? 1 : 0) | (null === gm.xRotationOffset ? 0 : 2) | (null === gm.zRotationOffset ? 0 : 4);
              Xm.push(ym, xm.minX, xm.Ax, xm.minZ, em, am.getNumItems(), nm.getNumItems()), am.forEachUnordered(((mm, xm, Qm, am) => {
                Xm.push(mm, xm, Qm, am)
              }));
              let Fm = !1;
              if (nm.forEachUnordered(((mm, xm, am, Om) => {
                  var nm;
                  const gm = null !== (nm = null === Qm || void 0 === Qm ? void 0 : Qm[Om]) && void 0 !== nm ? nm : Om;
                  Fm ||= this.prefabGenerator.isLootChest(gm), Xm.push(mm, xm, am, gm)
                })), Fm) return null
            }
            for (const {
                schematic: gm,
                bottomLeftX: Ym,
                bottomLeftZ: cm,
                floorY: Km,
                topRightX: ym,
                topRightZ: em
              }
              of am) {
              if (!Om(Ym, ym, cm, em)) continue;
              const mm = this.lookIndex(gm, ya);
              if (-1 === mm) return null;
              Xm.push(mm, Ym, Km, cm, 8, 0, 0)
            }
            const nm = Int32Array.from(Xm);
            return nm.every(((mm, xm) => mm === Xm[xm])) ? nm : null
          }
        }
        const Va = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];

        function Da(mm) {
          if (!(mm instanceof Ex.h)) return null;
          if ((0, Zx.f)(mm)) return {
            wasteland: !0
          };
          const xm = Ex.h.prototype;
          if (Va.every((Qm => mm[Qm] === xm[Qm]))) return {
            snowy: !1,
            topsoil: sx(mm.topsoilBlockType),
            lowsoil: sx(mm.lowsoilBlockType)
          };
          const Qm = Ex.V.prototype;
          if (mm.getTopsoilBlock !== Qm.getTopsoilBlock || mm.getLowsoilBlockType !== Qm.getLowsoilBlockType || mm.getDryBedBlock !== xm.getDryBedBlock || mm.getStrataBlock !== xm.getStrataBlock) return null;
          const am = [];
          for (const Km of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
            var Xm;
            const xm = null === (Xm = mm.blockMetadata) || void 0 === Xm ? void 0 : Xm[Km];
            if (void 0 === xm || null === xm) return null;
            am.push(sx(xm.id))
          }
          const [Om, nm, gm, Ym, cm] = am;
          return {
            snowy: !0,
            snow: Om,
            stone: nm,
            grass: gm,
            rockyDirt: Ym,
            dirt: cm
          }
        }

        function ua(mm, xm, Qm) {
          return (0 | mm) === mm && (0 | xm) === xm && (0 | Qm) === Qm
        }
        class Pa {
          constructor(mm, xm, Qm, am, Xm) {
            this.methods = xm, this.tables = Qm, this.prefabGenerator = am, this.caveFreeCentre = Xm, this.registration = void 0, this.prefabs = void 0, this.isWasteland = void 0, this.prefabs = null === Qm.spec.overlays ? null : new ba(mm, xm, am), this.isWasteland = Qm.spec.zx.some((mm => "wasteland" in mm)), this.registration = new em.b(mm, (() => xm.addFill(Qm.spec)))
          }
          idNow() {
            return this.registration.idNow()
          }
          get isWhole() {
            return null !== this.prefabs
          }
          prefabValues(mm, xm, Qm, am) {
            var Xm, Om;
            return null !== (Xm = null === (Om = this.prefabs) || void 0 === Om ? void 0 : Om.columnValues(mm, xm, Qm, am)) && void 0 !== Xm ? Xm : null
          }
          out() {
            return this.methods.fillOut()
          }
          fill(mm, xm, Qm, am, Xm) {
            var Om;
            const nm = mm.data;
            if (this.isWasteland || !(nm instanceof Uint16Array) || 32768 !== nm.length || 0 !== mm.offset || 1024 !== mm.stride[0] || 32 !== mm.stride[1] || 1 !== mm.stride[2] || !ua(xm, Qm, am)) return "none";
            const {
              methods: gm
            } = this, Ym = this.registration.idNow(), cm = this.caveFreeCentre(xm, am);
            let Km = gm.fillChunk(Ym, xm, Qm, am, cm);
            if (Km === em.s) {
              const mm = this.prefabValues(xm, am, Xm.chunkPrefabs, Xm.fixedPointPrefabsForChunk),
                Om = function(mm, xm, Qm, am, Xm) {
                  var Om, nm;
                  const {
                    heightmapVals: gm,
                    biomeInfos: Ym,
                    caveHeightmapVals: cm,
                    chunkOres: Km,
                    caveDecorations: ym,
                    surface: em,
                    treesForChunk: Fm
                  } = am;
                  if (16 !== cm.numCaveTypes || cm.vy !== rx || cm.caveTypeToBlockIds !== mm.caveTypeToBlockIds || cm.caveTypePrioritization !== mm.caveTypePrioritization || !(Km instanceof Int32Array) || !(em.banks instanceof Int32Array) || !(em.flora instanceof Int32Array) || !(em.water instanceof Int32Array) || !(em.lilyPads instanceof Int32Array)) return null;
                  const bm = null !== (Om = null === (nm = gm.int16DataAt) || void 0 === nm ? void 0 : nm.call(gm, xm, Qm)) && void 0 !== Om ? Om : null,
                    Vm = Ym.biomeIds.int16DataAt(xm, Qm),
                    Dm = Ym.stoneTypeIds.int16DataAt(xm, Qm),
                    um = cm.int16DataAt(xm, Qm);
                  if (null === bm || null === Vm || null === Dm || null === um) return null;
                  const Pm = new Float64Array(4 * ym.length);
                  ym.forEach(((mm, xm) => {
                    Pm[4 * xm] = mm.x, Pm[4 * xm + 1] = mm.y, Pm[4 * xm + 2] = mm.z, Pm[4 * xm + 3] = mm.qY
                  }));
                  const tm = null === Xm ? [] : Fm,
                    Jm = new Int32Array(6 * tm.length);
                  let Am = 0;
                  for (const {
                      treeX: Zm,
                      treeZ: km,
                      trunkBase: om,
                      height: Sm,
                      vineDir: Tm,
                      treeType: rm
                    }
                    of tm)
                    for (const mm of [Zm, km, om, Sm, Tm, rm])
                      if (Jm[Am] = mm, Jm[Am++] !== mm) return null;
                  return {
                    heightmap: bm,
                    biomeIds: Vm,
                    stoneIds: Dm,
                    Sx: um,
                    xQ: Km,
                    hx: Pm,
                    banks: em.banks,
                    flora: em.flora,
                    trees: Jm,
                    water: em.water,
                    lilyPads: em.lilyPads,
                    hasWater: em.hasWater,
                    prefabs: Xm,
                    minTerrainHeight: em.minTerrainHeight,
                    maxTerrainHeight: em.maxTerrainHeight
                  }
                }(this.tables, xm, am, Xm, mm);
              if (null === Om || !gm.fillColumn(Ym, xm, am, cm, Om)) return "none";
              Km = gm.fillChunk(Ym, xm, Qm, am, cm)
            }
            if (Km === em.g) return [];
            const ym = Km === em.l ? "base" : null !== (Om = this.specialBlocksOf(Km)) && void 0 !== Om ? Om : "none";
            return "none" !== ym && nm.set(gm.fillOut()), ym
          }
          specialBlocksOf(mm) {
            return mm === em.g ? [] : (mm & em.i) === em.r ? this.lootChests(mm >> em.o) : null
          }
          lootChests(mm) {
            if (0 === mm) return [];
            const xm = this.methods.fillChests(mm).slice();
            return Array.from({
              length: mm
            }, ((mm, Qm) => {
              const [am, Xm, Om, nm] = xm.subarray(4 * Qm);
              return {
                pos: [am, Xm, Om],
                ...this.prefabGenerator.lootChestData(am, Xm, Om, nm)
              }
            }))
          }
        }

        function ta(mm, xm, Qm) {
          const am = [];
          let Xm = 0;
          for (; Xm < mm.length;) {
            if (Xm + Aa > mm.length) return null;
            const Om = xm.prefabs[mm[Xm]],
              nm = mm[Xm + 6],
              gm = mm[Xm + 7],
              Ym = Xm + Aa + nm + gm;
            if (void 0 === Om || nm !== Om.chestLocations.length || gm !== Om.spawnerBlockLocations.length || Ym > mm.length) return null;
            const cm = Om.transformationsEnabled ? xm.rotationValues[mm[Xm + 3]] : 0,
              Km = !!Om.transformationsEnabled && xm.mirrorValues[mm[Xm + 4]];
            if (void 0 === cm || void 0 === Km) return null;
            const ym = [];
            for (let xm = 0; xm < nm; xm++) {
              const Qm = Ja(Om.chestLocations[xm].qualityDistribution, mm[Xm + Aa + xm]);
              if (void 0 === Qm) return null;
              ym.push(Qm)
            }
            const em = [];
            for (let xm = 0; xm < gm; xm++) {
              const Qm = Ja(Om.spawnerBlockLocations[xm].mobTypeDistribution, mm[Xm + Aa + nm + xm]);
              if (void 0 === Qm) return null;
              em.push(Qm)
            }
            const Fm = wQ(Om, mm[Xm + 1], mm[Xm + 2], cm, Km);
            am.push(Qm.prefabAtPoint(Fm, cm, Km, mm[Xm + 5], ym, em)), Xm = Ym
          }
          return am
        }

        function Ja(mm, xm) {
          var Qm;
          return null === (Qm = mm.distribution[xm]) || void 0 === Qm ? void 0 : Qm.value
        }
        const Aa = 8,
          Za = 6;
        class ka {
          constructor(mm, xm, Qm, am, Xm, Om) {
            this.methods = mm, this.terrain = xm, this.fill = Qm, this.parts = am, this.live = Xm, this.prefabGenerator = Om
          }
          make(mm, xm, Qm) {
            if (!ua(mm, xm, Qm)) return null;
            const {
              methods: am,
              parts: Xm
            } = this, Om = Xm.fixedPointPrefabTracker.fixedPointPrefabsForChunk(mm, Qm);
            if (Om.length > em.u) return null;
            const nm = this.fill.idNow();
            let gm = am.makeChunk(this.terrain.idNow(), nm, mm, xm, Qm, Om, Xm.caveFreeCentre(mm, Qm));
            if (gm === em.e) {
              const Xm = ta(am.chunkPrefabs(), this.live, this.prefabGenerator),
                Ym = null === Xm ? null : this.fill.prefabValues(mm, Qm, Xm, Om);
              if (null === Ym) return null;
              gm = am.finishChunk(nm, mm, xm, Qm, Ym)
            }
            const Ym = this.fill.specialBlocksOf(gm);
            return null === Ym ? null : {
              blocks: this.fill.out(),
              specialBlocks: Ym
            }
          }
        }
        var oa = Qm(66701);
        let Sa = null;
        class Ta {
          constructor(mm, xm, Qm, Xm, nm, gm, Ym, cm, Km, Fm, bm) {
            var Vm, Dm, um, tm, Jm, Am, Zm, km, om;
            if (this.vy = mm, this.hashChunkContents = Km, this.KQ = bm, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSelector = void 0, this.fixedPointPrefabTracker = void 0, this.noWaterHeightmapGenerator = void 0, this.heightmapPerturb = void 0, this.waterBodyGenerator = void 0, this.needOutsideWaterDist = 15, this.mostRecentlyAccessedChunkColumnPos = [0, 0], this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = void 0, this.chunkFiller = void 0, this.surfaceGenerator = void 0, this.terrainParts = void 0, this.nativeColumnTerrain = void 0, this.nativePlacementLive = void 0, this.nativeChunks = void 0, this.cactusIds = void 0, !Sa) {
              const mm = nm ? 1750 : 125;
              Sa = new ym.c("chunk columns", mm, 4e4)
            }
            this.chunkColumnInfos = Sa.partition(), this.cactusIds = new Set([xm.Cactus.id, xm["Fat Cactus"].id]), this.caveGenerator = new Pm(Xm, mm, xm, null !== (Vm = null === Ym || void 0 === Ym ? void 0 : Ym.Sx.Gx) && void 0 !== Vm ? Vm : "Lava");
            const Sm = new ox(xm, Xm, mm, null !== (Dm = null === Ym || void 0 === Ym ? void 0 : Ym.xQ) && void 0 !== Dm ? Dm : [...kx, ...null !== (um = null === cm || void 0 === cm ? void 0 : cm.cQ) && void 0 !== um ? um : []]),
              Tm = {
                vy: mm,
                blockMetadata: xm,
                worldGenerator: this,
                seed: Xm,
                biomeOpts: {
                  oreGenerator: Sm
                }
              },
              rm = null !== (tm = null === Ym || void 0 === Ym ? void 0 : Ym.zx) && void 0 !== tm ? tm : null,
              dm = null !== (Jm = null === cm || void 0 === cm ? void 0 : cm.buildBiomes) && void 0 !== Jm ? Jm : null,
              sm = null !== rm ? (0, Qx.g)(rm, Tm) : null !== dm ? this.buildTerrainBiomes(dm, Tm) : (0, Qx.k)(Tm);
            this.biomeSelector = new Qx.d(this, Sm, Xm, mm, xm, sm), this.treeGenerator = new WQ(this, this.biomeSelector, mm, Xm, xm), this.fixedPointPrefabTracker = new mx.c(gm, mm), this.prefabGenerator = new hQ({
              seed: Xm,
              vy: mm,
              blockMetadata: xm,
              itemMetadata: Qm,
              typeSettings: {
                [Om.k.SURFACE]: {
                  densitySettings: {
                    [Om.i.MEDIUM]: {
                      minDistanceBetweenPrefabs: 100
                    },
                    [Om.i.HIGH]: {
                      minDistanceBetweenPrefabs: 50
                    },
                    [Om.i.VERY_HIGH]: {
                      minDistanceBetweenPrefabs: 25
                    }
                  }
                },
                [Om.k.UNDERGROUND]: {
                  densitySettings: {
                    [Om.i.MEDIUM]: {
                      minDistanceBetweenPrefabs: 80
                    },
                    [Om.i.HIGH]: null,
                    [Om.i.VERY_HIGH]: null
                  }
                }
              },
              prefabSize: this.prefabSize
            }), this.noWaterHeightmapGenerator = new zQ.e((0, zQ.g)(Xm)), this.heightmapPerturb = new am.g([{
              amplitude: 1,
              frequency: 1 / 14
            }, {
              amplitude: 5,
              frequency: 1 / 65
            }, {
              amplitude: 20,
              frequency: .004
            }], `${Xm}HeightmapPerturb`);
            let Gm = 0;
            for (const {
                amplitude: am
              }
              of this.heightmapPerturb.customOctaves) Gm += am;
            this.waterBodyGenerator = new ix(this.biomeSelector, this.noWaterHeightmapGenerator, Xm, mm, Gm, this.needOutsideWaterDist, nm, null === (Am = null === Ym || void 0 === Ym ? void 0 : Ym.ox) || void 0 === Am || Am), this.caveDecorationGenerator = new tx(xm, mm, Xm, null !== (Zm = null === Ym || void 0 === Ym ? void 0 : Ym.Sx.hx) && void 0 !== Zm ? Zm : null), this.surfaceGenerator = new Tx(mm, this.biomeSelector, Xm, xm), this.chunkFiller = new qQ(mm, this.biomeSelector, this.treeGenerator, this.prefabGenerator, xm, Sm, Xm, Fm), this.terrainParts = {
              vy: mm,
              biomeSelector: this.biomeSelector,
              caveGenerator: this.caveGenerator,
              fixedPointPrefabTracker: this.fixedPointPrefabTracker,
              closestBiomesForChunk: (mm, xm) => this.getClosestBiomesForChunk(mm, xm),
              heightmapGenerator: (mm, xm, Qm) => new zQ.d(mm, xm, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator, Qm),
              caveFreeCentre: (xm, Qm) => (0, oa.c)(xm, Qm, mm, this.KQ)
            };
            const fm = (0, em.ib)((() => Oa(this)), this.caveGenerator.nativeCaves, (() => Ix(this)), (() => Hx(this)));
            this.nativeColumnTerrain = null === fm ? null : new Qa(fm, this.terrainParts), this.nativePlacementLive = null !== (km = null === fm || void 0 === fm || null === (om = fm.placement) || void 0 === om ? void 0 : om.live) && void 0 !== km ? km : null, this.chunkFiller.nativeFill = function(mm, xm, Qm) {
              const am = (0, em.mb)(),
                Xm = null === am || void 0 === am ? void 0 : am.fill;
              if (!em.y || void 0 === Xm) return null;
              const Om = mm();
              return null === Om ? null : new Pa(am, Xm, Om, xm, Qm)
            }((() => function(mm) {
              const {
                biomeSelector: xm,
                chunkFiller: Qm,
                caveGenerator: am
              } = mm;
              if (mm.vy !== rx || !Gx(Qm, qQ, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || Qm.vy !== rx || Qm.biomeSelector !== xm || !Gx(xm, Qx.d, ["getBiomeFromId"]) || !Gx(Qm.oreGenerator, ox, ["addOresToChunk"]) || Qm.oreGenerator.vy !== rx) return null;
              const Xm = [];
              for (const Fm of xm.zx) {
                const mm = Da(null === Fm || void 0 === Fm ? void 0 : Fm.biome);
                if (null === mm) return null;
                if (Fm.biome.strataDepth > 0 && !("wasteland" in mm)) return null;
                Xm.push(mm)
              }
              const {
                numCaveTypes: Om,
                caveTypeToBlockId: nm,
                caveTypePrioritization: gm
              } = am.caveMetadataForChunkCache;
              if (16 !== Om || !Array.isArray(nm) || !Array.isArray(gm)) return null;
              const Ym = [];
              for (const Fm of gm) {
                if (!Number.isInteger(Fm) || Fm < 0 || Fm >= 16) return null;
                Ym.push(Fm)
              }
              const cm = [];
              for (let Fm = 0; Fm < 16; Fm++) {
                const mm = nm[Fm];
                if ("number" === typeof mm) cm.push({
                  block: sx(mm)
                });
                else if (Ym.includes(Fm)) {
                  const xm = Lx(mm);
                  if (null === xm) return null;
                  cm.push({
                    Ig: xm.spec,
                    values: xm.values.map(sx)
                  })
                } else cm.push({
                  block: 0
                })
              }
              const {
                bedrockId: Km,
                dirtId: ym,
                grassBlockId: em
              } = Qm;
              return {
                spec: {
                  zx: Xm,
                  Sx: cm,
                  priority: Ym,
                  bedrock: sx(Km),
                  dirt: sx(ym),
                  grass: sx(em),
                  overlays: Ya(Qm)
                },
                caveTypeToBlockIds: nm,
                caveTypePrioritization: gm
              }
            }(this)), this.prefabGenerator, this.terrainParts.caveFreeCentre), this.nativeChunks = function(mm, xm, Qm, am) {
              var Xm, Om;
              const nm = null === (Xm = (0, em.mb)()) || void 0 === Xm ? void 0 : Xm.chunk,
                gm = null !== (Om = null === mm || void 0 === mm ? void 0 : mm.placement) && void 0 !== Om ? Om : null;
              return void 0 !== nm && null !== mm && mm.hasSurface && null !== gm && (gm.stages & em.E) === em.E && null !== xm && xm.isWhole ? new ka(nm, mm, xm, Qm, gm.live, am) : null
            }(fm, this.chunkFiller.nativeFill, this.terrainParts, this.prefabGenerator)
          }
          setCaveFreeStarts(mm) {
            this.KQ = mm, this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = Sa.partition()
          }
          getChunk(mm, xm, Qm, am) {
            try {
              var Xm;
              const {
                blocks: Om,
                specialBlocks: nm
              } = null !== (Xm = this.nativeChunk(xm, Qm, am)) && void 0 !== Xm ? Xm : {
                blocks: mm.data,
                ...this.getChunkInternal(mm, xm, Qm, am)
              };
              return {
                hash: this.hashChunkContents(Om, JSON.stringify(nm)),
                specialBlocks: nm
              }
            } catch (Om) {
              return console.log(Om.stack), void console.error(Om.stack)
            }
          }
          getDistToLakeEdge(mm, xm, Qm) {
            return this.waterBodyGenerator.getDistToScatteredLakeEdge(mm, xm, Qm)
          }
          getOresForChunkColumn(mm, xm) {
            const Qm = this.vy,
              am = Math.floor(mm / Qm) * Qm,
              Xm = Math.floor(xm / Qm) * Qm,
              Om = Math.floor(Qm / 2);
            return this.getClosestBiomesForChunk(am, Xm).getOrGenerate(am + Om, Xm + Om)[0].biome.oreGenerator.getOreBlocksForChunk(am, Xm)
          }
          getGroundColumn(mm, xm) {
            const Qm = Math.floor(mm / this.vy) * this.vy,
              am = Math.floor(xm / this.vy) * this.vy,
              {
                heightmapVals: Xm,
                caveHeightmapVals: nm,
                treesForChunk: gm,
                chunkPrefabs: Ym,
                surface: cm
              } = this.getInfoForChunkColumn(Qm, am),
              Km = Xm.get(mm, xm, Om.d.GroundHeight);
            return {
              kx: Km,
              hasWater: Xm.get(mm, xm, Om.d.WaterHeight) > Km,
              hasCaveOpening: Pm.isInCave(mm, Km, xm, nm),
              isOccupied: gm.some((Qm => {
                let {
                  treeX: am,
                  treeZ: Xm
                } = Qm;
                return am === mm && Xm === xm
              })) || Ym.some((Qm => {
                let {
                  worldBox: am
                } = Qm;
                return am.minX <= mm && mm <= am.maxX && am.minZ <= xm && xm <= am.maxZ && am.Zx > Km
              })) || Tx.hasFloraAt(cm, mm - Qm, xm - am, this.cactusIds)
            }
          }
          buildTerrainBiomes(mm, xm) {
            const Qm = mm({
              ...xm,
              biomeAt: (mm, xm) => this.biomeSelector.getBiome(mm, xm).biome
            });
            if (0 === Qm.length) throw new Error("A world-gen terrain must build at least one biome");
            const am = new Map;
            for (const {
                biome: Om
              }
              of Qm) {
              var Xm;
              if ((null !== (Xm = am.get(Om.key)) && void 0 !== Xm ? Xm : Om) !== Om) throw new Error(`A world-gen terrain built two biomes keyed "${Om.key}"`);
              am.set(Om.key, Om)
            }
            return [...Qm]
          }
          getPrefabLootChests(mm, xm, Qm, am, Xm) {
            const Om = new Map;
            for (const Ym of this.prefabGenerator.getLootPrefabCentres(mm, xm, Qm, am, this.biomeSelector)) {
              var nm;
              if (void 0 !== Xm && Ym.prefab.name !== Xm) continue;
              const mm = `${Math.floor(Ym.x/this.vy)}|${Math.floor(Ym.z/this.vy)}`,
                xm = null !== (nm = Om.get(mm)) && void 0 !== nm ? nm : [];
              xm.push(Ym), Om.set(mm, xm)
            }
            const gm = [];
            for (const Ym of Om.values()) {
              const mm = Math.floor(Ym[0].x / this.vy) * this.vy,
                xm = Math.floor(Ym[0].z / this.vy) * this.vy,
                {
                  mainBiomes: Qm,
                  nearestFixedPrefabInfoForChunk: am,
                  heightmapVals: Xm,
                  caveHeightmapVals: Om
                } = this.getColumnTerrain(mm, xm),
                nm = this.prefabGenerator.getPrefabsForChunk(mm, xm, Xm, Qm, Om, am, this.biomeSelector);
              for (const cm of nm) {
                if (!Ym.some((mm => mm.x === cm.centreX && mm.z === cm.centreZ && mm.prefab === cm.prefab))) continue;
                const mm = null !== cm.prefab.undergroundYInterval;
                for (const {
                    x: xm,
                    y: Qm,
                    z: am
                  }
                  of cm.chestLocationToQuality.entries()) gm.push({
                  x: xm,
                  y: Qm,
                  z: am,
                  underground: mm,
                  Dx: cm.prefab.name
                })
              }
            }
            return gm
          }
          nativeChunk(mm, xm, Qm) {
            return null === this.nativeChunks || void 0 !== this.chunkColumnInfos.get(mm, Qm) ? null : this.nativeChunks.make(mm, xm, Qm)
          }
          getChunkInternal(mm, xm, Qm, am) {
            return this.chunkFiller.fillChunk(mm, xm, Qm, am, this.getInfoForChunkColumn(xm, am))
          }
          getInfoForChunkColumn(mm, xm) {
            var Qm, am, Xm;
            if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === mm && this.mostRecentlyAccessedChunkColumnPos[1] === xm) return this.mostRecentlyAccessedChunkColumn;
            const Om = this.chunkColumnInfos.get(mm, xm);
            if (Om) return this.mostRecentlyAccessedChunkColumnPos[0] = mm, this.mostRecentlyAccessedChunkColumnPos[1] = xm, this.mostRecentlyAccessedChunkColumn = Om, Om;
            const nm = this.getColumnTerrain(mm, xm),
              {
                mainBiomes: gm,
                nearestFixedPrefabInfoForChunk: Ym,
                fixedPointPrefabsForChunk: cm,
                heightmapVals: Km,
                caveHeightmapVals: ym,
                native: em
              } = nm,
              Fm = null !== em && void 0 !== em && em.prefabs && null !== this.nativePlacementLive ? ta(em.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
              bm = null !== Fm && void 0 !== Fm ? Fm : this.prefabGenerator.getPrefabsForChunk(mm, xm, Km, gm, ym, Ym, this.biomeSelector),
              Vm = null !== em && void 0 !== em && em.trees ? function(mm) {
                const xm = [];
                for (let Qm = 0; Qm + Za <= mm.length; Qm += Za) xm.push({
                  treeX: mm[Qm],
                  treeZ: mm[Qm + 1],
                  trunkBase: mm[Qm + 2],
                  height: mm[Qm + 3],
                  vineDir: mm[Qm + 4],
                  treeType: mm[Qm + 5]
                });
                return xm
              }(em.trees) : this.treeGenerator.getTreesForChunk(mm, xm, Km, gm, ym, bm, Ym);
            let Dm = null !== (Qm = null === em || void 0 === em ? void 0 : em.xQ) && void 0 !== Qm ? Qm : null;
            if (null === Dm) {
              Dm = gm.biome(mm + Math.floor(this.vy / 2), xm + Math.floor(this.vy / 2)).oreGenerator.getOreBlocksForChunk(mm, xm)
            }
            const um = null !== (am = null === em || void 0 === em ? void 0 : em.hx) && void 0 !== am ? am : this.caveDecorationGenerator.getDecorationsForChunkColumn(mm, xm, Km, ym),
              Pm = nm.biomeInfos(),
              tm = null !== (Xm = null === em || void 0 === em ? void 0 : em.surface) && void 0 !== Xm ? Xm : this.surfaceGenerator.getInfoForChunkColumn(mm, xm, Km, ym, Pm, Ym),
              Jm = {
                biomeInfos: Pm,
                heightmapVals: Km.viewJustInnerChunk(),
                caveHeightmapVals: ym.viewJustInnerChunk(),
                treesForChunk: Vm,
                chunkPrefabs: bm,
                chunkOres: Dm,
                fixedPointPrefabsForChunk: cm,
                caveDecorations: um,
                surface: tm
              };
            return this.mostRecentlyAccessedChunkColumnPos[0] = mm, this.mostRecentlyAccessedChunkColumnPos[1] = xm, this.mostRecentlyAccessedChunkColumn = Jm, this.chunkColumnInfos.set(mm, xm, Jm), Jm
          }
          getColumnTerrain(mm, xm) {
            var Qm, Xm;
            return null !== (Qm = null === (Xm = this.nativeColumnTerrain) || void 0 === Xm ? void 0 : Xm.make(mm, xm)) && void 0 !== Qm ? Qm : function(mm, xm, Qm) {
              const Xm = mm.closestBiomesForChunk(xm, Qm),
                {
                  nearestFixedPrefabInfoForChunk: nm,
                  fixedPointPrefabsForChunk: gm
                } = mm.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(xm, Qm),
                Ym = mm.heightmapGenerator(Xm, nm, mm.caveFreeCentre(xm, Qm)),
                cm = am.r.create(mm.vy, [xm, Qm], Om.d.NumFields, Ym),
                Km = mm.caveGenerator.getCaveHeightmapVals(xm, Qm, cm),
                ym = new LQ(Xm);
              return {
                mainBiomes: ym,
                nearestFixedPrefabInfoForChunk: nm,
                fixedPointPrefabsForChunk: gm,
                heightmapVals: cm,
                caveHeightmapVals: Km,
                biomeInfos: () => mm.biomeSelector.getBiomeInfoForChunkFill(xm, Qm, ym),
                native: null
              }
            }(this.terrainParts, mm, xm)
          }
          getClosestBiomesForChunk(mm, xm) {
            return am.s.create(this.vy, [mm, xm], this.biomeSelector)
          }
        }
      },
      66701: (mm, xm, Qm) => {
        Qm.d(xm, {
          c: () => nm,
          g: () => gm
        });
        const am = 50,
          Xm = {
            x: 0,
            z: 0
          };

        function Om(mm) {
          return 1e3 * Math.round((mm - 300) / 1e3) + 300
        }

        function nm(mm, xm, Qm, am) {
          const nm = mm + Qm / 2,
            gm = xm + Qm / 2,
            Ym = Math.max(Math.abs(nm), Math.abs(gm));
          if (null === am) {
            if (Ym < 5e3) return Xm;
            const mm = Om(nm),
              xm = Om(gm);
            return Math.max(Math.abs(mm), Math.abs(xm)) > 1e4 ? {
              x: mm,
              z: xm
            } : null
          }
          let cm = Xm,
            Km = Ym;
          for (const Xm of am) {
            const mm = Math.max(Math.abs(Xm.x - nm), Math.abs(Xm.z - gm));
            mm < Km && (cm = Xm, Km = mm)
          }
          return cm
        }

        function gm(mm, xm, Qm) {
          return null !== mm && Math.abs(xm - mm.x) < am && Math.abs(Qm - mm.z) < am
        }
      },
      66593: (mm, xm, Qm) => {
        Qm.d(xm, {
          c: () => Om,
          f: () => nm,
          i: () => gm
        });
        var am = Qm(66596),
          Xm = Qm(66600);

        function Om(mm) {
          return "number" === typeof mm ? mm : null
        }

        function nm(mm) {
          if (!(mm instanceof Xm.g) || mm.getOctaves !== Xm.g.prototype.getOctaves) return null;
          const xm = [],
            Qm = [],
            am = [],
            nm = mm.customOctaves;
          for (let Xm = 0; Xm < nm.length; Xm++) {
            const gm = Om(nm[Xm].amplitude),
              Ym = Om(nm[Xm].frequency);
            if (null === gm || null === Ym) return null;
            xm.push(`${mm.seed}${Xm}`), Qm.push(gm), am.push(Ym)
          }
          return {
            seeds: xm,
            amplitudes: Qm,
            frequencies: am
          }
        }

        function gm(mm) {
          if (mm.constructor !== am.d || mm.useJitteredGrid || null !== mm.variableDensitySettings || !mm.useKthClosestPoint || "string" !== typeof mm.seed) return null;
          const xm = Om(mm.gridSize - (mm.customCellGap || mm.minDist)),
            Qm = Om(mm.gridSize),
            Xm = Om(mm.minDist);
          return null === xm || null === Qm || null === Xm ? null : {
            seed: mm.seed,
            gridSize: Qm,
            minDistance: Xm,
            shapeSize: xm
          }
        }
      },
      66585: (mm, xm, Qm) => {
        Qm.d(xm, {
          d: () => nm,
          f: () => cm,
          j: () => ym,
          m: () => em,
          o: () => Fm
        });
        var am = Qm(66593);
        const Xm = ["dustFlats", "scorchedMesa", "shatteredHighlands", "ruinFields", "saltFlats", "survivorGrove"],
          Om = ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore", "Dead Bush", "Dry Fat Cactus", "Bone Block", "Grass", "Tall Grass", "Tall Grass|Top"],
          nm = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"],
          gm = 65535;

        function Ym(mm) {
          return Number.isInteger(mm) && mm >= 0 && mm <= gm
        }

        function cm(mm) {
          return null !== mm.wastelandTables()
        }

        function Km(mm) {
          const xm = [];
          for (const Qm of mm) {
            const mm = (0, am.f)(Qm);
            if (null === mm) return null;
            xm.push(mm)
          }
          return xm
        }

        function ym(mm, xm) {
          const Qm = Xm.indexOf(xm.look),
            Om = Km(xm.heights),
            {
              lowsoilBlockType: nm,
              strataDepth: gm
            } = mm,
            cm = (0, am.c)(xm.canyonCut),
            ym = (0, am.c)(xm.outcropChance);
          return -1 !== Qm && null !== Om && null !== cm && null !== ym && Ym(nm) && Ym(gm) ? {
            look: Qm,
            heights: Om,
            canyonCut: cm,
            outcropChance: ym,
            lowsoil: nm,
            strataDepth: gm
          } : null
        }

        function em(mm) {
          let {
            floraSalt: xm,
            floraChances: Qm,
            outcropChance: Xm
          } = mm;
          const Om = nm.map((mm => {
            var xm;
            return null !== (xm = Qm[mm]) && void 0 !== xm ? xm : 0
          }));
          return [xm, Xm, ...Om].map(am.c).includes(null) ? null : {
            salt: 0 | xm,
            chances: Om,
            outcropChance: Xm
          }
        }

        function Fm(mm, xm) {
          const Qm = Km([mm.globalHeight, mm.canyon, mm.canyonWarp, mm.canyonMask, mm.patch, mm.fine]),
            Xm = Om.map((mm => {
              var Qm;
              return null === (Qm = xm[mm]) || void 0 === Qm ? void 0 : Qm.id
            }));
          if (null === (0, am.c)(mm.salt) || null === Qm || !Xm.every(Ym)) return null;
          const [nm, gm, cm, ym, em, Fm] = Qm;
          return {
            salt: 0 | mm.salt,
            globalHeight: nm,
            canyon: gm,
            canyonWarp: cm,
            canyonMask: ym,
            patch: em,
            fine: Fm,
            blocks: Xm
          }
        }
      },
      66604: (mm, xm, Qm) => {
        Qm.d(xm, {
          $: () => rm,
          B: () => ym,
          E: () => Km,
          H: () => gm,
          J: () => Ym,
          N: () => cm,
          Q: () => Om,
          U: () => Xm,
          Y: () => nm,
          ab: () => fm,
          b: () => km,
          e: () => um,
          eb: () => Sm,
          g: () => Vm,
          i: () => tm,
          ib: () => sm,
          l: () => Dm,
          mb: () => Zm,
          nb: () => Am,
          o: () => Pm,
          r: () => Fm,
          s: () => bm,
          u: () => am,
          y: () => em
        });
        const am = 16,
          Xm = 1,
          Om = 2,
          nm = 4,
          gm = Xm | Om | nm,
          Ym = 8,
          cm = 16,
          Km = Ym | cm,
          ym = !0,
          em = !0,
          Fm = 1,
          bm = 2,
          Vm = 4,
          Dm = 5,
          um = 6,
          Pm = 8,
          tm = (1 << Pm) - 1;
        let Jm = null;

        function Am(mm, xm) {
          const Qm = Jm;
          Jm = mm;
          try {
            return xm()
          } finally {
            Jm = Qm
          }
        }

        function Zm() {
          return Jm
        }
        class km {
          constructor(mm, xm) {
            this.backend = mm, this.add = xm, this.id = 0, this.generation = 0, this.register()
          }
          idNow() {
            return this.generation !== this.backend.generation.value && this.register(), this.id
          }
          register() {
            const mm = this.backend.generation.value;
            this.id = this.add(), this.generation = mm
          }
        }
        class om {
          constructor(mm, xm, Qm, am, Xm) {
            this.backend = mm, this.registration = void 0, this.registration = new km(mm, (() => void 0 === Xm ? mm.addOctaves(xm, Qm, am) : mm.addThreshold(xm, Qm, am, Xm.remaining, Xm.low, Xm.high)))
          }
          getOctaves(mm, xm) {
            return this.backend.octaves(this.registration.idNow(), mm, xm)
          }
        }

        function Sm(mm, xm, Qm) {
          const am = Jm;
          if (null === am) return null;
          const Xm = xm.map(((xm, Qm) => `${mm}${Qm}`)),
            Om = xm.map((mm => {
              let {
                amplitude: xm
              } = mm;
              return xm
            })),
            nm = xm.map((mm => {
              let {
                frequency: xm
              } = mm;
              return xm
            }));
          return new om(am, Xm, Om, nm, Qm)
        }
        class Tm {
          constructor(mm, xm) {
            this.backend = mm, this.registration = void 0, this.registration = new km(mm, (() => mm.addCaves(xm)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(mm, xm, Qm) {
            return this.backend.cavesChunk(this.registration.idNow(), mm, xm, Qm)
          }
          column(mm, xm, Qm, am) {
            return this.backend.cavesColumn(this.registration.idNow(), mm, xm, Qm, am)
          }
        }

        function rm(mm) {
          return null === Jm ? null : new Tm(Jm, mm)
        }
        class dm {
          constructor(mm, xm, Qm, am, Xm) {
            this.backend = mm, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== am, this.placement = Xm, this.registration = new km(mm, (() => mm.addTerrain(xm, null === Qm ? null : Qm.idNow(), am, null === Xm ? null : Xm.spec)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(mm, xm, Qm, am) {
            return this.backend.terrainChunk(this.registration.idNow(), mm, xm, Qm, am)
          }
          column(mm, xm, Qm, am, Xm, Om) {
            return this.backend.terrainColumn(this.registration.idNow(), mm, xm, Qm, am, Xm, Om)
          }
          surface(mm, xm, Qm) {
            return this.backend.terrainSurface(this.registration.idNow(), mm, xm, Qm)
          }
        }

        function sm(mm, xm, Qm, am) {
          const Xm = Jm;
          if (null === Xm) return null;
          const Om = mm();
          return null === Om ? null : new dm(Xm, Om, xm, null === xm ? null : Qm(), null === xm ? null : am())
        }
        class Gm {
          constructor(mm, xm) {
            this.backend = mm, this.registration = void 0, this.registration = new km(mm, (() => mm.addLoot(xm)))
          }
          chest(mm, xm, Qm, am) {
            return this.backend.lootChest(this.registration.idNow(), mm, xm, Qm, am)
          }
        }

        function fm(mm) {
          const xm = Jm;
          if (null === xm) return null;
          const Qm = mm();
          return null === Qm ? null : new Gm(xm, Qm)
        }
      },
      66600: (mm, xm, Qm) => {
        Qm.d(xm, {
          b: () => lm,
          f: () => Tm,
          g: () => om,
          j: () => Sm,
          n: () => fm,
          r: () => Im,
          s: () => Gm,
          u: () => Am,
          v: () => Jm,
          y: () => km,
          C: () => Dm,
          E: () => Zm,
          I: () => tm,
          K: () => Pm
        });
        var am = Qm(66553),
          Xm = Qm.n(am);
        const Om = .5 * (Math.sqrt(3) - 1),
          nm = (3 - Math.sqrt(3)) / 6,
          gm = 1 / 3,
          Ym = 1 / 6,
          cm = (Math.sqrt(5) - 1) / 4,
          Km = (5 - Math.sqrt(5)) / 20,
          ym = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
          em = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
        const Fm = class {
          constructor() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
            const xm = "function" == typeof mm ? mm : function(mm) {
              let xm = 0,
                Qm = 0,
                am = 0,
                Xm = 1;
              const Om = function() {
                let mm = 4022871197;
                return function(xm) {
                  xm = xm.toString();
                  for (let Qm = 0; Qm < xm.length; Qm++) {
                    mm += xm.charCodeAt(Qm);
                    let am = .02519603282416938 * mm;
                    mm = am >>> 0, am -= mm, am *= mm, mm = am >>> 0, am -= mm, mm += 4294967296 * am
                  }
                  return 2.3283064365386963e-10 * (mm >>> 0)
                }
              }();
              xm = Om(" "), Qm = Om(" "), am = Om(" "), xm -= Om(mm), xm < 0 && (xm += 1);
              Qm -= Om(mm), Qm < 0 && (Qm += 1);
              am -= Om(mm), am < 0 && (am += 1);
              return function() {
                const mm = 2091639 * xm + 2.3283064365386963e-10 * Xm;
                return xm = Qm, Qm = am, am = mm - (Xm = 0 | mm)
              }
            }(mm);
            this.p = function(mm) {
              const xm = new Uint8Array(256);
              for (let Qm = 0; Qm < 256; Qm++) xm[Qm] = Qm;
              for (let Qm = 0; Qm < 255; Qm++) {
                const am = Qm + ~~(mm() * (256 - Qm)),
                  Xm = xm[Qm];
                xm[Qm] = xm[am], xm[am] = Xm
              }
              return xm
            }(xm), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
            for (let Qm = 0; Qm < 512; Qm++) this.perm[Qm] = this.p[255 & Qm], this.permMod12[Qm] = this.perm[Qm] % 12
          }
          noise2D(mm, xm) {
            const Qm = this.permMod12,
              am = this.perm;
            let Xm = 0,
              gm = 0,
              Ym = 0;
            const cm = (mm + xm) * Om,
              Km = Math.floor(mm + cm),
              em = Math.floor(xm + cm),
              Fm = (Km + em) * nm,
              bm = mm - (Km - Fm),
              Vm = xm - (em - Fm);
            let Dm, um;
            bm > Vm ? (Dm = 1, um = 0) : (Dm = 0, um = 1);
            const Pm = bm - Dm + nm,
              tm = Vm - um + nm,
              Jm = bm - 1 + 2 * nm,
              Am = Vm - 1 + 2 * nm,
              Zm = 255 & Km,
              km = 255 & em;
            let om = .5 - bm * bm - Vm * Vm;
            if (om >= 0) {
              const mm = 3 * Qm[Zm + am[km]];
              om *= om, Xm = om * om * (ym[mm] * bm + ym[mm + 1] * Vm)
            }
            let Sm = .5 - Pm * Pm - tm * tm;
            if (Sm >= 0) {
              const mm = 3 * Qm[Zm + Dm + am[km + um]];
              Sm *= Sm, gm = Sm * Sm * (ym[mm] * Pm + ym[mm + 1] * tm)
            }
            let Tm = .5 - Jm * Jm - Am * Am;
            if (Tm >= 0) {
              const mm = 3 * Qm[Zm + 1 + am[km + 1]];
              Tm *= Tm, Ym = Tm * Tm * (ym[mm] * Jm + ym[mm + 1] * Am)
            }
            return 70 * (Xm + gm + Ym)
          }
          noise3D(mm, xm, Qm) {
            const am = this.permMod12,
              Xm = this.perm;
            let Om, nm, cm, Km;
            const em = (mm + xm + Qm) * gm,
              Fm = Math.floor(mm + em),
              bm = Math.floor(xm + em),
              Vm = Math.floor(Qm + em),
              Dm = (Fm + bm + Vm) * Ym,
              um = mm - (Fm - Dm),
              Pm = xm - (bm - Dm),
              tm = Qm - (Vm - Dm);
            let Jm, Am, Zm, km, om, Sm;
            um >= Pm ? Pm >= tm ? (Jm = 1, Am = 0, Zm = 0, km = 1, om = 1, Sm = 0) : um >= tm ? (Jm = 1, Am = 0, Zm = 0, km = 1, om = 0, Sm = 1) : (Jm = 0, Am = 0, Zm = 1, km = 1, om = 0, Sm = 1) : Pm < tm ? (Jm = 0, Am = 0, Zm = 1, km = 0, om = 1, Sm = 1) : um < tm ? (Jm = 0, Am = 1, Zm = 0, km = 0, om = 1, Sm = 1) : (Jm = 0, Am = 1, Zm = 0, km = 1, om = 1, Sm = 0);
            const Tm = um - Jm + Ym,
              rm = Pm - Am + Ym,
              dm = tm - Zm + Ym,
              sm = um - km + 2 * Ym,
              Gm = Pm - om + 2 * Ym,
              fm = tm - Sm + 2 * Ym,
              hm = um - 1 + .5,
              Um = Pm - 1 + .5,
              Nm = tm - 1 + .5,
              wm = 255 & Fm,
              Im = 255 & bm,
              Em = 255 & Vm;
            let Bm = .6 - um * um - Pm * Pm - tm * tm;
            if (Bm < 0) Om = 0;
            else {
              const mm = 3 * am[wm + Xm[Im + Xm[Em]]];
              Bm *= Bm, Om = Bm * Bm * (ym[mm] * um + ym[mm + 1] * Pm + ym[mm + 2] * tm)
            }
            let pm = .6 - Tm * Tm - rm * rm - dm * dm;
            if (pm < 0) nm = 0;
            else {
              const mm = 3 * am[wm + Jm + Xm[Im + Am + Xm[Em + Zm]]];
              pm *= pm, nm = pm * pm * (ym[mm] * Tm + ym[mm + 1] * rm + ym[mm + 2] * dm)
            }
            let lm = .6 - sm * sm - Gm * Gm - fm * fm;
            if (lm < 0) cm = 0;
            else {
              const mm = 3 * am[wm + km + Xm[Im + om + Xm[Em + Sm]]];
              lm *= lm, cm = lm * lm * (ym[mm] * sm + ym[mm + 1] * Gm + ym[mm + 2] * fm)
            }
            let Mm = .6 - hm * hm - Um * Um - Nm * Nm;
            if (Mm < 0) Km = 0;
            else {
              const mm = 3 * am[wm + 1 + Xm[Im + 1 + Xm[Em + 1]]];
              Mm *= Mm, Km = Mm * Mm * (ym[mm] * hm + ym[mm + 1] * Um + ym[mm + 2] * Nm)
            }
            return 32 * (Om + nm + cm + Km)
          }
          noise4D(mm, xm, Qm, am) {
            const Xm = this.perm;
            let Om, nm, gm, Ym, ym;
            const Fm = (mm + xm + Qm + am) * cm,
              bm = Math.floor(mm + Fm),
              Vm = Math.floor(xm + Fm),
              Dm = Math.floor(Qm + Fm),
              um = Math.floor(am + Fm),
              Pm = (bm + Vm + Dm + um) * Km,
              tm = mm - (bm - Pm),
              Jm = xm - (Vm - Pm),
              Am = Qm - (Dm - Pm),
              Zm = am - (um - Pm);
            let km = 0,
              om = 0,
              Sm = 0,
              Tm = 0;
            tm > Jm ? km++ : om++, tm > Am ? km++ : Sm++, tm > Zm ? km++ : Tm++, Jm > Am ? om++ : Sm++, Jm > Zm ? om++ : Tm++, Am > Zm ? Sm++ : Tm++;
            const rm = km >= 3 ? 1 : 0,
              dm = om >= 3 ? 1 : 0,
              sm = Sm >= 3 ? 1 : 0,
              Gm = Tm >= 3 ? 1 : 0,
              fm = km >= 2 ? 1 : 0,
              hm = om >= 2 ? 1 : 0,
              Um = Sm >= 2 ? 1 : 0,
              Nm = Tm >= 2 ? 1 : 0,
              wm = km >= 1 ? 1 : 0,
              Im = om >= 1 ? 1 : 0,
              Em = Sm >= 1 ? 1 : 0,
              Bm = Tm >= 1 ? 1 : 0,
              pm = tm - rm + Km,
              lm = Jm - dm + Km,
              Mm = Am - sm + Km,
              im = Zm - Gm + Km,
              Wm = tm - fm + 2 * Km,
              jm = Jm - hm + 2 * Km,
              qm = Am - Um + 2 * Km,
              zm = Zm - Nm + 2 * Km,
              Lm = tm - wm + 3 * Km,
              Cm = Jm - Im + 3 * Km,
              Rm = Am - Em + 3 * Km,
              Hm = Zm - Bm + 3 * Km,
              mx = tm - 1 + 4 * Km,
              xx = Jm - 1 + 4 * Km,
              Qx = Am - 1 + 4 * Km,
              ax = Zm - 1 + 4 * Km,
              Xx = 255 & bm,
              Ox = 255 & Vm,
              nx = 255 & Dm,
              gx = 255 & um;
            let Yx = .6 - tm * tm - Jm * Jm - Am * Am - Zm * Zm;
            if (Yx < 0) Om = 0;
            else {
              const mm = Xm[Xx + Xm[Ox + Xm[nx + Xm[gx]]]] % 32 * 4;
              Yx *= Yx, Om = Yx * Yx * (em[mm] * tm + em[mm + 1] * Jm + em[mm + 2] * Am + em[mm + 3] * Zm)
            }
            let vx = .6 - pm * pm - lm * lm - Mm * Mm - im * im;
            if (vx < 0) nm = 0;
            else {
              const mm = Xm[Xx + rm + Xm[Ox + dm + Xm[nx + sm + Xm[gx + Gm]]]] % 32 * 4;
              vx *= vx, nm = vx * vx * (em[mm] * pm + em[mm + 1] * lm + em[mm + 2] * Mm + em[mm + 3] * im)
            }
            let cx = .6 - Wm * Wm - jm * jm - qm * qm - zm * zm;
            if (cx < 0) gm = 0;
            else {
              const mm = Xm[Xx + fm + Xm[Ox + hm + Xm[nx + Um + Xm[gx + Nm]]]] % 32 * 4;
              cx *= cx, gm = cx * cx * (em[mm] * Wm + em[mm + 1] * jm + em[mm + 2] * qm + em[mm + 3] * zm)
            }
            let Kx = .6 - Lm * Lm - Cm * Cm - Rm * Rm - Hm * Hm;
            if (Kx < 0) Ym = 0;
            else {
              const mm = Xm[Xx + wm + Xm[Ox + Im + Xm[nx + Em + Xm[gx + Bm]]]] % 32 * 4;
              Kx *= Kx, Ym = Kx * Kx * (em[mm] * Lm + em[mm + 1] * Cm + em[mm + 2] * Rm + em[mm + 3] * Hm)
            }
            let yx = .6 - mx * mx - xx * xx - Qx * Qx - ax * ax;
            if (yx < 0) ym = 0;
            else {
              const mm = Xm[Xx + 1 + Xm[Ox + 1 + Xm[nx + 1 + Xm[gx + 1]]]] % 32 * 4;
              yx *= yx, ym = yx * yx * (em[mm] * mx + em[mm + 1] * xx + em[mm + 2] * Qx + em[mm + 3] * ax)
            }
            return 27 * (Om + nm + gm + Ym + ym)
          }
        };
        var bm = Qm(66576),
          Vm = Qm(66604);

        function Dm(mm, xm, Qm) {
          return Math.abs(mm[0] - xm) + Math.abs(mm[1] - Qm)
        }

        function um(mm, xm) {
          const Qm = mm[0] - xm[0],
            am = mm[1] - xm[1];
          return Qm * Qm + am * am
        }

        function Pm(mm, xm, Qm) {
          const am = mm[0] - xm,
            Xm = mm[1] - Qm;
          return am * am + Xm * Xm
        }

        function tm(mm, xm, Qm) {
          const am = mm[0] - xm,
            Xm = mm[1] - Qm;
          return Math.sqrt(am * am + Xm * Xm)
        }

        function Jm(mm, xm, Qm) {
          const am = um(xm, Qm),
            Xm = ((mm[0] - xm[0]) * (Qm[0] - xm[0]) + (mm[1] - xm[1]) * (Qm[1] - xm[1])) / am;
          let Om, nm, gm;
          return Xm < 0 ? (Om = xm[0], nm = xm[1], gm = 0) : Xm > 1 ? (Om = Qm[0], nm = Qm[1], gm = 1) : (Om = xm[0] + Xm * (Qm[0] - xm[0]), nm = xm[1] + Xm * (Qm[1] - xm[1]), gm = Xm), {
            Ig: tm(mm, Om, nm),
            fracAlong: gm,
            lineSegmentLength: Math.sqrt(am)
          }
        }

        function Am(mm, xm, Qm) {
          const am = um(xm, Qm),
            Xm = ((mm[0] - xm[0]) * (Qm[0] - xm[0]) + (mm[1] - xm[1]) * (Qm[1] - xm[1])) / am;
          return tm(mm, xm[0] + Xm * (Qm[0] - xm[0]), xm[1] + Xm * (Qm[1] - xm[1]))
        }

        function Zm(mm) {
          if (Math.abs(mm[0]) < 1e-4) mm[0] = 0, mm[1] = 1;
          else {
            const xm = Math.sqrt(mm[0] * mm[0] + mm[1] * mm[1]);
            mm[0] = mm[0] / xm, mm[1] = mm[1] / xm
          }
        }

        function km(mm) {
          let xm = 0;
          for (const {
              amplitude: Qm
            }
            of mm.customOctaves) xm += Qm;
          return xm
        }
        class om {
          constructor(mm, xm) {
            if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== xm, "Seed must be defined"), this.customOctaves = mm, this.seed = xm, this.native = (0, Vm.eb)(xm, mm), null === this.native)
              for (let Qm = 0; Qm < mm.length; Qm++) this._simplexes.push(new Fm(`${xm}${Qm}`))
          }
          maxMagnitude() {
            let mm = 1;
            for (const {
                amplitude: xm
              }
              of this.customOctaves) mm += Math.abs(xm);
            return mm
          }
          getOctaves(mm, xm) {
            if (null !== this.native) return this.native.getOctaves(mm, xm);
            let Qm = 0;
            for (let am = 0; am < this.customOctaves.length; am++) {
              const {
                amplitude: Xm,
                frequency: Om
              } = this.customOctaves[am];
              Qm += this._simplexes[am].noise2D(mm * Om, xm * Om) * Xm
            }
            return Qm
          }
        }
        class Sm {
          constructor(mm, xm, Qm) {
            this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== Qm, "Seed must be defined"), this.customOctaves = mm, this.threshold = xm, this.remainingAmplitudes = new Array(mm.length);
            let am = 0;
            for (let Xm = this.remainingAmplitudes.length - 1; Xm >= 0; Xm--) am += this.customOctaves[Xm].amplitude, this.remainingAmplitudes[Xm] = am;
            if (this.native = (0, Vm.eb)(Qm, mm, {
                remaining: this.remainingAmplitudes,
                low: xm.low,
                high: xm.high
              }), null === this.native)
              for (let Xm = 0; Xm < mm.length; Xm++) this._simplexes.push(new Fm(`${Qm}${Xm}`))
          }
          getOctaves(mm, xm) {
            if (null !== this.native) return this.native.getOctaves(mm, xm);
            let Qm = 0;
            for (let am = 0; am < this.customOctaves.length; am++) {
              if (Qm - this.remainingAmplitudes[am] > this.threshold.high || Qm + this.remainingAmplitudes[am] < this.threshold.low) return bm.e;
              const {
                amplitude: Xm,
                frequency: Om
              } = this.customOctaves[am];
              Qm += this._simplexes[am].noise2D(mm * Om, xm * Om) * Xm
            }
            return Qm
          }
        }
        class Tm {
          constructor(mm, xm) {
            let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(mm * mm);
            this.chunkBottomLeft = xm, this.array = void 0, this.array = Xm()(Qm, [mm, mm])
          }
          set(mm, xm, Qm) {
            this.array.set(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm)
          }
          get(mm, xm) {
            return this.array.get(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1])
          }
          int16DataAt(mm, xm) {
            return this.chunkBottomLeft[0] === mm && this.chunkBottomLeft[1] === xm ? this.array.data : null
          }
        }
        class rm {
          constructor(mm, xm, Qm, am) {
            let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(mm * mm * Qm * am);
            if (this.chunkBottomLeft = xm, this.chunkTopRight = void 0, this.array = void 0, Om.length !== mm * mm * Qm * am) throw new Error(`Int16FourDArray data holds ${Om.length} values, not ${mm*mm*Qm*am}`);
            this.chunkTopRight = [this.chunkBottomLeft[0] + mm - 1, this.chunkBottomLeft[1] + mm - 1], this.array = Xm()(Om, [mm, mm, Qm, am])
          }
          isInBounds(mm, xm) {
            return mm >= this.chunkBottomLeft[0] && mm <= this.chunkTopRight[0] && xm >= this.chunkBottomLeft[1] && xm <= this.chunkTopRight[1]
          }
          set(mm, xm, Qm, am, Xm) {
            this.array.set(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm, am, Xm)
          }
          get(mm, xm, Qm, am) {
            return this.array.get(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm, am)
          }
          int16DataAt(mm, xm) {
            return this.chunkBottomLeft[0] === mm && this.chunkBottomLeft[1] === xm ? this.array.data : null
          }
          fill(mm) {
            for (let xm = 0; xm < this.array.shape[0]; xm++)
              for (let Qm = 0; Qm < this.array.shape[1]; Qm++)
                for (let am = 0; am < this.array.shape[2]; am++)
                  for (let Xm = 0; Xm < this.array.shape[3]; Xm++) this.array.set(xm, Qm, am, Xm, mm)
          }
        }
        class dm {
          constructor(mm, xm, Qm) {
            let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(mm * mm * Qm);
            this.chunkBottomLeft = xm, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + mm - 1, this.chunkBottomLeft[1] + mm - 1], this.array = Xm()(am, [mm, mm, Qm])
          }
          isInBounds(mm, xm) {
            return mm >= this.chunkBottomLeft[0] && mm <= this.chunkTopRight[0] && xm >= this.chunkBottomLeft[1] && xm <= this.chunkTopRight[1]
          }
          set(mm, xm, Qm, am) {
            this.array.set(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm, am)
          }
          get(mm, xm, Qm) {
            return this.array.get(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm)
          }
          int16DataAt(mm, xm) {
            return this.chunkBottomLeft[0] === mm && this.chunkBottomLeft[1] === xm ? this.array.data : null
          }
        }
        class sm {
          constructor(mm, xm) {
            let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.chunkBottomLeft = xm, this.needOutsideChunkDist = Qm, this.chunkTopRight = void 0, this.array = void 0;
            const am = mm + 2 * Qm,
              Om = new Array(am * am);
            this.chunkTopRight = [this.chunkBottomLeft[0] + mm - 1, this.chunkBottomLeft[1] + mm - 1], this.array = Xm()(Om, [am, am])
          }
          isInBounds(mm, xm) {
            return mm >= this.chunkBottomLeft[0] && mm <= this.chunkTopRight[0] && xm >= this.chunkBottomLeft[1] && xm <= this.chunkTopRight[1]
          }
          set(mm, xm, Qm) {
            this.array.set(mm - this.chunkBottomLeft[0] + this.needOutsideChunkDist, xm - this.chunkBottomLeft[1] + this.needOutsideChunkDist, Qm)
          }
          get(mm, xm) {
            return this.array.get(mm - this.chunkBottomLeft[0] + this.needOutsideChunkDist, xm - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
          }
        }
        class Gm {
          constructor(mm, xm) {
            this.innerContiguousArray = mm, this.generator = xm, this.outerSparseArray = []
          }
          static create(mm, xm, Qm) {
            const am = new sm(mm, xm);
            for (let Xm = xm[0]; Xm < xm[0] + mm; Xm++)
              for (let Om = xm[1]; Om < xm[1] + mm; Om++) {
                const mm = Qm.generate(Xm, Om);
                am.set(Xm, Om, mm)
              }
            return new Gm(am, Qm)
          }
          getOrGenerate(mm, xm) {
            var Qm;
            if (this.innerContiguousArray.isInBounds(mm, xm)) return this.innerContiguousArray.get(mm, xm);
            let am = null === (Qm = this.outerSparseArray[mm]) || void 0 === Qm ? void 0 : Qm[xm];
            return void 0 !== am || (am = this.generator.generate(mm, xm), this.outerSparseArray[mm] || (this.outerSparseArray[mm] = []), this.outerSparseArray[mm][xm] = am), am
          }
        }
        class fm {
          constructor(mm) {
            this.generator = mm, this.cache = new Map
          }
          getOrGenerate(mm, xm) {
            let Qm = this.cache.get(mm);
            if (void 0 !== Qm) {
              const mm = Qm.get(xm);
              if (void 0 !== mm) return mm
            } else Qm = new Map, this.cache.set(mm, Qm);
            const am = this.generator.generate(mm, xm);
            return Qm.set(xm, am), am
          }
        }
        class hm {
          constructor() {
            this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
          }
          get(mm, xm) {
            if (mm !== this.lastX || xm !== this.lastZ) {
              var Qm;
              const am = null === (Qm = this.columns[mm]) || void 0 === Qm ? void 0 : Qm[xm];
              if (void 0 === am) return;
              this.keep(mm, xm, am)
            }
            return this.lastColumn
          }
          getOrCreate(mm, xm) {
            return mm === this.lastX && xm === this.lastZ || this.keep(mm, xm, (this.columns[mm] ??= [])[xm] ??= []), this.lastColumn
          }
          keep(mm, xm, Qm) {
            this.lastX = mm, this.lastZ = xm, this.lastColumn = Qm
          }
        }
        class Um {
          constructor() {
            this.columns = new hm
          }
          get(mm, xm, Qm) {
            var am;
            return null === (am = this.columns.get(mm, xm)) || void 0 === am ? void 0 : am[Qm]
          }
          set(mm, xm, Qm, am) {
            this.columns.getOrCreate(mm, xm)[Qm] = am
          }
        }
        class Nm {
          constructor(mm, xm) {
            this.outerSparseArray = mm, this.innerContiguousArray = xm
          }
          get(mm, xm, Qm) {
            if (this.innerContiguousArray.isInBounds(mm, xm)) return this.innerContiguousArray.get(mm, xm, Qm);
            const am = this.outerSparseArray.get(mm, xm, Qm);
            if (void 0 === am) throw new Error(`Number not found for x=${mm}, z=${xm}, thirdIndex=${Qm}`);
            return am
          }
          int16DataAt(mm, xm) {
            return this.innerContiguousArray.int16DataAt(mm, xm)
          }
        }
        const wm = new class {
          get(mm, xm, Qm) {}
        };
        class Im {
          constructor(mm, xm) {
            this.innerContiguousArray = mm, this.generator = xm, this.outerSparseArray = new Um
          }
          static create(mm, xm, Qm, am) {
            const Xm = new dm(mm, xm, Qm);
            for (let Om = xm[0]; Om < xm[0] + mm; Om++)
              for (let Qm = xm[1]; Qm < xm[1] + mm; Qm++) am.generateAndSet(Om, Qm, Xm);
            return new Im(Xm, am)
          }
          static fromInner(mm, xm, Qm, am, Xm) {
            return new Im(new dm(xm, Qm, am, mm), Xm)
          }
          getOrGenerate(mm, xm, Qm) {
            if (this.innerContiguousArray.isInBounds(mm, xm)) return this.innerContiguousArray.get(mm, xm, Qm);
            {
              const am = this.outerSparseArray.get(mm, xm, Qm);
              if (void 0 !== am) return am
            }
            return this.generator.generateAndSet(mm, xm, this.outerSparseArray), this.outerSparseArray.get(mm, xm, Qm)
          }
          viewJustInnerChunk() {
            return new Nm(wm, this.innerContiguousArray)
          }
        }
        class Em {
          constructor() {
            this.columns = new hm
          }
          get(mm, xm, Qm, am) {
            var Xm, Om;
            return null === (Xm = this.columns.get(mm, xm)) || void 0 === Xm || null === (Om = Xm[Qm]) || void 0 === Om ? void 0 : Om[am]
          }
          set(mm, xm, Qm, am, Xm) {
            const Om = this.columns.getOrCreate(mm, xm);
            Om[Qm] || (Om[Qm] = []), Om[Qm][am] = Xm
          }
        }
        class Bm {
          constructor(mm, xm) {
            this.outerSparseArray = mm, this.innerContiguousArray = xm
          }
          get(mm, xm, Qm, am) {
            if (this.innerContiguousArray.isInBounds(mm, xm)) return this.innerContiguousArray.get(mm, xm, Qm, am);
            const Xm = this.outerSparseArray.get(mm, xm, Qm, am);
            if (void 0 === Xm) throw new Error(`Number not found for x=${mm}, z=${xm}, thirdIndex=${Qm}, fourthIndex=${am}`);
            return Xm
          }
          int16DataAt(mm, xm) {
            return this.innerContiguousArray.int16DataAt(mm, xm)
          }
        }
        const pm = new class {
          get(mm, xm, Qm, am) {}
        };
        class lm {
          constructor(mm, xm) {
            this.innerContiguousArray = mm, this.generator = xm, this.outerSparseArray = new Em
          }
          static create(mm, xm, Qm, am, Xm) {
            const Om = new rm(mm, xm, Qm, am);
            for (let nm = xm[0]; nm < xm[0] + mm; nm++)
              for (let Qm = xm[1]; Qm < xm[1] + mm; Qm++) Xm.generateAndSet(nm, Qm, Om);
            return new lm(Om, Xm)
          }
          static fromInner(mm, xm, Qm, am, Xm, Om) {
            const nm = new rm(xm, Qm, am, Xm, mm);
            return new lm(nm, Om)
          }
          getOrGenerate(mm, xm, Qm, am) {
            if (this.innerContiguousArray.isInBounds(mm, xm)) return this.innerContiguousArray.get(mm, xm, Qm, am);
            {
              const Xm = this.outerSparseArray.get(mm, xm, Qm, am);
              if (void 0 !== Xm) return Xm
            }
            return this.generator.generateAndSet(mm, xm, this.outerSparseArray), this.outerSparseArray.get(mm, xm, Qm, am)
          }
          viewJustInnerChunk() {
            return new Bm(pm, this.innerContiguousArray)
          }
        }
      },
      66576: (mm, xm, Qm) => {
        Qm.d(xm, {
          e: () => Ym,
          f: () => nm,
          h: () => cm,
          j: () => Om,
          k: () => gm,
          m: () => Xm,
          p: () => am
        });
        const am = {
            seaLevel: 0,
            bedrockLevel: -100
          },
          Xm = -1e4,
          Om = 1e4,
          nm = 15,
          gm = -1e4,
          Ym = -1e4,
          cm = 2
      },
      66663: (mm, xm, Qm) => {
        Qm.d(xm, {
          c: () => Xm,
          d: () => am,
          f: () => Ym,
          i: () => gm,
          k: () => nm,
          l: () => Om
        });
        let am = function(mm) {
            return mm[mm.GroundHeight = 0] = "GroundHeight", mm[mm.WaterHeight = 1] = "WaterHeight", mm[mm.CavesAllowedBelowY = 2] = "CavesAllowedBelowY", mm[mm.IsLake = 3] = "IsLake", mm[mm.NumFields = 4] = "NumFields", mm
          }({}),
          Xm = function(mm) {
            return mm[mm.FloorY = 0] = "FloorY", mm[mm.CeilingY = 1] = "CeilingY", mm[mm.NumFields = 2] = "NumFields", mm
          }({});
        const Om = ["Cave Golem", "Draugr Zombie", "Draugr Skeleton", "Frost Golem", "Frost Zombie", "Frost Skeleton", "Draugr Knight", "Draugr Huntress", "Magma Golem"];
        let nm = function(mm) {
            return mm[mm.SURFACE = 0] = "SURFACE", mm[mm.UNDERGROUND = 1] = "UNDERGROUND", mm
          }({}),
          gm = function(mm) {
            return mm[mm.HIGH = 0] = "HIGH", mm[mm.MEDIUM = 1] = "MEDIUM", mm[mm.VERY_HIGH = 2] = "VERY_HIGH", mm
          }({}),
          Ym = function(mm) {
            return mm[mm.DistanceToNearestFixedPrefab = 0] = "DistanceToNearestFixedPrefab", mm[mm.HeightOfNearestFixedPrefab = 1] = "HeightOfNearestFixedPrefab", mm[mm.NumFields = 2] = "NumFields", mm
          }({})
      },
      4808: (mm, xm, Qm) => {
        Qm.d(xm, {
          c: () => Ym,
          f: () => Om,
          h: () => am,
          k: () => gm,
          m: () => nm,
          q: () => Xm
        });
        class am {
          constructor(mm) {
            this.a = void 0, this.reseed(mm)
          }
          reseed(mm) {
            let xm = 2166136261;
            for (let Qm = 0; Qm < mm.length; Qm++) xm = Math.imul(xm ^ mm.charCodeAt(Qm), 16777619);
            this.a = xm
          }
          next() {
            let mm = this.a += 1831565813;
            return mm = Math.imul(mm ^ mm >>> 15, 1 | mm), mm ^= mm + Math.imul(mm ^ mm >>> 7, 61 | mm), ((mm ^ mm >>> 14) >>> 0) / 4294967296
          }
        }

        function Xm(mm, xm) {
          for (let Qm = 0; Qm < mm.length; Qm++) {
            const am = Qm + Math.floor(xm.next() * (mm.length - Qm));
            [mm[Qm], mm[am]] = [mm[am], mm[Qm]]
          }
          return mm
        }
        class Om {
          constructor(mm) {
            if (this.distribution = void 0, mm.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(mm)}`);
            const xm = new Set;
            let Qm = 0;
            for (const Xm of mm) {
              const am = Xm.value;
              if (xm.has(am)) throw new Error(`Values must be unique: ${JSON.stringify(mm)}`);
              xm.add(am);
              const Om = Xm.weight;
              if (Om <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(mm)}`);
              Qm += Om
            }
            let am = 0;
            this.distribution = mm.map((mm => {
              let {
                weight: xm,
                value: Xm
              } = mm;
              return am += xm / Qm, {
                cumulativeProbability: am,
                value: Xm
              }
            }))
          }
          sample(mm) {
            const xm = mm.next();
            for (const Qm of this.distribution)
              if (xm < Qm.cumulativeProbability) return Qm.value;
            return this.distribution[this.distribution.length - 1].value
          }
        }
        class nm {
          constructor(mm, xm) {
            let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.offset = void 0, this.multiplier = void 0, mm > xm) throw new Error(`Min must be less than or equal to Max, but Min=${mm} and Max=${xm}`);
            Qm ? (this.multiplier = mm - xm, this.offset = xm) : (this.multiplier = xm - mm, this.offset = mm)
          }
          sample(mm) {
            return mm.next() * this.multiplier + this.offset
          }
        }
        class gm {
          constructor(mm, xm) {
            let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new nm(mm, xm, Qm), !Number.isInteger(mm) || !Number.isInteger(xm)) throw new Error(`Min and Max must be integers, but Min=${mm} and Max=${xm}`)
          }
          sample(mm) {
            const xm = this.uniformRealDistribution.sample(mm);
            return Math.floor(xm)
          }
        }
        class Ym {
          constructor(mm) {
            this.probability = mm
          }
          sample(mm) {
            return mm.next() < this.probability
          }
        }
      },
      447: (mm, xm, Qm) => {
        Qm.d(xm, {
          B: () => Vm,
          E: () => Ym,
          F: () => cm,
          M: () => em,
          b: () => gm,
          c: () => nm,
          d: () => Xm,
          m: () => Om,
          p: () => Fm,
          t: () => Km,
          x: () => bm
        });
        var am = Qm(451);
        const Xm = 36;
        let Om = function(mm) {
            return mm[mm.Maple = 0] = "Maple", mm[mm.Pine = 1] = "Pine", mm[mm.Plum = 2] = "Plum", mm[mm.Cedar = 4] = "Cedar", mm[mm.Aspen = 5] = "Aspen", mm[mm.Jungle = 6] = "Jungle", mm[mm.Palm = 7] = "Palm", mm[mm.AutumnMaple = 8] = "AutumnMaple", mm[mm.Pear = 9] = "Pear", mm[mm.Cherry = 10] = "Cherry", mm[mm.Spectral = 11] = "Spectral", mm[mm.Mango = 12] = "Mango", mm[mm.AutumnAspen = 13] = "AutumnAspen", mm[mm.Dead = 14] = "Dead", mm[mm.FallenLog = 15] = "FallenLog", mm
          }({}),
          nm = function(mm) {
            return mm[mm.COMMON = 0] = "COMMON", mm[mm.UNCOMMON = 1] = "UNCOMMON", mm[mm.RARE = 2] = "RARE", mm[mm.EPIC = 3] = "EPIC", mm[mm.LEGENDARY = 4] = "LEGENDARY", mm
          }({}),
          gm = function(mm) {
            return mm[mm.PLAINS = 0] = "PLAINS", mm[mm.AUTUMN = 1] = "AUTUMN", mm[mm.OASIS = 2] = "OASIS", mm
          }({});

        function Ym(mm) {
          return Boolean(mm.treeMinDist && mm.treeMinDist <= 10 && !mm.spectralTreeChance && !mm.pineTreeChance && !mm.jungleTreeChance && !mm.autumnMapleTreeChance)
        }

        function cm(mm) {
          return void 0 === mm || null === mm
        }
        const Km = 32,
          ym = 0 | Math.log2(Km);

        function em(mm) {
          return mm >> ym
        }

        function Fm(mm) {
          return mm << ym
        }

        function bm(mm) {
          return JSON.stringify(mm)
        }
        bm(new Array(Xm).fill(null));
        am.c, Number(atob("NQ==")), Number(atob("MTM="));

        function Vm(mm, xm) {
          if ("Air" === mm) return 0;
          const Qm = xm[mm];
          return null === Qm || void 0 === Qm ? void 0 : Qm.id
        }
      },
      451: (mm, xm, Qm) => {
        Qm.d(xm, {
          c: () => am
        });
        const am = 900
      },
      708: mm => {
        function xm(mm) {
          var xm = new Error("Cannot find module '" + mm + "'");
          throw xm.code = "MODULE_NOT_FOUND", xm
        }
        xm.keys = () => [], xm.resolve = xm, xm.id = 708, mm.exports = xm
      }
    },
    xm = {};

  function Qm(am) {
    var Xm = xm[am];
    if (void 0 !== Xm) return Xm.exports;
    var Om = xm[am] = {
      exports: {}
    };
    return mm[am](Om, Om.exports, Qm), Om.exports
  }
  Qm.m = mm, Qm.n = mm => {
    var xm = mm && mm.__esModule ? () => mm.default : () => mm;
    return Qm.d(xm, {
      a: xm
    }), xm
  }, Qm.d = (mm, xm) => {
    for (var am in xm) Qm.o(xm, am) && !Qm.o(mm, am) && Object.defineProperty(mm, am, {
      enumerable: !0,
      get: xm[am]
    })
  }, Qm.f = {}, Qm.e = mm => Promise.all(Object.keys(Qm.f).reduce(((xm, am) => (Qm.f[am](mm, xm), xm)), [])), Qm.u = mm => "static/js/f61kqq." + (97 === mm ? "worldgenTables" : mm) + "." + {
    97: "48059149",
    101: "3e19c9f3",
    102: "460ca593",
    103: "5343da84",
    104: "7bc8f5b9",
    105: "919b0182",
    106: "ffd20475"
  } [mm] + ".chunk.js", Qm.miniCssF = mm => {}, Qm.o = (mm, xm) => Object.prototype.hasOwnProperty.call(mm, xm), Qm.r = mm => {
    "undefined" !== typeof Symbol && Symbol.toStringTag && Object.defineProperty(mm, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(mm, "__esModule", {
      value: !0
    })
  }, Qm.j = 98, Qm.p = "/", (() => {
    var mm = Qm.u,
      xm = Qm.e,
      am = {},
      Xm = {};
    Qm.u = function(xm) {
      return mm(xm) + (am.hasOwnProperty(xm) ? "?" + am[xm] : "")
    }, Qm.e = function(Om) {
      return xm(Om).catch((function(xm) {
        var nm = Xm.hasOwnProperty(Om) ? Xm[Om] : 4;
        if (nm < 1) {
          var gm = mm(Om);
          if (xm.message = "Loading chunk " + Om + " failed after 4 retries.\n(" + gm + ")", xm.request = gm, am[Om] = "cache-bust=" + Date.now(), setTimeout((function() {
              delete Xm[Om]
            }), 0), "CSS_CHUNK_LOAD_FAILED" === xm.code) {
            var Ym = Qm.miniCssF(Om);
            xm.message = xm.message.replace("Loading chunk", "Loading CSS chunk").replace(gm, Ym), xm.request = Ym, "function" === typeof reportError ? reportError(xm) : console.error(xm);
            var cm = [];
            return Qm.f.j(Om, cm), Promise.all(cm)
          }
          throw xm
        }
        return new Promise((function(mm) {
          var xm = 4 - nm + 1;
          setTimeout((function() {
            var xm = "cache-bust=" + Date.now();
            am[Om] = xm, Xm[Om] = nm - 1, mm(Qm.e(Om))
          }), function(mm) {
            return 500 * Math.pow(2, mm)
          }(xm))
        }))
      }))
    }
  })(), (() => {
    var mm = {
        98: 0
      },
      xm = xm => {
        var am, Xm, Om = xm.ids,
          nm = xm.modules,
          gm = xm.runtime,
          Ym = 0;
        for (am in nm) Qm.o(nm, am) && (Qm.m[am] = nm[am]);
        for (gm && gm(Qm); Ym < Om.length; Ym++) Xm = Om[Ym], Qm.o(mm, Xm) && mm[Xm] && mm[Xm][0](), mm[Om[Ym]] = 0
      };
    Qm.f.j = (am, Xm) => {
      var Om = Qm.o(mm, am) ? mm[am] : void 0;
      if (0 !== Om)
        if (Om) Xm.push(Om[1]);
        else {
          var nm = import("../../" + Qm.u(am)).then(xm, (xm => {
            throw 0 !== mm[am] && (mm[am] = void 0), xm
          }));
          nm = Promise.race([nm, new Promise((xm => Om = mm[am] = [xm]))]);
          Xm.push(Om[1] = nm)
        }
    }
  })();
  var am = {};

  function Xm(mm, xm, Qm) {
    xm in mm || Object.defineProperty(mm, xm, {
      value: Qm,
      writable: !0,
      configurable: !0
    })
  }

  function Om(mm) {
    const xm = Math.trunc(mm) || 0,
      Qm = xm < 0 ? this.length + xm : xm;
    return Qm < 0 || Qm >= this.length ? void 0 : this[Qm]
  }

  function nm(mm, xm) {
    for (let Qm = this.length - 1; Qm >= 0; Qm--)
      if (mm.call(xm, this[Qm], Qm, this)) return Qm;
    return -1
  }

  function gm(mm, xm) {
    const Qm = nm.call(this, mm, xm);
    return -1 === Qm ? void 0 : this[Qm]
  }
  Qm.r(am), Qm.d(am, {
    Cy: () => em,
    Ry: () => Fm,
    Hy: () => Cx,
    sx: () => bm,
    default: () => Lx,
    initSync: () => zx,
    XQ: () => Vm,
    me: () => Dm,
    xe: () => um,
    Qe: () => Pm,
    ae: () => tm,
    Xe: () => Jm,
    Oe: () => Am,
    ne: () => Zm,
    ge: () => km,
    Ye: () => om,
    ve: () => Sm,
    ce: () => Tm,
    Ke: () => rm,
    ye: () => dm,
    ee: () => sm,
    Fe: () => Gm,
    Ve: () => fm,
    De: () => hm,
    ue: () => Um,
    Pe: () => Nm,
    te: () => wm,
    Je: () => Im,
    Ae: () => Em,
    Ze: () => Bm,
    ke: () => pm,
    oe: () => lm,
    Se: () => Mm,
    Te: () => im,
    de: () => Wm,
    se: () => jm,
    Ge: () => qm,
    fe: () => zm,
    he: () => Lm,
    Ue: () => Cm,
    Ne: () => Rm,
    we: () => Hm,
    Ie: () => mx,
    Ee: () => xx,
    Be: () => Qx,
    pe: () => ax,
    le: () => Xx,
    Me: () => Ox,
    ie: () => nx,
    je: () => gx,
    qe: () => Yx,
    ze: () => vx,
    Le: () => cx,
    Ce: () => Kx,
    Re: () => yx,
    He: () => ex
  }), Xm(Object, "hasOwn", ((mm, xm) => Object.prototype.hasOwnProperty.call(mm, xm)));
  const Ym = Object.getPrototypeOf(Uint8Array.prototype);
  for (const Ra of [Array.prototype, Ym]) Xm(Ra, "at", Om), Xm(Ra, "findLast", gm), Xm(Ra, "findLastIndex", nm);
  Xm(String.prototype, "at", Om), Xm(String.prototype, "toWellFormed", (function() {
    return String(this).replace(/[\uD800-\uDFFF]/gu, "\ufffd")
  }));
  var cm = Qm(66553),
    Km = Qm.n(cm);

  function ym(mm, xm, Qm) {
    const am = function(mm) {
      return mm instanceof WebAssembly.RuntimeError ? /unreachable/i.test(mm.message) ? "unreachable" : /out of bounds/i.test(mm.message) ? "out_of_bounds" : "runtime_error" : (mm instanceof RangeError || mm instanceof Error && "InternalError" === mm.name) && /call stack|recursion/i.test(mm.message) ? "stack_overflow" : "js_error"
    }(mm);
    if ("unreachable" !== am) return {
      kind: am,
      panic: null,
      refusedBytes: 0
    };
    const Xm = xm(),
      Om = Qm();
    return {
      kind: am,
      panic: Om > 0 ? null : Xm,
      refusedBytes: Om
    }
  }
  class em {
    __destroy_into_raw() {
      this.__wbg_generation !== bx && Dx("Cy");
      const mm = this.__wbg_ptr;
      return this.__wbg_ptr = 0, ux.unregister(this), mm
    }
    free() {
      if (this.__wbg_generation !== bx) return void(this.__wbg_ptr = 0);
      const mm = this.__destroy_into_raw();
      Wx.nVIc(mm, 0)
    }
    encode(mm) {
      this.__wbg_generation !== bx && Dx("Cy");
      const xm = Nx(mm, Wx.a95s, Wx.boCj),
        Qm = jx;
      Wx.UcIl(this.__wbg_ptr, xm, Qm)
    }
    aF(mm) {
      this.__wbg_generation !== bx && Dx("Cy");
      const xm = Nx(mm, Wx.a95s, Wx.boCj),
        Qm = jx;
      Wx.bshD(this.__wbg_ptr, xm, Qm)
    }
    XF() {
      this.__wbg_generation !== bx && Dx("Cy");
      return Wx.FfJy(this.__wbg_ptr) >>> 0
    }
    constructor() {
      const mm = Wx.yehi();
      return this.__wbg_ptr = mm, this.__wbg_generation = bx, ux.register(this, this.__wbg_ptr, this), this
    }
    OF() {
      this.__wbg_generation !== bx && Dx("Cy");
      return Wx.sMmF(this.__wbg_ptr) >>> 0
    }
    nF() {
      this.__wbg_generation !== bx && Dx("Cy");
      return Wx.cLIQ(this.__wbg_ptr) >>> 0
    }
    QF() {
      this.__wbg_generation !== bx && Dx("Cy");
      return Wx.vVSs(this.__wbg_ptr) >>> 0
    }
  }
  Symbol.dispose && (em.prototype[Symbol.dispose] = em.prototype.free);
  class Fm {
    __destroy_into_raw() {
      this.__wbg_generation !== bx && Dx("Ry");
      const mm = this.__wbg_ptr;
      return this.__wbg_ptr = 0, Px.unregister(this), mm
    }
    free() {
      if (this.__wbg_generation !== bx) return void(this.__wbg_ptr = 0);
      const mm = this.__destroy_into_raw();
      Wx.ViYw(mm, 0)
    }
    init(mm) {
      this.__wbg_generation !== bx && Dx("Ry");
      return Wx.hC8i(this.__wbg_ptr, mm) >>> 0
    }
    gF(mm) {
      this.__wbg_generation !== bx && Dx("Ry");
      return Wx.yRhz(this.__wbg_ptr, mm) >>> 0
    }
    constructor(mm) {
      const xm = Wx.D4y0(void 0 === (Qm = mm) || null === Qm ? Number.MAX_SAFE_INTEGER : mm >>> 0);
      var Qm;
      return this.__wbg_ptr = xm, this.__wbg_generation = bx, Px.register(this, this.__wbg_ptr, this), this
    }
    YF() {
      this.__wbg_generation !== bx && Dx("Ry");
      return Wx.qG9U(this.__wbg_ptr) >>> 0
    }
    vF() {
      this.__wbg_generation !== bx && Dx("Ry");
      return Wx.TDpK(this.__wbg_ptr) >>> 0
    }
    run(mm) {
      this.__wbg_generation !== bx && Dx("Ry");
      return Wx.sB6I(this.__wbg_ptr, mm) >>> 0
    }
  }

  function bm(mm, xm) {
    const Qm = Nx(mm, Wx.a95s, Wx.boCj),
      am = jx,
      Xm = Wx.FLDN(Qm, am, xm);
    if (Xm[1]) throw Ix(Xm[0])
  }

  function Vm() {
    Wx.m5Iv()
  }

  function Dm() {
    return Wx.v4ZB() >>> 0
  }

  function um(mm) {
    return 0 !== Wx.JNhr(mm)
  }

  function Pm(mm) {
    return 0 !== Wx.sbEO(mm)
  }

  function tm(mm) {
    Wx.bhED(mm)
  }

  function Jm() {
    return Wx.NUtF() >>> 0
  }

  function Am() {
    return Wx.I4fO() >>> 0
  }

  function Zm() {
    return 0 !== Wx.DW1d()
  }

  function km() {
    return Wx.RNbq() >>> 0
  }

  function om() {
    let mm, xm;
    try {
      const Qm = Wx.MIYo();
      return mm = Qm[0], xm = Qm[1], kx(Qm[0], Qm[1])
    } finally {
      Wx.Dnue(mm, xm, 1)
    }
  }

  function Sm(mm) {
    Wx.hbjv(tx(mm))
  }

  function Tm(mm) {
    const xm = fx(mm, Wx.a95s),
      Qm = jx;
    return Wx.CXgL(xm, Qm) >>> 0
  }

  function rm(mm, xm, Qm) {
    return Wx.PfS2(mm, xm, Qm) >>> 0
  }

  function dm() {
    return Wx.vZ3u() >>> 0
  }

  function sm(mm, xm, Qm, am, Xm) {
    return Wx.Vpks(mm, xm, Qm, am, Xm) >>> 0
  }

  function Gm() {
    return Wx.VB8U() >>> 0
  }

  function fm() {
    return Wx.uAIy() >>> 0
  }

  function hm(mm, xm, Qm, am, Xm) {
    const Om = hx(Xm, Wx.a95s),
      nm = jx;
    return Wx.oNu3(mm, xm, Qm, am, Om, nm) >>> 0
  }

  function Um(mm, xm, Qm, am, Xm, Om, nm, gm) {
    return Wx.Umtt(mm, xm, Qm, am, Xm, Om, nm, gm) >>> 0
  }

  function Nm() {
    return Wx.Eh8a() >>> 0
  }

  function wm() {
    return Wx.Bg2x() >>> 0
  }

  function Im(mm, xm) {
    const Qm = Ux(mm, Wx.a95s),
      am = jx,
      Xm = fx(xm, Wx.a95s),
      Om = jx;
    return Wx.Pjtf(Qm, am, Xm, Om) >>> 0
  }

  function Em() {
    return Wx.ygqk() >>> 0
  }

  function Bm(mm, xm, Qm, am, Xm, Om) {
    return Wx.FmwO(mm, xm, Qm, am, Xm, Om) >>> 0
  }

  function pm(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um, Pm, tm, Jm) {
    const Am = fx(am, Wx.a95s),
      Zm = jx,
      km = fx(Xm, Wx.a95s),
      om = jx,
      Sm = fx(Om, Wx.a95s),
      Tm = jx,
      rm = fx(nm, Wx.a95s),
      dm = jx,
      sm = hx(gm, Wx.a95s),
      Gm = jx,
      fm = Ux(Ym, Wx.a95s),
      hm = jx,
      Um = hx(cm, Wx.a95s),
      Nm = jx,
      wm = hx(Km, Wx.a95s),
      Im = jx,
      Em = hx(ym, Wx.a95s),
      Bm = jx,
      pm = hx(em, Wx.a95s),
      lm = jx,
      Mm = hx(Fm, Wx.a95s),
      im = jx,
      Wm = hx(Vm, Wx.a95s),
      jm = jx;
    return Wx.EGiS(mm, xm, Qm, Am, Zm, km, om, Sm, Tm, rm, dm, sm, Gm, fm, hm, Um, Nm, wm, Im, Em, Bm, pm, lm, Mm, im, bm, Wm, jm, Dm, um, Pm, tm, Jm) >>> 0
  }

  function lm(mm, xm, Qm) {
    const am = fx(xm, Wx.a95s),
      Xm = jx,
      Om = fx(Qm, Wx.a95s),
      nm = jx;
    return Wx.uutv(mm, am, Xm, Om, nm)
  }

  function Mm() {
    return Wx.CCTB() >>> 0
  }

  function im(mm, xm, Qm, am, Xm) {
    const Om = function(mm, xm) {
        const Qm = xm(1 * mm.length, 1) >>> 0;
        return rx().set(mm, Qm / 1), jx = mm.length, Qm
      }(am, Wx.a95s),
      nm = jx,
      gm = hx(Xm, Wx.a95s),
      Ym = jx;
    return Wx.XwOB(mm, xm, Qm, Om, nm, gm, Ym)
  }

  function Wm(mm, xm, Qm, am, Xm) {
    const Om = hx(mm, Wx.a95s),
      nm = jx,
      gm = hx(xm, Wx.a95s),
      Ym = jx,
      cm = hx(Qm, Wx.a95s),
      Km = jx,
      ym = hx(am, Wx.a95s),
      em = jx,
      Fm = hx(Xm, Wx.a95s),
      bm = jx;
    Wx.LFup(Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm)
  }

  function jm(mm, xm, Qm, am) {
    Wx.D6N4(mm, xm, Qm, am)
  }

  function qm(mm, xm) {
    const Qm = Ux(mm, Wx.a95s),
      am = jx,
      Xm = fx(xm, Wx.a95s),
      Om = jx;
    return Wx.n2jE(Qm, am, Xm, Om) >>> 0
  }

  function zm(mm, xm, Qm, am, Xm) {
    return Wx.IKJo(mm, xm, Qm, am, Xm) >>> 0
  }

  function Lm() {
    return Wx.Tw3L() >>> 0
  }

  function Cm(mm, xm, Qm, am) {
    const Xm = fx(mm, Wx.a95s),
      Om = jx,
      nm = hx(xm, Wx.a95s),
      gm = jx,
      Ym = Ux(Qm, Wx.a95s),
      cm = jx,
      Km = Ux(am, Wx.a95s),
      ym = jx;
    return Wx.oATf(Xm, Om, nm, gm, Ym, cm, Km, ym) >>> 0
  }

  function Rm(mm, xm, Qm, am, Xm, Om, nm) {
    const gm = fx(mm, Wx.a95s),
      Ym = jx,
      cm = hx(xm, Wx.a95s),
      Km = jx,
      ym = Ux(Qm, Wx.a95s),
      em = jx,
      Fm = Ux(am, Wx.a95s),
      bm = jx,
      Vm = Ux(Xm, Wx.a95s),
      Dm = jx;
    return Wx.A6c9(gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, Om, nm) >>> 0
  }

  function Hm(mm, xm, Qm) {
    return Wx.O0Mg(mm, xm, Qm)
  }

  function mx() {
    Wx.q8dw()
  }

  function xx(mm, xm, Qm, am, Xm) {
    const Om = fx(mm, Wx.a95s),
      nm = jx,
      gm = Wx.hzS7(Om, nm, xm, Qm, am, Xm);
    let Ym;
    return 0 !== gm[0] && (Ym = Jx(gm[0], gm[1]).slice(), Wx.Dnue(gm[0], 8 * gm[1], 8)), Ym
  }

  function Qx(mm, xm, Qm, am, Xm, Om, nm) {
    try {
      const gm = fx(mm, Wx.a95s),
        Ym = jx,
        cm = Wx.Feh5(gm, Ym, xm, Qm, am, Xm, Om, function(mm) {
          if (1 == wx) throw new Error("out of js stack");
          return sx[--wx] = mm, wx
        }(nm));
      let Km;
      return 0 !== cm[0] && (Km = Jx(cm[0], cm[1]).slice(), Wx.Dnue(cm[0], 8 * cm[1], 8)), Km
    } finally {
      sx[wx++] = void 0
    }
  }

  function ax(mm, xm, Qm, am, Xm, Om, nm) {
    const gm = Ux(mm, Wx.a95s),
      Ym = jx,
      cm = fx(xm, Wx.a95s),
      Km = jx,
      ym = Ux(am, Wx.a95s),
      em = jx,
      Fm = fx(Xm, Wx.a95s),
      bm = jx,
      Vm = Ux(Om, Wx.a95s),
      Dm = jx,
      um = fx(nm, Wx.a95s),
      Pm = jx;
    return Wx.FigN(gm, Ym, cm, Km, Qm, ym, em, Fm, bm, Vm, Dm, um, Pm) >>> 0
  }

  function Xx() {
    return Wx.wiUE() >>> 0
  }

  function Ox() {
    return Wx.yAbE() >>> 0
  }

  function nx(mm, xm, Qm, am, Xm, Om) {
    return Wx.vxs8(mm, xm, Qm, am, Xm, Om) >>> 0
  }

  function gx(mm, xm, Qm, am, Xm, Om, nm, gm) {
    return Wx.HrRi(mm, xm, Qm, am, Xm, Om, nm, gm) >>> 0
  }

  function Yx() {
    return Wx.gMcR() >>> 0
  }

  function vx() {
    return Wx.QWzi() >>> 0
  }

  function cx() {
    return Wx.cGfd() >>> 0
  }

  function Kx() {
    return Wx.VfnE() >>> 0
  }

  function yx(mm, xm, Qm, am) {
    return Wx.cNyn(mm, xm, Qm, am) >>> 0
  }

  function ex() {
    return Wx.oifx() >>> 0
  }

  function Fx() {
    return {
      __proto__: null,
      JnNO: {
        __proto__: null,
        aqXk: function(mm, xm) {
          return tx(Error(kx(mm, xm)))
        },
        KlMx: function(mm, xm) {
          throw new Error(kx(mm, xm))
        },
        AHur: function(mm, xm, Qm, am) {
          return dx(mm).call(dx(xm), Qm, am)
        },
        jIUE: function(mm) {
          dx(mm).call()
        },
        VBBW: function(mm, xm) {
          console.error(kx(mm, xm))
        },
        F7Ld: function(mm) {
          Ix(mm)
        }
      }
    }
  }
  Symbol.dispose && (Fm.prototype[Symbol.dispose] = Fm.prototype.free);
  let bx = 0;

  function Vx(mm) {
    if ("undefined" === typeof FinalizationRegistry) return {
      register: () => {},
      unregister: () => {}
    };
    const xm = bx;
    return new FinalizationRegistry((Qm => {
      xm === bx && void 0 !== Wx && mm(Qm)
    }))
  }

  function Dx(mm) {
    throw new Error(`@bloxd/wasm: bloxd_wasm_workers's ${mm} was used after its instance was recycled (__wbg_reset)`)
  }
  let ux = Vx((mm => Wx.nVIc(mm, 1))),
    Px = Vx((mm => Wx.ViYw(mm, 1)));

  function tx(mm) {
    Gx === sx.length && sx.push(sx.length + 1);
    const xm = Gx;
    return Gx = sx[xm], sx[xm] = mm, xm
  }

  function Jx(mm, xm) {
    return mm >>>= 0, Zx().subarray(mm / 8, mm / 8 + xm)
  }
  let Ax = null;

  function Zx() {
    return null !== Ax && 0 !== Ax.byteLength || (Ax = new Float64Array(Wx.memory.buffer)), Ax
  }

  function kx(mm, xm) {
    return function(mm, xm) {
      px += xm, px >= Bx && (Ex = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), Ex.decode(), px = xm);
      return Ex.decode(rx().subarray(mm, mm + xm))
    }(mm >>> 0, xm)
  }
  let ox = null;
  let Sx = null;
  let Tx = null;

  function rx() {
    return null !== Tx && 0 !== Tx.byteLength || (Tx = new Uint8Array(Wx.memory.buffer)), Tx
  }

  function dx(mm) {
    return sx[mm]
  }
  let sx = new Array(1024).fill(void 0);
  sx.push(void 0, null, !0, !1);
  let Gx = sx.length;

  function fx(mm, xm) {
    const Qm = xm(2 * mm.length, 2) >>> 0;
    return (null !== ox && 0 !== ox.byteLength || (ox = new Uint16Array(Wx.memory.buffer)), ox).set(mm, Qm / 2), jx = mm.length, Qm
  }

  function hx(mm, xm) {
    const Qm = xm(4 * mm.length, 4) >>> 0;
    return (null !== Sx && 0 !== Sx.byteLength || (Sx = new Uint32Array(Wx.memory.buffer)), Sx).set(mm, Qm / 4), jx = mm.length, Qm
  }

  function Ux(mm, xm) {
    const Qm = xm(8 * mm.length, 8) >>> 0;
    return Zx().set(mm, Qm / 8), jx = mm.length, Qm
  }

  function Nx(mm, xm, Qm) {
    if (void 0 === Qm) {
      const Qm = lx.encode(mm),
        am = xm(Qm.length, 1) >>> 0;
      return rx().subarray(am, am + Qm.length).set(Qm), jx = Qm.length, am
    }
    let am = mm.length,
      Xm = xm(am, 1) >>> 0;
    const Om = rx();
    let nm = 0;
    for (; nm < am; nm++) {
      const xm = mm.charCodeAt(nm);
      if (xm > 127) break;
      Om[Xm + nm] = xm
    }
    if (nm !== am) {
      0 !== nm && (mm = mm.slice(nm)), Xm = Qm(Xm, am, am = nm + 3 * mm.length, 1) >>> 0;
      const xm = rx().subarray(Xm + nm, Xm + am);
      nm += lx.encodeInto(mm, xm).written, Xm = Qm(Xm, am, nm, 1) >>> 0
    }
    return jx = nm, Xm
  }
  let wx = 1024;

  function Ix(mm) {
    const xm = dx(mm);
    return function(mm) {
      mm < 1028 || (sx[mm] = Gx, Gx = mm)
    }(mm), xm
  }
  let Ex = new TextDecoder("utf-8", {
    ignoreBOM: !0,
    fatal: !0
  });
  Ex.decode();
  const Bx = 2146435072;
  let px = 0;
  const lx = new TextEncoder;
  "encodeInto" in lx || (lx.encodeInto = function(mm, xm) {
    const Qm = lx.encode(mm);
    return xm.set(Qm), {
      read: mm.length,
      written: Qm.length
    }
  });
  let Mx, ix, Wx, jx = 0;

  function qx(mm, xm) {
    return ix = mm, Wx = mm.exports, Mx = xm, Ax = null, ox = null, Sx = null, Tx = null, Wx.jN8P(), Wx
  }

  function zx(mm) {
    if (void 0 !== Wx) return Wx;
    void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
      module: mm
    } = mm) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
    const xm = Fx();
    mm instanceof WebAssembly.Module || (mm = new WebAssembly.Module(mm));
    return qx(new WebAssembly.Instance(mm, xm), mm)
  }
  async function Lx(mm) {
    if (void 0 !== Wx) return Wx;
    void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
      module_or_path: mm
    } = mm) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
    const xm = Fx();
    ("string" === typeof mm || "function" === typeof Request && mm instanceof Request || "function" === typeof URL && mm instanceof URL) && (mm = fetch(mm));
    const {
      instance: Qm,
      module: am
    } = await async function(mm, xm) {
      if ("function" === typeof Response && mm instanceof Response) {
        if (!mm.ok) throw new Error(`failed to fetch Wasm: ${mm.status} ${mm.statusText} fetching '${mm.url}'`);
        if ("function" === typeof WebAssembly.instantiateStreaming) try {
          return await WebAssembly.instantiateStreaming(mm, xm)
        } catch (Qm) {
          if (! function(mm) {
              switch (mm) {
                case "basic":
                case "cors":
                case "default":
                  return !0
              }
              return !1
            }(mm.type) || "application/wasm" === mm.headers.get("Content-Type")) throw Qm;
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Qm)
        }
        const am = await mm.arrayBuffer();
        return await WebAssembly.instantiate(am, xm)
      } {
        const Qm = await WebAssembly.instantiate(mm, xm);
        return Qm instanceof WebAssembly.Instance ? {
          instance: Qm,
          module: mm
        } : Qm
      }
    }(await mm, xm);
    return qx(Qm, am)
  }

  function Cx() {
    Wx = void 0, ix = void 0, Ax = null, ox = null, Sx = null, Tx = null, sx = new Array(1024).fill(void 0), sx.push(void 0, null, !0, !1), Gx = sx.length, bx++, ux = Vx((mm => Wx.nVIc(mm, 1))), Px = Vx((mm => Wx.ViYw(mm, 1)))
  }
  class Rx extends Error {
    retryable;
    constructor(mm, xm, Qm) {
      super(mm, Qm), this.retryable = xm
    }
  }
  class Hx extends Rx {
    linkAlive;
    constructor(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      super(mm, xm), this.linkAlive = Qm
    }
  }
  class mQ extends Error {}
  globalThis.crypto, globalThis.isSecureContext, Reflect.apply, Object.defineProperty, "undefined" === typeof Response || Response.prototype.arrayBuffer, Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get, "undefined" === typeof Response || Response.prototype.clone, "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "body"), "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "type"), "undefined" === typeof ReadableStream || ReadableStream.prototype.getReader, "undefined" === typeof ReadableStreamDefaultReader || ReadableStreamDefaultReader.prototype.read, Uint8Array.prototype.set, "undefined" === typeof fetch || fetch, "undefined" === typeof WebAssembly || WebAssembly, Array.from({
    length: 256
  }, ((mm, xm) => xm.toString(16).padStart(2, "0"))), new Set;
  let xQ = "unloaded",
    QQ = null,
    aQ = null,
    XQ = !1,
    OQ = null,
    nQ = null;
  const gQ = new Set;
  new Set;
  let YQ = null,
    vQ = null,
    cQ = null,
    KQ = !1,
    yQ = 0;

  function eQ() {
    return "ready" === xQ
  }

  function FQ() {
    return xQ
  }

  function bQ() {
    return null === QQ ? "not failed" : `${QQ}: ${(mm=aQ)instanceof Error?`${mm.name}: ${mm.message}`:String(mm)}`;
    var mm
  }

  function VQ() {
    if (!eQ()) throw new Error(`Bloxd wasm is not ready (${FQ()}): check isBloxdWasmReady() first`);
    return YQ
  }

  function DQ() {
    return cQ
  }

  function uQ() {
    if (!nQ || 0 === yQ) return 0;
    const mm = new Uint32Array(nQ.buffer, yQ, 1),
      xm = mm[0] ?? 0;
    return mm[0] = 0, xm
  }

  function PQ() {
    if (!nQ) throw new Error("Bloxd wasm has not been instantiated");
    return nQ
  }

  function tQ(mm, xm) {
    let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (JQ()) {
      let Xm;
      try {
        Xm = mm()
      } catch (am) {
        return ZQ(am, function(mm) {
          return mm instanceof mQ ? "integrity" : mm instanceof Hx ? "timeout" : mm instanceof Rx ? "fetch" : "compile"
        }(am)), !1
      }
      try {
        AQ(Qm, xm, Xm, xm.initSync({
          module: Xm
        }))
      } catch (am) {
        ZQ(am, "instantiate")
      }
    }
    return eQ()
  }

  function JQ() {
    return "unloaded" === xQ && (xQ = "loading", !0)
  }

  function AQ(mm, xm, Qm, am) {
    vQ = mm, YQ = xm, OQ = Qm, nQ = am.memory;
    const {
      ge: Xm
    } = xm;
    yQ = "function" === typeof Xm ? Xm() : 0, xQ = "ready",
      function() {
        if (KQ) return;
        KQ = !0;
        const mm = console.error;
        console.error = function() {
          for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
          const [Xm] = Qm;
          "string" === typeof Xm && Xm.startsWith("panicked at") && (cQ = Xm, uQ()), mm.apply(console, Qm)
        }
      }()
  }

  function ZQ(mm, xm) {
    xQ = "failed", QQ = xm, aQ = mm, XQ = !1, console.error(`Bloxd wasm failed (${xm}):`, mm);
    const Qm = [...gQ];
    gQ.clear();
    for (const am of Qm) kQ(am)
  }

  function kQ(mm) {
    try {
      mm()
    } catch (xm) {
      console.error("A Bloxd wasm failure listener threw:", xm)
    }
  }

  function oQ() {
    return function(mm, xm) {
      if (!eQ()) throw new Error(`Bloxd wasm is not ready (${FQ()}): check isBloxdWasmReady() first`);
      if (YQ !== mm) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${xm}`)
    }(am, "the workers' module's exports"), am
  }
  const SQ = ["none", "idle", "now"];

  function TQ() {
    const mm = () => VQ();
    return {
      memoryBytes: () => PQ().buffer.byteLength,
      reserveUpFront: xm => mm().Qe(xm),
      reserveAhead: xm => mm().xe(xm),
      setCeiling: xm => {
        mm().ae(xm)
      },
      lowWater: () => SQ[mm().me()] ?? "none",
      stats: () => function(mm) {
        const xm = new Uint32Array(PQ().buffer, mm, 17),
          Qm = mm => xm[mm] ?? 0,
          am = mm => ({
            upFront: Qm(mm),
            ahead: Qm(mm + 1),
            onDemandInFrame: Qm(mm + 2),
            onDemand: Qm(mm + 3)
          });
        return {
          memoryBytes: Qm(0),
          initialBytes: Qm(1),
          liveBytes: Qm(2),
          peakLiveBytes: Qm(3),
          headroomBytes: Qm(4),
          unusedBytes: Qm(5),
          ceilingBytes: Qm(6),
          reservesRefused: Qm(7),
          grows: am(8),
          grownBytes: am(12),
          allocationsRefused: Qm(16)
        }
      }(mm().Xe()),
      takeBallast: () => mm().Oe(),
      takePressure: () => mm().ne()
    }
  }

  function rQ(mm, xm, Qm) {
    return new mm(PQ().buffer, xm, Qm)
  }
  class dQ {
    type;
    ptr;
    length;
    currentView;
    constructor(mm, xm, Qm) {
      this.type = mm, this.ptr = xm, this.length = Qm, this.currentView = rQ(mm, xm, Qm)
    }
    view() {
      return this.currentView.length !== this.length && (this.currentView = rQ(this.type, this.ptr, this.length)), this.currentView
    }
  }
  var sQ = Qm(66604),
    GQ = Qm(447);
  const fQ = {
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
    hQ = new Set(["plains", "meadowPlains", "snowyPlains", "tallGrassPlains", "desert", "manyCactusDesert", "oasis", "redDesert"]);
  var UQ = function(mm) {
    return mm[mm.Other = 0] = "Other", mm[mm.Forest = 1] = "Forest", mm[mm.Open = 2] = "Open", mm
  }(UQ || {});

  function NQ(mm) {
    return (0, GQ.E)(mm) ? UQ.Forest : hQ.has(mm.key) ? UQ.Open : UQ.Other
  }
  const wQ = Math.ceil((fQ.searchRadius + fQ.surroundingsRadius) / fQ.sampleStep),
    IQ = 2 * wQ + 1;

  function EQ(mm) {
    const xm = Math.floor(mm / fQ.sampleStep),
      Qm = [];
    for (let am = -xm; am <= xm; am++)
      for (let Xm = -xm; Xm <= xm; Xm++) {
        const xm = Math.hypot(am, Xm) * fQ.sampleStep;
        xm <= mm && Qm.push({
          i: am,
          k: Xm,
          Ig: xm
        })
      }
    return Qm.sort(((mm, xm) => mm.Ig - xm.Ig))
  }

  function BQ(mm) {
    return Int32Array.from(mm, (mm => {
      let {
        i: xm,
        k: Qm
      } = mm;
      return xm * IQ + Qm
    }))
  }

  function pQ(mm) {
    let xm = null;
    return () => (xm ??= mm(), xm)
  }
  const lQ = pQ((() => EQ(fQ.searchRadius))),
    MQ = pQ((() => {
      const mm = EQ(fQ.maxForestDist);
      return {
        surroundings: BQ(EQ(fQ.surroundingsRadius)),
        build: BQ(EQ(fQ.buildRadius)),
        nearForest: BQ(mm),
        firstFarEnough: mm.findIndex((mm => {
          let {
            Ig: xm
          } = mm;
          return xm >= fQ.minForestDist
        }))
      }
    }));
  class iQ {
    constructor(mm, xm, Qm) {
      this.biomeAt = mm, this.pointX = xm, this.pointZ = Qm, this.lands = new Uint8Array(IQ * IQ).fill(255), this.offsets = MQ()
    }
    isOpenBesideForest(mm, xm) {
      const Qm = WQ(mm, xm);
      if (this.landAt(Qm) !== UQ.Open) return !1;
      const {
        nearForest: am,
        firstFarEnough: Xm
      } = this.offsets;
      for (let Om = 0; Om < am.length; Om++)
        if (this.landAt(Qm + am[Om]) === UQ.Forest) return Om >= Xm;
      return !1
    }* hasEnoughOfBothSteps(mm, xm) {
      const Qm = WQ(mm, xm),
        {
          surroundings: am
        } = this.offsets;
      let Xm = 0,
        Om = 0;
      for (let nm = 0; nm < am.length; nm++) {
        nm % 64 === 0 && (yield);
        const mm = this.landAt(Qm + am[nm]);
        mm === UQ.Forest ? Xm++ : mm === UQ.Open && Om++
      }
      return Xm / am.length >= fQ.minForestShare && Om / am.length >= fQ.minOpenShare
    }* hasRoomToBuildSteps(mm, xm, Qm) {
      const am = WQ(mm, xm),
        {
          build: Xm
        } = this.offsets;
      let Om = 0;
      for (let nm = 0; nm < Xm.length; nm++) this.landAt(am + Xm[nm]) === UQ.Open && (yield, Qm(this.worldX(am + Xm[nm]), this.worldZ(am + Xm[nm])) && Om++);
      return Om / Xm.length >= fQ.minBuildShare
    }
    landAt(mm) {
      return 255 === this.lands[mm] && (this.lands[mm] = NQ(this.biomeAt(this.worldX(mm), this.worldZ(mm)))), this.lands[mm]
    }
    worldX(mm) {
      return this.pointX + (Math.floor(mm / IQ) - wQ) * fQ.sampleStep
    }
    worldZ(mm) {
      return this.pointZ + (mm % IQ - wQ) * fQ.sampleStep
    }
  }

  function WQ(mm, xm) {
    return (mm + wQ) * IQ + xm + wQ
  }

  function* jQ(mm, xm, Qm) {
    if (!(yield* function*(mm, xm, Qm) {
        const am = fQ.searchRadius + fQ.surroundingsRadius;
        let Xm = !1,
          Om = !1;
        for (let nm = -am; nm <= am; nm += 30) {
          yield;
          for (let gm = -am; gm <= am; gm += 30) {
            const am = NQ(mm(xm + nm, Qm + gm));
            if (Xm ||= am === UQ.Forest, Om ||= am === UQ.Open, Xm && Om) return !0
          }
        }
        return !1
      }(mm, xm, Qm))) return null;
    const am = new iQ(mm, xm, Qm);
    return yield* function*(mm, xm) {
      const {
        sampleStep: Qm,
        groundCheckSpacing: am,
        maxGroundChecks: Xm
      } = fQ, Om = lQ(), nm = [];
      for (let gm = 0; gm < Om.length; gm++) {
        gm % 8 === 0 && (yield);
        const Ym = Om[gm];
        if (mm.isOpenBesideForest(Ym.i, Ym.k) && (yield* mm.hasEnoughOfBothSteps(Ym.i, Ym.k)) && !nm.some((mm => {
            let {
              i: xm,
              k: Xm
            } = mm;
            return Math.hypot(Ym.i - xm, Ym.k - Xm) * Qm < am
          }))) {
          if (yield* xm(Ym.i, Ym.k)) return [mm.pointX + Ym.i * Qm, mm.pointZ + Ym.k * Qm];
          if (nm.push(Ym), nm.length >= Xm) return null
        }
      }
      return null
    }(am, ((mm, xm) => am.hasRoomToBuildSteps(mm, xm, (() => !0))))
  }
  var qQ = function(mm) {
    return mm[mm.Water = 1] = "Water", mm[mm.CaveOpening = 2] = "CaveOpening", mm[mm.Occupied = 4] = "Occupied", mm
  }(qQ || {});
  class zQ {
    constructor(mm, xm, am, Xm, Om, nm, gm, Ym, cm) {
      var Km, ym, em;
      let Fm = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {
        eQ: !1
      };
      this.defaultGenerator = void 0, this.layerEntries = void 0;
      const {
        eQ: bm
      } = Fm, Vm = null !== (Km = null === gm || void 0 === gm ? void 0 : gm.KQ) && void 0 !== Km ? Km : null, {
        WorldGenerator: Dm
      } = Qm(66713), um = function(mm, xm, Qm) {
        if (null === mm) return null;
        for (const gm of mm.cQ) xa(gm, Qm);
        const am = mm.terrain;
        if (null === am) return {
          cQ: mm.cQ,
          buildBiomes: null
        };
        const Xm = Object.hasOwn(xm, am.name) ? xm[am.name] : void 0;
        if (void 0 === Xm) {
          const mm = Object.keys(xm);
          throw new Error(`Custom world-gen terrain "${am.name}" is not in this generator's catalogue (${mm.length>0?mm.join(", "):"empty"})`)
        }
        const Om = Xm(),
          nm = function(mm, xm) {
            if (!xm.parseOptions) {
              if (null !== mm.vQ) throw new Error(`Custom world-gen terrain "${mm.name}" takes no options`);
              return null
            }
            let Qm = null;
            if (null !== mm.vQ) try {
              Qm = JSON.parse(mm.vQ)
            } catch (am) {
              throw new Error(`Custom world-gen terrain "${mm.name}" has invalid optionsJson: ${String(am)}`, {
                cause: am
              })
            }
            return xm.parseOptions(Qm)
          }(am, Om);
        return {
          cQ: mm.cQ,
          buildBiomes: mm => Om.buildBiomes(mm, nm)
        }
      }(null !== (ym = null === gm || void 0 === gm ? void 0 : gm.nQ) && void 0 !== ym ? ym : null, Ym, xm);
      this.defaultGenerator = new Dm(mm, xm, am, Xm, Om, nm, null, um, cm, bm, Vm);
      const Pm = null !== (em = null === gm || void 0 === gm ? void 0 : gm.layers) && void 0 !== em ? em : [];
      ! function(mm, xm) {
        for (const am of mm) LQ(am, xm);
        const Qm = [...mm].sort(((mm, xm) => mm.Ax - xm.Ax));
        for (let am = 1; am < Qm.length; am++)
          if (Qm[am].Ax < Qm[am - 1].Zx) throw new Error(`Custom world-gen layers overlap: [${Qm[am-1].Ax}, ${Qm[am-1].Zx}) and [${Qm[am].Ax}, ${Qm[am].Zx})`)
      }(Pm, xm), this.layerEntries = Pm.map((Qm => ({
        layer: Qm,
        generator: new Dm(mm, xm, am, Xm, Om, nm, Qm, null, cm, bm, Vm)
      })))
    }
    getChunk(mm, xm, Qm, am) {
      for (const {
          layer: Xm,
          generator: Om
        }
        of this.layerEntries)
        if (Qm >= Xm.Ax && Qm < Xm.Zx) return Om.getChunk(mm, xm, Qm - Xm.kx, am);
      return this.defaultGenerator.getChunk(mm, xm, Qm, am)
    }
    setCaveFreeStarts(mm) {
      this.defaultGenerator.setCaveFreeStarts(mm);
      for (const {
          generator: xm
        }
        of this.layerEntries) xm.setCaveFreeStarts(mm)
    }
    getBiomeSelector() {
      return this.defaultGenerator.biomeSelector
    }
    getPrefabLootChests(mm, xm, Qm, am, Xm) {
      return this.defaultGenerator.getPrefabLootChests(mm, xm, Qm, am, Xm)
    }
    getGroundColumn(mm, xm) {
      return this.defaultGenerator.getGroundColumn(mm, xm)
    }
    getGroundColumns(mm, xm) {
      return function(mm) {
        const xm = new Int16Array(GQ.t * GQ.t * 2);
        let Qm = 0;
        for (let am = 0; am < GQ.t; am++)
          for (let Xm = 0; Xm < GQ.t; Xm++) {
            const {
              kx: Om,
              hasWater: nm,
              hasCaveOpening: gm,
              isOccupied: Ym
            } = mm(am, Xm);
            xm[Qm++] = Om, xm[Qm++] = (nm ? qQ.Water : 0) | (gm ? qQ.CaveOpening : 0) | (Ym ? qQ.Occupied : 0)
          }
        return xm
      }(((Qm, am) => this.getGroundColumn(mm + Qm, xm + am)))
    }
    getBiomeForestEdge(mm, xm) {
      const Qm = jQ(((mm, xm) => this.getBiomeSelector().getBiome(mm, xm).biome), mm, xm);
      for (;;) {
        const mm = Qm.next();
        if (!0 === mm.done) return mm.value
      }
    }
    getTreeGenerator() {
      return this.defaultGenerator.treeGenerator
    }
    getOresForChunkColumn(mm, xm) {
      return this.defaultGenerator.getOresForChunkColumn(mm, xm)
    }
  }

  function LQ(mm, xm) {
    if (mm.Ax >= mm.Zx) throw new Error(`Custom world-gen layer has minY (${mm.Ax}) >= maxY (${mm.Zx})`);
    if (mm.Ax % GQ.t !== 0 || mm.Zx % GQ.t !== 0 || mm.kx % GQ.t !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${GQ.t}); got minY=${mm.Ax}, maxY=${mm.Zx}, groundY=${mm.kx}`);
    if (function(mm, xm) {
        if (void 0 === (0, GQ.B)(mm.Gx, xm)) throw new Error(`Custom world-gen caves lavaPitBlock "${mm.Gx}" not found in blockMetadata`);
        if (mm.hx)
          for (const Qm of mm.hx) CQ(Qm, xm)
      }(mm.Sx, xm), 0 === mm.zx.length) throw new Error("Custom world-gen layer must have at least one biome");
    let Qm = 0;
    for (const am of mm.zx) ma(am, xm), Qm += am.frequency;
    if (Qm <= 0) throw new Error("Custom world-gen layer biome frequencies must sum to > 0");
    for (const am of mm.xQ) xa(am, xm)
  }

  function CQ(mm, xm) {
    const {
      blockName: Qm,
      Nx: am,
      wx: Xm,
      Ix: Om
    } = mm;
    if (void 0 === (0, GQ.B)(Qm, xm)) throw new Error(`Custom world-gen cave decoration blockName "${Qm}" not found in blockMetadata`);
    if (!am && !Xm && !Om) throw new Error(`Custom world-gen cave decoration "${Qm}" must allow at least one of floor/walls/ceiling anchoring`);
    if (Xm)
      for (const nm of ["meta|rot1|side", "meta|rot2|side", "meta|rot3|side", "meta|rot4|side"]) RQ(Qm, nm, xm);
    if (Om && RQ(Qm, "meta|rot1|top", xm), HQ(mm.Ex, Qm, "Ex"), HQ(mm.Bx, Qm, "Bx"), !Number.isInteger(mm.lx) || mm.lx < 0) throw new Error(`Custom world-gen cave decoration "${Qm}" minPlacements must be a non-negative integer, got ${mm.lx}`);
    if (!(0, GQ.F)(mm.Mx) && (HQ(mm.Mx.Wx, Qm, "depthRamp.deepClusterChance"), mm.Mx.jx <= mm.Mx.qx)) throw new Error(`Custom world-gen cave decoration "${Qm}" deepY must be strictly smaller than shallowY, but ${mm.Mx.jx} <= ${mm.Mx.qx} `)
  }

  function RQ(mm, xm, Qm) {
    const am = `${mm}|${xm}`;
    if (void 0 === (0, GQ.B)(am, Qm)) throw new Error(`Custom world-gen cave decoration "${mm}" is missing directional variant "${am}" required for wall/ceiling anchoring`)
  }

  function HQ(mm, xm, Qm) {
    if (mm < 0 || mm > 1) throw new Error(`Custom world-gen cave decoration "${xm}" ${Qm} must be in [0, 1], got ${mm}`)
  }

  function ma(mm, xm) {
    if (mm.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${mm.frequency}`);
    if (void 0 === (0, GQ.B)(mm.Cx, xm)) throw new Error(`Custom world-gen biome topsoilBlock "${mm.Cx}" not found in blockMetadata`);
    if (void 0 === (0, GQ.B)(mm.Rx, xm)) throw new Error(`Custom world-gen biome lowsoilBlock "${mm.Rx}" not found in blockMetadata`);
    if (0 === mm.Hx.length) throw new Error("Custom world-gen biome must have at least one stoneType");
    for (const Qm of mm.Hx) {
      if (Qm.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${Qm.frequency}`);
      if (void 0 === (0, GQ.B)(Qm.blockName, xm)) throw new Error(`Custom world-gen biome stoneType blockName "${Qm.blockName}" not found in blockMetadata`)
    }
  }

  function xa(mm, xm) {
    if (void 0 === (0, GQ.B)(mm.blockName, xm)) throw new Error(`Custom world-gen ore blockName "${mm.blockName}" not found in blockMetadata`);
    if (mm.radius < 0) throw new Error(`Custom world-gen ore "${mm.blockName}" radius must be >= 0, got ${mm.radius}`);
    if (mm.aQ <= 0) throw new Error(`Custom world-gen ore "${mm.blockName}" minDistBetweenDeposits must be > 0, got ${mm.aQ}`);
    if (mm.Ax > mm.Zx) throw new Error(`Custom world-gen ore "${mm.blockName}" minY (${mm.Ax}) must be <= maxY (${mm.Zx})`);
    if (mm.OQ < 0 || mm.OQ > 1) throw new Error(`Custom world-gen ore "${mm.blockName}" spawnChance must be in [0, 1], got ${mm.OQ}`)
  }
  class Qa {
    constructor() {
      this.numbers = [], this.units = []
    }
    f() {
      for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
      for (const am of xm) this.numbers.push(am)
    }
    bool(mm) {
      this.numbers.push(mm ? 1 : 0)
    }
    opt(mm) {
      this.bool(null !== mm), null !== mm && this.f(mm)
    }
    str(mm) {
      this.numbers.push(mm.length);
      for (let xm = 0; xm < mm.length; xm++) this.units.push(mm.charCodeAt(xm))
    }
    octaves(mm) {
      this.numbers.push(mm.seeds.length), mm.seeds.forEach(((xm, Qm) => {
        this.str(xm), this.f(mm.amplitudes[Qm], mm.frequencies[Qm])
      }))
    }
    points(mm) {
      this.str(mm.seed), this.f(mm.gridSize, mm.minDistance, mm.shapeSize)
    }
    jitter(mm) {
      this.str(mm.seed), this.f(mm.gridSize, mm.minDistance)
    }
    Ig(mm) {
      this.f(mm.cumulative.length, ...mm.cumulative)
    }
    encoded() {
      return [Float64Array.from(this.numbers), Uint16Array.from(this.units)]
    }
  }
  const aa = new Int32Array(0);

  function Xa(mm, xm) {
    const Qm = new Error(xm);
    throw mm(Qm), Qm
  }

  function Oa(mm) {
    return xm => {
      try {
        return xm()
      } catch (Qm) {
        throw mm(Qm), Qm
      }
    }
  }

  function na(mm, xm, Qm) {
    let {
      wasmView: am,
      WasmBufferView: Xm
    } = xm;
    const Om = mm.Ze;
    let nm = null;
    const gm = mm => Xa(Qm, `world-gen fill has no fill ${mm}`),
      Ym = Oa(Qm);
    return {
      addFill: xm => {
        const [Qm, am] = function(mm) {
          const xm = new Qa;
          xm.f(mm.zx.length);
          for (const Qm of mm.zx) "wasteland" in Qm ? xm.f(2) : "snow" in Qm ? xm.f(1, Qm.snow, Qm.stone, Qm.grass, Qm.rockyDirt, Qm.dirt) : xm.f(0, Qm.topsoil, Qm.lowsoil);
          xm.f(mm.Sx.length);
          for (const Qm of mm.Sx) "Ig" in Qm ? (xm.bool(!0), xm.Ig(Qm.Ig), xm.f(...Qm.values)) : (xm.bool(!1), xm.f(Qm.block));
          return xm.f(mm.priority.length, ...mm.priority), xm.f(mm.bedrock, mm.dirt, mm.grass), xm.bool(null !== mm.overlays), null !== mm.overlays && function(mm, xm) {
            const {
              trees: Qm
            } = xm;
            mm.f(Qm.maxHeight, Qm.types.length);
            for (const am of Qm.types) mm.bool(null !== am), null !== am && (mm.f(am.trunk, am.trunkBase, am.leaves), mm.bool(null !== am.leavesWithDrop), null !== am.leavesWithDrop && mm.f(am.leavesWithDrop), mm.f(am.canopy));
            for (const {
                bottomOffset: am,
                topOffset: Xm,
                radius: Om,
                levels: nm
              }
              of Qm.canopies) {
              mm.f(am, Xm, Om);
              for (const xm of nm) mm.bool(null !== xm), null !== xm && mm.f(xm.length, ...xm)
            }
            mm.f(Qm.dead, Qm.fallenLog, Qm.deadWoods.length, ...Qm.deadWoods, ...Qm.vines), mm.str(xm.seed), mm.jitter(xm.riverbed), mm.f(xm.spanWater, xm.stillWater, xm.sand, xm.clay, xm.chalk)
          }(xm, mm.overlays), xm.encoded()
        }(xm);
        return Ym((() => mm.Je(Qm, am)))
      },
      addSchematic: (xm, Qm, am, Xm, Om) => Ym((() => mm.Te(xm, Qm, am, Xm, Om))),
      addLook: (xm, Qm, am) => Ym((() => mm.oe(xm, Qm, am))),
      fillColumn: (xm, Qm, am, Xm, Om) => {
        const nm = Ym((() => {
          var nm, gm, Ym;
          return mm.ke(xm, Qm, am, Om.heightmap, Om.biomeIds, Om.stoneIds, Om.Sx, Om.xQ, Om.hx, Om.banks, Om.flora, Om.trees, Om.water, Om.lilyPads, Om.hasWater, null !== (nm = Om.prefabs) && void 0 !== nm ? nm : aa, null !== Om.prefabs, Om.minTerrainHeight, Om.maxTerrainHeight, null !== (gm = null === Xm || void 0 === Xm ? void 0 : Xm.x) && void 0 !== gm ? gm : NaN, null !== (Ym = null === Xm || void 0 === Xm ? void 0 : Xm.z) && void 0 !== Ym ? Ym : NaN)
        }));
        return 3 === nm && gm(xm), nm === sQ.r
      },
      fillChunk: (mm, xm, am, Xm, nm) => {
        let Ym;
        try {
          var cm, Km;
          Ym = Om(mm, xm, am, Xm, null !== (cm = null === nm || void 0 === nm ? void 0 : nm.x) && void 0 !== cm ? cm : NaN, null !== (Km = null === nm || void 0 === nm ? void 0 : nm.z) && void 0 !== Km ? Km : NaN)
        } catch (ym) {
          throw Qm(ym), ym
        }
        return 3 === Ym ? gm(mm) : Ym
      },
      fillOut: () => Ym((() => (nm ??= new Xm(Uint16Array, mm.Se(), 32768), nm.view()))),
      fillChests: xm => Ym((() => am(Int32Array, mm.Ae(), 4 * xm)))
    }
  }

  function ga(mm, xm, Qm, am) {
    let {
      wasmView: Xm
    } = xm;
    const Om = Oa(Qm),
      nm = (mm, xm) => 3 === mm ? Xa(Qm, `world-gen has no ${xm}`) : mm;
    return {
      makeChunk: (xm, Qm, Xm, gm, Ym, cm, Km) => {
        const ym = Om((() => {
          var Om, nm;
          return 0 !== cm.length && am(cm), mm.ue(xm, Qm, Xm, gm, Ym, cm.length, null !== (Om = null === Km || void 0 === Km ? void 0 : Km.x) && void 0 !== Om ? Om : NaN, null !== (nm = null === Km || void 0 === Km ? void 0 : Km.z) && void 0 !== nm ? nm : NaN)
        }));
        return nm(ym, `terrain ${xm} or fill ${Qm}`)
      },
      chunkPrefabs: () => Om((() => Xm(Float64Array, mm.te(), mm.Pe()).slice())),
      finishChunk: (xm, Qm, am, Xm, gm) => {
        const Ym = Om((() => mm.De(xm, Qm, am, Xm, gm)));
        return nm(Ym, `fill ${xm}`)
      }
    }
  }

  function Ya(mm, xm) {
    mm.f(xm.multiplier, xm.offset)
  }

  function va(mm) {
    const xm = new Qa;
    return xm.str(mm.seed),
      function(mm, xm) {
        mm.f(xm.slots, xm.qualities.length);
        for (const Qm of xm.qualities) {
          mm.f(Qm.categories.length);
          for (const xm of Qm.categories) {
            Ya(mm, xm.numItems), mm.Ig(xm.Ig), mm.f(xm.items.length);
            for (const Qm of xm.items) {
              mm.str(Qm.name), mm.bool(null !== Qm.amount), null !== Qm.amount && Ya(mm, Qm.amount), mm.bool(null !== Qm.mob), null !== Qm.mob && mm.str(Qm.mob), mm.f(Qm.perks.length);
              for (const xm of Qm.perks) mm.str(xm)
            }
          }
          mm.f(Qm.enchantProbability), mm.str(Qm.tier), mm.f(Qm.enchantments)
        }
        mm.Ig(xm.adjectives), mm.f(xm.adjectiveNames.length);
        for (const Qm of xm.adjectiveNames) mm.str(Qm);
        mm.str(xm.alphabet)
      }(xm, mm), xm.encoded()
  }
  const ca = new Float64Array(0),
    Ka = new Uint16Array(0);
  const ya = new WeakMap;

  function ea(mm, xm, Qm) {
    var am;
    const {
      wasmView: Xm,
      WasmBufferView: Om
    } = xm, nm = mm.we, gm = mm.ee;
    let Ym = null;
    const cm = () => (Ym ??= {
        heights: new Om(Float64Array, mm.Ve(), 2048),
        chunk: new Om(Int16Array, mm.ye(), 32768),
        column: new Om(Float64Array, mm.Fe(), 32)
      }, Ym),
      Km = (mm, xm) => 1 === mm || 0 !== mm && Xa(Qm, `world-gen caves has no generator ${xm}`);
    let ym = null;
    const em = () => (ym ??= {
        fixed: new Om(Float64Array, mm.ze(), 5 * sQ.u),
        heightmap: new Om(Int16Array, mm.Le(), 4096),
        biomeIds: new Om(Int16Array, mm.le(), 1024),
        stoneIds: new Om(Int16Array, mm.Ce(), 1024),
        Sx: new Om(Int16Array, mm.Me(), 32768),
        column: new Om(Float64Array, mm.qe(), 6)
      }, ym),
      Fm = (mm, xm) => {
        if (0 === xm.length) return;
        const Qm = mm.fixed.view();
        xm.forEach(((mm, xm) => {
          const am = 5 * xm;
          Qm[am] = mm.bottomLeftX, Qm[am + 1] = mm.bottomLeftZ, Qm[am + 2] = mm.topRightX, Qm[am + 3] = mm.topRightZ, Qm[am + 4] = mm.floorY
        }))
      },
      bm = mm => Xa(Qm, `world-gen terrain has no generator ${mm}`),
      Vm = (mm, xm) => 1 === mm || 3 === mm || 0 === mm ? mm : bm(xm),
      Dm = mm.je,
      um = mm.Re;
    let Pm = null,
      tm = null;
    const Jm = new TextDecoder,
      Am = Oa(Qm),
      Zm = mm.Ie,
      km = null !== (am = ya.get(Zm)) && void 0 !== am ? am : {
        value: 0
      };
    return ya.set(Zm, km), {
      fill: na(mm, xm, Qm),
      chunk: ga(mm, xm, Qm, (mm => {
        Fm(em(), mm)
      })),
      generation: km,
      reset: () => {
        km.value++, Am((() => {
          Zm()
        }))
      },
      addOctaves: (xm, Qm, am) => {
        const [Xm, Om] = ba(xm);
        return Am((() => mm.Ue(Xm, Om, Float64Array.from(Qm), Float64Array.from(am))))
      },
      addThreshold: (xm, Qm, am, Xm, Om, nm) => {
        const [gm, Ym] = ba(xm);
        return Am((() => mm.Ne(gm, Ym, Float64Array.from(Qm), Float64Array.from(am), Float64Array.from(Xm), Om, nm)))
      },
      octaves: (mm, xm, am) => {
        let Xm;
        try {
          Xm = nm(mm, xm, am)
        } catch (Om) {
          throw Qm(Om), Om
        }
        return Xm !== Xm && xm - xm === 0 && am - am === 0 ? Xa(Qm, `world-gen noise has no octaves ${mm}`) : Xm
      },
      poissonCell: (xm, Qm, am, Xm, Om) => {
        var nm;
        const gm = Fa(xm);
        return null !== (nm = Am((() => mm.Ee(gm, Qm, am, Xm, Om)))) && void 0 !== nm ? nm : null
      },
      poissonCellVariable: (xm, Qm, am, Xm, Om, nm, gm) => {
        const Ym = Fa(xm),
          cm = {
            threw: !1,
            error: void 0
          },
          Km = (mm, xm) => {
            try {
              return gm(mm, xm)
            } catch (Qm) {
              return cm.threw = !0, cm.error = Qm, NaN
            }
          },
          ym = Am((() => mm.Be(Ym, Qm, am, Xm, Om, nm, Km)));
        if (cm.threw) throw cm.error;
        return null !== ym && void 0 !== ym ? ym : null
      },
      addCaves: xm => {
        const Qm = Fa(xm);
        return Am((() => mm.ce(Qm)))
      },
      cavesChunk: (xm, Qm, am, Xm) => {
        const Om = Am((() => (cm().heights.view().set(Xm), mm.Ke(xm, Qm, am))));
        return Km(Om, xm) ? cm().chunk.view().slice() : null
      },
      cavesColumn: (mm, xm, am, Xm, Om) => {
        let nm, Ym;
        try {
          Ym = cm().column, nm = gm(mm, xm, am, Xm, Om)
        } catch (ym) {
          throw Qm(ym), ym
        }
        return Km(nm, mm) ? Ym.view() : null
      },
      addTerrain: (xm, Qm, am, Xm) => {
        const [Om, nm] = function(mm) {
          const xm = new Qa;
          xm.str(mm.seed), xm.f(mm.zx.length);
          for (const Om of mm.zx) {
            const {
              height: mm
            } = Om;
            if ("octaves" === mm.kind) xm.f(0), xm.octaves(mm.octaves);
            else if ("wasteland" === mm.kind) {
              const {
                tables: Qm
              } = mm;
              xm.f(2, Qm.look, Qm.heights.length);
              for (const mm of Qm.heights) xm.octaves(mm);
              xm.f(Qm.canyonCut, Qm.outcropChance, Qm.lowsoil, Qm.strataDepth)
            } else xm.f(1, mm.ridgedAmplitude), xm.octaves(mm.ridged1), xm.octaves(mm.ridged2), xm.octaves(mm.nonRidged);
            xm.f(Om.offsettedHeight), xm.bool(Om.hasScatteredLakes), xm.f(Om.minDistanceFromOrigin, Om.waterKept)
          }
          xm.f(mm.entries.length);
          for (const Om of mm.entries) xm.f(Om.biome, Om.frequency, Om.altEntry, Om.stoneIds.length, ...Om.stoneIds, ...Om.stoneFrequencies, Om.stonesTotalFrequency);
          xm.f(mm.biomesTotalFrequency), xm.points(mm.biomePoints), xm.octaves(mm.biomeOffset), xm.f(mm.biomeOffsetBound), xm.octaves(mm.globalOffset), xm.octaves(mm.perturb), xm.bool(mm.ox);
          const {
            water: Qm
          } = mm;
          xm.str(Qm.seed), xm.f(Qm.gridSize, Qm.cellCenterMaxOffset, Qm.riverMaxWidth, Qm.riverMaxWidthAtFlux, Qm.lakeMinRadius, Qm.lakeMaxRadius, Qm.lakeMaxRadiusAtFlux, Qm.noLakeFluxCutoff, Qm.widthOffset, Qm.needOutsideWaterDist), xm.octaves(Qm.lakeRadiusNoise), xm.f(Qm.lakeRadiusNoiseAmplitude);
          const am = mm.scatteredLakes;
          xm.str(am.seed), xm.points(am.points), xm.f(am.minRadius, am.maxRadius, am.minGapFromHydrologyWater, am.needOutsideWaterDist), xm.octaves(am.lakeRadiusNoise), xm.f(am.lakeRadiusNoiseAmplitude);
          const {
            wasteland: Xm
          } = mm;
          if (xm.bool(null !== Xm), null !== Xm) {
            xm.f(Xm.salt);
            for (const mm of [Xm.globalHeight, Xm.canyon, Xm.canyonWarp, Xm.canyonMask, Xm.patch, Xm.fine]) xm.octaves(mm);
            xm.f(...Xm.blocks)
          }
          return xm.encoded()
        }(xm), [gm, Ym] = null === am ? [ca, Ka] : function(mm) {
          const xm = new Qa;
          xm.str(mm.seed), xm.f(mm.xQ.length);
          for (const am of mm.xQ) xm.f(am.qY, am.radius, am.Ax, am.Zx, am.OQ), xm.jitter(am.points);
          const {
            hx: Qm
          } = mm;
          xm.jitter(Qm.points), xm.f(Qm.configs.length);
          for (const am of Qm.configs) {
            xm.f(am.anchors.length);
            for (const mm of am.anchors) xm.f(...mm.offset, mm.qY), xm.bool(mm.below);
            xm.f(am.clusterBoxSize, am.Bx, am.lx, am.Ex), xm.bool(null !== am.ramp), null !== am.ramp && xm.f(...am.ramp)
          }
          xm.f(Qm.maxHalfBox, Qm.air.length);
          for (const am of Qm.air) xm.bool(am);
          xm.f(mm.floras.length);
          for (const am of mm.floras) {
            xm.str(am.seed), xm.f(...am.chances, ...am.ids, am.cactusChance, am.maxCactusHeight);
            const {
              flowers: mm
            } = am;
            if (xm.bool(null !== mm), null !== mm) {
              xm.points(mm.points), xm.f(mm.flowers.length);
              for (const Qm of mm.flowers) xm.f(Qm.patchChance, Qm.insidePatchSpawnChance, Qm.patchRadius, Qm.qY);
              xm.f(mm.maxPatchRadius, mm.totalPatchChance)
            }
          }
          xm.f(mm.zx.length);
          for (const am of mm.zx) {
            xm.f(am.topwaterBlock), xm.bool(am.hasScatteredLakes), xm.f(am.maxFloraHeight);
            const {
              flora: mm
            } = am;
            xm.bool("number" !== typeof mm), "number" === typeof mm ? xm.f(mm) : xm.f(mm.salt, ...mm.chances, mm.outcropChance)
          }
          return xm.f(mm.baseFlora, mm.lilyPadId), xm.encoded()
        }(am), [cm, Km] = null === Xm ? [ca, Ka] : function(mm) {
          const xm = new Qa;
          xm.str(mm.seed), xm.f(mm.prefabRadius, mm.wG.length);
          for (const Qm of mm.wG) xm.f(Qm.prefabType, Qm.density), xm.jitter(Qm.points);
          xm.Ig(mm.rotation), xm.Ig(mm.mirror), xm.f(mm.rotationValues.length, ...mm.rotationValues), xm.f(mm.mirrorValues.length);
          for (const Qm of mm.mirrorValues) xm.bool(Qm);
          xm.f(mm.prefabs.length);
          for (const Qm of mm.prefabs) {
            xm.f(...Qm.dims), xm.bool(Qm.centreGrounding), xm.f(Qm.groundingPoints.length);
            for (const mm of Qm.groundingPoints) xm.f(...mm);
            xm.f(Qm.groundingRadius), xm.bool(null !== Qm.underground), null !== Qm.underground && xm.f(...Qm.underground), xm.f(Qm.yOffset), xm.bool(Qm.transformations), xm.f(Qm.clearingRadiusSq);
            for (const mm of [Qm.chests, Qm.spawners]) {
              xm.f(mm.length);
              for (const Qm of mm) xm.f(...Qm.local), xm.Ig(Qm.Ig)
            }
          }
          xm.f(mm.zx.length);
          for (const Qm of mm.zx) {
            for (const mm of Qm.tables) xm.bool(null !== mm), null !== mm && (xm.f(mm.density), xm.Ig(mm.Ig), xm.f(mm.prefabs.length, ...mm.prefabs));
            xm.opt(Qm.lakeEdgeMax), xm.opt(Qm.maxRelief), xm.bool(Qm.clearsSinkholes), xm.opt(Qm.treeMinDist), xm.f(Qm.densityDist, Qm.treeChances.length);
            for (const mm of Qm.treeChances) xm.f(...mm);
            xm.f(Qm.totalTreeChance)
          }
          xm.points(mm.treePoints), xm.f(mm.treeMin, mm.treeMax, mm.maxTreeRadius, mm.treeInfos.length);
          for (const Qm of mm.treeInfos) xm.f(Qm.minHeight, Qm.maxHeight, Qm.vineProbability);
          return xm.f(mm.fallenLogType), xm.encoded()
        }(Xm);
        return Am((() => mm.pe(Om, nm, null !== Qm && void 0 !== Qm ? Qm : 4294967295, gm, Ym, cm, Km)))
      },
      terrainChunk: (xm, Qm, am, Xm, Om) => {
        const nm = Am(em),
          gm = Am((() => {
            var gm, Ym;
            return Fm(nm, Xm), mm.ie(xm, Qm, am, Xm.length, null !== (gm = null === Om || void 0 === Om ? void 0 : Om.x) && void 0 !== gm ? gm : NaN, null !== (Ym = null === Om || void 0 === Om ? void 0 : Om.z) && void 0 !== Ym ? Ym : NaN)
          }));
        return 0 === Vm(gm, xm) ? null : {
          heightmap: nm.heightmap.view(),
          biomeIds: nm.biomeIds.view(),
          stoneIds: nm.stoneIds.view(),
          Sx: 1 === gm ? nm.Sx.view() : null
        }
      },
      terrainColumn: (mm, xm, am, Xm, Om, nm, gm) => {
        let Ym, cm;
        try {
          var Km, ym;
          const Qm = em();
          cm = Qm.column, Fm(Qm, nm), Ym = Dm(mm, xm, am, Xm, Om, nm.length, null !== (Km = null === gm || void 0 === gm ? void 0 : gm.x) && void 0 !== Km ? Km : NaN, null !== (ym = null === gm || void 0 === gm ? void 0 : gm.z) && void 0 !== ym ? ym : NaN)
        } catch (bm) {
          throw Qm(bm), bm
        }
        return 1 === Vm(Ym, mm) ? cm.view() : null
      },
      terrainSurface: (xm, Qm, am, nm) => 1 !== ((mm, xm) => 1 === mm || 0 === mm ? mm : bm(xm))(Am((() => um(xm, Qm, am, nm))), xm) ? null : Am((() => (Pm ??= new Om(Float64Array, mm.He(), 15), function(mm, xm, Qm) {
        const [am, Xm, Om, nm, gm, Ym, cm, Km] = xm, ym = xm[8], em = xm[9], Fm = 1 === xm[10], bm = mm(Int32Array, am, Om + nm + gm + Ym + cm);
        let Vm = 0;
        const Dm = mm => {
            const xm = bm.slice(Vm, Vm + mm);
            return Vm += mm, xm
          },
          um = Dm(Om),
          Pm = Dm(nm),
          tm = Dm(gm),
          Jm = Dm(Ym),
          Am = Dm(cm);
        let Zm = null;
        if (Qm & sQ.Q) {
          const xm = mm(Float64Array, Xm, Km);
          Zm = [];
          for (let mm = 0; mm + 3 < xm.length; mm += 4) Zm.push({
            x: xm[mm],
            y: xm[mm + 1],
            z: xm[mm + 2],
            qY: xm[mm + 3]
          })
        }
        const [km, om, Sm, Tm] = xm.subarray(11, 15), rm = 0 === Tm ? null : mm(Float64Array, km, om + Sm);
        return {
          xQ: Qm & sQ.U ? um : null,
          hx: Zm,
          surface: Qm & sQ.Y ? {
            minTerrainHeight: ym,
            maxTerrainHeight: em,
            hasWater: Fm,
            water: Pm,
            banks: tm,
            flora: Jm,
            lilyPads: Am
          } : null,
          prefabs: null !== rm && Tm & sQ.J ? rm.slice(0, om) : null,
          trees: null !== rm && Tm & sQ.N ? rm.slice(om, om + Sm) : null
        }
      }(Xm, Pm.view(), nm)))),
      addLoot: xm => {
        const [Qm, am] = va(xm);
        return Am((() => mm.Ge(Qm, am)))
      },
      lootChest: (xm, am, nm, gm, Ym) => {
        let cm, Km = null;
        try {
          if (cm = mm.fe(xm, am, nm, gm, Ym), 1 === cm) {
            tm ??= new Om(Float64Array, mm.he(), 2);
            const [xm, Qm] = tm.view();
            Km = Jm.decode(Xm(Uint8Array, xm, Qm))
          }
        } catch (ym) {
          throw Qm(ym), ym
        }
        return 1 === cm || 0 === cm ? Km : Xa(Qm, `world-gen loot has no generator ${xm}`)
      }
    }
  }

  function Fa(mm) {
    const xm = new Uint16Array(mm.length);
    return Va(mm, xm, 0), xm
  }

  function ba(mm) {
    let xm = 0;
    for (const Om of mm) xm += Om.length;
    const Qm = new Uint16Array(xm),
      am = new Uint32Array(mm.length);
    let Xm = 0;
    return mm.forEach(((mm, xm) => {
      Xm = Va(mm, Qm, Xm), am[xm] = mm.length
    })), [Qm, am]
  }

  function Va(mm, xm, Qm) {
    for (let am = 0; am < mm.length; am++) xm[Qm + am] = mm.charCodeAt(am);
    return Qm + mm.length
  }
  const Da = "buildAFactory2/wasteland",
    ua = {
      blockName: "Uranium Ore",
      radius: 2,
      aQ: 10,
      Ax: -98,
      Zx: -78,
      OQ: .4
    },
    Pa = [{
      blockName: "Copper Ore",
      radius: 2,
      aQ: 6,
      Ax: -40,
      Zx: 20,
      OQ: .6
    }, {
      blockName: "Voltite Ore",
      radius: 2,
      aQ: 10,
      Ax: -75,
      Zx: -55,
      OQ: .4
    }],
    ta = {
      name: Da,
      vQ: null
    };
  const Ja = {
    [Da]: () => Qm(66568).e
  };
  Math.round(29.999999999999996);
  const Aa = 0,
    Za = 1,
    ka = 2,
    oa = 32;
  const Sa = "1336701983750492191";

  function Ta() {
    {
      if ("undefined" === typeof window) return !1;
      const mm = window.location.hostname;
      return mm.includes("preprod") || mm.includes(Sa)
    }
  }
  const ra = [8, 11, 15, 16, 17, 18, 19],
    da = [];
  for (let Ra = 0; Ra <= 30; Ra++) ra.includes(Ra) || da.push(10 * Ra);
  const sa = da;
  sa.filter((mm => 0 !== mm));
  const Ga = function(mm) {
      if (void 0 === mm || "" === mm) return 0;
      const xm = Number(mm);
      if (!sa.includes(xm)) throw new Error(`Invalid port offset "${mm}". Must be one of: ${sa.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
      return xm
    }("0"),
    fa = 4500;

  function ha(mm, xm) {
    const Qm = {};
    for (const am of Object.keys(mm)) Qm[am] = mm[am] + xm;
    return Qm
  }
  const Ua = {
      1: 6585,
      2: 6586,
      3: 6587
    },
    Na = {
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
    wa = {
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
  ! function(mm) {
    const xm = Ta() ? Ua : Na;
    ha(xm, mm), ha(wa, mm)
  }(Ga);
  const Ia = {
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
  !0 === Ia.offlineMode && (console.log("Booting in offline mode..."), !1 === Ia.useLocalDatabase && console.log("useLocalDatabase is false in offline mode. Setting useLocalDatabase to true."), Ia.useLocalDatabase = !0, !0 === Ia.greenlightChecksEnabled && console.log("greenlightChecksEnabled is true in offline mode. Setting greenlightChecksEnabled to false."), Ia.greenlightChecksEnabled = !1, Ia.useBillingSandbox = !0);
  const Ea = 10,
    Ba = 3,
    pa = (Ia.greenlightChecksEnabled, Ia.greenlightChecksEnabled, {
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
  const la = new Set;
  for (const Ra in pa) {
    const mm = pa[Ra].code;
    if (la.has(mm)) throw new Error(`Duplicate leave code: ${mm}`);
    la.add(mm)
  }! function() {
    const mm = ia(Ea + 1, Ba + 1);
    let xm = mm;
    for (; Ma(xm) < mm;) xm++
  }();

  function Ma(mm) {
    return mm - Math.floor(mm / 6)
  }

  function ia(mm, xm) {
    const Qm = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && xm >= 2 && mm >= 2.5,
      am = Math.max(mm, xm);
    let Xm = 0;
    for (let Om = -am; Om <= am; Om++)
      for (let nm = -am; nm <= am; nm++)
        for (let gm = -am; gm <= am; gm++) Wa(mm, xm, Om, Qm && 1 === Math.abs(nm) ? 0 : nm, gm) && Xm++;
    return Xm
  }

  function Wa(mm, xm, Qm, am, Xm) {
    const Om = Qm * Qm + Xm * Xm;
    return mm === xm ? Om + am * am <= mm * mm : mm > xm ? Math.abs(am) <= xm && Om + am * am <= mm * mm : Om <= mm * mm && Om + am * am <= xm * xm
  }
  const ja = 65536;
  ! function(mm) {
    const xm = 6815744 + (Qm = mm, Math.floor(33554432 * Qm / 6144)) + 135680 * mm;
    var Qm;
    Math.ceil((85983232 + xm) / ja)
  }(6144);
  const qa = 67108864;
  const za = "the block and item tables did not load";

  function La(mm) {
    return function(mm) {
      return tQ((() => mm), am)
    }(mm)
  }
  const Ca = globalThis.WorkerGlobalScope;
  if (void 0 !== Ca && globalThis instanceof Ca) {
    const mm = Promise.all([Qm.e(103), Qm.e(102), Qm.e(105), Qm.e(104), Qm.e(106), Qm.e(101), Qm.e(97)]).then((() => Qm(68544))).then((mm => {
      let {
        worldGenMetadata: xm
      } = mm;
      return xm
    }));
    mm.catch((() => {})),
      function(mm, xm) {
        let {
          initWasm: Qm = La,
          terrains: am,
          loadTables: Xm,
          now: Om,
          loadNoise: nm = oQ
        } = xm, gm = 0, Ym = null, cm = null, em = null, Fm = null, bm = new Uint16Array(0), Vm = !1, Dm = null;
        const um = mm => (Dm ??= function(mm) {
            return {
              ...ym(mm, DQ, uQ),
              memoryBytes: PQ().buffer.byteLength
            }
          }(mm), Dm),
          Pm = function(mm, xm, Qm) {
            let am = 0,
              Xm = -1,
              Om = !1;
            const nm = () => {
              if (Om) return;
              let nm;
              am = 0;
              try {
                nm = mm.stats()
              } catch (gm) {
                return Om = !0, void Qm(gm)
              }
              Xm = nm.memoryBytes, xm(nm)
            };
            return {
              now: nm,
              afterJob: () => {
                am++, (am >= 64 || mm.memoryBytes() !== Xm) && nm()
              }
            }
          }(TQ(), (xm => {
            mm.postMessage({
              type: "memory",
              stats: xm
            })
          }), (xm => {
            cm = null, mm.postMessage({
              type: "lost",
              reason: `its memory stats trapped (${String(xm)})`,
              trap: um(xm)
            })
          })),
          tm = (mm, xm) => {
            if (!cm) throw new Error("no encoder");
            try {
              var Qm, am;
              if (mm !== bm && mm === (null === (Qm = em) || void 0 === Qm || null === (am = Qm.fill) || void 0 === am ? void 0 : am.fillOut())) cm.aF(xm);
              else {
                const Qm = cm.QF();
                new Uint16Array(PQ().buffer, Qm, mm.length).set(mm), cm.encode(xm)
              }
              const Xm = function(mm) {
                return String.fromCharCode(...new Uint8Array(PQ().buffer, mm.XF(), 32))
              }(cm);
              return Vm = !0, Xm
            } catch (Xm) {
              throw um(Xm), Xm
            }
          };
        mm.onmessage = xm => {
          let {
            data: ym
          } = xm;
          switch (ym.type) {
            case "start":
              gm = ym.vy, bm = new Uint16Array(gm * gm * gm),
                function(xm) {
                  if (32 === gm)
                    if (Qm(xm)) {
                      try {
                        TQ().setCeiling(qa)
                      } catch (am) {
                        return void mm.postMessage({
                          type: "lost",
                          reason: `the memory ceiling was not set (${String(am)})`
                        })
                      }
                      try {
                        em = ea(nm(), {
                          wasmView: rQ,
                          WasmBufferView: dQ
                        }, um)
                      } catch (am) {
                        return void mm.postMessage({
                          type: "lost",
                          reason: `world-gen noise did not start (${String(am)})`
                        })
                      }
                      try {
                        cm = new(oQ().Cy)
                      } catch (am) {
                        return void mm.postMessage({
                          type: "lost",
                          reason: `GeneratedChunkEncoder did not start (${String(am)})`
                        })
                      }
                      Xm().then((xm => {
                        Ym = xm, mm.postMessage({
                          type: "started"
                        }), Pm.now()
                      }), (xm => {
                        mm.postMessage({
                          type: "lost",
                          reason: `${za} (${String(xm)})`
                        })
                      }))
                    } else mm.postMessage({
                      type: "lost",
                      reason: `wasm did not start (${bQ()})`
                    });
                  else mm.postMessage({
                    type: "lost",
                    reason: `chunk size ${gm} is not the encoder's 32`
                  })
                }(ym.module);
              break;
            case "seed": {
              const {
                settings: mm
              } = ym;
              if (Fm = null, null === mm) break;
              if (null === Ym || null === em) throw new Error("a map's seed before the worker started");
              try {
                em.reset();
                const xm = Ym;
                Fm = (0, sQ.nb)(em, (() => new zQ(gm, xm.blockMetadata, xm.itemMetadata, mm.bx, !1, mm.Vx, mm.ux, am, tm, {
                  eQ: mm.eQ
                })))
              } catch (Jm) {
                console.error("[bloxd-wasm-client] the map's world generator did not start", Jm)
              }
              break
            }
            case "generate":
              ! function(xm, Qm, am, Xm, nm) {
                var Ym;
                if (null !== Dm || !cm) return void mm.postMessage({
                  type: "result",
                  ticket: xm,
                  status: ka,
                  workerUs: 0,
                  bytes: nm,
                  len: 0,
                  trap: null !== (Ym = Dm) && void 0 !== Ym ? Ym : um(new Error("no encoder"))
                }, [nm]);
                Vm = !1;
                const ym = Om();
                let tm = !1;
                if (Fm && em) {
                  bm.fill(0);
                  const mm = Fm;
                  tm = void 0 !== (0, sQ.nb)(em, (() => mm.getChunk(Km()(bm, [gm, gm, gm]), Qm, am, Xm)))
                }
                const Am = (Zm = ym, km = Om(), Math.min(4294967295, Math.max(0, Math.round(1e3 * (km - Zm)))));
                var Zm, km;
                let om = null;
                if (null === Dm && tm && Vm) try {
                  om = function(mm, xm) {
                    const Qm = mm.OF(),
                      am = oa + Qm,
                      Xm = xm.byteLength >= am ? xm : new ArrayBuffer(am),
                      Om = PQ().buffer,
                      nm = new Uint8Array(Xm, 0, am);
                    return nm.set(new Uint8Array(Om, mm.XF(), oa)), nm.set(new Uint8Array(Om, mm.nF(), Qm), oa), {
                      bytes: Xm,
                      len: am
                    }
                  }(cm, nm)
                } catch (Jm) {
                  um(Jm)
                }
                null !== Dm ? (cm = null, mm.postMessage({
                  type: "result",
                  ticket: xm,
                  status: ka,
                  workerUs: Am,
                  bytes: nm,
                  len: 0,
                  trap: Dm
                }, [nm])) : null === om ? mm.postMessage({
                  type: "result",
                  ticket: xm,
                  status: Za,
                  workerUs: Am,
                  bytes: nm,
                  len: 0
                }, [nm]) : om.bytes === nm ? mm.postMessage({
                  type: "result",
                  ticket: xm,
                  status: Aa,
                  workerUs: Am,
                  bytes: nm,
                  len: om.len
                }, [nm]) : mm.postMessage({
                  type: "result",
                  ticket: xm,
                  status: Aa,
                  workerUs: Am,
                  bytes: om.bytes,
                  len: om.len,
                  spare: nm
                }, [om.bytes, nm]), null === Dm && Pm.afterJob()
              }(ym.ticket, ym.x, ym.y, ym.z, ym.bytes)
          }
        }
      }(globalThis, {
        terrains: Ja,
        loadTables: () => mm,
        now: () => performance.now()
      })
  }
})();