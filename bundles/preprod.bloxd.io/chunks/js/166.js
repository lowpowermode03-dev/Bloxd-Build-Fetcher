/*! For license information please see teh2lt.166.9a15d44f.chunk.js.LICENSE.txt */
export const id = 166;
export const ids = [166];
export const modules = {
  9560: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      Graph: () => WV,
      debug: () => BF,
      default: () => DF,
      graphlib: () => lV,
      layout: () => LF,
      util: () => mF,
      version: () => lG
    });
    var kV = Object.defineProperty,
      iV = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? kV(VV, GV, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: FV
      }) : VV[GV] = FV)(VV, "symbol" != typeof GV ? GV + "" : GV, FV),
      lV = {};
    ((VV, GV) => {
      for (var FV in GV) kV(VV, FV, {
        get: GV[FV],
        enumerable: !0
      })
    })(lV, {
      Graph: () => WV,
      alg: () => gV
    });
    var fV = Object.defineProperty,
      KV = (VV, GV) => {
        for (var FV in GV) fV(VV, FV, {
          get: GV[FV],
          enumerable: !0
        })
      },
      yV = class {
        constructor(VV) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, VV && (this._isDirected = !("directed" in VV) || VV.directed, this._isMultigraph = "multigraph" in VV && VV.multigraph, this._isCompound = "compound" in VV && VV.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(VV) {
          return this._label = VV, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(VV) {
          return this._defaultNodeLabelFn = "function" != typeof VV ? () => VV : VV, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((VV => 0 === Object.keys(this._in[VV]).length))
        }
        sinks() {
          return this.nodes().filter((VV => 0 === Object.keys(this._out[VV]).length))
        }
        setNodes(VV, GV) {
          return VV.forEach((VV => {
            void 0 !== GV ? this.setNode(VV, GV) : this.setNode(VV)
          })), this
        }
        setNode(VV, GV) {
          return VV in this._nodes ? (arguments.length > 1 && (this._nodes[VV] = GV), this) : (this._nodes[VV] = arguments.length > 1 ? GV : this._defaultNodeLabelFn(VV), this._isCompound && (this._parent[VV] = "\0", this._children[VV] = {}, this._children["\0"][VV] = !0), this._in[VV] = {}, this._preds[VV] = {}, this._out[VV] = {}, this._sucs[VV] = {}, ++this._nodeCount, this)
        }
        node(VV) {
          return this._nodes[VV]
        }
        hasNode(VV) {
          return VV in this._nodes
        }
        removeNode(VV) {
          if (VV in this._nodes) {
            let GV = VV => this.removeEdge(this._edgeObjs[VV]);
            delete this._nodes[VV], this._isCompound && (this._removeFromParentsChildList(VV), delete this._parent[VV], this.children(VV).forEach((VV => {
              this.setParent(VV)
            })), delete this._children[VV]), Object.keys(this._in[VV]).forEach(GV), delete this._in[VV], delete this._preds[VV], Object.keys(this._out[VV]).forEach(GV), delete this._out[VV], delete this._sucs[VV], --this._nodeCount
          }
          return this
        }
        setParent(VV, GV) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === GV) GV = "\0";
          else {
            for (let FV = GV += ""; void 0 !== FV; FV = this.parent(FV))
              if (FV === VV) throw new Error("Setting " + GV + " as parent of " + VV + " would create a cycle");
            this.setNode(GV)
          }
          return this.setNode(VV), this._removeFromParentsChildList(VV), this._parent[VV] = GV, this._children[GV][VV] = !0, this
        }
        parent(VV) {
          if (this._isCompound) {
            let GV = this._parent[VV];
            if ("\0" !== GV) return GV
          }
        }
        children() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let GV = this._children[VV];
            if (GV) return Object.keys(GV)
          } else {
            if ("\0" === VV) return this.nodes();
            if (this.hasNode(VV)) return []
          }
          return []
        }
        predecessors(VV) {
          let GV = this._preds[VV];
          if (GV) return Object.keys(GV)
        }
        successors(VV) {
          let GV = this._sucs[VV];
          if (GV) return Object.keys(GV)
        }
        neighbors(VV) {
          let GV = this.predecessors(VV);
          if (GV) {
            let FV = new Set(GV),
              kV = this.successors(VV);
            if (kV)
              for (let VV of kV) FV.add(VV);
            return Array.from(FV.values())
          }
        }
        isLeaf(VV) {
          var GV;
          let FV;
          return FV = this.isDirected() ? this.successors(VV) : this.neighbors(VV), 0 === (null != (GV = null == FV ? void 0 : FV.length) ? GV : 0)
        }
        filterNodes(VV) {
          let GV = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          GV.setGraph(this.graph()), Object.entries(this._nodes).forEach((FV => {
            let [kV, iV] = FV;
            VV(kV) && GV.setNode(kV, iV)
          })), Object.values(this._edgeObjs).forEach((VV => {
            GV.hasNode(VV.v) && GV.hasNode(VV.w) && GV.setEdge(VV, this.edge(VV))
          }));
          let FV = {},
            kV = VV => {
              let iV = this.parent(VV);
              return !iV || GV.hasNode(iV) ? (FV[VV] = iV, iV) : iV in FV ? FV[iV] : kV(iV)
            };
          return this._isCompound && GV.nodes().forEach((VV => GV.setParent(VV, kV(VV)))), GV
        }
        setDefaultEdgeLabel(VV) {
          return this._defaultEdgeLabelFn = "function" != typeof VV ? () => VV : VV, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(VV, GV) {
          return VV.reduce(((VV, FV) => (void 0 !== GV ? this.setEdge(VV, FV, GV) : this.setEdge(VV, FV), FV))), this
        }
        setEdge(VV, GV, FV, kV) {
          let iV, lV, fV, KV, yV = !1;
          "object" == typeof VV && null !== VV && "v" in VV ? (iV = VV.v, lV = VV.w, fV = VV.name, 2 === arguments.length && (KV = GV, yV = !0)) : (iV = VV, lV = GV, fV = kV, arguments.length > 2 && (KV = FV, yV = !0)), iV = "" + iV, lV = "" + lV, void 0 !== fV && (fV = "" + fV);
          let dV = XV(this._isDirected, iV, lV, fV);
          if (dV in this._edgeLabels) return yV && (this._edgeLabels[dV] = KV), this;
          if (void 0 !== fV && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(iV), this.setNode(lV), this._edgeLabels[dV] = yV ? KV : this._defaultEdgeLabelFn(iV, lV, fV);
          let MV = function(VV, GV, FV, kV) {
            let iV = "" + GV,
              lV = "" + FV;
            if (!VV && iV > lV) {
              let VV = iV;
              iV = lV, lV = VV
            }
            let fV = {
              v: iV,
              w: lV
            };
            return kV && (fV.name = kV), fV
          }(this._isDirected, iV, lV, fV);
          return iV = MV.v, lV = MV.w, Object.freeze(MV), this._edgeObjs[dV] = MV, IV(this._preds[lV], iV), IV(this._sucs[iV], lV), this._in[lV][dV] = MV, this._out[iV][dV] = MV, this._edgeCount++, this
        }
        edge(VV, GV, FV) {
          let kV = 1 === arguments.length ? MV(this._isDirected, VV) : XV(this._isDirected, VV, GV, FV);
          return this._edgeLabels[kV]
        }
        edgeAsObj(VV, GV, FV) {
          let kV = 1 === arguments.length ? this.edge(VV) : this.edge(VV, GV, FV);
          return "object" != typeof kV || null === kV ? {
            label: kV
          } : kV
        }
        hasEdge(VV, GV, FV) {
          return (1 === arguments.length ? MV(this._isDirected, VV) : XV(this._isDirected, VV, GV, FV)) in this._edgeLabels
        }
        removeEdge(VV, GV, FV) {
          let kV = 1 === arguments.length ? MV(this._isDirected, VV) : XV(this._isDirected, VV, GV, FV),
            iV = this._edgeObjs[kV];
          if (iV) {
            let VV = iV.v,
              GV = iV.w;
            delete this._edgeLabels[kV], delete this._edgeObjs[kV], dV(this._preds[GV], VV), dV(this._sucs[VV], GV), delete this._in[GV][kV], delete this._out[VV][kV], this._edgeCount--
          }
          return this
        }
        inEdges(VV, GV) {
          return this.isDirected() ? this.filterEdges(this._in[VV], VV, GV) : this.nodeEdges(VV, GV)
        }
        outEdges(VV, GV) {
          return this.isDirected() ? this.filterEdges(this._out[VV], VV, GV) : this.nodeEdges(VV, GV)
        }
        nodeEdges(VV, GV) {
          if (VV in this._nodes) return this.filterEdges({
            ...this._in[VV],
            ...this._out[VV]
          }, VV, GV)
        }
        _removeFromParentsChildList(VV) {
          delete this._children[this._parent[VV]][VV]
        }
        filterEdges(VV, GV, FV) {
          if (!VV) return;
          let kV = Object.values(VV);
          return FV ? kV.filter((VV => VV.v === GV && VV.w === FV || VV.v === FV && VV.w === GV)) : kV
        }
      };

    function IV(VV, GV) {
      VV[GV] ? VV[GV]++ : VV[GV] = 1
    }

    function dV(VV, GV) {
      void 0 !== VV[GV] && !--VV[GV] && delete VV[GV]
    }

    function XV(VV, GV, FV, kV) {
      let iV = "" + GV,
        lV = "" + FV;
      if (!VV && iV > lV) {
        let VV = iV;
        iV = lV, lV = VV
      }
      return iV + "\x01" + lV + "\x01" + (void 0 === kV ? "\0" : kV)
    }

    function MV(VV, GV) {
      return XV(VV, GV.v, GV.w, GV.name)
    }

    function LV(VV) {
      let GV = {
          options: {
            directed: VV.isDirected(),
            multigraph: VV.isMultigraph(),
            compound: VV.isCompound()
          },
          nodes: jV(VV),
          edges: RV(VV)
        },
        FV = VV.graph();
      return void 0 !== FV && (GV.value = structuredClone(FV)), GV
    }

    function jV(VV) {
      return VV.nodes().map((GV => {
        let FV = VV.node(GV),
          kV = VV.parent(GV),
          iV = {
            v: GV
          };
        return void 0 !== FV && (iV.value = FV), void 0 !== kV && (iV.parent = kV), iV
      }))
    }

    function RV(VV) {
      return VV.edges().map((GV => {
        let FV = VV.edge(GV),
          kV = {
            v: GV.v,
            w: GV.w
          };
        return void 0 !== GV.name && (kV.name = GV.name), void 0 !== FV && (kV.value = FV), kV
      }))
    }

    function eV(VV) {
      let GV = new yV(VV.options);
      return void 0 !== VV.value && GV.setGraph(VV.value), VV.nodes.forEach((VV => {
        GV.setNode(VV.v, VV.value), VV.parent && GV.setParent(VV.v, VV.parent)
      })), VV.edges.forEach((VV => {
        GV.setEdge({
          v: VV.v,
          w: VV.w,
          name: VV.name
        }, VV.value)
      })), GV
    }
    KV({}, {
      read: () => eV,
      write: () => LV
    });
    var gV = {};
    KV(gV, {
      CycleException: () => BV,
      bellmanFord: () => wV,
      components: () => oV,
      dijkstra: () => qV,
      dijkstraAll: () => AV,
      findCycles: () => cV,
      floydWarshall: () => aV,
      isAcyclic: () => DV,
      postorder: () => EV,
      preorder: () => uV,
      prim: () => rV,
      shortestPaths: () => ZV,
      tarjan: () => TV,
      topsort: () => mV
    });
    var YV = () => 1;

    function wV(VV, GV, FV, kV) {
      return function(VV, GV, FV, kV) {
        let iV, lV = {},
          fV = 0,
          KV = VV.nodes(),
          yV = function(VV) {
            let GV = lV[VV.v],
              kV = lV[VV.w];
            if (!GV || !kV) return;
            let fV = FV(VV);
            GV.distance + fV < kV.distance && (lV[VV.w] = {
              distance: GV.distance + fV,
              predecessor: VV.v
            }, iV = !0)
          },
          IV = function() {
            KV.forEach((function(VV) {
              kV(VV).forEach((function(GV) {
                let FV = GV.v === VV ? GV.v : GV.w,
                  kV = FV === GV.v ? GV.w : GV.v;
                yV({
                  v: FV,
                  w: kV
                })
              }))
            }))
          };
        KV.forEach((function(VV) {
          let FV = VV === GV ? 0 : Number.POSITIVE_INFINITY;
          lV[VV] = {
            distance: FV,
            predecessor: ""
          }
        }));
        let dV = KV.length;
        for (let XV = 1; XV < dV && (iV = !1, fV++, IV(), iV); XV++);
        if (fV === dV - 1 && (iV = !1, IV(), iV)) throw new Error("The graph contains a negative weight cycle");
        return lV
      }(VV, String(GV), FV || YV, kV || function(GV) {
        var FV;
        return null != (FV = VV.outEdges(GV)) ? FV : []
      })
    }

    function oV(VV) {
      let GV, FV = {},
        kV = [];

      function iV(kV) {
        var lV, fV;
        kV in FV || (FV[kV] = !0, GV.push(kV), null == (lV = VV.successors(kV)) || lV.forEach(iV), null == (fV = VV.predecessors(kV)) || fV.forEach(iV))
      }
      return VV.nodes().forEach((function(VV) {
        GV = [], iV(VV), GV.length && kV.push(GV)
      })), kV
    }
    var OV = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((VV => VV.key))
        }
        has(VV) {
          return VV in this._keyIndices
        }
        priority(VV) {
          let GV = this._keyIndices[VV];
          if (void 0 !== GV) return this._arr[GV].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(VV, GV) {
          let FV = this._keyIndices,
            kV = String(VV);
          if (!(kV in FV)) {
            let VV = this._arr,
              iV = VV.length;
            return FV[kV] = iV, VV.push({
              key: kV,
              priority: GV
            }), this._decrease(iV), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let VV = this._arr.pop();
          return delete this._keyIndices[VV.key], this._heapify(0), VV.key
        }
        decrease(VV, GV) {
          let FV = this._keyIndices[VV];
          if (void 0 === FV) throw new Error(`Key not found: ${VV}`);
          let kV = this._arr[FV].priority;
          if (GV > kV) throw new Error(`New priority is greater than current priority. Key: ${VV} Old: ${kV} New: ${GV}`);
          this._arr[FV].priority = GV, this._decrease(FV)
        }
        _heapify(VV) {
          let GV = this._arr,
            FV = 2 * VV,
            kV = FV + 1,
            iV = VV;
          FV < GV.length && (iV = GV[FV].priority < GV[iV].priority ? FV : iV, kV < GV.length && (iV = GV[kV].priority < GV[iV].priority ? kV : iV), iV !== VV && (this._swap(VV, iV), this._heapify(iV)))
        }
        _decrease(VV) {
          let GV, FV = this._arr,
            kV = FV[VV].priority;
          for (; 0 !== VV && (GV = VV >> 1, !(FV[GV].priority < kV));) this._swap(VV, GV), VV = GV
        }
        _swap(VV, GV) {
          let FV = this._arr,
            kV = this._keyIndices,
            iV = FV[VV],
            lV = FV[GV];
          FV[VV] = lV, FV[GV] = iV, kV[lV.key] = VV, kV[iV.key] = GV
        }
      },
      tV = () => 1;

    function qV(VV, GV, FV, kV) {
      return function(VV, GV, FV, kV) {
        let iV, lV, fV = {},
          KV = new OV,
          yV = function(VV) {
            let GV = VV.v !== iV ? VV.v : VV.w,
              kV = fV[GV];
            if (!kV) return;
            let yV = FV(VV),
              IV = lV.distance + yV;
            if (yV < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + VV + " Weight: " + yV);
            IV < kV.distance && (kV.distance = IV, kV.predecessor = iV, KV.decrease(GV, IV))
          };
        for (VV.nodes().forEach((function(VV) {
            let FV = VV === GV ? 0 : Number.POSITIVE_INFINITY;
            fV[VV] = {
              distance: FV,
              predecessor: ""
            }, KV.add(VV, FV)
          })); KV.size() > 0;) {
          iV = KV.removeMin();
          let VV = fV[iV];
          if (!VV || VV.distance === Number.POSITIVE_INFINITY) break;
          lV = VV, kV(iV).forEach(yV)
        }
        return fV
      }(VV, String(GV), FV || tV, kV || function(GV) {
        var FV;
        return null != (FV = VV.outEdges(GV)) ? FV : []
      })
    }

    function AV(VV, GV, FV) {
      return VV.nodes().reduce((function(kV, iV) {
        return kV[iV] = qV(VV, iV, GV, FV), kV
      }), {})
    }

    function TV(VV) {
      let GV = 0,
        FV = [],
        kV = {},
        iV = [];

      function lV(fV) {
        var KV;
        let yV = kV[fV] = {
          onStack: !0,
          lowlink: GV,
          index: GV++
        };
        if (FV.push(fV), null == (KV = VV.successors(fV)) || KV.forEach((function(VV) {
            if (VV in kV) {
              let GV = kV[VV];
              null != GV && GV.onStack && (yV.lowlink = Math.min(yV.lowlink, GV.index))
            } else {
              lV(VV);
              let GV = kV[VV];
              GV && (yV.lowlink = Math.min(yV.lowlink, GV.lowlink))
            }
          })), yV.lowlink === yV.index) {
          let VV, GV = [];
          do {
            VV = FV.pop();
            let iV = kV[VV];
            iV && (iV.onStack = !1), GV.push(VV)
          } while (fV !== VV);
          iV.push(GV)
        }
      }
      return VV.nodes().forEach((function(VV) {
        VV in kV || lV(VV)
      })), iV
    }

    function cV(VV) {
      return TV(VV).filter((function(GV) {
        var FV;
        let kV = GV[0];
        return !!kV && (GV.length > 1 || 1 === GV.length && (null != (FV = VV.outEdges(kV, kV)) ? FV : []).length > 0)
      }))
    }
    var pV = () => 1;

    function aV(VV, GV, FV) {
      return function(VV, GV, FV) {
        let kV = {},
          iV = VV.nodes();
        return iV.forEach((function(VV) {
          let lV = {};
          kV[VV] = lV, lV[VV] = {
            distance: 0,
            predecessor: ""
          }, iV.forEach((function(GV) {
            VV !== GV && (lV[GV] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), FV(VV).forEach((function(FV) {
            let kV = FV.v === VV ? FV.w : FV.v,
              iV = GV(FV);
            lV[kV] = {
              distance: iV,
              predecessor: VV
            }
          }))
        })), iV.forEach((function(VV) {
          let GV = kV[VV];
          GV && iV.forEach((function(FV) {
            let lV = kV[FV];
            lV && iV.forEach((function(FV) {
              let kV = lV[VV],
                iV = GV[FV],
                fV = lV[FV];
              if (kV && iV && fV) {
                let VV = kV.distance + iV.distance;
                VV < fV.distance && (fV.distance = VV, fV.predecessor = iV.predecessor)
              }
            }))
          }))
        })), kV
      }(VV, GV || pV, FV || function(GV) {
        var FV;
        return null != (FV = VV.outEdges(GV)) ? FV : []
      })
    }
    var BV = class extends Error {
      constructor(VV) {
        super(VV), this.name = "CycleException"
      }
    };

    function mV(VV) {
      let GV = {},
        FV = {},
        kV = [];
      if (VV.sinks().forEach((function iV(lV) {
          var fV;
          if (lV in FV) throw new BV;
          lV in GV || (FV[lV] = !0, GV[lV] = !0, null == (fV = VV.predecessors(lV)) || fV.forEach(iV), delete FV[lV], kV.push(lV))
        })), Object.keys(GV).length !== VV.nodeCount()) throw new BV;
      return kV
    }

    function DV(VV) {
      try {
        mV(VV)
      } catch (GV) {
        if (GV instanceof BV) return !1;
        throw GV
      }
      return !0
    }

    function CV(VV, GV, FV, kV, iV) {
      Array.isArray(GV) || (GV = [GV]);
      let lV = GV => {
          var FV;
          return null != (FV = VV.isDirected() ? VV.successors(GV) : VV.neighbors(GV)) ? FV : []
        },
        fV = {};
      return GV.forEach((function(GV) {
        if (!VV.hasNode(GV)) throw new Error("Graph does not have node: " + GV);
        iV = UV(VV, GV, "post" === FV, fV, lV, kV, iV)
      })), iV
    }

    function UV(VV, GV, FV, kV, iV, lV, fV) {
      return GV in kV || (kV[GV] = !0, FV || (fV = lV(fV, GV)), iV(GV).forEach((function(GV) {
        fV = UV(VV, GV, FV, kV, iV, lV, fV)
      })), FV && (fV = lV(fV, GV))), fV
    }

    function JV(VV, GV, FV) {
      return CV(VV, GV, FV, (function(VV, GV) {
        return VV.push(GV), VV
      }), [])
    }

    function EV(VV, GV) {
      return JV(VV, GV, "post")
    }

    function uV(VV, GV) {
      return JV(VV, GV, "pre")
    }

    function rV(VV, GV) {
      var FV;
      let kV, iV = new yV,
        lV = {},
        fV = new OV;

      function KV(VV) {
        let FV = VV.v === kV ? VV.w : VV.v,
          iV = fV.priority(FV);
        if (void 0 !== iV) {
          let KV = GV(VV);
          KV < iV && (lV[FV] = kV, fV.decrease(FV, KV))
        }
      }
      if (0 === VV.nodeCount()) return iV;
      VV.nodes().forEach((function(VV) {
        fV.add(VV, Number.POSITIVE_INFINITY), iV.setNode(VV)
      }));
      let IV = VV.nodes()[0];
      void 0 !== IV && fV.decrease(IV, 0);
      let dV = !1;
      for (; fV.size() > 0;) {
        if (kV = fV.removeMin(), kV in lV) iV.setEdge(kV, lV[kV]);
        else {
          if (dV) throw new Error("Input graph is not connected: " + VV);
          dV = !0
        }
        null == (FV = VV.nodeEdges(kV)) || FV.forEach(KV)
      }
      return iV
    }

    function ZV(VV, GV, FV, kV) {
      return function(VV, GV, FV, kV) {
        if (void 0 === FV) return qV(VV, GV, FV, kV);
        let iV = !1,
          lV = VV.nodes();
        for (let fV = 0; fV < lV.length; fV++) {
          let KV = lV[fV];
          if (void 0 === KV) continue;
          let yV = kV(KV);
          for (let VV = 0; VV < yV.length; VV++) {
            let GV = yV[VV];
            if (!GV) continue;
            let kV = GV.v === KV ? GV.v : GV.w;
            FV({
              v: kV,
              w: kV === GV.v ? GV.w : GV.v
            }) < 0 && (iV = !0)
          }
          if (iV) return wV(VV, GV, FV, kV)
        }
        return qV(VV, GV, FV, kV)
      }(VV, GV, FV, null != kV ? kV : GV => {
        var FV;
        return null != (FV = VV.outEdges(GV)) ? FV : []
      })
    }
    var WV = yV;

    function vV(VV, GV, FV, kV) {
      let iV = kV;
      for (; VV.hasNode(iV);) iV = QV(kV);
      return FV.dummy = GV, VV.setNode(iV, FV), iV
    }

    function SV(VV) {
      let GV = new WV({
        multigraph: VV.isMultigraph()
      }).setGraph(VV.graph());
      return VV.nodes().forEach((FV => {
        VV.children(FV).length || GV.setNode(FV, VV.node(FV))
      })), VV.edges().forEach((FV => {
        GV.setEdge(FV, VV.edge(FV))
      })), GV
    }

    function PV(VV, GV) {
      let FV, kV, iV = VV.x,
        lV = VV.y,
        fV = GV.x - iV,
        KV = GV.y - lV,
        yV = VV.width / 2,
        IV = VV.height / 2;
      if (!fV && !KV) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(KV) * yV > Math.abs(fV) * IV ? (KV < 0 && (IV = -IV), FV = IV * fV / KV, kV = IV) : (fV < 0 && (yV = -yV), FV = yV, kV = yV * KV / fV), {
        x: iV + FV,
        y: lV + kV
      }
    }

    function HV(VV) {
      let GV = VG(NV(VV) + 1).map((() => []));
      return VV.nodes().forEach((FV => {
        let kV = VV.node(FV),
          iV = kV.rank;
        void 0 !== iV && (GV[iV] || (GV[iV] = []), GV[iV][kV.order] = FV)
      })), GV
    }

    function nV(VV, GV, FV, kV) {
      let iV = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (iV.rank = FV, iV.order = kV), vV(VV, "border", iV, GV)
    }
    var xV = 65535;

    function sV(VV, GV) {
      if (GV.length > xV) {
        let FV = function(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xV,
            FV = [];
          for (let kV = 0; kV < VV.length; kV += GV) {
            let iV = VV.slice(kV, kV + GV);
            FV.push(iV)
          }
          return FV
        }(GV);
        return VV(...FV.map((GV => VV(...GV))))
      }
      return VV(...GV)
    }

    function NV(VV) {
      let GV = VV.nodes().map((GV => {
        let FV = VV.node(GV).rank;
        return void 0 === FV ? Number.MIN_VALUE : FV
      }));
      return sV(Math.max, GV)
    }

    function zV(VV, GV) {
      let FV = Date.now();
      try {
        return GV()
      } finally {
        console.log(VV + " time: " + (Date.now() - FV) + "ms")
      }
    }

    function bV(VV, GV) {
      return GV()
    }
    var hV = 0;

    function QV(VV) {
      return VV + "" + ++hV
    }

    function VG(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == GV && (GV = VV, VV = 0);
      let kV = VV => VV < GV;
      FV < 0 && (kV = VV => GV < VV);
      let iV = [];
      for (let lV = VV; kV(lV); lV += FV) iV.push(lV);
      return iV
    }

    function GG(VV, GV) {
      let FV = {};
      for (let kV of GV) void 0 !== VV[kV] && (FV[kV] = VV[kV]);
      return FV
    }

    function FG(VV, GV) {
      let FV;
      return FV = "string" == typeof GV ? VV => VV[GV] : GV, Object.entries(VV).reduce(((VV, GV) => {
        let [kV, iV] = GV;
        return VV[kV] = FV(iV, kV), VV
      }), {})
    }
    var kG = "\0";

    function iG(VV, GV, FV) {
      var kV, iV, lV, fV, KV, yV;
      if (!(VV && GV && FV && "edge" === GV.dummy && "edge" === FV.dummy && GV.edgeObj && FV.edgeObj && VV[GV.edgeObj.v] && VV[FV.edgeObj.v] && VV[GV.edgeObj.w] && VV[FV.edgeObj.w])) return 0;
      let IV = !0;
      GV.edgeObj.w === FV.edgeObj.w && (IV = !1);
      let dV = IV ? null != (iV = null == (kV = VV[GV.edgeObj.v]) ? void 0 : kV.rank) ? iV : NaN : null != (fV = null == (lV = VV[GV.edgeObj.w]) ? void 0 : lV.rank) ? fV : NaN,
        XV = Object.entries(VV).find((VV => {
          var FV, kV;
          return (null == (FV = VV[1].edgeObj) ? void 0 : FV.v) === GV.edgeObj.v && (null == (kV = VV[1].edgeObj) ? void 0 : kV.w) === GV.edgeObj.w && VV[1].rank === dV
        })),
        MV = Object.entries(VV).find((VV => {
          var GV, kV;
          return (null == (GV = VV[1].edgeObj) ? void 0 : GV.v) === FV.edgeObj.v && (null == (kV = VV[1].edgeObj) ? void 0 : kV.w) === FV.edgeObj.w && VV[1].rank === dV
        }));
      if (!XV || !MV) return 0;
      let LV = null != (KV = XV[1].order) ? KV : NaN,
        jV = null != (yV = MV[1].order) ? yV : NaN;
      return isNaN(LV - jV) ? 0 : LV - jV
    }
    var lG = "3.1.1";

    function fG(VV) {
      VV._prev._next = VV._next, VV._next._prev = VV._prev, delete VV._next, delete VV._prev
    }

    function KG(VV, GV) {
      if ("_next" !== VV && "_prev" !== VV) return GV
    }
    var yG = class {
        constructor() {
          iV(this, "_sentinel");
          let VV = {};
          VV._next = VV._prev = VV, this._sentinel = VV
        }
        dequeue() {
          let VV = this._sentinel,
            GV = VV._prev;
          if (GV !== VV) return fG(GV), GV
        }
        enqueue(VV) {
          let GV = this._sentinel;
          VV._prev && VV._next && fG(VV), VV._next = GV._next, GV._next._prev = VV, GV._next = VV, VV._prev = GV
        }
        toString() {
          let VV = [],
            GV = this._sentinel,
            FV = GV._prev;
          for (; FV !== GV;) VV.push(JSON.stringify(FV, KG)), FV = FV._prev;
          return "[" + VV.join(", ") + "]"
        }
      },
      IG = () => 1;

    function dG(VV, GV) {
      if (VV.nodeCount() <= 1) return [];
      let FV = function(VV, GV) {
        let FV = new WV,
          kV = 0,
          iV = 0;
        VV.nodes().forEach((VV => {
          FV.setNode(VV, {
            v: VV,
            in: 0,
            out: 0
          })
        })), VV.edges().forEach((VV => {
          let lV = FV.edge(VV.v, VV.w) || 0,
            fV = GV(VV),
            KV = lV + fV;
          FV.setEdge(VV.v, VV.w, KV);
          let yV = FV.node(VV.v),
            IV = FV.node(VV.w);
          iV = Math.max(iV, yV.out += fV), kV = Math.max(kV, IV.in += fV)
        }));
        let lV = function(VV) {
            let GV = [];
            for (let FV = 0; FV < VV; FV++) GV.push(FV);
            return GV
          }(iV + kV + 3).map((() => new yG)),
          fV = kV + 1;
        return FV.nodes().forEach((VV => {
          MG(lV, fV, FV.node(VV))
        })), {
          graph: FV,
          buckets: lV,
          zeroIdx: fV
        }
      }(VV, GV || IG);
      return function(VV, GV, FV) {
        var kV;
        let iV, lV = [],
          fV = GV[GV.length - 1],
          KV = GV[0];
        for (; VV.nodeCount();) {
          for (; iV = KV.dequeue();) XG(VV, GV, FV, iV);
          for (; iV = fV.dequeue();) XG(VV, GV, FV, iV);
          if (VV.nodeCount())
            for (let fV = GV.length - 2; fV > 0; --fV)
              if (iV = null == (kV = GV[fV]) ? void 0 : kV.dequeue(), iV) {
                lV = lV.concat(XG(VV, GV, FV, iV, !0) || []);
                break
              }
        }
        return lV
      }(FV.graph, FV.buckets, FV.zeroIdx).flatMap((GV => VV.outEdges(GV.v, GV.w) || []))
    }

    function XG(VV, GV, FV, kV, iV) {
      let lV = [],
        fV = iV ? lV : void 0;
      return (VV.inEdges(kV.v) || []).forEach((kV => {
        let fV = VV.edge(kV),
          KV = VV.node(kV.v);
        iV && lV.push({
          v: kV.v,
          w: kV.w
        }), KV.out -= fV, MG(GV, FV, KV)
      })), (VV.outEdges(kV.v) || []).forEach((kV => {
        let iV = VV.edge(kV),
          lV = kV.w,
          fV = VV.node(lV);
        fV.in -= iV, MG(GV, FV, fV)
      })), VV.removeNode(kV.v), fV
    }

    function MG(VV, GV, FV) {
      var kV, iV, lV;
      FV.out ? FV.in ? null == (lV = VV[FV.out - FV.in + GV]) || lV.enqueue(FV) : null == (iV = VV[VV.length - 1]) || iV.enqueue(FV) : null == (kV = VV[0]) || kV.enqueue(FV)
    }

    function LG(VV, GV) {
      var FV;
      ("greedy" === VV.graph().acyclicer ? dG(VV, (FV = VV, VV => FV.edge(VV).weight)) : function(VV, GV) {
        let FV = [],
          kV = {},
          iV = {};

        function lV(GV) {
          Object.hasOwn(iV, GV) || (iV[GV] = !0, kV[GV] = !0, VV.outEdges(GV).forEach((VV => {
            Object.hasOwn(kV, VV.w) ? FV.push(VV) : lV(VV.w)
          })), delete kV[GV])
        }

        function fV(lV) {
          var KV;
          Object.hasOwn(iV, lV) || (iV[lV] = !0, kV[lV] = !0, null == (KV = VV.outEdges(lV)) || KV.forEach((iV => {
            var KV, yV;
            Object.hasOwn(kV, iV.w) || (null == (KV = GV.node(lV)) ? void 0 : KV.rank) > (null == (yV = GV.node(iV.w)) ? void 0 : yV.rank) && function(VV, GV, FV) {
              let kV = new Set;

              function iV(GV) {
                var lV;
                if (VV.sources().includes(GV)) return !0;
                kV.add(GV);
                for (let fV of null != (lV = VV.inEdges(GV)) ? lV : [])
                  if ((fV.v !== FV.v || fV.w !== FV.w) && !kV.has(fV.v) && iV(fV.v)) return !0;
                return !1
              }
              return iV(GV)
            }(VV, iV.w, iV) ? FV.push(iV) : fV(iV.w)
          })), delete kV[lV])
        }
        let KV = lV;
        return GV && "function" == typeof GV.node && (KV = fV), VV.sources().forEach(KV), VV.nodes().forEach(KV), FV
      }(VV, null != GV ? GV : null)).forEach((GV => {
        let FV = VV.edge(GV);
        VV.removeEdge(GV), FV.forwardName = GV.name, FV.reversed = !0, VV.setEdge(GV.w, GV.v, FV, QV("rev"))
      }))
    }

    function jG(VV) {
      VV.graph().dummyChains = [], VV.edges().forEach((GV => function(VV, GV) {
        let FV, kV, iV, lV = GV.v,
          fV = VV.node(lV).rank,
          KV = GV.w,
          yV = VV.node(KV).rank,
          IV = GV.name,
          dV = VV.edge(GV),
          XV = dV.labelRank;
        if (yV === fV + 1) return;
        for (VV.removeEdge(GV), iV = 0, ++fV; fV < yV; ++iV, ++fV) dV.points = [], kV = {
          width: 0,
          height: 0,
          edgeLabel: dV,
          edgeObj: GV,
          rank: fV
        }, FV = vV(VV, "edge", kV, "_d"), fV === XV && (kV.width = dV.width, kV.height = dV.height, kV.dummy = "edge-label", kV.labelpos = dV.labelpos), VV.setEdge(lV, FV, {
          weight: dV.weight
        }, IV), 0 === iV && VV.graph().dummyChains.push(FV), lV = FV;
        VV.setEdge(lV, KV, {
          weight: dV.weight
        }, IV)
      }(VV, GV)))
    }

    function RG(VV) {
      let GV = {};
      VV.sources().forEach((function FV(kV) {
        let iV = VV.node(kV);
        if (Object.hasOwn(GV, kV)) return iV.rank;
        GV[kV] = !0;
        let lV = VV.outEdges(kV),
          fV = lV ? lV.map((GV => null == GV ? Number.POSITIVE_INFINITY : FV(GV.w) - VV.edge(GV).minlen)) : [],
          KV = sV(Math.min, fV);
        return KV === Number.POSITIVE_INFINITY && (KV = 0), iV.rank = KV
      }))
    }

    function eG(VV, GV) {
      return VV.node(GV.w).rank - VV.node(GV.v).rank - VV.edge(GV).minlen
    }
    var gG = function(VV) {
      let GV = new WV({
          directed: !1
        }),
        FV = VV.nodes();
      if (0 === FV.length) throw new Error("Graph must have at least one node");
      let kV, iV, lV = FV[0],
        fV = VV.nodeCount();
      for (GV.setNode(lV, {}); YG(GV, VV) < fV && (kV = wG(GV, VV), kV);) iV = GV.hasNode(kV.v) ? eG(VV, kV) : -eG(VV, kV), oG(GV, VV, iV);
      return GV
    };

    function YG(VV, GV) {
      return VV.nodes().forEach((function FV(kV) {
        let iV = GV.nodeEdges(kV);
        iV && iV.forEach((iV => {
          let lV = iV.v,
            fV = kV === lV ? iV.w : lV;
          !VV.hasNode(fV) && !eG(GV, iV) && (VV.setNode(fV, {}), VV.setEdge(kV, fV, {}), FV(fV))
        }))
      })), VV.nodeCount()
    }

    function wG(VV, GV) {
      return GV.edges().reduce(((FV, kV) => {
        let iV = Number.POSITIVE_INFINITY;
        return VV.hasNode(kV.v) !== VV.hasNode(kV.w) && (iV = eG(GV, kV)), iV < FV[0] ? [iV, kV] : FV
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function oG(VV, GV, FV) {
      VV.nodes().forEach((VV => GV.node(VV).rank += FV))
    }
    var {
      preorder: OG,
      postorder: tG
    } = gV, qG = AG;

    function AG(VV) {
      VV = function(VV) {
        let GV = (new WV).setGraph(VV.graph());
        return VV.nodes().forEach((FV => GV.setNode(FV, VV.node(FV)))), VV.edges().forEach((FV => {
          let kV = GV.edge(FV.v, FV.w) || {
              weight: 0,
              minlen: 1
            },
            iV = VV.edge(FV);
          GV.setEdge(FV.v, FV.w, {
            weight: kV.weight + iV.weight,
            minlen: Math.max(kV.minlen, iV.minlen)
          })
        })), GV
      }(VV), RG(VV);
      let GV, FV, kV = gG(VV);
      for (pG(kV), TG(kV, VV); GV = BG(kV);) FV = mG(kV, VV, GV), DG(kV, VV, GV, FV)
    }

    function TG(VV, GV) {
      let FV = tG(VV, VV.nodes());
      FV = FV.slice(0, FV.length - 1), FV.forEach((FV => function(VV, GV, FV) {
        let kV = VV.node(FV).parent,
          iV = VV.edge(FV, kV);
        iV.cutvalue = cG(VV, GV, FV)
      }(VV, GV, FV)))
    }

    function cG(VV, GV, FV) {
      let kV = VV.node(FV).parent,
        iV = !0,
        lV = GV.edge(FV, kV),
        fV = 0;
      lV || (iV = !1, lV = GV.edge(kV, FV)), fV = lV.weight;
      let KV = GV.nodeEdges(FV);
      return KV && KV.forEach((lV => {
        let KV = lV.v === FV,
          yV = KV ? lV.w : lV.v;
        if (yV !== kV) {
          let kV = KV === iV,
            IV = GV.edge(lV).weight;
          if (fV += kV ? IV : -IV, function(VV, GV, FV) {
              return VV.hasEdge(GV, FV)
            }(VV, FV, yV)) {
            let GV = VV.edge(FV, yV).cutvalue;
            fV += kV ? -GV : GV
          }
        }
      })), fV
    }

    function pG(VV, GV) {
      arguments.length < 2 && (GV = VV.nodes()[0]), aG(VV, {}, 1, GV)
    }

    function aG(VV, GV, FV, kV, iV) {
      let lV = FV,
        fV = VV.node(kV);
      GV[kV] = !0;
      let KV = VV.neighbors(kV);
      return KV && KV.forEach((iV => {
        Object.hasOwn(GV, iV) || (FV = aG(VV, GV, FV, iV, kV))
      })), fV.low = lV, fV.lim = FV++, iV ? fV.parent = iV : delete fV.parent, FV
    }

    function BG(VV) {
      return VV.edges().find((GV => VV.edge(GV).cutvalue < 0))
    }

    function mG(VV, GV, FV) {
      let kV = FV.v,
        iV = FV.w;
      GV.hasEdge(kV, iV) || (kV = FV.w, iV = FV.v);
      let lV = VV.node(kV),
        fV = VV.node(iV),
        KV = lV,
        yV = !1;
      return lV.lim > fV.lim && (KV = fV, yV = !0), GV.edges().filter((GV => yV === CG(VV, VV.node(GV.v), KV) && yV !== CG(VV, VV.node(GV.w), KV))).reduce(((VV, FV) => eG(GV, FV) < eG(GV, VV) ? FV : VV))
    }

    function DG(VV, GV, FV, kV) {
      let iV = FV.v,
        lV = FV.w;
      VV.removeEdge(iV, lV), VV.setEdge(kV.v, kV.w, {}), pG(VV), TG(VV, GV),
        function(VV, GV) {
          let FV = VV.nodes().find((GV => !VV.node(GV).parent));
          if (!FV) return;
          let kV = OG(VV, [FV]);
          kV = kV.slice(1), kV.forEach((FV => {
            let kV = VV.node(FV).parent,
              iV = GV.edge(FV, kV),
              lV = !1;
            iV || (iV = GV.edge(kV, FV), lV = !0), GV.node(FV).rank = GV.node(kV).rank + (lV ? iV.minlen : -iV.minlen)
          }))
        }(VV, GV)
    }

    function CG(VV, GV, FV) {
      return FV.low <= GV.lim && GV.lim <= FV.lim
    }
    AG.initLowLimValues = pG, AG.initCutValues = TG, AG.calcCutValue = cG, AG.leaveEdge = BG, AG.enterEdge = mG, AG.exchangeEdges = DG;
    var UG = function(VV) {
      let GV = VV.graph().ranker;
      if ("function" == typeof GV) return GV(VV);
      switch (GV) {
        case "network-simplex":
        default:
          EG(VV);
          break;
        case "tight-tree":
          ! function(VV) {
            RG(VV), gG(VV)
          }(VV);
          break;
        case "longest-path":
          JG(VV);
        case "none":
      }
    };
    var JG = RG;

    function EG(VV) {
      qG(VV)
    }
    var uG = function(VV) {
      let GV = function(VV) {
          let GV = {},
            FV = 0;

          function kV(iV) {
            let lV = FV;
            VV.children(iV).forEach(kV), GV[iV] = {
              low: lV,
              lim: FV++
            }
          }
          return VV.children(kG).forEach(kV), GV
        }(VV),
        FV = VV.graph();
      if (!Array.isArray(FV.dummyChains)) return;
      FV.dummyChains.forEach((FV => {
        let kV = VV.node(FV),
          iV = kV.edgeObj,
          lV = function(VV, GV, FV, kV) {
            let iV, lV = [],
              fV = [],
              KV = Math.min(GV[FV].low, GV[kV].low),
              yV = Math.max(GV[FV].lim, GV[kV].lim);
            iV = FV;
            do {
              iV = VV.parent(iV), lV.push(iV)
            } while (iV && (GV[iV].low > KV || yV > GV[iV].lim));
            let IV = iV,
              dV = kV;
            for (;
              (dV = VV.parent(dV)) !== IV;) fV.push(dV);
            return {
              path: lV.concat(fV.reverse()),
              lca: IV
            }
          }(VV, GV, iV.v, iV.w),
          fV = lV.path,
          KV = lV.lca,
          yV = 0,
          IV = fV[yV],
          dV = !0;
        for (; FV !== iV.w;) {
          if (kV = VV.node(FV), dV) {
            for (;
              (IV = fV[yV]) !== KV && VV.node(IV).maxRank < kV.rank;) yV++;
            IV === KV && (dV = !1)
          }
          if (!dV) {
            for (; yV < fV.length - 1 && VV.node(fV[yV + 1]).minRank <= kV.rank;) yV++;
            IV = fV[yV]
          }
          void 0 !== IV && VV.setParent(FV, IV), FV = VV.successors(FV)[0]
        }
      }))
    };

    function rG(VV) {
      let GV = vV(VV, "root", {}, "_root"),
        FV = function(VV) {
          let GV = {};

          function FV(kV, iV) {
            let lV = VV.children(kV);
            lV && lV.length && lV.forEach((VV => FV(VV, iV + 1))), GV[kV] = iV
          }
          return VV.children(kG).forEach((VV => FV(VV, 1))), GV
        }(VV),
        kV = Object.values(FV),
        iV = sV(Math.max, kV) - 1,
        lV = 2 * iV + 1;
      VV.graph().nestingRoot = GV, VV.edges().forEach((GV => VV.edge(GV).minlen *= lV));
      let fV = function(VV) {
        return VV.edges().reduce(((GV, FV) => GV + VV.edge(FV).weight), 0)
      }(VV) + 1;
      VV.children(kG).forEach((kV => {
        ZG(VV, GV, lV, fV, iV, FV, kV)
      })), VV.graph().nodeRankFactor = lV
    }

    function ZG(VV, GV, FV, kV, iV, lV, fV) {
      var KV;
      let yV = VV.children(fV);
      if (!yV.length) return void(fV !== GV && VV.setEdge(GV, fV, {
        weight: 0,
        minlen: FV
      }));
      let IV = nV(VV, "_bt"),
        dV = nV(VV, "_bb"),
        XV = VV.node(fV);
      VV.setParent(IV, fV), XV.borderTop = IV, VV.setParent(dV, fV), XV.borderBottom = dV, yV.forEach((KV => {
        var yV;
        ZG(VV, GV, FV, kV, iV, lV, KV);
        let XV = VV.node(KV),
          MV = XV.borderTop ? XV.borderTop : KV,
          LV = XV.borderBottom ? XV.borderBottom : KV,
          jV = XV.borderTop ? kV : 2 * kV,
          RV = MV !== LV ? 1 : iV - (null != (yV = lV[fV]) ? yV : 0) + 1;
        VV.setEdge(IV, MV, {
          weight: jV,
          minlen: RV,
          nestingEdge: !0
        }), VV.setEdge(LV, dV, {
          weight: jV,
          minlen: RV,
          nestingEdge: !0
        })
      })), VV.parent(fV) || VV.setEdge(GV, IV, {
        weight: 0,
        minlen: iV + (null != (KV = lV[fV]) ? KV : 0)
      })
    }
    var WG = function(VV) {
      VV.children(kG).forEach((function GV(FV) {
        let kV = VV.children(FV),
          iV = VV.node(FV);
        if (kV.length && kV.forEach(GV), iV && Object.hasOwn(iV, "minRank")) {
          iV.borderLeft = [], iV.borderRight = [];
          for (let GV = iV.minRank, kV = iV.maxRank + 1; GV < kV; ++GV) vG(VV, "borderLeft", "_bl", FV, iV, GV), vG(VV, "borderRight", "_br", FV, iV, GV)
        }
      }))
    };

    function vG(VV, GV, FV, kV, iV, lV) {
      let fV = {
          width: 0,
          height: 0,
          rank: lV,
          borderType: GV
        },
        KV = iV[GV][lV - 1],
        yV = vV(VV, "border", fV, FV);
      iV[GV][lV] = yV, VV.setParent(yV, kV), KV && VV.setEdge(KV, yV, {
        weight: 1
      })
    }

    function SG(VV) {
      var GV;
      let FV = null == (GV = VV.graph().rankdir) ? void 0 : GV.toLowerCase();
      ("bt" === FV || "rl" === FV) && function(VV) {
        VV.nodes().forEach((GV => nG(VV.node(GV)))), VV.edges().forEach((GV => {
          var FV;
          let kV = VV.edge(GV);
          null == (FV = kV.points) || FV.forEach(nG), Object.hasOwn(kV, "y") && nG(kV)
        }))
      }(VV), ("lr" === FV || "rl" === FV) && (function(VV) {
        VV.nodes().forEach((GV => xG(VV.node(GV)))), VV.edges().forEach((GV => {
          var FV;
          let kV = VV.edge(GV);
          null == (FV = kV.points) || FV.forEach(xG), Object.hasOwn(kV, "x") && xG(kV)
        }))
      }(VV), PG(VV))
    }

    function PG(VV) {
      VV.nodes().forEach((GV => HG(VV.node(GV)))), VV.edges().forEach((GV => HG(VV.edge(GV))))
    }

    function HG(VV) {
      let GV = VV.width;
      VV.width = VV.height, VV.height = GV
    }

    function nG(VV) {
      VV.y = -VV.y
    }

    function xG(VV) {
      let GV = VV.x;
      VV.x = VV.y, VV.y = GV
    }

    function sG(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        FV = {},
        kV = VV.nodes().filter((GV => !VV.children(GV).length)),
        iV = kV.map((GV => VV.node(GV).rank)),
        lV = VG(sV(Math.max, iV) + 1).map((() => []));
      return kV.sort(((GV, FV) => VV.node(GV).rank - VV.node(FV).rank)).forEach((function kV(iV) {
        if (FV[iV]) return;
        FV[iV] = !0;
        let fV = VV.node(iV);
        lV[fV.rank].push(iV);
        let KV = VV.successors(iV);
        KV && [...KV].sort(((FV, kV) => function(FV, kV) {
          let iV = VV.node(FV),
            lV = VV.node(kV);
          return iG(GV, iV, lV)
        }(FV, kV))).forEach(kV)
      })), lV
    }

    function NG(VV, GV) {
      let FV = 0;
      for (let kV = 1; kV < GV.length; ++kV) FV += zG(VV, GV[kV - 1], GV[kV]);
      return FV
    }

    function zG(VV, GV, FV) {
      let kV = function(VV, GV) {
          return VV.reduce(((VV, FV, kV) => (VV[FV] = GV[kV], VV)), {})
        }(FV, FV.map(((VV, GV) => GV))),
        iV = GV.flatMap((GV => {
          let FV = VV.outEdges(GV);
          return FV ? FV.map((GV => ({
            pos: kV[GV.w],
            weight: VV.edge(GV).weight
          }))).sort(((VV, GV) => VV.pos - GV.pos)) : []
        })),
        lV = 1;
      for (; lV < FV.length;) lV <<= 1;
      let fV = 2 * lV - 1;
      lV -= 1;
      let KV = new Array(fV).fill(0),
        yV = 0;
      return iV.forEach((VV => {
        let GV = VV.pos + lV;
        KV[GV] += VV.weight;
        let FV = 0;
        for (; GV > 0;) GV % 2 && (FV += KV[GV + 1]), GV = GV - 1 >> 1, KV[GV] += VV.weight;
        yV += VV.weight * FV
      })), yV
    }

    function bG(VV, GV) {
      let FV = {};
      return VV.forEach(((VV, GV) => {
          let kV = {
            indegree: 0,
            in: [],
            out: [],
            vs: [VV.v],
            i: GV
          };
          void 0 !== VV.barycenter && (kV.barycenter = VV.barycenter, kV.weight = VV.weight), FV[VV.v] = kV
        })), GV.edges().forEach((VV => {
          let GV = FV[VV.v],
            kV = FV[VV.w];
          void 0 !== GV && void 0 !== kV && (kV.indegree++, GV.out.push(kV))
        })),
        function(VV) {
          let GV = [];

          function FV(VV) {
            return GV => {
              GV.merged || (void 0 === GV.barycenter || void 0 === VV.barycenter || GV.barycenter >= VV.barycenter) && function(VV, GV) {
                let FV = 0,
                  kV = 0;
                VV.weight && (FV += VV.barycenter * VV.weight, kV += VV.weight), GV.weight && (FV += GV.barycenter * GV.weight, kV += GV.weight), VV.vs = GV.vs.concat(VV.vs), VV.barycenter = FV / kV, VV.weight = kV, VV.i = Math.min(GV.i, VV.i), GV.merged = !0
              }(VV, GV)
            }
          }

          function kV(GV) {
            return FV => {
              FV.in.push(GV), 0 === --FV.indegree && VV.push(FV)
            }
          }
          for (; VV.length;) {
            let iV = VV.pop();
            GV.push(iV), iV.in.reverse().forEach(FV(iV)), iV.out.forEach(kV(iV))
          }
          return GV.filter((VV => !VV.merged)).map((VV => GG(VV, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(FV).filter((VV => !VV.indegree)))
    }

    function hG(VV, GV, FV, kV, iV) {
      let lV = {},
        fV = null,
        KV = null,
        yV = iV;
      "boolean" == typeof GV ? (yV = GV, lV = {}) : GV && (lV = GV, fV = null != FV ? FV : null, KV = null != kV ? kV : null);
      let IV = function(VV, GV) {
          let FV = {
            lhs: [],
            rhs: []
          };
          return VV.forEach((VV => {
            GV(VV) ? FV.lhs.push(VV) : FV.rhs.push(VV)
          })), FV
        }(VV, (VV => Object.hasOwn(VV, "barycenter"))),
        dV = IV.lhs,
        XV = IV.rhs.sort(((VV, GV) => GV.i - VV.i)),
        MV = [],
        LV = 0,
        jV = 0,
        RV = 0;
      dV.sort(function(VV, GV, FV) {
        return (kV, iV) => {
          if (kV.barycenter < iV.barycenter) return -1;
          if (kV.barycenter > iV.barycenter) return 1;
          if (VV && ("string" == typeof kV.vs[0] || "string" == typeof iV.vs[0])) {
            let FV = VV.node(kV.vs[0]),
              lV = VV.node(iV.vs[0]),
              fV = iG(GV, FV, lV);
            if (0 !== fV) return fV
          }
          return FV ? iV.i - kV.i : kV.i - iV.i
        }
      }(KV, fV, !!yV));
      for (let [gV, YV] of Object.entries(lV)) {
        let VV = dV.findIndex((VV => VV.vs[0] === gV));
        dV.splice(VV + 1, 0, YV)
      }
      RV = QG(MV, XV, RV), dV.forEach((VV => {
        RV += VV.vs.length, MV.push(VV.vs), LV += VV.barycenter * VV.weight, jV += VV.weight, RV = QG(MV, XV, RV)
      }));
      let eV = {
        vs: MV.flat(1)
      };
      return jV && (eV.barycenter = LV / jV, eV.weight = jV), eV
    }

    function QG(VV, GV, FV) {
      let kV;
      for (; GV.length && (kV = GV[GV.length - 1]).i <= FV;) GV.pop(), VV.push(kV.vs), FV++;
      return FV
    }

    function VF(VV, GV, FV, kV, iV) {
      var lV, fV, KV, yV, IV, dV, XV, MV, LV, jV, RV;
      let eV = null,
        gV = iV;
      "boolean" == typeof kV ? (gV = kV, eV = null) : void 0 !== kV && (eV = kV);
      let YV = VV.children(GV),
        wV = VV.node(GV),
        oV = wV ? wV.borderLeft : void 0,
        OV = wV ? wV.borderRight : void 0,
        tV = {};
      oV && (YV = YV.filter((VV => VV !== oV && VV !== OV)));
      let qV = function(VV) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((GV => {
          let FV = VV.inEdges(GV);
          if (!FV || !FV.length) return {
            v: GV
          };
          {
            let kV = FV.reduce(((GV, FV) => {
              let kV = VV.edge(FV),
                iV = VV.node(FV.v);
              return {
                sum: GV.sum + kV.weight * iV.order,
                weight: GV.weight + kV.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: GV,
              barycenter: kV.sum / kV.weight,
              weight: kV.weight
            }
          }
        }))
      }(VV, YV);
      qV.forEach((GV => {
        if (VV.children(GV.v).length) {
          let {
            result: kV
          } = VF(VV, GV.v, FV, eV, gV);
          tV[GV.v] = kV, Object.hasOwn(kV, "barycenter") && function(VV, GV) {
            void 0 !== VV.barycenter ? (VV.barycenter = (VV.barycenter * VV.weight + GV.barycenter * GV.weight) / (VV.weight + GV.weight), VV.weight += GV.weight) : (VV.barycenter = GV.barycenter, VV.weight = GV.weight)
          }(GV, kV)
        }
      }));
      let AV = bG(qV, FV);
      ! function(VV, GV) {
        VV.forEach((VV => {
          VV.vs = VV.vs.flatMap((VV => GV[VV] ? GV[VV].vs : VV))
        }))
      }(AV, tV);
      let TV = {},
        cV = !1;
      for (let aV = 0; aV < AV.length; aV++)
        for (let GV = aV + 1; GV < AV.length; GV++)
          if (AV[aV] && AV[GV] && null != (lV = AV[aV]) && lV.barycenter && null != (fV = AV[GV]) && fV.barycenter && (null == (KV = AV[aV]) ? void 0 : KV.barycenter) === AV[GV].barycenter) {
            let FV = null != (IV = null == (yV = AV[aV]) ? void 0 : yV.vs[0]) ? IV : "",
              kV = null != (XV = null == (dV = AV[GV]) ? void 0 : dV.vs[0]) ? XV : "",
              iV = VV.node(FV),
              lV = VV.node(kV);
            if ("edge" === iV.dummy && "edge" === lV.dummy && (null == (MV = iV.edgeObj) ? void 0 : MV.v) === (null == (LV = lV.edgeObj) ? void 0 : LV.v) && (null == (jV = iV.edgeObj) ? void 0 : jV.w) === (null == (RV = lV.edgeObj) ? void 0 : RV.w)) {
              if (iV.edgeLabel.reversed) {
                TV[kV] = AV[aV], AV.splice(aV, 1), aV--;
                break
              }
              TV[FV] = AV[GV], AV.splice(GV, 1), GV--
            } else cV = !0
          } let pV = hG(AV, TV, eV, VV, gV);
      if (oV && OV) {
        pV.vs = [oV, pV.vs, OV].flat(1);
        let GV = VV.predecessors(oV);
        if (GV && GV.length) {
          let FV = VV.node(GV[0]),
            kV = VV.predecessors(OV),
            iV = VV.node(kV[0]);
          Object.hasOwn(pV, "barycenter") || (pV.barycenter = 0, pV.weight = 0), pV.barycenter = (pV.barycenter * pV.weight + FV.order + iV.order) / (pV.weight + 2), pV.weight += 2
        }
      }
      return Object.defineProperty(pV, "result", {
        value: pV,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(pV, "usedBias", {
        value: cV,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), pV
    }

    function GF(VV, GV, FV, kV) {
      kV || (kV = VV.nodes());
      let iV = function(VV) {
          let GV;
          for (; VV.hasNode(GV = QV("_root")););
          return GV
        }(VV),
        lV = new WV({
          compound: !0
        }).setGraph({
          root: iV
        }).setDefaultNodeLabel((GV => VV.node(GV)));
      return kV.forEach((kV => {
        let fV = VV.node(kV),
          KV = VV.parent(kV);
        if (fV.rank === GV || fV.minRank <= GV && GV <= fV.maxRank) {
          lV.setNode(kV), lV.setParent(kV, KV || iV);
          let yV = VV[FV](kV);
          yV && yV.forEach((GV => {
            let FV = GV.v === kV ? GV.w : GV.v,
              iV = lV.edge(FV, kV),
              fV = void 0 !== iV ? iV.weight : 0;
            lV.setEdge(FV, kV, {
              weight: VV.edge(GV).weight + fV
            })
          })), Object.hasOwn(fV, "minRank") && lV.setNode(kV, {
            borderLeft: fV.borderLeft[GV],
            borderRight: fV.borderRight[GV]
          })
        }
      })), lV
    }

    function FF(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof GV.customOrder) return void GV.customOrder(VV, FF);
      let kV = NV(VV),
        iV = kF(VV, VG(1, kV + 1), "inEdges"),
        lV = kF(VV, VG(kV - 1, -1, -1), "outEdges"),
        fV = sG(VV, FV);
      if (lF(VV, fV), GV.disableOptimalOrderHeuristic) return;
      let KV, yV = Number.POSITIVE_INFINITY,
        IV = GV.constraints || [];
      for (let dV = 0, XV = 0; XV < 4; ++dV, ++XV) {
        iF(dV % 2 ? iV : lV, dV % 4 >= 2, IV, FV), fV = HV(VV);
        let GV = NG(VV, fV);
        GV < yV ? (XV = 0, KV = Object.assign({}, fV), yV = GV) : GV === yV && (KV = structuredClone(fV))
      }
      lF(VV, KV)
    }

    function kF(VV, GV, FV) {
      let kV = new Map,
        iV = (VV, GV) => {
          kV.has(VV) || kV.set(VV, []), kV.get(VV).push(GV)
        };
      for (let lV of VV.nodes()) {
        let GV = VV.node(lV);
        if ("number" == typeof GV.rank && iV(GV.rank, lV), "number" == typeof GV.minRank && "number" == typeof GV.maxRank)
          for (let VV = GV.minRank; VV <= GV.maxRank; VV++) VV !== GV.rank && iV(VV, lV)
      }
      return GV.map((function(GV) {
        return GF(VV, GV, FV, kV.get(GV) || [])
      }))
    }

    function iF(VV, GV, FV, kV) {
      let iV = !0,
        lV = new WV;
      VV.forEach((function(VV) {
        FV.forEach((VV => lV.setEdge(VV.left, VV.right)));
        let fV = VV.graph().root,
          {
            result: KV,
            usedBias: yV
          } = VF(VV, fV, lV, kV, iV);
        GV && yV && (iV = !iV), KV.vs.forEach(((GV, FV) => VV.node(GV).order = FV)),
          function(VV, GV, FV) {
            let kV, iV = {};
            FV.forEach((FV => {
              let lV, fV, KV = VV.parent(FV);
              for (; KV;) {
                if (lV = VV.parent(KV), lV ? (fV = iV[lV], iV[lV] = KV) : (fV = kV, kV = KV), fV && fV !== KV) return void GV.setEdge(fV, KV);
                KV = lV
              }
            }))
          }(VV, lV, KV.vs)
      }))
    }

    function lF(VV, GV) {
      Object.values(GV).forEach((GV => GV.forEach(((GV, FV) => VV.node(GV).order = FV))))
    }

    function fF(VV, GV, FV) {
      if (GV > FV) {
        let VV = GV;
        GV = FV, FV = VV
      }
      let kV = VV[GV];
      kV || (VV[GV] = kV = {}), kV[FV] = !0
    }

    function KF(VV, GV, FV) {
      if (GV > FV) {
        let VV = GV;
        GV = FV, FV = VV
      }
      let kV = VV[GV];
      return void 0 !== kV && Object.hasOwn(kV, FV)
    }

    function yF(VV, GV, FV, kV) {
      let iV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        lV = {},
        fV = function(VV, GV, FV, kV) {
          let iV = new WV,
            lV = VV.graph(),
            fV = function(VV, GV, FV) {
              return (kV, iV, lV) => {
                let fV, KV = kV.node(iV),
                  yV = kV.node(lV),
                  IV = 0;
                if (IV += KV.width / 2, Object.hasOwn(KV, "labelpos")) switch (KV.labelpos.toLowerCase()) {
                  case "l":
                    fV = -KV.width / 2;
                    break;
                  case "r":
                    fV = KV.width / 2
                }
                if (fV && (IV += FV ? fV : -fV), fV = void 0, IV += (KV.dummy ? GV : VV) / 2, IV += (yV.dummy ? GV : VV) / 2, IV += yV.width / 2, Object.hasOwn(yV, "labelpos")) switch (yV.labelpos.toLowerCase()) {
                  case "l":
                    fV = yV.width / 2;
                    break;
                  case "r":
                    fV = -yV.width / 2
                }
                return fV && (IV += FV ? fV : -fV), IV
              }
            }(lV.nodesep, lV.edgesep, kV);
          return GV.forEach((GV => {
            let kV;
            GV.forEach((GV => {
              let lV = FV[GV];
              if (void 0 !== lV) {
                if (iV.setNode(lV), void 0 !== kV) {
                  let KV = FV[kV];
                  if (void 0 !== KV) {
                    let FV = iV.edge(KV, lV);
                    iV.setEdge(KV, lV, Math.max(fV(VV, GV, kV), FV || 0))
                  }
                }
                kV = GV
              }
            }))
          })), iV
        }(VV, GV, FV, iV),
        KV = iV ? "borderLeft" : "borderRight";

      function yV(VV, GV) {
        let FV = fV.nodes().slice(),
          kV = {},
          iV = FV.pop();
        for (; iV;) {
          if (kV[iV]) VV(iV);
          else {
            kV[iV] = !0, FV.push(iV);
            for (let VV of GV(iV)) FV.push(VV)
          }
          iV = FV.pop()
        }
      }
      return yV((function(VV) {
        let GV = fV.inEdges(VV);
        lV[VV] = GV ? GV.reduce(((VV, GV) => {
          var FV;
          let kV = null != (FV = lV[GV.v]) ? FV : 0,
            iV = fV.edge(GV);
          return Math.max(VV, kV + (void 0 !== iV ? iV : 0))
        }), 0) : 0
      }), (function(VV) {
        return fV.predecessors(VV) || []
      })), yV((function(GV) {
        let FV = fV.outEdges(GV),
          kV = Number.POSITIVE_INFINITY;
        FV && (kV = FV.reduce(((VV, GV) => {
          let FV = lV[GV.w],
            kV = fV.edge(GV);
          return Math.min(VV, (void 0 !== FV ? FV : 0) - (void 0 !== kV ? kV : 0))
        }), Number.POSITIVE_INFINITY));
        let iV = VV.node(GV);
        kV !== Number.POSITIVE_INFINITY && iV.borderType !== KV && (lV[GV] = Math.max(void 0 !== lV[GV] ? lV[GV] : 0, kV))
      }), (function(VV) {
        return fV.successors(VV) || []
      })), Object.keys(kV).forEach((VV => {
        var GV;
        let kV = FV[VV];
        void 0 !== kV && (lV[VV] = null != (GV = lV[kV]) ? GV : 0)
      })), lV
    }

    function IF(VV, GV) {
      let FV, kV = HV(VV),
        iV = Object.assign(function(VV, GV) {
          let FV = {};
          return GV.length && GV.reduce((function(GV, kV) {
            let iV = 0,
              lV = 0,
              fV = GV.length,
              KV = kV[kV.length - 1];
            return kV.forEach(((GV, yV) => {
              let IV = function(VV, GV) {
                  if (VV.node(GV).dummy) {
                    let FV = VV.predecessors(GV);
                    if (FV) return FV.find((GV => VV.node(GV).dummy))
                  }
                }(VV, GV),
                dV = IV ? VV.node(IV).order : fV;
              (IV || GV === KV) && (kV.slice(lV, yV + 1).forEach((GV => {
                let kV = VV.predecessors(GV);
                kV && kV.forEach((kV => {
                  let lV = VV.node(kV),
                    fV = lV.order;
                  (fV < iV || dV < fV) && (!lV.dummy || !VV.node(GV).dummy) && fF(FV, kV, GV)
                }))
              })), lV = yV + 1, iV = dV)
            })), kV
          })), FV
        }(VV, kV), function(VV, GV) {
          let FV = {};

          function kV(GV, kV, iV, lV, fV) {
            VG(kV, iV).forEach((kV => {
              let iV = GV[kV];
              if (void 0 !== iV && VV.node(iV).dummy) {
                let GV = VV.predecessors(iV);
                GV && GV.forEach((GV => {
                  if (void 0 === GV) return;
                  let kV = VV.node(GV);
                  kV.dummy && (kV.order < lV || kV.order > fV) && fF(FV, GV, iV)
                }))
              }
            }))
          }
          return GV.length && GV.reduce((function(GV, FV) {
            let iV = -1,
              lV = -1,
              fV = 0;
            return FV.forEach(((KV, yV) => {
              if ("border" === VV.node(KV).dummy) {
                let GV = VV.predecessors(KV);
                if (GV && GV.length) {
                  let KV = GV[0];
                  if (void 0 === KV) return;
                  lV = VV.node(KV).order, kV(FV, fV, yV, iV, lV), fV = yV, iV = lV
                }
              }
              kV(FV, fV, FV.length, lV, GV.length)
            })), FV
          })), FV
        }(VV, kV)),
        lV = {};
      ["u", "d"].forEach((fV => {
        FV = "u" === fV ? kV : Object.values(kV).reverse(), ["l", "r"].forEach((kV => {
          "r" === kV && (FV = FV.map((VV => Object.values(VV).reverse())));
          let KV = function(VV, GV, FV, kV, iV) {
              let lV = {},
                fV = {},
                KV = {};
              return GV.forEach((VV => {
                VV.forEach(((VV, GV) => {
                  lV[VV] = VV, fV[VV] = VV, KV[VV] = GV
                }))
              })), GV.forEach((GV => {
                let yV = -1,
                  IV = -1,
                  dV = !1,
                  XV = GV,
                  MV = GV.findIndex((GV => (null == iV ? void 0 : iV.includes(GV)) || dF(GV, VV, iV)));
                MV > 0 && (XV = [GV[MV], ...GV.slice(0, MV), ...GV.slice(MV + 1)], dV = !0), XV.forEach((GV => {
                  var XV;
                  let MV = kV(GV);
                  if (MV && MV.length) {
                    null != iV && iV.includes(GV) && (MV = MV.filter((GV => dF(GV, VV, iV))));
                    let kV = MV.sort(((VV, GV) => {
                        let FV = KV[VV],
                          kV = KV[GV];
                        return (void 0 !== FV ? FV : 0) - (void 0 !== kV ? kV : 0)
                      })),
                      LV = (kV.length - 1) / 2;
                    for (let VV = Math.floor(LV), iV = Math.ceil(LV); VV <= iV; ++VV) {
                      let iV = kV[VV];
                      if (void 0 === iV) continue;
                      let MV = KV[iV];
                      if (void 0 !== MV && fV[GV] === GV && yV < MV && KV[iV] !== IV && !KF(FV, GV, iV)) {
                        let VV = lV[iV];
                        void 0 !== VV && (fV[iV] = GV, fV[GV] = lV[GV] = VV, yV = MV, dV && (yV = -1, IV = null != (XV = KV[iV]) ? XV : -1, dV = !1))
                      }
                    }
                  }
                }))
              })), {
                root: lV,
                align: fV
              }
            }(VV, FV, iV, (GV => ("u" === fV ? VV.predecessors(GV) : VV.successors(GV)) || []), GV),
            yV = yF(VV, FV, KV.root, KV.align, "r" === kV);
          "r" === kV && (yV = FG(yV, (VV => -VV))), lV[fV + kV] = yV
        }))
      }));
      let fV = function(VV, GV) {
        return Object.values(GV).reduce(((GV, FV) => {
          let kV = Number.NEGATIVE_INFINITY,
            iV = Number.POSITIVE_INFINITY;
          Object.entries(FV).forEach((GV => {
            let [FV, lV] = GV, fV = function(VV, GV) {
              return VV.node(GV).width
            }(VV, FV) / 2;
            kV = Math.max(lV + fV, kV), iV = Math.min(lV - fV, iV)
          }));
          let lV = kV - iV;
          return lV < GV[0] && (GV = [lV, FV]), GV
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(VV, lV);
      return function(VV, GV) {
          let FV = Object.values(GV),
            kV = sV(Math.min, FV),
            iV = sV(Math.max, FV);
          ["u", "d"].forEach((FV => {
            ["l", "r"].forEach((lV => {
              let fV = FV + lV,
                KV = VV[fV];
              if (!KV || KV === GV) return;
              let yV = Object.values(KV),
                IV = kV - sV(Math.min, yV);
              "l" !== lV && (IV = iV - sV(Math.max, yV)), IV && (VV[fV] = FG(KV, (VV => VV + IV)))
            }))
          }))
        }(lV, fV),
        function(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            FV = VV.ul;
          return FV ? FG(FV, ((FV, kV) => {
            var iV, lV;
            if (GV) {
              let FV = GV.toLowerCase(),
                iV = VV[FV];
              if (iV && void 0 !== iV[kV]) return iV[kV]
            }
            let fV = Object.values(VV).map((VV => {
              let GV = VV[kV];
              return void 0 !== GV ? GV : 0
            })).sort(((VV, GV) => VV - GV));
            return ((null != (iV = fV[1]) ? iV : 0) + (null != (lV = fV[2]) ? lV : 0)) / 2
          })) : {}
        }(lV, VV.graph().align)
    }

    function dF(VV, GV, FV) {
      var kV;
      if (!FV) return !1;
      let iV = null == (kV = GV.node(VV)) ? void 0 : kV.edgeObj;
      if (!iV || GV.node(VV).edgeLabel.reversed) return !1;
      let lV = FV.indexOf(null == iV ? void 0 : iV.v),
        fV = FV.indexOf(null == iV ? void 0 : iV.w);
      return -1 !== lV && -1 !== fV && lV === (fV + 1) % FV.length || lV === (fV - 1) % FV.length
    }

    function XF(VV, GV) {
      (function(VV) {
        let GV = HV(VV),
          FV = VV.graph(),
          kV = FV.ranksep,
          iV = FV.rankalign,
          lV = 0;
        GV.forEach((GV => {
          let FV = GV.reduce(((GV, FV) => {
            var kV;
            let iV = null != (kV = VV.node(FV).height) ? kV : 0;
            return GV > iV ? GV : iV
          }), 0);
          GV.forEach((GV => {
            let kV = VV.node(GV);
            kV.y = "top" === iV ? lV + kV.height / 2 : "bottom" === iV ? lV + FV - kV.height / 2 : lV + FV / 2
          })), lV += FV + kV
        }))
      })(VV = SV(VV)), Object.entries(IF(VV, GV)).forEach((GV => {
        let [FV, kV] = GV;
        return VV.node(FV).x = kV
      }))
    }
    var MF = new WeakMap;

    function LF(VV) {
      return RF(VV, bV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), VV
    }

    function jF(VV, GV, FV) {
      let kV = GV;
      for (; void 0 !== kV;) {
        let GV = VV.parent(kV);
        if (GV === FV) return kV;
        kV = GV
      }
    }

    function RF(VV, GV, FV) {
      var kV;
      let iV = VV.nodes().filter((GV => VV.children(GV).length)),
        lV = {};
      iV.forEach((kV => {
        let iV = VV.node(kV);
        if (iV && iV.rankdir) {
          let fV = new WV({
            multigraph: !0,
            compound: !0
          });
          fV.setGraph({
            rankdir: iV.rankdir
          });
          let KV = VV.children(kV);
          KV.forEach((GV => {
            let FV = {
              ...VV.node(GV)
            };
            fV.setNode(GV, FV);
            let iV = VV.parent(GV);
            iV && iV !== kV && KV.includes(iV) && fV.setParent(GV, iV)
          }));
          let yV = new Set;
          VV.edges().forEach((GV => {
            let FV = jF(VV, GV.v, kV),
              iV = jF(VV, GV.w, kV);
            if (FV && iV && FV !== iV) {
              let kV = `${FV}\0${iV}`;
              yV.has(kV) || (yV.add(kV), fV.setEdge(FV, iV, {
                ...VV.edge(GV)
              }))
            }
          })), RF(fV, GV, FV);
          let IV = cF(fV);
          eF(IV, GV, FV, null), gF(fV, IV);
          let dV = 1 / 0,
            XV = 1 / 0,
            MV = -1 / 0,
            LV = -1 / 0;
          fV.nodes().forEach((VV => {
            if (VV === kV) return;
            let GV = fV.node(VV);
            GV && "number" == typeof GV.x && "number" == typeof GV.y && "number" == typeof GV.width && "number" == typeof GV.height && (dV = Math.min(dV, GV.x - GV.width / 2), MV = Math.max(MV, GV.x + GV.width / 2), XV = Math.min(XV, GV.y - GV.height / 2), LV = Math.max(LV, GV.y + GV.height / 2))
          })), (!isFinite(dV) || !isFinite(XV) || !isFinite(MV) || !isFinite(LV)) && (dV = XV = 0, MV = LV = 0);
          let jV = MV - dV,
            RV = LV - XV;
          lV[kV] = {
            minX: dV,
            DF: XV,
            maxX: MV,
            CF: LV,
            width: jV,
            height: RV,
            offsetX: dV,
            offsetY: XV
          }, iV._dagreClusterSubgraph = fV
        }
      }));
      let fV = [],
        KV = new Map;
      iV.forEach((GV => {
        let FV = VV.node(GV);
        FV && FV.rankdir && lV[GV] && KV.set(GV, (VV.children(GV) || []).filter((VV => VV !== GV)))
      }));
      let yV = new Set([...KV.values()].flat()),
        IV = new Map;
      KV.forEach(((GV, FV) => {
        yV.has(FV) || IV.set(FV, (GV => {
          let FV = [],
            kV = (VV.children(GV) || []).filter((VV => VV !== GV));
          for (; kV.length > 0;) {
            let GV = kV.shift();
            FV.push(GV), (VV.children(GV) || []).filter((VV => VV !== GV)).forEach((VV => kV.push(VV)))
          }
          return FV
        })(FV))
      }));
      let dV = new Set([...IV.values()].flat()),
        XV = VV => {
          for (let [GV, FV] of IV)
            if (FV.includes(VV)) return GV;
          return VV
        },
        MV = [];
      VV.edges().forEach((GV => {
        (dV.has(GV.v) || dV.has(GV.w)) && MV.push({
          edge: GV,
          label: VV.edge(GV)
        })
      }));
      let LV = new Map;
      dV.forEach((GV => {
        let FV = VV.parent(GV);
        LV.set(GV, "string" == typeof FV ? FV : void 0)
      })), IV.forEach(((GV, FV) => {
        let kV = VV.node(FV),
          iV = [];
        GV.forEach((GV => {
          let FV = VV.node(GV);
          FV && (iV.push({
            id: GV,
            node: FV,
            parent: LV.get(GV)
          }), VV.removeNode(GV))
        }));
        let KV = MV.filter((VV => {
            let {
              edge: FV
            } = VV;
            return GV.includes(FV.v) || GV.includes(FV.w)
          })),
          yV = lV[FV];
        kV && (fV.push({
          clusterId: FV,
          subgraph: kV._dagreClusterSubgraph,
          bounds: yV,
          children: GV,
          removedNodes: iV,
          removedEdges: KV
        }), kV.width = yV.width, kV.height = yV.height)
      }));
      let jV = new Set;
      MV.forEach((GV => {
        let {
          edge: FV,
          label: kV
        } = GV, iV = XV(FV.v), lV = XV(FV.w);
        if (iV !== lV && VV.hasNode(iV) && VV.hasNode(lV)) {
          let GV = `${iV}\0${lV}`;
          jV.has(GV) || (jV.add(GV), VV.setEdge(iV, lV, {
            ...kV,
            width: 0,
            height: 0
          }))
        }
      }));
      let RV = cF(VV),
        eV = eF(RV, GV, FV, null != (kV = MF.get(VV)) ? kV : null);
      MF.set(VV, eV), gF(VV, RV), jV.forEach((GV => {
        let FV = GV.indexOf("\0"),
          kV = GV.slice(0, FV),
          iV = GV.slice(FV + 1);
        VV.hasEdge(kV, iV) && VV.removeEdge(kV, iV)
      })), fV.forEach((GV => {
        let {
          clusterId: FV,
          subgraph: kV,
          bounds: iV,
          removedNodes: lV,
          removedEdges: fV
        } = GV;
        var KV, yV;
        let IV = VV.node(FV),
          dV = null != (KV = null == IV ? void 0 : IV.x) ? KV : 0,
          XV = null != (yV = null == IV ? void 0 : IV.y) ? yV : 0,
          MV = (iV.minX + iV.maxX) / 2,
          LV = (iV.DF + iV.CF) / 2;
        lV.forEach((GV => {
          let {
            id: FV,
            node: kV,
            parent: iV
          } = GV;
          VV.setNode(FV, kV), void 0 !== iV && VV.setParent(FV, iV)
        })), fV.forEach((GV => {
          let {
            edge: FV,
            label: kV
          } = GV;
          VV.setEdge(FV, kV)
        })), kV.nodes().forEach((GV => {
          if (GV === FV) return;
          let iV = kV.node(GV),
            lV = VV.node(GV);
          lV && iV && "number" == typeof iV.x && "number" == typeof iV.y && (lV.x = dV + (iV.x - MV), lV.y = XV + (iV.y - LV))
        })), delete IV._dagreClusterSubgraph
      })), iV.forEach((GV => {
        var FV, kV;
        let iV = VV.node(GV),
          fV = lV[GV];
        if (iV && iV.rankdir && iV._dagreClusterSubgraph && fV) {
          let lV = iV._dagreClusterSubgraph,
            KV = null != (FV = iV.x) ? FV : 0,
            yV = null != (kV = iV.y) ? kV : 0,
            IV = (fV.minX + fV.maxX) / 2,
            dV = (fV.DF + fV.CF) / 2;
          lV.nodes().forEach((FV => {
            if (FV === GV) return;
            let kV = lV.node(FV),
              iV = VV.node(FV);
            if (iV && kV && "number" == typeof kV.x && "number" == typeof kV.y) {
              let VV = kV.x - IV,
                GV = kV.y - dV;
              iV.x = KV + VV, iV.y = yV + GV
            }
          })), delete iV._dagreClusterSubgraph
        }
      }))
    }

    function eF(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var iV, lV;
      let fV = !1 !== (null == FV ? void 0 : FV.useDynamic),
        KV = fV && null != (iV = null == kV ? void 0 : kV.graph) ? iV : null,
        yV = fV && null != (lV = null == kV ? void 0 : kV.rawNodes) ? lV : null;
      GV("    makeSpaceForEdgeLabels", (() => function(VV) {
        let GV = VV.graph();
        GV.ranksep /= 2, VV.edges().forEach((FV => {
          var kV;
          let iV = VV.edge(FV);
          iV.minlen *= 2, "c" !== (null != (kV = iV.labelpos) ? kV : "r").toLowerCase() && ("TB" === GV.rankdir || "BT" === GV.rankdir ? iV.width += iV.labeloffset : iV.height += iV.labeloffset)
        }))
      }(VV))), GV("    removeSelfEdges", (() => function(VV) {
        VV.edges().forEach((GV => {
          if (GV.v === GV.w) {
            let FV = VV.node(GV.v);
            FV.selfEdges || (FV.selfEdges = []), FV.selfEdges.push({
              e: GV,
              label: VV.edge(GV)
            }), VV.removeEdge(GV)
          }
        }))
      }(VV))), GV("    acyclic", (() => LG(VV, KV))), GV("    nestingGraph.run", (() => rG(VV))), GV("    rank", (() => UG(SV(VV)))), GV("    injectEdgeLabelProxies", (() => function(VV) {
        VV.edges().forEach((GV => {
          let FV = VV.edge(GV);
          if (FV.width && FV.height) {
            let FV = VV.node(GV.v),
              kV = {
                rank: (VV.node(GV.w).rank - FV.rank) / 2 + FV.rank,
                e: GV
              };
            vV(VV, "edge-proxy", kV, "_ep")
          }
        }))
      }(VV))), GV("    removeEmptyRanks", (() => function(VV) {
        let GV = VV.nodes().map((GV => VV.node(GV).rank)).filter((VV => void 0 !== VV)),
          FV = sV(Math.min, GV),
          kV = [];
        VV.nodes().forEach((GV => {
          let iV = VV.node(GV).rank - FV;
          kV[iV] || (kV[iV] = []), kV[iV].push(GV)
        }));
        let iV = 0,
          lV = VV.graph().nodeRankFactor;
        Array.from(kV).forEach(((GV, FV) => {
          void 0 === GV && FV % lV !== 0 ? --iV : void 0 !== GV && iV && GV.forEach((GV => VV.node(GV).rank += iV))
        }))
      }(VV))), GV("    nestingGraph.cleanup", (() => function(VV) {
        let GV = VV.graph();
        VV.removeNode(GV.nestingRoot), delete GV.nestingRoot, VV.edges().forEach((GV => {
          VV.edge(GV).nestingEdge && VV.removeEdge(GV)
        }))
      }(VV))), GV("    normalizeRanks", (() => function(VV) {
        let GV = VV.nodes().map((GV => {
            let FV = VV.node(GV).rank;
            return void 0 === FV ? Number.MAX_VALUE : FV
          })),
          FV = sV(Math.min, GV);
        VV.nodes().forEach((GV => {
          let kV = VV.node(GV);
          Object.hasOwn(kV, "rank") && (kV.rank -= FV)
        }))
      }(VV))), GV("    assignRankMinMax", (() => function(VV) {
        let GV = 0;
        VV.nodes().forEach((FV => {
          let kV = VV.node(FV);
          kV.borderTop && (kV.minRank = VV.node(kV.borderTop).rank, kV.maxRank = VV.node(kV.borderBottom).rank, GV = Math.max(GV, kV.maxRank))
        })), VV.graph().maxRank = GV
      }(VV))), GV("    removeEdgeLabelProxies", (() => function(VV) {
        VV.nodes().forEach((GV => {
          let FV = VV.node(GV);
          if ("edge-proxy" === FV.dummy) {
            let kV = FV;
            VV.edge(kV.e).labelRank = FV.rank, VV.removeNode(GV)
          }
        }))
      }(VV))), GV("    normalize.run", (() => jG(VV))), GV("    parentDummyChains", (() => uG(VV))), GV("    addBorderSegments", (() => WG(VV))), GV("    order", (() => FF(VV, FV, yV))), GV("    insertSelfEdges", (() => function(VV) {
        HV(VV).forEach((GV => {
          let FV = 0;
          GV.forEach(((GV, kV) => {
            let iV = VV.node(GV);
            "number" != typeof iV.rank && (iV.rank = 0), iV.order = kV + FV, (iV.selfEdges || []).forEach((GV => {
              vV(VV, "selfedge", {
                width: GV.label.width,
                height: GV.label.height,
                rank: iV.rank,
                order: kV + ++FV,
                e: GV.e,
                edgeLabel: GV.label
              }, "_se"), (!Array.isArray(GV.label.points) || 7 !== GV.label.points.length) && (GV.label.points = [{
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
            })), delete iV.selfEdges
          }))
        }))
      }(VV))), GV("    adjustCoordinateSystem", (() => function(VV) {
        var GV;
        let FV = null == (GV = VV.graph().rankdir) ? void 0 : GV.toLowerCase();
        ("lr" === FV || "rl" === FV) && PG(VV)
      }(VV))), GV("    position", (() => XF(VV, FV.corePath))), GV("    positionSelfEdges", (() => function(VV) {
        VV.nodes().forEach((GV => {
          let FV = VV.node(GV),
            kV = VV => "number" == typeof VV && isFinite(VV);
          if ("selfedge" === FV.dummy) {
            let iV = FV,
              lV = VV.node(iV.e.v),
              fV = kV(null == lV ? void 0 : lV.x) ? lV.x : 0,
              KV = kV(null == lV ? void 0 : lV.y) ? lV.y : 0,
              yV = kV(null == lV ? void 0 : lV.width) ? lV.width : 0,
              IV = kV(null == lV ? void 0 : lV.height) ? lV.height : 0,
              dV = kV(FV.x) ? FV.x : fV,
              XV = kV(FV.y) ? FV.y : KV,
              MV = yV / 2,
              LV = IV / 2;
            iV.edgeLabel.points = [{
              x: dV + MV,
              y: XV - LV
            }, {
              x: dV + MV,
              y: XV - LV
            }, {
              x: dV,
              y: XV
            }, {
              x: dV - MV,
              y: XV + LV
            }, {
              x: dV - MV,
              y: XV + LV
            }, {
              x: dV,
              y: XV
            }, {
              x: dV,
              y: XV
            }], iV.edgeLabel.x = dV, iV.edgeLabel.y = XV, VV.setEdge(iV.e, iV.edgeLabel), VV.removeNode(GV)
          } else FV && Array.isArray(FV.selfEdges) && FV.selfEdges.forEach((VV => {
            if (!Array.isArray(VV.label.points) || 7 !== VV.label.points.length) {
              let GV = kV(FV.x) ? FV.x : 0,
                iV = kV(FV.y) ? FV.y : 0,
                lV = (kV(FV.width) ? FV.width : 0) / 2,
                fV = (kV(FV.height) ? FV.height : 0) / 2;
              VV.label.points = [{
                x: GV + lV,
                y: iV - fV
              }, {
                x: GV + lV,
                y: iV - fV
              }, {
                x: GV,
                y: iV
              }, {
                x: GV - lV,
                y: iV + fV
              }, {
                x: GV - lV,
                y: iV + fV
              }, {
                x: GV,
                y: iV
              }, {
                x: GV,
                y: iV
              }]
            }
          }))
        }))
      }(VV)));
      let IV = JSON.parse(JSON.stringify(VV._nodes));
      return GV("    removeBorderNodes", (() => function(VV) {
        VV.nodes().forEach((GV => {
          if (VV.children(GV).length) {
            let FV = VV.node(GV),
              kV = VV.node(FV.borderTop),
              iV = VV.node(FV.borderBottom),
              lV = VV.node(FV.borderLeft[FV.borderLeft.length - 1]),
              fV = VV.node(FV.borderRight[FV.borderRight.length - 1]);
            FV.width = Math.abs(fV.x - lV.x), FV.height = Math.abs(iV.y - kV.y), FV.x = lV.x + FV.width / 2, FV.y = kV.y + FV.height / 2
          }
        })), VV.nodes().forEach((GV => {
          "border" === VV.node(GV).dummy && VV.removeNode(GV)
        }))
      }(VV))), GV("    normalize.undo", (() => function(VV) {
        VV.graph().dummyChains.forEach((GV => {
          let FV, kV = VV.node(GV),
            iV = kV.edgeLabel;
          for (VV.setEdge(kV.edgeObj, iV); kV.dummy;) FV = VV.successors(GV)[0], VV.removeNode(GV), iV.points.push({
            x: kV.x,
            y: kV.y
          }), "edge-label" === kV.dummy && (iV.x = kV.x, iV.y = kV.y, iV.width = kV.width, iV.height = kV.height), GV = FV, kV = VV.node(GV)
        }))
      }(VV))), GV("    fixupEdgeLabelCoords", (() => function(VV) {
        VV.edges().forEach((GV => {
          let FV = VV.edge(GV);
          if (Object.hasOwn(FV, "x")) switch (("l" === FV.labelpos || "r" === FV.labelpos) && (FV.width -= FV.labeloffset), FV.labelpos) {
            case "l":
              FV.x -= FV.width / 2 + FV.labeloffset;
              break;
            case "r":
              FV.x += FV.width / 2 + FV.labeloffset
          }
        }))
      }(VV))), GV("    undoCoordinateSystem", (() => SG(VV))), GV("    translateGraph", (() => function(VV) {
        let GV = Number.POSITIVE_INFINITY,
          FV = 0,
          kV = Number.POSITIVE_INFINITY,
          iV = 0,
          lV = VV.graph(),
          fV = lV.marginx || 0,
          KV = lV.marginy || 0;

        function yV(VV) {
          let lV = VV.x,
            fV = VV.y,
            KV = VV.width,
            yV = VV.height;
          GV = Math.min(GV, lV - KV / 2), FV = Math.max(FV, lV + KV / 2), kV = Math.min(kV, fV - yV / 2), iV = Math.max(iV, fV + yV / 2)
        }
        VV.nodes().forEach((GV => yV(VV.node(GV)))), VV.edges().forEach((GV => {
          let FV = VV.edge(GV);
          Object.hasOwn(FV, "x") && yV(FV)
        })), GV -= fV, kV -= KV, VV.nodes().forEach((FV => {
          let iV = VV.node(FV);
          iV.x -= GV, iV.y -= kV
        })), VV.edges().forEach((FV => {
          let iV = VV.edge(FV);
          iV.points.forEach((VV => {
            VV.x -= GV, VV.y -= kV
          })), Object.hasOwn(iV, "x") && (iV.x -= GV), Object.hasOwn(iV, "y") && (iV.y -= kV)
        })), lV.width = FV - GV + fV, lV.height = iV - kV + KV
      }(VV))), GV("    assignNodeIntersects", (() => function(VV) {
        VV.edges().forEach((GV => {
          if (GV.v === GV.w) return;
          let FV, kV, iV = VV.edge(GV),
            lV = VV.node(GV.v),
            fV = VV.node(GV.w);
          iV.points ? (FV = iV.points[0], kV = iV.points[iV.points.length - 1]) : (iV.points = [], FV = fV, kV = lV), iV.points.unshift(PV(lV, FV)), iV.points.push(PV(fV, kV))
        }))
      }(VV))), GV("    reversePoints", (() => function(VV) {
        VV.edges().forEach((GV => {
          let FV = VV.edge(GV);
          FV.reversed && FV.points.reverse()
        }))
      }(VV))), GV("    acyclic.undo", (() => function(VV) {
        VV.edges().forEach((GV => {
          let FV = VV.edge(GV);
          if (FV.reversed) {
            VV.removeEdge(GV);
            let kV = FV.forwardName;
            delete FV.reversed, delete FV.forwardName, VV.setEdge(GV.w, GV.v, FV, kV)
          }
        }))
      }(VV))), {
        graph: VV,
        rawNodes: IV
      }
    }

    function gF(VV, GV) {
      VV.nodes().forEach((FV => {
        let kV = VV.node(FV),
          iV = GV.node(FV);
        kV && (kV.x = iV.x, kV.y = iV.y, kV.order = iV.order, kV.rank = iV.rank, GV.children(FV).length && (kV.width = iV.width, kV.height = iV.height))
      })), VV.edges().forEach((FV => {
        let kV = VV.edge(FV),
          iV = GV.edge(FV);
        kV.points = iV.points, Object.hasOwn(iV, "x") && (kV.x = iV.x, kV.y = iV.y)
      })), VV.graph().width = GV.graph().width, VV.graph().height = GV.graph().height
    }
    var YF = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      wF = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      oF = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      OF = ["width", "height", "rank"],
      tF = {
        width: 0,
        height: 0
      },
      qF = ["minlen", "weight", "width", "height", "labeloffset"],
      AF = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      TF = ["labelpos"];

    function cF(VV) {
      let GV = new WV({
          multigraph: !0,
          compound: !0
        }),
        FV = aF(VV.graph());
      return GV.setGraph(Object.assign({}, wF, pF(FV, YF), GG(FV, oF))), VV.nodes().forEach((FV => {
        let kV = pF(aF(VV.node(FV)), OF);
        Object.keys(tF).forEach((VV => {
          void 0 === kV[VV] && (kV[VV] = tF[VV])
        })), GV.setNode(FV, kV);
        let iV = VV.parent(FV);
        void 0 !== iV && GV.setParent(FV, iV)
      })), VV.edges().forEach((FV => {
        let kV = aF(VV.edge(FV));
        GV.setEdge(FV, Object.assign({}, AF, pF(kV, qF), GG(kV, TF)))
      })), GV
    }

    function pF(VV, GV) {
      return FG(GG(VV, GV), Number)
    }

    function aF(VV) {
      let GV = {};
      return VV && Object.entries(VV).forEach((VV => {
        let [FV, kV] = VV;
        "string" == typeof FV && (FV = FV.toLowerCase()), GV[FV] = kV
      })), GV
    }

    function BF(VV) {
      let GV = HV(VV),
        FV = new WV({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return VV.nodes().forEach((GV => {
        FV.setNode(GV, {
          label: GV
        }), FV.setParent(GV, "layer" + VV.node(GV).rank)
      })), VV.edges().forEach((VV => FV.setEdge(VV.v, VV.w, {}, VV.name))), GV.forEach(((VV, GV) => {
        let kV = "layer" + GV;
        FV.setNode(kV, {
          rank: "same"
        }), VV.reduce(((VV, GV) => (FV.setEdge(VV, GV, {
          style: "invis"
        }), GV)))
      })), FV
    }
    var mF = {
        time: zV,
        notime: bV
      },
      DF = {
        graphlib: lV,
        version: lG,
        layout: LF,
        debug: BF,
        util: {
          time: zV,
          notime: bV
        }
      }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);