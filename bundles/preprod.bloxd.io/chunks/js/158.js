/*! For license information please see 6mv4m.158.2b50e74e.chunk.js.LICENSE.txt */
export const id = 158;
export const ids = [158];
export const modules = {
  9514: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      Graph: () => FE,
      debug: () => sX,
      default: () => BX,
      graphlib: () => pE,
      layout: () => MX,
      util: () => RX,
      version: () => pm
    });
    var uE = Object.defineProperty,
      OE = (EE, mE, XE) => ((EE, mE, XE) => mE in EE ? uE(EE, mE, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: XE
      }) : EE[mE] = XE)(EE, "symbol" != typeof mE ? mE + "" : mE, XE),
      pE = {};
    ((EE, mE) => {
      for (var XE in mE) uE(EE, XE, {
        get: mE[XE],
        enumerable: !0
      })
    })(pE, {
      Graph: () => FE,
      alg: () => PE
    });
    var lE = Object.defineProperty,
      UE = (EE, mE) => {
        for (var XE in mE) lE(EE, XE, {
          get: mE[XE],
          enumerable: !0
        })
      },
      DE = class {
        constructor(EE) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, EE && (this._isDirected = !("directed" in EE) || EE.directed, this._isMultigraph = "multigraph" in EE && EE.multigraph, this._isCompound = "compound" in EE && EE.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(EE) {
          return this._label = EE, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(EE) {
          return this._defaultNodeLabelFn = "function" != typeof EE ? () => EE : EE, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((EE => 0 === Object.keys(this._in[EE]).length))
        }
        sinks() {
          return this.nodes().filter((EE => 0 === Object.keys(this._out[EE]).length))
        }
        setNodes(EE, mE) {
          return EE.forEach((EE => {
            void 0 !== mE ? this.setNode(EE, mE) : this.setNode(EE)
          })), this
        }
        setNode(EE, mE) {
          return EE in this._nodes ? (arguments.length > 1 && (this._nodes[EE] = mE), this) : (this._nodes[EE] = arguments.length > 1 ? mE : this._defaultNodeLabelFn(EE), this._isCompound && (this._parent[EE] = "\0", this._children[EE] = {}, this._children["\0"][EE] = !0), this._in[EE] = {}, this._preds[EE] = {}, this._out[EE] = {}, this._sucs[EE] = {}, ++this._nodeCount, this)
        }
        node(EE) {
          return this._nodes[EE]
        }
        hasNode(EE) {
          return EE in this._nodes
        }
        removeNode(EE) {
          if (EE in this._nodes) {
            let mE = EE => this.removeEdge(this._edgeObjs[EE]);
            delete this._nodes[EE], this._isCompound && (this._removeFromParentsChildList(EE), delete this._parent[EE], this.children(EE).forEach((EE => {
              this.setParent(EE)
            })), delete this._children[EE]), Object.keys(this._in[EE]).forEach(mE), delete this._in[EE], delete this._preds[EE], Object.keys(this._out[EE]).forEach(mE), delete this._out[EE], delete this._sucs[EE], --this._nodeCount
          }
          return this
        }
        setParent(EE, mE) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === mE) mE = "\0";
          else {
            for (let XE = mE += ""; void 0 !== XE; XE = this.parent(XE))
              if (XE === EE) throw new Error("Setting " + mE + " as parent of " + EE + " would create a cycle");
            this.setNode(mE)
          }
          return this.setNode(EE), this._removeFromParentsChildList(EE), this._parent[EE] = mE, this._children[mE][EE] = !0, this
        }
        parent(EE) {
          if (this._isCompound) {
            let mE = this._parent[EE];
            if ("\0" !== mE) return mE
          }
        }
        children() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let mE = this._children[EE];
            if (mE) return Object.keys(mE)
          } else {
            if ("\0" === EE) return this.nodes();
            if (this.hasNode(EE)) return []
          }
          return []
        }
        predecessors(EE) {
          let mE = this._preds[EE];
          if (mE) return Object.keys(mE)
        }
        successors(EE) {
          let mE = this._sucs[EE];
          if (mE) return Object.keys(mE)
        }
        neighbors(EE) {
          let mE = this.predecessors(EE);
          if (mE) {
            let XE = new Set(mE),
              uE = this.successors(EE);
            if (uE)
              for (let EE of uE) XE.add(EE);
            return Array.from(XE.values())
          }
        }
        isLeaf(EE) {
          var mE;
          let XE;
          return XE = this.isDirected() ? this.successors(EE) : this.neighbors(EE), 0 === (null != (mE = null == XE ? void 0 : XE.length) ? mE : 0)
        }
        filterNodes(EE) {
          let mE = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          mE.setGraph(this.graph()), Object.entries(this._nodes).forEach((XE => {
            let [uE, OE] = XE;
            EE(uE) && mE.setNode(uE, OE)
          })), Object.values(this._edgeObjs).forEach((EE => {
            mE.hasNode(EE.v) && mE.hasNode(EE.w) && mE.setEdge(EE, this.edge(EE))
          }));
          let XE = {},
            uE = EE => {
              let OE = this.parent(EE);
              return !OE || mE.hasNode(OE) ? (XE[EE] = OE, OE) : OE in XE ? XE[OE] : uE(OE)
            };
          return this._isCompound && mE.nodes().forEach((EE => mE.setParent(EE, uE(EE)))), mE
        }
        setDefaultEdgeLabel(EE) {
          return this._defaultEdgeLabelFn = "function" != typeof EE ? () => EE : EE, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(EE, mE) {
          return EE.reduce(((EE, XE) => (void 0 !== mE ? this.setEdge(EE, XE, mE) : this.setEdge(EE, XE), XE))), this
        }
        setEdge(EE, mE, XE, uE) {
          let OE, pE, lE, UE, DE = !1;
          "object" == typeof EE && null !== EE && "v" in EE ? (OE = EE.v, pE = EE.w, lE = EE.name, 2 === arguments.length && (UE = mE, DE = !0)) : (OE = EE, pE = mE, lE = uE, arguments.length > 2 && (UE = XE, DE = !0)), OE = "" + OE, pE = "" + pE, void 0 !== lE && (lE = "" + lE);
          let CE = IE(this._isDirected, OE, pE, lE);
          if (CE in this._edgeLabels) return DE && (this._edgeLabels[CE] = UE), this;
          if (void 0 !== lE && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(OE), this.setNode(pE), this._edgeLabels[CE] = DE ? UE : this._defaultEdgeLabelFn(OE, pE, lE);
          let cE = function(EE, mE, XE, uE) {
            let OE = "" + mE,
              pE = "" + XE;
            if (!EE && OE > pE) {
              let EE = OE;
              OE = pE, pE = EE
            }
            let lE = {
              v: OE,
              w: pE
            };
            return uE && (lE.name = uE), lE
          }(this._isDirected, OE, pE, lE);
          return OE = cE.v, pE = cE.w, Object.freeze(cE), this._edgeObjs[CE] = cE, qE(this._preds[pE], OE), qE(this._sucs[OE], pE), this._in[pE][CE] = cE, this._out[OE][CE] = cE, this._edgeCount++, this
        }
        edge(EE, mE, XE) {
          let uE = 1 === arguments.length ? cE(this._isDirected, EE) : IE(this._isDirected, EE, mE, XE);
          return this._edgeLabels[uE]
        }
        edgeAsObj(EE, mE, XE) {
          let uE = 1 === arguments.length ? this.edge(EE) : this.edge(EE, mE, XE);
          return "object" != typeof uE || null === uE ? {
            label: uE
          } : uE
        }
        hasEdge(EE, mE, XE) {
          return (1 === arguments.length ? cE(this._isDirected, EE) : IE(this._isDirected, EE, mE, XE)) in this._edgeLabels
        }
        removeEdge(EE, mE, XE) {
          let uE = 1 === arguments.length ? cE(this._isDirected, EE) : IE(this._isDirected, EE, mE, XE),
            OE = this._edgeObjs[uE];
          if (OE) {
            let EE = OE.v,
              mE = OE.w;
            delete this._edgeLabels[uE], delete this._edgeObjs[uE], CE(this._preds[mE], EE), CE(this._sucs[EE], mE), delete this._in[mE][uE], delete this._out[EE][uE], this._edgeCount--
          }
          return this
        }
        inEdges(EE, mE) {
          return this.isDirected() ? this.filterEdges(this._in[EE], EE, mE) : this.nodeEdges(EE, mE)
        }
        outEdges(EE, mE) {
          return this.isDirected() ? this.filterEdges(this._out[EE], EE, mE) : this.nodeEdges(EE, mE)
        }
        nodeEdges(EE, mE) {
          if (EE in this._nodes) return this.filterEdges({
            ...this._in[EE],
            ...this._out[EE]
          }, EE, mE)
        }
        _removeFromParentsChildList(EE) {
          delete this._children[this._parent[EE]][EE]
        }
        filterEdges(EE, mE, XE) {
          if (!EE) return;
          let uE = Object.values(EE);
          return XE ? uE.filter((EE => EE.v === mE && EE.w === XE || EE.v === XE && EE.w === mE)) : uE
        }
      };

    function qE(EE, mE) {
      EE[mE] ? EE[mE]++ : EE[mE] = 1
    }

    function CE(EE, mE) {
      void 0 !== EE[mE] && !--EE[mE] && delete EE[mE]
    }

    function IE(EE, mE, XE, uE) {
      let OE = "" + mE,
        pE = "" + XE;
      if (!EE && OE > pE) {
        let EE = OE;
        OE = pE, pE = EE
      }
      return OE + "\x01" + pE + "\x01" + (void 0 === uE ? "\0" : uE)
    }

    function cE(EE, mE) {
      return IE(EE, mE.v, mE.w, mE.name)
    }

    function LE(EE) {
      let mE = {
          options: {
            directed: EE.isDirected(),
            multigraph: EE.isMultigraph(),
            compound: EE.isCompound()
          },
          nodes: ME(EE),
          edges: eE(EE)
        },
        XE = EE.graph();
      return void 0 !== XE && (mE.value = structuredClone(XE)), mE
    }

    function ME(EE) {
      return EE.nodes().map((mE => {
        let XE = EE.node(mE),
          uE = EE.parent(mE),
          OE = {
            v: mE
          };
        return void 0 !== XE && (OE.value = XE), void 0 !== uE && (OE.parent = uE), OE
      }))
    }

    function eE(EE) {
      return EE.edges().map((mE => {
        let XE = EE.edge(mE),
          uE = {
            v: mE.v,
            w: mE.w
          };
        return void 0 !== mE.name && (uE.name = mE.name), void 0 !== XE && (uE.value = XE), uE
      }))
    }

    function AE(EE) {
      let mE = new DE(EE.options);
      return void 0 !== EE.value && mE.setGraph(EE.value), EE.nodes.forEach((EE => {
        mE.setNode(EE.v, EE.value), EE.parent && mE.setParent(EE.v, EE.parent)
      })), EE.edges.forEach((EE => {
        mE.setEdge({
          v: EE.v,
          w: EE.w,
          name: EE.name
        }, EE.value)
      })), mE
    }
    UE({}, {
      read: () => AE,
      write: () => LE
    });
    var PE = {};
    UE(PE, {
      CycleException: () => iE,
      bellmanFord: () => JE,
      components: () => TE,
      dijkstra: () => HE,
      dijkstraAll: () => hE,
      findCycles: () => zE,
      floydWarshall: () => SE,
      isAcyclic: () => RE,
      postorder: () => gE,
      preorder: () => WE,
      prim: () => xE,
      shortestPaths: () => NE,
      tarjan: () => jE,
      topsort: () => sE
    });
    var oE = () => 1;

    function JE(EE, mE, XE, uE) {
      return function(EE, mE, XE, uE) {
        let OE, pE = {},
          lE = 0,
          UE = EE.nodes(),
          DE = function(EE) {
            let mE = pE[EE.v],
              uE = pE[EE.w];
            if (!mE || !uE) return;
            let lE = XE(EE);
            mE.distance + lE < uE.distance && (pE[EE.w] = {
              distance: mE.distance + lE,
              predecessor: EE.v
            }, OE = !0)
          },
          qE = function() {
            UE.forEach((function(EE) {
              uE(EE).forEach((function(mE) {
                let XE = mE.v === EE ? mE.v : mE.w,
                  uE = XE === mE.v ? mE.w : mE.v;
                DE({
                  v: XE,
                  w: uE
                })
              }))
            }))
          };
        UE.forEach((function(EE) {
          let XE = EE === mE ? 0 : Number.POSITIVE_INFINITY;
          pE[EE] = {
            distance: XE,
            predecessor: ""
          }
        }));
        let CE = UE.length;
        for (let IE = 1; IE < CE && (OE = !1, lE++, qE(), OE); IE++);
        if (lE === CE - 1 && (OE = !1, qE(), OE)) throw new Error("The graph contains a negative weight cycle");
        return pE
      }(EE, String(mE), XE || oE, uE || function(mE) {
        var XE;
        return null != (XE = EE.outEdges(mE)) ? XE : []
      })
    }

    function TE(EE) {
      let mE, XE = {},
        uE = [];

      function OE(uE) {
        var pE, lE;
        uE in XE || (XE[uE] = !0, mE.push(uE), null == (pE = EE.successors(uE)) || pE.forEach(OE), null == (lE = EE.predecessors(uE)) || lE.forEach(OE))
      }
      return EE.nodes().forEach((function(EE) {
        mE = [], OE(EE), mE.length && uE.push(mE)
      })), uE
    }
    var yE = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((EE => EE.key))
        }
        has(EE) {
          return EE in this._keyIndices
        }
        priority(EE) {
          let mE = this._keyIndices[EE];
          if (void 0 !== mE) return this._arr[mE].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(EE, mE) {
          let XE = this._keyIndices,
            uE = String(EE);
          if (!(uE in XE)) {
            let EE = this._arr,
              OE = EE.length;
            return XE[uE] = OE, EE.push({
              key: uE,
              priority: mE
            }), this._decrease(OE), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let EE = this._arr.pop();
          return delete this._keyIndices[EE.key], this._heapify(0), EE.key
        }
        decrease(EE, mE) {
          let XE = this._keyIndices[EE];
          if (void 0 === XE) throw new Error(`Key not found: ${EE}`);
          let uE = this._arr[XE].priority;
          if (mE > uE) throw new Error(`New priority is greater than current priority. Key: ${EE} Old: ${uE} New: ${mE}`);
          this._arr[XE].priority = mE, this._decrease(XE)
        }
        _heapify(EE) {
          let mE = this._arr,
            XE = 2 * EE,
            uE = XE + 1,
            OE = EE;
          XE < mE.length && (OE = mE[XE].priority < mE[OE].priority ? XE : OE, uE < mE.length && (OE = mE[uE].priority < mE[OE].priority ? uE : OE), OE !== EE && (this._swap(EE, OE), this._heapify(OE)))
        }
        _decrease(EE) {
          let mE, XE = this._arr,
            uE = XE[EE].priority;
          for (; 0 !== EE && (mE = EE >> 1, !(XE[mE].priority < uE));) this._swap(EE, mE), EE = mE
        }
        _swap(EE, mE) {
          let XE = this._arr,
            uE = this._keyIndices,
            OE = XE[EE],
            pE = XE[mE];
          XE[EE] = pE, XE[mE] = OE, uE[pE.key] = EE, uE[OE.key] = mE
        }
      },
      bE = () => 1;

    function HE(EE, mE, XE, uE) {
      return function(EE, mE, XE, uE) {
        let OE, pE, lE = {},
          UE = new yE,
          DE = function(EE) {
            let mE = EE.v !== OE ? EE.v : EE.w,
              uE = lE[mE];
            if (!uE) return;
            let DE = XE(EE),
              qE = pE.distance + DE;
            if (DE < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + EE + " Weight: " + DE);
            qE < uE.distance && (uE.distance = qE, uE.predecessor = OE, UE.decrease(mE, qE))
          };
        for (EE.nodes().forEach((function(EE) {
            let XE = EE === mE ? 0 : Number.POSITIVE_INFINITY;
            lE[EE] = {
              distance: XE,
              predecessor: ""
            }, UE.add(EE, XE)
          })); UE.size() > 0;) {
          OE = UE.removeMin();
          let EE = lE[OE];
          if (!EE || EE.distance === Number.POSITIVE_INFINITY) break;
          pE = EE, uE(OE).forEach(DE)
        }
        return lE
      }(EE, String(mE), XE || bE, uE || function(mE) {
        var XE;
        return null != (XE = EE.outEdges(mE)) ? XE : []
      })
    }

    function hE(EE, mE, XE) {
      return EE.nodes().reduce((function(uE, OE) {
        return uE[OE] = HE(EE, OE, mE, XE), uE
      }), {})
    }

    function jE(EE) {
      let mE = 0,
        XE = [],
        uE = {},
        OE = [];

      function pE(lE) {
        var UE;
        let DE = uE[lE] = {
          onStack: !0,
          lowlink: mE,
          index: mE++
        };
        if (XE.push(lE), null == (UE = EE.successors(lE)) || UE.forEach((function(EE) {
            if (EE in uE) {
              let mE = uE[EE];
              null != mE && mE.onStack && (DE.lowlink = Math.min(DE.lowlink, mE.index))
            } else {
              pE(EE);
              let mE = uE[EE];
              mE && (DE.lowlink = Math.min(DE.lowlink, mE.lowlink))
            }
          })), DE.lowlink === DE.index) {
          let EE, mE = [];
          do {
            EE = XE.pop();
            let OE = uE[EE];
            OE && (OE.onStack = !1), mE.push(EE)
          } while (lE !== EE);
          OE.push(mE)
        }
      }
      return EE.nodes().forEach((function(EE) {
        EE in uE || pE(EE)
      })), OE
    }

    function zE(EE) {
      return jE(EE).filter((function(mE) {
        var XE;
        let uE = mE[0];
        return !!uE && (mE.length > 1 || 1 === mE.length && (null != (XE = EE.outEdges(uE, uE)) ? XE : []).length > 0)
      }))
    }
    var QE = () => 1;

    function SE(EE, mE, XE) {
      return function(EE, mE, XE) {
        let uE = {},
          OE = EE.nodes();
        return OE.forEach((function(EE) {
          let pE = {};
          uE[EE] = pE, pE[EE] = {
            distance: 0,
            predecessor: ""
          }, OE.forEach((function(mE) {
            EE !== mE && (pE[mE] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), XE(EE).forEach((function(XE) {
            let uE = XE.v === EE ? XE.w : XE.v,
              OE = mE(XE);
            pE[uE] = {
              distance: OE,
              predecessor: EE
            }
          }))
        })), OE.forEach((function(EE) {
          let mE = uE[EE];
          mE && OE.forEach((function(XE) {
            let pE = uE[XE];
            pE && OE.forEach((function(XE) {
              let uE = pE[EE],
                OE = mE[XE],
                lE = pE[XE];
              if (uE && OE && lE) {
                let EE = uE.distance + OE.distance;
                EE < lE.distance && (lE.distance = EE, lE.predecessor = OE.predecessor)
              }
            }))
          }))
        })), uE
      }(EE, mE || QE, XE || function(mE) {
        var XE;
        return null != (XE = EE.outEdges(mE)) ? XE : []
      })
    }
    var iE = class extends Error {
      constructor(EE) {
        super(EE), this.name = "CycleException"
      }
    };

    function sE(EE) {
      let mE = {},
        XE = {},
        uE = [];
      if (EE.sinks().forEach((function OE(pE) {
          var lE;
          if (pE in XE) throw new iE;
          pE in mE || (XE[pE] = !0, mE[pE] = !0, null == (lE = EE.predecessors(pE)) || lE.forEach(OE), delete XE[pE], uE.push(pE))
        })), Object.keys(mE).length !== EE.nodeCount()) throw new iE;
      return uE
    }

    function RE(EE) {
      try {
        sE(EE)
      } catch (mE) {
        if (mE instanceof iE) return !1;
        throw mE
      }
      return !0
    }

    function BE(EE, mE, XE, uE, OE) {
      Array.isArray(mE) || (mE = [mE]);
      let pE = mE => {
          var XE;
          return null != (XE = EE.isDirected() ? EE.successors(mE) : EE.neighbors(mE)) ? XE : []
        },
        lE = {};
      return mE.forEach((function(mE) {
        if (!EE.hasNode(mE)) throw new Error("Graph does not have node: " + mE);
        OE = fE(EE, mE, "post" === XE, lE, pE, uE, OE)
      })), OE
    }

    function fE(EE, mE, XE, uE, OE, pE, lE) {
      return mE in uE || (uE[mE] = !0, XE || (lE = pE(lE, mE)), OE(mE).forEach((function(mE) {
        lE = fE(EE, mE, XE, uE, OE, pE, lE)
      })), XE && (lE = pE(lE, mE))), lE
    }

    function KE(EE, mE, XE) {
      return BE(EE, mE, XE, (function(EE, mE) {
        return EE.push(mE), EE
      }), [])
    }

    function gE(EE, mE) {
      return KE(EE, mE, "post")
    }

    function WE(EE, mE) {
      return KE(EE, mE, "pre")
    }

    function xE(EE, mE) {
      var XE;
      let uE, OE = new DE,
        pE = {},
        lE = new yE;

      function UE(EE) {
        let XE = EE.v === uE ? EE.w : EE.v,
          OE = lE.priority(XE);
        if (void 0 !== OE) {
          let UE = mE(EE);
          UE < OE && (pE[XE] = uE, lE.decrease(XE, UE))
        }
      }
      if (0 === EE.nodeCount()) return OE;
      EE.nodes().forEach((function(EE) {
        lE.add(EE, Number.POSITIVE_INFINITY), OE.setNode(EE)
      }));
      let qE = EE.nodes()[0];
      void 0 !== qE && lE.decrease(qE, 0);
      let CE = !1;
      for (; lE.size() > 0;) {
        if (uE = lE.removeMin(), uE in pE) OE.setEdge(uE, pE[uE]);
        else {
          if (CE) throw new Error("Input graph is not connected: " + EE);
          CE = !0
        }
        null == (XE = EE.nodeEdges(uE)) || XE.forEach(UE)
      }
      return OE
    }

    function NE(EE, mE, XE, uE) {
      return function(EE, mE, XE, uE) {
        if (void 0 === XE) return HE(EE, mE, XE, uE);
        let OE = !1,
          pE = EE.nodes();
        for (let lE = 0; lE < pE.length; lE++) {
          let UE = pE[lE];
          if (void 0 === UE) continue;
          let DE = uE(UE);
          for (let EE = 0; EE < DE.length; EE++) {
            let mE = DE[EE];
            if (!mE) continue;
            let uE = mE.v === UE ? mE.v : mE.w;
            XE({
              v: uE,
              w: uE === mE.v ? mE.w : mE.v
            }) < 0 && (OE = !0)
          }
          if (OE) return JE(EE, mE, XE, uE)
        }
        return HE(EE, mE, XE, uE)
      }(EE, mE, XE, null != uE ? uE : mE => {
        var XE;
        return null != (XE = EE.outEdges(mE)) ? XE : []
      })
    }
    var FE = DE;

    function wE(EE, mE, XE, uE) {
      let OE = uE;
      for (; EE.hasNode(OE);) OE = tE(uE);
      return XE.dummy = mE, EE.setNode(OE, XE), OE
    }

    function GE(EE) {
      let mE = new FE({
        multigraph: EE.isMultigraph()
      }).setGraph(EE.graph());
      return EE.nodes().forEach((XE => {
        EE.children(XE).length || mE.setNode(XE, EE.node(XE))
      })), EE.edges().forEach((XE => {
        mE.setEdge(XE, EE.edge(XE))
      })), mE
    }

    function vE(EE, mE) {
      let XE, uE, OE = EE.x,
        pE = EE.y,
        lE = mE.x - OE,
        UE = mE.y - pE,
        DE = EE.width / 2,
        qE = EE.height / 2;
      if (!lE && !UE) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(UE) * DE > Math.abs(lE) * qE ? (UE < 0 && (qE = -qE), XE = qE * lE / UE, uE = qE) : (lE < 0 && (DE = -DE), XE = DE, uE = DE * UE / lE), {
        x: OE + XE,
        y: pE + uE
      }
    }

    function nE(EE) {
      let mE = Em(rE(EE) + 1).map((() => []));
      return EE.nodes().forEach((XE => {
        let uE = EE.node(XE),
          OE = uE.rank;
        void 0 !== OE && (mE[OE] || (mE[OE] = []), mE[OE][uE.order] = XE)
      })), mE
    }

    function VE(EE, mE, XE, uE) {
      let OE = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (OE.rank = XE, OE.order = uE), wE(EE, "border", OE, mE)
    }
    var YE = 65535;

    function kE(EE, mE) {
      if (mE.length > YE) {
        let XE = function(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YE,
            XE = [];
          for (let uE = 0; uE < EE.length; uE += mE) {
            let OE = EE.slice(uE, uE + mE);
            XE.push(OE)
          }
          return XE
        }(mE);
        return EE(...XE.map((mE => EE(...mE))))
      }
      return EE(...mE)
    }

    function rE(EE) {
      let mE = EE.nodes().map((mE => {
        let XE = EE.node(mE).rank;
        return void 0 === XE ? Number.MIN_VALUE : XE
      }));
      return kE(Math.max, mE)
    }

    function ZE(EE, mE) {
      let XE = Date.now();
      try {
        return mE()
      } finally {
        console.log(EE + " time: " + (Date.now() - XE) + "ms")
      }
    }

    function dE(EE, mE) {
      return mE()
    }
    var aE = 0;

    function tE(EE) {
      return EE + "" + ++aE
    }

    function Em(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == mE && (mE = EE, EE = 0);
      let uE = EE => EE < mE;
      XE < 0 && (uE = EE => mE < EE);
      let OE = [];
      for (let pE = EE; uE(pE); pE += XE) OE.push(pE);
      return OE
    }

    function mm(EE, mE) {
      let XE = {};
      for (let uE of mE) void 0 !== EE[uE] && (XE[uE] = EE[uE]);
      return XE
    }

    function Xm(EE, mE) {
      let XE;
      return XE = "string" == typeof mE ? EE => EE[mE] : mE, Object.entries(EE).reduce(((EE, mE) => {
        let [uE, OE] = mE;
        return EE[uE] = XE(OE, uE), EE
      }), {})
    }
    var um = "\0";

    function Om(EE, mE, XE) {
      var uE, OE, pE, lE, UE, DE;
      if (!(EE && mE && XE && "edge" === mE.dummy && "edge" === XE.dummy && mE.edgeObj && XE.edgeObj && EE[mE.edgeObj.v] && EE[XE.edgeObj.v] && EE[mE.edgeObj.w] && EE[XE.edgeObj.w])) return 0;
      let qE = !0;
      mE.edgeObj.w === XE.edgeObj.w && (qE = !1);
      let CE = qE ? null != (OE = null == (uE = EE[mE.edgeObj.v]) ? void 0 : uE.rank) ? OE : NaN : null != (lE = null == (pE = EE[mE.edgeObj.w]) ? void 0 : pE.rank) ? lE : NaN,
        IE = Object.entries(EE).find((EE => {
          var XE, uE;
          return (null == (XE = EE[1].edgeObj) ? void 0 : XE.v) === mE.edgeObj.v && (null == (uE = EE[1].edgeObj) ? void 0 : uE.w) === mE.edgeObj.w && EE[1].rank === CE
        })),
        cE = Object.entries(EE).find((EE => {
          var mE, uE;
          return (null == (mE = EE[1].edgeObj) ? void 0 : mE.v) === XE.edgeObj.v && (null == (uE = EE[1].edgeObj) ? void 0 : uE.w) === XE.edgeObj.w && EE[1].rank === CE
        }));
      if (!IE || !cE) return 0;
      let LE = null != (UE = IE[1].order) ? UE : NaN,
        ME = null != (DE = cE[1].order) ? DE : NaN;
      return isNaN(LE - ME) ? 0 : LE - ME
    }
    var pm = "3.1.1";

    function lm(EE) {
      EE._prev._next = EE._next, EE._next._prev = EE._prev, delete EE._next, delete EE._prev
    }

    function Um(EE, mE) {
      if ("_next" !== EE && "_prev" !== EE) return mE
    }
    var Dm = class {
        constructor() {
          OE(this, "_sentinel");
          let EE = {};
          EE._next = EE._prev = EE, this._sentinel = EE
        }
        dequeue() {
          let EE = this._sentinel,
            mE = EE._prev;
          if (mE !== EE) return lm(mE), mE
        }
        enqueue(EE) {
          let mE = this._sentinel;
          EE._prev && EE._next && lm(EE), EE._next = mE._next, mE._next._prev = EE, mE._next = EE, EE._prev = mE
        }
        toString() {
          let EE = [],
            mE = this._sentinel,
            XE = mE._prev;
          for (; XE !== mE;) EE.push(JSON.stringify(XE, Um)), XE = XE._prev;
          return "[" + EE.join(", ") + "]"
        }
      },
      qm = () => 1;

    function Cm(EE, mE) {
      if (EE.nodeCount() <= 1) return [];
      let XE = function(EE, mE) {
        let XE = new FE,
          uE = 0,
          OE = 0;
        EE.nodes().forEach((EE => {
          XE.setNode(EE, {
            v: EE,
            in: 0,
            out: 0
          })
        })), EE.edges().forEach((EE => {
          let pE = XE.edge(EE.v, EE.w) || 0,
            lE = mE(EE),
            UE = pE + lE;
          XE.setEdge(EE.v, EE.w, UE);
          let DE = XE.node(EE.v),
            qE = XE.node(EE.w);
          OE = Math.max(OE, DE.out += lE), uE = Math.max(uE, qE.in += lE)
        }));
        let pE = function(EE) {
            let mE = [];
            for (let XE = 0; XE < EE; XE++) mE.push(XE);
            return mE
          }(OE + uE + 3).map((() => new Dm)),
          lE = uE + 1;
        return XE.nodes().forEach((EE => {
          cm(pE, lE, XE.node(EE))
        })), {
          graph: XE,
          buckets: pE,
          zeroIdx: lE
        }
      }(EE, mE || qm);
      return function(EE, mE, XE) {
        var uE;
        let OE, pE = [],
          lE = mE[mE.length - 1],
          UE = mE[0];
        for (; EE.nodeCount();) {
          for (; OE = UE.dequeue();) Im(EE, mE, XE, OE);
          for (; OE = lE.dequeue();) Im(EE, mE, XE, OE);
          if (EE.nodeCount())
            for (let lE = mE.length - 2; lE > 0; --lE)
              if (OE = null == (uE = mE[lE]) ? void 0 : uE.dequeue(), OE) {
                pE = pE.concat(Im(EE, mE, XE, OE, !0) || []);
                break
              }
        }
        return pE
      }(XE.graph, XE.buckets, XE.zeroIdx).flatMap((mE => EE.outEdges(mE.v, mE.w) || []))
    }

    function Im(EE, mE, XE, uE, OE) {
      let pE = [],
        lE = OE ? pE : void 0;
      return (EE.inEdges(uE.v) || []).forEach((uE => {
        let lE = EE.edge(uE),
          UE = EE.node(uE.v);
        OE && pE.push({
          v: uE.v,
          w: uE.w
        }), UE.out -= lE, cm(mE, XE, UE)
      })), (EE.outEdges(uE.v) || []).forEach((uE => {
        let OE = EE.edge(uE),
          pE = uE.w,
          lE = EE.node(pE);
        lE.in -= OE, cm(mE, XE, lE)
      })), EE.removeNode(uE.v), lE
    }

    function cm(EE, mE, XE) {
      var uE, OE, pE;
      XE.out ? XE.in ? null == (pE = EE[XE.out - XE.in + mE]) || pE.enqueue(XE) : null == (OE = EE[EE.length - 1]) || OE.enqueue(XE) : null == (uE = EE[0]) || uE.enqueue(XE)
    }

    function Lm(EE, mE) {
      var XE;
      ("greedy" === EE.graph().acyclicer ? Cm(EE, (XE = EE, EE => XE.edge(EE).weight)) : function(EE, mE) {
        let XE = [],
          uE = {},
          OE = {};

        function pE(mE) {
          Object.hasOwn(OE, mE) || (OE[mE] = !0, uE[mE] = !0, EE.outEdges(mE).forEach((EE => {
            Object.hasOwn(uE, EE.w) ? XE.push(EE) : pE(EE.w)
          })), delete uE[mE])
        }

        function lE(pE) {
          var UE;
          Object.hasOwn(OE, pE) || (OE[pE] = !0, uE[pE] = !0, null == (UE = EE.outEdges(pE)) || UE.forEach((OE => {
            var UE, DE;
            Object.hasOwn(uE, OE.w) || (null == (UE = mE.node(pE)) ? void 0 : UE.rank) > (null == (DE = mE.node(OE.w)) ? void 0 : DE.rank) && function(EE, mE, XE) {
              let uE = new Set;

              function OE(mE) {
                var pE;
                if (EE.sources().includes(mE)) return !0;
                uE.add(mE);
                for (let lE of null != (pE = EE.inEdges(mE)) ? pE : [])
                  if ((lE.v !== XE.v || lE.w !== XE.w) && !uE.has(lE.v) && OE(lE.v)) return !0;
                return !1
              }
              return OE(mE)
            }(EE, OE.w, OE) ? XE.push(OE) : lE(OE.w)
          })), delete uE[pE])
        }
        let UE = pE;
        return mE && "function" == typeof mE.node && (UE = lE), EE.sources().forEach(UE), EE.nodes().forEach(UE), XE
      }(EE, null != mE ? mE : null)).forEach((mE => {
        let XE = EE.edge(mE);
        EE.removeEdge(mE), XE.forwardName = mE.name, XE.reversed = !0, EE.setEdge(mE.w, mE.v, XE, tE("rev"))
      }))
    }

    function Mm(EE) {
      EE.graph().dummyChains = [], EE.edges().forEach((mE => function(EE, mE) {
        let XE, uE, OE, pE = mE.v,
          lE = EE.node(pE).rank,
          UE = mE.w,
          DE = EE.node(UE).rank,
          qE = mE.name,
          CE = EE.edge(mE),
          IE = CE.labelRank;
        if (DE === lE + 1) return;
        for (EE.removeEdge(mE), OE = 0, ++lE; lE < DE; ++OE, ++lE) CE.points = [], uE = {
          width: 0,
          height: 0,
          edgeLabel: CE,
          edgeObj: mE,
          rank: lE
        }, XE = wE(EE, "edge", uE, "_d"), lE === IE && (uE.width = CE.width, uE.height = CE.height, uE.dummy = "edge-label", uE.labelpos = CE.labelpos), EE.setEdge(pE, XE, {
          weight: CE.weight
        }, qE), 0 === OE && EE.graph().dummyChains.push(XE), pE = XE;
        EE.setEdge(pE, UE, {
          weight: CE.weight
        }, qE)
      }(EE, mE)))
    }

    function em(EE) {
      let mE = {};
      EE.sources().forEach((function XE(uE) {
        let OE = EE.node(uE);
        if (Object.hasOwn(mE, uE)) return OE.rank;
        mE[uE] = !0;
        let pE = EE.outEdges(uE),
          lE = pE ? pE.map((mE => null == mE ? Number.POSITIVE_INFINITY : XE(mE.w) - EE.edge(mE).minlen)) : [],
          UE = kE(Math.min, lE);
        return UE === Number.POSITIVE_INFINITY && (UE = 0), OE.rank = UE
      }))
    }

    function Am(EE, mE) {
      return EE.node(mE.w).rank - EE.node(mE.v).rank - EE.edge(mE).minlen
    }
    var Pm = function(EE) {
      let mE = new FE({
          directed: !1
        }),
        XE = EE.nodes();
      if (0 === XE.length) throw new Error("Graph must have at least one node");
      let uE, OE, pE = XE[0],
        lE = EE.nodeCount();
      for (mE.setNode(pE, {}); om(mE, EE) < lE && (uE = Jm(mE, EE), uE);) OE = mE.hasNode(uE.v) ? Am(EE, uE) : -Am(EE, uE), Tm(mE, EE, OE);
      return mE
    };

    function om(EE, mE) {
      return EE.nodes().forEach((function XE(uE) {
        let OE = mE.nodeEdges(uE);
        OE && OE.forEach((OE => {
          let pE = OE.v,
            lE = uE === pE ? OE.w : pE;
          !EE.hasNode(lE) && !Am(mE, OE) && (EE.setNode(lE, {}), EE.setEdge(uE, lE, {}), XE(lE))
        }))
      })), EE.nodeCount()
    }

    function Jm(EE, mE) {
      return mE.edges().reduce(((XE, uE) => {
        let OE = Number.POSITIVE_INFINITY;
        return EE.hasNode(uE.v) !== EE.hasNode(uE.w) && (OE = Am(mE, uE)), OE < XE[0] ? [OE, uE] : XE
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function Tm(EE, mE, XE) {
      EE.nodes().forEach((EE => mE.node(EE).rank += XE))
    }
    var {
      preorder: ym,
      postorder: bm
    } = PE, Hm = hm;

    function hm(EE) {
      EE = function(EE) {
        let mE = (new FE).setGraph(EE.graph());
        return EE.nodes().forEach((XE => mE.setNode(XE, EE.node(XE)))), EE.edges().forEach((XE => {
          let uE = mE.edge(XE.v, XE.w) || {
              weight: 0,
              minlen: 1
            },
            OE = EE.edge(XE);
          mE.setEdge(XE.v, XE.w, {
            weight: uE.weight + OE.weight,
            minlen: Math.max(uE.minlen, OE.minlen)
          })
        })), mE
      }(EE), em(EE);
      let mE, XE, uE = Pm(EE);
      for (Qm(uE), jm(uE, EE); mE = im(uE);) XE = sm(uE, EE, mE), Rm(uE, EE, mE, XE)
    }

    function jm(EE, mE) {
      let XE = bm(EE, EE.nodes());
      XE = XE.slice(0, XE.length - 1), XE.forEach((XE => function(EE, mE, XE) {
        let uE = EE.node(XE).parent,
          OE = EE.edge(XE, uE);
        OE.cutvalue = zm(EE, mE, XE)
      }(EE, mE, XE)))
    }

    function zm(EE, mE, XE) {
      let uE = EE.node(XE).parent,
        OE = !0,
        pE = mE.edge(XE, uE),
        lE = 0;
      pE || (OE = !1, pE = mE.edge(uE, XE)), lE = pE.weight;
      let UE = mE.nodeEdges(XE);
      return UE && UE.forEach((pE => {
        let UE = pE.v === XE,
          DE = UE ? pE.w : pE.v;
        if (DE !== uE) {
          let uE = UE === OE,
            qE = mE.edge(pE).weight;
          if (lE += uE ? qE : -qE, function(EE, mE, XE) {
              return EE.hasEdge(mE, XE)
            }(EE, XE, DE)) {
            let mE = EE.edge(XE, DE).cutvalue;
            lE += uE ? -mE : mE
          }
        }
      })), lE
    }

    function Qm(EE, mE) {
      arguments.length < 2 && (mE = EE.nodes()[0]), Sm(EE, {}, 1, mE)
    }

    function Sm(EE, mE, XE, uE, OE) {
      let pE = XE,
        lE = EE.node(uE);
      mE[uE] = !0;
      let UE = EE.neighbors(uE);
      return UE && UE.forEach((OE => {
        Object.hasOwn(mE, OE) || (XE = Sm(EE, mE, XE, OE, uE))
      })), lE.low = pE, lE.lim = XE++, OE ? lE.parent = OE : delete lE.parent, XE
    }

    function im(EE) {
      return EE.edges().find((mE => EE.edge(mE).cutvalue < 0))
    }

    function sm(EE, mE, XE) {
      let uE = XE.v,
        OE = XE.w;
      mE.hasEdge(uE, OE) || (uE = XE.w, OE = XE.v);
      let pE = EE.node(uE),
        lE = EE.node(OE),
        UE = pE,
        DE = !1;
      return pE.lim > lE.lim && (UE = lE, DE = !0), mE.edges().filter((mE => DE === Bm(EE, EE.node(mE.v), UE) && DE !== Bm(EE, EE.node(mE.w), UE))).reduce(((EE, XE) => Am(mE, XE) < Am(mE, EE) ? XE : EE))
    }

    function Rm(EE, mE, XE, uE) {
      let OE = XE.v,
        pE = XE.w;
      EE.removeEdge(OE, pE), EE.setEdge(uE.v, uE.w, {}), Qm(EE), jm(EE, mE),
        function(EE, mE) {
          let XE = EE.nodes().find((mE => !EE.node(mE).parent));
          if (!XE) return;
          let uE = ym(EE, [XE]);
          uE = uE.slice(1), uE.forEach((XE => {
            let uE = EE.node(XE).parent,
              OE = mE.edge(XE, uE),
              pE = !1;
            OE || (OE = mE.edge(uE, XE), pE = !0), mE.node(XE).rank = mE.node(uE).rank + (pE ? OE.minlen : -OE.minlen)
          }))
        }(EE, mE)
    }

    function Bm(EE, mE, XE) {
      return XE.low <= mE.lim && mE.lim <= XE.lim
    }
    hm.initLowLimValues = Qm, hm.initCutValues = jm, hm.calcCutValue = zm, hm.leaveEdge = im, hm.enterEdge = sm, hm.exchangeEdges = Rm;
    var fm = function(EE) {
      let mE = EE.graph().ranker;
      if ("function" == typeof mE) return mE(EE);
      switch (mE) {
        case "network-simplex":
        default:
          gm(EE);
          break;
        case "tight-tree":
          ! function(EE) {
            em(EE), Pm(EE)
          }(EE);
          break;
        case "longest-path":
          Km(EE);
        case "none":
      }
    };
    var Km = em;

    function gm(EE) {
      Hm(EE)
    }
    var Wm = function(EE) {
      let mE = function(EE) {
          let mE = {},
            XE = 0;

          function uE(OE) {
            let pE = XE;
            EE.children(OE).forEach(uE), mE[OE] = {
              low: pE,
              lim: XE++
            }
          }
          return EE.children(um).forEach(uE), mE
        }(EE),
        XE = EE.graph();
      if (!Array.isArray(XE.dummyChains)) return;
      XE.dummyChains.forEach((XE => {
        let uE = EE.node(XE),
          OE = uE.edgeObj,
          pE = function(EE, mE, XE, uE) {
            let OE, pE = [],
              lE = [],
              UE = Math.min(mE[XE].low, mE[uE].low),
              DE = Math.max(mE[XE].lim, mE[uE].lim);
            OE = XE;
            do {
              OE = EE.parent(OE), pE.push(OE)
            } while (OE && (mE[OE].low > UE || DE > mE[OE].lim));
            let qE = OE,
              CE = uE;
            for (;
              (CE = EE.parent(CE)) !== qE;) lE.push(CE);
            return {
              path: pE.concat(lE.reverse()),
              lca: qE
            }
          }(EE, mE, OE.v, OE.w),
          lE = pE.path,
          UE = pE.lca,
          DE = 0,
          qE = lE[DE],
          CE = !0;
        for (; XE !== OE.w;) {
          if (uE = EE.node(XE), CE) {
            for (;
              (qE = lE[DE]) !== UE && EE.node(qE).maxRank < uE.rank;) DE++;
            qE === UE && (CE = !1)
          }
          if (!CE) {
            for (; DE < lE.length - 1 && EE.node(lE[DE + 1]).minRank <= uE.rank;) DE++;
            qE = lE[DE]
          }
          void 0 !== qE && EE.setParent(XE, qE), XE = EE.successors(XE)[0]
        }
      }))
    };

    function xm(EE) {
      let mE = wE(EE, "root", {}, "_root"),
        XE = function(EE) {
          let mE = {};

          function XE(uE, OE) {
            let pE = EE.children(uE);
            pE && pE.length && pE.forEach((EE => XE(EE, OE + 1))), mE[uE] = OE
          }
          return EE.children(um).forEach((EE => XE(EE, 1))), mE
        }(EE),
        uE = Object.values(XE),
        OE = kE(Math.max, uE) - 1,
        pE = 2 * OE + 1;
      EE.graph().nestingRoot = mE, EE.edges().forEach((mE => EE.edge(mE).minlen *= pE));
      let lE = function(EE) {
        return EE.edges().reduce(((mE, XE) => mE + EE.edge(XE).weight), 0)
      }(EE) + 1;
      EE.children(um).forEach((uE => {
        Nm(EE, mE, pE, lE, OE, XE, uE)
      })), EE.graph().nodeRankFactor = pE
    }

    function Nm(EE, mE, XE, uE, OE, pE, lE) {
      var UE;
      let DE = EE.children(lE);
      if (!DE.length) return void(lE !== mE && EE.setEdge(mE, lE, {
        weight: 0,
        minlen: XE
      }));
      let qE = VE(EE, "_bt"),
        CE = VE(EE, "_bb"),
        IE = EE.node(lE);
      EE.setParent(qE, lE), IE.borderTop = qE, EE.setParent(CE, lE), IE.borderBottom = CE, DE.forEach((UE => {
        var DE;
        Nm(EE, mE, XE, uE, OE, pE, UE);
        let IE = EE.node(UE),
          cE = IE.borderTop ? IE.borderTop : UE,
          LE = IE.borderBottom ? IE.borderBottom : UE,
          ME = IE.borderTop ? uE : 2 * uE,
          eE = cE !== LE ? 1 : OE - (null != (DE = pE[lE]) ? DE : 0) + 1;
        EE.setEdge(qE, cE, {
          weight: ME,
          minlen: eE,
          nestingEdge: !0
        }), EE.setEdge(LE, CE, {
          weight: ME,
          minlen: eE,
          nestingEdge: !0
        })
      })), EE.parent(lE) || EE.setEdge(mE, qE, {
        weight: 0,
        minlen: OE + (null != (UE = pE[lE]) ? UE : 0)
      })
    }
    var Fm = function(EE) {
      EE.children(um).forEach((function mE(XE) {
        let uE = EE.children(XE),
          OE = EE.node(XE);
        if (uE.length && uE.forEach(mE), OE && Object.hasOwn(OE, "minRank")) {
          OE.borderLeft = [], OE.borderRight = [];
          for (let mE = OE.minRank, uE = OE.maxRank + 1; mE < uE; ++mE) wm(EE, "borderLeft", "_bl", XE, OE, mE), wm(EE, "borderRight", "_br", XE, OE, mE)
        }
      }))
    };

    function wm(EE, mE, XE, uE, OE, pE) {
      let lE = {
          width: 0,
          height: 0,
          rank: pE,
          borderType: mE
        },
        UE = OE[mE][pE - 1],
        DE = wE(EE, "border", lE, XE);
      OE[mE][pE] = DE, EE.setParent(DE, uE), UE && EE.setEdge(UE, DE, {
        weight: 1
      })
    }

    function Gm(EE) {
      var mE;
      let XE = null == (mE = EE.graph().rankdir) ? void 0 : mE.toLowerCase();
      ("bt" === XE || "rl" === XE) && function(EE) {
        EE.nodes().forEach((mE => Ym(EE.node(mE)))), EE.edges().forEach((mE => {
          var XE;
          let uE = EE.edge(mE);
          null == (XE = uE.points) || XE.forEach(Ym), Object.hasOwn(uE, "y") && Ym(uE)
        }))
      }(EE), ("lr" === XE || "rl" === XE) && (function(EE) {
        EE.nodes().forEach((mE => km(EE.node(mE)))), EE.edges().forEach((mE => {
          var XE;
          let uE = EE.edge(mE);
          null == (XE = uE.points) || XE.forEach(km), Object.hasOwn(uE, "x") && km(uE)
        }))
      }(EE), nm(EE))
    }

    function nm(EE) {
      EE.nodes().forEach((mE => Vm(EE.node(mE)))), EE.edges().forEach((mE => Vm(EE.edge(mE))))
    }

    function Vm(EE) {
      let mE = EE.width;
      EE.width = EE.height, EE.height = mE
    }

    function Ym(EE) {
      EE.y = -EE.y
    }

    function km(EE) {
      let mE = EE.x;
      EE.x = EE.y, EE.y = mE
    }

    function rm(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        XE = {},
        uE = EE.nodes().filter((mE => !EE.children(mE).length)),
        OE = uE.map((mE => EE.node(mE).rank)),
        pE = Em(kE(Math.max, OE) + 1).map((() => []));
      return uE.sort(((mE, XE) => EE.node(mE).rank - EE.node(XE).rank)).forEach((function uE(OE) {
        if (XE[OE]) return;
        XE[OE] = !0;
        let lE = EE.node(OE);
        pE[lE.rank].push(OE);
        let UE = EE.successors(OE);
        UE && [...UE].sort(((XE, uE) => function(XE, uE) {
          let OE = EE.node(XE),
            pE = EE.node(uE);
          return Om(mE, OE, pE)
        }(XE, uE))).forEach(uE)
      })), pE
    }

    function Zm(EE, mE) {
      let XE = 0;
      for (let uE = 1; uE < mE.length; ++uE) XE += dm(EE, mE[uE - 1], mE[uE]);
      return XE
    }

    function dm(EE, mE, XE) {
      let uE = function(EE, mE) {
          return EE.reduce(((EE, XE, uE) => (EE[XE] = mE[uE], EE)), {})
        }(XE, XE.map(((EE, mE) => mE))),
        OE = mE.flatMap((mE => {
          let XE = EE.outEdges(mE);
          return XE ? XE.map((mE => ({
            pos: uE[mE.w],
            weight: EE.edge(mE).weight
          }))).sort(((EE, mE) => EE.pos - mE.pos)) : []
        })),
        pE = 1;
      for (; pE < XE.length;) pE <<= 1;
      let lE = 2 * pE - 1;
      pE -= 1;
      let UE = new Array(lE).fill(0),
        DE = 0;
      return OE.forEach((EE => {
        let mE = EE.pos + pE;
        UE[mE] += EE.weight;
        let XE = 0;
        for (; mE > 0;) mE % 2 && (XE += UE[mE + 1]), mE = mE - 1 >> 1, UE[mE] += EE.weight;
        DE += EE.weight * XE
      })), DE
    }

    function am(EE, mE) {
      let XE = {};
      return EE.forEach(((EE, mE) => {
          let uE = {
            indegree: 0,
            in: [],
            out: [],
            vs: [EE.v],
            i: mE
          };
          void 0 !== EE.barycenter && (uE.barycenter = EE.barycenter, uE.weight = EE.weight), XE[EE.v] = uE
        })), mE.edges().forEach((EE => {
          let mE = XE[EE.v],
            uE = XE[EE.w];
          void 0 !== mE && void 0 !== uE && (uE.indegree++, mE.out.push(uE))
        })),
        function(EE) {
          let mE = [];

          function XE(EE) {
            return mE => {
              mE.merged || (void 0 === mE.barycenter || void 0 === EE.barycenter || mE.barycenter >= EE.barycenter) && function(EE, mE) {
                let XE = 0,
                  uE = 0;
                EE.weight && (XE += EE.barycenter * EE.weight, uE += EE.weight), mE.weight && (XE += mE.barycenter * mE.weight, uE += mE.weight), EE.vs = mE.vs.concat(EE.vs), EE.barycenter = XE / uE, EE.weight = uE, EE.i = Math.min(mE.i, EE.i), mE.merged = !0
              }(EE, mE)
            }
          }

          function uE(mE) {
            return XE => {
              XE.in.push(mE), 0 === --XE.indegree && EE.push(XE)
            }
          }
          for (; EE.length;) {
            let OE = EE.pop();
            mE.push(OE), OE.in.reverse().forEach(XE(OE)), OE.out.forEach(uE(OE))
          }
          return mE.filter((EE => !EE.merged)).map((EE => mm(EE, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(XE).filter((EE => !EE.indegree)))
    }

    function tm(EE, mE, XE, uE, OE) {
      let pE = {},
        lE = null,
        UE = null,
        DE = OE;
      "boolean" == typeof mE ? (DE = mE, pE = {}) : mE && (pE = mE, lE = null != XE ? XE : null, UE = null != uE ? uE : null);
      let qE = function(EE, mE) {
          let XE = {
            lhs: [],
            rhs: []
          };
          return EE.forEach((EE => {
            mE(EE) ? XE.lhs.push(EE) : XE.rhs.push(EE)
          })), XE
        }(EE, (EE => Object.hasOwn(EE, "barycenter"))),
        CE = qE.lhs,
        IE = qE.rhs.sort(((EE, mE) => mE.i - EE.i)),
        cE = [],
        LE = 0,
        ME = 0,
        eE = 0;
      CE.sort(function(EE, mE, XE) {
        return (uE, OE) => {
          if (uE.barycenter < OE.barycenter) return -1;
          if (uE.barycenter > OE.barycenter) return 1;
          if (EE && ("string" == typeof uE.vs[0] || "string" == typeof OE.vs[0])) {
            let XE = EE.node(uE.vs[0]),
              pE = EE.node(OE.vs[0]),
              lE = Om(mE, XE, pE);
            if (0 !== lE) return lE
          }
          return XE ? OE.i - uE.i : uE.i - OE.i
        }
      }(UE, lE, !!DE));
      for (let [PE, oE] of Object.entries(pE)) {
        let EE = CE.findIndex((EE => EE.vs[0] === PE));
        CE.splice(EE + 1, 0, oE)
      }
      eE = EX(cE, IE, eE), CE.forEach((EE => {
        eE += EE.vs.length, cE.push(EE.vs), LE += EE.barycenter * EE.weight, ME += EE.weight, eE = EX(cE, IE, eE)
      }));
      let AE = {
        vs: cE.flat(1)
      };
      return ME && (AE.barycenter = LE / ME, AE.weight = ME), AE
    }

    function EX(EE, mE, XE) {
      let uE;
      for (; mE.length && (uE = mE[mE.length - 1]).i <= XE;) mE.pop(), EE.push(uE.vs), XE++;
      return XE
    }

    function mX(EE, mE, XE, uE, OE) {
      var pE, lE, UE, DE, qE, CE, IE, cE, LE, ME, eE;
      let AE = null,
        PE = OE;
      "boolean" == typeof uE ? (PE = uE, AE = null) : void 0 !== uE && (AE = uE);
      let oE = EE.children(mE),
        JE = EE.node(mE),
        TE = JE ? JE.borderLeft : void 0,
        yE = JE ? JE.borderRight : void 0,
        bE = {};
      TE && (oE = oE.filter((EE => EE !== TE && EE !== yE)));
      let HE = function(EE) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((mE => {
          let XE = EE.inEdges(mE);
          if (!XE || !XE.length) return {
            v: mE
          };
          {
            let uE = XE.reduce(((mE, XE) => {
              let uE = EE.edge(XE),
                OE = EE.node(XE.v);
              return {
                sum: mE.sum + uE.weight * OE.order,
                weight: mE.weight + uE.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: mE,
              barycenter: uE.sum / uE.weight,
              weight: uE.weight
            }
          }
        }))
      }(EE, oE);
      HE.forEach((mE => {
        if (EE.children(mE.v).length) {
          let {
            result: uE
          } = mX(EE, mE.v, XE, AE, PE);
          bE[mE.v] = uE, Object.hasOwn(uE, "barycenter") && function(EE, mE) {
            void 0 !== EE.barycenter ? (EE.barycenter = (EE.barycenter * EE.weight + mE.barycenter * mE.weight) / (EE.weight + mE.weight), EE.weight += mE.weight) : (EE.barycenter = mE.barycenter, EE.weight = mE.weight)
          }(mE, uE)
        }
      }));
      let hE = am(HE, XE);
      ! function(EE, mE) {
        EE.forEach((EE => {
          EE.vs = EE.vs.flatMap((EE => mE[EE] ? mE[EE].vs : EE))
        }))
      }(hE, bE);
      let jE = {},
        zE = !1;
      for (let SE = 0; SE < hE.length; SE++)
        for (let mE = SE + 1; mE < hE.length; mE++)
          if (hE[SE] && hE[mE] && null != (pE = hE[SE]) && pE.barycenter && null != (lE = hE[mE]) && lE.barycenter && (null == (UE = hE[SE]) ? void 0 : UE.barycenter) === hE[mE].barycenter) {
            let XE = null != (qE = null == (DE = hE[SE]) ? void 0 : DE.vs[0]) ? qE : "",
              uE = null != (IE = null == (CE = hE[mE]) ? void 0 : CE.vs[0]) ? IE : "",
              OE = EE.node(XE),
              pE = EE.node(uE);
            if ("edge" === OE.dummy && "edge" === pE.dummy && (null == (cE = OE.edgeObj) ? void 0 : cE.v) === (null == (LE = pE.edgeObj) ? void 0 : LE.v) && (null == (ME = OE.edgeObj) ? void 0 : ME.w) === (null == (eE = pE.edgeObj) ? void 0 : eE.w)) {
              if (OE.edgeLabel.reversed) {
                jE[uE] = hE[SE], hE.splice(SE, 1), SE--;
                break
              }
              jE[XE] = hE[mE], hE.splice(mE, 1), mE--
            } else zE = !0
          } let QE = tm(hE, jE, AE, EE, PE);
      if (TE && yE) {
        QE.vs = [TE, QE.vs, yE].flat(1);
        let mE = EE.predecessors(TE);
        if (mE && mE.length) {
          let XE = EE.node(mE[0]),
            uE = EE.predecessors(yE),
            OE = EE.node(uE[0]);
          Object.hasOwn(QE, "barycenter") || (QE.barycenter = 0, QE.weight = 0), QE.barycenter = (QE.barycenter * QE.weight + XE.order + OE.order) / (QE.weight + 2), QE.weight += 2
        }
      }
      return Object.defineProperty(QE, "result", {
        value: QE,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(QE, "usedBias", {
        value: zE,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), QE
    }

    function XX(EE, mE, XE, uE) {
      uE || (uE = EE.nodes());
      let OE = function(EE) {
          let mE;
          for (; EE.hasNode(mE = tE("_root")););
          return mE
        }(EE),
        pE = new FE({
          compound: !0
        }).setGraph({
          root: OE
        }).setDefaultNodeLabel((mE => EE.node(mE)));
      return uE.forEach((uE => {
        let lE = EE.node(uE),
          UE = EE.parent(uE);
        if (lE.rank === mE || lE.minRank <= mE && mE <= lE.maxRank) {
          pE.setNode(uE), pE.setParent(uE, UE || OE);
          let DE = EE[XE](uE);
          DE && DE.forEach((mE => {
            let XE = mE.v === uE ? mE.w : mE.v,
              OE = pE.edge(XE, uE),
              lE = void 0 !== OE ? OE.weight : 0;
            pE.setEdge(XE, uE, {
              weight: EE.edge(mE).weight + lE
            })
          })), Object.hasOwn(lE, "minRank") && pE.setNode(uE, {
            borderLeft: lE.borderLeft[mE],
            borderRight: lE.borderRight[mE]
          })
        }
      })), pE
    }

    function uX(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof mE.customOrder) return void mE.customOrder(EE, uX);
      let uE = rE(EE),
        OE = OX(EE, Em(1, uE + 1), "inEdges"),
        pE = OX(EE, Em(uE - 1, -1, -1), "outEdges"),
        lE = rm(EE, XE);
      if (lX(EE, lE), mE.disableOptimalOrderHeuristic) return;
      let UE, DE = Number.POSITIVE_INFINITY,
        qE = mE.constraints || [];
      for (let CE = 0, IE = 0; IE < 4; ++CE, ++IE) {
        pX(CE % 2 ? OE : pE, CE % 4 >= 2, qE, XE), lE = nE(EE);
        let mE = Zm(EE, lE);
        mE < DE ? (IE = 0, UE = Object.assign({}, lE), DE = mE) : mE === DE && (UE = structuredClone(lE))
      }
      lX(EE, UE)
    }

    function OX(EE, mE, XE) {
      let uE = new Map,
        OE = (EE, mE) => {
          uE.has(EE) || uE.set(EE, []), uE.get(EE).push(mE)
        };
      for (let pE of EE.nodes()) {
        let mE = EE.node(pE);
        if ("number" == typeof mE.rank && OE(mE.rank, pE), "number" == typeof mE.minRank && "number" == typeof mE.maxRank)
          for (let EE = mE.minRank; EE <= mE.maxRank; EE++) EE !== mE.rank && OE(EE, pE)
      }
      return mE.map((function(mE) {
        return XX(EE, mE, XE, uE.get(mE) || [])
      }))
    }

    function pX(EE, mE, XE, uE) {
      let OE = !0,
        pE = new FE;
      EE.forEach((function(EE) {
        XE.forEach((EE => pE.setEdge(EE.left, EE.right)));
        let lE = EE.graph().root,
          {
            result: UE,
            usedBias: DE
          } = mX(EE, lE, pE, uE, OE);
        mE && DE && (OE = !OE), UE.vs.forEach(((mE, XE) => EE.node(mE).order = XE)),
          function(EE, mE, XE) {
            let uE, OE = {};
            XE.forEach((XE => {
              let pE, lE, UE = EE.parent(XE);
              for (; UE;) {
                if (pE = EE.parent(UE), pE ? (lE = OE[pE], OE[pE] = UE) : (lE = uE, uE = UE), lE && lE !== UE) return void mE.setEdge(lE, UE);
                UE = pE
              }
            }))
          }(EE, pE, UE.vs)
      }))
    }

    function lX(EE, mE) {
      Object.values(mE).forEach((mE => mE.forEach(((mE, XE) => EE.node(mE).order = XE))))
    }

    function UX(EE, mE, XE) {
      if (mE > XE) {
        let EE = mE;
        mE = XE, XE = EE
      }
      let uE = EE[mE];
      uE || (EE[mE] = uE = {}), uE[XE] = !0
    }

    function DX(EE, mE, XE) {
      if (mE > XE) {
        let EE = mE;
        mE = XE, XE = EE
      }
      let uE = EE[mE];
      return void 0 !== uE && Object.hasOwn(uE, XE)
    }

    function qX(EE, mE, XE, uE) {
      let OE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        pE = {},
        lE = function(EE, mE, XE, uE) {
          let OE = new FE,
            pE = EE.graph(),
            lE = function(EE, mE, XE) {
              return (uE, OE, pE) => {
                let lE, UE = uE.node(OE),
                  DE = uE.node(pE),
                  qE = 0;
                if (qE += UE.width / 2, Object.hasOwn(UE, "labelpos")) switch (UE.labelpos.toLowerCase()) {
                  case "l":
                    lE = -UE.width / 2;
                    break;
                  case "r":
                    lE = UE.width / 2
                }
                if (lE && (qE += XE ? lE : -lE), lE = void 0, qE += (UE.dummy ? mE : EE) / 2, qE += (DE.dummy ? mE : EE) / 2, qE += DE.width / 2, Object.hasOwn(DE, "labelpos")) switch (DE.labelpos.toLowerCase()) {
                  case "l":
                    lE = DE.width / 2;
                    break;
                  case "r":
                    lE = -DE.width / 2
                }
                return lE && (qE += XE ? lE : -lE), qE
              }
            }(pE.nodesep, pE.edgesep, uE);
          return mE.forEach((mE => {
            let uE;
            mE.forEach((mE => {
              let pE = XE[mE];
              if (void 0 !== pE) {
                if (OE.setNode(pE), void 0 !== uE) {
                  let UE = XE[uE];
                  if (void 0 !== UE) {
                    let XE = OE.edge(UE, pE);
                    OE.setEdge(UE, pE, Math.max(lE(EE, mE, uE), XE || 0))
                  }
                }
                uE = mE
              }
            }))
          })), OE
        }(EE, mE, XE, OE),
        UE = OE ? "borderLeft" : "borderRight";

      function DE(EE, mE) {
        let XE = lE.nodes().slice(),
          uE = {},
          OE = XE.pop();
        for (; OE;) {
          if (uE[OE]) EE(OE);
          else {
            uE[OE] = !0, XE.push(OE);
            for (let EE of mE(OE)) XE.push(EE)
          }
          OE = XE.pop()
        }
      }
      return DE((function(EE) {
        let mE = lE.inEdges(EE);
        pE[EE] = mE ? mE.reduce(((EE, mE) => {
          var XE;
          let uE = null != (XE = pE[mE.v]) ? XE : 0,
            OE = lE.edge(mE);
          return Math.max(EE, uE + (void 0 !== OE ? OE : 0))
        }), 0) : 0
      }), (function(EE) {
        return lE.predecessors(EE) || []
      })), DE((function(mE) {
        let XE = lE.outEdges(mE),
          uE = Number.POSITIVE_INFINITY;
        XE && (uE = XE.reduce(((EE, mE) => {
          let XE = pE[mE.w],
            uE = lE.edge(mE);
          return Math.min(EE, (void 0 !== XE ? XE : 0) - (void 0 !== uE ? uE : 0))
        }), Number.POSITIVE_INFINITY));
        let OE = EE.node(mE);
        uE !== Number.POSITIVE_INFINITY && OE.borderType !== UE && (pE[mE] = Math.max(void 0 !== pE[mE] ? pE[mE] : 0, uE))
      }), (function(EE) {
        return lE.successors(EE) || []
      })), Object.keys(uE).forEach((EE => {
        var mE;
        let uE = XE[EE];
        void 0 !== uE && (pE[EE] = null != (mE = pE[uE]) ? mE : 0)
      })), pE
    }

    function CX(EE, mE) {
      let XE, uE = nE(EE),
        OE = Object.assign(function(EE, mE) {
          let XE = {};
          return mE.length && mE.reduce((function(mE, uE) {
            let OE = 0,
              pE = 0,
              lE = mE.length,
              UE = uE[uE.length - 1];
            return uE.forEach(((mE, DE) => {
              let qE = function(EE, mE) {
                  if (EE.node(mE).dummy) {
                    let XE = EE.predecessors(mE);
                    if (XE) return XE.find((mE => EE.node(mE).dummy))
                  }
                }(EE, mE),
                CE = qE ? EE.node(qE).order : lE;
              (qE || mE === UE) && (uE.slice(pE, DE + 1).forEach((mE => {
                let uE = EE.predecessors(mE);
                uE && uE.forEach((uE => {
                  let pE = EE.node(uE),
                    lE = pE.order;
                  (lE < OE || CE < lE) && (!pE.dummy || !EE.node(mE).dummy) && UX(XE, uE, mE)
                }))
              })), pE = DE + 1, OE = CE)
            })), uE
          })), XE
        }(EE, uE), function(EE, mE) {
          let XE = {};

          function uE(mE, uE, OE, pE, lE) {
            Em(uE, OE).forEach((uE => {
              let OE = mE[uE];
              if (void 0 !== OE && EE.node(OE).dummy) {
                let mE = EE.predecessors(OE);
                mE && mE.forEach((mE => {
                  if (void 0 === mE) return;
                  let uE = EE.node(mE);
                  uE.dummy && (uE.order < pE || uE.order > lE) && UX(XE, mE, OE)
                }))
              }
            }))
          }
          return mE.length && mE.reduce((function(mE, XE) {
            let OE = -1,
              pE = -1,
              lE = 0;
            return XE.forEach(((UE, DE) => {
              if ("border" === EE.node(UE).dummy) {
                let mE = EE.predecessors(UE);
                if (mE && mE.length) {
                  let UE = mE[0];
                  if (void 0 === UE) return;
                  pE = EE.node(UE).order, uE(XE, lE, DE, OE, pE), lE = DE, OE = pE
                }
              }
              uE(XE, lE, XE.length, pE, mE.length)
            })), XE
          })), XE
        }(EE, uE)),
        pE = {};
      ["u", "d"].forEach((lE => {
        XE = "u" === lE ? uE : Object.values(uE).reverse(), ["l", "r"].forEach((uE => {
          "r" === uE && (XE = XE.map((EE => Object.values(EE).reverse())));
          let UE = function(EE, mE, XE, uE, OE) {
              let pE = {},
                lE = {},
                UE = {};
              return mE.forEach((EE => {
                EE.forEach(((EE, mE) => {
                  pE[EE] = EE, lE[EE] = EE, UE[EE] = mE
                }))
              })), mE.forEach((mE => {
                let DE = -1,
                  qE = -1,
                  CE = !1,
                  IE = mE,
                  cE = mE.findIndex((mE => (null == OE ? void 0 : OE.includes(mE)) || IX(mE, EE, OE)));
                cE > 0 && (IE = [mE[cE], ...mE.slice(0, cE), ...mE.slice(cE + 1)], CE = !0), IE.forEach((mE => {
                  var IE;
                  let cE = uE(mE);
                  if (cE && cE.length) {
                    null != OE && OE.includes(mE) && (cE = cE.filter((mE => IX(mE, EE, OE))));
                    let uE = cE.sort(((EE, mE) => {
                        let XE = UE[EE],
                          uE = UE[mE];
                        return (void 0 !== XE ? XE : 0) - (void 0 !== uE ? uE : 0)
                      })),
                      LE = (uE.length - 1) / 2;
                    for (let EE = Math.floor(LE), OE = Math.ceil(LE); EE <= OE; ++EE) {
                      let OE = uE[EE];
                      if (void 0 === OE) continue;
                      let cE = UE[OE];
                      if (void 0 !== cE && lE[mE] === mE && DE < cE && UE[OE] !== qE && !DX(XE, mE, OE)) {
                        let EE = pE[OE];
                        void 0 !== EE && (lE[OE] = mE, lE[mE] = pE[mE] = EE, DE = cE, CE && (DE = -1, qE = null != (IE = UE[OE]) ? IE : -1, CE = !1))
                      }
                    }
                  }
                }))
              })), {
                root: pE,
                align: lE
              }
            }(EE, XE, OE, (mE => ("u" === lE ? EE.predecessors(mE) : EE.successors(mE)) || []), mE),
            DE = qX(EE, XE, UE.root, UE.align, "r" === uE);
          "r" === uE && (DE = Xm(DE, (EE => -EE))), pE[lE + uE] = DE
        }))
      }));
      let lE = function(EE, mE) {
        return Object.values(mE).reduce(((mE, XE) => {
          let uE = Number.NEGATIVE_INFINITY,
            OE = Number.POSITIVE_INFINITY;
          Object.entries(XE).forEach((mE => {
            let [XE, pE] = mE, lE = function(EE, mE) {
              return EE.node(mE).width
            }(EE, XE) / 2;
            uE = Math.max(pE + lE, uE), OE = Math.min(pE - lE, OE)
          }));
          let pE = uE - OE;
          return pE < mE[0] && (mE = [pE, XE]), mE
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(EE, pE);
      return function(EE, mE) {
          let XE = Object.values(mE),
            uE = kE(Math.min, XE),
            OE = kE(Math.max, XE);
          ["u", "d"].forEach((XE => {
            ["l", "r"].forEach((pE => {
              let lE = XE + pE,
                UE = EE[lE];
              if (!UE || UE === mE) return;
              let DE = Object.values(UE),
                qE = uE - kE(Math.min, DE);
              "l" !== pE && (qE = OE - kE(Math.max, DE)), qE && (EE[lE] = Xm(UE, (EE => EE + qE)))
            }))
          }))
        }(pE, lE),
        function(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            XE = EE.ul;
          return XE ? Xm(XE, ((XE, uE) => {
            var OE, pE;
            if (mE) {
              let XE = mE.toLowerCase(),
                OE = EE[XE];
              if (OE && void 0 !== OE[uE]) return OE[uE]
            }
            let lE = Object.values(EE).map((EE => {
              let mE = EE[uE];
              return void 0 !== mE ? mE : 0
            })).sort(((EE, mE) => EE - mE));
            return ((null != (OE = lE[1]) ? OE : 0) + (null != (pE = lE[2]) ? pE : 0)) / 2
          })) : {}
        }(pE, EE.graph().align)
    }

    function IX(EE, mE, XE) {
      var uE;
      if (!XE) return !1;
      let OE = null == (uE = mE.node(EE)) ? void 0 : uE.edgeObj;
      if (!OE || mE.node(EE).edgeLabel.reversed) return !1;
      let pE = XE.indexOf(null == OE ? void 0 : OE.v),
        lE = XE.indexOf(null == OE ? void 0 : OE.w);
      return -1 !== pE && -1 !== lE && pE === (lE + 1) % XE.length || pE === (lE - 1) % XE.length
    }

    function cX(EE, mE) {
      (function(EE) {
        let mE = nE(EE),
          XE = EE.graph(),
          uE = XE.ranksep,
          OE = XE.rankalign,
          pE = 0;
        mE.forEach((mE => {
          let XE = mE.reduce(((mE, XE) => {
            var uE;
            let OE = null != (uE = EE.node(XE).height) ? uE : 0;
            return mE > OE ? mE : OE
          }), 0);
          mE.forEach((mE => {
            let uE = EE.node(mE);
            uE.y = "top" === OE ? pE + uE.height / 2 : "bottom" === OE ? pE + XE - uE.height / 2 : pE + XE / 2
          })), pE += XE + uE
        }))
      })(EE = GE(EE)), Object.entries(CX(EE, mE)).forEach((mE => {
        let [XE, uE] = mE;
        return EE.node(XE).x = uE
      }))
    }
    var LX = new WeakMap;

    function MX(EE) {
      return AX(EE, dE, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), EE
    }

    function eX(EE, mE, XE) {
      let uE = mE;
      for (; void 0 !== uE;) {
        let mE = EE.parent(uE);
        if (mE === XE) return uE;
        uE = mE
      }
    }

    function AX(EE, mE, XE) {
      var uE;
      let OE = EE.nodes().filter((mE => EE.children(mE).length)),
        pE = {};
      OE.forEach((uE => {
        let OE = EE.node(uE);
        if (OE && OE.rankdir) {
          let lE = new FE({
            multigraph: !0,
            compound: !0
          });
          lE.setGraph({
            rankdir: OE.rankdir
          });
          let UE = EE.children(uE);
          UE.forEach((mE => {
            let XE = {
              ...EE.node(mE)
            };
            lE.setNode(mE, XE);
            let OE = EE.parent(mE);
            OE && OE !== uE && UE.includes(OE) && lE.setParent(mE, OE)
          }));
          let DE = new Set;
          EE.edges().forEach((mE => {
            let XE = eX(EE, mE.v, uE),
              OE = eX(EE, mE.w, uE);
            if (XE && OE && XE !== OE) {
              let uE = `${XE}\0${OE}`;
              DE.has(uE) || (DE.add(uE), lE.setEdge(XE, OE, {
                ...EE.edge(mE)
              }))
            }
          })), AX(lE, mE, XE);
          let qE = QX(lE);
          PX(qE, mE, XE, null), oX(lE, qE);
          let CE = 1 / 0,
            IE = 1 / 0,
            cE = -1 / 0,
            LE = -1 / 0;
          lE.nodes().forEach((EE => {
            if (EE === uE) return;
            let mE = lE.node(EE);
            mE && "number" == typeof mE.x && "number" == typeof mE.y && "number" == typeof mE.width && "number" == typeof mE.height && (CE = Math.min(CE, mE.x - mE.width / 2), cE = Math.max(cE, mE.x + mE.width / 2), IE = Math.min(IE, mE.y - mE.height / 2), LE = Math.max(LE, mE.y + mE.height / 2))
          })), (!isFinite(CE) || !isFinite(IE) || !isFinite(cE) || !isFinite(LE)) && (CE = IE = 0, cE = LE = 0);
          let ME = cE - CE,
            eE = LE - IE;
          pE[uE] = {
            minX: CE,
            mX: IE,
            maxX: cE,
            XX: LE,
            width: ME,
            height: eE,
            offsetX: CE,
            offsetY: IE
          }, OE._dagreClusterSubgraph = lE
        }
      }));
      let lE = [],
        UE = new Map;
      OE.forEach((mE => {
        let XE = EE.node(mE);
        XE && XE.rankdir && pE[mE] && UE.set(mE, (EE.children(mE) || []).filter((EE => EE !== mE)))
      }));
      let DE = new Set([...UE.values()].flat()),
        qE = new Map;
      UE.forEach(((mE, XE) => {
        DE.has(XE) || qE.set(XE, (mE => {
          let XE = [],
            uE = (EE.children(mE) || []).filter((EE => EE !== mE));
          for (; uE.length > 0;) {
            let mE = uE.shift();
            XE.push(mE), (EE.children(mE) || []).filter((EE => EE !== mE)).forEach((EE => uE.push(EE)))
          }
          return XE
        })(XE))
      }));
      let CE = new Set([...qE.values()].flat()),
        IE = EE => {
          for (let [mE, XE] of qE)
            if (XE.includes(EE)) return mE;
          return EE
        },
        cE = [];
      EE.edges().forEach((mE => {
        (CE.has(mE.v) || CE.has(mE.w)) && cE.push({
          edge: mE,
          label: EE.edge(mE)
        })
      }));
      let LE = new Map;
      CE.forEach((mE => {
        let XE = EE.parent(mE);
        LE.set(mE, "string" == typeof XE ? XE : void 0)
      })), qE.forEach(((mE, XE) => {
        let uE = EE.node(XE),
          OE = [];
        mE.forEach((mE => {
          let XE = EE.node(mE);
          XE && (OE.push({
            id: mE,
            node: XE,
            parent: LE.get(mE)
          }), EE.removeNode(mE))
        }));
        let UE = cE.filter((EE => {
            let {
              edge: XE
            } = EE;
            return mE.includes(XE.v) || mE.includes(XE.w)
          })),
          DE = pE[XE];
        uE && (lE.push({
          clusterId: XE,
          subgraph: uE._dagreClusterSubgraph,
          bounds: DE,
          children: mE,
          removedNodes: OE,
          removedEdges: UE
        }), uE.width = DE.width, uE.height = DE.height)
      }));
      let ME = new Set;
      cE.forEach((mE => {
        let {
          edge: XE,
          label: uE
        } = mE, OE = IE(XE.v), pE = IE(XE.w);
        if (OE !== pE && EE.hasNode(OE) && EE.hasNode(pE)) {
          let mE = `${OE}\0${pE}`;
          ME.has(mE) || (ME.add(mE), EE.setEdge(OE, pE, {
            ...uE,
            width: 0,
            height: 0
          }))
        }
      }));
      let eE = QX(EE),
        AE = PX(eE, mE, XE, null != (uE = LX.get(EE)) ? uE : null);
      LX.set(EE, AE), oX(EE, eE), ME.forEach((mE => {
        let XE = mE.indexOf("\0"),
          uE = mE.slice(0, XE),
          OE = mE.slice(XE + 1);
        EE.hasEdge(uE, OE) && EE.removeEdge(uE, OE)
      })), lE.forEach((mE => {
        let {
          clusterId: XE,
          subgraph: uE,
          bounds: OE,
          removedNodes: pE,
          removedEdges: lE
        } = mE;
        var UE, DE;
        let qE = EE.node(XE),
          CE = null != (UE = null == qE ? void 0 : qE.x) ? UE : 0,
          IE = null != (DE = null == qE ? void 0 : qE.y) ? DE : 0,
          cE = (OE.minX + OE.maxX) / 2,
          LE = (OE.mX + OE.XX) / 2;
        pE.forEach((mE => {
          let {
            id: XE,
            node: uE,
            parent: OE
          } = mE;
          EE.setNode(XE, uE), void 0 !== OE && EE.setParent(XE, OE)
        })), lE.forEach((mE => {
          let {
            edge: XE,
            label: uE
          } = mE;
          EE.setEdge(XE, uE)
        })), uE.nodes().forEach((mE => {
          if (mE === XE) return;
          let OE = uE.node(mE),
            pE = EE.node(mE);
          pE && OE && "number" == typeof OE.x && "number" == typeof OE.y && (pE.x = CE + (OE.x - cE), pE.y = IE + (OE.y - LE))
        })), delete qE._dagreClusterSubgraph
      })), OE.forEach((mE => {
        var XE, uE;
        let OE = EE.node(mE),
          lE = pE[mE];
        if (OE && OE.rankdir && OE._dagreClusterSubgraph && lE) {
          let pE = OE._dagreClusterSubgraph,
            UE = null != (XE = OE.x) ? XE : 0,
            DE = null != (uE = OE.y) ? uE : 0,
            qE = (lE.minX + lE.maxX) / 2,
            CE = (lE.mX + lE.XX) / 2;
          pE.nodes().forEach((XE => {
            if (XE === mE) return;
            let uE = pE.node(XE),
              OE = EE.node(XE);
            if (OE && uE && "number" == typeof uE.x && "number" == typeof uE.y) {
              let EE = uE.x - qE,
                mE = uE.y - CE;
              OE.x = UE + EE, OE.y = DE + mE
            }
          })), delete OE._dagreClusterSubgraph
        }
      }))
    }

    function PX(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var OE, pE;
      let lE = !1 !== (null == XE ? void 0 : XE.useDynamic),
        UE = lE && null != (OE = null == uE ? void 0 : uE.graph) ? OE : null,
        DE = lE && null != (pE = null == uE ? void 0 : uE.rawNodes) ? pE : null;
      mE("    makeSpaceForEdgeLabels", (() => function(EE) {
        let mE = EE.graph();
        mE.ranksep /= 2, EE.edges().forEach((XE => {
          var uE;
          let OE = EE.edge(XE);
          OE.minlen *= 2, "c" !== (null != (uE = OE.labelpos) ? uE : "r").toLowerCase() && ("TB" === mE.rankdir || "BT" === mE.rankdir ? OE.width += OE.labeloffset : OE.height += OE.labeloffset)
        }))
      }(EE))), mE("    removeSelfEdges", (() => function(EE) {
        EE.edges().forEach((mE => {
          if (mE.v === mE.w) {
            let XE = EE.node(mE.v);
            XE.selfEdges || (XE.selfEdges = []), XE.selfEdges.push({
              e: mE,
              label: EE.edge(mE)
            }), EE.removeEdge(mE)
          }
        }))
      }(EE))), mE("    acyclic", (() => Lm(EE, UE))), mE("    nestingGraph.run", (() => xm(EE))), mE("    rank", (() => fm(GE(EE)))), mE("    injectEdgeLabelProxies", (() => function(EE) {
        EE.edges().forEach((mE => {
          let XE = EE.edge(mE);
          if (XE.width && XE.height) {
            let XE = EE.node(mE.v),
              uE = {
                rank: (EE.node(mE.w).rank - XE.rank) / 2 + XE.rank,
                e: mE
              };
            wE(EE, "edge-proxy", uE, "_ep")
          }
        }))
      }(EE))), mE("    removeEmptyRanks", (() => function(EE) {
        let mE = EE.nodes().map((mE => EE.node(mE).rank)).filter((EE => void 0 !== EE)),
          XE = kE(Math.min, mE),
          uE = [];
        EE.nodes().forEach((mE => {
          let OE = EE.node(mE).rank - XE;
          uE[OE] || (uE[OE] = []), uE[OE].push(mE)
        }));
        let OE = 0,
          pE = EE.graph().nodeRankFactor;
        Array.from(uE).forEach(((mE, XE) => {
          void 0 === mE && XE % pE !== 0 ? --OE : void 0 !== mE && OE && mE.forEach((mE => EE.node(mE).rank += OE))
        }))
      }(EE))), mE("    nestingGraph.cleanup", (() => function(EE) {
        let mE = EE.graph();
        EE.removeNode(mE.nestingRoot), delete mE.nestingRoot, EE.edges().forEach((mE => {
          EE.edge(mE).nestingEdge && EE.removeEdge(mE)
        }))
      }(EE))), mE("    normalizeRanks", (() => function(EE) {
        let mE = EE.nodes().map((mE => {
            let XE = EE.node(mE).rank;
            return void 0 === XE ? Number.MAX_VALUE : XE
          })),
          XE = kE(Math.min, mE);
        EE.nodes().forEach((mE => {
          let uE = EE.node(mE);
          Object.hasOwn(uE, "rank") && (uE.rank -= XE)
        }))
      }(EE))), mE("    assignRankMinMax", (() => function(EE) {
        let mE = 0;
        EE.nodes().forEach((XE => {
          let uE = EE.node(XE);
          uE.borderTop && (uE.minRank = EE.node(uE.borderTop).rank, uE.maxRank = EE.node(uE.borderBottom).rank, mE = Math.max(mE, uE.maxRank))
        })), EE.graph().maxRank = mE
      }(EE))), mE("    removeEdgeLabelProxies", (() => function(EE) {
        EE.nodes().forEach((mE => {
          let XE = EE.node(mE);
          if ("edge-proxy" === XE.dummy) {
            let uE = XE;
            EE.edge(uE.e).labelRank = XE.rank, EE.removeNode(mE)
          }
        }))
      }(EE))), mE("    normalize.run", (() => Mm(EE))), mE("    parentDummyChains", (() => Wm(EE))), mE("    addBorderSegments", (() => Fm(EE))), mE("    order", (() => uX(EE, XE, DE))), mE("    insertSelfEdges", (() => function(EE) {
        nE(EE).forEach((mE => {
          let XE = 0;
          mE.forEach(((mE, uE) => {
            let OE = EE.node(mE);
            "number" != typeof OE.rank && (OE.rank = 0), OE.order = uE + XE, (OE.selfEdges || []).forEach((mE => {
              wE(EE, "selfedge", {
                width: mE.label.width,
                height: mE.label.height,
                rank: OE.rank,
                order: uE + ++XE,
                e: mE.e,
                edgeLabel: mE.label
              }, "_se"), (!Array.isArray(mE.label.points) || 7 !== mE.label.points.length) && (mE.label.points = [{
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
            })), delete OE.selfEdges
          }))
        }))
      }(EE))), mE("    adjustCoordinateSystem", (() => function(EE) {
        var mE;
        let XE = null == (mE = EE.graph().rankdir) ? void 0 : mE.toLowerCase();
        ("lr" === XE || "rl" === XE) && nm(EE)
      }(EE))), mE("    position", (() => cX(EE, XE.corePath))), mE("    positionSelfEdges", (() => function(EE) {
        EE.nodes().forEach((mE => {
          let XE = EE.node(mE),
            uE = EE => "number" == typeof EE && isFinite(EE);
          if ("selfedge" === XE.dummy) {
            let OE = XE,
              pE = EE.node(OE.e.v),
              lE = uE(null == pE ? void 0 : pE.x) ? pE.x : 0,
              UE = uE(null == pE ? void 0 : pE.y) ? pE.y : 0,
              DE = uE(null == pE ? void 0 : pE.width) ? pE.width : 0,
              qE = uE(null == pE ? void 0 : pE.height) ? pE.height : 0,
              CE = uE(XE.x) ? XE.x : lE,
              IE = uE(XE.y) ? XE.y : UE,
              cE = DE / 2,
              LE = qE / 2;
            OE.edgeLabel.points = [{
              x: CE + cE,
              y: IE - LE
            }, {
              x: CE + cE,
              y: IE - LE
            }, {
              x: CE,
              y: IE
            }, {
              x: CE - cE,
              y: IE + LE
            }, {
              x: CE - cE,
              y: IE + LE
            }, {
              x: CE,
              y: IE
            }, {
              x: CE,
              y: IE
            }], OE.edgeLabel.x = CE, OE.edgeLabel.y = IE, EE.setEdge(OE.e, OE.edgeLabel), EE.removeNode(mE)
          } else XE && Array.isArray(XE.selfEdges) && XE.selfEdges.forEach((EE => {
            if (!Array.isArray(EE.label.points) || 7 !== EE.label.points.length) {
              let mE = uE(XE.x) ? XE.x : 0,
                OE = uE(XE.y) ? XE.y : 0,
                pE = (uE(XE.width) ? XE.width : 0) / 2,
                lE = (uE(XE.height) ? XE.height : 0) / 2;
              EE.label.points = [{
                x: mE + pE,
                y: OE - lE
              }, {
                x: mE + pE,
                y: OE - lE
              }, {
                x: mE,
                y: OE
              }, {
                x: mE - pE,
                y: OE + lE
              }, {
                x: mE - pE,
                y: OE + lE
              }, {
                x: mE,
                y: OE
              }, {
                x: mE,
                y: OE
              }]
            }
          }))
        }))
      }(EE)));
      let qE = JSON.parse(JSON.stringify(EE._nodes));
      return mE("    removeBorderNodes", (() => function(EE) {
        EE.nodes().forEach((mE => {
          if (EE.children(mE).length) {
            let XE = EE.node(mE),
              uE = EE.node(XE.borderTop),
              OE = EE.node(XE.borderBottom),
              pE = EE.node(XE.borderLeft[XE.borderLeft.length - 1]),
              lE = EE.node(XE.borderRight[XE.borderRight.length - 1]);
            XE.width = Math.abs(lE.x - pE.x), XE.height = Math.abs(OE.y - uE.y), XE.x = pE.x + XE.width / 2, XE.y = uE.y + XE.height / 2
          }
        })), EE.nodes().forEach((mE => {
          "border" === EE.node(mE).dummy && EE.removeNode(mE)
        }))
      }(EE))), mE("    normalize.undo", (() => function(EE) {
        EE.graph().dummyChains.forEach((mE => {
          let XE, uE = EE.node(mE),
            OE = uE.edgeLabel;
          for (EE.setEdge(uE.edgeObj, OE); uE.dummy;) XE = EE.successors(mE)[0], EE.removeNode(mE), OE.points.push({
            x: uE.x,
            y: uE.y
          }), "edge-label" === uE.dummy && (OE.x = uE.x, OE.y = uE.y, OE.width = uE.width, OE.height = uE.height), mE = XE, uE = EE.node(mE)
        }))
      }(EE))), mE("    fixupEdgeLabelCoords", (() => function(EE) {
        EE.edges().forEach((mE => {
          let XE = EE.edge(mE);
          if (Object.hasOwn(XE, "x")) switch (("l" === XE.labelpos || "r" === XE.labelpos) && (XE.width -= XE.labeloffset), XE.labelpos) {
            case "l":
              XE.x -= XE.width / 2 + XE.labeloffset;
              break;
            case "r":
              XE.x += XE.width / 2 + XE.labeloffset
          }
        }))
      }(EE))), mE("    undoCoordinateSystem", (() => Gm(EE))), mE("    translateGraph", (() => function(EE) {
        let mE = Number.POSITIVE_INFINITY,
          XE = 0,
          uE = Number.POSITIVE_INFINITY,
          OE = 0,
          pE = EE.graph(),
          lE = pE.marginx || 0,
          UE = pE.marginy || 0;

        function DE(EE) {
          let pE = EE.x,
            lE = EE.y,
            UE = EE.width,
            DE = EE.height;
          mE = Math.min(mE, pE - UE / 2), XE = Math.max(XE, pE + UE / 2), uE = Math.min(uE, lE - DE / 2), OE = Math.max(OE, lE + DE / 2)
        }
        EE.nodes().forEach((mE => DE(EE.node(mE)))), EE.edges().forEach((mE => {
          let XE = EE.edge(mE);
          Object.hasOwn(XE, "x") && DE(XE)
        })), mE -= lE, uE -= UE, EE.nodes().forEach((XE => {
          let OE = EE.node(XE);
          OE.x -= mE, OE.y -= uE
        })), EE.edges().forEach((XE => {
          let OE = EE.edge(XE);
          OE.points.forEach((EE => {
            EE.x -= mE, EE.y -= uE
          })), Object.hasOwn(OE, "x") && (OE.x -= mE), Object.hasOwn(OE, "y") && (OE.y -= uE)
        })), pE.width = XE - mE + lE, pE.height = OE - uE + UE
      }(EE))), mE("    assignNodeIntersects", (() => function(EE) {
        EE.edges().forEach((mE => {
          if (mE.v === mE.w) return;
          let XE, uE, OE = EE.edge(mE),
            pE = EE.node(mE.v),
            lE = EE.node(mE.w);
          OE.points ? (XE = OE.points[0], uE = OE.points[OE.points.length - 1]) : (OE.points = [], XE = lE, uE = pE), OE.points.unshift(vE(pE, XE)), OE.points.push(vE(lE, uE))
        }))
      }(EE))), mE("    reversePoints", (() => function(EE) {
        EE.edges().forEach((mE => {
          let XE = EE.edge(mE);
          XE.reversed && XE.points.reverse()
        }))
      }(EE))), mE("    acyclic.undo", (() => function(EE) {
        EE.edges().forEach((mE => {
          let XE = EE.edge(mE);
          if (XE.reversed) {
            EE.removeEdge(mE);
            let uE = XE.forwardName;
            delete XE.reversed, delete XE.forwardName, EE.setEdge(mE.w, mE.v, XE, uE)
          }
        }))
      }(EE))), {
        graph: EE,
        rawNodes: qE
      }
    }

    function oX(EE, mE) {
      EE.nodes().forEach((XE => {
        let uE = EE.node(XE),
          OE = mE.node(XE);
        uE && (uE.x = OE.x, uE.y = OE.y, uE.order = OE.order, uE.rank = OE.rank, mE.children(XE).length && (uE.width = OE.width, uE.height = OE.height))
      })), EE.edges().forEach((XE => {
        let uE = EE.edge(XE),
          OE = mE.edge(XE);
        uE.points = OE.points, Object.hasOwn(OE, "x") && (uE.x = OE.x, uE.y = OE.y)
      })), EE.graph().width = mE.graph().width, EE.graph().height = mE.graph().height
    }
    var JX = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      TX = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      yX = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      bX = ["width", "height", "rank"],
      HX = {
        width: 0,
        height: 0
      },
      hX = ["minlen", "weight", "width", "height", "labeloffset"],
      jX = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      zX = ["labelpos"];

    function QX(EE) {
      let mE = new FE({
          multigraph: !0,
          compound: !0
        }),
        XE = iX(EE.graph());
      return mE.setGraph(Object.assign({}, TX, SX(XE, JX), mm(XE, yX))), EE.nodes().forEach((XE => {
        let uE = SX(iX(EE.node(XE)), bX);
        Object.keys(HX).forEach((EE => {
          void 0 === uE[EE] && (uE[EE] = HX[EE])
        })), mE.setNode(XE, uE);
        let OE = EE.parent(XE);
        void 0 !== OE && mE.setParent(XE, OE)
      })), EE.edges().forEach((XE => {
        let uE = iX(EE.edge(XE));
        mE.setEdge(XE, Object.assign({}, jX, SX(uE, hX), mm(uE, zX)))
      })), mE
    }

    function SX(EE, mE) {
      return Xm(mm(EE, mE), Number)
    }

    function iX(EE) {
      let mE = {};
      return EE && Object.entries(EE).forEach((EE => {
        let [XE, uE] = EE;
        "string" == typeof XE && (XE = XE.toLowerCase()), mE[XE] = uE
      })), mE
    }

    function sX(EE) {
      let mE = nE(EE),
        XE = new FE({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return EE.nodes().forEach((mE => {
        XE.setNode(mE, {
          label: mE
        }), XE.setParent(mE, "layer" + EE.node(mE).rank)
      })), EE.edges().forEach((EE => XE.setEdge(EE.v, EE.w, {}, EE.name))), mE.forEach(((EE, mE) => {
        let uE = "layer" + mE;
        XE.setNode(uE, {
          rank: "same"
        }), EE.reduce(((EE, mE) => (XE.setEdge(EE, mE, {
          style: "invis"
        }), mE)))
      })), XE
    }
    var RX = {
        time: ZE,
        notime: dE
      },
      BX = {
        graphlib: pE,
        version: pm,
        layout: MX,
        debug: sX,
        util: {
          time: ZE,
          notime: dE
        }
      }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);