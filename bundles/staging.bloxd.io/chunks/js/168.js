/*! For license information please see emduab.168.c67b0181.chunk.js.LICENSE.txt */
export const id = 168;
export const ids = [168];
export const modules = {
  10335: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      Graph: () => yU,
      debug: () => eE,
      default: () => tE,
      graphlib: () => dU,
      layout: () => nE,
      util: () => QE,
      version: () => bp
    });
    var EU = Object.defineProperty,
      cU = (UU, pU, aU) => pU in UU ? EU(UU, pU, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: aU
      }) : UU[pU] = aU,
      XU = (UU, pU, aU) => cU(UU, "symbol" != typeof pU ? pU + "" : pU, aU),
      dU = {};
    ((UU, pU) => {
      for (var aU in pU) EU(UU, aU, {
        get: pU[aU],
        enumerable: !0
      })
    })(dU, {
      Graph: () => yU,
      alg: () => rU
    });
    var HU = Object.defineProperty,
      sU = (UU, pU) => {
        for (var aU in pU) HU(UU, aU, {
          get: pU[aU],
          enumerable: !0
        })
      },
      hU = class {
        constructor(UU) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, UU && (this._isDirected = !("directed" in UU) || UU.directed, this._isMultigraph = "multigraph" in UU && UU.multigraph, this._isCompound = "compound" in UU && UU.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(UU) {
          return this._label = UU, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(UU) {
          return this._defaultNodeLabelFn = "function" != typeof UU ? () => UU : UU, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((UU => 0 === Object.keys(this._in[UU]).length))
        }
        sinks() {
          return this.nodes().filter((UU => 0 === Object.keys(this._out[UU]).length))
        }
        setNodes(UU, pU) {
          return UU.forEach((UU => {
            void 0 !== pU ? this.setNode(UU, pU) : this.setNode(UU)
          })), this
        }
        setNode(UU, pU) {
          return UU in this._nodes ? (arguments.length > 1 && (this._nodes[UU] = pU), this) : (this._nodes[UU] = arguments.length > 1 ? pU : this._defaultNodeLabelFn(UU), this._isCompound && (this._parent[UU] = "\0", this._children[UU] = {}, this._children["\0"][UU] = !0), this._in[UU] = {}, this._preds[UU] = {}, this._out[UU] = {}, this._sucs[UU] = {}, ++this._nodeCount, this)
        }
        node(UU) {
          return this._nodes[UU]
        }
        hasNode(UU) {
          return UU in this._nodes
        }
        removeNode(UU) {
          if (UU in this._nodes) {
            let pU = UU => this.removeEdge(this._edgeObjs[UU]);
            delete this._nodes[UU], this._isCompound && (this._removeFromParentsChildList(UU), delete this._parent[UU], this.children(UU).forEach((UU => {
              this.setParent(UU)
            })), delete this._children[UU]), Object.keys(this._in[UU]).forEach(pU), delete this._in[UU], delete this._preds[UU], Object.keys(this._out[UU]).forEach(pU), delete this._out[UU], delete this._sucs[UU], --this._nodeCount
          }
          return this
        }
        setParent(UU, pU) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === pU) pU = "\0";
          else {
            for (let aU = pU += ""; void 0 !== aU; aU = this.parent(aU))
              if (aU === UU) throw new Error("Setting " + pU + " as parent of " + UU + " would create a cycle");
            this.setNode(pU)
          }
          return this.setNode(UU), this._removeFromParentsChildList(UU), this._parent[UU] = pU, this._children[pU][UU] = !0, this
        }
        parent(UU) {
          if (this._isCompound) {
            let pU = this._parent[UU];
            if ("\0" !== pU) return pU
          }
        }
        children() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let pU = this._children[UU];
            if (pU) return Object.keys(pU)
          } else {
            if ("\0" === UU) return this.nodes();
            if (this.hasNode(UU)) return []
          }
          return []
        }
        predecessors(UU) {
          let pU = this._preds[UU];
          if (pU) return Object.keys(pU)
        }
        successors(UU) {
          let pU = this._sucs[UU];
          if (pU) return Object.keys(pU)
        }
        neighbors(UU) {
          let pU = this.predecessors(UU);
          if (pU) {
            let aU = new Set(pU),
              EU = this.successors(UU);
            if (EU)
              for (let UU of EU) aU.add(UU);
            return Array.from(aU.values())
          }
        }
        isLeaf(UU) {
          var pU;
          let aU;
          return aU = this.isDirected() ? this.successors(UU) : this.neighbors(UU), 0 === (null != (pU = null == aU ? void 0 : aU.length) ? pU : 0)
        }
        filterNodes(UU) {
          let pU = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          pU.setGraph(this.graph()), Object.entries(this._nodes).forEach((aU => {
            let [EU, cU] = aU;
            UU(EU) && pU.setNode(EU, cU)
          })), Object.values(this._edgeObjs).forEach((UU => {
            pU.hasNode(UU.v) && pU.hasNode(UU.w) && pU.setEdge(UU, this.edge(UU))
          }));
          let aU = {},
            EU = UU => {
              let cU = this.parent(UU);
              return !cU || pU.hasNode(cU) ? (aU[UU] = cU, cU) : cU in aU ? aU[cU] : EU(cU)
            };
          return this._isCompound && pU.nodes().forEach((UU => pU.setParent(UU, EU(UU)))), pU
        }
        setDefaultEdgeLabel(UU) {
          return this._defaultEdgeLabelFn = "function" != typeof UU ? () => UU : UU, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(UU, pU) {
          return UU.reduce(((UU, aU) => (void 0 !== pU ? this.setEdge(UU, aU, pU) : this.setEdge(UU, aU), aU))), this
        }
        setEdge(UU, pU, aU, EU) {
          let cU, XU, dU, HU, sU = !1;
          "object" == typeof UU && null !== UU && "v" in UU ? (cU = UU.v, XU = UU.w, dU = UU.name, 2 === arguments.length && (HU = pU, sU = !0)) : (cU = UU, XU = pU, dU = EU, arguments.length > 2 && (HU = aU, sU = !0)), cU = "" + cU, XU = "" + XU, void 0 !== dU && (dU = "" + dU);
          let hU = AU(this._isDirected, cU, XU, dU);
          if (hU in this._edgeLabels) return sU && (this._edgeLabels[hU] = HU), this;
          if (void 0 !== dU && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(cU), this.setNode(XU), this._edgeLabels[hU] = sU ? HU : this._defaultEdgeLabelFn(cU, XU, dU);
          let vU = nU(this._isDirected, cU, XU, dU);
          return cU = vU.v, XU = vU.w, Object.freeze(vU), this._edgeObjs[hU] = vU, DU(this._preds[XU], cU), DU(this._sucs[cU], XU), this._in[XU][hU] = vU, this._out[cU][hU] = vU, this._edgeCount++, this
        }
        edge(UU, pU, aU) {
          let EU = 1 === arguments.length ? MU(this._isDirected, UU) : AU(this._isDirected, UU, pU, aU);
          return this._edgeLabels[EU]
        }
        edgeAsObj(UU, pU, aU) {
          let EU = 1 === arguments.length ? this.edge(UU) : this.edge(UU, pU, aU);
          return "object" != typeof EU || null === EU ? {
            label: EU
          } : EU
        }
        hasEdge(UU, pU, aU) {
          return (1 === arguments.length ? MU(this._isDirected, UU) : AU(this._isDirected, UU, pU, aU)) in this._edgeLabels
        }
        removeEdge(UU, pU, aU) {
          let EU = 1 === arguments.length ? MU(this._isDirected, UU) : AU(this._isDirected, UU, pU, aU),
            cU = this._edgeObjs[EU];
          if (cU) {
            let UU = cU.v,
              pU = cU.w;
            delete this._edgeLabels[EU], delete this._edgeObjs[EU], vU(this._preds[pU], UU), vU(this._sucs[UU], pU), delete this._in[pU][EU], delete this._out[UU][EU], this._edgeCount--
          }
          return this
        }
        inEdges(UU, pU) {
          return this.isDirected() ? this.filterEdges(this._in[UU], UU, pU) : this.nodeEdges(UU, pU)
        }
        outEdges(UU, pU) {
          return this.isDirected() ? this.filterEdges(this._out[UU], UU, pU) : this.nodeEdges(UU, pU)
        }
        nodeEdges(UU, pU) {
          if (UU in this._nodes) return this.filterEdges({
            ...this._in[UU],
            ...this._out[UU]
          }, UU, pU)
        }
        _removeFromParentsChildList(UU) {
          delete this._children[this._parent[UU]][UU]
        }
        filterEdges(UU, pU, aU) {
          if (!UU) return;
          let EU = Object.values(UU);
          return aU ? EU.filter((UU => UU.v === pU && UU.w === aU || UU.v === aU && UU.w === pU)) : EU
        }
      };

    function DU(UU, pU) {
      UU[pU] ? UU[pU]++ : UU[pU] = 1
    }

    function vU(UU, pU) {
      void 0 !== UU[pU] && !--UU[pU] && delete UU[pU]
    }

    function AU(UU, pU, aU, EU) {
      let cU = "" + pU,
        XU = "" + aU;
      if (!UU && cU > XU) {
        let UU = cU;
        cU = XU, XU = UU
      }
      return cU + "\x01" + XU + "\x01" + (void 0 === EU ? "\0" : EU)
    }

    function nU(UU, pU, aU, EU) {
      let cU = "" + pU,
        XU = "" + aU;
      if (!UU && cU > XU) {
        let UU = cU;
        cU = XU, XU = UU
      }
      let dU = {
        v: cU,
        w: XU
      };
      return EU && (dU.name = EU), dU
    }

    function MU(UU, pU) {
      return AU(UU, pU.v, pU.w, pU.name)
    }

    function KU(UU) {
      let pU = {
          options: {
            directed: UU.isDirected(),
            multigraph: UU.isMultigraph(),
            compound: UU.isCompound()
          },
          nodes: VU(UU),
          edges: bU(UU)
        },
        aU = UU.graph();
      return void 0 !== aU && (pU.value = structuredClone(aU)), pU
    }

    function VU(UU) {
      return UU.nodes().map((pU => {
        let aU = UU.node(pU),
          EU = UU.parent(pU),
          cU = {
            v: pU
          };
        return void 0 !== aU && (cU.value = aU), void 0 !== EU && (cU.parent = EU), cU
      }))
    }

    function bU(UU) {
      return UU.edges().map((pU => {
        let aU = UU.edge(pU),
          EU = {
            v: pU.v,
            w: pU.w
          };
        return void 0 !== pU.name && (EU.name = pU.name), void 0 !== aU && (EU.value = aU), EU
      }))
    }

    function CU(UU) {
      let pU = new hU(UU.options);
      return void 0 !== UU.value && pU.setGraph(UU.value), UU.nodes.forEach((UU => {
        pU.setNode(UU.v, UU.value), UU.parent && pU.setParent(UU.v, UU.parent)
      })), UU.edges.forEach((UU => {
        pU.setEdge({
          v: UU.v,
          w: UU.w,
          name: UU.name
        }, UU.value)
      })), pU
    }
    sU({}, {
      read: () => CU,
      write: () => KU
    });
    var rU = {};
    sU(rU, {
      CycleException: () => YU,
      bellmanFord: () => fU,
      components: () => qU,
      dijkstra: () => FU,
      dijkstraAll: () => IU,
      findCycles: () => xU,
      floydWarshall: () => BU,
      isAcyclic: () => LU,
      postorder: () => jU,
      preorder: () => eU,
      prim: () => QU,
      shortestPaths: () => tU,
      tarjan: () => ZU,
      topsort: () => NU
    });
    var TU = () => 1;

    function fU(UU, pU, aU, EU) {
      return WU(UU, String(pU), aU || TU, EU || function(pU) {
        var aU;
        return null != (aU = UU.outEdges(pU)) ? aU : []
      })
    }

    function WU(UU, pU, aU, EU) {
      let cU, XU = {},
        dU = 0,
        HU = UU.nodes(),
        sU = function(UU) {
          let pU = XU[UU.v],
            EU = XU[UU.w];
          if (!pU || !EU) return;
          let dU = aU(UU);
          pU.distance + dU < EU.distance && (XU[UU.w] = {
            distance: pU.distance + dU,
            predecessor: UU.v
          }, cU = !0)
        },
        hU = function() {
          HU.forEach((function(UU) {
            EU(UU).forEach((function(pU) {
              let aU = pU.v === UU ? pU.v : pU.w,
                EU = aU === pU.v ? pU.w : pU.v;
              sU({
                v: aU,
                w: EU
              })
            }))
          }))
        };
      HU.forEach((function(UU) {
        let aU = UU === pU ? 0 : Number.POSITIVE_INFINITY;
        XU[UU] = {
          distance: aU,
          predecessor: ""
        }
      }));
      let DU = HU.length;
      for (let vU = 1; vU < DU && (cU = !1, dU++, hU(), cU); vU++);
      if (dU === DU - 1 && (cU = !1, hU(), cU)) throw new Error("The graph contains a negative weight cycle");
      return XU
    }

    function qU(UU) {
      let pU, aU = {},
        EU = [];

      function cU(EU) {
        var XU, dU;
        EU in aU || (aU[EU] = !0, pU.push(EU), null == (XU = UU.successors(EU)) || XU.forEach(cU), null == (dU = UU.predecessors(EU)) || dU.forEach(cU))
      }
      return UU.nodes().forEach((function(UU) {
        pU = [], cU(UU), pU.length && EU.push(pU)
      })), EU
    }
    var lU = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((UU => UU.key))
        }
        has(UU) {
          return UU in this._keyIndices
        }
        priority(UU) {
          let pU = this._keyIndices[UU];
          if (void 0 !== pU) return this._arr[pU].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(UU, pU) {
          let aU = this._keyIndices,
            EU = String(UU);
          if (!(EU in aU)) {
            let UU = this._arr,
              cU = UU.length;
            return aU[EU] = cU, UU.push({
              key: EU,
              priority: pU
            }), this._decrease(cU), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let UU = this._arr.pop();
          return delete this._keyIndices[UU.key], this._heapify(0), UU.key
        }
        decrease(UU, pU) {
          let aU = this._keyIndices[UU];
          if (void 0 === aU) throw new Error(`Key not found: ${UU}`);
          let EU = this._arr[aU].priority;
          if (pU > EU) throw new Error(`New priority is greater than current priority. Key: ${UU} Old: ${EU} New: ${pU}`);
          this._arr[aU].priority = pU, this._decrease(aU)
        }
        _heapify(UU) {
          let pU = this._arr,
            aU = 2 * UU,
            EU = aU + 1,
            cU = UU;
          aU < pU.length && (cU = pU[aU].priority < pU[cU].priority ? aU : cU, EU < pU.length && (cU = pU[EU].priority < pU[cU].priority ? EU : cU), cU !== UU && (this._swap(UU, cU), this._heapify(cU)))
        }
        _decrease(UU) {
          let pU, aU = this._arr,
            EU = aU[UU].priority;
          for (; 0 !== UU && (pU = UU >> 1, !(aU[pU].priority < EU));) this._swap(UU, pU), UU = pU
        }
        _swap(UU, pU) {
          let aU = this._arr,
            EU = this._keyIndices,
            cU = aU[UU],
            XU = aU[pU];
          aU[UU] = XU, aU[pU] = cU, EU[XU.key] = UU, EU[cU.key] = pU
        }
      },
      RU = () => 1;

    function FU(UU, pU, aU, EU) {
      return PU(UU, String(pU), aU || RU, EU || function(pU) {
        var aU;
        return null != (aU = UU.outEdges(pU)) ? aU : []
      })
    }

    function PU(UU, pU, aU, EU) {
      let cU, XU, dU = {},
        HU = new lU,
        sU = function(UU) {
          let pU = UU.v !== cU ? UU.v : UU.w,
            EU = dU[pU];
          if (!EU) return;
          let sU = aU(UU),
            hU = XU.distance + sU;
          if (sU < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + UU + " Weight: " + sU);
          hU < EU.distance && (EU.distance = hU, EU.predecessor = cU, HU.decrease(pU, hU))
        };
      for (UU.nodes().forEach((function(UU) {
          let aU = UU === pU ? 0 : Number.POSITIVE_INFINITY;
          dU[UU] = {
            distance: aU,
            predecessor: ""
          }, HU.add(UU, aU)
        })); HU.size() > 0;) {
        cU = HU.removeMin();
        let UU = dU[cU];
        if (!UU || UU.distance === Number.POSITIVE_INFINITY) break;
        XU = UU, EU(cU).forEach(sU)
      }
      return dU
    }

    function IU(UU, pU, aU) {
      return UU.nodes().reduce((function(EU, cU) {
        return EU[cU] = FU(UU, cU, pU, aU), EU
      }), {})
    }

    function ZU(UU) {
      let pU = 0,
        aU = [],
        EU = {},
        cU = [];

      function XU(dU) {
        var HU;
        let sU = EU[dU] = {
          onStack: !0,
          lowlink: pU,
          index: pU++
        };
        if (aU.push(dU), null == (HU = UU.successors(dU)) || HU.forEach((function(UU) {
            if (UU in EU) {
              let pU = EU[UU];
              null != pU && pU.onStack && (sU.lowlink = Math.min(sU.lowlink, pU.index))
            } else {
              XU(UU);
              let pU = EU[UU];
              pU && (sU.lowlink = Math.min(sU.lowlink, pU.lowlink))
            }
          })), sU.lowlink === sU.index) {
          let UU, pU = [];
          do {
            UU = aU.pop();
            let cU = EU[UU];
            cU && (cU.onStack = !1), pU.push(UU)
          } while (dU !== UU);
          cU.push(pU)
        }
      }
      return UU.nodes().forEach((function(UU) {
        UU in EU || XU(UU)
      })), cU
    }

    function xU(UU) {
      return ZU(UU).filter((function(pU) {
        var aU;
        let EU = pU[0];
        return !!EU && (pU.length > 1 || 1 === pU.length && (null != (aU = UU.outEdges(EU, EU)) ? aU : []).length > 0)
      }))
    }
    var zU = () => 1;

    function BU(UU, pU, aU) {
      return uU(UU, pU || zU, aU || function(pU) {
        var aU;
        return null != (aU = UU.outEdges(pU)) ? aU : []
      })
    }

    function uU(UU, pU, aU) {
      let EU = {},
        cU = UU.nodes();
      return cU.forEach((function(UU) {
        let XU = {};
        EU[UU] = XU, XU[UU] = {
          distance: 0,
          predecessor: ""
        }, cU.forEach((function(pU) {
          UU !== pU && (XU[pU] = {
            distance: Number.POSITIVE_INFINITY,
            predecessor: ""
          })
        })), aU(UU).forEach((function(aU) {
          let EU = aU.v === UU ? aU.w : aU.v,
            cU = pU(aU);
          XU[EU] = {
            distance: cU,
            predecessor: UU
          }
        }))
      })), cU.forEach((function(UU) {
        let pU = EU[UU];
        pU && cU.forEach((function(aU) {
          let XU = EU[aU];
          XU && cU.forEach((function(aU) {
            let EU = XU[UU],
              cU = pU[aU],
              dU = XU[aU];
            if (EU && cU && dU) {
              let UU = EU.distance + cU.distance;
              UU < dU.distance && (dU.distance = UU, dU.predecessor = cU.predecessor)
            }
          }))
        }))
      })), EU
    }
    var YU = class extends Error {
      constructor(UU) {
        super(UU), this.name = "CycleException"
      }
    };

    function NU(UU) {
      let pU = {},
        aU = {},
        EU = [];
      if (UU.sinks().forEach((function cU(XU) {
          var dU;
          if (XU in aU) throw new YU;
          XU in pU || (aU[XU] = !0, pU[XU] = !0, null == (dU = UU.predecessors(XU)) || dU.forEach(cU), delete aU[XU], EU.push(XU))
        })), Object.keys(pU).length !== UU.nodeCount()) throw new YU;
      return EU
    }

    function LU(UU) {
      try {
        NU(UU)
      } catch (pU) {
        if (pU instanceof YU) return !1;
        throw pU
      }
      return !0
    }

    function GU(UU, pU, aU, EU, cU) {
      Array.isArray(pU) || (pU = [pU]);
      let XU = pU => {
          var aU;
          return null != (aU = UU.isDirected() ? UU.successors(pU) : UU.neighbors(pU)) ? aU : []
        },
        dU = {};
      return pU.forEach((function(pU) {
        if (!UU.hasNode(pU)) throw new Error("Graph does not have node: " + pU);
        cU = SU(UU, pU, "post" === aU, dU, XU, EU, cU)
      })), cU
    }

    function SU(UU, pU, aU, EU, cU, XU, dU) {
      return pU in EU || (EU[pU] = !0, aU || (dU = XU(dU, pU)), cU(pU).forEach((function(pU) {
        dU = SU(UU, pU, aU, EU, cU, XU, dU)
      })), aU && (dU = XU(dU, pU))), dU
    }

    function iU(UU, pU, aU) {
      return GU(UU, pU, aU, (function(UU, pU) {
        return UU.push(pU), UU
      }), [])
    }

    function jU(UU, pU) {
      return iU(UU, pU, "post")
    }

    function eU(UU, pU) {
      return iU(UU, pU, "pre")
    }

    function QU(UU, pU) {
      var aU;
      let EU, cU = new hU,
        XU = {},
        dU = new lU;

      function HU(UU) {
        let aU = UU.v === EU ? UU.w : UU.v,
          cU = dU.priority(aU);
        if (void 0 !== cU) {
          let HU = pU(UU);
          HU < cU && (XU[aU] = EU, dU.decrease(aU, HU))
        }
      }
      if (0 === UU.nodeCount()) return cU;
      UU.nodes().forEach((function(UU) {
        dU.add(UU, Number.POSITIVE_INFINITY), cU.setNode(UU)
      }));
      let sU = UU.nodes()[0];
      void 0 !== sU && dU.decrease(sU, 0);
      let DU = !1;
      for (; dU.size() > 0;) {
        if (EU = dU.removeMin(), EU in XU) cU.setEdge(EU, XU[EU]);
        else {
          if (DU) throw new Error("Input graph is not connected: " + UU);
          DU = !0
        }
        null == (aU = UU.nodeEdges(EU)) || aU.forEach(HU)
      }
      return cU
    }

    function tU(UU, pU, aU, EU) {
      return JU(UU, pU, aU, null != EU ? EU : pU => {
        var aU;
        return null != (aU = UU.outEdges(pU)) ? aU : []
      })
    }

    function JU(UU, pU, aU, EU) {
      if (void 0 === aU) return FU(UU, pU, aU, EU);
      let cU = !1,
        XU = UU.nodes();
      for (let dU = 0; dU < XU.length; dU++) {
        let HU = XU[dU];
        if (void 0 === HU) continue;
        let sU = EU(HU);
        for (let UU = 0; UU < sU.length; UU++) {
          let pU = sU[UU];
          if (!pU) continue;
          let EU = pU.v === HU ? pU.v : pU.w;
          aU({
            v: EU,
            w: EU === pU.v ? pU.w : pU.v
          }) < 0 && (cU = !0)
        }
        if (cU) return fU(UU, pU, aU, EU)
      }
      return FU(UU, pU, aU, EU)
    }
    var yU = hU;

    function kU(UU, pU, aU, EU) {
      let cU = EU;
      for (; UU.hasNode(cU);) cU = Dp(EU);
      return aU.dummy = pU, UU.setNode(cU, aU), cU
    }

    function oU(UU) {
      let pU = (new yU).setGraph(UU.graph());
      return UU.nodes().forEach((aU => pU.setNode(aU, UU.node(aU)))), UU.edges().forEach((aU => {
        let EU = pU.edge(aU.v, aU.w) || {
            weight: 0,
            minlen: 1
          },
          cU = UU.edge(aU);
        pU.setEdge(aU.v, aU.w, {
          weight: EU.weight + cU.weight,
          minlen: Math.max(EU.minlen, cU.minlen)
        })
      })), pU
    }

    function gU(UU) {
      let pU = new yU({
        multigraph: UU.isMultigraph()
      }).setGraph(UU.graph());
      return UU.nodes().forEach((aU => {
        UU.children(aU).length || pU.setNode(aU, UU.node(aU))
      })), UU.edges().forEach((aU => {
        pU.setEdge(aU, UU.edge(aU))
      })), pU
    }

    function mU(UU, pU) {
      let aU, EU, cU = UU.x,
        XU = UU.y,
        dU = pU.x - cU,
        HU = pU.y - XU,
        sU = UU.width / 2,
        hU = UU.height / 2;
      if (!dU && !HU) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(HU) * sU > Math.abs(dU) * hU ? (HU < 0 && (hU = -hU), aU = hU * dU / HU, EU = hU) : (dU < 0 && (sU = -sU), aU = sU, EU = sU * HU / dU), {
        x: cU + aU,
        y: XU + EU
      }
    }

    function wU(UU) {
      let pU = vp(Xp(UU) + 1).map((() => []));
      return UU.nodes().forEach((aU => {
        let EU = UU.node(aU),
          cU = EU.rank;
        void 0 !== cU && (pU[cU] || (pU[cU] = []), pU[cU][EU.order] = aU)
      })), pU
    }

    function OU(UU) {
      let pU = UU.nodes().map((pU => {
          let aU = UU.node(pU).rank;
          return void 0 === aU ? Number.MAX_VALUE : aU
        })),
        aU = cp(Math.min, pU);
      UU.nodes().forEach((pU => {
        let EU = UU.node(pU);
        Object.hasOwn(EU, "rank") && (EU.rank -= aU)
      }))
    }

    function Up(UU) {
      let pU = UU.nodes().map((pU => UU.node(pU).rank)).filter((UU => void 0 !== UU)),
        aU = cp(Math.min, pU),
        EU = [];
      UU.nodes().forEach((pU => {
        let cU = UU.node(pU).rank - aU;
        EU[cU] || (EU[cU] = []), EU[cU].push(pU)
      }));
      let cU = 0,
        XU = UU.graph().nodeRankFactor;
      Array.from(EU).forEach(((pU, aU) => {
        void 0 === pU && aU % XU !== 0 ? --cU : void 0 !== pU && cU && pU.forEach((pU => UU.node(pU).rank += cU))
      }))
    }

    function pp(UU, pU, aU, EU) {
      let cU = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (cU.rank = aU, cU.order = EU), kU(UU, "border", cU, pU)
    }

    function ap(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ep,
        aU = [];
      for (let EU = 0; EU < UU.length; EU += pU) {
        let cU = UU.slice(EU, EU + pU);
        aU.push(cU)
      }
      return aU
    }
    var Ep = 65535;

    function cp(UU, pU) {
      if (pU.length > Ep) {
        let aU = ap(pU);
        return UU(...aU.map((pU => UU(...pU))))
      }
      return UU(...pU)
    }

    function Xp(UU) {
      let pU = UU.nodes().map((pU => {
        let aU = UU.node(pU).rank;
        return void 0 === aU ? Number.MIN_VALUE : aU
      }));
      return cp(Math.max, pU)
    }

    function dp(UU, pU) {
      let aU = {
        lhs: [],
        rhs: []
      };
      return UU.forEach((UU => {
        pU(UU) ? aU.lhs.push(UU) : aU.rhs.push(UU)
      })), aU
    }

    function Hp(UU, pU) {
      let aU = Date.now();
      try {
        return pU()
      } finally {
        console.log(UU + " time: " + (Date.now() - aU) + "ms")
      }
    }

    function sp(UU, pU) {
      return pU()
    }
    var hp = 0;

    function Dp(UU) {
      return UU + "" + ++hp
    }

    function vp(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == pU && (pU = UU, UU = 0);
      let EU = UU => UU < pU;
      aU < 0 && (EU = UU => pU < UU);
      let cU = [];
      for (let XU = UU; EU(XU); XU += aU) cU.push(XU);
      return cU
    }

    function Ap(UU, pU) {
      let aU = {};
      for (let EU of pU) void 0 !== UU[EU] && (aU[EU] = UU[EU]);
      return aU
    }

    function np(UU, pU) {
      let aU;
      return aU = "string" == typeof pU ? UU => UU[pU] : pU, Object.entries(UU).reduce(((UU, pU) => {
        let [EU, cU] = pU;
        return UU[EU] = aU(cU, EU), UU
      }), {})
    }

    function Mp(UU, pU) {
      return UU.reduce(((UU, aU, EU) => (UU[aU] = pU[EU], UU)), {})
    }
    var Kp = "\0";

    function Vp(UU, pU, aU) {
      var EU, cU, XU, dU, HU, sU;
      if (!(UU && pU && aU && "edge" === pU.dummy && "edge" === aU.dummy && pU.edgeObj && aU.edgeObj && UU[pU.edgeObj.v] && UU[aU.edgeObj.v] && UU[pU.edgeObj.w] && UU[aU.edgeObj.w])) return 0;
      let hU = !0;
      pU.edgeObj.w === aU.edgeObj.w && (hU = !1);
      let DU = hU ? null != (cU = null == (EU = UU[pU.edgeObj.v]) ? void 0 : EU.rank) ? cU : NaN : null != (dU = null == (XU = UU[pU.edgeObj.w]) ? void 0 : XU.rank) ? dU : NaN,
        vU = Object.entries(UU).find((UU => {
          var aU, EU;
          return (null == (aU = UU[1].edgeObj) ? void 0 : aU.v) === pU.edgeObj.v && (null == (EU = UU[1].edgeObj) ? void 0 : EU.w) === pU.edgeObj.w && UU[1].rank === DU
        })),
        AU = Object.entries(UU).find((UU => {
          var pU, EU;
          return (null == (pU = UU[1].edgeObj) ? void 0 : pU.v) === aU.edgeObj.v && (null == (EU = UU[1].edgeObj) ? void 0 : EU.w) === aU.edgeObj.w && UU[1].rank === DU
        }));
      if (!vU || !AU) return 0;
      let nU = null != (HU = vU[1].order) ? HU : NaN,
        MU = null != (sU = AU[1].order) ? sU : NaN;
      return isNaN(nU - MU) ? 0 : nU - MU
    }
    var bp = "3.1.1";

    function Cp(UU) {
      UU._prev._next = UU._next, UU._next._prev = UU._prev, delete UU._next, delete UU._prev
    }

    function rp(UU, pU) {
      if ("_next" !== UU && "_prev" !== UU) return pU
    }
    var Tp = class {
        constructor() {
          XU(this, "_sentinel");
          let UU = {};
          UU._next = UU._prev = UU, this._sentinel = UU
        }
        dequeue() {
          let UU = this._sentinel,
            pU = UU._prev;
          if (pU !== UU) return Cp(pU), pU
        }
        enqueue(UU) {
          let pU = this._sentinel;
          UU._prev && UU._next && Cp(UU), UU._next = pU._next, pU._next._prev = UU, pU._next = UU, UU._prev = pU
        }
        toString() {
          let UU = [],
            pU = this._sentinel,
            aU = pU._prev;
          for (; aU !== pU;) UU.push(JSON.stringify(aU, rp)), aU = aU._prev;
          return "[" + UU.join(", ") + "]"
        }
      },
      fp = () => 1;

    function Wp(UU, pU) {
      if (UU.nodeCount() <= 1) return [];
      let aU = Rp(UU, pU || fp);
      return qp(aU.graph, aU.buckets, aU.zeroIdx).flatMap((pU => UU.outEdges(pU.v, pU.w) || []))
    }

    function qp(UU, pU, aU) {
      var EU;
      let cU, XU = [],
        dU = pU[pU.length - 1],
        HU = pU[0];
      for (; UU.nodeCount();) {
        for (; cU = HU.dequeue();) lp(UU, pU, aU, cU);
        for (; cU = dU.dequeue();) lp(UU, pU, aU, cU);
        if (UU.nodeCount())
          for (let dU = pU.length - 2; dU > 0; --dU)
            if (cU = null == (EU = pU[dU]) ? void 0 : EU.dequeue(), cU) {
              XU = XU.concat(lp(UU, pU, aU, cU, !0) || []);
              break
            }
      }
      return XU
    }

    function lp(UU, pU, aU, EU, cU) {
      let XU = [],
        dU = cU ? XU : void 0;
      return (UU.inEdges(EU.v) || []).forEach((EU => {
        let dU = UU.edge(EU),
          HU = UU.node(EU.v);
        cU && XU.push({
          v: EU.v,
          w: EU.w
        }), HU.out -= dU, Fp(pU, aU, HU)
      })), (UU.outEdges(EU.v) || []).forEach((EU => {
        let cU = UU.edge(EU),
          XU = EU.w,
          dU = UU.node(XU);
        dU.in -= cU, Fp(pU, aU, dU)
      })), UU.removeNode(EU.v), dU
    }

    function Rp(UU, pU) {
      let aU = new yU,
        EU = 0,
        cU = 0;
      UU.nodes().forEach((UU => {
        aU.setNode(UU, {
          v: UU,
          in: 0,
          out: 0
        })
      })), UU.edges().forEach((UU => {
        let XU = aU.edge(UU.v, UU.w) || 0,
          dU = pU(UU),
          HU = XU + dU;
        aU.setEdge(UU.v, UU.w, HU);
        let sU = aU.node(UU.v),
          hU = aU.node(UU.w);
        cU = Math.max(cU, sU.out += dU), EU = Math.max(EU, hU.in += dU)
      }));
      let XU = Pp(cU + EU + 3).map((() => new Tp)),
        dU = EU + 1;
      return aU.nodes().forEach((UU => {
        Fp(XU, dU, aU.node(UU))
      })), {
        graph: aU,
        buckets: XU,
        zeroIdx: dU
      }
    }

    function Fp(UU, pU, aU) {
      var EU, cU, XU;
      aU.out ? aU.in ? null == (XU = UU[aU.out - aU.in + pU]) || XU.enqueue(aU) : null == (cU = UU[UU.length - 1]) || cU.enqueue(aU) : null == (EU = UU[0]) || EU.enqueue(aU)
    }

    function Pp(UU) {
      let pU = [];
      for (let aU = 0; aU < UU; aU++) pU.push(aU);
      return pU
    }

    function Ip(UU, pU) {
      var aU;
      ("greedy" === UU.graph().acyclicer ? Wp(UU, (aU = UU, UU => aU.edge(UU).weight)) : Zp(UU, null != pU ? pU : null)).forEach((pU => {
        let aU = UU.edge(pU);
        UU.removeEdge(pU), aU.forwardName = pU.name, aU.reversed = !0, UU.setEdge(pU.w, pU.v, aU, Dp("rev"))
      }))
    }

    function Zp(UU, pU) {
      let aU = [],
        EU = {},
        cU = {};
      let XU = function pU(XU) {
        Object.hasOwn(cU, XU) || (cU[XU] = !0, EU[XU] = !0, UU.outEdges(XU).forEach((UU => {
          Object.hasOwn(EU, UU.w) ? aU.push(UU) : pU(UU.w)
        })), delete EU[XU])
      };
      return pU && "function" == typeof pU.node && (XU = function XU(dU) {
        var HU;
        Object.hasOwn(cU, dU) || (cU[dU] = !0, EU[dU] = !0, null == (HU = UU.outEdges(dU)) || HU.forEach((cU => {
          var HU, sU;
          Object.hasOwn(EU, cU.w) || (null == (HU = pU.node(dU)) ? void 0 : HU.rank) > (null == (sU = pU.node(cU.w)) ? void 0 : sU.rank) && zp(UU, cU.w, cU) ? aU.push(cU) : XU(cU.w)
        })), delete EU[dU])
      }), UU.sources().forEach(XU), UU.nodes().forEach(XU), aU
    }

    function xp(UU) {
      UU.edges().forEach((pU => {
        let aU = UU.edge(pU);
        if (aU.reversed) {
          UU.removeEdge(pU);
          let EU = aU.forwardName;
          delete aU.reversed, delete aU.forwardName, UU.setEdge(pU.w, pU.v, aU, EU)
        }
      }))
    }

    function zp(UU, pU, aU) {
      let EU = new Set;
      return function pU(cU) {
        var XU;
        if (UU.sources().includes(cU)) return !0;
        EU.add(cU);
        for (let dU of null != (XU = UU.inEdges(cU)) ? XU : [])
          if ((dU.v !== aU.v || dU.w !== aU.w) && !EU.has(dU.v) && pU(dU.v)) return !0;
        return !1
      }(pU)
    }

    function Bp(UU) {
      UU.graph().dummyChains = [], UU.edges().forEach((pU => Yp(UU, pU)))
    }

    function Yp(UU, pU) {
      let aU, EU, cU, XU = pU.v,
        dU = UU.node(XU).rank,
        HU = pU.w,
        sU = UU.node(HU).rank,
        hU = pU.name,
        DU = UU.edge(pU),
        vU = DU.labelRank;
      if (sU !== dU + 1) {
        for (UU.removeEdge(pU), cU = 0, ++dU; dU < sU; ++cU, ++dU) DU.points = [], EU = {
          width: 0,
          height: 0,
          edgeLabel: DU,
          edgeObj: pU,
          rank: dU
        }, aU = kU(UU, "edge", EU, "_d"), dU === vU && (EU.width = DU.width, EU.height = DU.height, EU.dummy = "edge-label", EU.labelpos = DU.labelpos), UU.setEdge(XU, aU, {
          weight: DU.weight
        }, hU), 0 === cU && UU.graph().dummyChains.push(aU), XU = aU;
        UU.setEdge(XU, HU, {
          weight: DU.weight
        }, hU)
      }
    }

    function Np(UU) {
      UU.graph().dummyChains.forEach((pU => {
        let aU, EU = UU.node(pU),
          cU = EU.edgeLabel;
        for (UU.setEdge(EU.edgeObj, cU); EU.dummy;) aU = UU.successors(pU)[0], UU.removeNode(pU), cU.points.push({
          x: EU.x,
          y: EU.y
        }), "edge-label" === EU.dummy && (cU.x = EU.x, cU.y = EU.y, cU.width = EU.width, cU.height = EU.height), pU = aU, EU = UU.node(pU)
      }))
    }

    function Lp(UU) {
      let pU = {};
      UU.sources().forEach((function aU(EU) {
        let cU = UU.node(EU);
        if (Object.hasOwn(pU, EU)) return cU.rank;
        pU[EU] = !0;
        let XU = UU.outEdges(EU),
          dU = XU ? XU.map((pU => null == pU ? Number.POSITIVE_INFINITY : aU(pU.w) - UU.edge(pU).minlen)) : [],
          HU = cp(Math.min, dU);
        return HU === Number.POSITIVE_INFINITY && (HU = 0), cU.rank = HU
      }))
    }

    function Gp(UU, pU) {
      return UU.node(pU.w).rank - UU.node(pU.v).rank - UU.edge(pU).minlen
    }
    var Sp = function(UU) {
      let pU = new yU({
          directed: !1
        }),
        aU = UU.nodes();
      if (0 === aU.length) throw new Error("Graph must have at least one node");
      let EU, cU, XU = aU[0],
        dU = UU.nodeCount();
      for (pU.setNode(XU, {}); ip(pU, UU) < dU && (EU = jp(pU, UU), EU);) cU = pU.hasNode(EU.v) ? Gp(UU, EU) : -Gp(UU, EU), ep(pU, UU, cU);
      return pU
    };

    function ip(UU, pU) {
      return UU.nodes().forEach((function aU(EU) {
        let cU = pU.nodeEdges(EU);
        cU && cU.forEach((cU => {
          let XU = cU.v,
            dU = EU === XU ? cU.w : XU;
          !UU.hasNode(dU) && !Gp(pU, cU) && (UU.setNode(dU, {}), UU.setEdge(EU, dU, {}), aU(dU))
        }))
      })), UU.nodeCount()
    }

    function jp(UU, pU) {
      return pU.edges().reduce(((aU, EU) => {
        let cU = Number.POSITIVE_INFINITY;
        return UU.hasNode(EU.v) !== UU.hasNode(EU.w) && (cU = Gp(pU, EU)), cU < aU[0] ? [cU, EU] : aU
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function ep(UU, pU, aU) {
      UU.nodes().forEach((UU => pU.node(UU).rank += aU))
    }
    var {
      preorder: Qp,
      postorder: tp
    } = rU, Jp = yp;

    function yp(UU) {
      Lp(UU = oU(UU));
      let pU, aU, EU = Sp(UU);
      for (mp(EU), kp(EU, UU); pU = Op(EU);) aU = Ua(EU, UU, pU), pa(EU, UU, pU, aU)
    }

    function kp(UU, pU) {
      let aU = tp(UU, UU.nodes());
      aU = aU.slice(0, aU.length - 1), aU.forEach((aU => op(UU, pU, aU)))
    }

    function op(UU, pU, aU) {
      let EU = UU.node(aU).parent;
      UU.edge(aU, EU).cutvalue = gp(UU, pU, aU)
    }

    function gp(UU, pU, aU) {
      let EU = UU.node(aU).parent,
        cU = !0,
        XU = pU.edge(aU, EU),
        dU = 0;
      XU || (cU = !1, XU = pU.edge(EU, aU)), dU = XU.weight;
      let HU = pU.nodeEdges(aU);
      return HU && HU.forEach((XU => {
        let HU = XU.v === aU,
          sU = HU ? XU.w : XU.v;
        if (sU !== EU) {
          let EU = HU === cU,
            hU = pU.edge(XU).weight;
          if (dU += EU ? hU : -hU, Ea(UU, aU, sU)) {
            let pU = UU.edge(aU, sU).cutvalue;
            dU += EU ? -pU : pU
          }
        }
      })), dU
    }

    function mp(UU, pU) {
      arguments.length < 2 && (pU = UU.nodes()[0]), wp(UU, {}, 1, pU)
    }

    function wp(UU, pU, aU, EU, cU) {
      let XU = aU,
        dU = UU.node(EU);
      pU[EU] = !0;
      let HU = UU.neighbors(EU);
      return HU && HU.forEach((cU => {
        Object.hasOwn(pU, cU) || (aU = wp(UU, pU, aU, cU, EU))
      })), dU.low = XU, dU.lim = aU++, cU ? dU.parent = cU : delete dU.parent, aU
    }

    function Op(UU) {
      return UU.edges().find((pU => UU.edge(pU).cutvalue < 0))
    }

    function Ua(UU, pU, aU) {
      let EU = aU.v,
        cU = aU.w;
      pU.hasEdge(EU, cU) || (EU = aU.w, cU = aU.v);
      let XU = UU.node(EU),
        dU = UU.node(cU),
        HU = XU,
        sU = !1;
      return XU.lim > dU.lim && (HU = dU, sU = !0), pU.edges().filter((pU => sU === ca(UU, UU.node(pU.v), HU) && sU !== ca(UU, UU.node(pU.w), HU))).reduce(((UU, aU) => Gp(pU, aU) < Gp(pU, UU) ? aU : UU))
    }

    function pa(UU, pU, aU, EU) {
      let cU = aU.v,
        XU = aU.w;
      UU.removeEdge(cU, XU), UU.setEdge(EU.v, EU.w, {}), mp(UU), kp(UU, pU), aa(UU, pU)
    }

    function aa(UU, pU) {
      let aU = UU.nodes().find((pU => !UU.node(pU).parent));
      if (!aU) return;
      let EU = Qp(UU, [aU]);
      EU = EU.slice(1), EU.forEach((aU => {
        let EU = UU.node(aU).parent,
          cU = pU.edge(aU, EU),
          XU = !1;
        cU || (cU = pU.edge(EU, aU), XU = !0), pU.node(aU).rank = pU.node(EU).rank + (XU ? cU.minlen : -cU.minlen)
      }))
    }

    function Ea(UU, pU, aU) {
      return UU.hasEdge(pU, aU)
    }

    function ca(UU, pU, aU) {
      return aU.low <= pU.lim && pU.lim <= aU.lim
    }
    yp.initLowLimValues = mp, yp.initCutValues = kp, yp.calcCutValue = gp, yp.leaveEdge = Op, yp.enterEdge = Ua, yp.exchangeEdges = pa;
    var Xa = function(UU) {
      let pU = UU.graph().ranker;
      if ("function" == typeof pU) return pU(UU);
      switch (pU) {
        case "network-simplex":
        default:
          sa(UU);
          break;
        case "tight-tree":
          Ha(UU);
          break;
        case "longest-path":
          da(UU);
        case "none":
      }
    };
    var da = Lp;

    function Ha(UU) {
      Lp(UU), Sp(UU)
    }

    function sa(UU) {
      Jp(UU)
    }
    var ha = function(UU) {
      let pU = va(UU),
        aU = UU.graph();
      if (!Array.isArray(aU.dummyChains)) return;
      aU.dummyChains.forEach((aU => {
        let EU = UU.node(aU),
          cU = EU.edgeObj,
          XU = Da(UU, pU, cU.v, cU.w),
          dU = XU.path,
          HU = XU.lca,
          sU = 0,
          hU = dU[sU],
          DU = !0;
        for (; aU !== cU.w;) {
          if (EU = UU.node(aU), DU) {
            for (;
              (hU = dU[sU]) !== HU && UU.node(hU).maxRank < EU.rank;) sU++;
            hU === HU && (DU = !1)
          }
          if (!DU) {
            for (; sU < dU.length - 1 && UU.node(dU[sU + 1]).minRank <= EU.rank;) sU++;
            hU = dU[sU]
          }
          void 0 !== hU && UU.setParent(aU, hU), aU = UU.successors(aU)[0]
        }
      }))
    };

    function Da(UU, pU, aU, EU) {
      let cU, XU = [],
        dU = [],
        HU = Math.min(pU[aU].low, pU[EU].low),
        sU = Math.max(pU[aU].lim, pU[EU].lim);
      cU = aU;
      do {
        cU = UU.parent(cU), XU.push(cU)
      } while (cU && (pU[cU].low > HU || sU > pU[cU].lim));
      let hU = cU,
        DU = EU;
      for (;
        (DU = UU.parent(DU)) !== hU;) dU.push(DU);
      return {
        path: XU.concat(dU.reverse()),
        lca: hU
      }
    }

    function va(UU) {
      let pU = {},
        aU = 0;
      return UU.children(Kp).forEach((function EU(cU) {
        let XU = aU;
        UU.children(cU).forEach(EU), pU[cU] = {
          low: XU,
          lim: aU++
        }
      })), pU
    }

    function Aa(UU) {
      let pU = kU(UU, "root", {}, "_root"),
        aU = Ma(UU),
        EU = Object.values(aU),
        cU = cp(Math.max, EU) - 1,
        XU = 2 * cU + 1;
      UU.graph().nestingRoot = pU, UU.edges().forEach((pU => UU.edge(pU).minlen *= XU));
      let dU = Ka(UU) + 1;
      UU.children(Kp).forEach((EU => {
        na(UU, pU, XU, dU, cU, aU, EU)
      })), UU.graph().nodeRankFactor = XU
    }

    function na(UU, pU, aU, EU, cU, XU, dU) {
      var HU;
      let sU = UU.children(dU);
      if (!sU.length) return void(dU !== pU && UU.setEdge(pU, dU, {
        weight: 0,
        minlen: aU
      }));
      let hU = pp(UU, "_bt"),
        DU = pp(UU, "_bb"),
        vU = UU.node(dU);
      UU.setParent(hU, dU), vU.borderTop = hU, UU.setParent(DU, dU), vU.borderBottom = DU, sU.forEach((HU => {
        var sU;
        na(UU, pU, aU, EU, cU, XU, HU);
        let vU = UU.node(HU),
          AU = vU.borderTop ? vU.borderTop : HU,
          nU = vU.borderBottom ? vU.borderBottom : HU,
          MU = vU.borderTop ? EU : 2 * EU,
          KU = AU !== nU ? 1 : cU - (null != (sU = XU[dU]) ? sU : 0) + 1;
        UU.setEdge(hU, AU, {
          weight: MU,
          minlen: KU,
          nestingEdge: !0
        }), UU.setEdge(nU, DU, {
          weight: MU,
          minlen: KU,
          nestingEdge: !0
        })
      })), UU.parent(dU) || UU.setEdge(pU, hU, {
        weight: 0,
        minlen: cU + (null != (HU = XU[dU]) ? HU : 0)
      })
    }

    function Ma(UU) {
      let pU = {};

      function aU(EU, cU) {
        let XU = UU.children(EU);
        XU && XU.length && XU.forEach((UU => aU(UU, cU + 1))), pU[EU] = cU
      }
      return UU.children(Kp).forEach((UU => aU(UU, 1))), pU
    }

    function Ka(UU) {
      return UU.edges().reduce(((pU, aU) => pU + UU.edge(aU).weight), 0)
    }

    function Va(UU) {
      let pU = UU.graph();
      UU.removeNode(pU.nestingRoot), delete pU.nestingRoot, UU.edges().forEach((pU => {
        UU.edge(pU).nestingEdge && UU.removeEdge(pU)
      }))
    }
    var ba = function(UU) {
      UU.children(Kp).forEach((function pU(aU) {
        let EU = UU.children(aU),
          cU = UU.node(aU);
        if (EU.length && EU.forEach(pU), cU && Object.hasOwn(cU, "minRank")) {
          cU.borderLeft = [], cU.borderRight = [];
          for (let pU = cU.minRank, EU = cU.maxRank + 1; pU < EU; ++pU) Ca(UU, "borderLeft", "_bl", aU, cU, pU), Ca(UU, "borderRight", "_br", aU, cU, pU)
        }
      }))
    };

    function Ca(UU, pU, aU, EU, cU, XU) {
      let dU = {
          width: 0,
          height: 0,
          rank: XU,
          borderType: pU
        },
        HU = cU[pU][XU - 1],
        sU = kU(UU, "border", dU, aU);
      cU[pU][XU] = sU, UU.setParent(sU, EU), HU && UU.setEdge(HU, sU, {
        weight: 1
      })
    }

    function ra(UU) {
      var pU;
      let aU = null == (pU = UU.graph().rankdir) ? void 0 : pU.toLowerCase();
      ("lr" === aU || "rl" === aU) && fa(UU)
    }

    function Ta(UU) {
      var pU;
      let aU = null == (pU = UU.graph().rankdir) ? void 0 : pU.toLowerCase();
      ("bt" === aU || "rl" === aU) && qa(UU), ("lr" === aU || "rl" === aU) && (Ra(UU), fa(UU))
    }

    function fa(UU) {
      UU.nodes().forEach((pU => Wa(UU.node(pU)))), UU.edges().forEach((pU => Wa(UU.edge(pU))))
    }

    function Wa(UU) {
      let pU = UU.width;
      UU.width = UU.height, UU.height = pU
    }

    function qa(UU) {
      UU.nodes().forEach((pU => la(UU.node(pU)))), UU.edges().forEach((pU => {
        var aU;
        let EU = UU.edge(pU);
        null == (aU = EU.points) || aU.forEach(la), Object.hasOwn(EU, "y") && la(EU)
      }))
    }

    function la(UU) {
      UU.y = -UU.y
    }

    function Ra(UU) {
      UU.nodes().forEach((pU => Fa(UU.node(pU)))), UU.edges().forEach((pU => {
        var aU;
        let EU = UU.edge(pU);
        null == (aU = EU.points) || aU.forEach(Fa), Object.hasOwn(EU, "x") && Fa(EU)
      }))
    }

    function Fa(UU) {
      let pU = UU.x;
      UU.x = UU.y, UU.y = pU
    }

    function Pa(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        aU = {},
        EU = UU.nodes().filter((pU => !UU.children(pU).length)),
        cU = EU.map((pU => UU.node(pU).rank)),
        XU = vp(cp(Math.max, cU) + 1).map((() => []));

      function dU(aU, EU) {
        let cU = UU.node(aU),
          XU = UU.node(EU);
        return Vp(pU, cU, XU)
      }
      return EU.sort(((pU, aU) => UU.node(pU).rank - UU.node(aU).rank)).forEach((function pU(EU) {
        if (aU[EU]) return;
        aU[EU] = !0;
        let cU = UU.node(EU);
        XU[cU.rank].push(EU);
        let HU = UU.successors(EU);
        HU && [...HU].sort(((UU, pU) => dU(UU, pU))).forEach(pU)
      })), XU
    }

    function Ia(UU, pU) {
      let aU = 0;
      for (let EU = 1; EU < pU.length; ++EU) aU += Za(UU, pU[EU - 1], pU[EU]);
      return aU
    }

    function Za(UU, pU, aU) {
      let EU = Mp(aU, aU.map(((UU, pU) => pU))),
        cU = pU.flatMap((pU => {
          let aU = UU.outEdges(pU);
          return aU ? aU.map((pU => ({
            pos: EU[pU.w],
            weight: UU.edge(pU).weight
          }))).sort(((UU, pU) => UU.pos - pU.pos)) : []
        })),
        XU = 1;
      for (; XU < aU.length;) XU <<= 1;
      let dU = 2 * XU - 1;
      XU -= 1;
      let HU = new Array(dU).fill(0),
        sU = 0;
      return cU.forEach((UU => {
        let pU = UU.pos + XU;
        HU[pU] += UU.weight;
        let aU = 0;
        for (; pU > 0;) pU % 2 && (aU += HU[pU + 1]), pU = pU - 1 >> 1, HU[pU] += UU.weight;
        sU += UU.weight * aU
      })), sU
    }

    function xa(UU) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((pU => {
        let aU = UU.inEdges(pU);
        if (!aU || !aU.length) return {
          v: pU
        };
        {
          let EU = aU.reduce(((pU, aU) => {
            let EU = UU.edge(aU),
              cU = UU.node(aU.v);
            return {
              sum: pU.sum + EU.weight * cU.order,
              weight: pU.weight + EU.weight
            }
          }), {
            sum: 0,
            weight: 0
          });
          return {
            v: pU,
            barycenter: EU.sum / EU.weight,
            weight: EU.weight
          }
        }
      }))
    }

    function za(UU, pU) {
      let aU = {};
      return UU.forEach(((UU, pU) => {
        let EU = {
          indegree: 0,
          in: [],
          out: [],
          vs: [UU.v],
          i: pU
        };
        void 0 !== UU.barycenter && (EU.barycenter = UU.barycenter, EU.weight = UU.weight), aU[UU.v] = EU
      })), pU.edges().forEach((UU => {
        let pU = aU[UU.v],
          EU = aU[UU.w];
        void 0 !== pU && void 0 !== EU && (EU.indegree++, pU.out.push(EU))
      })), Ba(Object.values(aU).filter((UU => !UU.indegree)))
    }

    function Ba(UU) {
      let pU = [];

      function aU(UU) {
        return pU => {
          pU.merged || (void 0 === pU.barycenter || void 0 === UU.barycenter || pU.barycenter >= UU.barycenter) && ua(UU, pU)
        }
      }

      function EU(pU) {
        return aU => {
          aU.in.push(pU), 0 === --aU.indegree && UU.push(aU)
        }
      }
      for (; UU.length;) {
        let cU = UU.pop();
        pU.push(cU), cU.in.reverse().forEach(aU(cU)), cU.out.forEach(EU(cU))
      }
      return pU.filter((UU => !UU.merged)).map((UU => Ap(UU, ["vs", "i", "barycenter", "weight"])))
    }

    function ua(UU, pU) {
      let aU = 0,
        EU = 0;
      UU.weight && (aU += UU.barycenter * UU.weight, EU += UU.weight), pU.weight && (aU += pU.barycenter * pU.weight, EU += pU.weight), UU.vs = pU.vs.concat(UU.vs), UU.barycenter = aU / EU, UU.weight = EU, UU.i = Math.min(pU.i, UU.i), pU.merged = !0
    }

    function Ya(UU, pU, aU, EU, cU) {
      let XU = {},
        dU = null,
        HU = null,
        sU = cU;
      "boolean" == typeof pU ? (sU = pU, XU = {}) : pU && (XU = pU, dU = null != aU ? aU : null, HU = null != EU ? EU : null);
      let hU = dp(UU, (UU => Object.hasOwn(UU, "barycenter"))),
        DU = hU.lhs,
        vU = hU.rhs.sort(((UU, pU) => pU.i - UU.i)),
        AU = [],
        nU = 0,
        MU = 0,
        KU = 0;
      DU.sort(La(HU, dU, !!sU));
      for (let [bU, CU] of Object.entries(XU)) {
        let UU = DU.findIndex((UU => UU.vs[0] === bU));
        DU.splice(UU + 1, 0, CU)
      }
      KU = Na(AU, vU, KU), DU.forEach((UU => {
        KU += UU.vs.length, AU.push(UU.vs), nU += UU.barycenter * UU.weight, MU += UU.weight, KU = Na(AU, vU, KU)
      }));
      let VU = {
        vs: AU.flat(1)
      };
      return MU && (VU.barycenter = nU / MU, VU.weight = MU), VU
    }

    function Na(UU, pU, aU) {
      let EU;
      for (; pU.length && (EU = pU[pU.length - 1]).i <= aU;) pU.pop(), UU.push(EU.vs), aU++;
      return aU
    }

    function La(UU, pU, aU) {
      return (EU, cU) => {
        if (EU.barycenter < cU.barycenter) return -1;
        if (EU.barycenter > cU.barycenter) return 1;
        if (UU && ("string" == typeof EU.vs[0] || "string" == typeof cU.vs[0])) {
          let aU = UU.node(EU.vs[0]),
            XU = UU.node(cU.vs[0]),
            dU = Vp(pU, aU, XU);
          if (0 !== dU) return dU
        }
        return aU ? cU.i - EU.i : EU.i - cU.i
      }
    }

    function Ga(UU, pU, aU, EU, cU) {
      var XU, dU, HU, sU, hU, DU, vU, AU, nU, MU, KU;
      let VU = null,
        bU = cU;
      "boolean" == typeof EU ? (bU = EU, VU = null) : void 0 !== EU && (VU = EU);
      let CU = UU.children(pU),
        rU = UU.node(pU),
        TU = rU ? rU.borderLeft : void 0,
        fU = rU ? rU.borderRight : void 0,
        WU = {};
      TU && (CU = CU.filter((UU => UU !== TU && UU !== fU)));
      let qU = xa(UU, CU);
      qU.forEach((pU => {
        if (UU.children(pU.v).length) {
          let {
            result: EU
          } = Ga(UU, pU.v, aU, VU, bU);
          WU[pU.v] = EU, Object.hasOwn(EU, "barycenter") && ia(pU, EU)
        }
      }));
      let lU = za(qU, aU);
      Sa(lU, WU);
      let RU = {},
        FU = !1;
      for (let IU = 0; IU < lU.length; IU++)
        for (let pU = IU + 1; pU < lU.length; pU++)
          if (lU[IU] && lU[pU] && null != (XU = lU[IU]) && XU.barycenter && null != (dU = lU[pU]) && dU.barycenter && (null == (HU = lU[IU]) ? void 0 : HU.barycenter) === lU[pU].barycenter) {
            let aU = null != (hU = null == (sU = lU[IU]) ? void 0 : sU.vs[0]) ? hU : "",
              EU = null != (vU = null == (DU = lU[pU]) ? void 0 : DU.vs[0]) ? vU : "",
              cU = UU.node(aU),
              XU = UU.node(EU);
            if ("edge" === cU.dummy && "edge" === XU.dummy && (null == (AU = cU.edgeObj) ? void 0 : AU.v) === (null == (nU = XU.edgeObj) ? void 0 : nU.v) && (null == (MU = cU.edgeObj) ? void 0 : MU.w) === (null == (KU = XU.edgeObj) ? void 0 : KU.w)) {
              if (cU.edgeLabel.reversed) {
                RU[EU] = lU[IU], lU.splice(IU, 1), IU--;
                break
              }
              RU[aU] = lU[pU], lU.splice(pU, 1), pU--
            } else FU = !0
          } let PU = Ya(lU, RU, VU, UU, bU);
      if (TU && fU) {
        PU.vs = [TU, PU.vs, fU].flat(1);
        let pU = UU.predecessors(TU);
        if (pU && pU.length) {
          let aU = UU.node(pU[0]),
            EU = UU.predecessors(fU),
            cU = UU.node(EU[0]);
          Object.hasOwn(PU, "barycenter") || (PU.barycenter = 0, PU.weight = 0), PU.barycenter = (PU.barycenter * PU.weight + aU.order + cU.order) / (PU.weight + 2), PU.weight += 2
        }
      }
      return Object.defineProperty(PU, "result", {
        value: PU,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(PU, "usedBias", {
        value: FU,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), PU
    }

    function Sa(UU, pU) {
      UU.forEach((UU => {
        UU.vs = UU.vs.flatMap((UU => pU[UU] ? pU[UU].vs : UU))
      }))
    }

    function ia(UU, pU) {
      void 0 !== UU.barycenter ? (UU.barycenter = (UU.barycenter * UU.weight + pU.barycenter * pU.weight) / (UU.weight + pU.weight), UU.weight += pU.weight) : (UU.barycenter = pU.barycenter, UU.weight = pU.weight)
    }

    function ja(UU, pU, aU, EU) {
      EU || (EU = UU.nodes());
      let cU = ea(UU),
        XU = new yU({
          compound: !0
        }).setGraph({
          root: cU
        }).setDefaultNodeLabel((pU => UU.node(pU)));
      return EU.forEach((EU => {
        let dU = UU.node(EU),
          HU = UU.parent(EU);
        if (dU.rank === pU || dU.minRank <= pU && pU <= dU.maxRank) {
          XU.setNode(EU), XU.setParent(EU, HU || cU);
          let sU = UU[aU](EU);
          sU && sU.forEach((pU => {
            let aU = pU.v === EU ? pU.w : pU.v,
              cU = XU.edge(aU, EU),
              dU = void 0 !== cU ? cU.weight : 0;
            XU.setEdge(aU, EU, {
              weight: UU.edge(pU).weight + dU
            })
          })), Object.hasOwn(dU, "minRank") && XU.setNode(EU, {
            borderLeft: dU.borderLeft[pU],
            borderRight: dU.borderRight[pU]
          })
        }
      })), XU
    }

    function ea(UU) {
      let pU;
      for (; UU.hasNode(pU = Dp("_root")););
      return pU
    }

    function Qa(UU, pU, aU) {
      let EU, cU = {};
      aU.forEach((aU => {
        let XU, dU, HU = UU.parent(aU);
        for (; HU;) {
          if (XU = UU.parent(HU), XU ? (dU = cU[XU], cU[XU] = HU) : (dU = EU, EU = HU), dU && dU !== HU) return void pU.setEdge(dU, HU);
          HU = XU
        }
      }))
    }

    function ta(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof pU.customOrder) return void pU.customOrder(UU, ta);
      let EU = Xp(UU),
        cU = Ja(UU, vp(1, EU + 1), "inEdges"),
        XU = Ja(UU, vp(EU - 1, -1, -1), "outEdges"),
        dU = Pa(UU, aU);
      if (ka(UU, dU), pU.disableOptimalOrderHeuristic) return;
      let HU, sU = Number.POSITIVE_INFINITY,
        hU = pU.constraints || [];
      for (let DU = 0, vU = 0; vU < 4; ++DU, ++vU) {
        ya(DU % 2 ? cU : XU, DU % 4 >= 2, hU, aU), dU = wU(UU);
        let pU = Ia(UU, dU);
        pU < sU ? (vU = 0, HU = Object.assign({}, dU), sU = pU) : pU === sU && (HU = structuredClone(dU))
      }
      ka(UU, HU)
    }

    function Ja(UU, pU, aU) {
      let EU = new Map,
        cU = (UU, pU) => {
          EU.has(UU) || EU.set(UU, []), EU.get(UU).push(pU)
        };
      for (let XU of UU.nodes()) {
        let pU = UU.node(XU);
        if ("number" == typeof pU.rank && cU(pU.rank, XU), "number" == typeof pU.minRank && "number" == typeof pU.maxRank)
          for (let UU = pU.minRank; UU <= pU.maxRank; UU++) UU !== pU.rank && cU(UU, XU)
      }
      return pU.map((function(pU) {
        return ja(UU, pU, aU, EU.get(pU) || [])
      }))
    }

    function ya(UU, pU, aU, EU) {
      let cU = !0,
        XU = new yU;
      UU.forEach((function(UU) {
        aU.forEach((UU => XU.setEdge(UU.left, UU.right)));
        let dU = UU.graph().root,
          {
            result: HU,
            usedBias: sU
          } = Ga(UU, dU, XU, EU, cU);
        pU && sU && (cU = !cU), HU.vs.forEach(((pU, aU) => UU.node(pU).order = aU)), Qa(UU, XU, HU.vs)
      }))
    }

    function ka(UU, pU) {
      Object.values(pU).forEach((pU => pU.forEach(((pU, aU) => UU.node(pU).order = aU))))
    }

    function oa(UU, pU) {
      let aU = {};
      return pU.length && pU.reduce((function(pU, EU) {
        let cU = 0,
          XU = 0,
          dU = pU.length,
          HU = EU[EU.length - 1];
        return EU.forEach(((pU, sU) => {
          let hU = ma(UU, pU),
            DU = hU ? UU.node(hU).order : dU;
          (hU || pU === HU) && (EU.slice(XU, sU + 1).forEach((pU => {
            let EU = UU.predecessors(pU);
            EU && EU.forEach((EU => {
              let XU = UU.node(EU),
                dU = XU.order;
              (dU < cU || DU < dU) && (!XU.dummy || !UU.node(pU).dummy) && wa(aU, EU, pU)
            }))
          })), XU = sU + 1, cU = DU)
        })), EU
      })), aU
    }

    function ga(UU, pU) {
      let aU = {};

      function EU(pU, EU, cU, XU, dU) {
        vp(EU, cU).forEach((EU => {
          let cU = pU[EU];
          if (void 0 !== cU && UU.node(cU).dummy) {
            let pU = UU.predecessors(cU);
            pU && pU.forEach((pU => {
              if (void 0 === pU) return;
              let EU = UU.node(pU);
              EU.dummy && (EU.order < XU || EU.order > dU) && wa(aU, pU, cU)
            }))
          }
        }))
      }
      return pU.length && pU.reduce((function(pU, aU) {
        let cU = -1,
          XU = -1,
          dU = 0;
        return aU.forEach(((HU, sU) => {
          if ("border" === UU.node(HU).dummy) {
            let pU = UU.predecessors(HU);
            if (pU && pU.length) {
              let HU = pU[0];
              if (void 0 === HU) return;
              XU = UU.node(HU).order, EU(aU, dU, sU, cU, XU), dU = sU, cU = XU
            }
          }
          EU(aU, dU, aU.length, XU, pU.length)
        })), aU
      })), aU
    }

    function ma(UU, pU) {
      if (UU.node(pU).dummy) {
        let aU = UU.predecessors(pU);
        if (aU) return aU.find((pU => UU.node(pU).dummy))
      }
    }

    function wa(UU, pU, aU) {
      if (pU > aU) {
        let UU = pU;
        pU = aU, aU = UU
      }
      let EU = UU[pU];
      EU || (UU[pU] = EU = {}), EU[aU] = !0
    }

    function Oa(UU, pU, aU) {
      if (pU > aU) {
        let UU = pU;
        pU = aU, aU = UU
      }
      let EU = UU[pU];
      return void 0 !== EU && Object.hasOwn(EU, aU)
    }

    function UE(UU, pU, aU, EU, cU) {
      let XU = {},
        dU = {},
        HU = {};
      return pU.forEach((UU => {
        UU.forEach(((UU, pU) => {
          XU[UU] = UU, dU[UU] = UU, HU[UU] = pU
        }))
      })), pU.forEach((pU => {
        let sU = -1,
          hU = -1,
          DU = !1,
          vU = pU,
          AU = pU.findIndex((pU => (null == cU ? void 0 : cU.includes(pU)) || hE(pU, UU, cU)));
        AU > 0 && (vU = [pU[AU], ...pU.slice(0, AU), ...pU.slice(AU + 1)], DU = !0), vU.forEach((pU => {
          var vU;
          let AU = EU(pU);
          if (AU && AU.length) {
            null != cU && cU.includes(pU) && (AU = AU.filter((pU => hE(pU, UU, cU))));
            let EU = AU.sort(((UU, pU) => {
                let aU = HU[UU],
                  EU = HU[pU];
                return (void 0 !== aU ? aU : 0) - (void 0 !== EU ? EU : 0)
              })),
              nU = (EU.length - 1) / 2;
            for (let UU = Math.floor(nU), cU = Math.ceil(nU); UU <= cU; ++UU) {
              let cU = EU[UU];
              if (void 0 === cU) continue;
              let AU = HU[cU];
              if (void 0 !== AU && dU[pU] === pU && sU < AU && HU[cU] !== hU && !Oa(aU, pU, cU)) {
                let UU = XU[cU];
                void 0 !== UU && (dU[cU] = pU, dU[pU] = XU[pU] = UU, sU = AU, DU && (sU = -1, hU = null != (vU = HU[cU]) ? vU : -1, DU = !1))
              }
            }
          }
        }))
      })), {
        root: XU,
        align: dU
      }
    }

    function pE(UU, pU, aU, EU) {
      let cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        XU = {},
        dU = aE(UU, pU, aU, cU),
        HU = cU ? "borderLeft" : "borderRight";

      function sU(UU, pU) {
        let aU = dU.nodes().slice(),
          EU = {},
          cU = aU.pop();
        for (; cU;) {
          if (EU[cU]) UU(cU);
          else {
            EU[cU] = !0, aU.push(cU);
            for (let UU of pU(cU)) aU.push(UU)
          }
          cU = aU.pop()
        }
      }
      return sU((function(UU) {
        let pU = dU.inEdges(UU);
        XU[UU] = pU ? pU.reduce(((UU, pU) => {
          var aU;
          let EU = null != (aU = XU[pU.v]) ? aU : 0,
            cU = dU.edge(pU);
          return Math.max(UU, EU + (void 0 !== cU ? cU : 0))
        }), 0) : 0
      }), (function(UU) {
        return dU.predecessors(UU) || []
      })), sU((function(pU) {
        let aU = dU.outEdges(pU),
          EU = Number.POSITIVE_INFINITY;
        aU && (EU = aU.reduce(((UU, pU) => {
          let aU = XU[pU.w],
            EU = dU.edge(pU);
          return Math.min(UU, (void 0 !== aU ? aU : 0) - (void 0 !== EU ? EU : 0))
        }), Number.POSITIVE_INFINITY));
        let cU = UU.node(pU);
        EU !== Number.POSITIVE_INFINITY && cU.borderType !== HU && (XU[pU] = Math.max(void 0 !== XU[pU] ? XU[pU] : 0, EU))
      }), (function(UU) {
        return dU.successors(UU) || []
      })), Object.keys(EU).forEach((UU => {
        var pU;
        let EU = aU[UU];
        void 0 !== EU && (XU[UU] = null != (pU = XU[EU]) ? pU : 0)
      })), XU
    }

    function aE(UU, pU, aU, EU) {
      let cU = new yU,
        XU = UU.graph(),
        dU = HE(XU.nodesep, XU.edgesep, EU);
      return pU.forEach((pU => {
        let EU;
        pU.forEach((pU => {
          let XU = aU[pU];
          if (void 0 !== XU) {
            if (cU.setNode(XU), void 0 !== EU) {
              let HU = aU[EU];
              if (void 0 !== HU) {
                let aU = cU.edge(HU, XU);
                cU.setEdge(HU, XU, Math.max(dU(UU, pU, EU), aU || 0))
              }
            }
            EU = pU
          }
        }))
      })), cU
    }

    function EE(UU, pU) {
      return Object.values(pU).reduce(((pU, aU) => {
        let EU = Number.NEGATIVE_INFINITY,
          cU = Number.POSITIVE_INFINITY;
        Object.entries(aU).forEach((pU => {
          let [aU, XU] = pU, dU = sE(UU, aU) / 2;
          EU = Math.max(XU + dU, EU), cU = Math.min(XU - dU, cU)
        }));
        let XU = EU - cU;
        return XU < pU[0] && (pU = [XU, aU]), pU
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function cE(UU, pU) {
      let aU = Object.values(pU),
        EU = cp(Math.min, aU),
        cU = cp(Math.max, aU);
      ["u", "d"].forEach((aU => {
        ["l", "r"].forEach((XU => {
          let dU = aU + XU,
            HU = UU[dU];
          if (!HU || HU === pU) return;
          let sU = Object.values(HU),
            hU = EU - cp(Math.min, sU);
          "l" !== XU && (hU = cU - cp(Math.max, sU)), hU && (UU[dU] = np(HU, (UU => UU + hU)))
        }))
      }))
    }

    function XE(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
        aU = UU.ul;
      return aU ? np(aU, ((aU, EU) => {
        var cU, XU;
        if (pU) {
          let aU = pU.toLowerCase(),
            cU = UU[aU];
          if (cU && void 0 !== cU[EU]) return cU[EU]
        }
        let dU = Object.values(UU).map((UU => {
          let pU = UU[EU];
          return void 0 !== pU ? pU : 0
        })).sort(((UU, pU) => UU - pU));
        return ((null != (cU = dU[1]) ? cU : 0) + (null != (XU = dU[2]) ? XU : 0)) / 2
      })) : {}
    }

    function dE(UU, pU) {
      let aU, EU = wU(UU),
        cU = Object.assign(oa(UU, EU), ga(UU, EU)),
        XU = {};
      ["u", "d"].forEach((dU => {
        aU = "u" === dU ? EU : Object.values(EU).reverse(), ["l", "r"].forEach((EU => {
          "r" === EU && (aU = aU.map((UU => Object.values(UU).reverse())));
          let HU = UE(UU, aU, cU, (pU => ("u" === dU ? UU.predecessors(pU) : UU.successors(pU)) || []), pU),
            sU = pE(UU, aU, HU.root, HU.align, "r" === EU);
          "r" === EU && (sU = np(sU, (UU => -UU))), XU[dU + EU] = sU
        }))
      }));
      let dU = EE(UU, XU);
      return cE(XU, dU), XE(XU, UU.graph().align)
    }

    function HE(UU, pU, aU) {
      return (EU, cU, XU) => {
        let dU, HU = EU.node(cU),
          sU = EU.node(XU),
          hU = 0;
        if (hU += HU.width / 2, Object.hasOwn(HU, "labelpos")) switch (HU.labelpos.toLowerCase()) {
          case "l":
            dU = -HU.width / 2;
            break;
          case "r":
            dU = HU.width / 2
        }
        if (dU && (hU += aU ? dU : -dU), dU = void 0, hU += (HU.dummy ? pU : UU) / 2, hU += (sU.dummy ? pU : UU) / 2, hU += sU.width / 2, Object.hasOwn(sU, "labelpos")) switch (sU.labelpos.toLowerCase()) {
          case "l":
            dU = sU.width / 2;
            break;
          case "r":
            dU = -sU.width / 2
        }
        return dU && (hU += aU ? dU : -dU), hU
      }
    }

    function sE(UU, pU) {
      return UU.node(pU).width
    }

    function hE(UU, pU, aU) {
      var EU;
      if (!aU) return !1;
      let cU = null == (EU = pU.node(UU)) ? void 0 : EU.edgeObj;
      if (!cU || pU.node(UU).edgeLabel.reversed) return !1;
      let XU = aU.indexOf(null == cU ? void 0 : cU.v),
        dU = aU.indexOf(null == cU ? void 0 : cU.w);
      return -1 !== XU && -1 !== dU && XU === (dU + 1) % aU.length || XU === (dU - 1) % aU.length
    }

    function DE(UU, pU) {
      vE(UU = gU(UU)), Object.entries(dE(UU, pU)).forEach((pU => {
        let [aU, EU] = pU;
        return UU.node(aU).x = EU
      }))
    }

    function vE(UU) {
      let pU = wU(UU),
        aU = UU.graph(),
        EU = aU.ranksep,
        cU = aU.rankalign,
        XU = 0;
      pU.forEach((pU => {
        let aU = pU.reduce(((pU, aU) => {
          var EU;
          let cU = null != (EU = UU.node(aU).height) ? EU : 0;
          return pU > cU ? pU : cU
        }), 0);
        pU.forEach((pU => {
          let EU = UU.node(pU);
          EU.y = "top" === cU ? XU + EU.height / 2 : "bottom" === cU ? XU + aU - EU.height / 2 : XU + aU / 2
        })), XU += aU + EU
      }))
    }
    var AE = new WeakMap;

    function nE(UU) {
      return KE(UU, sp, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), UU
    }

    function ME(UU, pU, aU) {
      let EU = pU;
      for (; void 0 !== EU;) {
        let pU = UU.parent(EU);
        if (pU === aU) return EU;
        EU = pU
      }
    }

    function KE(UU, pU, aU) {
      var EU;
      let cU = UU.nodes().filter((pU => UU.children(pU).length)),
        XU = {};
      cU.forEach((EU => {
        let cU = UU.node(EU);
        if (cU && cU.rankdir) {
          let dU = new yU({
            multigraph: !0,
            compound: !0
          });
          dU.setGraph({
            rankdir: cU.rankdir
          });
          let HU = UU.children(EU);
          HU.forEach((pU => {
            let aU = {
              ...UU.node(pU)
            };
            dU.setNode(pU, aU);
            let cU = UU.parent(pU);
            cU && cU !== EU && HU.includes(cU) && dU.setParent(pU, cU)
          }));
          let sU = new Set;
          UU.edges().forEach((pU => {
            let aU = ME(UU, pU.v, EU),
              cU = ME(UU, pU.w, EU);
            if (aU && cU && aU !== cU) {
              let EU = `${aU}\0${cU}`;
              sU.has(EU) || (sU.add(EU), dU.setEdge(aU, cU, {
                ...UU.edge(pU)
              }))
            }
          })), KE(dU, pU, aU);
          let hU = FE(dU);
          VE(hU, pU, aU, null), bE(dU, hU);
          let DU = 1 / 0,
            vU = 1 / 0,
            AU = -1 / 0,
            nU = -1 / 0;
          dU.nodes().forEach((UU => {
            if (UU === EU) return;
            let pU = dU.node(UU);
            pU && "number" == typeof pU.x && "number" == typeof pU.y && "number" == typeof pU.width && "number" == typeof pU.height && (DU = Math.min(DU, pU.x - pU.width / 2), AU = Math.max(AU, pU.x + pU.width / 2), vU = Math.min(vU, pU.y - pU.height / 2), nU = Math.max(nU, pU.y + pU.height / 2))
          })), (!isFinite(DU) || !isFinite(vU) || !isFinite(AU) || !isFinite(nU)) && (DU = vU = 0, AU = nU = 0);
          let MU = AU - DU,
            KU = nU - vU;
          XU[EU] = {
            minX: DU,
            xc: vU,
            maxX: AU,
            zc: nU,
            width: MU,
            height: KU,
            offsetX: DU,
            offsetY: vU
          }, cU._dagreClusterSubgraph = dU
        }
      }));
      let dU = [],
        HU = pU => {
          let aU = [],
            EU = (UU.children(pU) || []).filter((UU => UU !== pU));
          for (; EU.length > 0;) {
            let pU = EU.shift();
            aU.push(pU), (UU.children(pU) || []).filter((UU => UU !== pU)).forEach((UU => EU.push(UU)))
          }
          return aU
        },
        sU = new Map;
      cU.forEach((pU => {
        let aU = UU.node(pU);
        aU && aU.rankdir && XU[pU] && sU.set(pU, (UU.children(pU) || []).filter((UU => UU !== pU)))
      }));
      let hU = new Set([...sU.values()].flat()),
        DU = new Map;
      sU.forEach(((UU, pU) => {
        hU.has(pU) || DU.set(pU, HU(pU))
      }));
      let vU = new Set([...DU.values()].flat()),
        AU = UU => {
          for (let [pU, aU] of DU)
            if (aU.includes(UU)) return pU;
          return UU
        },
        nU = [];
      UU.edges().forEach((pU => {
        (vU.has(pU.v) || vU.has(pU.w)) && nU.push({
          edge: pU,
          label: UU.edge(pU)
        })
      }));
      let MU = new Map;
      vU.forEach((pU => {
        let aU = UU.parent(pU);
        MU.set(pU, "string" == typeof aU ? aU : void 0)
      })), DU.forEach(((pU, aU) => {
        let EU = UU.node(aU),
          cU = [];
        pU.forEach((pU => {
          let aU = UU.node(pU);
          aU && (cU.push({
            id: pU,
            node: aU,
            parent: MU.get(pU)
          }), UU.removeNode(pU))
        }));
        let HU = nU.filter((UU => {
            let {
              edge: aU
            } = UU;
            return pU.includes(aU.v) || pU.includes(aU.w)
          })),
          sU = XU[aU];
        EU && (dU.push({
          clusterId: aU,
          subgraph: EU._dagreClusterSubgraph,
          bounds: sU,
          children: pU,
          removedNodes: cU,
          removedEdges: HU
        }), EU.width = sU.width, EU.height = sU.height)
      }));
      let KU = new Set;
      nU.forEach((pU => {
        let {
          edge: aU,
          label: EU
        } = pU, cU = AU(aU.v), XU = AU(aU.w);
        if (cU !== XU && UU.hasNode(cU) && UU.hasNode(XU)) {
          let pU = `${cU}\0${XU}`;
          KU.has(pU) || (KU.add(pU), UU.setEdge(cU, XU, {
            ...EU,
            width: 0,
            height: 0
          }))
        }
      }));
      let VU = FE(UU),
        bU = VE(VU, pU, aU, null != (EU = AE.get(UU)) ? EU : null);
      AE.set(UU, bU), bE(UU, VU), KU.forEach((pU => {
        let aU = pU.indexOf("\0"),
          EU = pU.slice(0, aU),
          cU = pU.slice(aU + 1);
        UU.hasEdge(EU, cU) && UU.removeEdge(EU, cU)
      })), dU.forEach((pU => {
        let {
          clusterId: aU,
          subgraph: EU,
          bounds: cU,
          removedNodes: XU,
          removedEdges: dU
        } = pU;
        var HU, sU;
        let hU = UU.node(aU),
          DU = null != (HU = null == hU ? void 0 : hU.x) ? HU : 0,
          vU = null != (sU = null == hU ? void 0 : hU.y) ? sU : 0,
          AU = (cU.minX + cU.maxX) / 2,
          nU = (cU.xc + cU.zc) / 2;
        XU.forEach((pU => {
          let {
            id: aU,
            node: EU,
            parent: cU
          } = pU;
          UU.setNode(aU, EU), void 0 !== cU && UU.setParent(aU, cU)
        })), dU.forEach((pU => {
          let {
            edge: aU,
            label: EU
          } = pU;
          UU.setEdge(aU, EU)
        })), EU.nodes().forEach((pU => {
          if (pU === aU) return;
          let cU = EU.node(pU),
            XU = UU.node(pU);
          XU && cU && "number" == typeof cU.x && "number" == typeof cU.y && (XU.x = DU + (cU.x - AU), XU.y = vU + (cU.y - nU))
        })), delete hU._dagreClusterSubgraph
      })), cU.forEach((pU => {
        var aU, EU;
        let cU = UU.node(pU),
          dU = XU[pU];
        if (cU && cU.rankdir && cU._dagreClusterSubgraph && dU) {
          let XU = cU._dagreClusterSubgraph,
            HU = null != (aU = cU.x) ? aU : 0,
            sU = null != (EU = cU.y) ? EU : 0,
            hU = (dU.minX + dU.maxX) / 2,
            DU = (dU.xc + dU.zc) / 2;
          XU.nodes().forEach((aU => {
            if (aU === pU) return;
            let EU = XU.node(aU),
              cU = UU.node(aU);
            if (cU && EU && "number" == typeof EU.x && "number" == typeof EU.y) {
              let UU = EU.x - hU,
                pU = EU.y - DU;
              cU.x = HU + UU, cU.y = sU + pU
            }
          })), delete cU._dagreClusterSubgraph
        }
      }))
    }

    function VE(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var cU, XU;
      let dU = !1 !== (null == aU ? void 0 : aU.useDynamic),
        HU = dU && null != (cU = null == EU ? void 0 : EU.graph) ? cU : null,
        sU = dU && null != (XU = null == EU ? void 0 : EU.rawNodes) ? XU : null;
      pU("    makeSpaceForEdgeLabels", (() => PE(UU))), pU("    removeSelfEdges", (() => LE(UU))), pU("    acyclic", (() => Ip(UU, HU))), pU("    nestingGraph.run", (() => Aa(UU))), pU("    rank", (() => Xa(gU(UU)))), pU("    injectEdgeLabelProxies", (() => IE(UU))), pU("    removeEmptyRanks", (() => Up(UU))), pU("    nestingGraph.cleanup", (() => Va(UU))), pU("    normalizeRanks", (() => OU(UU))), pU("    assignRankMinMax", (() => ZE(UU))), pU("    removeEdgeLabelProxies", (() => xE(UU))), pU("    normalize.run", (() => Bp(UU))), pU("    parentDummyChains", (() => ha(UU))), pU("    addBorderSegments", (() => ba(UU))), pU("    order", (() => ta(UU, aU, sU))), pU("    insertSelfEdges", (() => GE(UU))), pU("    adjustCoordinateSystem", (() => ra(UU))), pU("    position", (() => DE(UU, aU.corePath))), pU("    positionSelfEdges", (() => SE(UU)));
      let hU = JSON.parse(JSON.stringify(UU._nodes));
      return pU("    removeBorderNodes", (() => NE(UU))), pU("    normalize.undo", (() => Np(UU))), pU("    fixupEdgeLabelCoords", (() => uE(UU))), pU("    undoCoordinateSystem", (() => Ta(UU))), pU("    translateGraph", (() => zE(UU))), pU("    assignNodeIntersects", (() => BE(UU))), pU("    reversePoints", (() => YE(UU))), pU("    acyclic.undo", (() => xp(UU))), {
        graph: UU,
        rawNodes: hU
      }
    }

    function bE(UU, pU) {
      UU.nodes().forEach((aU => {
        let EU = UU.node(aU),
          cU = pU.node(aU);
        EU && (EU.x = cU.x, EU.y = cU.y, EU.order = cU.order, EU.rank = cU.rank, pU.children(aU).length && (EU.width = cU.width, EU.height = cU.height))
      })), UU.edges().forEach((aU => {
        let EU = UU.edge(aU),
          cU = pU.edge(aU);
        EU.points = cU.points, Object.hasOwn(cU, "x") && (EU.x = cU.x, EU.y = cU.y)
      })), UU.graph().width = pU.graph().width, UU.graph().height = pU.graph().height
    }
    var CE = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      rE = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      TE = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      fE = ["width", "height", "rank"],
      WE = {
        width: 0,
        height: 0
      },
      qE = ["minlen", "weight", "width", "height", "labeloffset"],
      lE = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      RE = ["labelpos"];

    function FE(UU) {
      let pU = new yU({
          multigraph: !0,
          compound: !0
        }),
        aU = jE(UU.graph());
      return pU.setGraph(Object.assign({}, rE, iE(aU, CE), Ap(aU, TE))), UU.nodes().forEach((aU => {
        let EU = iE(jE(UU.node(aU)), fE);
        Object.keys(WE).forEach((UU => {
          void 0 === EU[UU] && (EU[UU] = WE[UU])
        })), pU.setNode(aU, EU);
        let cU = UU.parent(aU);
        void 0 !== cU && pU.setParent(aU, cU)
      })), UU.edges().forEach((aU => {
        let EU = jE(UU.edge(aU));
        pU.setEdge(aU, Object.assign({}, lE, iE(EU, qE), Ap(EU, RE)))
      })), pU
    }

    function PE(UU) {
      let pU = UU.graph();
      pU.ranksep /= 2, UU.edges().forEach((aU => {
        var EU;
        let cU = UU.edge(aU);
        cU.minlen *= 2, "c" !== (null != (EU = cU.labelpos) ? EU : "r").toLowerCase() && ("TB" === pU.rankdir || "BT" === pU.rankdir ? cU.width += cU.labeloffset : cU.height += cU.labeloffset)
      }))
    }

    function IE(UU) {
      UU.edges().forEach((pU => {
        let aU = UU.edge(pU);
        if (aU.width && aU.height) {
          let aU = UU.node(pU.v),
            EU = {
              rank: (UU.node(pU.w).rank - aU.rank) / 2 + aU.rank,
              e: pU
            };
          kU(UU, "edge-proxy", EU, "_ep")
        }
      }))
    }

    function ZE(UU) {
      let pU = 0;
      UU.nodes().forEach((aU => {
        let EU = UU.node(aU);
        EU.borderTop && (EU.minRank = UU.node(EU.borderTop).rank, EU.maxRank = UU.node(EU.borderBottom).rank, pU = Math.max(pU, EU.maxRank))
      })), UU.graph().maxRank = pU
    }

    function xE(UU) {
      UU.nodes().forEach((pU => {
        let aU = UU.node(pU);
        if ("edge-proxy" === aU.dummy) {
          let EU = aU;
          UU.edge(EU.e).labelRank = aU.rank, UU.removeNode(pU)
        }
      }))
    }

    function zE(UU) {
      let pU = Number.POSITIVE_INFINITY,
        aU = 0,
        EU = Number.POSITIVE_INFINITY,
        cU = 0,
        XU = UU.graph(),
        dU = XU.marginx || 0,
        HU = XU.marginy || 0;

      function sU(UU) {
        let XU = UU.x,
          dU = UU.y,
          HU = UU.width,
          sU = UU.height;
        pU = Math.min(pU, XU - HU / 2), aU = Math.max(aU, XU + HU / 2), EU = Math.min(EU, dU - sU / 2), cU = Math.max(cU, dU + sU / 2)
      }
      UU.nodes().forEach((pU => sU(UU.node(pU)))), UU.edges().forEach((pU => {
        let aU = UU.edge(pU);
        Object.hasOwn(aU, "x") && sU(aU)
      })), pU -= dU, EU -= HU, UU.nodes().forEach((aU => {
        let cU = UU.node(aU);
        cU.x -= pU, cU.y -= EU
      })), UU.edges().forEach((aU => {
        let cU = UU.edge(aU);
        cU.points.forEach((UU => {
          UU.x -= pU, UU.y -= EU
        })), Object.hasOwn(cU, "x") && (cU.x -= pU), Object.hasOwn(cU, "y") && (cU.y -= EU)
      })), XU.width = aU - pU + dU, XU.height = cU - EU + HU
    }

    function BE(UU) {
      UU.edges().forEach((pU => {
        if (pU.v === pU.w) return;
        let aU, EU, cU = UU.edge(pU),
          XU = UU.node(pU.v),
          dU = UU.node(pU.w);
        cU.points ? (aU = cU.points[0], EU = cU.points[cU.points.length - 1]) : (cU.points = [], aU = dU, EU = XU), cU.points.unshift(mU(XU, aU)), cU.points.push(mU(dU, EU))
      }))
    }

    function uE(UU) {
      UU.edges().forEach((pU => {
        let aU = UU.edge(pU);
        if (Object.hasOwn(aU, "x")) switch (("l" === aU.labelpos || "r" === aU.labelpos) && (aU.width -= aU.labeloffset), aU.labelpos) {
          case "l":
            aU.x -= aU.width / 2 + aU.labeloffset;
            break;
          case "r":
            aU.x += aU.width / 2 + aU.labeloffset
        }
      }))
    }

    function YE(UU) {
      UU.edges().forEach((pU => {
        let aU = UU.edge(pU);
        aU.reversed && aU.points.reverse()
      }))
    }

    function NE(UU) {
      UU.nodes().forEach((pU => {
        if (UU.children(pU).length) {
          let aU = UU.node(pU),
            EU = UU.node(aU.borderTop),
            cU = UU.node(aU.borderBottom),
            XU = UU.node(aU.borderLeft[aU.borderLeft.length - 1]),
            dU = UU.node(aU.borderRight[aU.borderRight.length - 1]);
          aU.width = Math.abs(dU.x - XU.x), aU.height = Math.abs(cU.y - EU.y), aU.x = XU.x + aU.width / 2, aU.y = EU.y + aU.height / 2
        }
      })), UU.nodes().forEach((pU => {
        "border" === UU.node(pU).dummy && UU.removeNode(pU)
      }))
    }

    function LE(UU) {
      UU.edges().forEach((pU => {
        if (pU.v === pU.w) {
          let aU = UU.node(pU.v);
          aU.selfEdges || (aU.selfEdges = []), aU.selfEdges.push({
            e: pU,
            label: UU.edge(pU)
          }), UU.removeEdge(pU)
        }
      }))
    }

    function GE(UU) {
      wU(UU).forEach((pU => {
        let aU = 0;
        pU.forEach(((pU, EU) => {
          let cU = UU.node(pU);
          "number" != typeof cU.rank && (cU.rank = 0), cU.order = EU + aU, (cU.selfEdges || []).forEach((pU => {
            kU(UU, "selfedge", {
              width: pU.label.width,
              height: pU.label.height,
              rank: cU.rank,
              order: EU + ++aU,
              e: pU.e,
              edgeLabel: pU.label
            }, "_se"), (!Array.isArray(pU.label.points) || 7 !== pU.label.points.length) && (pU.label.points = [{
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
          })), delete cU.selfEdges
        }))
      }))
    }

    function SE(UU) {
      UU.nodes().forEach((pU => {
        let aU = UU.node(pU),
          EU = UU => "number" == typeof UU && isFinite(UU);
        if ("selfedge" === aU.dummy) {
          let cU = aU,
            XU = UU.node(cU.e.v),
            dU = EU(null == XU ? void 0 : XU.x) ? XU.x : 0,
            HU = EU(null == XU ? void 0 : XU.y) ? XU.y : 0,
            sU = EU(null == XU ? void 0 : XU.width) ? XU.width : 0,
            hU = EU(null == XU ? void 0 : XU.height) ? XU.height : 0,
            DU = EU(aU.x) ? aU.x : dU,
            vU = EU(aU.y) ? aU.y : HU,
            AU = sU / 2,
            nU = hU / 2;
          cU.edgeLabel.points = [{
            x: DU + AU,
            y: vU - nU
          }, {
            x: DU + AU,
            y: vU - nU
          }, {
            x: DU,
            y: vU
          }, {
            x: DU - AU,
            y: vU + nU
          }, {
            x: DU - AU,
            y: vU + nU
          }, {
            x: DU,
            y: vU
          }, {
            x: DU,
            y: vU
          }], cU.edgeLabel.x = DU, cU.edgeLabel.y = vU, UU.setEdge(cU.e, cU.edgeLabel), UU.removeNode(pU)
        } else aU && Array.isArray(aU.selfEdges) && aU.selfEdges.forEach((UU => {
          if (!Array.isArray(UU.label.points) || 7 !== UU.label.points.length) {
            let pU = EU(aU.x) ? aU.x : 0,
              cU = EU(aU.y) ? aU.y : 0,
              XU = (EU(aU.width) ? aU.width : 0) / 2,
              dU = (EU(aU.height) ? aU.height : 0) / 2;
            UU.label.points = [{
              x: pU + XU,
              y: cU - dU
            }, {
              x: pU + XU,
              y: cU - dU
            }, {
              x: pU,
              y: cU
            }, {
              x: pU - XU,
              y: cU + dU
            }, {
              x: pU - XU,
              y: cU + dU
            }, {
              x: pU,
              y: cU
            }, {
              x: pU,
              y: cU
            }]
          }
        }))
      }))
    }

    function iE(UU, pU) {
      return np(Ap(UU, pU), Number)
    }

    function jE(UU) {
      let pU = {};
      return UU && Object.entries(UU).forEach((UU => {
        let [aU, EU] = UU;
        "string" == typeof aU && (aU = aU.toLowerCase()), pU[aU] = EU
      })), pU
    }

    function eE(UU) {
      let pU = wU(UU),
        aU = new yU({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return UU.nodes().forEach((pU => {
        aU.setNode(pU, {
          label: pU
        }), aU.setParent(pU, "layer" + UU.node(pU).rank)
      })), UU.edges().forEach((UU => aU.setEdge(UU.v, UU.w, {}, UU.name))), pU.forEach(((UU, pU) => {
        let EU = "layer" + pU;
        aU.setNode(EU, {
          rank: "same"
        }), UU.reduce(((UU, pU) => (aU.setEdge(UU, pU, {
          style: "invis"
        }), pU)))
      })), aU
    }
    var QE = {
        time: Hp,
        notime: sp
      },
      tE = {
        graphlib: dU,
        version: bp,
        layout: nE,
        debug: eE,
        util: {
          time: Hp,
          notime: sp
        }
      }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);