/*! For license information please see 49qi7v.168.8a7f9cbb.chunk.js.LICENSE.txt */
export const id = 168;
export const ids = [168];
export const modules = {
  10299: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      Graph: () => ZK,
      debug: () => Mi,
      default: () => di,
      graphlib: () => AK,
      layout: () => ti,
      util: () => Oi,
      version: () => Aw
    });
    var pK = Object.defineProperty,
      aK = (KK, wK, iK) => ((KK, wK, iK) => wK in KK ? pK(KK, wK, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: iK
      }) : KK[wK] = iK)(KK, "symbol" != typeof wK ? wK + "" : wK, iK),
      AK = {};
    ((KK, wK) => {
      for (var iK in wK) pK(KK, iK, {
        get: wK[iK],
        enumerable: !0
      })
    })(AK, {
      Graph: () => ZK,
      alg: () => cK
    });
    var XK = Object.defineProperty,
      VK = (KK, wK) => {
        for (var iK in wK) XK(KK, iK, {
          get: wK[iK],
          enumerable: !0
        })
      },
      rK = class {
        constructor(KK) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, KK && (this._isDirected = !("directed" in KK) || KK.directed, this._isMultigraph = "multigraph" in KK && KK.multigraph, this._isCompound = "compound" in KK && KK.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(KK) {
          return this._label = KK, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(KK) {
          return this._defaultNodeLabelFn = "function" != typeof KK ? () => KK : KK, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((KK => 0 === Object.keys(this._in[KK]).length))
        }
        sinks() {
          return this.nodes().filter((KK => 0 === Object.keys(this._out[KK]).length))
        }
        setNodes(KK, wK) {
          return KK.forEach((KK => {
            void 0 !== wK ? this.setNode(KK, wK) : this.setNode(KK)
          })), this
        }
        setNode(KK, wK) {
          return KK in this._nodes ? (arguments.length > 1 && (this._nodes[KK] = wK), this) : (this._nodes[KK] = arguments.length > 1 ? wK : this._defaultNodeLabelFn(KK), this._isCompound && (this._parent[KK] = "\0", this._children[KK] = {}, this._children["\0"][KK] = !0), this._in[KK] = {}, this._preds[KK] = {}, this._out[KK] = {}, this._sucs[KK] = {}, ++this._nodeCount, this)
        }
        node(KK) {
          return this._nodes[KK]
        }
        hasNode(KK) {
          return KK in this._nodes
        }
        removeNode(KK) {
          if (KK in this._nodes) {
            let wK = KK => this.removeEdge(this._edgeObjs[KK]);
            delete this._nodes[KK], this._isCompound && (this._removeFromParentsChildList(KK), delete this._parent[KK], this.children(KK).forEach((KK => {
              this.setParent(KK)
            })), delete this._children[KK]), Object.keys(this._in[KK]).forEach(wK), delete this._in[KK], delete this._preds[KK], Object.keys(this._out[KK]).forEach(wK), delete this._out[KK], delete this._sucs[KK], --this._nodeCount
          }
          return this
        }
        setParent(KK, wK) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === wK) wK = "\0";
          else {
            for (let iK = wK += ""; void 0 !== iK; iK = this.parent(iK))
              if (iK === KK) throw new Error("Setting " + wK + " as parent of " + KK + " would create a cycle");
            this.setNode(wK)
          }
          return this.setNode(KK), this._removeFromParentsChildList(KK), this._parent[KK] = wK, this._children[wK][KK] = !0, this
        }
        parent(KK) {
          if (this._isCompound) {
            let wK = this._parent[KK];
            if ("\0" !== wK) return wK
          }
        }
        children() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let wK = this._children[KK];
            if (wK) return Object.keys(wK)
          } else {
            if ("\0" === KK) return this.nodes();
            if (this.hasNode(KK)) return []
          }
          return []
        }
        predecessors(KK) {
          let wK = this._preds[KK];
          if (wK) return Object.keys(wK)
        }
        successors(KK) {
          let wK = this._sucs[KK];
          if (wK) return Object.keys(wK)
        }
        neighbors(KK) {
          let wK = this.predecessors(KK);
          if (wK) {
            let iK = new Set(wK),
              pK = this.successors(KK);
            if (pK)
              for (let KK of pK) iK.add(KK);
            return Array.from(iK.values())
          }
        }
        isLeaf(KK) {
          var wK;
          let iK;
          return iK = this.isDirected() ? this.successors(KK) : this.neighbors(KK), 0 === (null != (wK = null == iK ? void 0 : iK.length) ? wK : 0)
        }
        filterNodes(KK) {
          let wK = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          wK.setGraph(this.graph()), Object.entries(this._nodes).forEach((iK => {
            let [pK, aK] = iK;
            KK(pK) && wK.setNode(pK, aK)
          })), Object.values(this._edgeObjs).forEach((KK => {
            wK.hasNode(KK.v) && wK.hasNode(KK.w) && wK.setEdge(KK, this.edge(KK))
          }));
          let iK = {},
            pK = KK => {
              let aK = this.parent(KK);
              return !aK || wK.hasNode(aK) ? (iK[KK] = aK, aK) : aK in iK ? iK[aK] : pK(aK)
            };
          return this._isCompound && wK.nodes().forEach((KK => wK.setParent(KK, pK(KK)))), wK
        }
        setDefaultEdgeLabel(KK) {
          return this._defaultEdgeLabelFn = "function" != typeof KK ? () => KK : KK, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(KK, wK) {
          return KK.reduce(((KK, iK) => (void 0 !== wK ? this.setEdge(KK, iK, wK) : this.setEdge(KK, iK), iK))), this
        }
        setEdge(KK, wK, iK, pK) {
          let aK, AK, XK, VK, rK = !1;
          "object" == typeof KK && null !== KK && "v" in KK ? (aK = KK.v, AK = KK.w, XK = KK.name, 2 === arguments.length && (VK = wK, rK = !0)) : (aK = KK, AK = wK, XK = pK, arguments.length > 2 && (VK = iK, rK = !0)), aK = "" + aK, AK = "" + AK, void 0 !== XK && (XK = "" + XK);
          let WK = UK(this._isDirected, aK, AK, XK);
          if (WK in this._edgeLabels) return rK && (this._edgeLabels[WK] = VK), this;
          if (void 0 !== XK && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(aK), this.setNode(AK), this._edgeLabels[WK] = rK ? VK : this._defaultEdgeLabelFn(aK, AK, XK);
          let vK = function(KK, wK, iK, pK) {
            let aK = "" + wK,
              AK = "" + iK;
            if (!KK && aK > AK) {
              let KK = aK;
              aK = AK, AK = KK
            }
            let XK = {
              v: aK,
              w: AK
            };
            return pK && (XK.name = pK), XK
          }(this._isDirected, aK, AK, XK);
          return aK = vK.v, AK = vK.w, Object.freeze(vK), this._edgeObjs[WK] = vK, QK(this._preds[AK], aK), QK(this._sucs[aK], AK), this._in[AK][WK] = vK, this._out[aK][WK] = vK, this._edgeCount++, this
        }
        edge(KK, wK, iK) {
          let pK = 1 === arguments.length ? vK(this._isDirected, KK) : UK(this._isDirected, KK, wK, iK);
          return this._edgeLabels[pK]
        }
        edgeAsObj(KK, wK, iK) {
          let pK = 1 === arguments.length ? this.edge(KK) : this.edge(KK, wK, iK);
          return "object" != typeof pK || null === pK ? {
            label: pK
          } : pK
        }
        hasEdge(KK, wK, iK) {
          return (1 === arguments.length ? vK(this._isDirected, KK) : UK(this._isDirected, KK, wK, iK)) in this._edgeLabels
        }
        removeEdge(KK, wK, iK) {
          let pK = 1 === arguments.length ? vK(this._isDirected, KK) : UK(this._isDirected, KK, wK, iK),
            aK = this._edgeObjs[pK];
          if (aK) {
            let KK = aK.v,
              wK = aK.w;
            delete this._edgeLabels[pK], delete this._edgeObjs[pK], WK(this._preds[wK], KK), WK(this._sucs[KK], wK), delete this._in[wK][pK], delete this._out[KK][pK], this._edgeCount--
          }
          return this
        }
        inEdges(KK, wK) {
          return this.isDirected() ? this.filterEdges(this._in[KK], KK, wK) : this.nodeEdges(KK, wK)
        }
        outEdges(KK, wK) {
          return this.isDirected() ? this.filterEdges(this._out[KK], KK, wK) : this.nodeEdges(KK, wK)
        }
        nodeEdges(KK, wK) {
          if (KK in this._nodes) return this.filterEdges({
            ...this._in[KK],
            ...this._out[KK]
          }, KK, wK)
        }
        _removeFromParentsChildList(KK) {
          delete this._children[this._parent[KK]][KK]
        }
        filterEdges(KK, wK, iK) {
          if (!KK) return;
          let pK = Object.values(KK);
          return iK ? pK.filter((KK => KK.v === wK && KK.w === iK || KK.v === iK && KK.w === wK)) : pK
        }
      };

    function QK(KK, wK) {
      KK[wK] ? KK[wK]++ : KK[wK] = 1
    }

    function WK(KK, wK) {
      void 0 !== KK[wK] && !--KK[wK] && delete KK[wK]
    }

    function UK(KK, wK, iK, pK) {
      let aK = "" + wK,
        AK = "" + iK;
      if (!KK && aK > AK) {
        let KK = aK;
        aK = AK, AK = KK
      }
      return aK + "\x01" + AK + "\x01" + (void 0 === pK ? "\0" : pK)
    }

    function vK(KK, wK) {
      return UK(KK, wK.v, wK.w, wK.name)
    }

    function sK(KK) {
      let wK = {
          options: {
            directed: KK.isDirected(),
            multigraph: KK.isMultigraph(),
            compound: KK.isCompound()
          },
          nodes: jK(KK),
          edges: tK(KK)
        },
        iK = KK.graph();
      return void 0 !== iK && (wK.value = structuredClone(iK)), wK
    }

    function jK(KK) {
      return KK.nodes().map((wK => {
        let iK = KK.node(wK),
          pK = KK.parent(wK),
          aK = {
            v: wK
          };
        return void 0 !== iK && (aK.value = iK), void 0 !== pK && (aK.parent = pK), aK
      }))
    }

    function tK(KK) {
      return KK.edges().map((wK => {
        let iK = KK.edge(wK),
          pK = {
            v: wK.v,
            w: wK.w
          };
        return void 0 !== wK.name && (pK.name = wK.name), void 0 !== iK && (pK.value = iK), pK
      }))
    }

    function RK(KK) {
      let wK = new rK(KK.options);
      return void 0 !== KK.value && wK.setGraph(KK.value), KK.nodes.forEach((KK => {
        wK.setNode(KK.v, KK.value), KK.parent && wK.setParent(KK.v, KK.parent)
      })), KK.edges.forEach((KK => {
        wK.setEdge({
          v: KK.v,
          w: KK.w,
          name: KK.name
        }, KK.value)
      })), wK
    }
    VK({}, {
      read: () => RK,
      write: () => sK
    });
    var cK = {};
    VK(cK, {
      CycleException: () => CK,
      bellmanFord: () => uK,
      components: () => YK,
      dijkstra: () => IK,
      dijkstraAll: () => LK,
      findCycles: () => hK,
      floydWarshall: () => bK,
      isAcyclic: () => JK,
      postorder: () => fK,
      preorder: () => eK,
      prim: () => oK,
      shortestPaths: () => FK,
      tarjan: () => HK,
      topsort: () => DK
    });
    var PK = () => 1;

    function uK(KK, wK, iK, pK) {
      return function(KK, wK, iK, pK) {
        let aK, AK = {},
          XK = 0,
          VK = KK.nodes(),
          rK = function(KK) {
            let wK = AK[KK.v],
              pK = AK[KK.w];
            if (!wK || !pK) return;
            let XK = iK(KK);
            wK.distance + XK < pK.distance && (AK[KK.w] = {
              distance: wK.distance + XK,
              predecessor: KK.v
            }, aK = !0)
          },
          QK = function() {
            VK.forEach((function(KK) {
              pK(KK).forEach((function(wK) {
                let iK = wK.v === KK ? wK.v : wK.w,
                  pK = iK === wK.v ? wK.w : wK.v;
                rK({
                  v: iK,
                  w: pK
                })
              }))
            }))
          };
        VK.forEach((function(KK) {
          let iK = KK === wK ? 0 : Number.POSITIVE_INFINITY;
          AK[KK] = {
            distance: iK,
            predecessor: ""
          }
        }));
        let WK = VK.length;
        for (let UK = 1; UK < WK && (aK = !1, XK++, QK(), aK); UK++);
        if (XK === WK - 1 && (aK = !1, QK(), aK)) throw new Error("The graph contains a negative weight cycle");
        return AK
      }(KK, String(wK), iK || PK, pK || function(wK) {
        var iK;
        return null != (iK = KK.outEdges(wK)) ? iK : []
      })
    }

    function YK(KK) {
      let wK, iK = {},
        pK = [];

      function aK(pK) {
        var AK, XK;
        pK in iK || (iK[pK] = !0, wK.push(pK), null == (AK = KK.successors(pK)) || AK.forEach(aK), null == (XK = KK.predecessors(pK)) || XK.forEach(aK))
      }
      return KK.nodes().forEach((function(KK) {
        wK = [], aK(KK), wK.length && pK.push(wK)
      })), pK
    }
    var qK = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((KK => KK.key))
        }
        has(KK) {
          return KK in this._keyIndices
        }
        priority(KK) {
          let wK = this._keyIndices[KK];
          if (void 0 !== wK) return this._arr[wK].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(KK, wK) {
          let iK = this._keyIndices,
            pK = String(KK);
          if (!(pK in iK)) {
            let KK = this._arr,
              aK = KK.length;
            return iK[pK] = aK, KK.push({
              key: pK,
              priority: wK
            }), this._decrease(aK), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let KK = this._arr.pop();
          return delete this._keyIndices[KK.key], this._heapify(0), KK.key
        }
        decrease(KK, wK) {
          let iK = this._keyIndices[KK];
          if (void 0 === iK) throw new Error(`Key not found: ${KK}`);
          let pK = this._arr[iK].priority;
          if (wK > pK) throw new Error(`New priority is greater than current priority. Key: ${KK} Old: ${pK} New: ${wK}`);
          this._arr[iK].priority = wK, this._decrease(iK)
        }
        _heapify(KK) {
          let wK = this._arr,
            iK = 2 * KK,
            pK = iK + 1,
            aK = KK;
          iK < wK.length && (aK = wK[iK].priority < wK[aK].priority ? iK : aK, pK < wK.length && (aK = wK[pK].priority < wK[aK].priority ? pK : aK), aK !== KK && (this._swap(KK, aK), this._heapify(aK)))
        }
        _decrease(KK) {
          let wK, iK = this._arr,
            pK = iK[KK].priority;
          for (; 0 !== KK && (wK = KK >> 1, !(iK[wK].priority < pK));) this._swap(KK, wK), KK = wK
        }
        _swap(KK, wK) {
          let iK = this._arr,
            pK = this._keyIndices,
            aK = iK[KK],
            AK = iK[wK];
          iK[KK] = AK, iK[wK] = aK, pK[AK.key] = KK, pK[aK.key] = wK
        }
      },
      gK = () => 1;

    function IK(KK, wK, iK, pK) {
      return function(KK, wK, iK, pK) {
        let aK, AK, XK = {},
          VK = new qK,
          rK = function(KK) {
            let wK = KK.v !== aK ? KK.v : KK.w,
              pK = XK[wK];
            if (!pK) return;
            let rK = iK(KK),
              QK = AK.distance + rK;
            if (rK < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + KK + " Weight: " + rK);
            QK < pK.distance && (pK.distance = QK, pK.predecessor = aK, VK.decrease(wK, QK))
          };
        for (KK.nodes().forEach((function(KK) {
            let iK = KK === wK ? 0 : Number.POSITIVE_INFINITY;
            XK[KK] = {
              distance: iK,
              predecessor: ""
            }, VK.add(KK, iK)
          })); VK.size() > 0;) {
          aK = VK.removeMin();
          let KK = XK[aK];
          if (!KK || KK.distance === Number.POSITIVE_INFINITY) break;
          AK = KK, pK(aK).forEach(rK)
        }
        return XK
      }(KK, String(wK), iK || gK, pK || function(wK) {
        var iK;
        return null != (iK = KK.outEdges(wK)) ? iK : []
      })
    }

    function LK(KK, wK, iK) {
      return KK.nodes().reduce((function(pK, aK) {
        return pK[aK] = IK(KK, aK, wK, iK), pK
      }), {})
    }

    function HK(KK) {
      let wK = 0,
        iK = [],
        pK = {},
        aK = [];

      function AK(XK) {
        var VK;
        let rK = pK[XK] = {
          onStack: !0,
          lowlink: wK,
          index: wK++
        };
        if (iK.push(XK), null == (VK = KK.successors(XK)) || VK.forEach((function(KK) {
            if (KK in pK) {
              let wK = pK[KK];
              null != wK && wK.onStack && (rK.lowlink = Math.min(rK.lowlink, wK.index))
            } else {
              AK(KK);
              let wK = pK[KK];
              wK && (rK.lowlink = Math.min(rK.lowlink, wK.lowlink))
            }
          })), rK.lowlink === rK.index) {
          let KK, wK = [];
          do {
            KK = iK.pop();
            let aK = pK[KK];
            aK && (aK.onStack = !1), wK.push(KK)
          } while (XK !== KK);
          aK.push(wK)
        }
      }
      return KK.nodes().forEach((function(KK) {
        KK in pK || AK(KK)
      })), aK
    }

    function hK(KK) {
      return HK(KK).filter((function(wK) {
        var iK;
        let pK = wK[0];
        return !!pK && (wK.length > 1 || 1 === wK.length && (null != (iK = KK.outEdges(pK, pK)) ? iK : []).length > 0)
      }))
    }
    var NK = () => 1;

    function bK(KK, wK, iK) {
      return function(KK, wK, iK) {
        let pK = {},
          aK = KK.nodes();
        return aK.forEach((function(KK) {
          let AK = {};
          pK[KK] = AK, AK[KK] = {
            distance: 0,
            predecessor: ""
          }, aK.forEach((function(wK) {
            KK !== wK && (AK[wK] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), iK(KK).forEach((function(iK) {
            let pK = iK.v === KK ? iK.w : iK.v,
              aK = wK(iK);
            AK[pK] = {
              distance: aK,
              predecessor: KK
            }
          }))
        })), aK.forEach((function(KK) {
          let wK = pK[KK];
          wK && aK.forEach((function(iK) {
            let AK = pK[iK];
            AK && aK.forEach((function(iK) {
              let pK = AK[KK],
                aK = wK[iK],
                XK = AK[iK];
              if (pK && aK && XK) {
                let KK = pK.distance + aK.distance;
                KK < XK.distance && (XK.distance = KK, XK.predecessor = aK.predecessor)
              }
            }))
          }))
        })), pK
      }(KK, wK || NK, iK || function(wK) {
        var iK;
        return null != (iK = KK.outEdges(wK)) ? iK : []
      })
    }
    var CK = class extends Error {
      constructor(KK) {
        super(KK), this.name = "CycleException"
      }
    };

    function DK(KK) {
      let wK = {},
        iK = {},
        pK = [];
      if (KK.sinks().forEach((function aK(AK) {
          var XK;
          if (AK in iK) throw new CK;
          AK in wK || (iK[AK] = !0, wK[AK] = !0, null == (XK = KK.predecessors(AK)) || XK.forEach(aK), delete iK[AK], pK.push(AK))
        })), Object.keys(wK).length !== KK.nodeCount()) throw new CK;
      return pK
    }

    function JK(KK) {
      try {
        DK(KK)
      } catch (wK) {
        if (wK instanceof CK) return !1;
        throw wK
      }
      return !0
    }

    function MK(KK, wK, iK, pK, aK) {
      Array.isArray(wK) || (wK = [wK]);
      let AK = wK => {
          var iK;
          return null != (iK = KK.isDirected() ? KK.successors(wK) : KK.neighbors(wK)) ? iK : []
        },
        XK = {};
      return wK.forEach((function(wK) {
        if (!KK.hasNode(wK)) throw new Error("Graph does not have node: " + wK);
        aK = OK(KK, wK, "post" === iK, XK, AK, pK, aK)
      })), aK
    }

    function OK(KK, wK, iK, pK, aK, AK, XK) {
      return wK in pK || (pK[wK] = !0, iK || (XK = AK(XK, wK)), aK(wK).forEach((function(wK) {
        XK = OK(KK, wK, iK, pK, aK, AK, XK)
      })), iK && (XK = AK(XK, wK))), XK
    }

    function dK(KK, wK, iK) {
      return MK(KK, wK, iK, (function(KK, wK) {
        return KK.push(wK), KK
      }), [])
    }

    function fK(KK, wK) {
      return dK(KK, wK, "post")
    }

    function eK(KK, wK) {
      return dK(KK, wK, "pre")
    }

    function oK(KK, wK) {
      var iK;
      let pK, aK = new rK,
        AK = {},
        XK = new qK;

      function VK(KK) {
        let iK = KK.v === pK ? KK.w : KK.v,
          aK = XK.priority(iK);
        if (void 0 !== aK) {
          let VK = wK(KK);
          VK < aK && (AK[iK] = pK, XK.decrease(iK, VK))
        }
      }
      if (0 === KK.nodeCount()) return aK;
      KK.nodes().forEach((function(KK) {
        XK.add(KK, Number.POSITIVE_INFINITY), aK.setNode(KK)
      }));
      let QK = KK.nodes()[0];
      void 0 !== QK && XK.decrease(QK, 0);
      let WK = !1;
      for (; XK.size() > 0;) {
        if (pK = XK.removeMin(), pK in AK) aK.setEdge(pK, AK[pK]);
        else {
          if (WK) throw new Error("Input graph is not connected: " + KK);
          WK = !0
        }
        null == (iK = KK.nodeEdges(pK)) || iK.forEach(VK)
      }
      return aK
    }

    function FK(KK, wK, iK, pK) {
      return function(KK, wK, iK, pK) {
        if (void 0 === iK) return IK(KK, wK, iK, pK);
        let aK = !1,
          AK = KK.nodes();
        for (let XK = 0; XK < AK.length; XK++) {
          let VK = AK[XK];
          if (void 0 === VK) continue;
          let rK = pK(VK);
          for (let KK = 0; KK < rK.length; KK++) {
            let wK = rK[KK];
            if (!wK) continue;
            let pK = wK.v === VK ? wK.v : wK.w;
            iK({
              v: pK,
              w: pK === wK.v ? wK.w : wK.v
            }) < 0 && (aK = !0)
          }
          if (aK) return uK(KK, wK, iK, pK)
        }
        return IK(KK, wK, iK, pK)
      }(KK, wK, iK, null != pK ? pK : wK => {
        var iK;
        return null != (iK = KK.outEdges(wK)) ? iK : []
      })
    }
    var ZK = rK;

    function xK(KK, wK, iK, pK) {
      let aK = pK;
      for (; KK.hasNode(aK);) aK = BK(pK);
      return iK.dummy = wK, KK.setNode(aK, iK), aK
    }

    function yK(KK) {
      let wK = new ZK({
        multigraph: KK.isMultigraph()
      }).setGraph(KK.graph());
      return KK.nodes().forEach((iK => {
        KK.children(iK).length || wK.setNode(iK, KK.node(iK))
      })), KK.edges().forEach((iK => {
        wK.setEdge(iK, KK.edge(iK))
      })), wK
    }

    function zK(KK, wK) {
      let iK, pK, aK = KK.x,
        AK = KK.y,
        XK = wK.x - aK,
        VK = wK.y - AK,
        rK = KK.width / 2,
        QK = KK.height / 2;
      if (!XK && !VK) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(VK) * rK > Math.abs(XK) * QK ? (VK < 0 && (QK = -QK), iK = QK * XK / VK, pK = QK) : (XK < 0 && (rK = -rK), iK = rK, pK = rK * VK / XK), {
        x: aK + iK,
        y: AK + pK
      }
    }

    function SK(KK) {
      let wK = Kw(EK(KK) + 1).map((() => []));
      return KK.nodes().forEach((iK => {
        let pK = KK.node(iK),
          aK = pK.rank;
        void 0 !== aK && (wK[aK] || (wK[aK] = []), wK[aK][pK.order] = iK)
      })), wK
    }

    function mK(KK, wK, iK, pK) {
      let aK = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (aK.rank = iK, aK.order = pK), xK(KK, "border", aK, wK)
    }
    var TK = 65535;

    function GK(KK, wK) {
      if (wK.length > TK) {
        let iK = function(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TK,
            iK = [];
          for (let pK = 0; pK < KK.length; pK += wK) {
            let aK = KK.slice(pK, pK + wK);
            iK.push(aK)
          }
          return iK
        }(wK);
        return KK(...iK.map((wK => KK(...wK))))
      }
      return KK(...wK)
    }

    function EK(KK) {
      let wK = KK.nodes().map((wK => {
        let iK = KK.node(wK).rank;
        return void 0 === iK ? Number.MIN_VALUE : iK
      }));
      return GK(Math.max, wK)
    }

    function kK(KK, wK) {
      let iK = Date.now();
      try {
        return wK()
      } finally {
        console.log(KK + " time: " + (Date.now() - iK) + "ms")
      }
    }

    function lK(KK, wK) {
      return wK()
    }
    var nK = 0;

    function BK(KK) {
      return KK + "" + ++nK
    }

    function Kw(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == wK && (wK = KK, KK = 0);
      let pK = KK => KK < wK;
      iK < 0 && (pK = KK => wK < KK);
      let aK = [];
      for (let AK = KK; pK(AK); AK += iK) aK.push(AK);
      return aK
    }

    function ww(KK, wK) {
      let iK = {};
      for (let pK of wK) void 0 !== KK[pK] && (iK[pK] = KK[pK]);
      return iK
    }

    function iw(KK, wK) {
      let iK;
      return iK = "string" == typeof wK ? KK => KK[wK] : wK, Object.entries(KK).reduce(((KK, wK) => {
        let [pK, aK] = wK;
        return KK[pK] = iK(aK, pK), KK
      }), {})
    }
    var pw = "\0";

    function aw(KK, wK, iK) {
      var pK, aK, AK, XK, VK, rK;
      if (!(KK && wK && iK && "edge" === wK.dummy && "edge" === iK.dummy && wK.edgeObj && iK.edgeObj && KK[wK.edgeObj.v] && KK[iK.edgeObj.v] && KK[wK.edgeObj.w] && KK[iK.edgeObj.w])) return 0;
      let QK = !0;
      wK.edgeObj.w === iK.edgeObj.w && (QK = !1);
      let WK = QK ? null != (aK = null == (pK = KK[wK.edgeObj.v]) ? void 0 : pK.rank) ? aK : NaN : null != (XK = null == (AK = KK[wK.edgeObj.w]) ? void 0 : AK.rank) ? XK : NaN,
        UK = Object.entries(KK).find((KK => {
          var iK, pK;
          return (null == (iK = KK[1].edgeObj) ? void 0 : iK.v) === wK.edgeObj.v && (null == (pK = KK[1].edgeObj) ? void 0 : pK.w) === wK.edgeObj.w && KK[1].rank === WK
        })),
        vK = Object.entries(KK).find((KK => {
          var wK, pK;
          return (null == (wK = KK[1].edgeObj) ? void 0 : wK.v) === iK.edgeObj.v && (null == (pK = KK[1].edgeObj) ? void 0 : pK.w) === iK.edgeObj.w && KK[1].rank === WK
        }));
      if (!UK || !vK) return 0;
      let sK = null != (VK = UK[1].order) ? VK : NaN,
        jK = null != (rK = vK[1].order) ? rK : NaN;
      return isNaN(sK - jK) ? 0 : sK - jK
    }
    var Aw = "3.1.1";

    function Xw(KK) {
      KK._prev._next = KK._next, KK._next._prev = KK._prev, delete KK._next, delete KK._prev
    }

    function Vw(KK, wK) {
      if ("_next" !== KK && "_prev" !== KK) return wK
    }
    var rw = class {
        constructor() {
          aK(this, "_sentinel");
          let KK = {};
          KK._next = KK._prev = KK, this._sentinel = KK
        }
        dequeue() {
          let KK = this._sentinel,
            wK = KK._prev;
          if (wK !== KK) return Xw(wK), wK
        }
        enqueue(KK) {
          let wK = this._sentinel;
          KK._prev && KK._next && Xw(KK), KK._next = wK._next, wK._next._prev = KK, wK._next = KK, KK._prev = wK
        }
        toString() {
          let KK = [],
            wK = this._sentinel,
            iK = wK._prev;
          for (; iK !== wK;) KK.push(JSON.stringify(iK, Vw)), iK = iK._prev;
          return "[" + KK.join(", ") + "]"
        }
      },
      Qw = () => 1;

    function Ww(KK, wK) {
      if (KK.nodeCount() <= 1) return [];
      let iK = function(KK, wK) {
        let iK = new ZK,
          pK = 0,
          aK = 0;
        KK.nodes().forEach((KK => {
          iK.setNode(KK, {
            v: KK,
            in: 0,
            out: 0
          })
        })), KK.edges().forEach((KK => {
          let AK = iK.edge(KK.v, KK.w) || 0,
            XK = wK(KK),
            VK = AK + XK;
          iK.setEdge(KK.v, KK.w, VK);
          let rK = iK.node(KK.v),
            QK = iK.node(KK.w);
          aK = Math.max(aK, rK.out += XK), pK = Math.max(pK, QK.in += XK)
        }));
        let AK = function(KK) {
            let wK = [];
            for (let iK = 0; iK < KK; iK++) wK.push(iK);
            return wK
          }(aK + pK + 3).map((() => new rw)),
          XK = pK + 1;
        return iK.nodes().forEach((KK => {
          vw(AK, XK, iK.node(KK))
        })), {
          graph: iK,
          buckets: AK,
          zeroIdx: XK
        }
      }(KK, wK || Qw);
      return function(KK, wK, iK) {
        var pK;
        let aK, AK = [],
          XK = wK[wK.length - 1],
          VK = wK[0];
        for (; KK.nodeCount();) {
          for (; aK = VK.dequeue();) Uw(KK, wK, iK, aK);
          for (; aK = XK.dequeue();) Uw(KK, wK, iK, aK);
          if (KK.nodeCount())
            for (let XK = wK.length - 2; XK > 0; --XK)
              if (aK = null == (pK = wK[XK]) ? void 0 : pK.dequeue(), aK) {
                AK = AK.concat(Uw(KK, wK, iK, aK, !0) || []);
                break
              }
        }
        return AK
      }(iK.graph, iK.buckets, iK.zeroIdx).flatMap((wK => KK.outEdges(wK.v, wK.w) || []))
    }

    function Uw(KK, wK, iK, pK, aK) {
      let AK = [],
        XK = aK ? AK : void 0;
      return (KK.inEdges(pK.v) || []).forEach((pK => {
        let XK = KK.edge(pK),
          VK = KK.node(pK.v);
        aK && AK.push({
          v: pK.v,
          w: pK.w
        }), VK.out -= XK, vw(wK, iK, VK)
      })), (KK.outEdges(pK.v) || []).forEach((pK => {
        let aK = KK.edge(pK),
          AK = pK.w,
          XK = KK.node(AK);
        XK.in -= aK, vw(wK, iK, XK)
      })), KK.removeNode(pK.v), XK
    }

    function vw(KK, wK, iK) {
      var pK, aK, AK;
      iK.out ? iK.in ? null == (AK = KK[iK.out - iK.in + wK]) || AK.enqueue(iK) : null == (aK = KK[KK.length - 1]) || aK.enqueue(iK) : null == (pK = KK[0]) || pK.enqueue(iK)
    }

    function sw(KK, wK) {
      var iK;
      ("greedy" === KK.graph().acyclicer ? Ww(KK, (iK = KK, KK => iK.edge(KK).weight)) : function(KK, wK) {
        let iK = [],
          pK = {},
          aK = {};

        function AK(wK) {
          Object.hasOwn(aK, wK) || (aK[wK] = !0, pK[wK] = !0, KK.outEdges(wK).forEach((KK => {
            Object.hasOwn(pK, KK.w) ? iK.push(KK) : AK(KK.w)
          })), delete pK[wK])
        }

        function XK(AK) {
          var VK;
          Object.hasOwn(aK, AK) || (aK[AK] = !0, pK[AK] = !0, null == (VK = KK.outEdges(AK)) || VK.forEach((aK => {
            var VK, rK;
            Object.hasOwn(pK, aK.w) || (null == (VK = wK.node(AK)) ? void 0 : VK.rank) > (null == (rK = wK.node(aK.w)) ? void 0 : rK.rank) && function(KK, wK, iK) {
              let pK = new Set;

              function aK(wK) {
                var AK;
                if (KK.sources().includes(wK)) return !0;
                pK.add(wK);
                for (let XK of null != (AK = KK.inEdges(wK)) ? AK : [])
                  if ((XK.v !== iK.v || XK.w !== iK.w) && !pK.has(XK.v) && aK(XK.v)) return !0;
                return !1
              }
              return aK(wK)
            }(KK, aK.w, aK) ? iK.push(aK) : XK(aK.w)
          })), delete pK[AK])
        }
        let VK = AK;
        return wK && "function" == typeof wK.node && (VK = XK), KK.sources().forEach(VK), KK.nodes().forEach(VK), iK
      }(KK, null != wK ? wK : null)).forEach((wK => {
        let iK = KK.edge(wK);
        KK.removeEdge(wK), iK.forwardName = wK.name, iK.reversed = !0, KK.setEdge(wK.w, wK.v, iK, BK("rev"))
      }))
    }

    function jw(KK) {
      KK.graph().dummyChains = [], KK.edges().forEach((wK => function(KK, wK) {
        let iK, pK, aK, AK = wK.v,
          XK = KK.node(AK).rank,
          VK = wK.w,
          rK = KK.node(VK).rank,
          QK = wK.name,
          WK = KK.edge(wK),
          UK = WK.labelRank;
        if (rK === XK + 1) return;
        for (KK.removeEdge(wK), aK = 0, ++XK; XK < rK; ++aK, ++XK) WK.points = [], pK = {
          width: 0,
          height: 0,
          edgeLabel: WK,
          edgeObj: wK,
          rank: XK
        }, iK = xK(KK, "edge", pK, "_d"), XK === UK && (pK.width = WK.width, pK.height = WK.height, pK.dummy = "edge-label", pK.labelpos = WK.labelpos), KK.setEdge(AK, iK, {
          weight: WK.weight
        }, QK), 0 === aK && KK.graph().dummyChains.push(iK), AK = iK;
        KK.setEdge(AK, VK, {
          weight: WK.weight
        }, QK)
      }(KK, wK)))
    }

    function tw(KK) {
      let wK = {};
      KK.sources().forEach((function iK(pK) {
        let aK = KK.node(pK);
        if (Object.hasOwn(wK, pK)) return aK.rank;
        wK[pK] = !0;
        let AK = KK.outEdges(pK),
          XK = AK ? AK.map((wK => null == wK ? Number.POSITIVE_INFINITY : iK(wK.w) - KK.edge(wK).minlen)) : [],
          VK = GK(Math.min, XK);
        return VK === Number.POSITIVE_INFINITY && (VK = 0), aK.rank = VK
      }))
    }

    function Rw(KK, wK) {
      return KK.node(wK.w).rank - KK.node(wK.v).rank - KK.edge(wK).minlen
    }
    var Pw = function(KK) {
      let wK = new ZK({
          directed: !1
        }),
        iK = KK.nodes();
      if (0 === iK.length) throw new Error("Graph must have at least one node");
      let pK, aK, AK = iK[0],
        XK = KK.nodeCount();
      for (wK.setNode(AK, {}); uw(wK, KK) < XK && (pK = Yw(wK, KK), pK);) aK = wK.hasNode(pK.v) ? Rw(KK, pK) : -Rw(KK, pK), qw(wK, KK, aK);
      return wK
    };

    function uw(KK, wK) {
      return KK.nodes().forEach((function iK(pK) {
        let aK = wK.nodeEdges(pK);
        aK && aK.forEach((aK => {
          let AK = aK.v,
            XK = pK === AK ? aK.w : AK;
          !KK.hasNode(XK) && !Rw(wK, aK) && (KK.setNode(XK, {}), KK.setEdge(pK, XK, {}), iK(XK))
        }))
      })), KK.nodeCount()
    }

    function Yw(KK, wK) {
      return wK.edges().reduce(((iK, pK) => {
        let aK = Number.POSITIVE_INFINITY;
        return KK.hasNode(pK.v) !== KK.hasNode(pK.w) && (aK = Rw(wK, pK)), aK < iK[0] ? [aK, pK] : iK
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function qw(KK, wK, iK) {
      KK.nodes().forEach((KK => wK.node(KK).rank += iK))
    }
    var {
      preorder: gw,
      postorder: Iw
    } = cK, Lw = Hw;

    function Hw(KK) {
      KK = function(KK) {
        let wK = (new ZK).setGraph(KK.graph());
        return KK.nodes().forEach((iK => wK.setNode(iK, KK.node(iK)))), KK.edges().forEach((iK => {
          let pK = wK.edge(iK.v, iK.w) || {
              weight: 0,
              minlen: 1
            },
            aK = KK.edge(iK);
          wK.setEdge(iK.v, iK.w, {
            weight: pK.weight + aK.weight,
            minlen: Math.max(pK.minlen, aK.minlen)
          })
        })), wK
      }(KK), tw(KK);
      let wK, iK, pK = Pw(KK);
      for (bw(pK), hw(pK, KK); wK = Dw(pK);) iK = Jw(pK, KK, wK), Mw(pK, KK, wK, iK)
    }

    function hw(KK, wK) {
      let iK = Iw(KK, KK.nodes());
      iK = iK.slice(0, iK.length - 1), iK.forEach((iK => function(KK, wK, iK) {
        let pK = KK.node(iK).parent,
          aK = KK.edge(iK, pK);
        aK.cutvalue = Nw(KK, wK, iK)
      }(KK, wK, iK)))
    }

    function Nw(KK, wK, iK) {
      let pK = KK.node(iK).parent,
        aK = !0,
        AK = wK.edge(iK, pK),
        XK = 0;
      AK || (aK = !1, AK = wK.edge(pK, iK)), XK = AK.weight;
      let VK = wK.nodeEdges(iK);
      return VK && VK.forEach((AK => {
        let VK = AK.v === iK,
          rK = VK ? AK.w : AK.v;
        if (rK !== pK) {
          let pK = VK === aK,
            QK = wK.edge(AK).weight;
          if (XK += pK ? QK : -QK, function(KK, wK, iK) {
              return KK.hasEdge(wK, iK)
            }(KK, iK, rK)) {
            let wK = KK.edge(iK, rK).cutvalue;
            XK += pK ? -wK : wK
          }
        }
      })), XK
    }

    function bw(KK, wK) {
      arguments.length < 2 && (wK = KK.nodes()[0]), Cw(KK, {}, 1, wK)
    }

    function Cw(KK, wK, iK, pK, aK) {
      let AK = iK,
        XK = KK.node(pK);
      wK[pK] = !0;
      let VK = KK.neighbors(pK);
      return VK && VK.forEach((aK => {
        Object.hasOwn(wK, aK) || (iK = Cw(KK, wK, iK, aK, pK))
      })), XK.low = AK, XK.lim = iK++, aK ? XK.parent = aK : delete XK.parent, iK
    }

    function Dw(KK) {
      return KK.edges().find((wK => KK.edge(wK).cutvalue < 0))
    }

    function Jw(KK, wK, iK) {
      let pK = iK.v,
        aK = iK.w;
      wK.hasEdge(pK, aK) || (pK = iK.w, aK = iK.v);
      let AK = KK.node(pK),
        XK = KK.node(aK),
        VK = AK,
        rK = !1;
      return AK.lim > XK.lim && (VK = XK, rK = !0), wK.edges().filter((wK => rK === Ow(KK, KK.node(wK.v), VK) && rK !== Ow(KK, KK.node(wK.w), VK))).reduce(((KK, iK) => Rw(wK, iK) < Rw(wK, KK) ? iK : KK))
    }

    function Mw(KK, wK, iK, pK) {
      let aK = iK.v,
        AK = iK.w;
      KK.removeEdge(aK, AK), KK.setEdge(pK.v, pK.w, {}), bw(KK), hw(KK, wK),
        function(KK, wK) {
          let iK = KK.nodes().find((wK => !KK.node(wK).parent));
          if (!iK) return;
          let pK = gw(KK, [iK]);
          pK = pK.slice(1), pK.forEach((iK => {
            let pK = KK.node(iK).parent,
              aK = wK.edge(iK, pK),
              AK = !1;
            aK || (aK = wK.edge(pK, iK), AK = !0), wK.node(iK).rank = wK.node(pK).rank + (AK ? aK.minlen : -aK.minlen)
          }))
        }(KK, wK)
    }

    function Ow(KK, wK, iK) {
      return iK.low <= wK.lim && wK.lim <= iK.lim
    }
    Hw.initLowLimValues = bw, Hw.initCutValues = hw, Hw.calcCutValue = Nw, Hw.leaveEdge = Dw, Hw.enterEdge = Jw, Hw.exchangeEdges = Mw;
    var dw = function(KK) {
      let wK = KK.graph().ranker;
      if ("function" == typeof wK) return wK(KK);
      switch (wK) {
        case "network-simplex":
        default:
          ew(KK);
          break;
        case "tight-tree":
          ! function(KK) {
            tw(KK), Pw(KK)
          }(KK);
          break;
        case "longest-path":
          fw(KK);
        case "none":
      }
    };
    var fw = tw;

    function ew(KK) {
      Lw(KK)
    }
    var ow = function(KK) {
      let wK = function(KK) {
          let wK = {},
            iK = 0;

          function pK(aK) {
            let AK = iK;
            KK.children(aK).forEach(pK), wK[aK] = {
              low: AK,
              lim: iK++
            }
          }
          return KK.children(pw).forEach(pK), wK
        }(KK),
        iK = KK.graph();
      if (!Array.isArray(iK.dummyChains)) return;
      iK.dummyChains.forEach((iK => {
        let pK = KK.node(iK),
          aK = pK.edgeObj,
          AK = function(KK, wK, iK, pK) {
            let aK, AK = [],
              XK = [],
              VK = Math.min(wK[iK].low, wK[pK].low),
              rK = Math.max(wK[iK].lim, wK[pK].lim);
            aK = iK;
            do {
              aK = KK.parent(aK), AK.push(aK)
            } while (aK && (wK[aK].low > VK || rK > wK[aK].lim));
            let QK = aK,
              WK = pK;
            for (;
              (WK = KK.parent(WK)) !== QK;) XK.push(WK);
            return {
              path: AK.concat(XK.reverse()),
              lca: QK
            }
          }(KK, wK, aK.v, aK.w),
          XK = AK.path,
          VK = AK.lca,
          rK = 0,
          QK = XK[rK],
          WK = !0;
        for (; iK !== aK.w;) {
          if (pK = KK.node(iK), WK) {
            for (;
              (QK = XK[rK]) !== VK && KK.node(QK).maxRank < pK.rank;) rK++;
            QK === VK && (WK = !1)
          }
          if (!WK) {
            for (; rK < XK.length - 1 && KK.node(XK[rK + 1]).minRank <= pK.rank;) rK++;
            QK = XK[rK]
          }
          void 0 !== QK && KK.setParent(iK, QK), iK = KK.successors(iK)[0]
        }
      }))
    };

    function Fw(KK) {
      let wK = xK(KK, "root", {}, "_root"),
        iK = function(KK) {
          let wK = {};

          function iK(pK, aK) {
            let AK = KK.children(pK);
            AK && AK.length && AK.forEach((KK => iK(KK, aK + 1))), wK[pK] = aK
          }
          return KK.children(pw).forEach((KK => iK(KK, 1))), wK
        }(KK),
        pK = Object.values(iK),
        aK = GK(Math.max, pK) - 1,
        AK = 2 * aK + 1;
      KK.graph().nestingRoot = wK, KK.edges().forEach((wK => KK.edge(wK).minlen *= AK));
      let XK = function(KK) {
        return KK.edges().reduce(((wK, iK) => wK + KK.edge(iK).weight), 0)
      }(KK) + 1;
      KK.children(pw).forEach((pK => {
        Zw(KK, wK, AK, XK, aK, iK, pK)
      })), KK.graph().nodeRankFactor = AK
    }

    function Zw(KK, wK, iK, pK, aK, AK, XK) {
      var VK;
      let rK = KK.children(XK);
      if (!rK.length) return void(XK !== wK && KK.setEdge(wK, XK, {
        weight: 0,
        minlen: iK
      }));
      let QK = mK(KK, "_bt"),
        WK = mK(KK, "_bb"),
        UK = KK.node(XK);
      KK.setParent(QK, XK), UK.borderTop = QK, KK.setParent(WK, XK), UK.borderBottom = WK, rK.forEach((VK => {
        var rK;
        Zw(KK, wK, iK, pK, aK, AK, VK);
        let UK = KK.node(VK),
          vK = UK.borderTop ? UK.borderTop : VK,
          sK = UK.borderBottom ? UK.borderBottom : VK,
          jK = UK.borderTop ? pK : 2 * pK,
          tK = vK !== sK ? 1 : aK - (null != (rK = AK[XK]) ? rK : 0) + 1;
        KK.setEdge(QK, vK, {
          weight: jK,
          minlen: tK,
          nestingEdge: !0
        }), KK.setEdge(sK, WK, {
          weight: jK,
          minlen: tK,
          nestingEdge: !0
        })
      })), KK.parent(XK) || KK.setEdge(wK, QK, {
        weight: 0,
        minlen: aK + (null != (VK = AK[XK]) ? VK : 0)
      })
    }
    var xw = function(KK) {
      KK.children(pw).forEach((function wK(iK) {
        let pK = KK.children(iK),
          aK = KK.node(iK);
        if (pK.length && pK.forEach(wK), aK && Object.hasOwn(aK, "minRank")) {
          aK.borderLeft = [], aK.borderRight = [];
          for (let wK = aK.minRank, pK = aK.maxRank + 1; wK < pK; ++wK) yw(KK, "borderLeft", "_bl", iK, aK, wK), yw(KK, "borderRight", "_br", iK, aK, wK)
        }
      }))
    };

    function yw(KK, wK, iK, pK, aK, AK) {
      let XK = {
          width: 0,
          height: 0,
          rank: AK,
          borderType: wK
        },
        VK = aK[wK][AK - 1],
        rK = xK(KK, "border", XK, iK);
      aK[wK][AK] = rK, KK.setParent(rK, pK), VK && KK.setEdge(VK, rK, {
        weight: 1
      })
    }

    function zw(KK) {
      var wK;
      let iK = null == (wK = KK.graph().rankdir) ? void 0 : wK.toLowerCase();
      ("bt" === iK || "rl" === iK) && function(KK) {
        KK.nodes().forEach((wK => Tw(KK.node(wK)))), KK.edges().forEach((wK => {
          var iK;
          let pK = KK.edge(wK);
          null == (iK = pK.points) || iK.forEach(Tw), Object.hasOwn(pK, "y") && Tw(pK)
        }))
      }(KK), ("lr" === iK || "rl" === iK) && (function(KK) {
        KK.nodes().forEach((wK => Gw(KK.node(wK)))), KK.edges().forEach((wK => {
          var iK;
          let pK = KK.edge(wK);
          null == (iK = pK.points) || iK.forEach(Gw), Object.hasOwn(pK, "x") && Gw(pK)
        }))
      }(KK), Sw(KK))
    }

    function Sw(KK) {
      KK.nodes().forEach((wK => mw(KK.node(wK)))), KK.edges().forEach((wK => mw(KK.edge(wK))))
    }

    function mw(KK) {
      let wK = KK.width;
      KK.width = KK.height, KK.height = wK
    }

    function Tw(KK) {
      KK.y = -KK.y
    }

    function Gw(KK) {
      let wK = KK.x;
      KK.x = KK.y, KK.y = wK
    }

    function Ew(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        iK = {},
        pK = KK.nodes().filter((wK => !KK.children(wK).length)),
        aK = pK.map((wK => KK.node(wK).rank)),
        AK = Kw(GK(Math.max, aK) + 1).map((() => []));
      return pK.sort(((wK, iK) => KK.node(wK).rank - KK.node(iK).rank)).forEach((function pK(aK) {
        if (iK[aK]) return;
        iK[aK] = !0;
        let XK = KK.node(aK);
        AK[XK.rank].push(aK);
        let VK = KK.successors(aK);
        VK && [...VK].sort(((iK, pK) => function(iK, pK) {
          let aK = KK.node(iK),
            AK = KK.node(pK);
          return aw(wK, aK, AK)
        }(iK, pK))).forEach(pK)
      })), AK
    }

    function kw(KK, wK) {
      let iK = 0;
      for (let pK = 1; pK < wK.length; ++pK) iK += lw(KK, wK[pK - 1], wK[pK]);
      return iK
    }

    function lw(KK, wK, iK) {
      let pK = function(KK, wK) {
          return KK.reduce(((KK, iK, pK) => (KK[iK] = wK[pK], KK)), {})
        }(iK, iK.map(((KK, wK) => wK))),
        aK = wK.flatMap((wK => {
          let iK = KK.outEdges(wK);
          return iK ? iK.map((wK => ({
            pos: pK[wK.w],
            weight: KK.edge(wK).weight
          }))).sort(((KK, wK) => KK.pos - wK.pos)) : []
        })),
        AK = 1;
      for (; AK < iK.length;) AK <<= 1;
      let XK = 2 * AK - 1;
      AK -= 1;
      let VK = new Array(XK).fill(0),
        rK = 0;
      return aK.forEach((KK => {
        let wK = KK.pos + AK;
        VK[wK] += KK.weight;
        let iK = 0;
        for (; wK > 0;) wK % 2 && (iK += VK[wK + 1]), wK = wK - 1 >> 1, VK[wK] += KK.weight;
        rK += KK.weight * iK
      })), rK
    }

    function nw(KK, wK) {
      let iK = {};
      return KK.forEach(((KK, wK) => {
          let pK = {
            indegree: 0,
            in: [],
            out: [],
            vs: [KK.v],
            i: wK
          };
          void 0 !== KK.barycenter && (pK.barycenter = KK.barycenter, pK.weight = KK.weight), iK[KK.v] = pK
        })), wK.edges().forEach((KK => {
          let wK = iK[KK.v],
            pK = iK[KK.w];
          void 0 !== wK && void 0 !== pK && (pK.indegree++, wK.out.push(pK))
        })),
        function(KK) {
          let wK = [];

          function iK(KK) {
            return wK => {
              wK.merged || (void 0 === wK.barycenter || void 0 === KK.barycenter || wK.barycenter >= KK.barycenter) && function(KK, wK) {
                let iK = 0,
                  pK = 0;
                KK.weight && (iK += KK.barycenter * KK.weight, pK += KK.weight), wK.weight && (iK += wK.barycenter * wK.weight, pK += wK.weight), KK.vs = wK.vs.concat(KK.vs), KK.barycenter = iK / pK, KK.weight = pK, KK.i = Math.min(wK.i, KK.i), wK.merged = !0
              }(KK, wK)
            }
          }

          function pK(wK) {
            return iK => {
              iK.in.push(wK), 0 === --iK.indegree && KK.push(iK)
            }
          }
          for (; KK.length;) {
            let aK = KK.pop();
            wK.push(aK), aK.in.reverse().forEach(iK(aK)), aK.out.forEach(pK(aK))
          }
          return wK.filter((KK => !KK.merged)).map((KK => ww(KK, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(iK).filter((KK => !KK.indegree)))
    }

    function Bw(KK, wK, iK, pK, aK) {
      let AK = {},
        XK = null,
        VK = null,
        rK = aK;
      "boolean" == typeof wK ? (rK = wK, AK = {}) : wK && (AK = wK, XK = null != iK ? iK : null, VK = null != pK ? pK : null);
      let QK = function(KK, wK) {
          let iK = {
            lhs: [],
            rhs: []
          };
          return KK.forEach((KK => {
            wK(KK) ? iK.lhs.push(KK) : iK.rhs.push(KK)
          })), iK
        }(KK, (KK => Object.hasOwn(KK, "barycenter"))),
        WK = QK.lhs,
        UK = QK.rhs.sort(((KK, wK) => wK.i - KK.i)),
        vK = [],
        sK = 0,
        jK = 0,
        tK = 0;
      WK.sort(function(KK, wK, iK) {
        return (pK, aK) => {
          if (pK.barycenter < aK.barycenter) return -1;
          if (pK.barycenter > aK.barycenter) return 1;
          if (KK && ("string" == typeof pK.vs[0] || "string" == typeof aK.vs[0])) {
            let iK = KK.node(pK.vs[0]),
              AK = KK.node(aK.vs[0]),
              XK = aw(wK, iK, AK);
            if (0 !== XK) return XK
          }
          return iK ? aK.i - pK.i : pK.i - aK.i
        }
      }(VK, XK, !!rK));
      for (let [cK, PK] of Object.entries(AK)) {
        let KK = WK.findIndex((KK => KK.vs[0] === cK));
        WK.splice(KK + 1, 0, PK)
      }
      tK = Ki(vK, UK, tK), WK.forEach((KK => {
        tK += KK.vs.length, vK.push(KK.vs), sK += KK.barycenter * KK.weight, jK += KK.weight, tK = Ki(vK, UK, tK)
      }));
      let RK = {
        vs: vK.flat(1)
      };
      return jK && (RK.barycenter = sK / jK, RK.weight = jK), RK
    }

    function Ki(KK, wK, iK) {
      let pK;
      for (; wK.length && (pK = wK[wK.length - 1]).i <= iK;) wK.pop(), KK.push(pK.vs), iK++;
      return iK
    }

    function wi(KK, wK, iK, pK, aK) {
      var AK, XK, VK, rK, QK, WK, UK, vK, sK, jK, tK;
      let RK = null,
        cK = aK;
      "boolean" == typeof pK ? (cK = pK, RK = null) : void 0 !== pK && (RK = pK);
      let PK = KK.children(wK),
        uK = KK.node(wK),
        YK = uK ? uK.borderLeft : void 0,
        qK = uK ? uK.borderRight : void 0,
        gK = {};
      YK && (PK = PK.filter((KK => KK !== YK && KK !== qK)));
      let IK = function(KK) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((wK => {
          let iK = KK.inEdges(wK);
          if (!iK || !iK.length) return {
            v: wK
          };
          {
            let pK = iK.reduce(((wK, iK) => {
              let pK = KK.edge(iK),
                aK = KK.node(iK.v);
              return {
                sum: wK.sum + pK.weight * aK.order,
                weight: wK.weight + pK.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: wK,
              barycenter: pK.sum / pK.weight,
              weight: pK.weight
            }
          }
        }))
      }(KK, PK);
      IK.forEach((wK => {
        if (KK.children(wK.v).length) {
          let {
            result: pK
          } = wi(KK, wK.v, iK, RK, cK);
          gK[wK.v] = pK, Object.hasOwn(pK, "barycenter") && function(KK, wK) {
            void 0 !== KK.barycenter ? (KK.barycenter = (KK.barycenter * KK.weight + wK.barycenter * wK.weight) / (KK.weight + wK.weight), KK.weight += wK.weight) : (KK.barycenter = wK.barycenter, KK.weight = wK.weight)
          }(wK, pK)
        }
      }));
      let LK = nw(IK, iK);
      ! function(KK, wK) {
        KK.forEach((KK => {
          KK.vs = KK.vs.flatMap((KK => wK[KK] ? wK[KK].vs : KK))
        }))
      }(LK, gK);
      let HK = {},
        hK = !1;
      for (let bK = 0; bK < LK.length; bK++)
        for (let wK = bK + 1; wK < LK.length; wK++)
          if (LK[bK] && LK[wK] && null != (AK = LK[bK]) && AK.barycenter && null != (XK = LK[wK]) && XK.barycenter && (null == (VK = LK[bK]) ? void 0 : VK.barycenter) === LK[wK].barycenter) {
            let iK = null != (QK = null == (rK = LK[bK]) ? void 0 : rK.vs[0]) ? QK : "",
              pK = null != (UK = null == (WK = LK[wK]) ? void 0 : WK.vs[0]) ? UK : "",
              aK = KK.node(iK),
              AK = KK.node(pK);
            if ("edge" === aK.dummy && "edge" === AK.dummy && (null == (vK = aK.edgeObj) ? void 0 : vK.v) === (null == (sK = AK.edgeObj) ? void 0 : sK.v) && (null == (jK = aK.edgeObj) ? void 0 : jK.w) === (null == (tK = AK.edgeObj) ? void 0 : tK.w)) {
              if (aK.edgeLabel.reversed) {
                HK[pK] = LK[bK], LK.splice(bK, 1), bK--;
                break
              }
              HK[iK] = LK[wK], LK.splice(wK, 1), wK--
            } else hK = !0
          } let NK = Bw(LK, HK, RK, KK, cK);
      if (YK && qK) {
        NK.vs = [YK, NK.vs, qK].flat(1);
        let wK = KK.predecessors(YK);
        if (wK && wK.length) {
          let iK = KK.node(wK[0]),
            pK = KK.predecessors(qK),
            aK = KK.node(pK[0]);
          Object.hasOwn(NK, "barycenter") || (NK.barycenter = 0, NK.weight = 0), NK.barycenter = (NK.barycenter * NK.weight + iK.order + aK.order) / (NK.weight + 2), NK.weight += 2
        }
      }
      return Object.defineProperty(NK, "result", {
        value: NK,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(NK, "usedBias", {
        value: hK,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), NK
    }

    function ii(KK, wK, iK, pK) {
      pK || (pK = KK.nodes());
      let aK = function(KK) {
          let wK;
          for (; KK.hasNode(wK = BK("_root")););
          return wK
        }(KK),
        AK = new ZK({
          compound: !0
        }).setGraph({
          root: aK
        }).setDefaultNodeLabel((wK => KK.node(wK)));
      return pK.forEach((pK => {
        let XK = KK.node(pK),
          VK = KK.parent(pK);
        if (XK.rank === wK || XK.minRank <= wK && wK <= XK.maxRank) {
          AK.setNode(pK), AK.setParent(pK, VK || aK);
          let rK = KK[iK](pK);
          rK && rK.forEach((wK => {
            let iK = wK.v === pK ? wK.w : wK.v,
              aK = AK.edge(iK, pK),
              XK = void 0 !== aK ? aK.weight : 0;
            AK.setEdge(iK, pK, {
              weight: KK.edge(wK).weight + XK
            })
          })), Object.hasOwn(XK, "minRank") && AK.setNode(pK, {
            borderLeft: XK.borderLeft[wK],
            borderRight: XK.borderRight[wK]
          })
        }
      })), AK
    }

    function ai(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof wK.customOrder) return void wK.customOrder(KK, ai);
      let pK = EK(KK),
        aK = Ai(KK, Kw(1, pK + 1), "inEdges"),
        AK = Ai(KK, Kw(pK - 1, -1, -1), "outEdges"),
        XK = Ew(KK, iK);
      if (Vi(KK, XK), wK.disableOptimalOrderHeuristic) return;
      let VK, rK = Number.POSITIVE_INFINITY,
        QK = wK.constraints || [];
      for (let WK = 0, UK = 0; UK < 4; ++WK, ++UK) {
        Xi(WK % 2 ? aK : AK, WK % 4 >= 2, QK, iK), XK = SK(KK);
        let wK = kw(KK, XK);
        wK < rK ? (UK = 0, VK = Object.assign({}, XK), rK = wK) : wK === rK && (VK = structuredClone(XK))
      }
      Vi(KK, VK)
    }

    function Ai(KK, wK, iK) {
      let pK = new Map,
        aK = (KK, wK) => {
          pK.has(KK) || pK.set(KK, []), pK.get(KK).push(wK)
        };
      for (let AK of KK.nodes()) {
        let wK = KK.node(AK);
        if ("number" == typeof wK.rank && aK(wK.rank, AK), "number" == typeof wK.minRank && "number" == typeof wK.maxRank)
          for (let KK = wK.minRank; KK <= wK.maxRank; KK++) KK !== wK.rank && aK(KK, AK)
      }
      return wK.map((function(wK) {
        return ii(KK, wK, iK, pK.get(wK) || [])
      }))
    }

    function Xi(KK, wK, iK, pK) {
      let aK = !0,
        AK = new ZK;
      KK.forEach((function(KK) {
        iK.forEach((KK => AK.setEdge(KK.left, KK.right)));
        let XK = KK.graph().root,
          {
            result: VK,
            usedBias: rK
          } = wi(KK, XK, AK, pK, aK);
        wK && rK && (aK = !aK), VK.vs.forEach(((wK, iK) => KK.node(wK).order = iK)),
          function(KK, wK, iK) {
            let pK, aK = {};
            iK.forEach((iK => {
              let AK, XK, VK = KK.parent(iK);
              for (; VK;) {
                if (AK = KK.parent(VK), AK ? (XK = aK[AK], aK[AK] = VK) : (XK = pK, pK = VK), XK && XK !== VK) return void wK.setEdge(XK, VK);
                VK = AK
              }
            }))
          }(KK, AK, VK.vs)
      }))
    }

    function Vi(KK, wK) {
      Object.values(wK).forEach((wK => wK.forEach(((wK, iK) => KK.node(wK).order = iK))))
    }

    function ri(KK, wK, iK) {
      if (wK > iK) {
        let KK = wK;
        wK = iK, iK = KK
      }
      let pK = KK[wK];
      pK || (KK[wK] = pK = {}), pK[iK] = !0
    }

    function Qi(KK, wK, iK) {
      if (wK > iK) {
        let KK = wK;
        wK = iK, iK = KK
      }
      let pK = KK[wK];
      return void 0 !== pK && Object.hasOwn(pK, iK)
    }

    function Wi(KK, wK, iK, pK) {
      let aK = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        AK = {},
        XK = function(KK, wK, iK, pK) {
          let aK = new ZK,
            AK = KK.graph(),
            XK = function(KK, wK, iK) {
              return (pK, aK, AK) => {
                let XK, VK = pK.node(aK),
                  rK = pK.node(AK),
                  QK = 0;
                if (QK += VK.width / 2, Object.hasOwn(VK, "labelpos")) switch (VK.labelpos.toLowerCase()) {
                  case "l":
                    XK = -VK.width / 2;
                    break;
                  case "r":
                    XK = VK.width / 2
                }
                if (XK && (QK += iK ? XK : -XK), XK = void 0, QK += (VK.dummy ? wK : KK) / 2, QK += (rK.dummy ? wK : KK) / 2, QK += rK.width / 2, Object.hasOwn(rK, "labelpos")) switch (rK.labelpos.toLowerCase()) {
                  case "l":
                    XK = rK.width / 2;
                    break;
                  case "r":
                    XK = -rK.width / 2
                }
                return XK && (QK += iK ? XK : -XK), QK
              }
            }(AK.nodesep, AK.edgesep, pK);
          return wK.forEach((wK => {
            let pK;
            wK.forEach((wK => {
              let AK = iK[wK];
              if (void 0 !== AK) {
                if (aK.setNode(AK), void 0 !== pK) {
                  let VK = iK[pK];
                  if (void 0 !== VK) {
                    let iK = aK.edge(VK, AK);
                    aK.setEdge(VK, AK, Math.max(XK(KK, wK, pK), iK || 0))
                  }
                }
                pK = wK
              }
            }))
          })), aK
        }(KK, wK, iK, aK),
        VK = aK ? "borderLeft" : "borderRight";

      function rK(KK, wK) {
        let iK = XK.nodes().slice(),
          pK = {},
          aK = iK.pop();
        for (; aK;) {
          if (pK[aK]) KK(aK);
          else {
            pK[aK] = !0, iK.push(aK);
            for (let KK of wK(aK)) iK.push(KK)
          }
          aK = iK.pop()
        }
      }
      return rK((function(KK) {
        let wK = XK.inEdges(KK);
        AK[KK] = wK ? wK.reduce(((KK, wK) => {
          var iK;
          let pK = null != (iK = AK[wK.v]) ? iK : 0,
            aK = XK.edge(wK);
          return Math.max(KK, pK + (void 0 !== aK ? aK : 0))
        }), 0) : 0
      }), (function(KK) {
        return XK.predecessors(KK) || []
      })), rK((function(wK) {
        let iK = XK.outEdges(wK),
          pK = Number.POSITIVE_INFINITY;
        iK && (pK = iK.reduce(((KK, wK) => {
          let iK = AK[wK.w],
            pK = XK.edge(wK);
          return Math.min(KK, (void 0 !== iK ? iK : 0) - (void 0 !== pK ? pK : 0))
        }), Number.POSITIVE_INFINITY));
        let aK = KK.node(wK);
        pK !== Number.POSITIVE_INFINITY && aK.borderType !== VK && (AK[wK] = Math.max(void 0 !== AK[wK] ? AK[wK] : 0, pK))
      }), (function(KK) {
        return XK.successors(KK) || []
      })), Object.keys(pK).forEach((KK => {
        var wK;
        let pK = iK[KK];
        void 0 !== pK && (AK[KK] = null != (wK = AK[pK]) ? wK : 0)
      })), AK
    }

    function Ui(KK, wK) {
      let iK, pK = SK(KK),
        aK = Object.assign(function(KK, wK) {
          let iK = {};
          return wK.length && wK.reduce((function(wK, pK) {
            let aK = 0,
              AK = 0,
              XK = wK.length,
              VK = pK[pK.length - 1];
            return pK.forEach(((wK, rK) => {
              let QK = function(KK, wK) {
                  if (KK.node(wK).dummy) {
                    let iK = KK.predecessors(wK);
                    if (iK) return iK.find((wK => KK.node(wK).dummy))
                  }
                }(KK, wK),
                WK = QK ? KK.node(QK).order : XK;
              (QK || wK === VK) && (pK.slice(AK, rK + 1).forEach((wK => {
                let pK = KK.predecessors(wK);
                pK && pK.forEach((pK => {
                  let AK = KK.node(pK),
                    XK = AK.order;
                  (XK < aK || WK < XK) && (!AK.dummy || !KK.node(wK).dummy) && ri(iK, pK, wK)
                }))
              })), AK = rK + 1, aK = WK)
            })), pK
          })), iK
        }(KK, pK), function(KK, wK) {
          let iK = {};

          function pK(wK, pK, aK, AK, XK) {
            Kw(pK, aK).forEach((pK => {
              let aK = wK[pK];
              if (void 0 !== aK && KK.node(aK).dummy) {
                let wK = KK.predecessors(aK);
                wK && wK.forEach((wK => {
                  if (void 0 === wK) return;
                  let pK = KK.node(wK);
                  pK.dummy && (pK.order < AK || pK.order > XK) && ri(iK, wK, aK)
                }))
              }
            }))
          }
          return wK.length && wK.reduce((function(wK, iK) {
            let aK = -1,
              AK = -1,
              XK = 0;
            return iK.forEach(((VK, rK) => {
              if ("border" === KK.node(VK).dummy) {
                let wK = KK.predecessors(VK);
                if (wK && wK.length) {
                  let VK = wK[0];
                  if (void 0 === VK) return;
                  AK = KK.node(VK).order, pK(iK, XK, rK, aK, AK), XK = rK, aK = AK
                }
              }
              pK(iK, XK, iK.length, AK, wK.length)
            })), iK
          })), iK
        }(KK, pK)),
        AK = {};
      ["u", "d"].forEach((XK => {
        iK = "u" === XK ? pK : Object.values(pK).reverse(), ["l", "r"].forEach((pK => {
          "r" === pK && (iK = iK.map((KK => Object.values(KK).reverse())));
          let VK = function(KK, wK, iK, pK, aK) {
              let AK = {},
                XK = {},
                VK = {};
              return wK.forEach((KK => {
                KK.forEach(((KK, wK) => {
                  AK[KK] = KK, XK[KK] = KK, VK[KK] = wK
                }))
              })), wK.forEach((wK => {
                let rK = -1,
                  QK = -1,
                  WK = !1,
                  UK = wK,
                  vK = wK.findIndex((wK => (null == aK ? void 0 : aK.includes(wK)) || vi(wK, KK, aK)));
                vK > 0 && (UK = [wK[vK], ...wK.slice(0, vK), ...wK.slice(vK + 1)], WK = !0), UK.forEach((wK => {
                  var UK;
                  let vK = pK(wK);
                  if (vK && vK.length) {
                    null != aK && aK.includes(wK) && (vK = vK.filter((wK => vi(wK, KK, aK))));
                    let pK = vK.sort(((KK, wK) => {
                        let iK = VK[KK],
                          pK = VK[wK];
                        return (void 0 !== iK ? iK : 0) - (void 0 !== pK ? pK : 0)
                      })),
                      sK = (pK.length - 1) / 2;
                    for (let KK = Math.floor(sK), aK = Math.ceil(sK); KK <= aK; ++KK) {
                      let aK = pK[KK];
                      if (void 0 === aK) continue;
                      let vK = VK[aK];
                      if (void 0 !== vK && XK[wK] === wK && rK < vK && VK[aK] !== QK && !Qi(iK, wK, aK)) {
                        let KK = AK[aK];
                        void 0 !== KK && (XK[aK] = wK, XK[wK] = AK[wK] = KK, rK = vK, WK && (rK = -1, QK = null != (UK = VK[aK]) ? UK : -1, WK = !1))
                      }
                    }
                  }
                }))
              })), {
                root: AK,
                align: XK
              }
            }(KK, iK, aK, (wK => ("u" === XK ? KK.predecessors(wK) : KK.successors(wK)) || []), wK),
            rK = Wi(KK, iK, VK.root, VK.align, "r" === pK);
          "r" === pK && (rK = iw(rK, (KK => -KK))), AK[XK + pK] = rK
        }))
      }));
      let XK = function(KK, wK) {
        return Object.values(wK).reduce(((wK, iK) => {
          let pK = Number.NEGATIVE_INFINITY,
            aK = Number.POSITIVE_INFINITY;
          Object.entries(iK).forEach((wK => {
            let [iK, AK] = wK, XK = function(KK, wK) {
              return KK.node(wK).width
            }(KK, iK) / 2;
            pK = Math.max(AK + XK, pK), aK = Math.min(AK - XK, aK)
          }));
          let AK = pK - aK;
          return AK < wK[0] && (wK = [AK, iK]), wK
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(KK, AK);
      return function(KK, wK) {
          let iK = Object.values(wK),
            pK = GK(Math.min, iK),
            aK = GK(Math.max, iK);
          ["u", "d"].forEach((iK => {
            ["l", "r"].forEach((AK => {
              let XK = iK + AK,
                VK = KK[XK];
              if (!VK || VK === wK) return;
              let rK = Object.values(VK),
                QK = pK - GK(Math.min, rK);
              "l" !== AK && (QK = aK - GK(Math.max, rK)), QK && (KK[XK] = iw(VK, (KK => KK + QK)))
            }))
          }))
        }(AK, XK),
        function(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            iK = KK.ul;
          return iK ? iw(iK, ((iK, pK) => {
            var aK, AK;
            if (wK) {
              let iK = wK.toLowerCase(),
                aK = KK[iK];
              if (aK && void 0 !== aK[pK]) return aK[pK]
            }
            let XK = Object.values(KK).map((KK => {
              let wK = KK[pK];
              return void 0 !== wK ? wK : 0
            })).sort(((KK, wK) => KK - wK));
            return ((null != (aK = XK[1]) ? aK : 0) + (null != (AK = XK[2]) ? AK : 0)) / 2
          })) : {}
        }(AK, KK.graph().align)
    }

    function vi(KK, wK, iK) {
      var pK;
      if (!iK) return !1;
      let aK = null == (pK = wK.node(KK)) ? void 0 : pK.edgeObj;
      if (!aK || wK.node(KK).edgeLabel.reversed) return !1;
      let AK = iK.indexOf(null == aK ? void 0 : aK.v),
        XK = iK.indexOf(null == aK ? void 0 : aK.w);
      return -1 !== AK && -1 !== XK && AK === (XK + 1) % iK.length || AK === (XK - 1) % iK.length
    }

    function si(KK, wK) {
      (function(KK) {
        let wK = SK(KK),
          iK = KK.graph(),
          pK = iK.ranksep,
          aK = iK.rankalign,
          AK = 0;
        wK.forEach((wK => {
          let iK = wK.reduce(((wK, iK) => {
            var pK;
            let aK = null != (pK = KK.node(iK).height) ? pK : 0;
            return wK > aK ? wK : aK
          }), 0);
          wK.forEach((wK => {
            let pK = KK.node(wK);
            pK.y = "top" === aK ? AK + pK.height / 2 : "bottom" === aK ? AK + iK - pK.height / 2 : AK + iK / 2
          })), AK += iK + pK
        }))
      })(KK = yK(KK)), Object.entries(Ui(KK, wK)).forEach((wK => {
        let [iK, pK] = wK;
        return KK.node(iK).x = pK
      }))
    }
    var ji = new WeakMap;

    function ti(KK) {
      return ci(KK, lK, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), KK
    }

    function Ri(KK, wK, iK) {
      let pK = wK;
      for (; void 0 !== pK;) {
        let wK = KK.parent(pK);
        if (wK === iK) return pK;
        pK = wK
      }
    }

    function ci(KK, wK, iK) {
      var pK;
      let aK = KK.nodes().filter((wK => KK.children(wK).length)),
        AK = {};
      aK.forEach((pK => {
        let aK = KK.node(pK);
        if (aK && aK.rankdir) {
          let XK = new ZK({
            multigraph: !0,
            compound: !0
          });
          XK.setGraph({
            rankdir: aK.rankdir
          });
          let VK = KK.children(pK);
          VK.forEach((wK => {
            let iK = {
              ...KK.node(wK)
            };
            XK.setNode(wK, iK);
            let aK = KK.parent(wK);
            aK && aK !== pK && VK.includes(aK) && XK.setParent(wK, aK)
          }));
          let rK = new Set;
          KK.edges().forEach((wK => {
            let iK = Ri(KK, wK.v, pK),
              aK = Ri(KK, wK.w, pK);
            if (iK && aK && iK !== aK) {
              let pK = `${iK}\0${aK}`;
              rK.has(pK) || (rK.add(pK), XK.setEdge(iK, aK, {
                ...KK.edge(wK)
              }))
            }
          })), ci(XK, wK, iK);
          let QK = Ci(XK);
          Pi(QK, wK, iK, null), ui(XK, QK);
          let WK = 1 / 0,
            UK = 1 / 0,
            vK = -1 / 0,
            sK = -1 / 0;
          XK.nodes().forEach((KK => {
            if (KK === pK) return;
            let wK = XK.node(KK);
            wK && "number" == typeof wK.x && "number" == typeof wK.y && "number" == typeof wK.width && "number" == typeof wK.height && (WK = Math.min(WK, wK.x - wK.width / 2), vK = Math.max(vK, wK.x + wK.width / 2), UK = Math.min(UK, wK.y - wK.height / 2), sK = Math.max(sK, wK.y + wK.height / 2))
          })), (!isFinite(WK) || !isFinite(UK) || !isFinite(vK) || !isFinite(sK)) && (WK = UK = 0, vK = sK = 0);
          let jK = vK - WK,
            tK = sK - UK;
          AK[pK] = {
            minX: WK,
            Ww: UK,
            maxX: vK,
            Uw: sK,
            width: jK,
            height: tK,
            offsetX: WK,
            offsetY: UK
          }, aK._dagreClusterSubgraph = XK
        }
      }));
      let XK = [],
        VK = new Map;
      aK.forEach((wK => {
        let iK = KK.node(wK);
        iK && iK.rankdir && AK[wK] && VK.set(wK, (KK.children(wK) || []).filter((KK => KK !== wK)))
      }));
      let rK = new Set([...VK.values()].flat()),
        QK = new Map;
      VK.forEach(((wK, iK) => {
        rK.has(iK) || QK.set(iK, (wK => {
          let iK = [],
            pK = (KK.children(wK) || []).filter((KK => KK !== wK));
          for (; pK.length > 0;) {
            let wK = pK.shift();
            iK.push(wK), (KK.children(wK) || []).filter((KK => KK !== wK)).forEach((KK => pK.push(KK)))
          }
          return iK
        })(iK))
      }));
      let WK = new Set([...QK.values()].flat()),
        UK = KK => {
          for (let [wK, iK] of QK)
            if (iK.includes(KK)) return wK;
          return KK
        },
        vK = [];
      KK.edges().forEach((wK => {
        (WK.has(wK.v) || WK.has(wK.w)) && vK.push({
          edge: wK,
          label: KK.edge(wK)
        })
      }));
      let sK = new Map;
      WK.forEach((wK => {
        let iK = KK.parent(wK);
        sK.set(wK, "string" == typeof iK ? iK : void 0)
      })), QK.forEach(((wK, iK) => {
        let pK = KK.node(iK),
          aK = [];
        wK.forEach((wK => {
          let iK = KK.node(wK);
          iK && (aK.push({
            id: wK,
            node: iK,
            parent: sK.get(wK)
          }), KK.removeNode(wK))
        }));
        let VK = vK.filter((KK => {
            let {
              edge: iK
            } = KK;
            return wK.includes(iK.v) || wK.includes(iK.w)
          })),
          rK = AK[iK];
        pK && (XK.push({
          clusterId: iK,
          subgraph: pK._dagreClusterSubgraph,
          bounds: rK,
          children: wK,
          removedNodes: aK,
          removedEdges: VK
        }), pK.width = rK.width, pK.height = rK.height)
      }));
      let jK = new Set;
      vK.forEach((wK => {
        let {
          edge: iK,
          label: pK
        } = wK, aK = UK(iK.v), AK = UK(iK.w);
        if (aK !== AK && KK.hasNode(aK) && KK.hasNode(AK)) {
          let wK = `${aK}\0${AK}`;
          jK.has(wK) || (jK.add(wK), KK.setEdge(aK, AK, {
            ...pK,
            width: 0,
            height: 0
          }))
        }
      }));
      let tK = Ci(KK),
        RK = Pi(tK, wK, iK, null != (pK = ji.get(KK)) ? pK : null);
      ji.set(KK, RK), ui(KK, tK), jK.forEach((wK => {
        let iK = wK.indexOf("\0"),
          pK = wK.slice(0, iK),
          aK = wK.slice(iK + 1);
        KK.hasEdge(pK, aK) && KK.removeEdge(pK, aK)
      })), XK.forEach((wK => {
        let {
          clusterId: iK,
          subgraph: pK,
          bounds: aK,
          removedNodes: AK,
          removedEdges: XK
        } = wK;
        var VK, rK;
        let QK = KK.node(iK),
          WK = null != (VK = null == QK ? void 0 : QK.x) ? VK : 0,
          UK = null != (rK = null == QK ? void 0 : QK.y) ? rK : 0,
          vK = (aK.minX + aK.maxX) / 2,
          sK = (aK.Ww + aK.Uw) / 2;
        AK.forEach((wK => {
          let {
            id: iK,
            node: pK,
            parent: aK
          } = wK;
          KK.setNode(iK, pK), void 0 !== aK && KK.setParent(iK, aK)
        })), XK.forEach((wK => {
          let {
            edge: iK,
            label: pK
          } = wK;
          KK.setEdge(iK, pK)
        })), pK.nodes().forEach((wK => {
          if (wK === iK) return;
          let aK = pK.node(wK),
            AK = KK.node(wK);
          AK && aK && "number" == typeof aK.x && "number" == typeof aK.y && (AK.x = WK + (aK.x - vK), AK.y = UK + (aK.y - sK))
        })), delete QK._dagreClusterSubgraph
      })), aK.forEach((wK => {
        var iK, pK;
        let aK = KK.node(wK),
          XK = AK[wK];
        if (aK && aK.rankdir && aK._dagreClusterSubgraph && XK) {
          let AK = aK._dagreClusterSubgraph,
            VK = null != (iK = aK.x) ? iK : 0,
            rK = null != (pK = aK.y) ? pK : 0,
            QK = (XK.minX + XK.maxX) / 2,
            WK = (XK.Ww + XK.Uw) / 2;
          AK.nodes().forEach((iK => {
            if (iK === wK) return;
            let pK = AK.node(iK),
              aK = KK.node(iK);
            if (aK && pK && "number" == typeof pK.x && "number" == typeof pK.y) {
              let KK = pK.x - QK,
                wK = pK.y - WK;
              aK.x = VK + KK, aK.y = rK + wK
            }
          })), delete aK._dagreClusterSubgraph
        }
      }))
    }

    function Pi(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var aK, AK;
      let XK = !1 !== (null == iK ? void 0 : iK.useDynamic),
        VK = XK && null != (aK = null == pK ? void 0 : pK.graph) ? aK : null,
        rK = XK && null != (AK = null == pK ? void 0 : pK.rawNodes) ? AK : null;
      wK("    makeSpaceForEdgeLabels", (() => function(KK) {
        let wK = KK.graph();
        wK.ranksep /= 2, KK.edges().forEach((iK => {
          var pK;
          let aK = KK.edge(iK);
          aK.minlen *= 2, "c" !== (null != (pK = aK.labelpos) ? pK : "r").toLowerCase() && ("TB" === wK.rankdir || "BT" === wK.rankdir ? aK.width += aK.labeloffset : aK.height += aK.labeloffset)
        }))
      }(KK))), wK("    removeSelfEdges", (() => function(KK) {
        KK.edges().forEach((wK => {
          if (wK.v === wK.w) {
            let iK = KK.node(wK.v);
            iK.selfEdges || (iK.selfEdges = []), iK.selfEdges.push({
              e: wK,
              label: KK.edge(wK)
            }), KK.removeEdge(wK)
          }
        }))
      }(KK))), wK("    acyclic", (() => sw(KK, VK))), wK("    nestingGraph.run", (() => Fw(KK))), wK("    rank", (() => dw(yK(KK)))), wK("    injectEdgeLabelProxies", (() => function(KK) {
        KK.edges().forEach((wK => {
          let iK = KK.edge(wK);
          if (iK.width && iK.height) {
            let iK = KK.node(wK.v),
              pK = {
                rank: (KK.node(wK.w).rank - iK.rank) / 2 + iK.rank,
                e: wK
              };
            xK(KK, "edge-proxy", pK, "_ep")
          }
        }))
      }(KK))), wK("    removeEmptyRanks", (() => function(KK) {
        let wK = KK.nodes().map((wK => KK.node(wK).rank)).filter((KK => void 0 !== KK)),
          iK = GK(Math.min, wK),
          pK = [];
        KK.nodes().forEach((wK => {
          let aK = KK.node(wK).rank - iK;
          pK[aK] || (pK[aK] = []), pK[aK].push(wK)
        }));
        let aK = 0,
          AK = KK.graph().nodeRankFactor;
        Array.from(pK).forEach(((wK, iK) => {
          void 0 === wK && iK % AK !== 0 ? --aK : void 0 !== wK && aK && wK.forEach((wK => KK.node(wK).rank += aK))
        }))
      }(KK))), wK("    nestingGraph.cleanup", (() => function(KK) {
        let wK = KK.graph();
        KK.removeNode(wK.nestingRoot), delete wK.nestingRoot, KK.edges().forEach((wK => {
          KK.edge(wK).nestingEdge && KK.removeEdge(wK)
        }))
      }(KK))), wK("    normalizeRanks", (() => function(KK) {
        let wK = KK.nodes().map((wK => {
            let iK = KK.node(wK).rank;
            return void 0 === iK ? Number.MAX_VALUE : iK
          })),
          iK = GK(Math.min, wK);
        KK.nodes().forEach((wK => {
          let pK = KK.node(wK);
          Object.hasOwn(pK, "rank") && (pK.rank -= iK)
        }))
      }(KK))), wK("    assignRankMinMax", (() => function(KK) {
        let wK = 0;
        KK.nodes().forEach((iK => {
          let pK = KK.node(iK);
          pK.borderTop && (pK.minRank = KK.node(pK.borderTop).rank, pK.maxRank = KK.node(pK.borderBottom).rank, wK = Math.max(wK, pK.maxRank))
        })), KK.graph().maxRank = wK
      }(KK))), wK("    removeEdgeLabelProxies", (() => function(KK) {
        KK.nodes().forEach((wK => {
          let iK = KK.node(wK);
          if ("edge-proxy" === iK.dummy) {
            let pK = iK;
            KK.edge(pK.e).labelRank = iK.rank, KK.removeNode(wK)
          }
        }))
      }(KK))), wK("    normalize.run", (() => jw(KK))), wK("    parentDummyChains", (() => ow(KK))), wK("    addBorderSegments", (() => xw(KK))), wK("    order", (() => ai(KK, iK, rK))), wK("    insertSelfEdges", (() => function(KK) {
        SK(KK).forEach((wK => {
          let iK = 0;
          wK.forEach(((wK, pK) => {
            let aK = KK.node(wK);
            "number" != typeof aK.rank && (aK.rank = 0), aK.order = pK + iK, (aK.selfEdges || []).forEach((wK => {
              xK(KK, "selfedge", {
                width: wK.label.width,
                height: wK.label.height,
                rank: aK.rank,
                order: pK + ++iK,
                e: wK.e,
                edgeLabel: wK.label
              }, "_se"), (!Array.isArray(wK.label.points) || 7 !== wK.label.points.length) && (wK.label.points = [{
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
            })), delete aK.selfEdges
          }))
        }))
      }(KK))), wK("    adjustCoordinateSystem", (() => function(KK) {
        var wK;
        let iK = null == (wK = KK.graph().rankdir) ? void 0 : wK.toLowerCase();
        ("lr" === iK || "rl" === iK) && Sw(KK)
      }(KK))), wK("    position", (() => si(KK, iK.corePath))), wK("    positionSelfEdges", (() => function(KK) {
        KK.nodes().forEach((wK => {
          let iK = KK.node(wK),
            pK = KK => "number" == typeof KK && isFinite(KK);
          if ("selfedge" === iK.dummy) {
            let aK = iK,
              AK = KK.node(aK.e.v),
              XK = pK(null == AK ? void 0 : AK.x) ? AK.x : 0,
              VK = pK(null == AK ? void 0 : AK.y) ? AK.y : 0,
              rK = pK(null == AK ? void 0 : AK.width) ? AK.width : 0,
              QK = pK(null == AK ? void 0 : AK.height) ? AK.height : 0,
              WK = pK(iK.x) ? iK.x : XK,
              UK = pK(iK.y) ? iK.y : VK,
              vK = rK / 2,
              sK = QK / 2;
            aK.edgeLabel.points = [{
              x: WK + vK,
              y: UK - sK
            }, {
              x: WK + vK,
              y: UK - sK
            }, {
              x: WK,
              y: UK
            }, {
              x: WK - vK,
              y: UK + sK
            }, {
              x: WK - vK,
              y: UK + sK
            }, {
              x: WK,
              y: UK
            }, {
              x: WK,
              y: UK
            }], aK.edgeLabel.x = WK, aK.edgeLabel.y = UK, KK.setEdge(aK.e, aK.edgeLabel), KK.removeNode(wK)
          } else iK && Array.isArray(iK.selfEdges) && iK.selfEdges.forEach((KK => {
            if (!Array.isArray(KK.label.points) || 7 !== KK.label.points.length) {
              let wK = pK(iK.x) ? iK.x : 0,
                aK = pK(iK.y) ? iK.y : 0,
                AK = (pK(iK.width) ? iK.width : 0) / 2,
                XK = (pK(iK.height) ? iK.height : 0) / 2;
              KK.label.points = [{
                x: wK + AK,
                y: aK - XK
              }, {
                x: wK + AK,
                y: aK - XK
              }, {
                x: wK,
                y: aK
              }, {
                x: wK - AK,
                y: aK + XK
              }, {
                x: wK - AK,
                y: aK + XK
              }, {
                x: wK,
                y: aK
              }, {
                x: wK,
                y: aK
              }]
            }
          }))
        }))
      }(KK)));
      let QK = JSON.parse(JSON.stringify(KK._nodes));
      return wK("    removeBorderNodes", (() => function(KK) {
        KK.nodes().forEach((wK => {
          if (KK.children(wK).length) {
            let iK = KK.node(wK),
              pK = KK.node(iK.borderTop),
              aK = KK.node(iK.borderBottom),
              AK = KK.node(iK.borderLeft[iK.borderLeft.length - 1]),
              XK = KK.node(iK.borderRight[iK.borderRight.length - 1]);
            iK.width = Math.abs(XK.x - AK.x), iK.height = Math.abs(aK.y - pK.y), iK.x = AK.x + iK.width / 2, iK.y = pK.y + iK.height / 2
          }
        })), KK.nodes().forEach((wK => {
          "border" === KK.node(wK).dummy && KK.removeNode(wK)
        }))
      }(KK))), wK("    normalize.undo", (() => function(KK) {
        KK.graph().dummyChains.forEach((wK => {
          let iK, pK = KK.node(wK),
            aK = pK.edgeLabel;
          for (KK.setEdge(pK.edgeObj, aK); pK.dummy;) iK = KK.successors(wK)[0], KK.removeNode(wK), aK.points.push({
            x: pK.x,
            y: pK.y
          }), "edge-label" === pK.dummy && (aK.x = pK.x, aK.y = pK.y, aK.width = pK.width, aK.height = pK.height), wK = iK, pK = KK.node(wK)
        }))
      }(KK))), wK("    fixupEdgeLabelCoords", (() => function(KK) {
        KK.edges().forEach((wK => {
          let iK = KK.edge(wK);
          if (Object.hasOwn(iK, "x")) switch (("l" === iK.labelpos || "r" === iK.labelpos) && (iK.width -= iK.labeloffset), iK.labelpos) {
            case "l":
              iK.x -= iK.width / 2 + iK.labeloffset;
              break;
            case "r":
              iK.x += iK.width / 2 + iK.labeloffset
          }
        }))
      }(KK))), wK("    undoCoordinateSystem", (() => zw(KK))), wK("    translateGraph", (() => function(KK) {
        let wK = Number.POSITIVE_INFINITY,
          iK = 0,
          pK = Number.POSITIVE_INFINITY,
          aK = 0,
          AK = KK.graph(),
          XK = AK.marginx || 0,
          VK = AK.marginy || 0;

        function rK(KK) {
          let AK = KK.x,
            XK = KK.y,
            VK = KK.width,
            rK = KK.height;
          wK = Math.min(wK, AK - VK / 2), iK = Math.max(iK, AK + VK / 2), pK = Math.min(pK, XK - rK / 2), aK = Math.max(aK, XK + rK / 2)
        }
        KK.nodes().forEach((wK => rK(KK.node(wK)))), KK.edges().forEach((wK => {
          let iK = KK.edge(wK);
          Object.hasOwn(iK, "x") && rK(iK)
        })), wK -= XK, pK -= VK, KK.nodes().forEach((iK => {
          let aK = KK.node(iK);
          aK.x -= wK, aK.y -= pK
        })), KK.edges().forEach((iK => {
          let aK = KK.edge(iK);
          aK.points.forEach((KK => {
            KK.x -= wK, KK.y -= pK
          })), Object.hasOwn(aK, "x") && (aK.x -= wK), Object.hasOwn(aK, "y") && (aK.y -= pK)
        })), AK.width = iK - wK + XK, AK.height = aK - pK + VK
      }(KK))), wK("    assignNodeIntersects", (() => function(KK) {
        KK.edges().forEach((wK => {
          if (wK.v === wK.w) return;
          let iK, pK, aK = KK.edge(wK),
            AK = KK.node(wK.v),
            XK = KK.node(wK.w);
          aK.points ? (iK = aK.points[0], pK = aK.points[aK.points.length - 1]) : (aK.points = [], iK = XK, pK = AK), aK.points.unshift(zK(AK, iK)), aK.points.push(zK(XK, pK))
        }))
      }(KK))), wK("    reversePoints", (() => function(KK) {
        KK.edges().forEach((wK => {
          let iK = KK.edge(wK);
          iK.reversed && iK.points.reverse()
        }))
      }(KK))), wK("    acyclic.undo", (() => function(KK) {
        KK.edges().forEach((wK => {
          let iK = KK.edge(wK);
          if (iK.reversed) {
            KK.removeEdge(wK);
            let pK = iK.forwardName;
            delete iK.reversed, delete iK.forwardName, KK.setEdge(wK.w, wK.v, iK, pK)
          }
        }))
      }(KK))), {
        graph: KK,
        rawNodes: QK
      }
    }

    function ui(KK, wK) {
      KK.nodes().forEach((iK => {
        let pK = KK.node(iK),
          aK = wK.node(iK);
        pK && (pK.x = aK.x, pK.y = aK.y, pK.order = aK.order, pK.rank = aK.rank, wK.children(iK).length && (pK.width = aK.width, pK.height = aK.height))
      })), KK.edges().forEach((iK => {
        let pK = KK.edge(iK),
          aK = wK.edge(iK);
        pK.points = aK.points, Object.hasOwn(aK, "x") && (pK.x = aK.x, pK.y = aK.y)
      })), KK.graph().width = wK.graph().width, KK.graph().height = wK.graph().height
    }
    var Yi = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      qi = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      gi = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      Ii = ["width", "height", "rank"],
      Li = {
        width: 0,
        height: 0
      },
      Hi = ["minlen", "weight", "width", "height", "labeloffset"],
      Ni = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      bi = ["labelpos"];

    function Ci(KK) {
      let wK = new ZK({
          multigraph: !0,
          compound: !0
        }),
        iK = Ji(KK.graph());
      return wK.setGraph(Object.assign({}, qi, Di(iK, Yi), ww(iK, gi))), KK.nodes().forEach((iK => {
        let pK = Di(Ji(KK.node(iK)), Ii);
        Object.keys(Li).forEach((KK => {
          void 0 === pK[KK] && (pK[KK] = Li[KK])
        })), wK.setNode(iK, pK);
        let aK = KK.parent(iK);
        void 0 !== aK && wK.setParent(iK, aK)
      })), KK.edges().forEach((iK => {
        let pK = Ji(KK.edge(iK));
        wK.setEdge(iK, Object.assign({}, Ni, Di(pK, Hi), ww(pK, bi)))
      })), wK
    }

    function Di(KK, wK) {
      return iw(ww(KK, wK), Number)
    }

    function Ji(KK) {
      let wK = {};
      return KK && Object.entries(KK).forEach((KK => {
        let [iK, pK] = KK;
        "string" == typeof iK && (iK = iK.toLowerCase()), wK[iK] = pK
      })), wK
    }

    function Mi(KK) {
      let wK = SK(KK),
        iK = new ZK({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return KK.nodes().forEach((wK => {
        iK.setNode(wK, {
          label: wK
        }), iK.setParent(wK, "layer" + KK.node(wK).rank)
      })), KK.edges().forEach((KK => iK.setEdge(KK.v, KK.w, {}, KK.name))), wK.forEach(((KK, wK) => {
        let pK = "layer" + wK;
        iK.setNode(pK, {
          rank: "same"
        }), KK.reduce(((KK, wK) => (iK.setEdge(KK, wK, {
          style: "invis"
        }), wK)))
      })), iK
    }
    var Oi = {
        time: kK,
        notime: lK
      },
      di = {
        graphlib: AK,
        version: Aw,
        layout: ti,
        debug: Mi,
        util: {
          time: kK,
          notime: lK
        }
      }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);