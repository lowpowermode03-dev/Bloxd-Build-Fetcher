/*! For license information please see 72s1ex.164.1940eecc.chunk.js.LICENSE.txt */
export const id = 164;
export const ids = [164];
export const modules = {
  9315: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      Graph: () => VI,
      debug: () => le,
      default: () => De,
      graphlib: () => aI,
      layout: () => He,
      util: () => ne,
      version: () => aL
    });
    var AI = Object.defineProperty,
      XI = (II, LI, eI) => ((II, LI, eI) => LI in II ? AI(II, LI, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: eI
      }) : II[LI] = eI)(II, "symbol" != typeof LI ? LI + "" : LI, eI),
      aI = {};
    ((II, LI) => {
      for (var eI in LI) AI(II, eI, {
        get: LI[eI],
        enumerable: !0
      })
    })(aI, {
      Graph: () => VI,
      alg: () => BI
    });
    var KI = Object.defineProperty,
      SI = (II, LI) => {
        for (var eI in LI) KI(II, eI, {
          get: LI[eI],
          enumerable: !0
        })
      },
      fI = class {
        constructor(II) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, II && (this._isDirected = !("directed" in II) || II.directed, this._isMultigraph = "multigraph" in II && II.multigraph, this._isCompound = "compound" in II && II.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(II) {
          return this._label = II, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(II) {
          return this._defaultNodeLabelFn = "function" != typeof II ? () => II : II, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((II => 0 === Object.keys(this._in[II]).length))
        }
        sinks() {
          return this.nodes().filter((II => 0 === Object.keys(this._out[II]).length))
        }
        setNodes(II, LI) {
          return II.forEach((II => {
            void 0 !== LI ? this.setNode(II, LI) : this.setNode(II)
          })), this
        }
        setNode(II, LI) {
          return II in this._nodes ? (arguments.length > 1 && (this._nodes[II] = LI), this) : (this._nodes[II] = arguments.length > 1 ? LI : this._defaultNodeLabelFn(II), this._isCompound && (this._parent[II] = "\0", this._children[II] = {}, this._children["\0"][II] = !0), this._in[II] = {}, this._preds[II] = {}, this._out[II] = {}, this._sucs[II] = {}, ++this._nodeCount, this)
        }
        node(II) {
          return this._nodes[II]
        }
        hasNode(II) {
          return II in this._nodes
        }
        removeNode(II) {
          if (II in this._nodes) {
            let LI = II => this.removeEdge(this._edgeObjs[II]);
            delete this._nodes[II], this._isCompound && (this._removeFromParentsChildList(II), delete this._parent[II], this.children(II).forEach((II => {
              this.setParent(II)
            })), delete this._children[II]), Object.keys(this._in[II]).forEach(LI), delete this._in[II], delete this._preds[II], Object.keys(this._out[II]).forEach(LI), delete this._out[II], delete this._sucs[II], --this._nodeCount
          }
          return this
        }
        setParent(II, LI) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === LI) LI = "\0";
          else {
            for (let eI = LI += ""; void 0 !== eI; eI = this.parent(eI))
              if (eI === II) throw new Error("Setting " + LI + " as parent of " + II + " would create a cycle");
            this.setNode(LI)
          }
          return this.setNode(II), this._removeFromParentsChildList(II), this._parent[II] = LI, this._children[LI][II] = !0, this
        }
        parent(II) {
          if (this._isCompound) {
            let LI = this._parent[II];
            if ("\0" !== LI) return LI
          }
        }
        children() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let LI = this._children[II];
            if (LI) return Object.keys(LI)
          } else {
            if ("\0" === II) return this.nodes();
            if (this.hasNode(II)) return []
          }
          return []
        }
        predecessors(II) {
          let LI = this._preds[II];
          if (LI) return Object.keys(LI)
        }
        successors(II) {
          let LI = this._sucs[II];
          if (LI) return Object.keys(LI)
        }
        neighbors(II) {
          let LI = this.predecessors(II);
          if (LI) {
            let eI = new Set(LI),
              AI = this.successors(II);
            if (AI)
              for (let II of AI) eI.add(II);
            return Array.from(eI.values())
          }
        }
        isLeaf(II) {
          var LI;
          let eI;
          return eI = this.isDirected() ? this.successors(II) : this.neighbors(II), 0 === (null != (LI = null == eI ? void 0 : eI.length) ? LI : 0)
        }
        filterNodes(II) {
          let LI = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          LI.setGraph(this.graph()), Object.entries(this._nodes).forEach((eI => {
            let [AI, XI] = eI;
            II(AI) && LI.setNode(AI, XI)
          })), Object.values(this._edgeObjs).forEach((II => {
            LI.hasNode(II.v) && LI.hasNode(II.w) && LI.setEdge(II, this.edge(II))
          }));
          let eI = {},
            AI = II => {
              let XI = this.parent(II);
              return !XI || LI.hasNode(XI) ? (eI[II] = XI, XI) : XI in eI ? eI[XI] : AI(XI)
            };
          return this._isCompound && LI.nodes().forEach((II => LI.setParent(II, AI(II)))), LI
        }
        setDefaultEdgeLabel(II) {
          return this._defaultEdgeLabelFn = "function" != typeof II ? () => II : II, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(II, LI) {
          return II.reduce(((II, eI) => (void 0 !== LI ? this.setEdge(II, eI, LI) : this.setEdge(II, eI), eI))), this
        }
        setEdge(II, LI, eI, AI) {
          let XI, aI, KI, SI, fI = !1;
          "object" == typeof II && null !== II && "v" in II ? (XI = II.v, aI = II.w, KI = II.name, 2 === arguments.length && (SI = LI, fI = !0)) : (XI = II, aI = LI, KI = AI, arguments.length > 2 && (SI = eI, fI = !0)), XI = "" + XI, aI = "" + aI, void 0 !== KI && (KI = "" + KI);
          let uI = yI(this._isDirected, XI, aI, KI);
          if (uI in this._edgeLabels) return fI && (this._edgeLabels[uI] = SI), this;
          if (void 0 !== KI && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(XI), this.setNode(aI), this._edgeLabels[uI] = fI ? SI : this._defaultEdgeLabelFn(XI, aI, KI);
          let TI = function(II, LI, eI, AI) {
            let XI = "" + LI,
              aI = "" + eI;
            if (!II && XI > aI) {
              let II = XI;
              XI = aI, aI = II
            }
            let KI = {
              v: XI,
              w: aI
            };
            return AI && (KI.name = AI), KI
          }(this._isDirected, XI, aI, KI);
          return XI = TI.v, aI = TI.w, Object.freeze(TI), this._edgeObjs[uI] = TI, GI(this._preds[aI], XI), GI(this._sucs[XI], aI), this._in[aI][uI] = TI, this._out[XI][uI] = TI, this._edgeCount++, this
        }
        edge(II, LI, eI) {
          let AI = 1 === arguments.length ? TI(this._isDirected, II) : yI(this._isDirected, II, LI, eI);
          return this._edgeLabels[AI]
        }
        edgeAsObj(II, LI, eI) {
          let AI = 1 === arguments.length ? this.edge(II) : this.edge(II, LI, eI);
          return "object" != typeof AI || null === AI ? {
            label: AI
          } : AI
        }
        hasEdge(II, LI, eI) {
          return (1 === arguments.length ? TI(this._isDirected, II) : yI(this._isDirected, II, LI, eI)) in this._edgeLabels
        }
        removeEdge(II, LI, eI) {
          let AI = 1 === arguments.length ? TI(this._isDirected, II) : yI(this._isDirected, II, LI, eI),
            XI = this._edgeObjs[AI];
          if (XI) {
            let II = XI.v,
              LI = XI.w;
            delete this._edgeLabels[AI], delete this._edgeObjs[AI], uI(this._preds[LI], II), uI(this._sucs[II], LI), delete this._in[LI][AI], delete this._out[II][AI], this._edgeCount--
          }
          return this
        }
        inEdges(II, LI) {
          return this.isDirected() ? this.filterEdges(this._in[II], II, LI) : this.nodeEdges(II, LI)
        }
        outEdges(II, LI) {
          return this.isDirected() ? this.filterEdges(this._out[II], II, LI) : this.nodeEdges(II, LI)
        }
        nodeEdges(II, LI) {
          if (II in this._nodes) return this.filterEdges({
            ...this._in[II],
            ...this._out[II]
          }, II, LI)
        }
        _removeFromParentsChildList(II) {
          delete this._children[this._parent[II]][II]
        }
        filterEdges(II, LI, eI) {
          if (!II) return;
          let AI = Object.values(II);
          return eI ? AI.filter((II => II.v === LI && II.w === eI || II.v === eI && II.w === LI)) : AI
        }
      };

    function GI(II, LI) {
      II[LI] ? II[LI]++ : II[LI] = 1
    }

    function uI(II, LI) {
      void 0 !== II[LI] && !--II[LI] && delete II[LI]
    }

    function yI(II, LI, eI, AI) {
      let XI = "" + LI,
        aI = "" + eI;
      if (!II && XI > aI) {
        let II = XI;
        XI = aI, aI = II
      }
      return XI + "\x01" + aI + "\x01" + (void 0 === AI ? "\0" : AI)
    }

    function TI(II, LI) {
      return yI(II, LI.v, LI.w, LI.name)
    }

    function HI(II) {
      let LI = {
          options: {
            directed: II.isDirected(),
            multigraph: II.isMultigraph(),
            compound: II.isCompound()
          },
          nodes: vI(II),
          edges: cI(II)
        },
        eI = II.graph();
      return void 0 !== eI && (LI.value = structuredClone(eI)), LI
    }

    function vI(II) {
      return II.nodes().map((LI => {
        let eI = II.node(LI),
          AI = II.parent(LI),
          XI = {
            v: LI
          };
        return void 0 !== eI && (XI.value = eI), void 0 !== AI && (XI.parent = AI), XI
      }))
    }

    function cI(II) {
      return II.edges().map((LI => {
        let eI = II.edge(LI),
          AI = {
            v: LI.v,
            w: LI.w
          };
        return void 0 !== LI.name && (AI.name = LI.name), void 0 !== eI && (AI.value = eI), AI
      }))
    }

    function JI(II) {
      let LI = new fI(II.options);
      return void 0 !== II.value && LI.setGraph(II.value), II.nodes.forEach((II => {
        LI.setNode(II.v, II.value), II.parent && LI.setParent(II.v, II.parent)
      })), II.edges.forEach((II => {
        LI.setEdge({
          v: II.v,
          w: II.w,
          name: II.name
        }, II.value)
      })), LI
    }
    SI({}, {
      read: () => JI,
      write: () => HI
    });
    var BI = {};
    SI(BI, {
      CycleException: () => lI,
      bellmanFord: () => pI,
      components: () => zI,
      dijkstra: () => wI,
      dijkstraAll: () => mI,
      findCycles: () => sI,
      floydWarshall: () => FI,
      isAcyclic: () => DI,
      postorder: () => ZI,
      preorder: () => jI,
      prim: () => QI,
      shortestPaths: () => iI,
      tarjan: () => UI,
      topsort: () => nI
    });
    var hI = () => 1;

    function pI(II, LI, eI, AI) {
      return function(II, LI, eI, AI) {
        let XI, aI = {},
          KI = 0,
          SI = II.nodes(),
          fI = function(II) {
            let LI = aI[II.v],
              AI = aI[II.w];
            if (!LI || !AI) return;
            let KI = eI(II);
            LI.distance + KI < AI.distance && (aI[II.w] = {
              distance: LI.distance + KI,
              predecessor: II.v
            }, XI = !0)
          },
          GI = function() {
            SI.forEach((function(II) {
              AI(II).forEach((function(LI) {
                let eI = LI.v === II ? LI.v : LI.w,
                  AI = eI === LI.v ? LI.w : LI.v;
                fI({
                  v: eI,
                  w: AI
                })
              }))
            }))
          };
        SI.forEach((function(II) {
          let eI = II === LI ? 0 : Number.POSITIVE_INFINITY;
          aI[II] = {
            distance: eI,
            predecessor: ""
          }
        }));
        let uI = SI.length;
        for (let yI = 1; yI < uI && (XI = !1, KI++, GI(), XI); yI++);
        if (KI === uI - 1 && (XI = !1, GI(), XI)) throw new Error("The graph contains a negative weight cycle");
        return aI
      }(II, String(LI), eI || hI, AI || function(LI) {
        var eI;
        return null != (eI = II.outEdges(LI)) ? eI : []
      })
    }

    function zI(II) {
      let LI, eI = {},
        AI = [];

      function XI(AI) {
        var aI, KI;
        AI in eI || (eI[AI] = !0, LI.push(AI), null == (aI = II.successors(AI)) || aI.forEach(XI), null == (KI = II.predecessors(AI)) || KI.forEach(XI))
      }
      return II.nodes().forEach((function(II) {
        LI = [], XI(II), LI.length && AI.push(LI)
      })), AI
    }
    var dI = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((II => II.key))
        }
        has(II) {
          return II in this._keyIndices
        }
        priority(II) {
          let LI = this._keyIndices[II];
          if (void 0 !== LI) return this._arr[LI].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(II, LI) {
          let eI = this._keyIndices,
            AI = String(II);
          if (!(AI in eI)) {
            let II = this._arr,
              XI = II.length;
            return eI[AI] = XI, II.push({
              key: AI,
              priority: LI
            }), this._decrease(XI), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let II = this._arr.pop();
          return delete this._keyIndices[II.key], this._heapify(0), II.key
        }
        decrease(II, LI) {
          let eI = this._keyIndices[II];
          if (void 0 === eI) throw new Error(`Key not found: ${II}`);
          let AI = this._arr[eI].priority;
          if (LI > AI) throw new Error(`New priority is greater than current priority. Key: ${II} Old: ${AI} New: ${LI}`);
          this._arr[eI].priority = LI, this._decrease(eI)
        }
        _heapify(II) {
          let LI = this._arr,
            eI = 2 * II,
            AI = eI + 1,
            XI = II;
          eI < LI.length && (XI = LI[eI].priority < LI[XI].priority ? eI : XI, AI < LI.length && (XI = LI[AI].priority < LI[XI].priority ? AI : XI), XI !== II && (this._swap(II, XI), this._heapify(XI)))
        }
        _decrease(II) {
          let LI, eI = this._arr,
            AI = eI[II].priority;
          for (; 0 !== II && (LI = II >> 1, !(eI[LI].priority < AI));) this._swap(II, LI), II = LI
        }
        _swap(II, LI) {
          let eI = this._arr,
            AI = this._keyIndices,
            XI = eI[II],
            aI = eI[LI];
          eI[II] = aI, eI[LI] = XI, AI[aI.key] = II, AI[XI.key] = LI
        }
      },
      CI = () => 1;

    function wI(II, LI, eI, AI) {
      return function(II, LI, eI, AI) {
        let XI, aI, KI = {},
          SI = new dI,
          fI = function(II) {
            let LI = II.v !== XI ? II.v : II.w,
              AI = KI[LI];
            if (!AI) return;
            let fI = eI(II),
              GI = aI.distance + fI;
            if (fI < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + II + " Weight: " + fI);
            GI < AI.distance && (AI.distance = GI, AI.predecessor = XI, SI.decrease(LI, GI))
          };
        for (II.nodes().forEach((function(II) {
            let eI = II === LI ? 0 : Number.POSITIVE_INFINITY;
            KI[II] = {
              distance: eI,
              predecessor: ""
            }, SI.add(II, eI)
          })); SI.size() > 0;) {
          XI = SI.removeMin();
          let II = KI[XI];
          if (!II || II.distance === Number.POSITIVE_INFINITY) break;
          aI = II, AI(XI).forEach(fI)
        }
        return KI
      }(II, String(LI), eI || CI, AI || function(LI) {
        var eI;
        return null != (eI = II.outEdges(LI)) ? eI : []
      })
    }

    function mI(II, LI, eI) {
      return II.nodes().reduce((function(AI, XI) {
        return AI[XI] = wI(II, XI, LI, eI), AI
      }), {})
    }

    function UI(II) {
      let LI = 0,
        eI = [],
        AI = {},
        XI = [];

      function aI(KI) {
        var SI;
        let fI = AI[KI] = {
          onStack: !0,
          lowlink: LI,
          index: LI++
        };
        if (eI.push(KI), null == (SI = II.successors(KI)) || SI.forEach((function(II) {
            if (II in AI) {
              let LI = AI[II];
              null != LI && LI.onStack && (fI.lowlink = Math.min(fI.lowlink, LI.index))
            } else {
              aI(II);
              let LI = AI[II];
              LI && (fI.lowlink = Math.min(fI.lowlink, LI.lowlink))
            }
          })), fI.lowlink === fI.index) {
          let II, LI = [];
          do {
            II = eI.pop();
            let XI = AI[II];
            XI && (XI.onStack = !1), LI.push(II)
          } while (KI !== II);
          XI.push(LI)
        }
      }
      return II.nodes().forEach((function(II) {
        II in AI || aI(II)
      })), XI
    }

    function sI(II) {
      return UI(II).filter((function(LI) {
        var eI;
        let AI = LI[0];
        return !!AI && (LI.length > 1 || 1 === LI.length && (null != (eI = II.outEdges(AI, AI)) ? eI : []).length > 0)
      }))
    }
    var WI = () => 1;

    function FI(II, LI, eI) {
      return function(II, LI, eI) {
        let AI = {},
          XI = II.nodes();
        return XI.forEach((function(II) {
          let aI = {};
          AI[II] = aI, aI[II] = {
            distance: 0,
            predecessor: ""
          }, XI.forEach((function(LI) {
            II !== LI && (aI[LI] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), eI(II).forEach((function(eI) {
            let AI = eI.v === II ? eI.w : eI.v,
              XI = LI(eI);
            aI[AI] = {
              distance: XI,
              predecessor: II
            }
          }))
        })), XI.forEach((function(II) {
          let LI = AI[II];
          LI && XI.forEach((function(eI) {
            let aI = AI[eI];
            aI && XI.forEach((function(eI) {
              let AI = aI[II],
                XI = LI[eI],
                KI = aI[eI];
              if (AI && XI && KI) {
                let II = AI.distance + XI.distance;
                II < KI.distance && (KI.distance = II, KI.predecessor = XI.predecessor)
              }
            }))
          }))
        })), AI
      }(II, LI || WI, eI || function(LI) {
        var eI;
        return null != (eI = II.outEdges(LI)) ? eI : []
      })
    }
    var lI = class extends Error {
      constructor(II) {
        super(II), this.name = "CycleException"
      }
    };

    function nI(II) {
      let LI = {},
        eI = {},
        AI = [];
      if (II.sinks().forEach((function XI(aI) {
          var KI;
          if (aI in eI) throw new lI;
          aI in LI || (eI[aI] = !0, LI[aI] = !0, null == (KI = II.predecessors(aI)) || KI.forEach(XI), delete eI[aI], AI.push(aI))
        })), Object.keys(LI).length !== II.nodeCount()) throw new lI;
      return AI
    }

    function DI(II) {
      try {
        nI(II)
      } catch (LI) {
        if (LI instanceof lI) return !1;
        throw LI
      }
      return !0
    }

    function OI(II, LI, eI, AI, XI) {
      Array.isArray(LI) || (LI = [LI]);
      let aI = LI => {
          var eI;
          return null != (eI = II.isDirected() ? II.successors(LI) : II.neighbors(LI)) ? eI : []
        },
        KI = {};
      return LI.forEach((function(LI) {
        if (!II.hasNode(LI)) throw new Error("Graph does not have node: " + LI);
        XI = MI(II, LI, "post" === eI, KI, aI, AI, XI)
      })), XI
    }

    function MI(II, LI, eI, AI, XI, aI, KI) {
      return LI in AI || (AI[LI] = !0, eI || (KI = aI(KI, LI)), XI(LI).forEach((function(LI) {
        KI = MI(II, LI, eI, AI, XI, aI, KI)
      })), eI && (KI = aI(KI, LI))), KI
    }

    function NI(II, LI, eI) {
      return OI(II, LI, eI, (function(II, LI) {
        return II.push(LI), II
      }), [])
    }

    function ZI(II, LI) {
      return NI(II, LI, "post")
    }

    function jI(II, LI) {
      return NI(II, LI, "pre")
    }

    function QI(II, LI) {
      var eI;
      let AI, XI = new fI,
        aI = {},
        KI = new dI;

      function SI(II) {
        let eI = II.v === AI ? II.w : II.v,
          XI = KI.priority(eI);
        if (void 0 !== XI) {
          let SI = LI(II);
          SI < XI && (aI[eI] = AI, KI.decrease(eI, SI))
        }
      }
      if (0 === II.nodeCount()) return XI;
      II.nodes().forEach((function(II) {
        KI.add(II, Number.POSITIVE_INFINITY), XI.setNode(II)
      }));
      let GI = II.nodes()[0];
      void 0 !== GI && KI.decrease(GI, 0);
      let uI = !1;
      for (; KI.size() > 0;) {
        if (AI = KI.removeMin(), AI in aI) XI.setEdge(AI, aI[AI]);
        else {
          if (uI) throw new Error("Input graph is not connected: " + II);
          uI = !0
        }
        null == (eI = II.nodeEdges(AI)) || eI.forEach(SI)
      }
      return XI
    }

    function iI(II, LI, eI, AI) {
      return function(II, LI, eI, AI) {
        if (void 0 === eI) return wI(II, LI, eI, AI);
        let XI = !1,
          aI = II.nodes();
        for (let KI = 0; KI < aI.length; KI++) {
          let SI = aI[KI];
          if (void 0 === SI) continue;
          let fI = AI(SI);
          for (let II = 0; II < fI.length; II++) {
            let LI = fI[II];
            if (!LI) continue;
            let AI = LI.v === SI ? LI.v : LI.w;
            eI({
              v: AI,
              w: AI === LI.v ? LI.w : LI.v
            }) < 0 && (XI = !0)
          }
          if (XI) return pI(II, LI, eI, AI)
        }
        return wI(II, LI, eI, AI)
      }(II, LI, eI, null != AI ? AI : LI => {
        var eI;
        return null != (eI = II.outEdges(LI)) ? eI : []
      })
    }
    var VI = fI;

    function EI(II, LI, eI, AI) {
      let XI = AI;
      for (; II.hasNode(XI);) XI = oI(AI);
      return eI.dummy = LI, II.setNode(XI, eI), XI
    }

    function xI(II) {
      let LI = new VI({
        multigraph: II.isMultigraph()
      }).setGraph(II.graph());
      return II.nodes().forEach((eI => {
        II.children(eI).length || LI.setNode(eI, II.node(eI))
      })), II.edges().forEach((eI => {
        LI.setEdge(eI, II.edge(eI))
      })), LI
    }

    function YI(II, LI) {
      let eI, AI, XI = II.x,
        aI = II.y,
        KI = LI.x - XI,
        SI = LI.y - aI,
        fI = II.width / 2,
        GI = II.height / 2;
      if (!KI && !SI) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(SI) * fI > Math.abs(KI) * GI ? (SI < 0 && (GI = -GI), eI = GI * KI / SI, AI = GI) : (KI < 0 && (fI = -fI), eI = fI, AI = fI * SI / KI), {
        x: XI + eI,
        y: aI + AI
      }
    }

    function rI(II) {
      let LI = IL(gI(II) + 1).map((() => []));
      return II.nodes().forEach((eI => {
        let AI = II.node(eI),
          XI = AI.rank;
        void 0 !== XI && (LI[XI] || (LI[XI] = []), LI[XI][AI.order] = eI)
      })), LI
    }

    function RI(II, LI, eI, AI) {
      let XI = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (XI.rank = eI, XI.order = AI), EI(II, "border", XI, LI)
    }
    var qI = 65535;

    function tI(II, LI) {
      if (LI.length > qI) {
        let eI = function(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qI,
            eI = [];
          for (let AI = 0; AI < II.length; AI += LI) {
            let XI = II.slice(AI, AI + LI);
            eI.push(XI)
          }
          return eI
        }(LI);
        return II(...eI.map((LI => II(...LI))))
      }
      return II(...LI)
    }

    function gI(II) {
      let LI = II.nodes().map((LI => {
        let eI = II.node(LI).rank;
        return void 0 === eI ? Number.MIN_VALUE : eI
      }));
      return tI(Math.max, LI)
    }

    function PI(II, LI) {
      let eI = Date.now();
      try {
        return LI()
      } finally {
        console.log(II + " time: " + (Date.now() - eI) + "ms")
      }
    }

    function bI(II, LI) {
      return LI()
    }
    var kI = 0;

    function oI(II) {
      return II + "" + ++kI
    }

    function IL(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == LI && (LI = II, II = 0);
      let AI = II => II < LI;
      eI < 0 && (AI = II => LI < II);
      let XI = [];
      for (let aI = II; AI(aI); aI += eI) XI.push(aI);
      return XI
    }

    function LL(II, LI) {
      let eI = {};
      for (let AI of LI) void 0 !== II[AI] && (eI[AI] = II[AI]);
      return eI
    }

    function eL(II, LI) {
      let eI;
      return eI = "string" == typeof LI ? II => II[LI] : LI, Object.entries(II).reduce(((II, LI) => {
        let [AI, XI] = LI;
        return II[AI] = eI(XI, AI), II
      }), {})
    }
    var AL = "\0";

    function XL(II, LI, eI) {
      var AI, XI, aI, KI, SI, fI;
      if (!(II && LI && eI && "edge" === LI.dummy && "edge" === eI.dummy && LI.edgeObj && eI.edgeObj && II[LI.edgeObj.v] && II[eI.edgeObj.v] && II[LI.edgeObj.w] && II[eI.edgeObj.w])) return 0;
      let GI = !0;
      LI.edgeObj.w === eI.edgeObj.w && (GI = !1);
      let uI = GI ? null != (XI = null == (AI = II[LI.edgeObj.v]) ? void 0 : AI.rank) ? XI : NaN : null != (KI = null == (aI = II[LI.edgeObj.w]) ? void 0 : aI.rank) ? KI : NaN,
        yI = Object.entries(II).find((II => {
          var eI, AI;
          return (null == (eI = II[1].edgeObj) ? void 0 : eI.v) === LI.edgeObj.v && (null == (AI = II[1].edgeObj) ? void 0 : AI.w) === LI.edgeObj.w && II[1].rank === uI
        })),
        TI = Object.entries(II).find((II => {
          var LI, AI;
          return (null == (LI = II[1].edgeObj) ? void 0 : LI.v) === eI.edgeObj.v && (null == (AI = II[1].edgeObj) ? void 0 : AI.w) === eI.edgeObj.w && II[1].rank === uI
        }));
      if (!yI || !TI) return 0;
      let HI = null != (SI = yI[1].order) ? SI : NaN,
        vI = null != (fI = TI[1].order) ? fI : NaN;
      return isNaN(HI - vI) ? 0 : HI - vI
    }
    var aL = "3.1.1";

    function KL(II) {
      II._prev._next = II._next, II._next._prev = II._prev, delete II._next, delete II._prev
    }

    function SL(II, LI) {
      if ("_next" !== II && "_prev" !== II) return LI
    }
    var fL = class {
        constructor() {
          XI(this, "_sentinel");
          let II = {};
          II._next = II._prev = II, this._sentinel = II
        }
        dequeue() {
          let II = this._sentinel,
            LI = II._prev;
          if (LI !== II) return KL(LI), LI
        }
        enqueue(II) {
          let LI = this._sentinel;
          II._prev && II._next && KL(II), II._next = LI._next, LI._next._prev = II, LI._next = II, II._prev = LI
        }
        toString() {
          let II = [],
            LI = this._sentinel,
            eI = LI._prev;
          for (; eI !== LI;) II.push(JSON.stringify(eI, SL)), eI = eI._prev;
          return "[" + II.join(", ") + "]"
        }
      },
      GL = () => 1;

    function uL(II, LI) {
      if (II.nodeCount() <= 1) return [];
      let eI = function(II, LI) {
        let eI = new VI,
          AI = 0,
          XI = 0;
        II.nodes().forEach((II => {
          eI.setNode(II, {
            v: II,
            in: 0,
            out: 0
          })
        })), II.edges().forEach((II => {
          let aI = eI.edge(II.v, II.w) || 0,
            KI = LI(II),
            SI = aI + KI;
          eI.setEdge(II.v, II.w, SI);
          let fI = eI.node(II.v),
            GI = eI.node(II.w);
          XI = Math.max(XI, fI.out += KI), AI = Math.max(AI, GI.in += KI)
        }));
        let aI = function(II) {
            let LI = [];
            for (let eI = 0; eI < II; eI++) LI.push(eI);
            return LI
          }(XI + AI + 3).map((() => new fL)),
          KI = AI + 1;
        return eI.nodes().forEach((II => {
          TL(aI, KI, eI.node(II))
        })), {
          graph: eI,
          buckets: aI,
          zeroIdx: KI
        }
      }(II, LI || GL);
      return function(II, LI, eI) {
        var AI;
        let XI, aI = [],
          KI = LI[LI.length - 1],
          SI = LI[0];
        for (; II.nodeCount();) {
          for (; XI = SI.dequeue();) yL(II, LI, eI, XI);
          for (; XI = KI.dequeue();) yL(II, LI, eI, XI);
          if (II.nodeCount())
            for (let KI = LI.length - 2; KI > 0; --KI)
              if (XI = null == (AI = LI[KI]) ? void 0 : AI.dequeue(), XI) {
                aI = aI.concat(yL(II, LI, eI, XI, !0) || []);
                break
              }
        }
        return aI
      }(eI.graph, eI.buckets, eI.zeroIdx).flatMap((LI => II.outEdges(LI.v, LI.w) || []))
    }

    function yL(II, LI, eI, AI, XI) {
      let aI = [],
        KI = XI ? aI : void 0;
      return (II.inEdges(AI.v) || []).forEach((AI => {
        let KI = II.edge(AI),
          SI = II.node(AI.v);
        XI && aI.push({
          v: AI.v,
          w: AI.w
        }), SI.out -= KI, TL(LI, eI, SI)
      })), (II.outEdges(AI.v) || []).forEach((AI => {
        let XI = II.edge(AI),
          aI = AI.w,
          KI = II.node(aI);
        KI.in -= XI, TL(LI, eI, KI)
      })), II.removeNode(AI.v), KI
    }

    function TL(II, LI, eI) {
      var AI, XI, aI;
      eI.out ? eI.in ? null == (aI = II[eI.out - eI.in + LI]) || aI.enqueue(eI) : null == (XI = II[II.length - 1]) || XI.enqueue(eI) : null == (AI = II[0]) || AI.enqueue(eI)
    }

    function HL(II, LI) {
      var eI;
      ("greedy" === II.graph().acyclicer ? uL(II, (eI = II, II => eI.edge(II).weight)) : function(II, LI) {
        let eI = [],
          AI = {},
          XI = {};

        function aI(LI) {
          Object.hasOwn(XI, LI) || (XI[LI] = !0, AI[LI] = !0, II.outEdges(LI).forEach((II => {
            Object.hasOwn(AI, II.w) ? eI.push(II) : aI(II.w)
          })), delete AI[LI])
        }

        function KI(aI) {
          var SI;
          Object.hasOwn(XI, aI) || (XI[aI] = !0, AI[aI] = !0, null == (SI = II.outEdges(aI)) || SI.forEach((XI => {
            var SI, fI;
            Object.hasOwn(AI, XI.w) || (null == (SI = LI.node(aI)) ? void 0 : SI.rank) > (null == (fI = LI.node(XI.w)) ? void 0 : fI.rank) && function(II, LI, eI) {
              let AI = new Set;

              function XI(LI) {
                var aI;
                if (II.sources().includes(LI)) return !0;
                AI.add(LI);
                for (let KI of null != (aI = II.inEdges(LI)) ? aI : [])
                  if ((KI.v !== eI.v || KI.w !== eI.w) && !AI.has(KI.v) && XI(KI.v)) return !0;
                return !1
              }
              return XI(LI)
            }(II, XI.w, XI) ? eI.push(XI) : KI(XI.w)
          })), delete AI[aI])
        }
        let SI = aI;
        return LI && "function" == typeof LI.node && (SI = KI), II.sources().forEach(SI), II.nodes().forEach(SI), eI
      }(II, null != LI ? LI : null)).forEach((LI => {
        let eI = II.edge(LI);
        II.removeEdge(LI), eI.forwardName = LI.name, eI.reversed = !0, II.setEdge(LI.w, LI.v, eI, oI("rev"))
      }))
    }

    function vL(II) {
      II.graph().dummyChains = [], II.edges().forEach((LI => function(II, LI) {
        let eI, AI, XI, aI = LI.v,
          KI = II.node(aI).rank,
          SI = LI.w,
          fI = II.node(SI).rank,
          GI = LI.name,
          uI = II.edge(LI),
          yI = uI.labelRank;
        if (fI === KI + 1) return;
        for (II.removeEdge(LI), XI = 0, ++KI; KI < fI; ++XI, ++KI) uI.points = [], AI = {
          width: 0,
          height: 0,
          edgeLabel: uI,
          edgeObj: LI,
          rank: KI
        }, eI = EI(II, "edge", AI, "_d"), KI === yI && (AI.width = uI.width, AI.height = uI.height, AI.dummy = "edge-label", AI.labelpos = uI.labelpos), II.setEdge(aI, eI, {
          weight: uI.weight
        }, GI), 0 === XI && II.graph().dummyChains.push(eI), aI = eI;
        II.setEdge(aI, SI, {
          weight: uI.weight
        }, GI)
      }(II, LI)))
    }

    function cL(II) {
      let LI = {};
      II.sources().forEach((function eI(AI) {
        let XI = II.node(AI);
        if (Object.hasOwn(LI, AI)) return XI.rank;
        LI[AI] = !0;
        let aI = II.outEdges(AI),
          KI = aI ? aI.map((LI => null == LI ? Number.POSITIVE_INFINITY : eI(LI.w) - II.edge(LI).minlen)) : [],
          SI = tI(Math.min, KI);
        return SI === Number.POSITIVE_INFINITY && (SI = 0), XI.rank = SI
      }))
    }

    function JL(II, LI) {
      return II.node(LI.w).rank - II.node(LI.v).rank - II.edge(LI).minlen
    }
    var BL = function(II) {
      let LI = new VI({
          directed: !1
        }),
        eI = II.nodes();
      if (0 === eI.length) throw new Error("Graph must have at least one node");
      let AI, XI, aI = eI[0],
        KI = II.nodeCount();
      for (LI.setNode(aI, {}); hL(LI, II) < KI && (AI = pL(LI, II), AI);) XI = LI.hasNode(AI.v) ? JL(II, AI) : -JL(II, AI), zL(LI, II, XI);
      return LI
    };

    function hL(II, LI) {
      return II.nodes().forEach((function eI(AI) {
        let XI = LI.nodeEdges(AI);
        XI && XI.forEach((XI => {
          let aI = XI.v,
            KI = AI === aI ? XI.w : aI;
          !II.hasNode(KI) && !JL(LI, XI) && (II.setNode(KI, {}), II.setEdge(AI, KI, {}), eI(KI))
        }))
      })), II.nodeCount()
    }

    function pL(II, LI) {
      return LI.edges().reduce(((eI, AI) => {
        let XI = Number.POSITIVE_INFINITY;
        return II.hasNode(AI.v) !== II.hasNode(AI.w) && (XI = JL(LI, AI)), XI < eI[0] ? [XI, AI] : eI
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function zL(II, LI, eI) {
      II.nodes().forEach((II => LI.node(II).rank += eI))
    }
    var {
      preorder: dL,
      postorder: CL
    } = BI, wL = mL;

    function mL(II) {
      II = function(II) {
        let LI = (new VI).setGraph(II.graph());
        return II.nodes().forEach((eI => LI.setNode(eI, II.node(eI)))), II.edges().forEach((eI => {
          let AI = LI.edge(eI.v, eI.w) || {
              weight: 0,
              minlen: 1
            },
            XI = II.edge(eI);
          LI.setEdge(eI.v, eI.w, {
            weight: AI.weight + XI.weight,
            minlen: Math.max(AI.minlen, XI.minlen)
          })
        })), LI
      }(II), cL(II);
      let LI, eI, AI = BL(II);
      for (WL(AI), UL(AI, II); LI = lL(AI);) eI = nL(AI, II, LI), DL(AI, II, LI, eI)
    }

    function UL(II, LI) {
      let eI = CL(II, II.nodes());
      eI = eI.slice(0, eI.length - 1), eI.forEach((eI => function(II, LI, eI) {
        let AI = II.node(eI).parent,
          XI = II.edge(eI, AI);
        XI.cutvalue = sL(II, LI, eI)
      }(II, LI, eI)))
    }

    function sL(II, LI, eI) {
      let AI = II.node(eI).parent,
        XI = !0,
        aI = LI.edge(eI, AI),
        KI = 0;
      aI || (XI = !1, aI = LI.edge(AI, eI)), KI = aI.weight;
      let SI = LI.nodeEdges(eI);
      return SI && SI.forEach((aI => {
        let SI = aI.v === eI,
          fI = SI ? aI.w : aI.v;
        if (fI !== AI) {
          let AI = SI === XI,
            GI = LI.edge(aI).weight;
          if (KI += AI ? GI : -GI, function(II, LI, eI) {
              return II.hasEdge(LI, eI)
            }(II, eI, fI)) {
            let LI = II.edge(eI, fI).cutvalue;
            KI += AI ? -LI : LI
          }
        }
      })), KI
    }

    function WL(II, LI) {
      arguments.length < 2 && (LI = II.nodes()[0]), FL(II, {}, 1, LI)
    }

    function FL(II, LI, eI, AI, XI) {
      let aI = eI,
        KI = II.node(AI);
      LI[AI] = !0;
      let SI = II.neighbors(AI);
      return SI && SI.forEach((XI => {
        Object.hasOwn(LI, XI) || (eI = FL(II, LI, eI, XI, AI))
      })), KI.low = aI, KI.lim = eI++, XI ? KI.parent = XI : delete KI.parent, eI
    }

    function lL(II) {
      return II.edges().find((LI => II.edge(LI).cutvalue < 0))
    }

    function nL(II, LI, eI) {
      let AI = eI.v,
        XI = eI.w;
      LI.hasEdge(AI, XI) || (AI = eI.w, XI = eI.v);
      let aI = II.node(AI),
        KI = II.node(XI),
        SI = aI,
        fI = !1;
      return aI.lim > KI.lim && (SI = KI, fI = !0), LI.edges().filter((LI => fI === OL(II, II.node(LI.v), SI) && fI !== OL(II, II.node(LI.w), SI))).reduce(((II, eI) => JL(LI, eI) < JL(LI, II) ? eI : II))
    }

    function DL(II, LI, eI, AI) {
      let XI = eI.v,
        aI = eI.w;
      II.removeEdge(XI, aI), II.setEdge(AI.v, AI.w, {}), WL(II), UL(II, LI),
        function(II, LI) {
          let eI = II.nodes().find((LI => !II.node(LI).parent));
          if (!eI) return;
          let AI = dL(II, [eI]);
          AI = AI.slice(1), AI.forEach((eI => {
            let AI = II.node(eI).parent,
              XI = LI.edge(eI, AI),
              aI = !1;
            XI || (XI = LI.edge(AI, eI), aI = !0), LI.node(eI).rank = LI.node(AI).rank + (aI ? XI.minlen : -XI.minlen)
          }))
        }(II, LI)
    }

    function OL(II, LI, eI) {
      return eI.low <= LI.lim && LI.lim <= eI.lim
    }
    mL.initLowLimValues = WL, mL.initCutValues = UL, mL.calcCutValue = sL, mL.leaveEdge = lL, mL.enterEdge = nL, mL.exchangeEdges = DL;
    var ML = function(II) {
      let LI = II.graph().ranker;
      if ("function" == typeof LI) return LI(II);
      switch (LI) {
        case "network-simplex":
        default:
          ZL(II);
          break;
        case "tight-tree":
          ! function(II) {
            cL(II), BL(II)
          }(II);
          break;
        case "longest-path":
          NL(II);
        case "none":
      }
    };
    var NL = cL;

    function ZL(II) {
      wL(II)
    }
    var jL = function(II) {
      let LI = function(II) {
          let LI = {},
            eI = 0;

          function AI(XI) {
            let aI = eI;
            II.children(XI).forEach(AI), LI[XI] = {
              low: aI,
              lim: eI++
            }
          }
          return II.children(AL).forEach(AI), LI
        }(II),
        eI = II.graph();
      if (!Array.isArray(eI.dummyChains)) return;
      eI.dummyChains.forEach((eI => {
        let AI = II.node(eI),
          XI = AI.edgeObj,
          aI = function(II, LI, eI, AI) {
            let XI, aI = [],
              KI = [],
              SI = Math.min(LI[eI].low, LI[AI].low),
              fI = Math.max(LI[eI].lim, LI[AI].lim);
            XI = eI;
            do {
              XI = II.parent(XI), aI.push(XI)
            } while (XI && (LI[XI].low > SI || fI > LI[XI].lim));
            let GI = XI,
              uI = AI;
            for (;
              (uI = II.parent(uI)) !== GI;) KI.push(uI);
            return {
              path: aI.concat(KI.reverse()),
              lca: GI
            }
          }(II, LI, XI.v, XI.w),
          KI = aI.path,
          SI = aI.lca,
          fI = 0,
          GI = KI[fI],
          uI = !0;
        for (; eI !== XI.w;) {
          if (AI = II.node(eI), uI) {
            for (;
              (GI = KI[fI]) !== SI && II.node(GI).maxRank < AI.rank;) fI++;
            GI === SI && (uI = !1)
          }
          if (!uI) {
            for (; fI < KI.length - 1 && II.node(KI[fI + 1]).minRank <= AI.rank;) fI++;
            GI = KI[fI]
          }
          void 0 !== GI && II.setParent(eI, GI), eI = II.successors(eI)[0]
        }
      }))
    };

    function QL(II) {
      let LI = EI(II, "root", {}, "_root"),
        eI = function(II) {
          let LI = {};

          function eI(AI, XI) {
            let aI = II.children(AI);
            aI && aI.length && aI.forEach((II => eI(II, XI + 1))), LI[AI] = XI
          }
          return II.children(AL).forEach((II => eI(II, 1))), LI
        }(II),
        AI = Object.values(eI),
        XI = tI(Math.max, AI) - 1,
        aI = 2 * XI + 1;
      II.graph().nestingRoot = LI, II.edges().forEach((LI => II.edge(LI).minlen *= aI));
      let KI = function(II) {
        return II.edges().reduce(((LI, eI) => LI + II.edge(eI).weight), 0)
      }(II) + 1;
      II.children(AL).forEach((AI => {
        iL(II, LI, aI, KI, XI, eI, AI)
      })), II.graph().nodeRankFactor = aI
    }

    function iL(II, LI, eI, AI, XI, aI, KI) {
      var SI;
      let fI = II.children(KI);
      if (!fI.length) return void(KI !== LI && II.setEdge(LI, KI, {
        weight: 0,
        minlen: eI
      }));
      let GI = RI(II, "_bt"),
        uI = RI(II, "_bb"),
        yI = II.node(KI);
      II.setParent(GI, KI), yI.borderTop = GI, II.setParent(uI, KI), yI.borderBottom = uI, fI.forEach((SI => {
        var fI;
        iL(II, LI, eI, AI, XI, aI, SI);
        let yI = II.node(SI),
          TI = yI.borderTop ? yI.borderTop : SI,
          HI = yI.borderBottom ? yI.borderBottom : SI,
          vI = yI.borderTop ? AI : 2 * AI,
          cI = TI !== HI ? 1 : XI - (null != (fI = aI[KI]) ? fI : 0) + 1;
        II.setEdge(GI, TI, {
          weight: vI,
          minlen: cI,
          nestingEdge: !0
        }), II.setEdge(HI, uI, {
          weight: vI,
          minlen: cI,
          nestingEdge: !0
        })
      })), II.parent(KI) || II.setEdge(LI, GI, {
        weight: 0,
        minlen: XI + (null != (SI = aI[KI]) ? SI : 0)
      })
    }
    var VL = function(II) {
      II.children(AL).forEach((function LI(eI) {
        let AI = II.children(eI),
          XI = II.node(eI);
        if (AI.length && AI.forEach(LI), XI && Object.hasOwn(XI, "minRank")) {
          XI.borderLeft = [], XI.borderRight = [];
          for (let LI = XI.minRank, AI = XI.maxRank + 1; LI < AI; ++LI) EL(II, "borderLeft", "_bl", eI, XI, LI), EL(II, "borderRight", "_br", eI, XI, LI)
        }
      }))
    };

    function EL(II, LI, eI, AI, XI, aI) {
      let KI = {
          width: 0,
          height: 0,
          rank: aI,
          borderType: LI
        },
        SI = XI[LI][aI - 1],
        fI = EI(II, "border", KI, eI);
      XI[LI][aI] = fI, II.setParent(fI, AI), SI && II.setEdge(SI, fI, {
        weight: 1
      })
    }

    function xL(II) {
      var LI;
      let eI = null == (LI = II.graph().rankdir) ? void 0 : LI.toLowerCase();
      ("bt" === eI || "rl" === eI) && function(II) {
        II.nodes().forEach((LI => RL(II.node(LI)))), II.edges().forEach((LI => {
          var eI;
          let AI = II.edge(LI);
          null == (eI = AI.points) || eI.forEach(RL), Object.hasOwn(AI, "y") && RL(AI)
        }))
      }(II), ("lr" === eI || "rl" === eI) && (function(II) {
        II.nodes().forEach((LI => qL(II.node(LI)))), II.edges().forEach((LI => {
          var eI;
          let AI = II.edge(LI);
          null == (eI = AI.points) || eI.forEach(qL), Object.hasOwn(AI, "x") && qL(AI)
        }))
      }(II), YL(II))
    }

    function YL(II) {
      II.nodes().forEach((LI => rL(II.node(LI)))), II.edges().forEach((LI => rL(II.edge(LI))))
    }

    function rL(II) {
      let LI = II.width;
      II.width = II.height, II.height = LI
    }

    function RL(II) {
      II.y = -II.y
    }

    function qL(II) {
      let LI = II.x;
      II.x = II.y, II.y = LI
    }

    function tL(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        eI = {},
        AI = II.nodes().filter((LI => !II.children(LI).length)),
        XI = AI.map((LI => II.node(LI).rank)),
        aI = IL(tI(Math.max, XI) + 1).map((() => []));
      return AI.sort(((LI, eI) => II.node(LI).rank - II.node(eI).rank)).forEach((function AI(XI) {
        if (eI[XI]) return;
        eI[XI] = !0;
        let KI = II.node(XI);
        aI[KI.rank].push(XI);
        let SI = II.successors(XI);
        SI && [...SI].sort(((eI, AI) => function(eI, AI) {
          let XI = II.node(eI),
            aI = II.node(AI);
          return XL(LI, XI, aI)
        }(eI, AI))).forEach(AI)
      })), aI
    }

    function gL(II, LI) {
      let eI = 0;
      for (let AI = 1; AI < LI.length; ++AI) eI += PL(II, LI[AI - 1], LI[AI]);
      return eI
    }

    function PL(II, LI, eI) {
      let AI = function(II, LI) {
          return II.reduce(((II, eI, AI) => (II[eI] = LI[AI], II)), {})
        }(eI, eI.map(((II, LI) => LI))),
        XI = LI.flatMap((LI => {
          let eI = II.outEdges(LI);
          return eI ? eI.map((LI => ({
            pos: AI[LI.w],
            weight: II.edge(LI).weight
          }))).sort(((II, LI) => II.pos - LI.pos)) : []
        })),
        aI = 1;
      for (; aI < eI.length;) aI <<= 1;
      let KI = 2 * aI - 1;
      aI -= 1;
      let SI = new Array(KI).fill(0),
        fI = 0;
      return XI.forEach((II => {
        let LI = II.pos + aI;
        SI[LI] += II.weight;
        let eI = 0;
        for (; LI > 0;) LI % 2 && (eI += SI[LI + 1]), LI = LI - 1 >> 1, SI[LI] += II.weight;
        fI += II.weight * eI
      })), fI
    }

    function bL(II, LI) {
      let eI = {};
      return II.forEach(((II, LI) => {
          let AI = {
            indegree: 0,
            in: [],
            out: [],
            vs: [II.v],
            i: LI
          };
          void 0 !== II.barycenter && (AI.barycenter = II.barycenter, AI.weight = II.weight), eI[II.v] = AI
        })), LI.edges().forEach((II => {
          let LI = eI[II.v],
            AI = eI[II.w];
          void 0 !== LI && void 0 !== AI && (AI.indegree++, LI.out.push(AI))
        })),
        function(II) {
          let LI = [];

          function eI(II) {
            return LI => {
              LI.merged || (void 0 === LI.barycenter || void 0 === II.barycenter || LI.barycenter >= II.barycenter) && function(II, LI) {
                let eI = 0,
                  AI = 0;
                II.weight && (eI += II.barycenter * II.weight, AI += II.weight), LI.weight && (eI += LI.barycenter * LI.weight, AI += LI.weight), II.vs = LI.vs.concat(II.vs), II.barycenter = eI / AI, II.weight = AI, II.i = Math.min(LI.i, II.i), LI.merged = !0
              }(II, LI)
            }
          }

          function AI(LI) {
            return eI => {
              eI.in.push(LI), 0 === --eI.indegree && II.push(eI)
            }
          }
          for (; II.length;) {
            let XI = II.pop();
            LI.push(XI), XI.in.reverse().forEach(eI(XI)), XI.out.forEach(AI(XI))
          }
          return LI.filter((II => !II.merged)).map((II => LL(II, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(eI).filter((II => !II.indegree)))
    }

    function kL(II, LI, eI, AI, XI) {
      let aI = {},
        KI = null,
        SI = null,
        fI = XI;
      "boolean" == typeof LI ? (fI = LI, aI = {}) : LI && (aI = LI, KI = null != eI ? eI : null, SI = null != AI ? AI : null);
      let GI = function(II, LI) {
          let eI = {
            lhs: [],
            rhs: []
          };
          return II.forEach((II => {
            LI(II) ? eI.lhs.push(II) : eI.rhs.push(II)
          })), eI
        }(II, (II => Object.hasOwn(II, "barycenter"))),
        uI = GI.lhs,
        yI = GI.rhs.sort(((II, LI) => LI.i - II.i)),
        TI = [],
        HI = 0,
        vI = 0,
        cI = 0;
      uI.sort(function(II, LI, eI) {
        return (AI, XI) => {
          if (AI.barycenter < XI.barycenter) return -1;
          if (AI.barycenter > XI.barycenter) return 1;
          if (II && ("string" == typeof AI.vs[0] || "string" == typeof XI.vs[0])) {
            let eI = II.node(AI.vs[0]),
              aI = II.node(XI.vs[0]),
              KI = XL(LI, eI, aI);
            if (0 !== KI) return KI
          }
          return eI ? XI.i - AI.i : AI.i - XI.i
        }
      }(SI, KI, !!fI));
      for (let [BI, hI] of Object.entries(aI)) {
        let II = uI.findIndex((II => II.vs[0] === BI));
        uI.splice(II + 1, 0, hI)
      }
      cI = oL(TI, yI, cI), uI.forEach((II => {
        cI += II.vs.length, TI.push(II.vs), HI += II.barycenter * II.weight, vI += II.weight, cI = oL(TI, yI, cI)
      }));
      let JI = {
        vs: TI.flat(1)
      };
      return vI && (JI.barycenter = HI / vI, JI.weight = vI), JI
    }

    function oL(II, LI, eI) {
      let AI;
      for (; LI.length && (AI = LI[LI.length - 1]).i <= eI;) LI.pop(), II.push(AI.vs), eI++;
      return eI
    }

    function Ie(II, LI, eI, AI, XI) {
      var aI, KI, SI, fI, GI, uI, yI, TI, HI, vI, cI;
      let JI = null,
        BI = XI;
      "boolean" == typeof AI ? (BI = AI, JI = null) : void 0 !== AI && (JI = AI);
      let hI = II.children(LI),
        pI = II.node(LI),
        zI = pI ? pI.borderLeft : void 0,
        dI = pI ? pI.borderRight : void 0,
        CI = {};
      zI && (hI = hI.filter((II => II !== zI && II !== dI)));
      let wI = function(II) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((LI => {
          let eI = II.inEdges(LI);
          if (!eI || !eI.length) return {
            v: LI
          };
          {
            let AI = eI.reduce(((LI, eI) => {
              let AI = II.edge(eI),
                XI = II.node(eI.v);
              return {
                sum: LI.sum + AI.weight * XI.order,
                weight: LI.weight + AI.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: LI,
              barycenter: AI.sum / AI.weight,
              weight: AI.weight
            }
          }
        }))
      }(II, hI);
      wI.forEach((LI => {
        if (II.children(LI.v).length) {
          let {
            result: AI
          } = Ie(II, LI.v, eI, JI, BI);
          CI[LI.v] = AI, Object.hasOwn(AI, "barycenter") && function(II, LI) {
            void 0 !== II.barycenter ? (II.barycenter = (II.barycenter * II.weight + LI.barycenter * LI.weight) / (II.weight + LI.weight), II.weight += LI.weight) : (II.barycenter = LI.barycenter, II.weight = LI.weight)
          }(LI, AI)
        }
      }));
      let mI = bL(wI, eI);
      ! function(II, LI) {
        II.forEach((II => {
          II.vs = II.vs.flatMap((II => LI[II] ? LI[II].vs : II))
        }))
      }(mI, CI);
      let UI = {},
        sI = !1;
      for (let FI = 0; FI < mI.length; FI++)
        for (let LI = FI + 1; LI < mI.length; LI++)
          if (mI[FI] && mI[LI] && null != (aI = mI[FI]) && aI.barycenter && null != (KI = mI[LI]) && KI.barycenter && (null == (SI = mI[FI]) ? void 0 : SI.barycenter) === mI[LI].barycenter) {
            let eI = null != (GI = null == (fI = mI[FI]) ? void 0 : fI.vs[0]) ? GI : "",
              AI = null != (yI = null == (uI = mI[LI]) ? void 0 : uI.vs[0]) ? yI : "",
              XI = II.node(eI),
              aI = II.node(AI);
            if ("edge" === XI.dummy && "edge" === aI.dummy && (null == (TI = XI.edgeObj) ? void 0 : TI.v) === (null == (HI = aI.edgeObj) ? void 0 : HI.v) && (null == (vI = XI.edgeObj) ? void 0 : vI.w) === (null == (cI = aI.edgeObj) ? void 0 : cI.w)) {
              if (XI.edgeLabel.reversed) {
                UI[AI] = mI[FI], mI.splice(FI, 1), FI--;
                break
              }
              UI[eI] = mI[LI], mI.splice(LI, 1), LI--
            } else sI = !0
          } let WI = kL(mI, UI, JI, II, BI);
      if (zI && dI) {
        WI.vs = [zI, WI.vs, dI].flat(1);
        let LI = II.predecessors(zI);
        if (LI && LI.length) {
          let eI = II.node(LI[0]),
            AI = II.predecessors(dI),
            XI = II.node(AI[0]);
          Object.hasOwn(WI, "barycenter") || (WI.barycenter = 0, WI.weight = 0), WI.barycenter = (WI.barycenter * WI.weight + eI.order + XI.order) / (WI.weight + 2), WI.weight += 2
        }
      }
      return Object.defineProperty(WI, "result", {
        value: WI,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(WI, "usedBias", {
        value: sI,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), WI
    }

    function Le(II, LI, eI, AI) {
      AI || (AI = II.nodes());
      let XI = function(II) {
          let LI;
          for (; II.hasNode(LI = oI("_root")););
          return LI
        }(II),
        aI = new VI({
          compound: !0
        }).setGraph({
          root: XI
        }).setDefaultNodeLabel((LI => II.node(LI)));
      return AI.forEach((AI => {
        let KI = II.node(AI),
          SI = II.parent(AI);
        if (KI.rank === LI || KI.minRank <= LI && LI <= KI.maxRank) {
          aI.setNode(AI), aI.setParent(AI, SI || XI);
          let fI = II[eI](AI);
          fI && fI.forEach((LI => {
            let eI = LI.v === AI ? LI.w : LI.v,
              XI = aI.edge(eI, AI),
              KI = void 0 !== XI ? XI.weight : 0;
            aI.setEdge(eI, AI, {
              weight: II.edge(LI).weight + KI
            })
          })), Object.hasOwn(KI, "minRank") && aI.setNode(AI, {
            borderLeft: KI.borderLeft[LI],
            borderRight: KI.borderRight[LI]
          })
        }
      })), aI
    }

    function ee(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof LI.customOrder) return void LI.customOrder(II, ee);
      let AI = gI(II),
        XI = Ae(II, IL(1, AI + 1), "inEdges"),
        aI = Ae(II, IL(AI - 1, -1, -1), "outEdges"),
        KI = tL(II, eI);
      if (ae(II, KI), LI.disableOptimalOrderHeuristic) return;
      let SI, fI = Number.POSITIVE_INFINITY,
        GI = LI.constraints || [];
      for (let uI = 0, yI = 0; yI < 4; ++uI, ++yI) {
        Xe(uI % 2 ? XI : aI, uI % 4 >= 2, GI, eI), KI = rI(II);
        let LI = gL(II, KI);
        LI < fI ? (yI = 0, SI = Object.assign({}, KI), fI = LI) : LI === fI && (SI = structuredClone(KI))
      }
      ae(II, SI)
    }

    function Ae(II, LI, eI) {
      let AI = new Map,
        XI = (II, LI) => {
          AI.has(II) || AI.set(II, []), AI.get(II).push(LI)
        };
      for (let aI of II.nodes()) {
        let LI = II.node(aI);
        if ("number" == typeof LI.rank && XI(LI.rank, aI), "number" == typeof LI.minRank && "number" == typeof LI.maxRank)
          for (let II = LI.minRank; II <= LI.maxRank; II++) II !== LI.rank && XI(II, aI)
      }
      return LI.map((function(LI) {
        return Le(II, LI, eI, AI.get(LI) || [])
      }))
    }

    function Xe(II, LI, eI, AI) {
      let XI = !0,
        aI = new VI;
      II.forEach((function(II) {
        eI.forEach((II => aI.setEdge(II.left, II.right)));
        let KI = II.graph().root,
          {
            result: SI,
            usedBias: fI
          } = Ie(II, KI, aI, AI, XI);
        LI && fI && (XI = !XI), SI.vs.forEach(((LI, eI) => II.node(LI).order = eI)),
          function(II, LI, eI) {
            let AI, XI = {};
            eI.forEach((eI => {
              let aI, KI, SI = II.parent(eI);
              for (; SI;) {
                if (aI = II.parent(SI), aI ? (KI = XI[aI], XI[aI] = SI) : (KI = AI, AI = SI), KI && KI !== SI) return void LI.setEdge(KI, SI);
                SI = aI
              }
            }))
          }(II, aI, SI.vs)
      }))
    }

    function ae(II, LI) {
      Object.values(LI).forEach((LI => LI.forEach(((LI, eI) => II.node(LI).order = eI))))
    }

    function Ke(II, LI, eI) {
      if (LI > eI) {
        let II = LI;
        LI = eI, eI = II
      }
      let AI = II[LI];
      AI || (II[LI] = AI = {}), AI[eI] = !0
    }

    function Se(II, LI, eI) {
      if (LI > eI) {
        let II = LI;
        LI = eI, eI = II
      }
      let AI = II[LI];
      return void 0 !== AI && Object.hasOwn(AI, eI)
    }

    function fe(II, LI, eI, AI) {
      let XI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        aI = {},
        KI = function(II, LI, eI, AI) {
          let XI = new VI,
            aI = II.graph(),
            KI = function(II, LI, eI) {
              return (AI, XI, aI) => {
                let KI, SI = AI.node(XI),
                  fI = AI.node(aI),
                  GI = 0;
                if (GI += SI.width / 2, Object.hasOwn(SI, "labelpos")) switch (SI.labelpos.toLowerCase()) {
                  case "l":
                    KI = -SI.width / 2;
                    break;
                  case "r":
                    KI = SI.width / 2
                }
                if (KI && (GI += eI ? KI : -KI), KI = void 0, GI += (SI.dummy ? LI : II) / 2, GI += (fI.dummy ? LI : II) / 2, GI += fI.width / 2, Object.hasOwn(fI, "labelpos")) switch (fI.labelpos.toLowerCase()) {
                  case "l":
                    KI = fI.width / 2;
                    break;
                  case "r":
                    KI = -fI.width / 2
                }
                return KI && (GI += eI ? KI : -KI), GI
              }
            }(aI.nodesep, aI.edgesep, AI);
          return LI.forEach((LI => {
            let AI;
            LI.forEach((LI => {
              let aI = eI[LI];
              if (void 0 !== aI) {
                if (XI.setNode(aI), void 0 !== AI) {
                  let SI = eI[AI];
                  if (void 0 !== SI) {
                    let eI = XI.edge(SI, aI);
                    XI.setEdge(SI, aI, Math.max(KI(II, LI, AI), eI || 0))
                  }
                }
                AI = LI
              }
            }))
          })), XI
        }(II, LI, eI, XI),
        SI = XI ? "borderLeft" : "borderRight";

      function fI(II, LI) {
        let eI = KI.nodes().slice(),
          AI = {},
          XI = eI.pop();
        for (; XI;) {
          if (AI[XI]) II(XI);
          else {
            AI[XI] = !0, eI.push(XI);
            for (let II of LI(XI)) eI.push(II)
          }
          XI = eI.pop()
        }
      }
      return fI((function(II) {
        let LI = KI.inEdges(II);
        aI[II] = LI ? LI.reduce(((II, LI) => {
          var eI;
          let AI = null != (eI = aI[LI.v]) ? eI : 0,
            XI = KI.edge(LI);
          return Math.max(II, AI + (void 0 !== XI ? XI : 0))
        }), 0) : 0
      }), (function(II) {
        return KI.predecessors(II) || []
      })), fI((function(LI) {
        let eI = KI.outEdges(LI),
          AI = Number.POSITIVE_INFINITY;
        eI && (AI = eI.reduce(((II, LI) => {
          let eI = aI[LI.w],
            AI = KI.edge(LI);
          return Math.min(II, (void 0 !== eI ? eI : 0) - (void 0 !== AI ? AI : 0))
        }), Number.POSITIVE_INFINITY));
        let XI = II.node(LI);
        AI !== Number.POSITIVE_INFINITY && XI.borderType !== SI && (aI[LI] = Math.max(void 0 !== aI[LI] ? aI[LI] : 0, AI))
      }), (function(II) {
        return KI.successors(II) || []
      })), Object.keys(AI).forEach((II => {
        var LI;
        let AI = eI[II];
        void 0 !== AI && (aI[II] = null != (LI = aI[AI]) ? LI : 0)
      })), aI
    }

    function Ge(II, LI) {
      let eI, AI = rI(II),
        XI = Object.assign(function(II, LI) {
          let eI = {};
          return LI.length && LI.reduce((function(LI, AI) {
            let XI = 0,
              aI = 0,
              KI = LI.length,
              SI = AI[AI.length - 1];
            return AI.forEach(((LI, fI) => {
              let GI = function(II, LI) {
                  if (II.node(LI).dummy) {
                    let eI = II.predecessors(LI);
                    if (eI) return eI.find((LI => II.node(LI).dummy))
                  }
                }(II, LI),
                uI = GI ? II.node(GI).order : KI;
              (GI || LI === SI) && (AI.slice(aI, fI + 1).forEach((LI => {
                let AI = II.predecessors(LI);
                AI && AI.forEach((AI => {
                  let aI = II.node(AI),
                    KI = aI.order;
                  (KI < XI || uI < KI) && (!aI.dummy || !II.node(LI).dummy) && Ke(eI, AI, LI)
                }))
              })), aI = fI + 1, XI = uI)
            })), AI
          })), eI
        }(II, AI), function(II, LI) {
          let eI = {};

          function AI(LI, AI, XI, aI, KI) {
            IL(AI, XI).forEach((AI => {
              let XI = LI[AI];
              if (void 0 !== XI && II.node(XI).dummy) {
                let LI = II.predecessors(XI);
                LI && LI.forEach((LI => {
                  if (void 0 === LI) return;
                  let AI = II.node(LI);
                  AI.dummy && (AI.order < aI || AI.order > KI) && Ke(eI, LI, XI)
                }))
              }
            }))
          }
          return LI.length && LI.reduce((function(LI, eI) {
            let XI = -1,
              aI = -1,
              KI = 0;
            return eI.forEach(((SI, fI) => {
              if ("border" === II.node(SI).dummy) {
                let LI = II.predecessors(SI);
                if (LI && LI.length) {
                  let SI = LI[0];
                  if (void 0 === SI) return;
                  aI = II.node(SI).order, AI(eI, KI, fI, XI, aI), KI = fI, XI = aI
                }
              }
              AI(eI, KI, eI.length, aI, LI.length)
            })), eI
          })), eI
        }(II, AI)),
        aI = {};
      ["u", "d"].forEach((KI => {
        eI = "u" === KI ? AI : Object.values(AI).reverse(), ["l", "r"].forEach((AI => {
          "r" === AI && (eI = eI.map((II => Object.values(II).reverse())));
          let SI = function(II, LI, eI, AI, XI) {
              let aI = {},
                KI = {},
                SI = {};
              return LI.forEach((II => {
                II.forEach(((II, LI) => {
                  aI[II] = II, KI[II] = II, SI[II] = LI
                }))
              })), LI.forEach((LI => {
                let fI = -1,
                  GI = -1,
                  uI = !1,
                  yI = LI,
                  TI = LI.findIndex((LI => (null == XI ? void 0 : XI.includes(LI)) || ue(LI, II, XI)));
                TI > 0 && (yI = [LI[TI], ...LI.slice(0, TI), ...LI.slice(TI + 1)], uI = !0), yI.forEach((LI => {
                  var yI;
                  let TI = AI(LI);
                  if (TI && TI.length) {
                    null != XI && XI.includes(LI) && (TI = TI.filter((LI => ue(LI, II, XI))));
                    let AI = TI.sort(((II, LI) => {
                        let eI = SI[II],
                          AI = SI[LI];
                        return (void 0 !== eI ? eI : 0) - (void 0 !== AI ? AI : 0)
                      })),
                      HI = (AI.length - 1) / 2;
                    for (let II = Math.floor(HI), XI = Math.ceil(HI); II <= XI; ++II) {
                      let XI = AI[II];
                      if (void 0 === XI) continue;
                      let TI = SI[XI];
                      if (void 0 !== TI && KI[LI] === LI && fI < TI && SI[XI] !== GI && !Se(eI, LI, XI)) {
                        let II = aI[XI];
                        void 0 !== II && (KI[XI] = LI, KI[LI] = aI[LI] = II, fI = TI, uI && (fI = -1, GI = null != (yI = SI[XI]) ? yI : -1, uI = !1))
                      }
                    }
                  }
                }))
              })), {
                root: aI,
                align: KI
              }
            }(II, eI, XI, (LI => ("u" === KI ? II.predecessors(LI) : II.successors(LI)) || []), LI),
            fI = fe(II, eI, SI.root, SI.align, "r" === AI);
          "r" === AI && (fI = eL(fI, (II => -II))), aI[KI + AI] = fI
        }))
      }));
      let KI = function(II, LI) {
        return Object.values(LI).reduce(((LI, eI) => {
          let AI = Number.NEGATIVE_INFINITY,
            XI = Number.POSITIVE_INFINITY;
          Object.entries(eI).forEach((LI => {
            let [eI, aI] = LI, KI = function(II, LI) {
              return II.node(LI).width
            }(II, eI) / 2;
            AI = Math.max(aI + KI, AI), XI = Math.min(aI - KI, XI)
          }));
          let aI = AI - XI;
          return aI < LI[0] && (LI = [aI, eI]), LI
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(II, aI);
      return function(II, LI) {
          let eI = Object.values(LI),
            AI = tI(Math.min, eI),
            XI = tI(Math.max, eI);
          ["u", "d"].forEach((eI => {
            ["l", "r"].forEach((aI => {
              let KI = eI + aI,
                SI = II[KI];
              if (!SI || SI === LI) return;
              let fI = Object.values(SI),
                GI = AI - tI(Math.min, fI);
              "l" !== aI && (GI = XI - tI(Math.max, fI)), GI && (II[KI] = eL(SI, (II => II + GI)))
            }))
          }))
        }(aI, KI),
        function(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            eI = II.ul;
          return eI ? eL(eI, ((eI, AI) => {
            var XI, aI;
            if (LI) {
              let eI = LI.toLowerCase(),
                XI = II[eI];
              if (XI && void 0 !== XI[AI]) return XI[AI]
            }
            let KI = Object.values(II).map((II => {
              let LI = II[AI];
              return void 0 !== LI ? LI : 0
            })).sort(((II, LI) => II - LI));
            return ((null != (XI = KI[1]) ? XI : 0) + (null != (aI = KI[2]) ? aI : 0)) / 2
          })) : {}
        }(aI, II.graph().align)
    }

    function ue(II, LI, eI) {
      var AI;
      if (!eI) return !1;
      let XI = null == (AI = LI.node(II)) ? void 0 : AI.edgeObj;
      if (!XI || LI.node(II).edgeLabel.reversed) return !1;
      let aI = eI.indexOf(null == XI ? void 0 : XI.v),
        KI = eI.indexOf(null == XI ? void 0 : XI.w);
      return -1 !== aI && -1 !== KI && aI === (KI + 1) % eI.length || aI === (KI - 1) % eI.length
    }

    function ye(II, LI) {
      (function(II) {
        let LI = rI(II),
          eI = II.graph(),
          AI = eI.ranksep,
          XI = eI.rankalign,
          aI = 0;
        LI.forEach((LI => {
          let eI = LI.reduce(((LI, eI) => {
            var AI;
            let XI = null != (AI = II.node(eI).height) ? AI : 0;
            return LI > XI ? LI : XI
          }), 0);
          LI.forEach((LI => {
            let AI = II.node(LI);
            AI.y = "top" === XI ? aI + AI.height / 2 : "bottom" === XI ? aI + eI - AI.height / 2 : aI + eI / 2
          })), aI += eI + AI
        }))
      })(II = xI(II)), Object.entries(Ge(II, LI)).forEach((LI => {
        let [eI, AI] = LI;
        return II.node(eI).x = AI
      }))
    }
    var Te = new WeakMap;

    function He(II) {
      return ce(II, bI, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), II
    }

    function ve(II, LI, eI) {
      let AI = LI;
      for (; void 0 !== AI;) {
        let LI = II.parent(AI);
        if (LI === eI) return AI;
        AI = LI
      }
    }

    function ce(II, LI, eI) {
      var AI;
      let XI = II.nodes().filter((LI => II.children(LI).length)),
        aI = {};
      XI.forEach((AI => {
        let XI = II.node(AI);
        if (XI && XI.rankdir) {
          let KI = new VI({
            multigraph: !0,
            compound: !0
          });
          KI.setGraph({
            rankdir: XI.rankdir
          });
          let SI = II.children(AI);
          SI.forEach((LI => {
            let eI = {
              ...II.node(LI)
            };
            KI.setNode(LI, eI);
            let XI = II.parent(LI);
            XI && XI !== AI && SI.includes(XI) && KI.setParent(LI, XI)
          }));
          let fI = new Set;
          II.edges().forEach((LI => {
            let eI = ve(II, LI.v, AI),
              XI = ve(II, LI.w, AI);
            if (eI && XI && eI !== XI) {
              let AI = `${eI}\0${XI}`;
              fI.has(AI) || (fI.add(AI), KI.setEdge(eI, XI, {
                ...II.edge(LI)
              }))
            }
          })), ce(KI, LI, eI);
          let GI = se(KI);
          Je(GI, LI, eI, null), Be(KI, GI);
          let uI = 1 / 0,
            yI = 1 / 0,
            TI = -1 / 0,
            HI = -1 / 0;
          KI.nodes().forEach((II => {
            if (II === AI) return;
            let LI = KI.node(II);
            LI && "number" == typeof LI.x && "number" == typeof LI.y && "number" == typeof LI.width && "number" == typeof LI.height && (uI = Math.min(uI, LI.x - LI.width / 2), TI = Math.max(TI, LI.x + LI.width / 2), yI = Math.min(yI, LI.y - LI.height / 2), HI = Math.max(HI, LI.y + LI.height / 2))
          })), (!isFinite(uI) || !isFinite(yI) || !isFinite(TI) || !isFinite(HI)) && (uI = yI = 0, TI = HI = 0);
          let vI = TI - uI,
            cI = HI - yI;
          aI[AI] = {
            minX: uI,
            de: yI,
            maxX: TI,
            Ce: HI,
            width: vI,
            height: cI,
            offsetX: uI,
            offsetY: yI
          }, XI._dagreClusterSubgraph = KI
        }
      }));
      let KI = [],
        SI = new Map;
      XI.forEach((LI => {
        let eI = II.node(LI);
        eI && eI.rankdir && aI[LI] && SI.set(LI, (II.children(LI) || []).filter((II => II !== LI)))
      }));
      let fI = new Set([...SI.values()].flat()),
        GI = new Map;
      SI.forEach(((LI, eI) => {
        fI.has(eI) || GI.set(eI, (LI => {
          let eI = [],
            AI = (II.children(LI) || []).filter((II => II !== LI));
          for (; AI.length > 0;) {
            let LI = AI.shift();
            eI.push(LI), (II.children(LI) || []).filter((II => II !== LI)).forEach((II => AI.push(II)))
          }
          return eI
        })(eI))
      }));
      let uI = new Set([...GI.values()].flat()),
        yI = II => {
          for (let [LI, eI] of GI)
            if (eI.includes(II)) return LI;
          return II
        },
        TI = [];
      II.edges().forEach((LI => {
        (uI.has(LI.v) || uI.has(LI.w)) && TI.push({
          edge: LI,
          label: II.edge(LI)
        })
      }));
      let HI = new Map;
      uI.forEach((LI => {
        let eI = II.parent(LI);
        HI.set(LI, "string" == typeof eI ? eI : void 0)
      })), GI.forEach(((LI, eI) => {
        let AI = II.node(eI),
          XI = [];
        LI.forEach((LI => {
          let eI = II.node(LI);
          eI && (XI.push({
            id: LI,
            node: eI,
            parent: HI.get(LI)
          }), II.removeNode(LI))
        }));
        let SI = TI.filter((II => {
            let {
              edge: eI
            } = II;
            return LI.includes(eI.v) || LI.includes(eI.w)
          })),
          fI = aI[eI];
        AI && (KI.push({
          clusterId: eI,
          subgraph: AI._dagreClusterSubgraph,
          bounds: fI,
          children: LI,
          removedNodes: XI,
          removedEdges: SI
        }), AI.width = fI.width, AI.height = fI.height)
      }));
      let vI = new Set;
      TI.forEach((LI => {
        let {
          edge: eI,
          label: AI
        } = LI, XI = yI(eI.v), aI = yI(eI.w);
        if (XI !== aI && II.hasNode(XI) && II.hasNode(aI)) {
          let LI = `${XI}\0${aI}`;
          vI.has(LI) || (vI.add(LI), II.setEdge(XI, aI, {
            ...AI,
            width: 0,
            height: 0
          }))
        }
      }));
      let cI = se(II),
        JI = Je(cI, LI, eI, null != (AI = Te.get(II)) ? AI : null);
      Te.set(II, JI), Be(II, cI), vI.forEach((LI => {
        let eI = LI.indexOf("\0"),
          AI = LI.slice(0, eI),
          XI = LI.slice(eI + 1);
        II.hasEdge(AI, XI) && II.removeEdge(AI, XI)
      })), KI.forEach((LI => {
        let {
          clusterId: eI,
          subgraph: AI,
          bounds: XI,
          removedNodes: aI,
          removedEdges: KI
        } = LI;
        var SI, fI;
        let GI = II.node(eI),
          uI = null != (SI = null == GI ? void 0 : GI.x) ? SI : 0,
          yI = null != (fI = null == GI ? void 0 : GI.y) ? fI : 0,
          TI = (XI.minX + XI.maxX) / 2,
          HI = (XI.de + XI.Ce) / 2;
        aI.forEach((LI => {
          let {
            id: eI,
            node: AI,
            parent: XI
          } = LI;
          II.setNode(eI, AI), void 0 !== XI && II.setParent(eI, XI)
        })), KI.forEach((LI => {
          let {
            edge: eI,
            label: AI
          } = LI;
          II.setEdge(eI, AI)
        })), AI.nodes().forEach((LI => {
          if (LI === eI) return;
          let XI = AI.node(LI),
            aI = II.node(LI);
          aI && XI && "number" == typeof XI.x && "number" == typeof XI.y && (aI.x = uI + (XI.x - TI), aI.y = yI + (XI.y - HI))
        })), delete GI._dagreClusterSubgraph
      })), XI.forEach((LI => {
        var eI, AI;
        let XI = II.node(LI),
          KI = aI[LI];
        if (XI && XI.rankdir && XI._dagreClusterSubgraph && KI) {
          let aI = XI._dagreClusterSubgraph,
            SI = null != (eI = XI.x) ? eI : 0,
            fI = null != (AI = XI.y) ? AI : 0,
            GI = (KI.minX + KI.maxX) / 2,
            uI = (KI.de + KI.Ce) / 2;
          aI.nodes().forEach((eI => {
            if (eI === LI) return;
            let AI = aI.node(eI),
              XI = II.node(eI);
            if (XI && AI && "number" == typeof AI.x && "number" == typeof AI.y) {
              let II = AI.x - GI,
                LI = AI.y - uI;
              XI.x = SI + II, XI.y = fI + LI
            }
          })), delete XI._dagreClusterSubgraph
        }
      }))
    }

    function Je(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var XI, aI;
      let KI = !1 !== (null == eI ? void 0 : eI.useDynamic),
        SI = KI && null != (XI = null == AI ? void 0 : AI.graph) ? XI : null,
        fI = KI && null != (aI = null == AI ? void 0 : AI.rawNodes) ? aI : null;
      LI("    makeSpaceForEdgeLabels", (() => function(II) {
        let LI = II.graph();
        LI.ranksep /= 2, II.edges().forEach((eI => {
          var AI;
          let XI = II.edge(eI);
          XI.minlen *= 2, "c" !== (null != (AI = XI.labelpos) ? AI : "r").toLowerCase() && ("TB" === LI.rankdir || "BT" === LI.rankdir ? XI.width += XI.labeloffset : XI.height += XI.labeloffset)
        }))
      }(II))), LI("    removeSelfEdges", (() => function(II) {
        II.edges().forEach((LI => {
          if (LI.v === LI.w) {
            let eI = II.node(LI.v);
            eI.selfEdges || (eI.selfEdges = []), eI.selfEdges.push({
              e: LI,
              label: II.edge(LI)
            }), II.removeEdge(LI)
          }
        }))
      }(II))), LI("    acyclic", (() => HL(II, SI))), LI("    nestingGraph.run", (() => QL(II))), LI("    rank", (() => ML(xI(II)))), LI("    injectEdgeLabelProxies", (() => function(II) {
        II.edges().forEach((LI => {
          let eI = II.edge(LI);
          if (eI.width && eI.height) {
            let eI = II.node(LI.v),
              AI = {
                rank: (II.node(LI.w).rank - eI.rank) / 2 + eI.rank,
                e: LI
              };
            EI(II, "edge-proxy", AI, "_ep")
          }
        }))
      }(II))), LI("    removeEmptyRanks", (() => function(II) {
        let LI = II.nodes().map((LI => II.node(LI).rank)).filter((II => void 0 !== II)),
          eI = tI(Math.min, LI),
          AI = [];
        II.nodes().forEach((LI => {
          let XI = II.node(LI).rank - eI;
          AI[XI] || (AI[XI] = []), AI[XI].push(LI)
        }));
        let XI = 0,
          aI = II.graph().nodeRankFactor;
        Array.from(AI).forEach(((LI, eI) => {
          void 0 === LI && eI % aI !== 0 ? --XI : void 0 !== LI && XI && LI.forEach((LI => II.node(LI).rank += XI))
        }))
      }(II))), LI("    nestingGraph.cleanup", (() => function(II) {
        let LI = II.graph();
        II.removeNode(LI.nestingRoot), delete LI.nestingRoot, II.edges().forEach((LI => {
          II.edge(LI).nestingEdge && II.removeEdge(LI)
        }))
      }(II))), LI("    normalizeRanks", (() => function(II) {
        let LI = II.nodes().map((LI => {
            let eI = II.node(LI).rank;
            return void 0 === eI ? Number.MAX_VALUE : eI
          })),
          eI = tI(Math.min, LI);
        II.nodes().forEach((LI => {
          let AI = II.node(LI);
          Object.hasOwn(AI, "rank") && (AI.rank -= eI)
        }))
      }(II))), LI("    assignRankMinMax", (() => function(II) {
        let LI = 0;
        II.nodes().forEach((eI => {
          let AI = II.node(eI);
          AI.borderTop && (AI.minRank = II.node(AI.borderTop).rank, AI.maxRank = II.node(AI.borderBottom).rank, LI = Math.max(LI, AI.maxRank))
        })), II.graph().maxRank = LI
      }(II))), LI("    removeEdgeLabelProxies", (() => function(II) {
        II.nodes().forEach((LI => {
          let eI = II.node(LI);
          if ("edge-proxy" === eI.dummy) {
            let AI = eI;
            II.edge(AI.e).labelRank = eI.rank, II.removeNode(LI)
          }
        }))
      }(II))), LI("    normalize.run", (() => vL(II))), LI("    parentDummyChains", (() => jL(II))), LI("    addBorderSegments", (() => VL(II))), LI("    order", (() => ee(II, eI, fI))), LI("    insertSelfEdges", (() => function(II) {
        rI(II).forEach((LI => {
          let eI = 0;
          LI.forEach(((LI, AI) => {
            let XI = II.node(LI);
            "number" != typeof XI.rank && (XI.rank = 0), XI.order = AI + eI, (XI.selfEdges || []).forEach((LI => {
              EI(II, "selfedge", {
                width: LI.label.width,
                height: LI.label.height,
                rank: XI.rank,
                order: AI + ++eI,
                e: LI.e,
                edgeLabel: LI.label
              }, "_se"), (!Array.isArray(LI.label.points) || 7 !== LI.label.points.length) && (LI.label.points = [{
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
            })), delete XI.selfEdges
          }))
        }))
      }(II))), LI("    adjustCoordinateSystem", (() => function(II) {
        var LI;
        let eI = null == (LI = II.graph().rankdir) ? void 0 : LI.toLowerCase();
        ("lr" === eI || "rl" === eI) && YL(II)
      }(II))), LI("    position", (() => ye(II, eI.corePath))), LI("    positionSelfEdges", (() => function(II) {
        II.nodes().forEach((LI => {
          let eI = II.node(LI),
            AI = II => "number" == typeof II && isFinite(II);
          if ("selfedge" === eI.dummy) {
            let XI = eI,
              aI = II.node(XI.e.v),
              KI = AI(null == aI ? void 0 : aI.x) ? aI.x : 0,
              SI = AI(null == aI ? void 0 : aI.y) ? aI.y : 0,
              fI = AI(null == aI ? void 0 : aI.width) ? aI.width : 0,
              GI = AI(null == aI ? void 0 : aI.height) ? aI.height : 0,
              uI = AI(eI.x) ? eI.x : KI,
              yI = AI(eI.y) ? eI.y : SI,
              TI = fI / 2,
              HI = GI / 2;
            XI.edgeLabel.points = [{
              x: uI + TI,
              y: yI - HI
            }, {
              x: uI + TI,
              y: yI - HI
            }, {
              x: uI,
              y: yI
            }, {
              x: uI - TI,
              y: yI + HI
            }, {
              x: uI - TI,
              y: yI + HI
            }, {
              x: uI,
              y: yI
            }, {
              x: uI,
              y: yI
            }], XI.edgeLabel.x = uI, XI.edgeLabel.y = yI, II.setEdge(XI.e, XI.edgeLabel), II.removeNode(LI)
          } else eI && Array.isArray(eI.selfEdges) && eI.selfEdges.forEach((II => {
            if (!Array.isArray(II.label.points) || 7 !== II.label.points.length) {
              let LI = AI(eI.x) ? eI.x : 0,
                XI = AI(eI.y) ? eI.y : 0,
                aI = (AI(eI.width) ? eI.width : 0) / 2,
                KI = (AI(eI.height) ? eI.height : 0) / 2;
              II.label.points = [{
                x: LI + aI,
                y: XI - KI
              }, {
                x: LI + aI,
                y: XI - KI
              }, {
                x: LI,
                y: XI
              }, {
                x: LI - aI,
                y: XI + KI
              }, {
                x: LI - aI,
                y: XI + KI
              }, {
                x: LI,
                y: XI
              }, {
                x: LI,
                y: XI
              }]
            }
          }))
        }))
      }(II)));
      let GI = JSON.parse(JSON.stringify(II._nodes));
      return LI("    removeBorderNodes", (() => function(II) {
        II.nodes().forEach((LI => {
          if (II.children(LI).length) {
            let eI = II.node(LI),
              AI = II.node(eI.borderTop),
              XI = II.node(eI.borderBottom),
              aI = II.node(eI.borderLeft[eI.borderLeft.length - 1]),
              KI = II.node(eI.borderRight[eI.borderRight.length - 1]);
            eI.width = Math.abs(KI.x - aI.x), eI.height = Math.abs(XI.y - AI.y), eI.x = aI.x + eI.width / 2, eI.y = AI.y + eI.height / 2
          }
        })), II.nodes().forEach((LI => {
          "border" === II.node(LI).dummy && II.removeNode(LI)
        }))
      }(II))), LI("    normalize.undo", (() => function(II) {
        II.graph().dummyChains.forEach((LI => {
          let eI, AI = II.node(LI),
            XI = AI.edgeLabel;
          for (II.setEdge(AI.edgeObj, XI); AI.dummy;) eI = II.successors(LI)[0], II.removeNode(LI), XI.points.push({
            x: AI.x,
            y: AI.y
          }), "edge-label" === AI.dummy && (XI.x = AI.x, XI.y = AI.y, XI.width = AI.width, XI.height = AI.height), LI = eI, AI = II.node(LI)
        }))
      }(II))), LI("    fixupEdgeLabelCoords", (() => function(II) {
        II.edges().forEach((LI => {
          let eI = II.edge(LI);
          if (Object.hasOwn(eI, "x")) switch (("l" === eI.labelpos || "r" === eI.labelpos) && (eI.width -= eI.labeloffset), eI.labelpos) {
            case "l":
              eI.x -= eI.width / 2 + eI.labeloffset;
              break;
            case "r":
              eI.x += eI.width / 2 + eI.labeloffset
          }
        }))
      }(II))), LI("    undoCoordinateSystem", (() => xL(II))), LI("    translateGraph", (() => function(II) {
        let LI = Number.POSITIVE_INFINITY,
          eI = 0,
          AI = Number.POSITIVE_INFINITY,
          XI = 0,
          aI = II.graph(),
          KI = aI.marginx || 0,
          SI = aI.marginy || 0;

        function fI(II) {
          let aI = II.x,
            KI = II.y,
            SI = II.width,
            fI = II.height;
          LI = Math.min(LI, aI - SI / 2), eI = Math.max(eI, aI + SI / 2), AI = Math.min(AI, KI - fI / 2), XI = Math.max(XI, KI + fI / 2)
        }
        II.nodes().forEach((LI => fI(II.node(LI)))), II.edges().forEach((LI => {
          let eI = II.edge(LI);
          Object.hasOwn(eI, "x") && fI(eI)
        })), LI -= KI, AI -= SI, II.nodes().forEach((eI => {
          let XI = II.node(eI);
          XI.x -= LI, XI.y -= AI
        })), II.edges().forEach((eI => {
          let XI = II.edge(eI);
          XI.points.forEach((II => {
            II.x -= LI, II.y -= AI
          })), Object.hasOwn(XI, "x") && (XI.x -= LI), Object.hasOwn(XI, "y") && (XI.y -= AI)
        })), aI.width = eI - LI + KI, aI.height = XI - AI + SI
      }(II))), LI("    assignNodeIntersects", (() => function(II) {
        II.edges().forEach((LI => {
          if (LI.v === LI.w) return;
          let eI, AI, XI = II.edge(LI),
            aI = II.node(LI.v),
            KI = II.node(LI.w);
          XI.points ? (eI = XI.points[0], AI = XI.points[XI.points.length - 1]) : (XI.points = [], eI = KI, AI = aI), XI.points.unshift(YI(aI, eI)), XI.points.push(YI(KI, AI))
        }))
      }(II))), LI("    reversePoints", (() => function(II) {
        II.edges().forEach((LI => {
          let eI = II.edge(LI);
          eI.reversed && eI.points.reverse()
        }))
      }(II))), LI("    acyclic.undo", (() => function(II) {
        II.edges().forEach((LI => {
          let eI = II.edge(LI);
          if (eI.reversed) {
            II.removeEdge(LI);
            let AI = eI.forwardName;
            delete eI.reversed, delete eI.forwardName, II.setEdge(LI.w, LI.v, eI, AI)
          }
        }))
      }(II))), {
        graph: II,
        rawNodes: GI
      }
    }

    function Be(II, LI) {
      II.nodes().forEach((eI => {
        let AI = II.node(eI),
          XI = LI.node(eI);
        AI && (AI.x = XI.x, AI.y = XI.y, AI.order = XI.order, AI.rank = XI.rank, LI.children(eI).length && (AI.width = XI.width, AI.height = XI.height))
      })), II.edges().forEach((eI => {
        let AI = II.edge(eI),
          XI = LI.edge(eI);
        AI.points = XI.points, Object.hasOwn(XI, "x") && (AI.x = XI.x, AI.y = XI.y)
      })), II.graph().width = LI.graph().width, II.graph().height = LI.graph().height
    }
    var he = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      pe = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      ze = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      de = ["width", "height", "rank"],
      Ce = {
        width: 0,
        height: 0
      },
      we = ["minlen", "weight", "width", "height", "labeloffset"],
      me = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      Ue = ["labelpos"];

    function se(II) {
      let LI = new VI({
          multigraph: !0,
          compound: !0
        }),
        eI = Fe(II.graph());
      return LI.setGraph(Object.assign({}, pe, We(eI, he), LL(eI, ze))), II.nodes().forEach((eI => {
        let AI = We(Fe(II.node(eI)), de);
        Object.keys(Ce).forEach((II => {
          void 0 === AI[II] && (AI[II] = Ce[II])
        })), LI.setNode(eI, AI);
        let XI = II.parent(eI);
        void 0 !== XI && LI.setParent(eI, XI)
      })), II.edges().forEach((eI => {
        let AI = Fe(II.edge(eI));
        LI.setEdge(eI, Object.assign({}, me, We(AI, we), LL(AI, Ue)))
      })), LI
    }

    function We(II, LI) {
      return eL(LL(II, LI), Number)
    }

    function Fe(II) {
      let LI = {};
      return II && Object.entries(II).forEach((II => {
        let [eI, AI] = II;
        "string" == typeof eI && (eI = eI.toLowerCase()), LI[eI] = AI
      })), LI
    }

    function le(II) {
      let LI = rI(II),
        eI = new VI({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return II.nodes().forEach((LI => {
        eI.setNode(LI, {
          label: LI
        }), eI.setParent(LI, "layer" + II.node(LI).rank)
      })), II.edges().forEach((II => eI.setEdge(II.v, II.w, {}, II.name))), LI.forEach(((II, LI) => {
        let AI = "layer" + LI;
        eI.setNode(AI, {
          rank: "same"
        }), II.reduce(((II, LI) => (eI.setEdge(II, LI, {
          style: "invis"
        }), LI)))
      })), eI
    }
    var ne = {
        time: PI,
        notime: bI
      },
      De = {
        graphlib: aI,
        version: aL,
        layout: He,
        debug: le,
        util: {
          time: PI,
          notime: bI
        }
      }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);