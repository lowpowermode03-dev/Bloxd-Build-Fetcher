/*! For license information please see vulf6.167.04f0f424.chunk.js.LICENSE.txt */
export const id = 167;
export const ids = [167];
export const modules = {
  10017: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      Graph: () => VZ,
      debug: () => dQ,
      default: () => tQ,
      graphlib: () => GZ,
      layout: () => uQ,
      util: () => EQ,
      version: () => Gf
    });
    var aZ = Object.defineProperty,
      sZ = (ZZ, fZ, QZ) => ((ZZ, fZ, QZ) => fZ in ZZ ? aZ(ZZ, fZ, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: QZ
      }) : ZZ[fZ] = QZ)(ZZ, "symbol" != typeof fZ ? fZ + "" : fZ, QZ),
      GZ = {};
    ((ZZ, fZ) => {
      for (var QZ in fZ) aZ(ZZ, QZ, {
        get: fZ[QZ],
        enumerable: !0
      })
    })(GZ, {
      Graph: () => VZ,
      alg: () => zZ
    });
    var pZ = Object.defineProperty,
      yZ = (ZZ, fZ) => {
        for (var QZ in fZ) pZ(ZZ, QZ, {
          get: fZ[QZ],
          enumerable: !0
        })
      },
      rZ = class {
        constructor(ZZ) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, ZZ && (this._isDirected = !("directed" in ZZ) || ZZ.directed, this._isMultigraph = "multigraph" in ZZ && ZZ.multigraph, this._isCompound = "compound" in ZZ && ZZ.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
        }
        isDirected() {
          return this._isDirected
        }
        isMultigraph() {
          return this._isMultigraph
        }
        isCompound() {
          return this._isCompound
        }
        setGraph(ZZ) {
          return this._label = ZZ, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(ZZ) {
          return this._defaultNodeLabelFn = "function" != typeof ZZ ? () => ZZ : ZZ, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((ZZ => 0 === Object.keys(this._in[ZZ]).length))
        }
        sinks() {
          return this.nodes().filter((ZZ => 0 === Object.keys(this._out[ZZ]).length))
        }
        setNodes(ZZ, fZ) {
          return ZZ.forEach((ZZ => {
            void 0 !== fZ ? this.setNode(ZZ, fZ) : this.setNode(ZZ)
          })), this
        }
        setNode(ZZ, fZ) {
          return ZZ in this._nodes ? (arguments.length > 1 && (this._nodes[ZZ] = fZ), this) : (this._nodes[ZZ] = arguments.length > 1 ? fZ : this._defaultNodeLabelFn(ZZ), this._isCompound && (this._parent[ZZ] = "\0", this._children[ZZ] = {}, this._children["\0"][ZZ] = !0), this._in[ZZ] = {}, this._preds[ZZ] = {}, this._out[ZZ] = {}, this._sucs[ZZ] = {}, ++this._nodeCount, this)
        }
        node(ZZ) {
          return this._nodes[ZZ]
        }
        hasNode(ZZ) {
          return ZZ in this._nodes
        }
        removeNode(ZZ) {
          if (ZZ in this._nodes) {
            let fZ = ZZ => this.removeEdge(this._edgeObjs[ZZ]);
            delete this._nodes[ZZ], this._isCompound && (this._removeFromParentsChildList(ZZ), delete this._parent[ZZ], this.children(ZZ).forEach((ZZ => {
              this.setParent(ZZ)
            })), delete this._children[ZZ]), Object.keys(this._in[ZZ]).forEach(fZ), delete this._in[ZZ], delete this._preds[ZZ], Object.keys(this._out[ZZ]).forEach(fZ), delete this._out[ZZ], delete this._sucs[ZZ], --this._nodeCount
          }
          return this
        }
        setParent(ZZ, fZ) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === fZ) fZ = "\0";
          else {
            for (let QZ = fZ += ""; void 0 !== QZ; QZ = this.parent(QZ))
              if (QZ === ZZ) throw new Error("Setting " + fZ + " as parent of " + ZZ + " would create a cycle");
            this.setNode(fZ)
          }
          return this.setNode(ZZ), this._removeFromParentsChildList(ZZ), this._parent[ZZ] = fZ, this._children[fZ][ZZ] = !0, this
        }
        parent(ZZ) {
          if (this._isCompound) {
            let fZ = this._parent[ZZ];
            if ("\0" !== fZ) return fZ
          }
        }
        children() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let fZ = this._children[ZZ];
            if (fZ) return Object.keys(fZ)
          } else {
            if ("\0" === ZZ) return this.nodes();
            if (this.hasNode(ZZ)) return []
          }
          return []
        }
        predecessors(ZZ) {
          let fZ = this._preds[ZZ];
          if (fZ) return Object.keys(fZ)
        }
        successors(ZZ) {
          let fZ = this._sucs[ZZ];
          if (fZ) return Object.keys(fZ)
        }
        neighbors(ZZ) {
          let fZ = this.predecessors(ZZ);
          if (fZ) {
            let QZ = new Set(fZ),
              aZ = this.successors(ZZ);
            if (aZ)
              for (let ZZ of aZ) QZ.add(ZZ);
            return Array.from(QZ.values())
          }
        }
        isLeaf(ZZ) {
          var fZ;
          let QZ;
          return QZ = this.isDirected() ? this.successors(ZZ) : this.neighbors(ZZ), 0 === (null != (fZ = null == QZ ? void 0 : QZ.length) ? fZ : 0)
        }
        filterNodes(ZZ) {
          let fZ = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          fZ.setGraph(this.graph()), Object.entries(this._nodes).forEach((QZ => {
            let [aZ, sZ] = QZ;
            ZZ(aZ) && fZ.setNode(aZ, sZ)
          })), Object.values(this._edgeObjs).forEach((ZZ => {
            fZ.hasNode(ZZ.v) && fZ.hasNode(ZZ.w) && fZ.setEdge(ZZ, this.edge(ZZ))
          }));
          let QZ = {},
            aZ = ZZ => {
              let sZ = this.parent(ZZ);
              return !sZ || fZ.hasNode(sZ) ? (QZ[ZZ] = sZ, sZ) : sZ in QZ ? QZ[sZ] : aZ(sZ)
            };
          return this._isCompound && fZ.nodes().forEach((ZZ => fZ.setParent(ZZ, aZ(ZZ)))), fZ
        }
        setDefaultEdgeLabel(ZZ) {
          return this._defaultEdgeLabelFn = "function" != typeof ZZ ? () => ZZ : ZZ, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(ZZ, fZ) {
          return ZZ.reduce(((ZZ, QZ) => (void 0 !== fZ ? this.setEdge(ZZ, QZ, fZ) : this.setEdge(ZZ, QZ), QZ))), this
        }
        setEdge(ZZ, fZ, QZ, aZ) {
          let sZ, GZ, pZ, yZ, rZ = !1;
          "object" == typeof ZZ && null !== ZZ && "v" in ZZ ? (sZ = ZZ.v, GZ = ZZ.w, pZ = ZZ.name, 2 === arguments.length && (yZ = fZ, rZ = !0)) : (sZ = ZZ, GZ = fZ, pZ = aZ, arguments.length > 2 && (yZ = QZ, rZ = !0)), sZ = "" + sZ, GZ = "" + GZ, void 0 !== pZ && (pZ = "" + pZ);
          let gZ = IZ(this._isDirected, sZ, GZ, pZ);
          if (gZ in this._edgeLabels) return rZ && (this._edgeLabels[gZ] = yZ), this;
          if (void 0 !== pZ && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(sZ), this.setNode(GZ), this._edgeLabels[gZ] = rZ ? yZ : this._defaultEdgeLabelFn(sZ, GZ, pZ);
          let CZ = function(ZZ, fZ, QZ, aZ) {
            let sZ = "" + fZ,
              GZ = "" + QZ;
            if (!ZZ && sZ > GZ) {
              let ZZ = sZ;
              sZ = GZ, GZ = ZZ
            }
            let pZ = {
              v: sZ,
              w: GZ
            };
            return aZ && (pZ.name = aZ), pZ
          }(this._isDirected, sZ, GZ, pZ);
          return sZ = CZ.v, GZ = CZ.w, Object.freeze(CZ), this._edgeObjs[gZ] = CZ, NZ(this._preds[GZ], sZ), NZ(this._sucs[sZ], GZ), this._in[GZ][gZ] = CZ, this._out[sZ][gZ] = CZ, this._edgeCount++, this
        }
        edge(ZZ, fZ, QZ) {
          let aZ = 1 === arguments.length ? CZ(this._isDirected, ZZ) : IZ(this._isDirected, ZZ, fZ, QZ);
          return this._edgeLabels[aZ]
        }
        edgeAsObj(ZZ, fZ, QZ) {
          let aZ = 1 === arguments.length ? this.edge(ZZ) : this.edge(ZZ, fZ, QZ);
          return "object" != typeof aZ || null === aZ ? {
            label: aZ
          } : aZ
        }
        hasEdge(ZZ, fZ, QZ) {
          return (1 === arguments.length ? CZ(this._isDirected, ZZ) : IZ(this._isDirected, ZZ, fZ, QZ)) in this._edgeLabels
        }
        removeEdge(ZZ, fZ, QZ) {
          let aZ = 1 === arguments.length ? CZ(this._isDirected, ZZ) : IZ(this._isDirected, ZZ, fZ, QZ),
            sZ = this._edgeObjs[aZ];
          if (sZ) {
            let ZZ = sZ.v,
              fZ = sZ.w;
            delete this._edgeLabels[aZ], delete this._edgeObjs[aZ], gZ(this._preds[fZ], ZZ), gZ(this._sucs[ZZ], fZ), delete this._in[fZ][aZ], delete this._out[ZZ][aZ], this._edgeCount--
          }
          return this
        }
        inEdges(ZZ, fZ) {
          return this.isDirected() ? this.filterEdges(this._in[ZZ], ZZ, fZ) : this.nodeEdges(ZZ, fZ)
        }
        outEdges(ZZ, fZ) {
          return this.isDirected() ? this.filterEdges(this._out[ZZ], ZZ, fZ) : this.nodeEdges(ZZ, fZ)
        }
        nodeEdges(ZZ, fZ) {
          if (ZZ in this._nodes) return this.filterEdges({
            ...this._in[ZZ],
            ...this._out[ZZ]
          }, ZZ, fZ)
        }
        _removeFromParentsChildList(ZZ) {
          delete this._children[this._parent[ZZ]][ZZ]
        }
        filterEdges(ZZ, fZ, QZ) {
          if (!ZZ) return;
          let aZ = Object.values(ZZ);
          return QZ ? aZ.filter((ZZ => ZZ.v === fZ && ZZ.w === QZ || ZZ.v === QZ && ZZ.w === fZ)) : aZ
        }
      };

    function NZ(ZZ, fZ) {
      ZZ[fZ] ? ZZ[fZ]++ : ZZ[fZ] = 1
    }

    function gZ(ZZ, fZ) {
      void 0 !== ZZ[fZ] && !--ZZ[fZ] && delete ZZ[fZ]
    }

    function IZ(ZZ, fZ, QZ, aZ) {
      let sZ = "" + fZ,
        GZ = "" + QZ;
      if (!ZZ && sZ > GZ) {
        let ZZ = sZ;
        sZ = GZ, GZ = ZZ
      }
      return sZ + "\x01" + GZ + "\x01" + (void 0 === aZ ? "\0" : aZ)
    }

    function CZ(ZZ, fZ) {
      return IZ(ZZ, fZ.v, fZ.w, fZ.name)
    }

    function KZ(ZZ) {
      let fZ = {
          options: {
            directed: ZZ.isDirected(),
            multigraph: ZZ.isMultigraph(),
            compound: ZZ.isCompound()
          },
          nodes: vZ(ZZ),
          edges: uZ(ZZ)
        },
        QZ = ZZ.graph();
      return void 0 !== QZ && (fZ.value = structuredClone(QZ)), fZ
    }

    function vZ(ZZ) {
      return ZZ.nodes().map((fZ => {
        let QZ = ZZ.node(fZ),
          aZ = ZZ.parent(fZ),
          sZ = {
            v: fZ
          };
        return void 0 !== QZ && (sZ.value = QZ), void 0 !== aZ && (sZ.parent = aZ), sZ
      }))
    }

    function uZ(ZZ) {
      return ZZ.edges().map((fZ => {
        let QZ = ZZ.edge(fZ),
          aZ = {
            v: fZ.v,
            w: fZ.w
          };
        return void 0 !== fZ.name && (aZ.name = fZ.name), void 0 !== QZ && (aZ.value = QZ), aZ
      }))
    }

    function qZ(ZZ) {
      let fZ = new rZ(ZZ.options);
      return void 0 !== ZZ.value && fZ.setGraph(ZZ.value), ZZ.nodes.forEach((ZZ => {
        fZ.setNode(ZZ.v, ZZ.value), ZZ.parent && fZ.setParent(ZZ.v, ZZ.parent)
      })), ZZ.edges.forEach((ZZ => {
        fZ.setEdge({
          v: ZZ.v,
          w: ZZ.w,
          name: ZZ.name
        }, ZZ.value)
      })), fZ
    }
    yZ({}, {
      read: () => qZ,
      write: () => KZ
    });
    var zZ = {};
    yZ(zZ, {
      CycleException: () => MZ,
      bellmanFord: () => oZ,
      components: () => nZ,
      dijkstra: () => bZ,
      dijkstraAll: () => AZ,
      findCycles: () => SZ,
      floydWarshall: () => eZ,
      isAcyclic: () => dZ,
      postorder: () => HZ,
      preorder: () => PZ,
      prim: () => UZ,
      shortestPaths: () => kZ,
      tarjan: () => WZ,
      topsort: () => XZ
    });
    var hZ = () => 1;

    function oZ(ZZ, fZ, QZ, aZ) {
      return function(ZZ, fZ, QZ, aZ) {
        let sZ, GZ = {},
          pZ = 0,
          yZ = ZZ.nodes(),
          rZ = function(ZZ) {
            let fZ = GZ[ZZ.v],
              aZ = GZ[ZZ.w];
            if (!fZ || !aZ) return;
            let pZ = QZ(ZZ);
            fZ.distance + pZ < aZ.distance && (GZ[ZZ.w] = {
              distance: fZ.distance + pZ,
              predecessor: ZZ.v
            }, sZ = !0)
          },
          NZ = function() {
            yZ.forEach((function(ZZ) {
              aZ(ZZ).forEach((function(fZ) {
                let QZ = fZ.v === ZZ ? fZ.v : fZ.w,
                  aZ = QZ === fZ.v ? fZ.w : fZ.v;
                rZ({
                  v: QZ,
                  w: aZ
                })
              }))
            }))
          };
        yZ.forEach((function(ZZ) {
          let QZ = ZZ === fZ ? 0 : Number.POSITIVE_INFINITY;
          GZ[ZZ] = {
            distance: QZ,
            predecessor: ""
          }
        }));
        let gZ = yZ.length;
        for (let IZ = 1; IZ < gZ && (sZ = !1, pZ++, NZ(), sZ); IZ++);
        if (pZ === gZ - 1 && (sZ = !1, NZ(), sZ)) throw new Error("The graph contains a negative weight cycle");
        return GZ
      }(ZZ, String(fZ), QZ || hZ, aZ || function(fZ) {
        var QZ;
        return null != (QZ = ZZ.outEdges(fZ)) ? QZ : []
      })
    }

    function nZ(ZZ) {
      let fZ, QZ = {},
        aZ = [];

      function sZ(aZ) {
        var GZ, pZ;
        aZ in QZ || (QZ[aZ] = !0, fZ.push(aZ), null == (GZ = ZZ.successors(aZ)) || GZ.forEach(sZ), null == (pZ = ZZ.predecessors(aZ)) || pZ.forEach(sZ))
      }
      return ZZ.nodes().forEach((function(ZZ) {
        fZ = [], sZ(ZZ), fZ.length && aZ.push(fZ)
      })), aZ
    }
    var JZ = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((ZZ => ZZ.key))
        }
        has(ZZ) {
          return ZZ in this._keyIndices
        }
        priority(ZZ) {
          let fZ = this._keyIndices[ZZ];
          if (void 0 !== fZ) return this._arr[fZ].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(ZZ, fZ) {
          let QZ = this._keyIndices,
            aZ = String(ZZ);
          if (!(aZ in QZ)) {
            let ZZ = this._arr,
              sZ = ZZ.length;
            return QZ[aZ] = sZ, ZZ.push({
              key: aZ,
              priority: fZ
            }), this._decrease(sZ), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let ZZ = this._arr.pop();
          return delete this._keyIndices[ZZ.key], this._heapify(0), ZZ.key
        }
        decrease(ZZ, fZ) {
          let QZ = this._keyIndices[ZZ];
          if (void 0 === QZ) throw new Error(`Key not found: ${ZZ}`);
          let aZ = this._arr[QZ].priority;
          if (fZ > aZ) throw new Error(`New priority is greater than current priority. Key: ${ZZ} Old: ${aZ} New: ${fZ}`);
          this._arr[QZ].priority = fZ, this._decrease(QZ)
        }
        _heapify(ZZ) {
          let fZ = this._arr,
            QZ = 2 * ZZ,
            aZ = QZ + 1,
            sZ = ZZ;
          QZ < fZ.length && (sZ = fZ[QZ].priority < fZ[sZ].priority ? QZ : sZ, aZ < fZ.length && (sZ = fZ[aZ].priority < fZ[sZ].priority ? aZ : sZ), sZ !== ZZ && (this._swap(ZZ, sZ), this._heapify(sZ)))
        }
        _decrease(ZZ) {
          let fZ, QZ = this._arr,
            aZ = QZ[ZZ].priority;
          for (; 0 !== ZZ && (fZ = ZZ >> 1, !(QZ[fZ].priority < aZ));) this._swap(ZZ, fZ), ZZ = fZ
        }
        _swap(ZZ, fZ) {
          let QZ = this._arr,
            aZ = this._keyIndices,
            sZ = QZ[ZZ],
            GZ = QZ[fZ];
          QZ[ZZ] = GZ, QZ[fZ] = sZ, aZ[GZ.key] = ZZ, aZ[sZ.key] = fZ
        }
      },
      cZ = () => 1;

    function bZ(ZZ, fZ, QZ, aZ) {
      return function(ZZ, fZ, QZ, aZ) {
        let sZ, GZ, pZ = {},
          yZ = new JZ,
          rZ = function(ZZ) {
            let fZ = ZZ.v !== sZ ? ZZ.v : ZZ.w,
              aZ = pZ[fZ];
            if (!aZ) return;
            let rZ = QZ(ZZ),
              NZ = GZ.distance + rZ;
            if (rZ < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + ZZ + " Weight: " + rZ);
            NZ < aZ.distance && (aZ.distance = NZ, aZ.predecessor = sZ, yZ.decrease(fZ, NZ))
          };
        for (ZZ.nodes().forEach((function(ZZ) {
            let QZ = ZZ === fZ ? 0 : Number.POSITIVE_INFINITY;
            pZ[ZZ] = {
              distance: QZ,
              predecessor: ""
            }, yZ.add(ZZ, QZ)
          })); yZ.size() > 0;) {
          sZ = yZ.removeMin();
          let ZZ = pZ[sZ];
          if (!ZZ || ZZ.distance === Number.POSITIVE_INFINITY) break;
          GZ = ZZ, aZ(sZ).forEach(rZ)
        }
        return pZ
      }(ZZ, String(fZ), QZ || cZ, aZ || function(fZ) {
        var QZ;
        return null != (QZ = ZZ.outEdges(fZ)) ? QZ : []
      })
    }

    function AZ(ZZ, fZ, QZ) {
      return ZZ.nodes().reduce((function(aZ, sZ) {
        return aZ[sZ] = bZ(ZZ, sZ, fZ, QZ), aZ
      }), {})
    }

    function WZ(ZZ) {
      let fZ = 0,
        QZ = [],
        aZ = {},
        sZ = [];

      function GZ(pZ) {
        var yZ;
        let rZ = aZ[pZ] = {
          onStack: !0,
          lowlink: fZ,
          index: fZ++
        };
        if (QZ.push(pZ), null == (yZ = ZZ.successors(pZ)) || yZ.forEach((function(ZZ) {
            if (ZZ in aZ) {
              let fZ = aZ[ZZ];
              null != fZ && fZ.onStack && (rZ.lowlink = Math.min(rZ.lowlink, fZ.index))
            } else {
              GZ(ZZ);
              let fZ = aZ[ZZ];
              fZ && (rZ.lowlink = Math.min(rZ.lowlink, fZ.lowlink))
            }
          })), rZ.lowlink === rZ.index) {
          let ZZ, fZ = [];
          do {
            ZZ = QZ.pop();
            let sZ = aZ[ZZ];
            sZ && (sZ.onStack = !1), fZ.push(ZZ)
          } while (pZ !== ZZ);
          sZ.push(fZ)
        }
      }
      return ZZ.nodes().forEach((function(ZZ) {
        ZZ in aZ || GZ(ZZ)
      })), sZ
    }

    function SZ(ZZ) {
      return WZ(ZZ).filter((function(fZ) {
        var QZ;
        let aZ = fZ[0];
        return !!aZ && (fZ.length > 1 || 1 === fZ.length && (null != (QZ = ZZ.outEdges(aZ, aZ)) ? QZ : []).length > 0)
      }))
    }
    var LZ = () => 1;

    function eZ(ZZ, fZ, QZ) {
      return function(ZZ, fZ, QZ) {
        let aZ = {},
          sZ = ZZ.nodes();
        return sZ.forEach((function(ZZ) {
          let GZ = {};
          aZ[ZZ] = GZ, GZ[ZZ] = {
            distance: 0,
            predecessor: ""
          }, sZ.forEach((function(fZ) {
            ZZ !== fZ && (GZ[fZ] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), QZ(ZZ).forEach((function(QZ) {
            let aZ = QZ.v === ZZ ? QZ.w : QZ.v,
              sZ = fZ(QZ);
            GZ[aZ] = {
              distance: sZ,
              predecessor: ZZ
            }
          }))
        })), sZ.forEach((function(ZZ) {
          let fZ = aZ[ZZ];
          fZ && sZ.forEach((function(QZ) {
            let GZ = aZ[QZ];
            GZ && sZ.forEach((function(QZ) {
              let aZ = GZ[ZZ],
                sZ = fZ[QZ],
                pZ = GZ[QZ];
              if (aZ && sZ && pZ) {
                let ZZ = aZ.distance + sZ.distance;
                ZZ < pZ.distance && (pZ.distance = ZZ, pZ.predecessor = sZ.predecessor)
              }
            }))
          }))
        })), aZ
      }(ZZ, fZ || LZ, QZ || function(fZ) {
        var QZ;
        return null != (QZ = ZZ.outEdges(fZ)) ? QZ : []
      })
    }
    var MZ = class extends Error {
      constructor(ZZ) {
        super(ZZ), this.name = "CycleException"
      }
    };

    function XZ(ZZ) {
      let fZ = {},
        QZ = {},
        aZ = [];
      if (ZZ.sinks().forEach((function sZ(GZ) {
          var pZ;
          if (GZ in QZ) throw new MZ;
          GZ in fZ || (QZ[GZ] = !0, fZ[GZ] = !0, null == (pZ = ZZ.predecessors(GZ)) || pZ.forEach(sZ), delete QZ[GZ], aZ.push(GZ))
        })), Object.keys(fZ).length !== ZZ.nodeCount()) throw new MZ;
      return aZ
    }

    function dZ(ZZ) {
      try {
        XZ(ZZ)
      } catch (fZ) {
        if (fZ instanceof MZ) return !1;
        throw fZ
      }
      return !0
    }

    function EZ(ZZ, fZ, QZ, aZ, sZ) {
      Array.isArray(fZ) || (fZ = [fZ]);
      let GZ = fZ => {
          var QZ;
          return null != (QZ = ZZ.isDirected() ? ZZ.successors(fZ) : ZZ.neighbors(fZ)) ? QZ : []
        },
        pZ = {};
      return fZ.forEach((function(fZ) {
        if (!ZZ.hasNode(fZ)) throw new Error("Graph does not have node: " + fZ);
        sZ = tZ(ZZ, fZ, "post" === QZ, pZ, GZ, aZ, sZ)
      })), sZ
    }

    function tZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
      return fZ in aZ || (aZ[fZ] = !0, QZ || (pZ = GZ(pZ, fZ)), sZ(fZ).forEach((function(fZ) {
        pZ = tZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ)
      })), QZ && (pZ = GZ(pZ, fZ))), pZ
    }

    function iZ(ZZ, fZ, QZ) {
      return EZ(ZZ, fZ, QZ, (function(ZZ, fZ) {
        return ZZ.push(fZ), ZZ
      }), [])
    }

    function HZ(ZZ, fZ) {
      return iZ(ZZ, fZ, "post")
    }

    function PZ(ZZ, fZ) {
      return iZ(ZZ, fZ, "pre")
    }

    function UZ(ZZ, fZ) {
      var QZ;
      let aZ, sZ = new rZ,
        GZ = {},
        pZ = new JZ;

      function yZ(ZZ) {
        let QZ = ZZ.v === aZ ? ZZ.w : ZZ.v,
          sZ = pZ.priority(QZ);
        if (void 0 !== sZ) {
          let yZ = fZ(ZZ);
          yZ < sZ && (GZ[QZ] = aZ, pZ.decrease(QZ, yZ))
        }
      }
      if (0 === ZZ.nodeCount()) return sZ;
      ZZ.nodes().forEach((function(ZZ) {
        pZ.add(ZZ, Number.POSITIVE_INFINITY), sZ.setNode(ZZ)
      }));
      let NZ = ZZ.nodes()[0];
      void 0 !== NZ && pZ.decrease(NZ, 0);
      let gZ = !1;
      for (; pZ.size() > 0;) {
        if (aZ = pZ.removeMin(), aZ in GZ) sZ.setEdge(aZ, GZ[aZ]);
        else {
          if (gZ) throw new Error("Input graph is not connected: " + ZZ);
          gZ = !0
        }
        null == (QZ = ZZ.nodeEdges(aZ)) || QZ.forEach(yZ)
      }
      return sZ
    }

    function kZ(ZZ, fZ, QZ, aZ) {
      return function(ZZ, fZ, QZ, aZ) {
        if (void 0 === QZ) return bZ(ZZ, fZ, QZ, aZ);
        let sZ = !1,
          GZ = ZZ.nodes();
        for (let pZ = 0; pZ < GZ.length; pZ++) {
          let yZ = GZ[pZ];
          if (void 0 === yZ) continue;
          let rZ = aZ(yZ);
          for (let ZZ = 0; ZZ < rZ.length; ZZ++) {
            let fZ = rZ[ZZ];
            if (!fZ) continue;
            let aZ = fZ.v === yZ ? fZ.v : fZ.w;
            QZ({
              v: aZ,
              w: aZ === fZ.v ? fZ.w : fZ.v
            }) < 0 && (sZ = !0)
          }
          if (sZ) return oZ(ZZ, fZ, QZ, aZ)
        }
        return bZ(ZZ, fZ, QZ, aZ)
      }(ZZ, fZ, QZ, null != aZ ? aZ : fZ => {
        var QZ;
        return null != (QZ = ZZ.outEdges(fZ)) ? QZ : []
      })
    }
    var VZ = rZ;

    function DZ(ZZ, fZ, QZ, aZ) {
      let sZ = aZ;
      for (; ZZ.hasNode(sZ);) sZ = BZ(aZ);
      return QZ.dummy = fZ, ZZ.setNode(sZ, QZ), sZ
    }

    function YZ(ZZ) {
      let fZ = new VZ({
        multigraph: ZZ.isMultigraph()
      }).setGraph(ZZ.graph());
      return ZZ.nodes().forEach((QZ => {
        ZZ.children(QZ).length || fZ.setNode(QZ, ZZ.node(QZ))
      })), ZZ.edges().forEach((QZ => {
        fZ.setEdge(QZ, ZZ.edge(QZ))
      })), fZ
    }

    function OZ(ZZ, fZ) {
      let QZ, aZ, sZ = ZZ.x,
        GZ = ZZ.y,
        pZ = fZ.x - sZ,
        yZ = fZ.y - GZ,
        rZ = ZZ.width / 2,
        NZ = ZZ.height / 2;
      if (!pZ && !yZ) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(yZ) * rZ > Math.abs(pZ) * NZ ? (yZ < 0 && (NZ = -NZ), QZ = NZ * pZ / yZ, aZ = NZ) : (pZ < 0 && (rZ = -rZ), QZ = rZ, aZ = rZ * yZ / pZ), {
        x: sZ + QZ,
        y: GZ + aZ
      }
    }

    function FZ(ZZ) {
      let fZ = Zf(lZ(ZZ) + 1).map((() => []));
      return ZZ.nodes().forEach((QZ => {
        let aZ = ZZ.node(QZ),
          sZ = aZ.rank;
        void 0 !== sZ && (fZ[sZ] || (fZ[sZ] = []), fZ[sZ][aZ.order] = QZ)
      })), fZ
    }

    function TZ(ZZ, fZ, QZ, aZ) {
      let sZ = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (sZ.rank = QZ, sZ.order = aZ), DZ(ZZ, "border", sZ, fZ)
    }
    var RZ = 65535;

    function mZ(ZZ, fZ) {
      if (fZ.length > RZ) {
        let QZ = function(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RZ,
            QZ = [];
          for (let aZ = 0; aZ < ZZ.length; aZ += fZ) {
            let sZ = ZZ.slice(aZ, aZ + fZ);
            QZ.push(sZ)
          }
          return QZ
        }(fZ);
        return ZZ(...QZ.map((fZ => ZZ(...fZ))))
      }
      return ZZ(...fZ)
    }

    function lZ(ZZ) {
      let fZ = ZZ.nodes().map((fZ => {
        let QZ = ZZ.node(fZ).rank;
        return void 0 === QZ ? Number.MIN_VALUE : QZ
      }));
      return mZ(Math.max, fZ)
    }

    function xZ(ZZ, fZ) {
      let QZ = Date.now();
      try {
        return fZ()
      } finally {
        console.log(ZZ + " time: " + (Date.now() - QZ) + "ms")
      }
    }

    function wZ(ZZ, fZ) {
      return fZ()
    }
    var jZ = 0;

    function BZ(ZZ) {
      return ZZ + "" + ++jZ
    }

    function Zf(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == fZ && (fZ = ZZ, ZZ = 0);
      let aZ = ZZ => ZZ < fZ;
      QZ < 0 && (aZ = ZZ => fZ < ZZ);
      let sZ = [];
      for (let GZ = ZZ; aZ(GZ); GZ += QZ) sZ.push(GZ);
      return sZ
    }

    function ff(ZZ, fZ) {
      let QZ = {};
      for (let aZ of fZ) void 0 !== ZZ[aZ] && (QZ[aZ] = ZZ[aZ]);
      return QZ
    }

    function Qf(ZZ, fZ) {
      let QZ;
      return QZ = "string" == typeof fZ ? ZZ => ZZ[fZ] : fZ, Object.entries(ZZ).reduce(((ZZ, fZ) => {
        let [aZ, sZ] = fZ;
        return ZZ[aZ] = QZ(sZ, aZ), ZZ
      }), {})
    }
    var af = "\0";

    function sf(ZZ, fZ, QZ) {
      var aZ, sZ, GZ, pZ, yZ, rZ;
      if (!(ZZ && fZ && QZ && "edge" === fZ.dummy && "edge" === QZ.dummy && fZ.edgeObj && QZ.edgeObj && ZZ[fZ.edgeObj.v] && ZZ[QZ.edgeObj.v] && ZZ[fZ.edgeObj.w] && ZZ[QZ.edgeObj.w])) return 0;
      let NZ = !0;
      fZ.edgeObj.w === QZ.edgeObj.w && (NZ = !1);
      let gZ = NZ ? null != (sZ = null == (aZ = ZZ[fZ.edgeObj.v]) ? void 0 : aZ.rank) ? sZ : NaN : null != (pZ = null == (GZ = ZZ[fZ.edgeObj.w]) ? void 0 : GZ.rank) ? pZ : NaN,
        IZ = Object.entries(ZZ).find((ZZ => {
          var QZ, aZ;
          return (null == (QZ = ZZ[1].edgeObj) ? void 0 : QZ.v) === fZ.edgeObj.v && (null == (aZ = ZZ[1].edgeObj) ? void 0 : aZ.w) === fZ.edgeObj.w && ZZ[1].rank === gZ
        })),
        CZ = Object.entries(ZZ).find((ZZ => {
          var fZ, aZ;
          return (null == (fZ = ZZ[1].edgeObj) ? void 0 : fZ.v) === QZ.edgeObj.v && (null == (aZ = ZZ[1].edgeObj) ? void 0 : aZ.w) === QZ.edgeObj.w && ZZ[1].rank === gZ
        }));
      if (!IZ || !CZ) return 0;
      let KZ = null != (yZ = IZ[1].order) ? yZ : NaN,
        vZ = null != (rZ = CZ[1].order) ? rZ : NaN;
      return isNaN(KZ - vZ) ? 0 : KZ - vZ
    }
    var Gf = "3.1.1";

    function pf(ZZ) {
      ZZ._prev._next = ZZ._next, ZZ._next._prev = ZZ._prev, delete ZZ._next, delete ZZ._prev
    }

    function yf(ZZ, fZ) {
      if ("_next" !== ZZ && "_prev" !== ZZ) return fZ
    }
    var rf = class {
        constructor() {
          sZ(this, "_sentinel");
          let ZZ = {};
          ZZ._next = ZZ._prev = ZZ, this._sentinel = ZZ
        }
        dequeue() {
          let ZZ = this._sentinel,
            fZ = ZZ._prev;
          if (fZ !== ZZ) return pf(fZ), fZ
        }
        enqueue(ZZ) {
          let fZ = this._sentinel;
          ZZ._prev && ZZ._next && pf(ZZ), ZZ._next = fZ._next, fZ._next._prev = ZZ, fZ._next = ZZ, ZZ._prev = fZ
        }
        toString() {
          let ZZ = [],
            fZ = this._sentinel,
            QZ = fZ._prev;
          for (; QZ !== fZ;) ZZ.push(JSON.stringify(QZ, yf)), QZ = QZ._prev;
          return "[" + ZZ.join(", ") + "]"
        }
      },
      Nf = () => 1;

    function gf(ZZ, fZ) {
      if (ZZ.nodeCount() <= 1) return [];
      let QZ = function(ZZ, fZ) {
        let QZ = new VZ,
          aZ = 0,
          sZ = 0;
        ZZ.nodes().forEach((ZZ => {
          QZ.setNode(ZZ, {
            v: ZZ,
            in: 0,
            out: 0
          })
        })), ZZ.edges().forEach((ZZ => {
          let GZ = QZ.edge(ZZ.v, ZZ.w) || 0,
            pZ = fZ(ZZ),
            yZ = GZ + pZ;
          QZ.setEdge(ZZ.v, ZZ.w, yZ);
          let rZ = QZ.node(ZZ.v),
            NZ = QZ.node(ZZ.w);
          sZ = Math.max(sZ, rZ.out += pZ), aZ = Math.max(aZ, NZ.in += pZ)
        }));
        let GZ = function(ZZ) {
            let fZ = [];
            for (let QZ = 0; QZ < ZZ; QZ++) fZ.push(QZ);
            return fZ
          }(sZ + aZ + 3).map((() => new rf)),
          pZ = aZ + 1;
        return QZ.nodes().forEach((ZZ => {
          Cf(GZ, pZ, QZ.node(ZZ))
        })), {
          graph: QZ,
          buckets: GZ,
          zeroIdx: pZ
        }
      }(ZZ, fZ || Nf);
      return function(ZZ, fZ, QZ) {
        var aZ;
        let sZ, GZ = [],
          pZ = fZ[fZ.length - 1],
          yZ = fZ[0];
        for (; ZZ.nodeCount();) {
          for (; sZ = yZ.dequeue();) If(ZZ, fZ, QZ, sZ);
          for (; sZ = pZ.dequeue();) If(ZZ, fZ, QZ, sZ);
          if (ZZ.nodeCount())
            for (let pZ = fZ.length - 2; pZ > 0; --pZ)
              if (sZ = null == (aZ = fZ[pZ]) ? void 0 : aZ.dequeue(), sZ) {
                GZ = GZ.concat(If(ZZ, fZ, QZ, sZ, !0) || []);
                break
              }
        }
        return GZ
      }(QZ.graph, QZ.buckets, QZ.zeroIdx).flatMap((fZ => ZZ.outEdges(fZ.v, fZ.w) || []))
    }

    function If(ZZ, fZ, QZ, aZ, sZ) {
      let GZ = [],
        pZ = sZ ? GZ : void 0;
      return (ZZ.inEdges(aZ.v) || []).forEach((aZ => {
        let pZ = ZZ.edge(aZ),
          yZ = ZZ.node(aZ.v);
        sZ && GZ.push({
          v: aZ.v,
          w: aZ.w
        }), yZ.out -= pZ, Cf(fZ, QZ, yZ)
      })), (ZZ.outEdges(aZ.v) || []).forEach((aZ => {
        let sZ = ZZ.edge(aZ),
          GZ = aZ.w,
          pZ = ZZ.node(GZ);
        pZ.in -= sZ, Cf(fZ, QZ, pZ)
      })), ZZ.removeNode(aZ.v), pZ
    }

    function Cf(ZZ, fZ, QZ) {
      var aZ, sZ, GZ;
      QZ.out ? QZ.in ? null == (GZ = ZZ[QZ.out - QZ.in + fZ]) || GZ.enqueue(QZ) : null == (sZ = ZZ[ZZ.length - 1]) || sZ.enqueue(QZ) : null == (aZ = ZZ[0]) || aZ.enqueue(QZ)
    }

    function Kf(ZZ, fZ) {
      var QZ;
      ("greedy" === ZZ.graph().acyclicer ? gf(ZZ, (QZ = ZZ, ZZ => QZ.edge(ZZ).weight)) : function(ZZ, fZ) {
        let QZ = [],
          aZ = {},
          sZ = {};

        function GZ(fZ) {
          Object.hasOwn(sZ, fZ) || (sZ[fZ] = !0, aZ[fZ] = !0, ZZ.outEdges(fZ).forEach((ZZ => {
            Object.hasOwn(aZ, ZZ.w) ? QZ.push(ZZ) : GZ(ZZ.w)
          })), delete aZ[fZ])
        }

        function pZ(GZ) {
          var yZ;
          Object.hasOwn(sZ, GZ) || (sZ[GZ] = !0, aZ[GZ] = !0, null == (yZ = ZZ.outEdges(GZ)) || yZ.forEach((sZ => {
            var yZ, rZ;
            Object.hasOwn(aZ, sZ.w) || (null == (yZ = fZ.node(GZ)) ? void 0 : yZ.rank) > (null == (rZ = fZ.node(sZ.w)) ? void 0 : rZ.rank) && function(ZZ, fZ, QZ) {
              let aZ = new Set;

              function sZ(fZ) {
                var GZ;
                if (ZZ.sources().includes(fZ)) return !0;
                aZ.add(fZ);
                for (let pZ of null != (GZ = ZZ.inEdges(fZ)) ? GZ : [])
                  if ((pZ.v !== QZ.v || pZ.w !== QZ.w) && !aZ.has(pZ.v) && sZ(pZ.v)) return !0;
                return !1
              }
              return sZ(fZ)
            }(ZZ, sZ.w, sZ) ? QZ.push(sZ) : pZ(sZ.w)
          })), delete aZ[GZ])
        }
        let yZ = GZ;
        return fZ && "function" == typeof fZ.node && (yZ = pZ), ZZ.sources().forEach(yZ), ZZ.nodes().forEach(yZ), QZ
      }(ZZ, null != fZ ? fZ : null)).forEach((fZ => {
        let QZ = ZZ.edge(fZ);
        ZZ.removeEdge(fZ), QZ.forwardName = fZ.name, QZ.reversed = !0, ZZ.setEdge(fZ.w, fZ.v, QZ, BZ("rev"))
      }))
    }

    function vf(ZZ) {
      ZZ.graph().dummyChains = [], ZZ.edges().forEach((fZ => function(ZZ, fZ) {
        let QZ, aZ, sZ, GZ = fZ.v,
          pZ = ZZ.node(GZ).rank,
          yZ = fZ.w,
          rZ = ZZ.node(yZ).rank,
          NZ = fZ.name,
          gZ = ZZ.edge(fZ),
          IZ = gZ.labelRank;
        if (rZ === pZ + 1) return;
        for (ZZ.removeEdge(fZ), sZ = 0, ++pZ; pZ < rZ; ++sZ, ++pZ) gZ.points = [], aZ = {
          width: 0,
          height: 0,
          edgeLabel: gZ,
          edgeObj: fZ,
          rank: pZ
        }, QZ = DZ(ZZ, "edge", aZ, "_d"), pZ === IZ && (aZ.width = gZ.width, aZ.height = gZ.height, aZ.dummy = "edge-label", aZ.labelpos = gZ.labelpos), ZZ.setEdge(GZ, QZ, {
          weight: gZ.weight
        }, NZ), 0 === sZ && ZZ.graph().dummyChains.push(QZ), GZ = QZ;
        ZZ.setEdge(GZ, yZ, {
          weight: gZ.weight
        }, NZ)
      }(ZZ, fZ)))
    }

    function uf(ZZ) {
      let fZ = {};
      ZZ.sources().forEach((function QZ(aZ) {
        let sZ = ZZ.node(aZ);
        if (Object.hasOwn(fZ, aZ)) return sZ.rank;
        fZ[aZ] = !0;
        let GZ = ZZ.outEdges(aZ),
          pZ = GZ ? GZ.map((fZ => null == fZ ? Number.POSITIVE_INFINITY : QZ(fZ.w) - ZZ.edge(fZ).minlen)) : [],
          yZ = mZ(Math.min, pZ);
        return yZ === Number.POSITIVE_INFINITY && (yZ = 0), sZ.rank = yZ
      }))
    }

    function qf(ZZ, fZ) {
      return ZZ.node(fZ.w).rank - ZZ.node(fZ.v).rank - ZZ.edge(fZ).minlen
    }
    var zf = function(ZZ) {
      let fZ = new VZ({
          directed: !1
        }),
        QZ = ZZ.nodes();
      if (0 === QZ.length) throw new Error("Graph must have at least one node");
      let aZ, sZ, GZ = QZ[0],
        pZ = ZZ.nodeCount();
      for (fZ.setNode(GZ, {}); hf(fZ, ZZ) < pZ && (aZ = of(fZ, ZZ), aZ);) sZ = fZ.hasNode(aZ.v) ? qf(ZZ, aZ) : -qf(ZZ, aZ), nf(fZ, ZZ, sZ);
      return fZ
    };

    function hf(ZZ, fZ) {
      return ZZ.nodes().forEach((function QZ(aZ) {
        let sZ = fZ.nodeEdges(aZ);
        sZ && sZ.forEach((sZ => {
          let GZ = sZ.v,
            pZ = aZ === GZ ? sZ.w : GZ;
          !ZZ.hasNode(pZ) && !qf(fZ, sZ) && (ZZ.setNode(pZ, {}), ZZ.setEdge(aZ, pZ, {}), QZ(pZ))
        }))
      })), ZZ.nodeCount()
    }

    function of(ZZ, fZ) {
      return fZ.edges().reduce(((QZ, aZ) => {
        let sZ = Number.POSITIVE_INFINITY;
        return ZZ.hasNode(aZ.v) !== ZZ.hasNode(aZ.w) && (sZ = qf(fZ, aZ)), sZ < QZ[0] ? [sZ, aZ] : QZ
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function nf(ZZ, fZ, QZ) {
      ZZ.nodes().forEach((ZZ => fZ.node(ZZ).rank += QZ))
    }
    var {
      preorder: Jf,
      postorder: bf
    } = zZ, Af = Wf;

    function Wf(ZZ) {
      ZZ = function(ZZ) {
        let fZ = (new VZ).setGraph(ZZ.graph());
        return ZZ.nodes().forEach((QZ => fZ.setNode(QZ, ZZ.node(QZ)))), ZZ.edges().forEach((QZ => {
          let aZ = fZ.edge(QZ.v, QZ.w) || {
              weight: 0,
              minlen: 1
            },
            sZ = ZZ.edge(QZ);
          fZ.setEdge(QZ.v, QZ.w, {
            weight: aZ.weight + sZ.weight,
            minlen: Math.max(aZ.minlen, sZ.minlen)
          })
        })), fZ
      }(ZZ), uf(ZZ);
      let fZ, QZ, aZ = zf(ZZ);
      for (ef(aZ), Sf(aZ, ZZ); fZ = Xf(aZ);) QZ = df(aZ, ZZ, fZ), Ef(aZ, ZZ, fZ, QZ)
    }

    function Sf(ZZ, fZ) {
      let QZ = bf(ZZ, ZZ.nodes());
      QZ = QZ.slice(0, QZ.length - 1), QZ.forEach((QZ => function(ZZ, fZ, QZ) {
        let aZ = ZZ.node(QZ).parent,
          sZ = ZZ.edge(QZ, aZ);
        sZ.cutvalue = Lf(ZZ, fZ, QZ)
      }(ZZ, fZ, QZ)))
    }

    function Lf(ZZ, fZ, QZ) {
      let aZ = ZZ.node(QZ).parent,
        sZ = !0,
        GZ = fZ.edge(QZ, aZ),
        pZ = 0;
      GZ || (sZ = !1, GZ = fZ.edge(aZ, QZ)), pZ = GZ.weight;
      let yZ = fZ.nodeEdges(QZ);
      return yZ && yZ.forEach((GZ => {
        let yZ = GZ.v === QZ,
          rZ = yZ ? GZ.w : GZ.v;
        if (rZ !== aZ) {
          let aZ = yZ === sZ,
            NZ = fZ.edge(GZ).weight;
          if (pZ += aZ ? NZ : -NZ, function(ZZ, fZ, QZ) {
              return ZZ.hasEdge(fZ, QZ)
            }(ZZ, QZ, rZ)) {
            let fZ = ZZ.edge(QZ, rZ).cutvalue;
            pZ += aZ ? -fZ : fZ
          }
        }
      })), pZ
    }

    function ef(ZZ, fZ) {
      arguments.length < 2 && (fZ = ZZ.nodes()[0]), Mf(ZZ, {}, 1, fZ)
    }

    function Mf(ZZ, fZ, QZ, aZ, sZ) {
      let GZ = QZ,
        pZ = ZZ.node(aZ);
      fZ[aZ] = !0;
      let yZ = ZZ.neighbors(aZ);
      return yZ && yZ.forEach((sZ => {
        Object.hasOwn(fZ, sZ) || (QZ = Mf(ZZ, fZ, QZ, sZ, aZ))
      })), pZ.low = GZ, pZ.lim = QZ++, sZ ? pZ.parent = sZ : delete pZ.parent, QZ
    }

    function Xf(ZZ) {
      return ZZ.edges().find((fZ => ZZ.edge(fZ).cutvalue < 0))
    }

    function df(ZZ, fZ, QZ) {
      let aZ = QZ.v,
        sZ = QZ.w;
      fZ.hasEdge(aZ, sZ) || (aZ = QZ.w, sZ = QZ.v);
      let GZ = ZZ.node(aZ),
        pZ = ZZ.node(sZ),
        yZ = GZ,
        rZ = !1;
      return GZ.lim > pZ.lim && (yZ = pZ, rZ = !0), fZ.edges().filter((fZ => rZ === tf(ZZ, ZZ.node(fZ.v), yZ) && rZ !== tf(ZZ, ZZ.node(fZ.w), yZ))).reduce(((ZZ, QZ) => qf(fZ, QZ) < qf(fZ, ZZ) ? QZ : ZZ))
    }

    function Ef(ZZ, fZ, QZ, aZ) {
      let sZ = QZ.v,
        GZ = QZ.w;
      ZZ.removeEdge(sZ, GZ), ZZ.setEdge(aZ.v, aZ.w, {}), ef(ZZ), Sf(ZZ, fZ),
        function(ZZ, fZ) {
          let QZ = ZZ.nodes().find((fZ => !ZZ.node(fZ).parent));
          if (!QZ) return;
          let aZ = Jf(ZZ, [QZ]);
          aZ = aZ.slice(1), aZ.forEach((QZ => {
            let aZ = ZZ.node(QZ).parent,
              sZ = fZ.edge(QZ, aZ),
              GZ = !1;
            sZ || (sZ = fZ.edge(aZ, QZ), GZ = !0), fZ.node(QZ).rank = fZ.node(aZ).rank + (GZ ? sZ.minlen : -sZ.minlen)
          }))
        }(ZZ, fZ)
    }

    function tf(ZZ, fZ, QZ) {
      return QZ.low <= fZ.lim && fZ.lim <= QZ.lim
    }
    Wf.initLowLimValues = ef, Wf.initCutValues = Sf, Wf.calcCutValue = Lf, Wf.leaveEdge = Xf, Wf.enterEdge = df, Wf.exchangeEdges = Ef;
    var Hf = function(ZZ) {
      let fZ = ZZ.graph().ranker;
      if ("function" == typeof fZ) return fZ(ZZ);
      switch (fZ) {
        case "network-simplex":
        default:
          Uf(ZZ);
          break;
        case "tight-tree":
          ! function(ZZ) {
            uf(ZZ), zf(ZZ)
          }(ZZ);
          break;
        case "longest-path":
          Pf(ZZ);
        case "none":
      }
    };
    var Pf = uf;

    function Uf(ZZ) {
      Af(ZZ)
    }
    var kf = function(ZZ) {
      let fZ = function(ZZ) {
          let fZ = {},
            QZ = 0;

          function aZ(sZ) {
            let GZ = QZ;
            ZZ.children(sZ).forEach(aZ), fZ[sZ] = {
              low: GZ,
              lim: QZ++
            }
          }
          return ZZ.children(af).forEach(aZ), fZ
        }(ZZ),
        QZ = ZZ.graph();
      if (!Array.isArray(QZ.dummyChains)) return;
      QZ.dummyChains.forEach((QZ => {
        let aZ = ZZ.node(QZ),
          sZ = aZ.edgeObj,
          GZ = function(ZZ, fZ, QZ, aZ) {
            let sZ, GZ = [],
              pZ = [],
              yZ = Math.min(fZ[QZ].low, fZ[aZ].low),
              rZ = Math.max(fZ[QZ].lim, fZ[aZ].lim);
            sZ = QZ;
            do {
              sZ = ZZ.parent(sZ), GZ.push(sZ)
            } while (sZ && (fZ[sZ].low > yZ || rZ > fZ[sZ].lim));
            let NZ = sZ,
              gZ = aZ;
            for (;
              (gZ = ZZ.parent(gZ)) !== NZ;) pZ.push(gZ);
            return {
              path: GZ.concat(pZ.reverse()),
              lca: NZ
            }
          }(ZZ, fZ, sZ.v, sZ.w),
          pZ = GZ.path,
          yZ = GZ.lca,
          rZ = 0,
          NZ = pZ[rZ],
          gZ = !0;
        for (; QZ !== sZ.w;) {
          if (aZ = ZZ.node(QZ), gZ) {
            for (;
              (NZ = pZ[rZ]) !== yZ && ZZ.node(NZ).maxRank < aZ.rank;) rZ++;
            NZ === yZ && (gZ = !1)
          }
          if (!gZ) {
            for (; rZ < pZ.length - 1 && ZZ.node(pZ[rZ + 1]).minRank <= aZ.rank;) rZ++;
            NZ = pZ[rZ]
          }
          void 0 !== NZ && ZZ.setParent(QZ, NZ), QZ = ZZ.successors(QZ)[0]
        }
      }))
    };

    function Vf(ZZ) {
      let fZ = DZ(ZZ, "root", {}, "_root"),
        QZ = function(ZZ) {
          let fZ = {};

          function QZ(aZ, sZ) {
            let GZ = ZZ.children(aZ);
            GZ && GZ.length && GZ.forEach((ZZ => QZ(ZZ, sZ + 1))), fZ[aZ] = sZ
          }
          return ZZ.children(af).forEach((ZZ => QZ(ZZ, 1))), fZ
        }(ZZ),
        aZ = Object.values(QZ),
        sZ = mZ(Math.max, aZ) - 1,
        GZ = 2 * sZ + 1;
      ZZ.graph().nestingRoot = fZ, ZZ.edges().forEach((fZ => ZZ.edge(fZ).minlen *= GZ));
      let pZ = function(ZZ) {
        return ZZ.edges().reduce(((fZ, QZ) => fZ + ZZ.edge(QZ).weight), 0)
      }(ZZ) + 1;
      ZZ.children(af).forEach((aZ => {
        Df(ZZ, fZ, GZ, pZ, sZ, QZ, aZ)
      })), ZZ.graph().nodeRankFactor = GZ
    }

    function Df(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
      var yZ;
      let rZ = ZZ.children(pZ);
      if (!rZ.length) return void(pZ !== fZ && ZZ.setEdge(fZ, pZ, {
        weight: 0,
        minlen: QZ
      }));
      let NZ = TZ(ZZ, "_bt"),
        gZ = TZ(ZZ, "_bb"),
        IZ = ZZ.node(pZ);
      ZZ.setParent(NZ, pZ), IZ.borderTop = NZ, ZZ.setParent(gZ, pZ), IZ.borderBottom = gZ, rZ.forEach((yZ => {
        var rZ;
        Df(ZZ, fZ, QZ, aZ, sZ, GZ, yZ);
        let IZ = ZZ.node(yZ),
          CZ = IZ.borderTop ? IZ.borderTop : yZ,
          KZ = IZ.borderBottom ? IZ.borderBottom : yZ,
          vZ = IZ.borderTop ? aZ : 2 * aZ,
          uZ = CZ !== KZ ? 1 : sZ - (null != (rZ = GZ[pZ]) ? rZ : 0) + 1;
        ZZ.setEdge(NZ, CZ, {
          weight: vZ,
          minlen: uZ,
          nestingEdge: !0
        }), ZZ.setEdge(KZ, gZ, {
          weight: vZ,
          minlen: uZ,
          nestingEdge: !0
        })
      })), ZZ.parent(pZ) || ZZ.setEdge(fZ, NZ, {
        weight: 0,
        minlen: sZ + (null != (yZ = GZ[pZ]) ? yZ : 0)
      })
    }
    var Yf = function(ZZ) {
      ZZ.children(af).forEach((function fZ(QZ) {
        let aZ = ZZ.children(QZ),
          sZ = ZZ.node(QZ);
        if (aZ.length && aZ.forEach(fZ), sZ && Object.hasOwn(sZ, "minRank")) {
          sZ.borderLeft = [], sZ.borderRight = [];
          for (let fZ = sZ.minRank, aZ = sZ.maxRank + 1; fZ < aZ; ++fZ) Of(ZZ, "borderLeft", "_bl", QZ, sZ, fZ), Of(ZZ, "borderRight", "_br", QZ, sZ, fZ)
        }
      }))
    };

    function Of(ZZ, fZ, QZ, aZ, sZ, GZ) {
      let pZ = {
          width: 0,
          height: 0,
          rank: GZ,
          borderType: fZ
        },
        yZ = sZ[fZ][GZ - 1],
        rZ = DZ(ZZ, "border", pZ, QZ);
      sZ[fZ][GZ] = rZ, ZZ.setParent(rZ, aZ), yZ && ZZ.setEdge(yZ, rZ, {
        weight: 1
      })
    }

    function Ff(ZZ) {
      var fZ;
      let QZ = null == (fZ = ZZ.graph().rankdir) ? void 0 : fZ.toLowerCase();
      ("bt" === QZ || "rl" === QZ) && function(ZZ) {
        ZZ.nodes().forEach((fZ => mf(ZZ.node(fZ)))), ZZ.edges().forEach((fZ => {
          var QZ;
          let aZ = ZZ.edge(fZ);
          null == (QZ = aZ.points) || QZ.forEach(mf), Object.hasOwn(aZ, "y") && mf(aZ)
        }))
      }(ZZ), ("lr" === QZ || "rl" === QZ) && (function(ZZ) {
        ZZ.nodes().forEach((fZ => lf(ZZ.node(fZ)))), ZZ.edges().forEach((fZ => {
          var QZ;
          let aZ = ZZ.edge(fZ);
          null == (QZ = aZ.points) || QZ.forEach(lf), Object.hasOwn(aZ, "x") && lf(aZ)
        }))
      }(ZZ), Tf(ZZ))
    }

    function Tf(ZZ) {
      ZZ.nodes().forEach((fZ => Rf(ZZ.node(fZ)))), ZZ.edges().forEach((fZ => Rf(ZZ.edge(fZ))))
    }

    function Rf(ZZ) {
      let fZ = ZZ.width;
      ZZ.width = ZZ.height, ZZ.height = fZ
    }

    function mf(ZZ) {
      ZZ.y = -ZZ.y
    }

    function lf(ZZ) {
      let fZ = ZZ.x;
      ZZ.x = ZZ.y, ZZ.y = fZ
    }

    function xf(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        QZ = {},
        aZ = ZZ.nodes().filter((fZ => !ZZ.children(fZ).length)),
        sZ = aZ.map((fZ => ZZ.node(fZ).rank)),
        GZ = Zf(mZ(Math.max, sZ) + 1).map((() => []));
      return aZ.sort(((fZ, QZ) => ZZ.node(fZ).rank - ZZ.node(QZ).rank)).forEach((function aZ(sZ) {
        if (QZ[sZ]) return;
        QZ[sZ] = !0;
        let pZ = ZZ.node(sZ);
        GZ[pZ.rank].push(sZ);
        let yZ = ZZ.successors(sZ);
        yZ && [...yZ].sort(((QZ, aZ) => function(QZ, aZ) {
          let sZ = ZZ.node(QZ),
            GZ = ZZ.node(aZ);
          return sf(fZ, sZ, GZ)
        }(QZ, aZ))).forEach(aZ)
      })), GZ
    }

    function wf(ZZ, fZ) {
      let QZ = 0;
      for (let aZ = 1; aZ < fZ.length; ++aZ) QZ += jf(ZZ, fZ[aZ - 1], fZ[aZ]);
      return QZ
    }

    function jf(ZZ, fZ, QZ) {
      let aZ = function(ZZ, fZ) {
          return ZZ.reduce(((ZZ, QZ, aZ) => (ZZ[QZ] = fZ[aZ], ZZ)), {})
        }(QZ, QZ.map(((ZZ, fZ) => fZ))),
        sZ = fZ.flatMap((fZ => {
          let QZ = ZZ.outEdges(fZ);
          return QZ ? QZ.map((fZ => ({
            pos: aZ[fZ.w],
            weight: ZZ.edge(fZ).weight
          }))).sort(((ZZ, fZ) => ZZ.pos - fZ.pos)) : []
        })),
        GZ = 1;
      for (; GZ < QZ.length;) GZ <<= 1;
      let pZ = 2 * GZ - 1;
      GZ -= 1;
      let yZ = new Array(pZ).fill(0),
        rZ = 0;
      return sZ.forEach((ZZ => {
        let fZ = ZZ.pos + GZ;
        yZ[fZ] += ZZ.weight;
        let QZ = 0;
        for (; fZ > 0;) fZ % 2 && (QZ += yZ[fZ + 1]), fZ = fZ - 1 >> 1, yZ[fZ] += ZZ.weight;
        rZ += ZZ.weight * QZ
      })), rZ
    }

    function Bf(ZZ, fZ) {
      let QZ = {};
      return ZZ.forEach(((ZZ, fZ) => {
          let aZ = {
            indegree: 0,
            in: [],
            out: [],
            vs: [ZZ.v],
            i: fZ
          };
          void 0 !== ZZ.barycenter && (aZ.barycenter = ZZ.barycenter, aZ.weight = ZZ.weight), QZ[ZZ.v] = aZ
        })), fZ.edges().forEach((ZZ => {
          let fZ = QZ[ZZ.v],
            aZ = QZ[ZZ.w];
          void 0 !== fZ && void 0 !== aZ && (aZ.indegree++, fZ.out.push(aZ))
        })),
        function(ZZ) {
          let fZ = [];

          function QZ(ZZ) {
            return fZ => {
              fZ.merged || (void 0 === fZ.barycenter || void 0 === ZZ.barycenter || fZ.barycenter >= ZZ.barycenter) && function(ZZ, fZ) {
                let QZ = 0,
                  aZ = 0;
                ZZ.weight && (QZ += ZZ.barycenter * ZZ.weight, aZ += ZZ.weight), fZ.weight && (QZ += fZ.barycenter * fZ.weight, aZ += fZ.weight), ZZ.vs = fZ.vs.concat(ZZ.vs), ZZ.barycenter = QZ / aZ, ZZ.weight = aZ, ZZ.i = Math.min(fZ.i, ZZ.i), fZ.merged = !0
              }(ZZ, fZ)
            }
          }

          function aZ(fZ) {
            return QZ => {
              QZ.in.push(fZ), 0 === --QZ.indegree && ZZ.push(QZ)
            }
          }
          for (; ZZ.length;) {
            let sZ = ZZ.pop();
            fZ.push(sZ), sZ.in.reverse().forEach(QZ(sZ)), sZ.out.forEach(aZ(sZ))
          }
          return fZ.filter((ZZ => !ZZ.merged)).map((ZZ => ff(ZZ, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(QZ).filter((ZZ => !ZZ.indegree)))
    }

    function ZQ(ZZ, fZ, QZ, aZ, sZ) {
      let GZ = {},
        pZ = null,
        yZ = null,
        rZ = sZ;
      "boolean" == typeof fZ ? (rZ = fZ, GZ = {}) : fZ && (GZ = fZ, pZ = null != QZ ? QZ : null, yZ = null != aZ ? aZ : null);
      let NZ = function(ZZ, fZ) {
          let QZ = {
            lhs: [],
            rhs: []
          };
          return ZZ.forEach((ZZ => {
            fZ(ZZ) ? QZ.lhs.push(ZZ) : QZ.rhs.push(ZZ)
          })), QZ
        }(ZZ, (ZZ => Object.hasOwn(ZZ, "barycenter"))),
        gZ = NZ.lhs,
        IZ = NZ.rhs.sort(((ZZ, fZ) => fZ.i - ZZ.i)),
        CZ = [],
        KZ = 0,
        vZ = 0,
        uZ = 0;
      gZ.sort(function(ZZ, fZ, QZ) {
        return (aZ, sZ) => {
          if (aZ.barycenter < sZ.barycenter) return -1;
          if (aZ.barycenter > sZ.barycenter) return 1;
          if (ZZ && ("string" == typeof aZ.vs[0] || "string" == typeof sZ.vs[0])) {
            let QZ = ZZ.node(aZ.vs[0]),
              GZ = ZZ.node(sZ.vs[0]),
              pZ = sf(fZ, QZ, GZ);
            if (0 !== pZ) return pZ
          }
          return QZ ? sZ.i - aZ.i : aZ.i - sZ.i
        }
      }(yZ, pZ, !!rZ));
      for (let [zZ, hZ] of Object.entries(GZ)) {
        let ZZ = gZ.findIndex((ZZ => ZZ.vs[0] === zZ));
        gZ.splice(ZZ + 1, 0, hZ)
      }
      uZ = fQ(CZ, IZ, uZ), gZ.forEach((ZZ => {
        uZ += ZZ.vs.length, CZ.push(ZZ.vs), KZ += ZZ.barycenter * ZZ.weight, vZ += ZZ.weight, uZ = fQ(CZ, IZ, uZ)
      }));
      let qZ = {
        vs: CZ.flat(1)
      };
      return vZ && (qZ.barycenter = KZ / vZ, qZ.weight = vZ), qZ
    }

    function fQ(ZZ, fZ, QZ) {
      let aZ;
      for (; fZ.length && (aZ = fZ[fZ.length - 1]).i <= QZ;) fZ.pop(), ZZ.push(aZ.vs), QZ++;
      return QZ
    }

    function QQ(ZZ, fZ, QZ, aZ, sZ) {
      var GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ;
      let qZ = null,
        zZ = sZ;
      "boolean" == typeof aZ ? (zZ = aZ, qZ = null) : void 0 !== aZ && (qZ = aZ);
      let hZ = ZZ.children(fZ),
        oZ = ZZ.node(fZ),
        nZ = oZ ? oZ.borderLeft : void 0,
        JZ = oZ ? oZ.borderRight : void 0,
        cZ = {};
      nZ && (hZ = hZ.filter((ZZ => ZZ !== nZ && ZZ !== JZ)));
      let bZ = function(ZZ) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((fZ => {
          let QZ = ZZ.inEdges(fZ);
          if (!QZ || !QZ.length) return {
            v: fZ
          };
          {
            let aZ = QZ.reduce(((fZ, QZ) => {
              let aZ = ZZ.edge(QZ),
                sZ = ZZ.node(QZ.v);
              return {
                sum: fZ.sum + aZ.weight * sZ.order,
                weight: fZ.weight + aZ.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: fZ,
              barycenter: aZ.sum / aZ.weight,
              weight: aZ.weight
            }
          }
        }))
      }(ZZ, hZ);
      bZ.forEach((fZ => {
        if (ZZ.children(fZ.v).length) {
          let {
            result: aZ
          } = QQ(ZZ, fZ.v, QZ, qZ, zZ);
          cZ[fZ.v] = aZ, Object.hasOwn(aZ, "barycenter") && function(ZZ, fZ) {
            void 0 !== ZZ.barycenter ? (ZZ.barycenter = (ZZ.barycenter * ZZ.weight + fZ.barycenter * fZ.weight) / (ZZ.weight + fZ.weight), ZZ.weight += fZ.weight) : (ZZ.barycenter = fZ.barycenter, ZZ.weight = fZ.weight)
          }(fZ, aZ)
        }
      }));
      let AZ = Bf(bZ, QZ);
      ! function(ZZ, fZ) {
        ZZ.forEach((ZZ => {
          ZZ.vs = ZZ.vs.flatMap((ZZ => fZ[ZZ] ? fZ[ZZ].vs : ZZ))
        }))
      }(AZ, cZ);
      let WZ = {},
        SZ = !1;
      for (let eZ = 0; eZ < AZ.length; eZ++)
        for (let fZ = eZ + 1; fZ < AZ.length; fZ++)
          if (AZ[eZ] && AZ[fZ] && null != (GZ = AZ[eZ]) && GZ.barycenter && null != (pZ = AZ[fZ]) && pZ.barycenter && (null == (yZ = AZ[eZ]) ? void 0 : yZ.barycenter) === AZ[fZ].barycenter) {
            let QZ = null != (NZ = null == (rZ = AZ[eZ]) ? void 0 : rZ.vs[0]) ? NZ : "",
              aZ = null != (IZ = null == (gZ = AZ[fZ]) ? void 0 : gZ.vs[0]) ? IZ : "",
              sZ = ZZ.node(QZ),
              GZ = ZZ.node(aZ);
            if ("edge" === sZ.dummy && "edge" === GZ.dummy && (null == (CZ = sZ.edgeObj) ? void 0 : CZ.v) === (null == (KZ = GZ.edgeObj) ? void 0 : KZ.v) && (null == (vZ = sZ.edgeObj) ? void 0 : vZ.w) === (null == (uZ = GZ.edgeObj) ? void 0 : uZ.w)) {
              if (sZ.edgeLabel.reversed) {
                WZ[aZ] = AZ[eZ], AZ.splice(eZ, 1), eZ--;
                break
              }
              WZ[QZ] = AZ[fZ], AZ.splice(fZ, 1), fZ--
            } else SZ = !0
          } let LZ = ZQ(AZ, WZ, qZ, ZZ, zZ);
      if (nZ && JZ) {
        LZ.vs = [nZ, LZ.vs, JZ].flat(1);
        let fZ = ZZ.predecessors(nZ);
        if (fZ && fZ.length) {
          let QZ = ZZ.node(fZ[0]),
            aZ = ZZ.predecessors(JZ),
            sZ = ZZ.node(aZ[0]);
          Object.hasOwn(LZ, "barycenter") || (LZ.barycenter = 0, LZ.weight = 0), LZ.barycenter = (LZ.barycenter * LZ.weight + QZ.order + sZ.order) / (LZ.weight + 2), LZ.weight += 2
        }
      }
      return Object.defineProperty(LZ, "result", {
        value: LZ,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(LZ, "usedBias", {
        value: SZ,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), LZ
    }

    function aQ(ZZ, fZ, QZ, aZ) {
      aZ || (aZ = ZZ.nodes());
      let sZ = function(ZZ) {
          let fZ;
          for (; ZZ.hasNode(fZ = BZ("_root")););
          return fZ
        }(ZZ),
        GZ = new VZ({
          compound: !0
        }).setGraph({
          root: sZ
        }).setDefaultNodeLabel((fZ => ZZ.node(fZ)));
      return aZ.forEach((aZ => {
        let pZ = ZZ.node(aZ),
          yZ = ZZ.parent(aZ);
        if (pZ.rank === fZ || pZ.minRank <= fZ && fZ <= pZ.maxRank) {
          GZ.setNode(aZ), GZ.setParent(aZ, yZ || sZ);
          let rZ = ZZ[QZ](aZ);
          rZ && rZ.forEach((fZ => {
            let QZ = fZ.v === aZ ? fZ.w : fZ.v,
              sZ = GZ.edge(QZ, aZ),
              pZ = void 0 !== sZ ? sZ.weight : 0;
            GZ.setEdge(QZ, aZ, {
              weight: ZZ.edge(fZ).weight + pZ
            })
          })), Object.hasOwn(pZ, "minRank") && GZ.setNode(aZ, {
            borderLeft: pZ.borderLeft[fZ],
            borderRight: pZ.borderRight[fZ]
          })
        }
      })), GZ
    }

    function sQ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof fZ.customOrder) return void fZ.customOrder(ZZ, sQ);
      let aZ = lZ(ZZ),
        sZ = GQ(ZZ, Zf(1, aZ + 1), "inEdges"),
        GZ = GQ(ZZ, Zf(aZ - 1, -1, -1), "outEdges"),
        pZ = xf(ZZ, QZ);
      if (yQ(ZZ, pZ), fZ.disableOptimalOrderHeuristic) return;
      let yZ, rZ = Number.POSITIVE_INFINITY,
        NZ = fZ.constraints || [];
      for (let gZ = 0, IZ = 0; IZ < 4; ++gZ, ++IZ) {
        pQ(gZ % 2 ? sZ : GZ, gZ % 4 >= 2, NZ, QZ), pZ = FZ(ZZ);
        let fZ = wf(ZZ, pZ);
        fZ < rZ ? (IZ = 0, yZ = Object.assign({}, pZ), rZ = fZ) : fZ === rZ && (yZ = structuredClone(pZ))
      }
      yQ(ZZ, yZ)
    }

    function GQ(ZZ, fZ, QZ) {
      let aZ = new Map,
        sZ = (ZZ, fZ) => {
          aZ.has(ZZ) || aZ.set(ZZ, []), aZ.get(ZZ).push(fZ)
        };
      for (let GZ of ZZ.nodes()) {
        let fZ = ZZ.node(GZ);
        if ("number" == typeof fZ.rank && sZ(fZ.rank, GZ), "number" == typeof fZ.minRank && "number" == typeof fZ.maxRank)
          for (let ZZ = fZ.minRank; ZZ <= fZ.maxRank; ZZ++) ZZ !== fZ.rank && sZ(ZZ, GZ)
      }
      return fZ.map((function(fZ) {
        return aQ(ZZ, fZ, QZ, aZ.get(fZ) || [])
      }))
    }

    function pQ(ZZ, fZ, QZ, aZ) {
      let sZ = !0,
        GZ = new VZ;
      ZZ.forEach((function(ZZ) {
        QZ.forEach((ZZ => GZ.setEdge(ZZ.left, ZZ.right)));
        let pZ = ZZ.graph().root,
          {
            result: yZ,
            usedBias: rZ
          } = QQ(ZZ, pZ, GZ, aZ, sZ);
        fZ && rZ && (sZ = !sZ), yZ.vs.forEach(((fZ, QZ) => ZZ.node(fZ).order = QZ)),
          function(ZZ, fZ, QZ) {
            let aZ, sZ = {};
            QZ.forEach((QZ => {
              let GZ, pZ, yZ = ZZ.parent(QZ);
              for (; yZ;) {
                if (GZ = ZZ.parent(yZ), GZ ? (pZ = sZ[GZ], sZ[GZ] = yZ) : (pZ = aZ, aZ = yZ), pZ && pZ !== yZ) return void fZ.setEdge(pZ, yZ);
                yZ = GZ
              }
            }))
          }(ZZ, GZ, yZ.vs)
      }))
    }

    function yQ(ZZ, fZ) {
      Object.values(fZ).forEach((fZ => fZ.forEach(((fZ, QZ) => ZZ.node(fZ).order = QZ))))
    }

    function rQ(ZZ, fZ, QZ) {
      if (fZ > QZ) {
        let ZZ = fZ;
        fZ = QZ, QZ = ZZ
      }
      let aZ = ZZ[fZ];
      aZ || (ZZ[fZ] = aZ = {}), aZ[QZ] = !0
    }

    function NQ(ZZ, fZ, QZ) {
      if (fZ > QZ) {
        let ZZ = fZ;
        fZ = QZ, QZ = ZZ
      }
      let aZ = ZZ[fZ];
      return void 0 !== aZ && Object.hasOwn(aZ, QZ)
    }

    function gQ(ZZ, fZ, QZ, aZ) {
      let sZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        GZ = {},
        pZ = function(ZZ, fZ, QZ, aZ) {
          let sZ = new VZ,
            GZ = ZZ.graph(),
            pZ = function(ZZ, fZ, QZ) {
              return (aZ, sZ, GZ) => {
                let pZ, yZ = aZ.node(sZ),
                  rZ = aZ.node(GZ),
                  NZ = 0;
                if (NZ += yZ.width / 2, Object.hasOwn(yZ, "labelpos")) switch (yZ.labelpos.toLowerCase()) {
                  case "l":
                    pZ = -yZ.width / 2;
                    break;
                  case "r":
                    pZ = yZ.width / 2
                }
                if (pZ && (NZ += QZ ? pZ : -pZ), pZ = void 0, NZ += (yZ.dummy ? fZ : ZZ) / 2, NZ += (rZ.dummy ? fZ : ZZ) / 2, NZ += rZ.width / 2, Object.hasOwn(rZ, "labelpos")) switch (rZ.labelpos.toLowerCase()) {
                  case "l":
                    pZ = rZ.width / 2;
                    break;
                  case "r":
                    pZ = -rZ.width / 2
                }
                return pZ && (NZ += QZ ? pZ : -pZ), NZ
              }
            }(GZ.nodesep, GZ.edgesep, aZ);
          return fZ.forEach((fZ => {
            let aZ;
            fZ.forEach((fZ => {
              let GZ = QZ[fZ];
              if (void 0 !== GZ) {
                if (sZ.setNode(GZ), void 0 !== aZ) {
                  let yZ = QZ[aZ];
                  if (void 0 !== yZ) {
                    let QZ = sZ.edge(yZ, GZ);
                    sZ.setEdge(yZ, GZ, Math.max(pZ(ZZ, fZ, aZ), QZ || 0))
                  }
                }
                aZ = fZ
              }
            }))
          })), sZ
        }(ZZ, fZ, QZ, sZ),
        yZ = sZ ? "borderLeft" : "borderRight";

      function rZ(ZZ, fZ) {
        let QZ = pZ.nodes().slice(),
          aZ = {},
          sZ = QZ.pop();
        for (; sZ;) {
          if (aZ[sZ]) ZZ(sZ);
          else {
            aZ[sZ] = !0, QZ.push(sZ);
            for (let ZZ of fZ(sZ)) QZ.push(ZZ)
          }
          sZ = QZ.pop()
        }
      }
      return rZ((function(ZZ) {
        let fZ = pZ.inEdges(ZZ);
        GZ[ZZ] = fZ ? fZ.reduce(((ZZ, fZ) => {
          var QZ;
          let aZ = null != (QZ = GZ[fZ.v]) ? QZ : 0,
            sZ = pZ.edge(fZ);
          return Math.max(ZZ, aZ + (void 0 !== sZ ? sZ : 0))
        }), 0) : 0
      }), (function(ZZ) {
        return pZ.predecessors(ZZ) || []
      })), rZ((function(fZ) {
        let QZ = pZ.outEdges(fZ),
          aZ = Number.POSITIVE_INFINITY;
        QZ && (aZ = QZ.reduce(((ZZ, fZ) => {
          let QZ = GZ[fZ.w],
            aZ = pZ.edge(fZ);
          return Math.min(ZZ, (void 0 !== QZ ? QZ : 0) - (void 0 !== aZ ? aZ : 0))
        }), Number.POSITIVE_INFINITY));
        let sZ = ZZ.node(fZ);
        aZ !== Number.POSITIVE_INFINITY && sZ.borderType !== yZ && (GZ[fZ] = Math.max(void 0 !== GZ[fZ] ? GZ[fZ] : 0, aZ))
      }), (function(ZZ) {
        return pZ.successors(ZZ) || []
      })), Object.keys(aZ).forEach((ZZ => {
        var fZ;
        let aZ = QZ[ZZ];
        void 0 !== aZ && (GZ[ZZ] = null != (fZ = GZ[aZ]) ? fZ : 0)
      })), GZ
    }

    function IQ(ZZ, fZ) {
      let QZ, aZ = FZ(ZZ),
        sZ = Object.assign(function(ZZ, fZ) {
          let QZ = {};
          return fZ.length && fZ.reduce((function(fZ, aZ) {
            let sZ = 0,
              GZ = 0,
              pZ = fZ.length,
              yZ = aZ[aZ.length - 1];
            return aZ.forEach(((fZ, rZ) => {
              let NZ = function(ZZ, fZ) {
                  if (ZZ.node(fZ).dummy) {
                    let QZ = ZZ.predecessors(fZ);
                    if (QZ) return QZ.find((fZ => ZZ.node(fZ).dummy))
                  }
                }(ZZ, fZ),
                gZ = NZ ? ZZ.node(NZ).order : pZ;
              (NZ || fZ === yZ) && (aZ.slice(GZ, rZ + 1).forEach((fZ => {
                let aZ = ZZ.predecessors(fZ);
                aZ && aZ.forEach((aZ => {
                  let GZ = ZZ.node(aZ),
                    pZ = GZ.order;
                  (pZ < sZ || gZ < pZ) && (!GZ.dummy || !ZZ.node(fZ).dummy) && rQ(QZ, aZ, fZ)
                }))
              })), GZ = rZ + 1, sZ = gZ)
            })), aZ
          })), QZ
        }(ZZ, aZ), function(ZZ, fZ) {
          let QZ = {};

          function aZ(fZ, aZ, sZ, GZ, pZ) {
            Zf(aZ, sZ).forEach((aZ => {
              let sZ = fZ[aZ];
              if (void 0 !== sZ && ZZ.node(sZ).dummy) {
                let fZ = ZZ.predecessors(sZ);
                fZ && fZ.forEach((fZ => {
                  if (void 0 === fZ) return;
                  let aZ = ZZ.node(fZ);
                  aZ.dummy && (aZ.order < GZ || aZ.order > pZ) && rQ(QZ, fZ, sZ)
                }))
              }
            }))
          }
          return fZ.length && fZ.reduce((function(fZ, QZ) {
            let sZ = -1,
              GZ = -1,
              pZ = 0;
            return QZ.forEach(((yZ, rZ) => {
              if ("border" === ZZ.node(yZ).dummy) {
                let fZ = ZZ.predecessors(yZ);
                if (fZ && fZ.length) {
                  let yZ = fZ[0];
                  if (void 0 === yZ) return;
                  GZ = ZZ.node(yZ).order, aZ(QZ, pZ, rZ, sZ, GZ), pZ = rZ, sZ = GZ
                }
              }
              aZ(QZ, pZ, QZ.length, GZ, fZ.length)
            })), QZ
          })), QZ
        }(ZZ, aZ)),
        GZ = {};
      ["u", "d"].forEach((pZ => {
        QZ = "u" === pZ ? aZ : Object.values(aZ).reverse(), ["l", "r"].forEach((aZ => {
          "r" === aZ && (QZ = QZ.map((ZZ => Object.values(ZZ).reverse())));
          let yZ = function(ZZ, fZ, QZ, aZ, sZ) {
              let GZ = {},
                pZ = {},
                yZ = {};
              return fZ.forEach((ZZ => {
                ZZ.forEach(((ZZ, fZ) => {
                  GZ[ZZ] = ZZ, pZ[ZZ] = ZZ, yZ[ZZ] = fZ
                }))
              })), fZ.forEach((fZ => {
                let rZ = -1,
                  NZ = -1,
                  gZ = !1,
                  IZ = fZ,
                  CZ = fZ.findIndex((fZ => (null == sZ ? void 0 : sZ.includes(fZ)) || CQ(fZ, ZZ, sZ)));
                CZ > 0 && (IZ = [fZ[CZ], ...fZ.slice(0, CZ), ...fZ.slice(CZ + 1)], gZ = !0), IZ.forEach((fZ => {
                  var IZ;
                  let CZ = aZ(fZ);
                  if (CZ && CZ.length) {
                    null != sZ && sZ.includes(fZ) && (CZ = CZ.filter((fZ => CQ(fZ, ZZ, sZ))));
                    let aZ = CZ.sort(((ZZ, fZ) => {
                        let QZ = yZ[ZZ],
                          aZ = yZ[fZ];
                        return (void 0 !== QZ ? QZ : 0) - (void 0 !== aZ ? aZ : 0)
                      })),
                      KZ = (aZ.length - 1) / 2;
                    for (let ZZ = Math.floor(KZ), sZ = Math.ceil(KZ); ZZ <= sZ; ++ZZ) {
                      let sZ = aZ[ZZ];
                      if (void 0 === sZ) continue;
                      let CZ = yZ[sZ];
                      if (void 0 !== CZ && pZ[fZ] === fZ && rZ < CZ && yZ[sZ] !== NZ && !NQ(QZ, fZ, sZ)) {
                        let ZZ = GZ[sZ];
                        void 0 !== ZZ && (pZ[sZ] = fZ, pZ[fZ] = GZ[fZ] = ZZ, rZ = CZ, gZ && (rZ = -1, NZ = null != (IZ = yZ[sZ]) ? IZ : -1, gZ = !1))
                      }
                    }
                  }
                }))
              })), {
                root: GZ,
                align: pZ
              }
            }(ZZ, QZ, sZ, (fZ => ("u" === pZ ? ZZ.predecessors(fZ) : ZZ.successors(fZ)) || []), fZ),
            rZ = gQ(ZZ, QZ, yZ.root, yZ.align, "r" === aZ);
          "r" === aZ && (rZ = Qf(rZ, (ZZ => -ZZ))), GZ[pZ + aZ] = rZ
        }))
      }));
      let pZ = function(ZZ, fZ) {
        return Object.values(fZ).reduce(((fZ, QZ) => {
          let aZ = Number.NEGATIVE_INFINITY,
            sZ = Number.POSITIVE_INFINITY;
          Object.entries(QZ).forEach((fZ => {
            let [QZ, GZ] = fZ, pZ = function(ZZ, fZ) {
              return ZZ.node(fZ).width
            }(ZZ, QZ) / 2;
            aZ = Math.max(GZ + pZ, aZ), sZ = Math.min(GZ - pZ, sZ)
          }));
          let GZ = aZ - sZ;
          return GZ < fZ[0] && (fZ = [GZ, QZ]), fZ
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(ZZ, GZ);
      return function(ZZ, fZ) {
          let QZ = Object.values(fZ),
            aZ = mZ(Math.min, QZ),
            sZ = mZ(Math.max, QZ);
          ["u", "d"].forEach((QZ => {
            ["l", "r"].forEach((GZ => {
              let pZ = QZ + GZ,
                yZ = ZZ[pZ];
              if (!yZ || yZ === fZ) return;
              let rZ = Object.values(yZ),
                NZ = aZ - mZ(Math.min, rZ);
              "l" !== GZ && (NZ = sZ - mZ(Math.max, rZ)), NZ && (ZZ[pZ] = Qf(yZ, (ZZ => ZZ + NZ)))
            }))
          }))
        }(GZ, pZ),
        function(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            QZ = ZZ.ul;
          return QZ ? Qf(QZ, ((QZ, aZ) => {
            var sZ, GZ;
            if (fZ) {
              let QZ = fZ.toLowerCase(),
                sZ = ZZ[QZ];
              if (sZ && void 0 !== sZ[aZ]) return sZ[aZ]
            }
            let pZ = Object.values(ZZ).map((ZZ => {
              let fZ = ZZ[aZ];
              return void 0 !== fZ ? fZ : 0
            })).sort(((ZZ, fZ) => ZZ - fZ));
            return ((null != (sZ = pZ[1]) ? sZ : 0) + (null != (GZ = pZ[2]) ? GZ : 0)) / 2
          })) : {}
        }(GZ, ZZ.graph().align)
    }

    function CQ(ZZ, fZ, QZ) {
      var aZ;
      if (!QZ) return !1;
      let sZ = null == (aZ = fZ.node(ZZ)) ? void 0 : aZ.edgeObj;
      if (!sZ || fZ.node(ZZ).edgeLabel.reversed) return !1;
      let GZ = QZ.indexOf(null == sZ ? void 0 : sZ.v),
        pZ = QZ.indexOf(null == sZ ? void 0 : sZ.w);
      return -1 !== GZ && -1 !== pZ && GZ === (pZ + 1) % QZ.length || GZ === (pZ - 1) % QZ.length
    }

    function KQ(ZZ, fZ) {
      (function(ZZ) {
        let fZ = FZ(ZZ),
          QZ = ZZ.graph(),
          aZ = QZ.ranksep,
          sZ = QZ.rankalign,
          GZ = 0;
        fZ.forEach((fZ => {
          let QZ = fZ.reduce(((fZ, QZ) => {
            var aZ;
            let sZ = null != (aZ = ZZ.node(QZ).height) ? aZ : 0;
            return fZ > sZ ? fZ : sZ
          }), 0);
          fZ.forEach((fZ => {
            let aZ = ZZ.node(fZ);
            aZ.y = "top" === sZ ? GZ + aZ.height / 2 : "bottom" === sZ ? GZ + QZ - aZ.height / 2 : GZ + QZ / 2
          })), GZ += QZ + aZ
        }))
      })(ZZ = YZ(ZZ)), Object.entries(IQ(ZZ, fZ)).forEach((fZ => {
        let [QZ, aZ] = fZ;
        return ZZ.node(QZ).x = aZ
      }))
    }
    var vQ = new WeakMap;

    function uQ(ZZ) {
      return zQ(ZZ, wZ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), ZZ
    }

    function qQ(ZZ, fZ, QZ) {
      let aZ = fZ;
      for (; void 0 !== aZ;) {
        let fZ = ZZ.parent(aZ);
        if (fZ === QZ) return aZ;
        aZ = fZ
      }
    }

    function zQ(ZZ, fZ, QZ) {
      var aZ;
      let sZ = ZZ.nodes().filter((fZ => ZZ.children(fZ).length)),
        GZ = {};
      sZ.forEach((aZ => {
        let sZ = ZZ.node(aZ);
        if (sZ && sZ.rankdir) {
          let pZ = new VZ({
            multigraph: !0,
            compound: !0
          });
          pZ.setGraph({
            rankdir: sZ.rankdir
          });
          let yZ = ZZ.children(aZ);
          yZ.forEach((fZ => {
            let QZ = {
              ...ZZ.node(fZ)
            };
            pZ.setNode(fZ, QZ);
            let sZ = ZZ.parent(fZ);
            sZ && sZ !== aZ && yZ.includes(sZ) && pZ.setParent(fZ, sZ)
          }));
          let rZ = new Set;
          ZZ.edges().forEach((fZ => {
            let QZ = qQ(ZZ, fZ.v, aZ),
              sZ = qQ(ZZ, fZ.w, aZ);
            if (QZ && sZ && QZ !== sZ) {
              let aZ = `${QZ}\0${sZ}`;
              rZ.has(aZ) || (rZ.add(aZ), pZ.setEdge(QZ, sZ, {
                ...ZZ.edge(fZ)
              }))
            }
          })), zQ(pZ, fZ, QZ);
          let NZ = eQ(pZ);
          hQ(NZ, fZ, QZ, null), oQ(pZ, NZ);
          let gZ = 1 / 0,
            IZ = 1 / 0,
            CZ = -1 / 0,
            KZ = -1 / 0;
          pZ.nodes().forEach((ZZ => {
            if (ZZ === aZ) return;
            let fZ = pZ.node(ZZ);
            fZ && "number" == typeof fZ.x && "number" == typeof fZ.y && "number" == typeof fZ.width && "number" == typeof fZ.height && (gZ = Math.min(gZ, fZ.x - fZ.width / 2), CZ = Math.max(CZ, fZ.x + fZ.width / 2), IZ = Math.min(IZ, fZ.y - fZ.height / 2), KZ = Math.max(KZ, fZ.y + fZ.height / 2))
          })), (!isFinite(gZ) || !isFinite(IZ) || !isFinite(CZ) || !isFinite(KZ)) && (gZ = IZ = 0, CZ = KZ = 0);
          let vZ = CZ - gZ,
            uZ = KZ - IZ;
          GZ[aZ] = {
            minX: gZ,
            Va: IZ,
            maxX: CZ,
            Da: KZ,
            width: vZ,
            height: uZ,
            offsetX: gZ,
            offsetY: IZ
          }, sZ._dagreClusterSubgraph = pZ
        }
      }));
      let pZ = [],
        yZ = new Map;
      sZ.forEach((fZ => {
        let QZ = ZZ.node(fZ);
        QZ && QZ.rankdir && GZ[fZ] && yZ.set(fZ, (ZZ.children(fZ) || []).filter((ZZ => ZZ !== fZ)))
      }));
      let rZ = new Set([...yZ.values()].flat()),
        NZ = new Map;
      yZ.forEach(((fZ, QZ) => {
        rZ.has(QZ) || NZ.set(QZ, (fZ => {
          let QZ = [],
            aZ = (ZZ.children(fZ) || []).filter((ZZ => ZZ !== fZ));
          for (; aZ.length > 0;) {
            let fZ = aZ.shift();
            QZ.push(fZ), (ZZ.children(fZ) || []).filter((ZZ => ZZ !== fZ)).forEach((ZZ => aZ.push(ZZ)))
          }
          return QZ
        })(QZ))
      }));
      let gZ = new Set([...NZ.values()].flat()),
        IZ = ZZ => {
          for (let [fZ, QZ] of NZ)
            if (QZ.includes(ZZ)) return fZ;
          return ZZ
        },
        CZ = [];
      ZZ.edges().forEach((fZ => {
        (gZ.has(fZ.v) || gZ.has(fZ.w)) && CZ.push({
          edge: fZ,
          label: ZZ.edge(fZ)
        })
      }));
      let KZ = new Map;
      gZ.forEach((fZ => {
        let QZ = ZZ.parent(fZ);
        KZ.set(fZ, "string" == typeof QZ ? QZ : void 0)
      })), NZ.forEach(((fZ, QZ) => {
        let aZ = ZZ.node(QZ),
          sZ = [];
        fZ.forEach((fZ => {
          let QZ = ZZ.node(fZ);
          QZ && (sZ.push({
            id: fZ,
            node: QZ,
            parent: KZ.get(fZ)
          }), ZZ.removeNode(fZ))
        }));
        let yZ = CZ.filter((ZZ => {
            let {
              edge: QZ
            } = ZZ;
            return fZ.includes(QZ.v) || fZ.includes(QZ.w)
          })),
          rZ = GZ[QZ];
        aZ && (pZ.push({
          clusterId: QZ,
          subgraph: aZ._dagreClusterSubgraph,
          bounds: rZ,
          children: fZ,
          removedNodes: sZ,
          removedEdges: yZ
        }), aZ.width = rZ.width, aZ.height = rZ.height)
      }));
      let vZ = new Set;
      CZ.forEach((fZ => {
        let {
          edge: QZ,
          label: aZ
        } = fZ, sZ = IZ(QZ.v), GZ = IZ(QZ.w);
        if (sZ !== GZ && ZZ.hasNode(sZ) && ZZ.hasNode(GZ)) {
          let fZ = `${sZ}\0${GZ}`;
          vZ.has(fZ) || (vZ.add(fZ), ZZ.setEdge(sZ, GZ, {
            ...aZ,
            width: 0,
            height: 0
          }))
        }
      }));
      let uZ = eQ(ZZ),
        qZ = hQ(uZ, fZ, QZ, null != (aZ = vQ.get(ZZ)) ? aZ : null);
      vQ.set(ZZ, qZ), oQ(ZZ, uZ), vZ.forEach((fZ => {
        let QZ = fZ.indexOf("\0"),
          aZ = fZ.slice(0, QZ),
          sZ = fZ.slice(QZ + 1);
        ZZ.hasEdge(aZ, sZ) && ZZ.removeEdge(aZ, sZ)
      })), pZ.forEach((fZ => {
        let {
          clusterId: QZ,
          subgraph: aZ,
          bounds: sZ,
          removedNodes: GZ,
          removedEdges: pZ
        } = fZ;
        var yZ, rZ;
        let NZ = ZZ.node(QZ),
          gZ = null != (yZ = null == NZ ? void 0 : NZ.x) ? yZ : 0,
          IZ = null != (rZ = null == NZ ? void 0 : NZ.y) ? rZ : 0,
          CZ = (sZ.minX + sZ.maxX) / 2,
          KZ = (sZ.Va + sZ.Da) / 2;
        GZ.forEach((fZ => {
          let {
            id: QZ,
            node: aZ,
            parent: sZ
          } = fZ;
          ZZ.setNode(QZ, aZ), void 0 !== sZ && ZZ.setParent(QZ, sZ)
        })), pZ.forEach((fZ => {
          let {
            edge: QZ,
            label: aZ
          } = fZ;
          ZZ.setEdge(QZ, aZ)
        })), aZ.nodes().forEach((fZ => {
          if (fZ === QZ) return;
          let sZ = aZ.node(fZ),
            GZ = ZZ.node(fZ);
          GZ && sZ && "number" == typeof sZ.x && "number" == typeof sZ.y && (GZ.x = gZ + (sZ.x - CZ), GZ.y = IZ + (sZ.y - KZ))
        })), delete NZ._dagreClusterSubgraph
      })), sZ.forEach((fZ => {
        var QZ, aZ;
        let sZ = ZZ.node(fZ),
          pZ = GZ[fZ];
        if (sZ && sZ.rankdir && sZ._dagreClusterSubgraph && pZ) {
          let GZ = sZ._dagreClusterSubgraph,
            yZ = null != (QZ = sZ.x) ? QZ : 0,
            rZ = null != (aZ = sZ.y) ? aZ : 0,
            NZ = (pZ.minX + pZ.maxX) / 2,
            gZ = (pZ.Va + pZ.Da) / 2;
          GZ.nodes().forEach((QZ => {
            if (QZ === fZ) return;
            let aZ = GZ.node(QZ),
              sZ = ZZ.node(QZ);
            if (sZ && aZ && "number" == typeof aZ.x && "number" == typeof aZ.y) {
              let ZZ = aZ.x - NZ,
                fZ = aZ.y - gZ;
              sZ.x = yZ + ZZ, sZ.y = rZ + fZ
            }
          })), delete sZ._dagreClusterSubgraph
        }
      }))
    }

    function hQ(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var sZ, GZ;
      let pZ = !1 !== (null == QZ ? void 0 : QZ.useDynamic),
        yZ = pZ && null != (sZ = null == aZ ? void 0 : aZ.graph) ? sZ : null,
        rZ = pZ && null != (GZ = null == aZ ? void 0 : aZ.rawNodes) ? GZ : null;
      fZ("    makeSpaceForEdgeLabels", (() => function(ZZ) {
        let fZ = ZZ.graph();
        fZ.ranksep /= 2, ZZ.edges().forEach((QZ => {
          var aZ;
          let sZ = ZZ.edge(QZ);
          sZ.minlen *= 2, "c" !== (null != (aZ = sZ.labelpos) ? aZ : "r").toLowerCase() && ("TB" === fZ.rankdir || "BT" === fZ.rankdir ? sZ.width += sZ.labeloffset : sZ.height += sZ.labeloffset)
        }))
      }(ZZ))), fZ("    removeSelfEdges", (() => function(ZZ) {
        ZZ.edges().forEach((fZ => {
          if (fZ.v === fZ.w) {
            let QZ = ZZ.node(fZ.v);
            QZ.selfEdges || (QZ.selfEdges = []), QZ.selfEdges.push({
              e: fZ,
              label: ZZ.edge(fZ)
            }), ZZ.removeEdge(fZ)
          }
        }))
      }(ZZ))), fZ("    acyclic", (() => Kf(ZZ, yZ))), fZ("    nestingGraph.run", (() => Vf(ZZ))), fZ("    rank", (() => Hf(YZ(ZZ)))), fZ("    injectEdgeLabelProxies", (() => function(ZZ) {
        ZZ.edges().forEach((fZ => {
          let QZ = ZZ.edge(fZ);
          if (QZ.width && QZ.height) {
            let QZ = ZZ.node(fZ.v),
              aZ = {
                rank: (ZZ.node(fZ.w).rank - QZ.rank) / 2 + QZ.rank,
                e: fZ
              };
            DZ(ZZ, "edge-proxy", aZ, "_ep")
          }
        }))
      }(ZZ))), fZ("    removeEmptyRanks", (() => function(ZZ) {
        let fZ = ZZ.nodes().map((fZ => ZZ.node(fZ).rank)).filter((ZZ => void 0 !== ZZ)),
          QZ = mZ(Math.min, fZ),
          aZ = [];
        ZZ.nodes().forEach((fZ => {
          let sZ = ZZ.node(fZ).rank - QZ;
          aZ[sZ] || (aZ[sZ] = []), aZ[sZ].push(fZ)
        }));
        let sZ = 0,
          GZ = ZZ.graph().nodeRankFactor;
        Array.from(aZ).forEach(((fZ, QZ) => {
          void 0 === fZ && QZ % GZ !== 0 ? --sZ : void 0 !== fZ && sZ && fZ.forEach((fZ => ZZ.node(fZ).rank += sZ))
        }))
      }(ZZ))), fZ("    nestingGraph.cleanup", (() => function(ZZ) {
        let fZ = ZZ.graph();
        ZZ.removeNode(fZ.nestingRoot), delete fZ.nestingRoot, ZZ.edges().forEach((fZ => {
          ZZ.edge(fZ).nestingEdge && ZZ.removeEdge(fZ)
        }))
      }(ZZ))), fZ("    normalizeRanks", (() => function(ZZ) {
        let fZ = ZZ.nodes().map((fZ => {
            let QZ = ZZ.node(fZ).rank;
            return void 0 === QZ ? Number.MAX_VALUE : QZ
          })),
          QZ = mZ(Math.min, fZ);
        ZZ.nodes().forEach((fZ => {
          let aZ = ZZ.node(fZ);
          Object.hasOwn(aZ, "rank") && (aZ.rank -= QZ)
        }))
      }(ZZ))), fZ("    assignRankMinMax", (() => function(ZZ) {
        let fZ = 0;
        ZZ.nodes().forEach((QZ => {
          let aZ = ZZ.node(QZ);
          aZ.borderTop && (aZ.minRank = ZZ.node(aZ.borderTop).rank, aZ.maxRank = ZZ.node(aZ.borderBottom).rank, fZ = Math.max(fZ, aZ.maxRank))
        })), ZZ.graph().maxRank = fZ
      }(ZZ))), fZ("    removeEdgeLabelProxies", (() => function(ZZ) {
        ZZ.nodes().forEach((fZ => {
          let QZ = ZZ.node(fZ);
          if ("edge-proxy" === QZ.dummy) {
            let aZ = QZ;
            ZZ.edge(aZ.e).labelRank = QZ.rank, ZZ.removeNode(fZ)
          }
        }))
      }(ZZ))), fZ("    normalize.run", (() => vf(ZZ))), fZ("    parentDummyChains", (() => kf(ZZ))), fZ("    addBorderSegments", (() => Yf(ZZ))), fZ("    order", (() => sQ(ZZ, QZ, rZ))), fZ("    insertSelfEdges", (() => function(ZZ) {
        FZ(ZZ).forEach((fZ => {
          let QZ = 0;
          fZ.forEach(((fZ, aZ) => {
            let sZ = ZZ.node(fZ);
            "number" != typeof sZ.rank && (sZ.rank = 0), sZ.order = aZ + QZ, (sZ.selfEdges || []).forEach((fZ => {
              DZ(ZZ, "selfedge", {
                width: fZ.label.width,
                height: fZ.label.height,
                rank: sZ.rank,
                order: aZ + ++QZ,
                e: fZ.e,
                edgeLabel: fZ.label
              }, "_se"), (!Array.isArray(fZ.label.points) || 7 !== fZ.label.points.length) && (fZ.label.points = [{
                x: 0,
                y: -10
              }, {
                x: 0,
                y: -10
              }, {
                x: 0,
                y: 0
              }, {
                x: 0,
                y: 10
              }, {
                x: 0,
                y: 10
              }, {
                x: 0,
                y: 0
              }, {
                x: 0,
                y: 0
              }])
            })), delete sZ.selfEdges
          }))
        }))
      }(ZZ))), fZ("    adjustCoordinateSystem", (() => function(ZZ) {
        var fZ;
        let QZ = null == (fZ = ZZ.graph().rankdir) ? void 0 : fZ.toLowerCase();
        ("lr" === QZ || "rl" === QZ) && Tf(ZZ)
      }(ZZ))), fZ("    position", (() => KQ(ZZ, QZ.corePath))), fZ("    positionSelfEdges", (() => function(ZZ) {
        ZZ.nodes().forEach((fZ => {
          let QZ = ZZ.node(fZ),
            aZ = ZZ => "number" == typeof ZZ && isFinite(ZZ);
          if ("selfedge" === QZ.dummy) {
            let sZ = QZ,
              GZ = ZZ.node(sZ.e.v),
              pZ = aZ(null == GZ ? void 0 : GZ.x) ? GZ.x : 0,
              yZ = aZ(null == GZ ? void 0 : GZ.y) ? GZ.y : 0,
              rZ = aZ(null == GZ ? void 0 : GZ.width) ? GZ.width : 0,
              NZ = aZ(null == GZ ? void 0 : GZ.height) ? GZ.height : 0,
              gZ = aZ(QZ.x) ? QZ.x : pZ,
              IZ = aZ(QZ.y) ? QZ.y : yZ,
              CZ = rZ / 2,
              KZ = NZ / 2;
            sZ.edgeLabel.points = [{
              x: gZ + CZ,
              y: IZ - KZ
            }, {
              x: gZ + CZ,
              y: IZ - KZ
            }, {
              x: gZ,
              y: IZ
            }, {
              x: gZ - CZ,
              y: IZ + KZ
            }, {
              x: gZ - CZ,
              y: IZ + KZ
            }, {
              x: gZ,
              y: IZ
            }, {
              x: gZ,
              y: IZ
            }], sZ.edgeLabel.x = gZ, sZ.edgeLabel.y = IZ, ZZ.setEdge(sZ.e, sZ.edgeLabel), ZZ.removeNode(fZ)
          } else QZ && Array.isArray(QZ.selfEdges) && QZ.selfEdges.forEach((ZZ => {
            if (!Array.isArray(ZZ.label.points) || 7 !== ZZ.label.points.length) {
              let fZ = aZ(QZ.x) ? QZ.x : 0,
                sZ = aZ(QZ.y) ? QZ.y : 0,
                GZ = (aZ(QZ.width) ? QZ.width : 0) / 2,
                pZ = (aZ(QZ.height) ? QZ.height : 0) / 2;
              ZZ.label.points = [{
                x: fZ + GZ,
                y: sZ - pZ
              }, {
                x: fZ + GZ,
                y: sZ - pZ
              }, {
                x: fZ,
                y: sZ
              }, {
                x: fZ - GZ,
                y: sZ + pZ
              }, {
                x: fZ - GZ,
                y: sZ + pZ
              }, {
                x: fZ,
                y: sZ
              }, {
                x: fZ,
                y: sZ
              }]
            }
          }))
        }))
      }(ZZ)));
      let NZ = JSON.parse(JSON.stringify(ZZ._nodes));
      return fZ("    removeBorderNodes", (() => function(ZZ) {
        ZZ.nodes().forEach((fZ => {
          if (ZZ.children(fZ).length) {
            let QZ = ZZ.node(fZ),
              aZ = ZZ.node(QZ.borderTop),
              sZ = ZZ.node(QZ.borderBottom),
              GZ = ZZ.node(QZ.borderLeft[QZ.borderLeft.length - 1]),
              pZ = ZZ.node(QZ.borderRight[QZ.borderRight.length - 1]);
            QZ.width = Math.abs(pZ.x - GZ.x), QZ.height = Math.abs(sZ.y - aZ.y), QZ.x = GZ.x + QZ.width / 2, QZ.y = aZ.y + QZ.height / 2
          }
        })), ZZ.nodes().forEach((fZ => {
          "border" === ZZ.node(fZ).dummy && ZZ.removeNode(fZ)
        }))
      }(ZZ))), fZ("    normalize.undo", (() => function(ZZ) {
        ZZ.graph().dummyChains.forEach((fZ => {
          let QZ, aZ = ZZ.node(fZ),
            sZ = aZ.edgeLabel;
          for (ZZ.setEdge(aZ.edgeObj, sZ); aZ.dummy;) QZ = ZZ.successors(fZ)[0], ZZ.removeNode(fZ), sZ.points.push({
            x: aZ.x,
            y: aZ.y
          }), "edge-label" === aZ.dummy && (sZ.x = aZ.x, sZ.y = aZ.y, sZ.width = aZ.width, sZ.height = aZ.height), fZ = QZ, aZ = ZZ.node(fZ)
        }))
      }(ZZ))), fZ("    fixupEdgeLabelCoords", (() => function(ZZ) {
        ZZ.edges().forEach((fZ => {
          let QZ = ZZ.edge(fZ);
          if (Object.hasOwn(QZ, "x")) switch (("l" === QZ.labelpos || "r" === QZ.labelpos) && (QZ.width -= QZ.labeloffset), QZ.labelpos) {
            case "l":
              QZ.x -= QZ.width / 2 + QZ.labeloffset;
              break;
            case "r":
              QZ.x += QZ.width / 2 + QZ.labeloffset
          }
        }))
      }(ZZ))), fZ("    undoCoordinateSystem", (() => Ff(ZZ))), fZ("    translateGraph", (() => function(ZZ) {
        let fZ = Number.POSITIVE_INFINITY,
          QZ = 0,
          aZ = Number.POSITIVE_INFINITY,
          sZ = 0,
          GZ = ZZ.graph(),
          pZ = GZ.marginx || 0,
          yZ = GZ.marginy || 0;

        function rZ(ZZ) {
          let GZ = ZZ.x,
            pZ = ZZ.y,
            yZ = ZZ.width,
            rZ = ZZ.height;
          fZ = Math.min(fZ, GZ - yZ / 2), QZ = Math.max(QZ, GZ + yZ / 2), aZ = Math.min(aZ, pZ - rZ / 2), sZ = Math.max(sZ, pZ + rZ / 2)
        }
        ZZ.nodes().forEach((fZ => rZ(ZZ.node(fZ)))), ZZ.edges().forEach((fZ => {
          let QZ = ZZ.edge(fZ);
          Object.hasOwn(QZ, "x") && rZ(QZ)
        })), fZ -= pZ, aZ -= yZ, ZZ.nodes().forEach((QZ => {
          let sZ = ZZ.node(QZ);
          sZ.x -= fZ, sZ.y -= aZ
        })), ZZ.edges().forEach((QZ => {
          let sZ = ZZ.edge(QZ);
          sZ.points.forEach((ZZ => {
            ZZ.x -= fZ, ZZ.y -= aZ
          })), Object.hasOwn(sZ, "x") && (sZ.x -= fZ), Object.hasOwn(sZ, "y") && (sZ.y -= aZ)
        })), GZ.width = QZ - fZ + pZ, GZ.height = sZ - aZ + yZ
      }(ZZ))), fZ("    assignNodeIntersects", (() => function(ZZ) {
        ZZ.edges().forEach((fZ => {
          if (fZ.v === fZ.w) return;
          let QZ, aZ, sZ = ZZ.edge(fZ),
            GZ = ZZ.node(fZ.v),
            pZ = ZZ.node(fZ.w);
          sZ.points ? (QZ = sZ.points[0], aZ = sZ.points[sZ.points.length - 1]) : (sZ.points = [], QZ = pZ, aZ = GZ), sZ.points.unshift(OZ(GZ, QZ)), sZ.points.push(OZ(pZ, aZ))
        }))
      }(ZZ))), fZ("    reversePoints", (() => function(ZZ) {
        ZZ.edges().forEach((fZ => {
          let QZ = ZZ.edge(fZ);
          QZ.reversed && QZ.points.reverse()
        }))
      }(ZZ))), fZ("    acyclic.undo", (() => function(ZZ) {
        ZZ.edges().forEach((fZ => {
          let QZ = ZZ.edge(fZ);
          if (QZ.reversed) {
            ZZ.removeEdge(fZ);
            let aZ = QZ.forwardName;
            delete QZ.reversed, delete QZ.forwardName, ZZ.setEdge(fZ.w, fZ.v, QZ, aZ)
          }
        }))
      }(ZZ))), {
        graph: ZZ,
        rawNodes: NZ
      }
    }

    function oQ(ZZ, fZ) {
      ZZ.nodes().forEach((QZ => {
        let aZ = ZZ.node(QZ),
          sZ = fZ.node(QZ);
        aZ && (aZ.x = sZ.x, aZ.y = sZ.y, aZ.order = sZ.order, aZ.rank = sZ.rank, fZ.children(QZ).length && (aZ.width = sZ.width, aZ.height = sZ.height))
      })), ZZ.edges().forEach((QZ => {
        let aZ = ZZ.edge(QZ),
          sZ = fZ.edge(QZ);
        aZ.points = sZ.points, Object.hasOwn(sZ, "x") && (aZ.x = sZ.x, aZ.y = sZ.y)
      })), ZZ.graph().width = fZ.graph().width, ZZ.graph().height = fZ.graph().height
    }
    var nQ = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      JQ = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      cQ = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      bQ = ["width", "height", "rank"],
      AQ = {
        width: 0,
        height: 0
      },
      WQ = ["minlen", "weight", "width", "height", "labeloffset"],
      SQ = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      LQ = ["labelpos"];

    function eQ(ZZ) {
      let fZ = new VZ({
          multigraph: !0,
          compound: !0
        }),
        QZ = XQ(ZZ.graph());
      return fZ.setGraph(Object.assign({}, JQ, MQ(QZ, nQ), ff(QZ, cQ))), ZZ.nodes().forEach((QZ => {
        let aZ = MQ(XQ(ZZ.node(QZ)), bQ);
        Object.keys(AQ).forEach((ZZ => {
          void 0 === aZ[ZZ] && (aZ[ZZ] = AQ[ZZ])
        })), fZ.setNode(QZ, aZ);
        let sZ = ZZ.parent(QZ);
        void 0 !== sZ && fZ.setParent(QZ, sZ)
      })), ZZ.edges().forEach((QZ => {
        let aZ = XQ(ZZ.edge(QZ));
        fZ.setEdge(QZ, Object.assign({}, SQ, MQ(aZ, WQ), ff(aZ, LQ)))
      })), fZ
    }

    function MQ(ZZ, fZ) {
      return Qf(ff(ZZ, fZ), Number)
    }

    function XQ(ZZ) {
      let fZ = {};
      return ZZ && Object.entries(ZZ).forEach((ZZ => {
        let [QZ, aZ] = ZZ;
        "string" == typeof QZ && (QZ = QZ.toLowerCase()), fZ[QZ] = aZ
      })), fZ
    }

    function dQ(ZZ) {
      let fZ = FZ(ZZ),
        QZ = new VZ({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return ZZ.nodes().forEach((fZ => {
        QZ.setNode(fZ, {
          label: fZ
        }), QZ.setParent(fZ, "layer" + ZZ.node(fZ).rank)
      })), ZZ.edges().forEach((ZZ => QZ.setEdge(ZZ.v, ZZ.w, {}, ZZ.name))), fZ.forEach(((ZZ, fZ) => {
        let aZ = "layer" + fZ;
        QZ.setNode(aZ, {
          rank: "same"
        }), ZZ.reduce(((ZZ, fZ) => (QZ.setEdge(ZZ, fZ, {
          style: "invis"
        }), fZ)))
      })), QZ
    }
    var EQ = {
        time: xZ,
        notime: wZ
      },
      tQ = {
        graphlib: GZ,
        version: Gf,
        layout: uQ,
        debug: dQ,
        util: {
          time: xZ,
          notime: wZ
        }
      }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);