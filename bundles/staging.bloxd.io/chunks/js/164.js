/*! For license information please see txy4so.164.439ca59a.chunk.js.LICENSE.txt */
export const id = 164;
export const ids = [164];
export const modules = {
  9452: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      Graph: () => zF,
      debug: () => ky,
      default: () => ny,
      graphlib: () => UF,
      layout: () => Cy,
      util: () => Py,
      version: () => UL
    });
    var EF = Object.defineProperty,
      VF = (FF, LF, yF) => ((FF, LF, yF) => LF in FF ? EF(FF, LF, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: yF
      }) : FF[LF] = yF)(FF, "symbol" != typeof LF ? LF + "" : LF, yF),
      UF = {};
    ((FF, LF) => {
      for (var yF in LF) EF(FF, yF, {
        get: LF[yF],
        enumerable: !0
      })
    })(UF, {
      Graph: () => zF,
      alg: () => bF
    });
    var ZF = Object.defineProperty,
      pF = (FF, LF) => {
        for (var yF in LF) ZF(FF, yF, {
          get: LF[yF],
          enumerable: !0
        })
      },
      uF = class {
        constructor(FF) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, FF && (this._isDirected = !("directed" in FF) || FF.directed, this._isMultigraph = "multigraph" in FF && FF.multigraph, this._isCompound = "compound" in FF && FF.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(FF) {
          return this._label = FF, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(FF) {
          return this._defaultNodeLabelFn = "function" != typeof FF ? () => FF : FF, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((FF => 0 === Object.keys(this._in[FF]).length))
        }
        sinks() {
          return this.nodes().filter((FF => 0 === Object.keys(this._out[FF]).length))
        }
        setNodes(FF, LF) {
          return FF.forEach((FF => {
            void 0 !== LF ? this.setNode(FF, LF) : this.setNode(FF)
          })), this
        }
        setNode(FF, LF) {
          return FF in this._nodes ? (arguments.length > 1 && (this._nodes[FF] = LF), this) : (this._nodes[FF] = arguments.length > 1 ? LF : this._defaultNodeLabelFn(FF), this._isCompound && (this._parent[FF] = "\0", this._children[FF] = {}, this._children["\0"][FF] = !0), this._in[FF] = {}, this._preds[FF] = {}, this._out[FF] = {}, this._sucs[FF] = {}, ++this._nodeCount, this)
        }
        node(FF) {
          return this._nodes[FF]
        }
        hasNode(FF) {
          return FF in this._nodes
        }
        removeNode(FF) {
          if (FF in this._nodes) {
            let LF = FF => this.removeEdge(this._edgeObjs[FF]);
            delete this._nodes[FF], this._isCompound && (this._removeFromParentsChildList(FF), delete this._parent[FF], this.children(FF).forEach((FF => {
              this.setParent(FF)
            })), delete this._children[FF]), Object.keys(this._in[FF]).forEach(LF), delete this._in[FF], delete this._preds[FF], Object.keys(this._out[FF]).forEach(LF), delete this._out[FF], delete this._sucs[FF], --this._nodeCount
          }
          return this
        }
        setParent(FF, LF) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === LF) LF = "\0";
          else {
            for (let yF = LF += ""; void 0 !== yF; yF = this.parent(yF))
              if (yF === FF) throw new Error("Setting " + LF + " as parent of " + FF + " would create a cycle");
            this.setNode(LF)
          }
          return this.setNode(FF), this._removeFromParentsChildList(FF), this._parent[FF] = LF, this._children[LF][FF] = !0, this
        }
        parent(FF) {
          if (this._isCompound) {
            let LF = this._parent[FF];
            if ("\0" !== LF) return LF
          }
        }
        children() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let LF = this._children[FF];
            if (LF) return Object.keys(LF)
          } else {
            if ("\0" === FF) return this.nodes();
            if (this.hasNode(FF)) return []
          }
          return []
        }
        predecessors(FF) {
          let LF = this._preds[FF];
          if (LF) return Object.keys(LF)
        }
        successors(FF) {
          let LF = this._sucs[FF];
          if (LF) return Object.keys(LF)
        }
        neighbors(FF) {
          let LF = this.predecessors(FF);
          if (LF) {
            let yF = new Set(LF),
              EF = this.successors(FF);
            if (EF)
              for (let FF of EF) yF.add(FF);
            return Array.from(yF.values())
          }
        }
        isLeaf(FF) {
          var LF;
          let yF;
          return yF = this.isDirected() ? this.successors(FF) : this.neighbors(FF), 0 === (null != (LF = null == yF ? void 0 : yF.length) ? LF : 0)
        }
        filterNodes(FF) {
          let LF = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          LF.setGraph(this.graph()), Object.entries(this._nodes).forEach((yF => {
            let [EF, VF] = yF;
            FF(EF) && LF.setNode(EF, VF)
          })), Object.values(this._edgeObjs).forEach((FF => {
            LF.hasNode(FF.v) && LF.hasNode(FF.w) && LF.setEdge(FF, this.edge(FF))
          }));
          let yF = {},
            EF = FF => {
              let VF = this.parent(FF);
              return !VF || LF.hasNode(VF) ? (yF[FF] = VF, VF) : VF in yF ? yF[VF] : EF(VF)
            };
          return this._isCompound && LF.nodes().forEach((FF => LF.setParent(FF, EF(FF)))), LF
        }
        setDefaultEdgeLabel(FF) {
          return this._defaultEdgeLabelFn = "function" != typeof FF ? () => FF : FF, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(FF, LF) {
          return FF.reduce(((FF, yF) => (void 0 !== LF ? this.setEdge(FF, yF, LF) : this.setEdge(FF, yF), yF))), this
        }
        setEdge(FF, LF, yF, EF) {
          let VF, UF, ZF, pF, uF = !1;
          "object" == typeof FF && null !== FF && "v" in FF ? (VF = FF.v, UF = FF.w, ZF = FF.name, 2 === arguments.length && (pF = LF, uF = !0)) : (VF = FF, UF = LF, ZF = EF, arguments.length > 2 && (pF = yF, uF = !0)), VF = "" + VF, UF = "" + UF, void 0 !== ZF && (ZF = "" + ZF);
          let NF = rF(this._isDirected, VF, UF, ZF);
          if (NF in this._edgeLabels) return uF && (this._edgeLabels[NF] = pF), this;
          if (void 0 !== ZF && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(VF), this.setNode(UF), this._edgeLabels[NF] = uF ? pF : this._defaultEdgeLabelFn(VF, UF, ZF);
          let AF = function(FF, LF, yF, EF) {
            let VF = "" + LF,
              UF = "" + yF;
            if (!FF && VF > UF) {
              let FF = VF;
              VF = UF, UF = FF
            }
            let ZF = {
              v: VF,
              w: UF
            };
            return EF && (ZF.name = EF), ZF
          }(this._isDirected, VF, UF, ZF);
          return VF = AF.v, UF = AF.w, Object.freeze(AF), this._edgeObjs[NF] = AF, HF(this._preds[UF], VF), HF(this._sucs[VF], UF), this._in[UF][NF] = AF, this._out[VF][NF] = AF, this._edgeCount++, this
        }
        edge(FF, LF, yF) {
          let EF = 1 === arguments.length ? AF(this._isDirected, FF) : rF(this._isDirected, FF, LF, yF);
          return this._edgeLabels[EF]
        }
        edgeAsObj(FF, LF, yF) {
          let EF = 1 === arguments.length ? this.edge(FF) : this.edge(FF, LF, yF);
          return "object" != typeof EF || null === EF ? {
            label: EF
          } : EF
        }
        hasEdge(FF, LF, yF) {
          return (1 === arguments.length ? AF(this._isDirected, FF) : rF(this._isDirected, FF, LF, yF)) in this._edgeLabels
        }
        removeEdge(FF, LF, yF) {
          let EF = 1 === arguments.length ? AF(this._isDirected, FF) : rF(this._isDirected, FF, LF, yF),
            VF = this._edgeObjs[EF];
          if (VF) {
            let FF = VF.v,
              LF = VF.w;
            delete this._edgeLabels[EF], delete this._edgeObjs[EF], NF(this._preds[LF], FF), NF(this._sucs[FF], LF), delete this._in[LF][EF], delete this._out[FF][EF], this._edgeCount--
          }
          return this
        }
        inEdges(FF, LF) {
          return this.isDirected() ? this.filterEdges(this._in[FF], FF, LF) : this.nodeEdges(FF, LF)
        }
        outEdges(FF, LF) {
          return this.isDirected() ? this.filterEdges(this._out[FF], FF, LF) : this.nodeEdges(FF, LF)
        }
        nodeEdges(FF, LF) {
          if (FF in this._nodes) return this.filterEdges({
            ...this._in[FF],
            ...this._out[FF]
          }, FF, LF)
        }
        _removeFromParentsChildList(FF) {
          delete this._children[this._parent[FF]][FF]
        }
        filterEdges(FF, LF, yF) {
          if (!FF) return;
          let EF = Object.values(FF);
          return yF ? EF.filter((FF => FF.v === LF && FF.w === yF || FF.v === yF && FF.w === LF)) : EF
        }
      };

    function HF(FF, LF) {
      FF[LF] ? FF[LF]++ : FF[LF] = 1
    }

    function NF(FF, LF) {
      void 0 !== FF[LF] && !--FF[LF] && delete FF[LF]
    }

    function rF(FF, LF, yF, EF) {
      let VF = "" + LF,
        UF = "" + yF;
      if (!FF && VF > UF) {
        let FF = VF;
        VF = UF, UF = FF
      }
      return VF + "\x01" + UF + "\x01" + (void 0 === EF ? "\0" : EF)
    }

    function AF(FF, LF) {
      return rF(FF, LF.v, LF.w, LF.name)
    }

    function CF(FF) {
      let LF = {
          options: {
            directed: FF.isDirected(),
            multigraph: FF.isMultigraph(),
            compound: FF.isCompound()
          },
          nodes: JF(FF),
          edges: GF(FF)
        },
        yF = FF.graph();
      return void 0 !== yF && (LF.value = structuredClone(yF)), LF
    }

    function JF(FF) {
      return FF.nodes().map((LF => {
        let yF = FF.node(LF),
          EF = FF.parent(LF),
          VF = {
            v: LF
          };
        return void 0 !== yF && (VF.value = yF), void 0 !== EF && (VF.parent = EF), VF
      }))
    }

    function GF(FF) {
      return FF.edges().map((LF => {
        let yF = FF.edge(LF),
          EF = {
            v: LF.v,
            w: LF.w
          };
        return void 0 !== LF.name && (EF.name = LF.name), void 0 !== yF && (EF.value = yF), EF
      }))
    }

    function eF(FF) {
      let LF = new uF(FF.options);
      return void 0 !== FF.value && LF.setGraph(FF.value), FF.nodes.forEach((FF => {
        LF.setNode(FF.v, FF.value), FF.parent && LF.setParent(FF.v, FF.parent)
      })), FF.edges.forEach((FF => {
        LF.setEdge({
          v: FF.v,
          w: FF.w,
          name: FF.name
        }, FF.value)
      })), LF
    }
    pF({}, {
      read: () => eF,
      write: () => CF
    });
    var bF = {};
    pF(bF, {
      CycleException: () => kF,
      bellmanFord: () => QF,
      components: () => MF,
      dijkstra: () => RF,
      dijkstraAll: () => qF,
      findCycles: () => fF,
      floydWarshall: () => XF,
      isAcyclic: () => nF,
      postorder: () => KF,
      preorder: () => cF,
      prim: () => mF,
      shortestPaths: () => hF,
      tarjan: () => gF,
      topsort: () => PF
    });
    var vF = () => 1;

    function QF(FF, LF, yF, EF) {
      return function(FF, LF, yF, EF) {
        let VF, UF = {},
          ZF = 0,
          pF = FF.nodes(),
          uF = function(FF) {
            let LF = UF[FF.v],
              EF = UF[FF.w];
            if (!LF || !EF) return;
            let ZF = yF(FF);
            LF.distance + ZF < EF.distance && (UF[FF.w] = {
              distance: LF.distance + ZF,
              predecessor: FF.v
            }, VF = !0)
          },
          HF = function() {
            pF.forEach((function(FF) {
              EF(FF).forEach((function(LF) {
                let yF = LF.v === FF ? LF.v : LF.w,
                  EF = yF === LF.v ? LF.w : LF.v;
                uF({
                  v: yF,
                  w: EF
                })
              }))
            }))
          };
        pF.forEach((function(FF) {
          let yF = FF === LF ? 0 : Number.POSITIVE_INFINITY;
          UF[FF] = {
            distance: yF,
            predecessor: ""
          }
        }));
        let NF = pF.length;
        for (let rF = 1; rF < NF && (VF = !1, ZF++, HF(), VF); rF++);
        if (ZF === NF - 1 && (VF = !1, HF(), VF)) throw new Error("The graph contains a negative weight cycle");
        return UF
      }(FF, String(LF), yF || vF, EF || function(LF) {
        var yF;
        return null != (yF = FF.outEdges(LF)) ? yF : []
      })
    }

    function MF(FF) {
      let LF, yF = {},
        EF = [];

      function VF(EF) {
        var UF, ZF;
        EF in yF || (yF[EF] = !0, LF.push(EF), null == (UF = FF.successors(EF)) || UF.forEach(VF), null == (ZF = FF.predecessors(EF)) || ZF.forEach(VF))
      }
      return FF.nodes().forEach((function(FF) {
        LF = [], VF(FF), LF.length && EF.push(LF)
      })), EF
    }
    var wF = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((FF => FF.key))
        }
        has(FF) {
          return FF in this._keyIndices
        }
        priority(FF) {
          let LF = this._keyIndices[FF];
          if (void 0 !== LF) return this._arr[LF].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(FF, LF) {
          let yF = this._keyIndices,
            EF = String(FF);
          if (!(EF in yF)) {
            let FF = this._arr,
              VF = FF.length;
            return yF[EF] = VF, FF.push({
              key: EF,
              priority: LF
            }), this._decrease(VF), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let FF = this._arr.pop();
          return delete this._keyIndices[FF.key], this._heapify(0), FF.key
        }
        decrease(FF, LF) {
          let yF = this._keyIndices[FF];
          if (void 0 === yF) throw new Error(`Key not found: ${FF}`);
          let EF = this._arr[yF].priority;
          if (LF > EF) throw new Error(`New priority is greater than current priority. Key: ${FF} Old: ${EF} New: ${LF}`);
          this._arr[yF].priority = LF, this._decrease(yF)
        }
        _heapify(FF) {
          let LF = this._arr,
            yF = 2 * FF,
            EF = yF + 1,
            VF = FF;
          yF < LF.length && (VF = LF[yF].priority < LF[VF].priority ? yF : VF, EF < LF.length && (VF = LF[EF].priority < LF[VF].priority ? EF : VF), VF !== FF && (this._swap(FF, VF), this._heapify(VF)))
        }
        _decrease(FF) {
          let LF, yF = this._arr,
            EF = yF[FF].priority;
          for (; 0 !== FF && (LF = FF >> 1, !(yF[LF].priority < EF));) this._swap(FF, LF), FF = LF
        }
        _swap(FF, LF) {
          let yF = this._arr,
            EF = this._keyIndices,
            VF = yF[FF],
            UF = yF[LF];
          yF[FF] = UF, yF[LF] = VF, EF[UF.key] = FF, EF[VF.key] = LF
        }
      },
      aF = () => 1;

    function RF(FF, LF, yF, EF) {
      return function(FF, LF, yF, EF) {
        let VF, UF, ZF = {},
          pF = new wF,
          uF = function(FF) {
            let LF = FF.v !== VF ? FF.v : FF.w,
              EF = ZF[LF];
            if (!EF) return;
            let uF = yF(FF),
              HF = UF.distance + uF;
            if (uF < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + FF + " Weight: " + uF);
            HF < EF.distance && (EF.distance = HF, EF.predecessor = VF, pF.decrease(LF, HF))
          };
        for (FF.nodes().forEach((function(FF) {
            let yF = FF === LF ? 0 : Number.POSITIVE_INFINITY;
            ZF[FF] = {
              distance: yF,
              predecessor: ""
            }, pF.add(FF, yF)
          })); pF.size() > 0;) {
          VF = pF.removeMin();
          let FF = ZF[VF];
          if (!FF || FF.distance === Number.POSITIVE_INFINITY) break;
          UF = FF, EF(VF).forEach(uF)
        }
        return ZF
      }(FF, String(LF), yF || aF, EF || function(LF) {
        var yF;
        return null != (yF = FF.outEdges(LF)) ? yF : []
      })
    }

    function qF(FF, LF, yF) {
      return FF.nodes().reduce((function(EF, VF) {
        return EF[VF] = RF(FF, VF, LF, yF), EF
      }), {})
    }

    function gF(FF) {
      let LF = 0,
        yF = [],
        EF = {},
        VF = [];

      function UF(ZF) {
        var pF;
        let uF = EF[ZF] = {
          onStack: !0,
          lowlink: LF,
          index: LF++
        };
        if (yF.push(ZF), null == (pF = FF.successors(ZF)) || pF.forEach((function(FF) {
            if (FF in EF) {
              let LF = EF[FF];
              null != LF && LF.onStack && (uF.lowlink = Math.min(uF.lowlink, LF.index))
            } else {
              UF(FF);
              let LF = EF[FF];
              LF && (uF.lowlink = Math.min(uF.lowlink, LF.lowlink))
            }
          })), uF.lowlink === uF.index) {
          let FF, LF = [];
          do {
            FF = yF.pop();
            let VF = EF[FF];
            VF && (VF.onStack = !1), LF.push(FF)
          } while (ZF !== FF);
          VF.push(LF)
        }
      }
      return FF.nodes().forEach((function(FF) {
        FF in EF || UF(FF)
      })), VF
    }

    function fF(FF) {
      return gF(FF).filter((function(LF) {
        var yF;
        let EF = LF[0];
        return !!EF && (LF.length > 1 || 1 === LF.length && (null != (yF = FF.outEdges(EF, EF)) ? yF : []).length > 0)
      }))
    }
    var tF = () => 1;

    function XF(FF, LF, yF) {
      return function(FF, LF, yF) {
        let EF = {},
          VF = FF.nodes();
        return VF.forEach((function(FF) {
          let UF = {};
          EF[FF] = UF, UF[FF] = {
            distance: 0,
            predecessor: ""
          }, VF.forEach((function(LF) {
            FF !== LF && (UF[LF] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), yF(FF).forEach((function(yF) {
            let EF = yF.v === FF ? yF.w : yF.v,
              VF = LF(yF);
            UF[EF] = {
              distance: VF,
              predecessor: FF
            }
          }))
        })), VF.forEach((function(FF) {
          let LF = EF[FF];
          LF && VF.forEach((function(yF) {
            let UF = EF[yF];
            UF && VF.forEach((function(yF) {
              let EF = UF[FF],
                VF = LF[yF],
                ZF = UF[yF];
              if (EF && VF && ZF) {
                let FF = EF.distance + VF.distance;
                FF < ZF.distance && (ZF.distance = FF, ZF.predecessor = VF.predecessor)
              }
            }))
          }))
        })), EF
      }(FF, LF || tF, yF || function(LF) {
        var yF;
        return null != (yF = FF.outEdges(LF)) ? yF : []
      })
    }
    var kF = class extends Error {
      constructor(FF) {
        super(FF), this.name = "CycleException"
      }
    };

    function PF(FF) {
      let LF = {},
        yF = {},
        EF = [];
      if (FF.sinks().forEach((function VF(UF) {
          var ZF;
          if (UF in yF) throw new kF;
          UF in LF || (yF[UF] = !0, LF[UF] = !0, null == (ZF = FF.predecessors(UF)) || ZF.forEach(VF), delete yF[UF], EF.push(UF))
        })), Object.keys(LF).length !== FF.nodeCount()) throw new kF;
      return EF
    }

    function nF(FF) {
      try {
        PF(FF)
      } catch (LF) {
        if (LF instanceof kF) return !1;
        throw LF
      }
      return !0
    }

    function IF(FF, LF, yF, EF, VF) {
      Array.isArray(LF) || (LF = [LF]);
      let UF = LF => {
          var yF;
          return null != (yF = FF.isDirected() ? FF.successors(LF) : FF.neighbors(LF)) ? yF : []
        },
        ZF = {};
      return LF.forEach((function(LF) {
        if (!FF.hasNode(LF)) throw new Error("Graph does not have node: " + LF);
        VF = DF(FF, LF, "post" === yF, ZF, UF, EF, VF)
      })), VF
    }

    function DF(FF, LF, yF, EF, VF, UF, ZF) {
      return LF in EF || (EF[LF] = !0, yF || (ZF = UF(ZF, LF)), VF(LF).forEach((function(LF) {
        ZF = DF(FF, LF, yF, EF, VF, UF, ZF)
      })), yF && (ZF = UF(ZF, LF))), ZF
    }

    function WF(FF, LF, yF) {
      return IF(FF, LF, yF, (function(FF, LF) {
        return FF.push(LF), FF
      }), [])
    }

    function KF(FF, LF) {
      return WF(FF, LF, "post")
    }

    function cF(FF, LF) {
      return WF(FF, LF, "pre")
    }

    function mF(FF, LF) {
      var yF;
      let EF, VF = new uF,
        UF = {},
        ZF = new wF;

      function pF(FF) {
        let yF = FF.v === EF ? FF.w : FF.v,
          VF = ZF.priority(yF);
        if (void 0 !== VF) {
          let pF = LF(FF);
          pF < VF && (UF[yF] = EF, ZF.decrease(yF, pF))
        }
      }
      if (0 === FF.nodeCount()) return VF;
      FF.nodes().forEach((function(FF) {
        ZF.add(FF, Number.POSITIVE_INFINITY), VF.setNode(FF)
      }));
      let HF = FF.nodes()[0];
      void 0 !== HF && ZF.decrease(HF, 0);
      let NF = !1;
      for (; ZF.size() > 0;) {
        if (EF = ZF.removeMin(), EF in UF) VF.setEdge(EF, UF[EF]);
        else {
          if (NF) throw new Error("Input graph is not connected: " + FF);
          NF = !0
        }
        null == (yF = FF.nodeEdges(EF)) || yF.forEach(pF)
      }
      return VF
    }

    function hF(FF, LF, yF, EF) {
      return function(FF, LF, yF, EF) {
        if (void 0 === yF) return RF(FF, LF, yF, EF);
        let VF = !1,
          UF = FF.nodes();
        for (let ZF = 0; ZF < UF.length; ZF++) {
          let pF = UF[ZF];
          if (void 0 === pF) continue;
          let uF = EF(pF);
          for (let FF = 0; FF < uF.length; FF++) {
            let LF = uF[FF];
            if (!LF) continue;
            let EF = LF.v === pF ? LF.v : LF.w;
            yF({
              v: EF,
              w: EF === LF.v ? LF.w : LF.v
            }) < 0 && (VF = !0)
          }
          if (VF) return QF(FF, LF, yF, EF)
        }
        return RF(FF, LF, yF, EF)
      }(FF, LF, yF, null != EF ? EF : LF => {
        var yF;
        return null != (yF = FF.outEdges(LF)) ? yF : []
      })
    }
    var zF = uF;

    function BF(FF, LF, yF, EF) {
      let VF = EF;
      for (; FF.hasNode(VF);) VF = dF(EF);
      return yF.dummy = LF, FF.setNode(VF, yF), VF
    }

    function oF(FF) {
      let LF = new zF({
        multigraph: FF.isMultigraph()
      }).setGraph(FF.graph());
      return FF.nodes().forEach((yF => {
        FF.children(yF).length || LF.setNode(yF, FF.node(yF))
      })), FF.edges().forEach((yF => {
        LF.setEdge(yF, FF.edge(yF))
      })), LF
    }

    function sF(FF, LF) {
      let yF, EF, VF = FF.x,
        UF = FF.y,
        ZF = LF.x - VF,
        pF = LF.y - UF,
        uF = FF.width / 2,
        HF = FF.height / 2;
      if (!ZF && !pF) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(pF) * uF > Math.abs(ZF) * HF ? (pF < 0 && (HF = -HF), yF = HF * ZF / pF, EF = HF) : (ZF < 0 && (uF = -uF), yF = uF, EF = uF * pF / ZF), {
        x: VF + yF,
        y: UF + EF
      }
    }

    function SF(FF) {
      let LF = FL(YF(FF) + 1).map((() => []));
      return FF.nodes().forEach((yF => {
        let EF = FF.node(yF),
          VF = EF.rank;
        void 0 !== VF && (LF[VF] || (LF[VF] = []), LF[VF][EF.order] = yF)
      })), LF
    }

    function lF(FF, LF, yF, EF) {
      let VF = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (VF.rank = yF, VF.order = EF), BF(FF, "border", VF, LF)
    }
    var OF = 65535;

    function jF(FF, LF) {
      if (LF.length > OF) {
        let yF = function(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OF,
            yF = [];
          for (let EF = 0; EF < FF.length; EF += LF) {
            let VF = FF.slice(EF, EF + LF);
            yF.push(VF)
          }
          return yF
        }(LF);
        return FF(...yF.map((LF => FF(...LF))))
      }
      return FF(...LF)
    }

    function YF(FF) {
      let LF = FF.nodes().map((LF => {
        let yF = FF.node(LF).rank;
        return void 0 === yF ? Number.MIN_VALUE : yF
      }));
      return jF(Math.max, LF)
    }

    function xF(FF, LF) {
      let yF = Date.now();
      try {
        return LF()
      } finally {
        console.log(FF + " time: " + (Date.now() - yF) + "ms")
      }
    }

    function TF(FF, LF) {
      return LF()
    }
    var iF = 0;

    function dF(FF) {
      return FF + "" + ++iF
    }

    function FL(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == LF && (LF = FF, FF = 0);
      let EF = FF => FF < LF;
      yF < 0 && (EF = FF => LF < FF);
      let VF = [];
      for (let UF = FF; EF(UF); UF += yF) VF.push(UF);
      return VF
    }

    function LL(FF, LF) {
      let yF = {};
      for (let EF of LF) void 0 !== FF[EF] && (yF[EF] = FF[EF]);
      return yF
    }

    function yL(FF, LF) {
      let yF;
      return yF = "string" == typeof LF ? FF => FF[LF] : LF, Object.entries(FF).reduce(((FF, LF) => {
        let [EF, VF] = LF;
        return FF[EF] = yF(VF, EF), FF
      }), {})
    }
    var EL = "\0";

    function VL(FF, LF, yF) {
      var EF, VF, UF, ZF, pF, uF;
      if (!(FF && LF && yF && "edge" === LF.dummy && "edge" === yF.dummy && LF.edgeObj && yF.edgeObj && FF[LF.edgeObj.v] && FF[yF.edgeObj.v] && FF[LF.edgeObj.w] && FF[yF.edgeObj.w])) return 0;
      let HF = !0;
      LF.edgeObj.w === yF.edgeObj.w && (HF = !1);
      let NF = HF ? null != (VF = null == (EF = FF[LF.edgeObj.v]) ? void 0 : EF.rank) ? VF : NaN : null != (ZF = null == (UF = FF[LF.edgeObj.w]) ? void 0 : UF.rank) ? ZF : NaN,
        rF = Object.entries(FF).find((FF => {
          var yF, EF;
          return (null == (yF = FF[1].edgeObj) ? void 0 : yF.v) === LF.edgeObj.v && (null == (EF = FF[1].edgeObj) ? void 0 : EF.w) === LF.edgeObj.w && FF[1].rank === NF
        })),
        AF = Object.entries(FF).find((FF => {
          var LF, EF;
          return (null == (LF = FF[1].edgeObj) ? void 0 : LF.v) === yF.edgeObj.v && (null == (EF = FF[1].edgeObj) ? void 0 : EF.w) === yF.edgeObj.w && FF[1].rank === NF
        }));
      if (!rF || !AF) return 0;
      let CF = null != (pF = rF[1].order) ? pF : NaN,
        JF = null != (uF = AF[1].order) ? uF : NaN;
      return isNaN(CF - JF) ? 0 : CF - JF
    }
    var UL = "3.1.1";

    function ZL(FF) {
      FF._prev._next = FF._next, FF._next._prev = FF._prev, delete FF._next, delete FF._prev
    }

    function pL(FF, LF) {
      if ("_next" !== FF && "_prev" !== FF) return LF
    }
    var uL = class {
        constructor() {
          VF(this, "_sentinel");
          let FF = {};
          FF._next = FF._prev = FF, this._sentinel = FF
        }
        dequeue() {
          let FF = this._sentinel,
            LF = FF._prev;
          if (LF !== FF) return ZL(LF), LF
        }
        enqueue(FF) {
          let LF = this._sentinel;
          FF._prev && FF._next && ZL(FF), FF._next = LF._next, LF._next._prev = FF, LF._next = FF, FF._prev = LF
        }
        toString() {
          let FF = [],
            LF = this._sentinel,
            yF = LF._prev;
          for (; yF !== LF;) FF.push(JSON.stringify(yF, pL)), yF = yF._prev;
          return "[" + FF.join(", ") + "]"
        }
      },
      HL = () => 1;

    function NL(FF, LF) {
      if (FF.nodeCount() <= 1) return [];
      let yF = function(FF, LF) {
        let yF = new zF,
          EF = 0,
          VF = 0;
        FF.nodes().forEach((FF => {
          yF.setNode(FF, {
            v: FF,
            in: 0,
            out: 0
          })
        })), FF.edges().forEach((FF => {
          let UF = yF.edge(FF.v, FF.w) || 0,
            ZF = LF(FF),
            pF = UF + ZF;
          yF.setEdge(FF.v, FF.w, pF);
          let uF = yF.node(FF.v),
            HF = yF.node(FF.w);
          VF = Math.max(VF, uF.out += ZF), EF = Math.max(EF, HF.in += ZF)
        }));
        let UF = function(FF) {
            let LF = [];
            for (let yF = 0; yF < FF; yF++) LF.push(yF);
            return LF
          }(VF + EF + 3).map((() => new uL)),
          ZF = EF + 1;
        return yF.nodes().forEach((FF => {
          AL(UF, ZF, yF.node(FF))
        })), {
          graph: yF,
          buckets: UF,
          zeroIdx: ZF
        }
      }(FF, LF || HL);
      return function(FF, LF, yF) {
        var EF;
        let VF, UF = [],
          ZF = LF[LF.length - 1],
          pF = LF[0];
        for (; FF.nodeCount();) {
          for (; VF = pF.dequeue();) rL(FF, LF, yF, VF);
          for (; VF = ZF.dequeue();) rL(FF, LF, yF, VF);
          if (FF.nodeCount())
            for (let ZF = LF.length - 2; ZF > 0; --ZF)
              if (VF = null == (EF = LF[ZF]) ? void 0 : EF.dequeue(), VF) {
                UF = UF.concat(rL(FF, LF, yF, VF, !0) || []);
                break
              }
        }
        return UF
      }(yF.graph, yF.buckets, yF.zeroIdx).flatMap((LF => FF.outEdges(LF.v, LF.w) || []))
    }

    function rL(FF, LF, yF, EF, VF) {
      let UF = [],
        ZF = VF ? UF : void 0;
      return (FF.inEdges(EF.v) || []).forEach((EF => {
        let ZF = FF.edge(EF),
          pF = FF.node(EF.v);
        VF && UF.push({
          v: EF.v,
          w: EF.w
        }), pF.out -= ZF, AL(LF, yF, pF)
      })), (FF.outEdges(EF.v) || []).forEach((EF => {
        let VF = FF.edge(EF),
          UF = EF.w,
          ZF = FF.node(UF);
        ZF.in -= VF, AL(LF, yF, ZF)
      })), FF.removeNode(EF.v), ZF
    }

    function AL(FF, LF, yF) {
      var EF, VF, UF;
      yF.out ? yF.in ? null == (UF = FF[yF.out - yF.in + LF]) || UF.enqueue(yF) : null == (VF = FF[FF.length - 1]) || VF.enqueue(yF) : null == (EF = FF[0]) || EF.enqueue(yF)
    }

    function CL(FF, LF) {
      var yF;
      ("greedy" === FF.graph().acyclicer ? NL(FF, (yF = FF, FF => yF.edge(FF).weight)) : function(FF, LF) {
        let yF = [],
          EF = {},
          VF = {};

        function UF(LF) {
          Object.hasOwn(VF, LF) || (VF[LF] = !0, EF[LF] = !0, FF.outEdges(LF).forEach((FF => {
            Object.hasOwn(EF, FF.w) ? yF.push(FF) : UF(FF.w)
          })), delete EF[LF])
        }

        function ZF(UF) {
          var pF;
          Object.hasOwn(VF, UF) || (VF[UF] = !0, EF[UF] = !0, null == (pF = FF.outEdges(UF)) || pF.forEach((VF => {
            var pF, uF;
            Object.hasOwn(EF, VF.w) || (null == (pF = LF.node(UF)) ? void 0 : pF.rank) > (null == (uF = LF.node(VF.w)) ? void 0 : uF.rank) && function(FF, LF, yF) {
              let EF = new Set;

              function VF(LF) {
                var UF;
                if (FF.sources().includes(LF)) return !0;
                EF.add(LF);
                for (let ZF of null != (UF = FF.inEdges(LF)) ? UF : [])
                  if ((ZF.v !== yF.v || ZF.w !== yF.w) && !EF.has(ZF.v) && VF(ZF.v)) return !0;
                return !1
              }
              return VF(LF)
            }(FF, VF.w, VF) ? yF.push(VF) : ZF(VF.w)
          })), delete EF[UF])
        }
        let pF = UF;
        return LF && "function" == typeof LF.node && (pF = ZF), FF.sources().forEach(pF), FF.nodes().forEach(pF), yF
      }(FF, null != LF ? LF : null)).forEach((LF => {
        let yF = FF.edge(LF);
        FF.removeEdge(LF), yF.forwardName = LF.name, yF.reversed = !0, FF.setEdge(LF.w, LF.v, yF, dF("rev"))
      }))
    }

    function JL(FF) {
      FF.graph().dummyChains = [], FF.edges().forEach((LF => function(FF, LF) {
        let yF, EF, VF, UF = LF.v,
          ZF = FF.node(UF).rank,
          pF = LF.w,
          uF = FF.node(pF).rank,
          HF = LF.name,
          NF = FF.edge(LF),
          rF = NF.labelRank;
        if (uF === ZF + 1) return;
        for (FF.removeEdge(LF), VF = 0, ++ZF; ZF < uF; ++VF, ++ZF) NF.points = [], EF = {
          width: 0,
          height: 0,
          edgeLabel: NF,
          edgeObj: LF,
          rank: ZF
        }, yF = BF(FF, "edge", EF, "_d"), ZF === rF && (EF.width = NF.width, EF.height = NF.height, EF.dummy = "edge-label", EF.labelpos = NF.labelpos), FF.setEdge(UF, yF, {
          weight: NF.weight
        }, HF), 0 === VF && FF.graph().dummyChains.push(yF), UF = yF;
        FF.setEdge(UF, pF, {
          weight: NF.weight
        }, HF)
      }(FF, LF)))
    }

    function GL(FF) {
      let LF = {};
      FF.sources().forEach((function yF(EF) {
        let VF = FF.node(EF);
        if (Object.hasOwn(LF, EF)) return VF.rank;
        LF[EF] = !0;
        let UF = FF.outEdges(EF),
          ZF = UF ? UF.map((LF => null == LF ? Number.POSITIVE_INFINITY : yF(LF.w) - FF.edge(LF).minlen)) : [],
          pF = jF(Math.min, ZF);
        return pF === Number.POSITIVE_INFINITY && (pF = 0), VF.rank = pF
      }))
    }

    function eL(FF, LF) {
      return FF.node(LF.w).rank - FF.node(LF.v).rank - FF.edge(LF).minlen
    }
    var bL = function(FF) {
      let LF = new zF({
          directed: !1
        }),
        yF = FF.nodes();
      if (0 === yF.length) throw new Error("Graph must have at least one node");
      let EF, VF, UF = yF[0],
        ZF = FF.nodeCount();
      for (LF.setNode(UF, {}); vL(LF, FF) < ZF && (EF = QL(LF, FF), EF);) VF = LF.hasNode(EF.v) ? eL(FF, EF) : -eL(FF, EF), ML(LF, FF, VF);
      return LF
    };

    function vL(FF, LF) {
      return FF.nodes().forEach((function yF(EF) {
        let VF = LF.nodeEdges(EF);
        VF && VF.forEach((VF => {
          let UF = VF.v,
            ZF = EF === UF ? VF.w : UF;
          !FF.hasNode(ZF) && !eL(LF, VF) && (FF.setNode(ZF, {}), FF.setEdge(EF, ZF, {}), yF(ZF))
        }))
      })), FF.nodeCount()
    }

    function QL(FF, LF) {
      return LF.edges().reduce(((yF, EF) => {
        let VF = Number.POSITIVE_INFINITY;
        return FF.hasNode(EF.v) !== FF.hasNode(EF.w) && (VF = eL(LF, EF)), VF < yF[0] ? [VF, EF] : yF
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function ML(FF, LF, yF) {
      FF.nodes().forEach((FF => LF.node(FF).rank += yF))
    }
    var {
      preorder: wL,
      postorder: aL
    } = bF, RL = qL;

    function qL(FF) {
      FF = function(FF) {
        let LF = (new zF).setGraph(FF.graph());
        return FF.nodes().forEach((yF => LF.setNode(yF, FF.node(yF)))), FF.edges().forEach((yF => {
          let EF = LF.edge(yF.v, yF.w) || {
              weight: 0,
              minlen: 1
            },
            VF = FF.edge(yF);
          LF.setEdge(yF.v, yF.w, {
            weight: EF.weight + VF.weight,
            minlen: Math.max(EF.minlen, VF.minlen)
          })
        })), LF
      }(FF), GL(FF);
      let LF, yF, EF = bL(FF);
      for (tL(EF), gL(EF, FF); LF = kL(EF);) yF = PL(EF, FF, LF), nL(EF, FF, LF, yF)
    }

    function gL(FF, LF) {
      let yF = aL(FF, FF.nodes());
      yF = yF.slice(0, yF.length - 1), yF.forEach((yF => function(FF, LF, yF) {
        let EF = FF.node(yF).parent,
          VF = FF.edge(yF, EF);
        VF.cutvalue = fL(FF, LF, yF)
      }(FF, LF, yF)))
    }

    function fL(FF, LF, yF) {
      let EF = FF.node(yF).parent,
        VF = !0,
        UF = LF.edge(yF, EF),
        ZF = 0;
      UF || (VF = !1, UF = LF.edge(EF, yF)), ZF = UF.weight;
      let pF = LF.nodeEdges(yF);
      return pF && pF.forEach((UF => {
        let pF = UF.v === yF,
          uF = pF ? UF.w : UF.v;
        if (uF !== EF) {
          let EF = pF === VF,
            HF = LF.edge(UF).weight;
          if (ZF += EF ? HF : -HF, function(FF, LF, yF) {
              return FF.hasEdge(LF, yF)
            }(FF, yF, uF)) {
            let LF = FF.edge(yF, uF).cutvalue;
            ZF += EF ? -LF : LF
          }
        }
      })), ZF
    }

    function tL(FF, LF) {
      arguments.length < 2 && (LF = FF.nodes()[0]), XL(FF, {}, 1, LF)
    }

    function XL(FF, LF, yF, EF, VF) {
      let UF = yF,
        ZF = FF.node(EF);
      LF[EF] = !0;
      let pF = FF.neighbors(EF);
      return pF && pF.forEach((VF => {
        Object.hasOwn(LF, VF) || (yF = XL(FF, LF, yF, VF, EF))
      })), ZF.low = UF, ZF.lim = yF++, VF ? ZF.parent = VF : delete ZF.parent, yF
    }

    function kL(FF) {
      return FF.edges().find((LF => FF.edge(LF).cutvalue < 0))
    }

    function PL(FF, LF, yF) {
      let EF = yF.v,
        VF = yF.w;
      LF.hasEdge(EF, VF) || (EF = yF.w, VF = yF.v);
      let UF = FF.node(EF),
        ZF = FF.node(VF),
        pF = UF,
        uF = !1;
      return UF.lim > ZF.lim && (pF = ZF, uF = !0), LF.edges().filter((LF => uF === IL(FF, FF.node(LF.v), pF) && uF !== IL(FF, FF.node(LF.w), pF))).reduce(((FF, yF) => eL(LF, yF) < eL(LF, FF) ? yF : FF))
    }

    function nL(FF, LF, yF, EF) {
      let VF = yF.v,
        UF = yF.w;
      FF.removeEdge(VF, UF), FF.setEdge(EF.v, EF.w, {}), tL(FF), gL(FF, LF),
        function(FF, LF) {
          let yF = FF.nodes().find((LF => !FF.node(LF).parent));
          if (!yF) return;
          let EF = wL(FF, [yF]);
          EF = EF.slice(1), EF.forEach((yF => {
            let EF = FF.node(yF).parent,
              VF = LF.edge(yF, EF),
              UF = !1;
            VF || (VF = LF.edge(EF, yF), UF = !0), LF.node(yF).rank = LF.node(EF).rank + (UF ? VF.minlen : -VF.minlen)
          }))
        }(FF, LF)
    }

    function IL(FF, LF, yF) {
      return yF.low <= LF.lim && LF.lim <= yF.lim
    }
    qL.initLowLimValues = tL, qL.initCutValues = gL, qL.calcCutValue = fL, qL.leaveEdge = kL, qL.enterEdge = PL, qL.exchangeEdges = nL;
    var DL = function(FF) {
      let LF = FF.graph().ranker;
      if ("function" == typeof LF) return LF(FF);
      switch (LF) {
        case "network-simplex":
        default:
          KL(FF);
          break;
        case "tight-tree":
          ! function(FF) {
            GL(FF), bL(FF)
          }(FF);
          break;
        case "longest-path":
          WL(FF);
        case "none":
      }
    };
    var WL = GL;

    function KL(FF) {
      RL(FF)
    }
    var cL = function(FF) {
      let LF = function(FF) {
          let LF = {},
            yF = 0;

          function EF(VF) {
            let UF = yF;
            FF.children(VF).forEach(EF), LF[VF] = {
              low: UF,
              lim: yF++
            }
          }
          return FF.children(EL).forEach(EF), LF
        }(FF),
        yF = FF.graph();
      if (!Array.isArray(yF.dummyChains)) return;
      yF.dummyChains.forEach((yF => {
        let EF = FF.node(yF),
          VF = EF.edgeObj,
          UF = function(FF, LF, yF, EF) {
            let VF, UF = [],
              ZF = [],
              pF = Math.min(LF[yF].low, LF[EF].low),
              uF = Math.max(LF[yF].lim, LF[EF].lim);
            VF = yF;
            do {
              VF = FF.parent(VF), UF.push(VF)
            } while (VF && (LF[VF].low > pF || uF > LF[VF].lim));
            let HF = VF,
              NF = EF;
            for (;
              (NF = FF.parent(NF)) !== HF;) ZF.push(NF);
            return {
              path: UF.concat(ZF.reverse()),
              lca: HF
            }
          }(FF, LF, VF.v, VF.w),
          ZF = UF.path,
          pF = UF.lca,
          uF = 0,
          HF = ZF[uF],
          NF = !0;
        for (; yF !== VF.w;) {
          if (EF = FF.node(yF), NF) {
            for (;
              (HF = ZF[uF]) !== pF && FF.node(HF).maxRank < EF.rank;) uF++;
            HF === pF && (NF = !1)
          }
          if (!NF) {
            for (; uF < ZF.length - 1 && FF.node(ZF[uF + 1]).minRank <= EF.rank;) uF++;
            HF = ZF[uF]
          }
          void 0 !== HF && FF.setParent(yF, HF), yF = FF.successors(yF)[0]
        }
      }))
    };

    function mL(FF) {
      let LF = BF(FF, "root", {}, "_root"),
        yF = function(FF) {
          let LF = {};

          function yF(EF, VF) {
            let UF = FF.children(EF);
            UF && UF.length && UF.forEach((FF => yF(FF, VF + 1))), LF[EF] = VF
          }
          return FF.children(EL).forEach((FF => yF(FF, 1))), LF
        }(FF),
        EF = Object.values(yF),
        VF = jF(Math.max, EF) - 1,
        UF = 2 * VF + 1;
      FF.graph().nestingRoot = LF, FF.edges().forEach((LF => FF.edge(LF).minlen *= UF));
      let ZF = function(FF) {
        return FF.edges().reduce(((LF, yF) => LF + FF.edge(yF).weight), 0)
      }(FF) + 1;
      FF.children(EL).forEach((EF => {
        hL(FF, LF, UF, ZF, VF, yF, EF)
      })), FF.graph().nodeRankFactor = UF
    }

    function hL(FF, LF, yF, EF, VF, UF, ZF) {
      var pF;
      let uF = FF.children(ZF);
      if (!uF.length) return void(ZF !== LF && FF.setEdge(LF, ZF, {
        weight: 0,
        minlen: yF
      }));
      let HF = lF(FF, "_bt"),
        NF = lF(FF, "_bb"),
        rF = FF.node(ZF);
      FF.setParent(HF, ZF), rF.borderTop = HF, FF.setParent(NF, ZF), rF.borderBottom = NF, uF.forEach((pF => {
        var uF;
        hL(FF, LF, yF, EF, VF, UF, pF);
        let rF = FF.node(pF),
          AF = rF.borderTop ? rF.borderTop : pF,
          CF = rF.borderBottom ? rF.borderBottom : pF,
          JF = rF.borderTop ? EF : 2 * EF,
          GF = AF !== CF ? 1 : VF - (null != (uF = UF[ZF]) ? uF : 0) + 1;
        FF.setEdge(HF, AF, {
          weight: JF,
          minlen: GF,
          nestingEdge: !0
        }), FF.setEdge(CF, NF, {
          weight: JF,
          minlen: GF,
          nestingEdge: !0
        })
      })), FF.parent(ZF) || FF.setEdge(LF, HF, {
        weight: 0,
        minlen: VF + (null != (pF = UF[ZF]) ? pF : 0)
      })
    }
    var zL = function(FF) {
      FF.children(EL).forEach((function LF(yF) {
        let EF = FF.children(yF),
          VF = FF.node(yF);
        if (EF.length && EF.forEach(LF), VF && Object.hasOwn(VF, "minRank")) {
          VF.borderLeft = [], VF.borderRight = [];
          for (let LF = VF.minRank, EF = VF.maxRank + 1; LF < EF; ++LF) BL(FF, "borderLeft", "_bl", yF, VF, LF), BL(FF, "borderRight", "_br", yF, VF, LF)
        }
      }))
    };

    function BL(FF, LF, yF, EF, VF, UF) {
      let ZF = {
          width: 0,
          height: 0,
          rank: UF,
          borderType: LF
        },
        pF = VF[LF][UF - 1],
        uF = BF(FF, "border", ZF, yF);
      VF[LF][UF] = uF, FF.setParent(uF, EF), pF && FF.setEdge(pF, uF, {
        weight: 1
      })
    }

    function oL(FF) {
      var LF;
      let yF = null == (LF = FF.graph().rankdir) ? void 0 : LF.toLowerCase();
      ("bt" === yF || "rl" === yF) && function(FF) {
        FF.nodes().forEach((LF => lL(FF.node(LF)))), FF.edges().forEach((LF => {
          var yF;
          let EF = FF.edge(LF);
          null == (yF = EF.points) || yF.forEach(lL), Object.hasOwn(EF, "y") && lL(EF)
        }))
      }(FF), ("lr" === yF || "rl" === yF) && (function(FF) {
        FF.nodes().forEach((LF => OL(FF.node(LF)))), FF.edges().forEach((LF => {
          var yF;
          let EF = FF.edge(LF);
          null == (yF = EF.points) || yF.forEach(OL), Object.hasOwn(EF, "x") && OL(EF)
        }))
      }(FF), sL(FF))
    }

    function sL(FF) {
      FF.nodes().forEach((LF => SL(FF.node(LF)))), FF.edges().forEach((LF => SL(FF.edge(LF))))
    }

    function SL(FF) {
      let LF = FF.width;
      FF.width = FF.height, FF.height = LF
    }

    function lL(FF) {
      FF.y = -FF.y
    }

    function OL(FF) {
      let LF = FF.x;
      FF.x = FF.y, FF.y = LF
    }

    function jL(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        yF = {},
        EF = FF.nodes().filter((LF => !FF.children(LF).length)),
        VF = EF.map((LF => FF.node(LF).rank)),
        UF = FL(jF(Math.max, VF) + 1).map((() => []));
      return EF.sort(((LF, yF) => FF.node(LF).rank - FF.node(yF).rank)).forEach((function EF(VF) {
        if (yF[VF]) return;
        yF[VF] = !0;
        let ZF = FF.node(VF);
        UF[ZF.rank].push(VF);
        let pF = FF.successors(VF);
        pF && [...pF].sort(((yF, EF) => function(yF, EF) {
          let VF = FF.node(yF),
            UF = FF.node(EF);
          return VL(LF, VF, UF)
        }(yF, EF))).forEach(EF)
      })), UF
    }

    function YL(FF, LF) {
      let yF = 0;
      for (let EF = 1; EF < LF.length; ++EF) yF += xL(FF, LF[EF - 1], LF[EF]);
      return yF
    }

    function xL(FF, LF, yF) {
      let EF = function(FF, LF) {
          return FF.reduce(((FF, yF, EF) => (FF[yF] = LF[EF], FF)), {})
        }(yF, yF.map(((FF, LF) => LF))),
        VF = LF.flatMap((LF => {
          let yF = FF.outEdges(LF);
          return yF ? yF.map((LF => ({
            pos: EF[LF.w],
            weight: FF.edge(LF).weight
          }))).sort(((FF, LF) => FF.pos - LF.pos)) : []
        })),
        UF = 1;
      for (; UF < yF.length;) UF <<= 1;
      let ZF = 2 * UF - 1;
      UF -= 1;
      let pF = new Array(ZF).fill(0),
        uF = 0;
      return VF.forEach((FF => {
        let LF = FF.pos + UF;
        pF[LF] += FF.weight;
        let yF = 0;
        for (; LF > 0;) LF % 2 && (yF += pF[LF + 1]), LF = LF - 1 >> 1, pF[LF] += FF.weight;
        uF += FF.weight * yF
      })), uF
    }

    function TL(FF, LF) {
      let yF = {};
      return FF.forEach(((FF, LF) => {
          let EF = {
            indegree: 0,
            in: [],
            out: [],
            vs: [FF.v],
            i: LF
          };
          void 0 !== FF.barycenter && (EF.barycenter = FF.barycenter, EF.weight = FF.weight), yF[FF.v] = EF
        })), LF.edges().forEach((FF => {
          let LF = yF[FF.v],
            EF = yF[FF.w];
          void 0 !== LF && void 0 !== EF && (EF.indegree++, LF.out.push(EF))
        })),
        function(FF) {
          let LF = [];

          function yF(FF) {
            return LF => {
              LF.merged || (void 0 === LF.barycenter || void 0 === FF.barycenter || LF.barycenter >= FF.barycenter) && function(FF, LF) {
                let yF = 0,
                  EF = 0;
                FF.weight && (yF += FF.barycenter * FF.weight, EF += FF.weight), LF.weight && (yF += LF.barycenter * LF.weight, EF += LF.weight), FF.vs = LF.vs.concat(FF.vs), FF.barycenter = yF / EF, FF.weight = EF, FF.i = Math.min(LF.i, FF.i), LF.merged = !0
              }(FF, LF)
            }
          }

          function EF(LF) {
            return yF => {
              yF.in.push(LF), 0 === --yF.indegree && FF.push(yF)
            }
          }
          for (; FF.length;) {
            let VF = FF.pop();
            LF.push(VF), VF.in.reverse().forEach(yF(VF)), VF.out.forEach(EF(VF))
          }
          return LF.filter((FF => !FF.merged)).map((FF => LL(FF, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(yF).filter((FF => !FF.indegree)))
    }

    function iL(FF, LF, yF, EF, VF) {
      let UF = {},
        ZF = null,
        pF = null,
        uF = VF;
      "boolean" == typeof LF ? (uF = LF, UF = {}) : LF && (UF = LF, ZF = null != yF ? yF : null, pF = null != EF ? EF : null);
      let HF = function(FF, LF) {
          let yF = {
            lhs: [],
            rhs: []
          };
          return FF.forEach((FF => {
            LF(FF) ? yF.lhs.push(FF) : yF.rhs.push(FF)
          })), yF
        }(FF, (FF => Object.hasOwn(FF, "barycenter"))),
        NF = HF.lhs,
        rF = HF.rhs.sort(((FF, LF) => LF.i - FF.i)),
        AF = [],
        CF = 0,
        JF = 0,
        GF = 0;
      NF.sort(function(FF, LF, yF) {
        return (EF, VF) => {
          if (EF.barycenter < VF.barycenter) return -1;
          if (EF.barycenter > VF.barycenter) return 1;
          if (FF && ("string" == typeof EF.vs[0] || "string" == typeof VF.vs[0])) {
            let yF = FF.node(EF.vs[0]),
              UF = FF.node(VF.vs[0]),
              ZF = VL(LF, yF, UF);
            if (0 !== ZF) return ZF
          }
          return yF ? VF.i - EF.i : EF.i - VF.i
        }
      }(pF, ZF, !!uF));
      for (let [bF, vF] of Object.entries(UF)) {
        let FF = NF.findIndex((FF => FF.vs[0] === bF));
        NF.splice(FF + 1, 0, vF)
      }
      GF = dL(AF, rF, GF), NF.forEach((FF => {
        GF += FF.vs.length, AF.push(FF.vs), CF += FF.barycenter * FF.weight, JF += FF.weight, GF = dL(AF, rF, GF)
      }));
      let eF = {
        vs: AF.flat(1)
      };
      return JF && (eF.barycenter = CF / JF, eF.weight = JF), eF
    }

    function dL(FF, LF, yF) {
      let EF;
      for (; LF.length && (EF = LF[LF.length - 1]).i <= yF;) LF.pop(), FF.push(EF.vs), yF++;
      return yF
    }

    function Fy(FF, LF, yF, EF, VF) {
      var UF, ZF, pF, uF, HF, NF, rF, AF, CF, JF, GF;
      let eF = null,
        bF = VF;
      "boolean" == typeof EF ? (bF = EF, eF = null) : void 0 !== EF && (eF = EF);
      let vF = FF.children(LF),
        QF = FF.node(LF),
        MF = QF ? QF.borderLeft : void 0,
        wF = QF ? QF.borderRight : void 0,
        aF = {};
      MF && (vF = vF.filter((FF => FF !== MF && FF !== wF)));
      let RF = function(FF) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((LF => {
          let yF = FF.inEdges(LF);
          if (!yF || !yF.length) return {
            v: LF
          };
          {
            let EF = yF.reduce(((LF, yF) => {
              let EF = FF.edge(yF),
                VF = FF.node(yF.v);
              return {
                sum: LF.sum + EF.weight * VF.order,
                weight: LF.weight + EF.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: LF,
              barycenter: EF.sum / EF.weight,
              weight: EF.weight
            }
          }
        }))
      }(FF, vF);
      RF.forEach((LF => {
        if (FF.children(LF.v).length) {
          let {
            result: EF
          } = Fy(FF, LF.v, yF, eF, bF);
          aF[LF.v] = EF, Object.hasOwn(EF, "barycenter") && function(FF, LF) {
            void 0 !== FF.barycenter ? (FF.barycenter = (FF.barycenter * FF.weight + LF.barycenter * LF.weight) / (FF.weight + LF.weight), FF.weight += LF.weight) : (FF.barycenter = LF.barycenter, FF.weight = LF.weight)
          }(LF, EF)
        }
      }));
      let qF = TL(RF, yF);
      ! function(FF, LF) {
        FF.forEach((FF => {
          FF.vs = FF.vs.flatMap((FF => LF[FF] ? LF[FF].vs : FF))
        }))
      }(qF, aF);
      let gF = {},
        fF = !1;
      for (let XF = 0; XF < qF.length; XF++)
        for (let LF = XF + 1; LF < qF.length; LF++)
          if (qF[XF] && qF[LF] && null != (UF = qF[XF]) && UF.barycenter && null != (ZF = qF[LF]) && ZF.barycenter && (null == (pF = qF[XF]) ? void 0 : pF.barycenter) === qF[LF].barycenter) {
            let yF = null != (HF = null == (uF = qF[XF]) ? void 0 : uF.vs[0]) ? HF : "",
              EF = null != (rF = null == (NF = qF[LF]) ? void 0 : NF.vs[0]) ? rF : "",
              VF = FF.node(yF),
              UF = FF.node(EF);
            if ("edge" === VF.dummy && "edge" === UF.dummy && (null == (AF = VF.edgeObj) ? void 0 : AF.v) === (null == (CF = UF.edgeObj) ? void 0 : CF.v) && (null == (JF = VF.edgeObj) ? void 0 : JF.w) === (null == (GF = UF.edgeObj) ? void 0 : GF.w)) {
              if (VF.edgeLabel.reversed) {
                gF[EF] = qF[XF], qF.splice(XF, 1), XF--;
                break
              }
              gF[yF] = qF[LF], qF.splice(LF, 1), LF--
            } else fF = !0
          } let tF = iL(qF, gF, eF, FF, bF);
      if (MF && wF) {
        tF.vs = [MF, tF.vs, wF].flat(1);
        let LF = FF.predecessors(MF);
        if (LF && LF.length) {
          let yF = FF.node(LF[0]),
            EF = FF.predecessors(wF),
            VF = FF.node(EF[0]);
          Object.hasOwn(tF, "barycenter") || (tF.barycenter = 0, tF.weight = 0), tF.barycenter = (tF.barycenter * tF.weight + yF.order + VF.order) / (tF.weight + 2), tF.weight += 2
        }
      }
      return Object.defineProperty(tF, "result", {
        value: tF,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(tF, "usedBias", {
        value: fF,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), tF
    }

    function Ly(FF, LF, yF, EF) {
      EF || (EF = FF.nodes());
      let VF = function(FF) {
          let LF;
          for (; FF.hasNode(LF = dF("_root")););
          return LF
        }(FF),
        UF = new zF({
          compound: !0
        }).setGraph({
          root: VF
        }).setDefaultNodeLabel((LF => FF.node(LF)));
      return EF.forEach((EF => {
        let ZF = FF.node(EF),
          pF = FF.parent(EF);
        if (ZF.rank === LF || ZF.minRank <= LF && LF <= ZF.maxRank) {
          UF.setNode(EF), UF.setParent(EF, pF || VF);
          let uF = FF[yF](EF);
          uF && uF.forEach((LF => {
            let yF = LF.v === EF ? LF.w : LF.v,
              VF = UF.edge(yF, EF),
              ZF = void 0 !== VF ? VF.weight : 0;
            UF.setEdge(yF, EF, {
              weight: FF.edge(LF).weight + ZF
            })
          })), Object.hasOwn(ZF, "minRank") && UF.setNode(EF, {
            borderLeft: ZF.borderLeft[LF],
            borderRight: ZF.borderRight[LF]
          })
        }
      })), UF
    }

    function yy(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof LF.customOrder) return void LF.customOrder(FF, yy);
      let EF = YF(FF),
        VF = Ey(FF, FL(1, EF + 1), "inEdges"),
        UF = Ey(FF, FL(EF - 1, -1, -1), "outEdges"),
        ZF = jL(FF, yF);
      if (Uy(FF, ZF), LF.disableOptimalOrderHeuristic) return;
      let pF, uF = Number.POSITIVE_INFINITY,
        HF = LF.constraints || [];
      for (let NF = 0, rF = 0; rF < 4; ++NF, ++rF) {
        Vy(NF % 2 ? VF : UF, NF % 4 >= 2, HF, yF), ZF = SF(FF);
        let LF = YL(FF, ZF);
        LF < uF ? (rF = 0, pF = Object.assign({}, ZF), uF = LF) : LF === uF && (pF = structuredClone(ZF))
      }
      Uy(FF, pF)
    }

    function Ey(FF, LF, yF) {
      let EF = new Map,
        VF = (FF, LF) => {
          EF.has(FF) || EF.set(FF, []), EF.get(FF).push(LF)
        };
      for (let UF of FF.nodes()) {
        let LF = FF.node(UF);
        if ("number" == typeof LF.rank && VF(LF.rank, UF), "number" == typeof LF.minRank && "number" == typeof LF.maxRank)
          for (let FF = LF.minRank; FF <= LF.maxRank; FF++) FF !== LF.rank && VF(FF, UF)
      }
      return LF.map((function(LF) {
        return Ly(FF, LF, yF, EF.get(LF) || [])
      }))
    }

    function Vy(FF, LF, yF, EF) {
      let VF = !0,
        UF = new zF;
      FF.forEach((function(FF) {
        yF.forEach((FF => UF.setEdge(FF.left, FF.right)));
        let ZF = FF.graph().root,
          {
            result: pF,
            usedBias: uF
          } = Fy(FF, ZF, UF, EF, VF);
        LF && uF && (VF = !VF), pF.vs.forEach(((LF, yF) => FF.node(LF).order = yF)),
          function(FF, LF, yF) {
            let EF, VF = {};
            yF.forEach((yF => {
              let UF, ZF, pF = FF.parent(yF);
              for (; pF;) {
                if (UF = FF.parent(pF), UF ? (ZF = VF[UF], VF[UF] = pF) : (ZF = EF, EF = pF), ZF && ZF !== pF) return void LF.setEdge(ZF, pF);
                pF = UF
              }
            }))
          }(FF, UF, pF.vs)
      }))
    }

    function Uy(FF, LF) {
      Object.values(LF).forEach((LF => LF.forEach(((LF, yF) => FF.node(LF).order = yF))))
    }

    function Zy(FF, LF, yF) {
      if (LF > yF) {
        let FF = LF;
        LF = yF, yF = FF
      }
      let EF = FF[LF];
      EF || (FF[LF] = EF = {}), EF[yF] = !0
    }

    function py(FF, LF, yF) {
      if (LF > yF) {
        let FF = LF;
        LF = yF, yF = FF
      }
      let EF = FF[LF];
      return void 0 !== EF && Object.hasOwn(EF, yF)
    }

    function uy(FF, LF, yF, EF) {
      let VF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        UF = {},
        ZF = function(FF, LF, yF, EF) {
          let VF = new zF,
            UF = FF.graph(),
            ZF = function(FF, LF, yF) {
              return (EF, VF, UF) => {
                let ZF, pF = EF.node(VF),
                  uF = EF.node(UF),
                  HF = 0;
                if (HF += pF.width / 2, Object.hasOwn(pF, "labelpos")) switch (pF.labelpos.toLowerCase()) {
                  case "l":
                    ZF = -pF.width / 2;
                    break;
                  case "r":
                    ZF = pF.width / 2
                }
                if (ZF && (HF += yF ? ZF : -ZF), ZF = void 0, HF += (pF.dummy ? LF : FF) / 2, HF += (uF.dummy ? LF : FF) / 2, HF += uF.width / 2, Object.hasOwn(uF, "labelpos")) switch (uF.labelpos.toLowerCase()) {
                  case "l":
                    ZF = uF.width / 2;
                    break;
                  case "r":
                    ZF = -uF.width / 2
                }
                return ZF && (HF += yF ? ZF : -ZF), HF
              }
            }(UF.nodesep, UF.edgesep, EF);
          return LF.forEach((LF => {
            let EF;
            LF.forEach((LF => {
              let UF = yF[LF];
              if (void 0 !== UF) {
                if (VF.setNode(UF), void 0 !== EF) {
                  let pF = yF[EF];
                  if (void 0 !== pF) {
                    let yF = VF.edge(pF, UF);
                    VF.setEdge(pF, UF, Math.max(ZF(FF, LF, EF), yF || 0))
                  }
                }
                EF = LF
              }
            }))
          })), VF
        }(FF, LF, yF, VF),
        pF = VF ? "borderLeft" : "borderRight";

      function uF(FF, LF) {
        let yF = ZF.nodes().slice(),
          EF = {},
          VF = yF.pop();
        for (; VF;) {
          if (EF[VF]) FF(VF);
          else {
            EF[VF] = !0, yF.push(VF);
            for (let FF of LF(VF)) yF.push(FF)
          }
          VF = yF.pop()
        }
      }
      return uF((function(FF) {
        let LF = ZF.inEdges(FF);
        UF[FF] = LF ? LF.reduce(((FF, LF) => {
          var yF;
          let EF = null != (yF = UF[LF.v]) ? yF : 0,
            VF = ZF.edge(LF);
          return Math.max(FF, EF + (void 0 !== VF ? VF : 0))
        }), 0) : 0
      }), (function(FF) {
        return ZF.predecessors(FF) || []
      })), uF((function(LF) {
        let yF = ZF.outEdges(LF),
          EF = Number.POSITIVE_INFINITY;
        yF && (EF = yF.reduce(((FF, LF) => {
          let yF = UF[LF.w],
            EF = ZF.edge(LF);
          return Math.min(FF, (void 0 !== yF ? yF : 0) - (void 0 !== EF ? EF : 0))
        }), Number.POSITIVE_INFINITY));
        let VF = FF.node(LF);
        EF !== Number.POSITIVE_INFINITY && VF.borderType !== pF && (UF[LF] = Math.max(void 0 !== UF[LF] ? UF[LF] : 0, EF))
      }), (function(FF) {
        return ZF.successors(FF) || []
      })), Object.keys(EF).forEach((FF => {
        var LF;
        let EF = yF[FF];
        void 0 !== EF && (UF[FF] = null != (LF = UF[EF]) ? LF : 0)
      })), UF
    }

    function Hy(FF, LF) {
      let yF, EF = SF(FF),
        VF = Object.assign(function(FF, LF) {
          let yF = {};
          return LF.length && LF.reduce((function(LF, EF) {
            let VF = 0,
              UF = 0,
              ZF = LF.length,
              pF = EF[EF.length - 1];
            return EF.forEach(((LF, uF) => {
              let HF = function(FF, LF) {
                  if (FF.node(LF).dummy) {
                    let yF = FF.predecessors(LF);
                    if (yF) return yF.find((LF => FF.node(LF).dummy))
                  }
                }(FF, LF),
                NF = HF ? FF.node(HF).order : ZF;
              (HF || LF === pF) && (EF.slice(UF, uF + 1).forEach((LF => {
                let EF = FF.predecessors(LF);
                EF && EF.forEach((EF => {
                  let UF = FF.node(EF),
                    ZF = UF.order;
                  (ZF < VF || NF < ZF) && (!UF.dummy || !FF.node(LF).dummy) && Zy(yF, EF, LF)
                }))
              })), UF = uF + 1, VF = NF)
            })), EF
          })), yF
        }(FF, EF), function(FF, LF) {
          let yF = {};

          function EF(LF, EF, VF, UF, ZF) {
            FL(EF, VF).forEach((EF => {
              let VF = LF[EF];
              if (void 0 !== VF && FF.node(VF).dummy) {
                let LF = FF.predecessors(VF);
                LF && LF.forEach((LF => {
                  if (void 0 === LF) return;
                  let EF = FF.node(LF);
                  EF.dummy && (EF.order < UF || EF.order > ZF) && Zy(yF, LF, VF)
                }))
              }
            }))
          }
          return LF.length && LF.reduce((function(LF, yF) {
            let VF = -1,
              UF = -1,
              ZF = 0;
            return yF.forEach(((pF, uF) => {
              if ("border" === FF.node(pF).dummy) {
                let LF = FF.predecessors(pF);
                if (LF && LF.length) {
                  let pF = LF[0];
                  if (void 0 === pF) return;
                  UF = FF.node(pF).order, EF(yF, ZF, uF, VF, UF), ZF = uF, VF = UF
                }
              }
              EF(yF, ZF, yF.length, UF, LF.length)
            })), yF
          })), yF
        }(FF, EF)),
        UF = {};
      ["u", "d"].forEach((ZF => {
        yF = "u" === ZF ? EF : Object.values(EF).reverse(), ["l", "r"].forEach((EF => {
          "r" === EF && (yF = yF.map((FF => Object.values(FF).reverse())));
          let pF = function(FF, LF, yF, EF, VF) {
              let UF = {},
                ZF = {},
                pF = {};
              return LF.forEach((FF => {
                FF.forEach(((FF, LF) => {
                  UF[FF] = FF, ZF[FF] = FF, pF[FF] = LF
                }))
              })), LF.forEach((LF => {
                let uF = -1,
                  HF = -1,
                  NF = !1,
                  rF = LF,
                  AF = LF.findIndex((LF => (null == VF ? void 0 : VF.includes(LF)) || Ny(LF, FF, VF)));
                AF > 0 && (rF = [LF[AF], ...LF.slice(0, AF), ...LF.slice(AF + 1)], NF = !0), rF.forEach((LF => {
                  var rF;
                  let AF = EF(LF);
                  if (AF && AF.length) {
                    null != VF && VF.includes(LF) && (AF = AF.filter((LF => Ny(LF, FF, VF))));
                    let EF = AF.sort(((FF, LF) => {
                        let yF = pF[FF],
                          EF = pF[LF];
                        return (void 0 !== yF ? yF : 0) - (void 0 !== EF ? EF : 0)
                      })),
                      CF = (EF.length - 1) / 2;
                    for (let FF = Math.floor(CF), VF = Math.ceil(CF); FF <= VF; ++FF) {
                      let VF = EF[FF];
                      if (void 0 === VF) continue;
                      let AF = pF[VF];
                      if (void 0 !== AF && ZF[LF] === LF && uF < AF && pF[VF] !== HF && !py(yF, LF, VF)) {
                        let FF = UF[VF];
                        void 0 !== FF && (ZF[VF] = LF, ZF[LF] = UF[LF] = FF, uF = AF, NF && (uF = -1, HF = null != (rF = pF[VF]) ? rF : -1, NF = !1))
                      }
                    }
                  }
                }))
              })), {
                root: UF,
                align: ZF
              }
            }(FF, yF, VF, (LF => ("u" === ZF ? FF.predecessors(LF) : FF.successors(LF)) || []), LF),
            uF = uy(FF, yF, pF.root, pF.align, "r" === EF);
          "r" === EF && (uF = yL(uF, (FF => -FF))), UF[ZF + EF] = uF
        }))
      }));
      let ZF = function(FF, LF) {
        return Object.values(LF).reduce(((LF, yF) => {
          let EF = Number.NEGATIVE_INFINITY,
            VF = Number.POSITIVE_INFINITY;
          Object.entries(yF).forEach((LF => {
            let [yF, UF] = LF, ZF = function(FF, LF) {
              return FF.node(LF).width
            }(FF, yF) / 2;
            EF = Math.max(UF + ZF, EF), VF = Math.min(UF - ZF, VF)
          }));
          let UF = EF - VF;
          return UF < LF[0] && (LF = [UF, yF]), LF
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(FF, UF);
      return function(FF, LF) {
          let yF = Object.values(LF),
            EF = jF(Math.min, yF),
            VF = jF(Math.max, yF);
          ["u", "d"].forEach((yF => {
            ["l", "r"].forEach((UF => {
              let ZF = yF + UF,
                pF = FF[ZF];
              if (!pF || pF === LF) return;
              let uF = Object.values(pF),
                HF = EF - jF(Math.min, uF);
              "l" !== UF && (HF = VF - jF(Math.max, uF)), HF && (FF[ZF] = yL(pF, (FF => FF + HF)))
            }))
          }))
        }(UF, ZF),
        function(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            yF = FF.ul;
          return yF ? yL(yF, ((yF, EF) => {
            var VF, UF;
            if (LF) {
              let yF = LF.toLowerCase(),
                VF = FF[yF];
              if (VF && void 0 !== VF[EF]) return VF[EF]
            }
            let ZF = Object.values(FF).map((FF => {
              let LF = FF[EF];
              return void 0 !== LF ? LF : 0
            })).sort(((FF, LF) => FF - LF));
            return ((null != (VF = ZF[1]) ? VF : 0) + (null != (UF = ZF[2]) ? UF : 0)) / 2
          })) : {}
        }(UF, FF.graph().align)
    }

    function Ny(FF, LF, yF) {
      var EF;
      if (!yF) return !1;
      let VF = null == (EF = LF.node(FF)) ? void 0 : EF.edgeObj;
      if (!VF || LF.node(FF).edgeLabel.reversed) return !1;
      let UF = yF.indexOf(null == VF ? void 0 : VF.v),
        ZF = yF.indexOf(null == VF ? void 0 : VF.w);
      return -1 !== UF && -1 !== ZF && UF === (ZF + 1) % yF.length || UF === (ZF - 1) % yF.length
    }

    function ry(FF, LF) {
      (function(FF) {
        let LF = SF(FF),
          yF = FF.graph(),
          EF = yF.ranksep,
          VF = yF.rankalign,
          UF = 0;
        LF.forEach((LF => {
          let yF = LF.reduce(((LF, yF) => {
            var EF;
            let VF = null != (EF = FF.node(yF).height) ? EF : 0;
            return LF > VF ? LF : VF
          }), 0);
          LF.forEach((LF => {
            let EF = FF.node(LF);
            EF.y = "top" === VF ? UF + EF.height / 2 : "bottom" === VF ? UF + yF - EF.height / 2 : UF + yF / 2
          })), UF += yF + EF
        }))
      })(FF = oF(FF)), Object.entries(Hy(FF, LF)).forEach((LF => {
        let [yF, EF] = LF;
        return FF.node(yF).x = EF
      }))
    }
    var Ay = new WeakMap;

    function Cy(FF) {
      return Gy(FF, TF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), FF
    }

    function Jy(FF, LF, yF) {
      let EF = LF;
      for (; void 0 !== EF;) {
        let LF = FF.parent(EF);
        if (LF === yF) return EF;
        EF = LF
      }
    }

    function Gy(FF, LF, yF) {
      var EF;
      let VF = FF.nodes().filter((LF => FF.children(LF).length)),
        UF = {};
      VF.forEach((EF => {
        let VF = FF.node(EF);
        if (VF && VF.rankdir) {
          let ZF = new zF({
            multigraph: !0,
            compound: !0
          });
          ZF.setGraph({
            rankdir: VF.rankdir
          });
          let pF = FF.children(EF);
          pF.forEach((LF => {
            let yF = {
              ...FF.node(LF)
            };
            ZF.setNode(LF, yF);
            let VF = FF.parent(LF);
            VF && VF !== EF && pF.includes(VF) && ZF.setParent(LF, VF)
          }));
          let uF = new Set;
          FF.edges().forEach((LF => {
            let yF = Jy(FF, LF.v, EF),
              VF = Jy(FF, LF.w, EF);
            if (yF && VF && yF !== VF) {
              let EF = `${yF}\0${VF}`;
              uF.has(EF) || (uF.add(EF), ZF.setEdge(yF, VF, {
                ...FF.edge(LF)
              }))
            }
          })), Gy(ZF, LF, yF);
          let HF = fy(ZF);
          ey(HF, LF, yF, null), by(ZF, HF);
          let NF = 1 / 0,
            rF = 1 / 0,
            AF = -1 / 0,
            CF = -1 / 0;
          ZF.nodes().forEach((FF => {
            if (FF === EF) return;
            let LF = ZF.node(FF);
            LF && "number" == typeof LF.x && "number" == typeof LF.y && "number" == typeof LF.width && "number" == typeof LF.height && (NF = Math.min(NF, LF.x - LF.width / 2), AF = Math.max(AF, LF.x + LF.width / 2), rF = Math.min(rF, LF.y - LF.height / 2), CF = Math.max(CF, LF.y + LF.height / 2))
          })), (!isFinite(NF) || !isFinite(rF) || !isFinite(AF) || !isFinite(CF)) && (NF = rF = 0, AF = CF = 0);
          let JF = AF - NF,
            GF = CF - rF;
          UF[EF] = {
            minX: NF,
            Ry: rF,
            maxX: AF,
            qy: CF,
            width: JF,
            height: GF,
            offsetX: NF,
            offsetY: rF
          }, VF._dagreClusterSubgraph = ZF
        }
      }));
      let ZF = [],
        pF = new Map;
      VF.forEach((LF => {
        let yF = FF.node(LF);
        yF && yF.rankdir && UF[LF] && pF.set(LF, (FF.children(LF) || []).filter((FF => FF !== LF)))
      }));
      let uF = new Set([...pF.values()].flat()),
        HF = new Map;
      pF.forEach(((LF, yF) => {
        uF.has(yF) || HF.set(yF, (LF => {
          let yF = [],
            EF = (FF.children(LF) || []).filter((FF => FF !== LF));
          for (; EF.length > 0;) {
            let LF = EF.shift();
            yF.push(LF), (FF.children(LF) || []).filter((FF => FF !== LF)).forEach((FF => EF.push(FF)))
          }
          return yF
        })(yF))
      }));
      let NF = new Set([...HF.values()].flat()),
        rF = FF => {
          for (let [LF, yF] of HF)
            if (yF.includes(FF)) return LF;
          return FF
        },
        AF = [];
      FF.edges().forEach((LF => {
        (NF.has(LF.v) || NF.has(LF.w)) && AF.push({
          edge: LF,
          label: FF.edge(LF)
        })
      }));
      let CF = new Map;
      NF.forEach((LF => {
        let yF = FF.parent(LF);
        CF.set(LF, "string" == typeof yF ? yF : void 0)
      })), HF.forEach(((LF, yF) => {
        let EF = FF.node(yF),
          VF = [];
        LF.forEach((LF => {
          let yF = FF.node(LF);
          yF && (VF.push({
            id: LF,
            node: yF,
            parent: CF.get(LF)
          }), FF.removeNode(LF))
        }));
        let pF = AF.filter((FF => {
            let {
              edge: yF
            } = FF;
            return LF.includes(yF.v) || LF.includes(yF.w)
          })),
          uF = UF[yF];
        EF && (ZF.push({
          clusterId: yF,
          subgraph: EF._dagreClusterSubgraph,
          bounds: uF,
          children: LF,
          removedNodes: VF,
          removedEdges: pF
        }), EF.width = uF.width, EF.height = uF.height)
      }));
      let JF = new Set;
      AF.forEach((LF => {
        let {
          edge: yF,
          label: EF
        } = LF, VF = rF(yF.v), UF = rF(yF.w);
        if (VF !== UF && FF.hasNode(VF) && FF.hasNode(UF)) {
          let LF = `${VF}\0${UF}`;
          JF.has(LF) || (JF.add(LF), FF.setEdge(VF, UF, {
            ...EF,
            width: 0,
            height: 0
          }))
        }
      }));
      let GF = fy(FF),
        eF = ey(GF, LF, yF, null != (EF = Ay.get(FF)) ? EF : null);
      Ay.set(FF, eF), by(FF, GF), JF.forEach((LF => {
        let yF = LF.indexOf("\0"),
          EF = LF.slice(0, yF),
          VF = LF.slice(yF + 1);
        FF.hasEdge(EF, VF) && FF.removeEdge(EF, VF)
      })), ZF.forEach((LF => {
        let {
          clusterId: yF,
          subgraph: EF,
          bounds: VF,
          removedNodes: UF,
          removedEdges: ZF
        } = LF;
        var pF, uF;
        let HF = FF.node(yF),
          NF = null != (pF = null == HF ? void 0 : HF.x) ? pF : 0,
          rF = null != (uF = null == HF ? void 0 : HF.y) ? uF : 0,
          AF = (VF.minX + VF.maxX) / 2,
          CF = (VF.Ry + VF.qy) / 2;
        UF.forEach((LF => {
          let {
            id: yF,
            node: EF,
            parent: VF
          } = LF;
          FF.setNode(yF, EF), void 0 !== VF && FF.setParent(yF, VF)
        })), ZF.forEach((LF => {
          let {
            edge: yF,
            label: EF
          } = LF;
          FF.setEdge(yF, EF)
        })), EF.nodes().forEach((LF => {
          if (LF === yF) return;
          let VF = EF.node(LF),
            UF = FF.node(LF);
          UF && VF && "number" == typeof VF.x && "number" == typeof VF.y && (UF.x = NF + (VF.x - AF), UF.y = rF + (VF.y - CF))
        })), delete HF._dagreClusterSubgraph
      })), VF.forEach((LF => {
        var yF, EF;
        let VF = FF.node(LF),
          ZF = UF[LF];
        if (VF && VF.rankdir && VF._dagreClusterSubgraph && ZF) {
          let UF = VF._dagreClusterSubgraph,
            pF = null != (yF = VF.x) ? yF : 0,
            uF = null != (EF = VF.y) ? EF : 0,
            HF = (ZF.minX + ZF.maxX) / 2,
            NF = (ZF.Ry + ZF.qy) / 2;
          UF.nodes().forEach((yF => {
            if (yF === LF) return;
            let EF = UF.node(yF),
              VF = FF.node(yF);
            if (VF && EF && "number" == typeof EF.x && "number" == typeof EF.y) {
              let FF = EF.x - HF,
                LF = EF.y - NF;
              VF.x = pF + FF, VF.y = uF + LF
            }
          })), delete VF._dagreClusterSubgraph
        }
      }))
    }

    function ey(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var VF, UF;
      let ZF = !1 !== (null == yF ? void 0 : yF.useDynamic),
        pF = ZF && null != (VF = null == EF ? void 0 : EF.graph) ? VF : null,
        uF = ZF && null != (UF = null == EF ? void 0 : EF.rawNodes) ? UF : null;
      LF("    makeSpaceForEdgeLabels", (() => function(FF) {
        let LF = FF.graph();
        LF.ranksep /= 2, FF.edges().forEach((yF => {
          var EF;
          let VF = FF.edge(yF);
          VF.minlen *= 2, "c" !== (null != (EF = VF.labelpos) ? EF : "r").toLowerCase() && ("TB" === LF.rankdir || "BT" === LF.rankdir ? VF.width += VF.labeloffset : VF.height += VF.labeloffset)
        }))
      }(FF))), LF("    removeSelfEdges", (() => function(FF) {
        FF.edges().forEach((LF => {
          if (LF.v === LF.w) {
            let yF = FF.node(LF.v);
            yF.selfEdges || (yF.selfEdges = []), yF.selfEdges.push({
              e: LF,
              label: FF.edge(LF)
            }), FF.removeEdge(LF)
          }
        }))
      }(FF))), LF("    acyclic", (() => CL(FF, pF))), LF("    nestingGraph.run", (() => mL(FF))), LF("    rank", (() => DL(oF(FF)))), LF("    injectEdgeLabelProxies", (() => function(FF) {
        FF.edges().forEach((LF => {
          let yF = FF.edge(LF);
          if (yF.width && yF.height) {
            let yF = FF.node(LF.v),
              EF = {
                rank: (FF.node(LF.w).rank - yF.rank) / 2 + yF.rank,
                e: LF
              };
            BF(FF, "edge-proxy", EF, "_ep")
          }
        }))
      }(FF))), LF("    removeEmptyRanks", (() => function(FF) {
        let LF = FF.nodes().map((LF => FF.node(LF).rank)).filter((FF => void 0 !== FF)),
          yF = jF(Math.min, LF),
          EF = [];
        FF.nodes().forEach((LF => {
          let VF = FF.node(LF).rank - yF;
          EF[VF] || (EF[VF] = []), EF[VF].push(LF)
        }));
        let VF = 0,
          UF = FF.graph().nodeRankFactor;
        Array.from(EF).forEach(((LF, yF) => {
          void 0 === LF && yF % UF !== 0 ? --VF : void 0 !== LF && VF && LF.forEach((LF => FF.node(LF).rank += VF))
        }))
      }(FF))), LF("    nestingGraph.cleanup", (() => function(FF) {
        let LF = FF.graph();
        FF.removeNode(LF.nestingRoot), delete LF.nestingRoot, FF.edges().forEach((LF => {
          FF.edge(LF).nestingEdge && FF.removeEdge(LF)
        }))
      }(FF))), LF("    normalizeRanks", (() => function(FF) {
        let LF = FF.nodes().map((LF => {
            let yF = FF.node(LF).rank;
            return void 0 === yF ? Number.MAX_VALUE : yF
          })),
          yF = jF(Math.min, LF);
        FF.nodes().forEach((LF => {
          let EF = FF.node(LF);
          Object.hasOwn(EF, "rank") && (EF.rank -= yF)
        }))
      }(FF))), LF("    assignRankMinMax", (() => function(FF) {
        let LF = 0;
        FF.nodes().forEach((yF => {
          let EF = FF.node(yF);
          EF.borderTop && (EF.minRank = FF.node(EF.borderTop).rank, EF.maxRank = FF.node(EF.borderBottom).rank, LF = Math.max(LF, EF.maxRank))
        })), FF.graph().maxRank = LF
      }(FF))), LF("    removeEdgeLabelProxies", (() => function(FF) {
        FF.nodes().forEach((LF => {
          let yF = FF.node(LF);
          if ("edge-proxy" === yF.dummy) {
            let EF = yF;
            FF.edge(EF.e).labelRank = yF.rank, FF.removeNode(LF)
          }
        }))
      }(FF))), LF("    normalize.run", (() => JL(FF))), LF("    parentDummyChains", (() => cL(FF))), LF("    addBorderSegments", (() => zL(FF))), LF("    order", (() => yy(FF, yF, uF))), LF("    insertSelfEdges", (() => function(FF) {
        SF(FF).forEach((LF => {
          let yF = 0;
          LF.forEach(((LF, EF) => {
            let VF = FF.node(LF);
            "number" != typeof VF.rank && (VF.rank = 0), VF.order = EF + yF, (VF.selfEdges || []).forEach((LF => {
              BF(FF, "selfedge", {
                width: LF.label.width,
                height: LF.label.height,
                rank: VF.rank,
                order: EF + ++yF,
                e: LF.e,
                edgeLabel: LF.label
              }, "_se"), (!Array.isArray(LF.label.points) || 7 !== LF.label.points.length) && (LF.label.points = [{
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
            })), delete VF.selfEdges
          }))
        }))
      }(FF))), LF("    adjustCoordinateSystem", (() => function(FF) {
        var LF;
        let yF = null == (LF = FF.graph().rankdir) ? void 0 : LF.toLowerCase();
        ("lr" === yF || "rl" === yF) && sL(FF)
      }(FF))), LF("    position", (() => ry(FF, yF.corePath))), LF("    positionSelfEdges", (() => function(FF) {
        FF.nodes().forEach((LF => {
          let yF = FF.node(LF),
            EF = FF => "number" == typeof FF && isFinite(FF);
          if ("selfedge" === yF.dummy) {
            let VF = yF,
              UF = FF.node(VF.e.v),
              ZF = EF(null == UF ? void 0 : UF.x) ? UF.x : 0,
              pF = EF(null == UF ? void 0 : UF.y) ? UF.y : 0,
              uF = EF(null == UF ? void 0 : UF.width) ? UF.width : 0,
              HF = EF(null == UF ? void 0 : UF.height) ? UF.height : 0,
              NF = EF(yF.x) ? yF.x : ZF,
              rF = EF(yF.y) ? yF.y : pF,
              AF = uF / 2,
              CF = HF / 2;
            VF.edgeLabel.points = [{
              x: NF + AF,
              y: rF - CF
            }, {
              x: NF + AF,
              y: rF - CF
            }, {
              x: NF,
              y: rF
            }, {
              x: NF - AF,
              y: rF + CF
            }, {
              x: NF - AF,
              y: rF + CF
            }, {
              x: NF,
              y: rF
            }, {
              x: NF,
              y: rF
            }], VF.edgeLabel.x = NF, VF.edgeLabel.y = rF, FF.setEdge(VF.e, VF.edgeLabel), FF.removeNode(LF)
          } else yF && Array.isArray(yF.selfEdges) && yF.selfEdges.forEach((FF => {
            if (!Array.isArray(FF.label.points) || 7 !== FF.label.points.length) {
              let LF = EF(yF.x) ? yF.x : 0,
                VF = EF(yF.y) ? yF.y : 0,
                UF = (EF(yF.width) ? yF.width : 0) / 2,
                ZF = (EF(yF.height) ? yF.height : 0) / 2;
              FF.label.points = [{
                x: LF + UF,
                y: VF - ZF
              }, {
                x: LF + UF,
                y: VF - ZF
              }, {
                x: LF,
                y: VF
              }, {
                x: LF - UF,
                y: VF + ZF
              }, {
                x: LF - UF,
                y: VF + ZF
              }, {
                x: LF,
                y: VF
              }, {
                x: LF,
                y: VF
              }]
            }
          }))
        }))
      }(FF)));
      let HF = JSON.parse(JSON.stringify(FF._nodes));
      return LF("    removeBorderNodes", (() => function(FF) {
        FF.nodes().forEach((LF => {
          if (FF.children(LF).length) {
            let yF = FF.node(LF),
              EF = FF.node(yF.borderTop),
              VF = FF.node(yF.borderBottom),
              UF = FF.node(yF.borderLeft[yF.borderLeft.length - 1]),
              ZF = FF.node(yF.borderRight[yF.borderRight.length - 1]);
            yF.width = Math.abs(ZF.x - UF.x), yF.height = Math.abs(VF.y - EF.y), yF.x = UF.x + yF.width / 2, yF.y = EF.y + yF.height / 2
          }
        })), FF.nodes().forEach((LF => {
          "border" === FF.node(LF).dummy && FF.removeNode(LF)
        }))
      }(FF))), LF("    normalize.undo", (() => function(FF) {
        FF.graph().dummyChains.forEach((LF => {
          let yF, EF = FF.node(LF),
            VF = EF.edgeLabel;
          for (FF.setEdge(EF.edgeObj, VF); EF.dummy;) yF = FF.successors(LF)[0], FF.removeNode(LF), VF.points.push({
            x: EF.x,
            y: EF.y
          }), "edge-label" === EF.dummy && (VF.x = EF.x, VF.y = EF.y, VF.width = EF.width, VF.height = EF.height), LF = yF, EF = FF.node(LF)
        }))
      }(FF))), LF("    fixupEdgeLabelCoords", (() => function(FF) {
        FF.edges().forEach((LF => {
          let yF = FF.edge(LF);
          if (Object.hasOwn(yF, "x")) switch (("l" === yF.labelpos || "r" === yF.labelpos) && (yF.width -= yF.labeloffset), yF.labelpos) {
            case "l":
              yF.x -= yF.width / 2 + yF.labeloffset;
              break;
            case "r":
              yF.x += yF.width / 2 + yF.labeloffset
          }
        }))
      }(FF))), LF("    undoCoordinateSystem", (() => oL(FF))), LF("    translateGraph", (() => function(FF) {
        let LF = Number.POSITIVE_INFINITY,
          yF = 0,
          EF = Number.POSITIVE_INFINITY,
          VF = 0,
          UF = FF.graph(),
          ZF = UF.marginx || 0,
          pF = UF.marginy || 0;

        function uF(FF) {
          let UF = FF.x,
            ZF = FF.y,
            pF = FF.width,
            uF = FF.height;
          LF = Math.min(LF, UF - pF / 2), yF = Math.max(yF, UF + pF / 2), EF = Math.min(EF, ZF - uF / 2), VF = Math.max(VF, ZF + uF / 2)
        }
        FF.nodes().forEach((LF => uF(FF.node(LF)))), FF.edges().forEach((LF => {
          let yF = FF.edge(LF);
          Object.hasOwn(yF, "x") && uF(yF)
        })), LF -= ZF, EF -= pF, FF.nodes().forEach((yF => {
          let VF = FF.node(yF);
          VF.x -= LF, VF.y -= EF
        })), FF.edges().forEach((yF => {
          let VF = FF.edge(yF);
          VF.points.forEach((FF => {
            FF.x -= LF, FF.y -= EF
          })), Object.hasOwn(VF, "x") && (VF.x -= LF), Object.hasOwn(VF, "y") && (VF.y -= EF)
        })), UF.width = yF - LF + ZF, UF.height = VF - EF + pF
      }(FF))), LF("    assignNodeIntersects", (() => function(FF) {
        FF.edges().forEach((LF => {
          if (LF.v === LF.w) return;
          let yF, EF, VF = FF.edge(LF),
            UF = FF.node(LF.v),
            ZF = FF.node(LF.w);
          VF.points ? (yF = VF.points[0], EF = VF.points[VF.points.length - 1]) : (VF.points = [], yF = ZF, EF = UF), VF.points.unshift(sF(UF, yF)), VF.points.push(sF(ZF, EF))
        }))
      }(FF))), LF("    reversePoints", (() => function(FF) {
        FF.edges().forEach((LF => {
          let yF = FF.edge(LF);
          yF.reversed && yF.points.reverse()
        }))
      }(FF))), LF("    acyclic.undo", (() => function(FF) {
        FF.edges().forEach((LF => {
          let yF = FF.edge(LF);
          if (yF.reversed) {
            FF.removeEdge(LF);
            let EF = yF.forwardName;
            delete yF.reversed, delete yF.forwardName, FF.setEdge(LF.w, LF.v, yF, EF)
          }
        }))
      }(FF))), {
        graph: FF,
        rawNodes: HF
      }
    }

    function by(FF, LF) {
      FF.nodes().forEach((yF => {
        let EF = FF.node(yF),
          VF = LF.node(yF);
        EF && (EF.x = VF.x, EF.y = VF.y, EF.order = VF.order, EF.rank = VF.rank, LF.children(yF).length && (EF.width = VF.width, EF.height = VF.height))
      })), FF.edges().forEach((yF => {
        let EF = FF.edge(yF),
          VF = LF.edge(yF);
        EF.points = VF.points, Object.hasOwn(VF, "x") && (EF.x = VF.x, EF.y = VF.y)
      })), FF.graph().width = LF.graph().width, FF.graph().height = LF.graph().height
    }
    var vy = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      Qy = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      My = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      wy = ["width", "height", "rank"],
      ay = {
        width: 0,
        height: 0
      },
      Ry = ["minlen", "weight", "width", "height", "labeloffset"],
      qy = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      gy = ["labelpos"];

    function fy(FF) {
      let LF = new zF({
          multigraph: !0,
          compound: !0
        }),
        yF = Xy(FF.graph());
      return LF.setGraph(Object.assign({}, Qy, ty(yF, vy), LL(yF, My))), FF.nodes().forEach((yF => {
        let EF = ty(Xy(FF.node(yF)), wy);
        Object.keys(ay).forEach((FF => {
          void 0 === EF[FF] && (EF[FF] = ay[FF])
        })), LF.setNode(yF, EF);
        let VF = FF.parent(yF);
        void 0 !== VF && LF.setParent(yF, VF)
      })), FF.edges().forEach((yF => {
        let EF = Xy(FF.edge(yF));
        LF.setEdge(yF, Object.assign({}, qy, ty(EF, Ry), LL(EF, gy)))
      })), LF
    }

    function ty(FF, LF) {
      return yL(LL(FF, LF), Number)
    }

    function Xy(FF) {
      let LF = {};
      return FF && Object.entries(FF).forEach((FF => {
        let [yF, EF] = FF;
        "string" == typeof yF && (yF = yF.toLowerCase()), LF[yF] = EF
      })), LF
    }

    function ky(FF) {
      let LF = SF(FF),
        yF = new zF({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return FF.nodes().forEach((LF => {
        yF.setNode(LF, {
          label: LF
        }), yF.setParent(LF, "layer" + FF.node(LF).rank)
      })), FF.edges().forEach((FF => yF.setEdge(FF.v, FF.w, {}, FF.name))), LF.forEach(((FF, LF) => {
        let EF = "layer" + LF;
        yF.setNode(EF, {
          rank: "same"
        }), FF.reduce(((FF, LF) => (yF.setEdge(FF, LF, {
          style: "invis"
        }), LF)))
      })), yF
    }
    var Py = {
        time: xF,
        notime: TF
      },
      ny = {
        graphlib: UF,
        version: UL,
        layout: Cy,
        debug: ky,
        util: {
          time: xF,
          notime: TF
        }
      }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);