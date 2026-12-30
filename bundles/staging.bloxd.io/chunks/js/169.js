/*! For license information please see 1snwdh.169.cf82652d.chunk.js.LICENSE.txt */
export const id = 169;
export const ids = [169];
export const modules = {
  10260: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      Graph: () => xD,
      debug: () => Ha,
      default: () => ra,
      graphlib: () => kD,
      layout: () => Sa,
      util: () => Qa,
      version: () => kE
    });
    var cD = Object.defineProperty,
      mD = (DD, ED, aD) => ((DD, ED, aD) => ED in DD ? cD(DD, ED, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: aD
      }) : DD[ED] = aD)(DD, "symbol" != typeof ED ? ED + "" : ED, aD),
      kD = {};
    ((DD, ED) => {
      for (var aD in ED) cD(DD, aD, {
        get: ED[aD],
        enumerable: !0
      })
    })(kD, {
      Graph: () => xD,
      alg: () => VD
    });
    var TD = Object.defineProperty,
      vD = (DD, ED) => {
        for (var aD in ED) TD(DD, aD, {
          get: ED[aD],
          enumerable: !0
        })
      },
      nD = class {
        constructor(DD) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, DD && (this._isDirected = !("directed" in DD) || DD.directed, this._isMultigraph = "multigraph" in DD && DD.multigraph, this._isCompound = "compound" in DD && DD.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(DD) {
          return this._label = DD, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(DD) {
          return this._defaultNodeLabelFn = "function" != typeof DD ? () => DD : DD, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((DD => 0 === Object.keys(this._in[DD]).length))
        }
        sinks() {
          return this.nodes().filter((DD => 0 === Object.keys(this._out[DD]).length))
        }
        setNodes(DD, ED) {
          return DD.forEach((DD => {
            void 0 !== ED ? this.setNode(DD, ED) : this.setNode(DD)
          })), this
        }
        setNode(DD, ED) {
          return DD in this._nodes ? (arguments.length > 1 && (this._nodes[DD] = ED), this) : (this._nodes[DD] = arguments.length > 1 ? ED : this._defaultNodeLabelFn(DD), this._isCompound && (this._parent[DD] = "\0", this._children[DD] = {}, this._children["\0"][DD] = !0), this._in[DD] = {}, this._preds[DD] = {}, this._out[DD] = {}, this._sucs[DD] = {}, ++this._nodeCount, this)
        }
        node(DD) {
          return this._nodes[DD]
        }
        hasNode(DD) {
          return DD in this._nodes
        }
        removeNode(DD) {
          if (DD in this._nodes) {
            let ED = DD => this.removeEdge(this._edgeObjs[DD]);
            delete this._nodes[DD], this._isCompound && (this._removeFromParentsChildList(DD), delete this._parent[DD], this.children(DD).forEach((DD => {
              this.setParent(DD)
            })), delete this._children[DD]), Object.keys(this._in[DD]).forEach(ED), delete this._in[DD], delete this._preds[DD], Object.keys(this._out[DD]).forEach(ED), delete this._out[DD], delete this._sucs[DD], --this._nodeCount
          }
          return this
        }
        setParent(DD, ED) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === ED) ED = "\0";
          else {
            for (let aD = ED += ""; void 0 !== aD; aD = this.parent(aD))
              if (aD === DD) throw new Error("Setting " + ED + " as parent of " + DD + " would create a cycle");
            this.setNode(ED)
          }
          return this.setNode(DD), this._removeFromParentsChildList(DD), this._parent[DD] = ED, this._children[ED][DD] = !0, this
        }
        parent(DD) {
          if (this._isCompound) {
            let ED = this._parent[DD];
            if ("\0" !== ED) return ED
          }
        }
        children() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let ED = this._children[DD];
            if (ED) return Object.keys(ED)
          } else {
            if ("\0" === DD) return this.nodes();
            if (this.hasNode(DD)) return []
          }
          return []
        }
        predecessors(DD) {
          let ED = this._preds[DD];
          if (ED) return Object.keys(ED)
        }
        successors(DD) {
          let ED = this._sucs[DD];
          if (ED) return Object.keys(ED)
        }
        neighbors(DD) {
          let ED = this.predecessors(DD);
          if (ED) {
            let aD = new Set(ED),
              cD = this.successors(DD);
            if (cD)
              for (let DD of cD) aD.add(DD);
            return Array.from(aD.values())
          }
        }
        isLeaf(DD) {
          var ED;
          let aD;
          return aD = this.isDirected() ? this.successors(DD) : this.neighbors(DD), 0 === (null != (ED = null == aD ? void 0 : aD.length) ? ED : 0)
        }
        filterNodes(DD) {
          let ED = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          ED.setGraph(this.graph()), Object.entries(this._nodes).forEach((aD => {
            let [cD, mD] = aD;
            DD(cD) && ED.setNode(cD, mD)
          })), Object.values(this._edgeObjs).forEach((DD => {
            ED.hasNode(DD.v) && ED.hasNode(DD.w) && ED.setEdge(DD, this.edge(DD))
          }));
          let aD = {},
            cD = DD => {
              let mD = this.parent(DD);
              return !mD || ED.hasNode(mD) ? (aD[DD] = mD, mD) : mD in aD ? aD[mD] : cD(mD)
            };
          return this._isCompound && ED.nodes().forEach((DD => ED.setParent(DD, cD(DD)))), ED
        }
        setDefaultEdgeLabel(DD) {
          return this._defaultEdgeLabelFn = "function" != typeof DD ? () => DD : DD, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(DD, ED) {
          return DD.reduce(((DD, aD) => (void 0 !== ED ? this.setEdge(DD, aD, ED) : this.setEdge(DD, aD), aD))), this
        }
        setEdge(DD, ED, aD, cD) {
          let mD, kD, TD, vD, nD = !1;
          "object" == typeof DD && null !== DD && "v" in DD ? (mD = DD.v, kD = DD.w, TD = DD.name, 2 === arguments.length && (vD = ED, nD = !0)) : (mD = DD, kD = ED, TD = cD, arguments.length > 2 && (vD = aD, nD = !0)), mD = "" + mD, kD = "" + kD, void 0 !== TD && (TD = "" + TD);
          let ID = uD(this._isDirected, mD, kD, TD);
          if (ID in this._edgeLabels) return nD && (this._edgeLabels[ID] = vD), this;
          if (void 0 !== TD && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(mD), this.setNode(kD), this._edgeLabels[ID] = nD ? vD : this._defaultEdgeLabelFn(mD, kD, TD);
          let yD = function(DD, ED, aD, cD) {
            let mD = "" + ED,
              kD = "" + aD;
            if (!DD && mD > kD) {
              let DD = mD;
              mD = kD, kD = DD
            }
            let TD = {
              v: mD,
              w: kD
            };
            return cD && (TD.name = cD), TD
          }(this._isDirected, mD, kD, TD);
          return mD = yD.v, kD = yD.w, Object.freeze(yD), this._edgeObjs[ID] = yD, sD(this._preds[kD], mD), sD(this._sucs[mD], kD), this._in[kD][ID] = yD, this._out[mD][ID] = yD, this._edgeCount++, this
        }
        edge(DD, ED, aD) {
          let cD = 1 === arguments.length ? yD(this._isDirected, DD) : uD(this._isDirected, DD, ED, aD);
          return this._edgeLabels[cD]
        }
        edgeAsObj(DD, ED, aD) {
          let cD = 1 === arguments.length ? this.edge(DD) : this.edge(DD, ED, aD);
          return "object" != typeof cD || null === cD ? {
            label: cD
          } : cD
        }
        hasEdge(DD, ED, aD) {
          return (1 === arguments.length ? yD(this._isDirected, DD) : uD(this._isDirected, DD, ED, aD)) in this._edgeLabels
        }
        removeEdge(DD, ED, aD) {
          let cD = 1 === arguments.length ? yD(this._isDirected, DD) : uD(this._isDirected, DD, ED, aD),
            mD = this._edgeObjs[cD];
          if (mD) {
            let DD = mD.v,
              ED = mD.w;
            delete this._edgeLabels[cD], delete this._edgeObjs[cD], ID(this._preds[ED], DD), ID(this._sucs[DD], ED), delete this._in[ED][cD], delete this._out[DD][cD], this._edgeCount--
          }
          return this
        }
        inEdges(DD, ED) {
          return this.isDirected() ? this.filterEdges(this._in[DD], DD, ED) : this.nodeEdges(DD, ED)
        }
        outEdges(DD, ED) {
          return this.isDirected() ? this.filterEdges(this._out[DD], DD, ED) : this.nodeEdges(DD, ED)
        }
        nodeEdges(DD, ED) {
          if (DD in this._nodes) return this.filterEdges({
            ...this._in[DD],
            ...this._out[DD]
          }, DD, ED)
        }
        _removeFromParentsChildList(DD) {
          delete this._children[this._parent[DD]][DD]
        }
        filterEdges(DD, ED, aD) {
          if (!DD) return;
          let cD = Object.values(DD);
          return aD ? cD.filter((DD => DD.v === ED && DD.w === aD || DD.v === aD && DD.w === ED)) : cD
        }
      };

    function sD(DD, ED) {
      DD[ED] ? DD[ED]++ : DD[ED] = 1
    }

    function ID(DD, ED) {
      void 0 !== DD[ED] && !--DD[ED] && delete DD[ED]
    }

    function uD(DD, ED, aD, cD) {
      let mD = "" + ED,
        kD = "" + aD;
      if (!DD && mD > kD) {
        let DD = mD;
        mD = kD, kD = DD
      }
      return mD + "\x01" + kD + "\x01" + (void 0 === cD ? "\0" : cD)
    }

    function yD(DD, ED) {
      return uD(DD, ED.v, ED.w, ED.name)
    }

    function SD(DD) {
      let ED = {
          options: {
            directed: DD.isDirected(),
            multigraph: DD.isMultigraph(),
            compound: DD.isCompound()
          },
          nodes: CD(DD),
          edges: FD(DD)
        },
        aD = DD.graph();
      return void 0 !== aD && (ED.value = structuredClone(aD)), ED
    }

    function CD(DD) {
      return DD.nodes().map((ED => {
        let aD = DD.node(ED),
          cD = DD.parent(ED),
          mD = {
            v: ED
          };
        return void 0 !== aD && (mD.value = aD), void 0 !== cD && (mD.parent = cD), mD
      }))
    }

    function FD(DD) {
      return DD.edges().map((ED => {
        let aD = DD.edge(ED),
          cD = {
            v: ED.v,
            w: ED.w
          };
        return void 0 !== ED.name && (cD.name = ED.name), void 0 !== aD && (cD.value = aD), cD
      }))
    }

    function jD(DD) {
      let ED = new nD(DD.options);
      return void 0 !== DD.value && ED.setGraph(DD.value), DD.nodes.forEach((DD => {
        ED.setNode(DD.v, DD.value), DD.parent && ED.setParent(DD.v, DD.parent)
      })), DD.edges.forEach((DD => {
        ED.setEdge({
          v: DD.v,
          w: DD.w,
          name: DD.name
        }, DD.value)
      })), ED
    }
    vD({}, {
      read: () => jD,
      write: () => SD
    });
    var VD = {};
    vD(VD, {
      CycleException: () => HD,
      bellmanFord: () => bD,
      components: () => WD,
      dijkstra: () => AD,
      dijkstraAll: () => PD,
      findCycles: () => GD,
      floydWarshall: () => KD,
      isAcyclic: () => rD,
      postorder: () => RD,
      preorder: () => XD,
      prim: () => oD,
      shortestPaths: () => LD,
      tarjan: () => ND,
      topsort: () => QD
    });
    var eD = () => 1;

    function bD(DD, ED, aD, cD) {
      return function(DD, ED, aD, cD) {
        let mD, kD = {},
          TD = 0,
          vD = DD.nodes(),
          nD = function(DD) {
            let ED = kD[DD.v],
              cD = kD[DD.w];
            if (!ED || !cD) return;
            let TD = aD(DD);
            ED.distance + TD < cD.distance && (kD[DD.w] = {
              distance: ED.distance + TD,
              predecessor: DD.v
            }, mD = !0)
          },
          sD = function() {
            vD.forEach((function(DD) {
              cD(DD).forEach((function(ED) {
                let aD = ED.v === DD ? ED.v : ED.w,
                  cD = aD === ED.v ? ED.w : ED.v;
                nD({
                  v: aD,
                  w: cD
                })
              }))
            }))
          };
        vD.forEach((function(DD) {
          let aD = DD === ED ? 0 : Number.POSITIVE_INFINITY;
          kD[DD] = {
            distance: aD,
            predecessor: ""
          }
        }));
        let ID = vD.length;
        for (let uD = 1; uD < ID && (mD = !1, TD++, sD(), mD); uD++);
        if (TD === ID - 1 && (mD = !1, sD(), mD)) throw new Error("The graph contains a negative weight cycle");
        return kD
      }(DD, String(ED), aD || eD, cD || function(ED) {
        var aD;
        return null != (aD = DD.outEdges(ED)) ? aD : []
      })
    }

    function WD(DD) {
      let ED, aD = {},
        cD = [];

      function mD(cD) {
        var kD, TD;
        cD in aD || (aD[cD] = !0, ED.push(cD), null == (kD = DD.successors(cD)) || kD.forEach(mD), null == (TD = DD.predecessors(cD)) || TD.forEach(mD))
      }
      return DD.nodes().forEach((function(DD) {
        ED = [], mD(DD), ED.length && cD.push(ED)
      })), cD
    }
    var wD = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((DD => DD.key))
        }
        has(DD) {
          return DD in this._keyIndices
        }
        priority(DD) {
          let ED = this._keyIndices[DD];
          if (void 0 !== ED) return this._arr[ED].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(DD, ED) {
          let aD = this._keyIndices,
            cD = String(DD);
          if (!(cD in aD)) {
            let DD = this._arr,
              mD = DD.length;
            return aD[cD] = mD, DD.push({
              key: cD,
              priority: ED
            }), this._decrease(mD), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let DD = this._arr.pop();
          return delete this._keyIndices[DD.key], this._heapify(0), DD.key
        }
        decrease(DD, ED) {
          let aD = this._keyIndices[DD];
          if (void 0 === aD) throw new Error(`Key not found: ${DD}`);
          let cD = this._arr[aD].priority;
          if (ED > cD) throw new Error(`New priority is greater than current priority. Key: ${DD} Old: ${cD} New: ${ED}`);
          this._arr[aD].priority = ED, this._decrease(aD)
        }
        _heapify(DD) {
          let ED = this._arr,
            aD = 2 * DD,
            cD = aD + 1,
            mD = DD;
          aD < ED.length && (mD = ED[aD].priority < ED[mD].priority ? aD : mD, cD < ED.length && (mD = ED[cD].priority < ED[mD].priority ? cD : mD), mD !== DD && (this._swap(DD, mD), this._heapify(mD)))
        }
        _decrease(DD) {
          let ED, aD = this._arr,
            cD = aD[DD].priority;
          for (; 0 !== DD && (ED = DD >> 1, !(aD[ED].priority < cD));) this._swap(DD, ED), DD = ED
        }
        _swap(DD, ED) {
          let aD = this._arr,
            cD = this._keyIndices,
            mD = aD[DD],
            kD = aD[ED];
          aD[DD] = kD, aD[ED] = mD, cD[kD.key] = DD, cD[mD.key] = ED
        }
      },
      MD = () => 1;

    function AD(DD, ED, aD, cD) {
      return function(DD, ED, aD, cD) {
        let mD, kD, TD = {},
          vD = new wD,
          nD = function(DD) {
            let ED = DD.v !== mD ? DD.v : DD.w,
              cD = TD[ED];
            if (!cD) return;
            let nD = aD(DD),
              sD = kD.distance + nD;
            if (nD < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + DD + " Weight: " + nD);
            sD < cD.distance && (cD.distance = sD, cD.predecessor = mD, vD.decrease(ED, sD))
          };
        for (DD.nodes().forEach((function(DD) {
            let aD = DD === ED ? 0 : Number.POSITIVE_INFINITY;
            TD[DD] = {
              distance: aD,
              predecessor: ""
            }, vD.add(DD, aD)
          })); vD.size() > 0;) {
          mD = vD.removeMin();
          let DD = TD[mD];
          if (!DD || DD.distance === Number.POSITIVE_INFINITY) break;
          kD = DD, cD(mD).forEach(nD)
        }
        return TD
      }(DD, String(ED), aD || MD, cD || function(ED) {
        var aD;
        return null != (aD = DD.outEdges(ED)) ? aD : []
      })
    }

    function PD(DD, ED, aD) {
      return DD.nodes().reduce((function(cD, mD) {
        return cD[mD] = AD(DD, mD, ED, aD), cD
      }), {})
    }

    function ND(DD) {
      let ED = 0,
        aD = [],
        cD = {},
        mD = [];

      function kD(TD) {
        var vD;
        let nD = cD[TD] = {
          onStack: !0,
          lowlink: ED,
          index: ED++
        };
        if (aD.push(TD), null == (vD = DD.successors(TD)) || vD.forEach((function(DD) {
            if (DD in cD) {
              let ED = cD[DD];
              null != ED && ED.onStack && (nD.lowlink = Math.min(nD.lowlink, ED.index))
            } else {
              kD(DD);
              let ED = cD[DD];
              ED && (nD.lowlink = Math.min(nD.lowlink, ED.lowlink))
            }
          })), nD.lowlink === nD.index) {
          let DD, ED = [];
          do {
            DD = aD.pop();
            let mD = cD[DD];
            mD && (mD.onStack = !1), ED.push(DD)
          } while (TD !== DD);
          mD.push(ED)
        }
      }
      return DD.nodes().forEach((function(DD) {
        DD in cD || kD(DD)
      })), mD
    }

    function GD(DD) {
      return ND(DD).filter((function(ED) {
        var aD;
        let cD = ED[0];
        return !!cD && (ED.length > 1 || 1 === ED.length && (null != (aD = DD.outEdges(cD, cD)) ? aD : []).length > 0)
      }))
    }
    var tD = () => 1;

    function KD(DD, ED, aD) {
      return function(DD, ED, aD) {
        let cD = {},
          mD = DD.nodes();
        return mD.forEach((function(DD) {
          let kD = {};
          cD[DD] = kD, kD[DD] = {
            distance: 0,
            predecessor: ""
          }, mD.forEach((function(ED) {
            DD !== ED && (kD[ED] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), aD(DD).forEach((function(aD) {
            let cD = aD.v === DD ? aD.w : aD.v,
              mD = ED(aD);
            kD[cD] = {
              distance: mD,
              predecessor: DD
            }
          }))
        })), mD.forEach((function(DD) {
          let ED = cD[DD];
          ED && mD.forEach((function(aD) {
            let kD = cD[aD];
            kD && mD.forEach((function(aD) {
              let cD = kD[DD],
                mD = ED[aD],
                TD = kD[aD];
              if (cD && mD && TD) {
                let DD = cD.distance + mD.distance;
                DD < TD.distance && (TD.distance = DD, TD.predecessor = mD.predecessor)
              }
            }))
          }))
        })), cD
      }(DD, ED || tD, aD || function(ED) {
        var aD;
        return null != (aD = DD.outEdges(ED)) ? aD : []
      })
    }
    var HD = class extends Error {
      constructor(DD) {
        super(DD), this.name = "CycleException"
      }
    };

    function QD(DD) {
      let ED = {},
        aD = {},
        cD = [];
      if (DD.sinks().forEach((function mD(kD) {
          var TD;
          if (kD in aD) throw new HD;
          kD in ED || (aD[kD] = !0, ED[kD] = !0, null == (TD = DD.predecessors(kD)) || TD.forEach(mD), delete aD[kD], cD.push(kD))
        })), Object.keys(ED).length !== DD.nodeCount()) throw new HD;
      return cD
    }

    function rD(DD) {
      try {
        QD(DD)
      } catch (ED) {
        if (ED instanceof HD) return !1;
        throw ED
      }
      return !0
    }

    function qD(DD, ED, aD, cD, mD) {
      Array.isArray(ED) || (ED = [ED]);
      let kD = ED => {
          var aD;
          return null != (aD = DD.isDirected() ? DD.successors(ED) : DD.neighbors(ED)) ? aD : []
        },
        TD = {};
      return ED.forEach((function(ED) {
        if (!DD.hasNode(ED)) throw new Error("Graph does not have node: " + ED);
        mD = BD(DD, ED, "post" === aD, TD, kD, cD, mD)
      })), mD
    }

    function BD(DD, ED, aD, cD, mD, kD, TD) {
      return ED in cD || (cD[ED] = !0, aD || (TD = kD(TD, ED)), mD(ED).forEach((function(ED) {
        TD = BD(DD, ED, aD, cD, mD, kD, TD)
      })), aD && (TD = kD(TD, ED))), TD
    }

    function JD(DD, ED, aD) {
      return qD(DD, ED, aD, (function(DD, ED) {
        return DD.push(ED), DD
      }), [])
    }

    function RD(DD, ED) {
      return JD(DD, ED, "post")
    }

    function XD(DD, ED) {
      return JD(DD, ED, "pre")
    }

    function oD(DD, ED) {
      var aD;
      let cD, mD = new nD,
        kD = {},
        TD = new wD;

      function vD(DD) {
        let aD = DD.v === cD ? DD.w : DD.v,
          mD = TD.priority(aD);
        if (void 0 !== mD) {
          let vD = ED(DD);
          vD < mD && (kD[aD] = cD, TD.decrease(aD, vD))
        }
      }
      if (0 === DD.nodeCount()) return mD;
      DD.nodes().forEach((function(DD) {
        TD.add(DD, Number.POSITIVE_INFINITY), mD.setNode(DD)
      }));
      let sD = DD.nodes()[0];
      void 0 !== sD && TD.decrease(sD, 0);
      let ID = !1;
      for (; TD.size() > 0;) {
        if (cD = TD.removeMin(), cD in kD) mD.setEdge(cD, kD[cD]);
        else {
          if (ID) throw new Error("Input graph is not connected: " + DD);
          ID = !0
        }
        null == (aD = DD.nodeEdges(cD)) || aD.forEach(vD)
      }
      return mD
    }

    function LD(DD, ED, aD, cD) {
      return function(DD, ED, aD, cD) {
        if (void 0 === aD) return AD(DD, ED, aD, cD);
        let mD = !1,
          kD = DD.nodes();
        for (let TD = 0; TD < kD.length; TD++) {
          let vD = kD[TD];
          if (void 0 === vD) continue;
          let nD = cD(vD);
          for (let DD = 0; DD < nD.length; DD++) {
            let ED = nD[DD];
            if (!ED) continue;
            let cD = ED.v === vD ? ED.v : ED.w;
            aD({
              v: cD,
              w: cD === ED.v ? ED.w : ED.v
            }) < 0 && (mD = !0)
          }
          if (mD) return bD(DD, ED, aD, cD)
        }
        return AD(DD, ED, aD, cD)
      }(DD, ED, aD, null != cD ? cD : ED => {
        var aD;
        return null != (aD = DD.outEdges(ED)) ? aD : []
      })
    }
    var xD = nD;

    function iD(DD, ED, aD, cD) {
      let mD = cD;
      for (; DD.hasNode(mD);) mD = dD(cD);
      return aD.dummy = ED, DD.setNode(mD, aD), mD
    }

    function zD(DD) {
      let ED = new xD({
        multigraph: DD.isMultigraph()
      }).setGraph(DD.graph());
      return DD.nodes().forEach((aD => {
        DD.children(aD).length || ED.setNode(aD, DD.node(aD))
      })), DD.edges().forEach((aD => {
        ED.setEdge(aD, DD.edge(aD))
      })), ED
    }

    function fD(DD, ED) {
      let aD, cD, mD = DD.x,
        kD = DD.y,
        TD = ED.x - mD,
        vD = ED.y - kD,
        nD = DD.width / 2,
        sD = DD.height / 2;
      if (!TD && !vD) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(vD) * nD > Math.abs(TD) * sD ? (vD < 0 && (sD = -sD), aD = sD * TD / vD, cD = sD) : (TD < 0 && (nD = -nD), aD = nD, cD = nD * vD / TD), {
        x: mD + aD,
        y: kD + cD
      }
    }

    function lD(DD) {
      let ED = DE(pD(DD) + 1).map((() => []));
      return DD.nodes().forEach((aD => {
        let cD = DD.node(aD),
          mD = cD.rank;
        void 0 !== mD && (ED[mD] || (ED[mD] = []), ED[mD][cD.order] = aD)
      })), ED
    }

    function hD(DD, ED, aD, cD) {
      let mD = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (mD.rank = aD, mD.order = cD), iD(DD, "border", mD, ED)
    }
    var YD = 65535;

    function UD(DD, ED) {
      if (ED.length > YD) {
        let aD = function(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YD,
            aD = [];
          for (let cD = 0; cD < DD.length; cD += ED) {
            let mD = DD.slice(cD, cD + ED);
            aD.push(mD)
          }
          return aD
        }(ED);
        return DD(...aD.map((ED => DD(...ED))))
      }
      return DD(...ED)
    }

    function pD(DD) {
      let ED = DD.nodes().map((ED => {
        let aD = DD.node(ED).rank;
        return void 0 === aD ? Number.MIN_VALUE : aD
      }));
      return UD(Math.max, ED)
    }

    function gD(DD, ED) {
      let aD = Date.now();
      try {
        return ED()
      } finally {
        console.log(DD + " time: " + (Date.now() - aD) + "ms")
      }
    }

    function ZD(DD, ED) {
      return ED()
    }
    var OD = 0;

    function dD(DD) {
      return DD + "" + ++OD
    }

    function DE(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == ED && (ED = DD, DD = 0);
      let cD = DD => DD < ED;
      aD < 0 && (cD = DD => ED < DD);
      let mD = [];
      for (let kD = DD; cD(kD); kD += aD) mD.push(kD);
      return mD
    }

    function EE(DD, ED) {
      let aD = {};
      for (let cD of ED) void 0 !== DD[cD] && (aD[cD] = DD[cD]);
      return aD
    }

    function aE(DD, ED) {
      let aD;
      return aD = "string" == typeof ED ? DD => DD[ED] : ED, Object.entries(DD).reduce(((DD, ED) => {
        let [cD, mD] = ED;
        return DD[cD] = aD(mD, cD), DD
      }), {})
    }
    var cE = "\0";

    function mE(DD, ED, aD) {
      var cD, mD, kD, TD, vD, nD;
      if (!(DD && ED && aD && "edge" === ED.dummy && "edge" === aD.dummy && ED.edgeObj && aD.edgeObj && DD[ED.edgeObj.v] && DD[aD.edgeObj.v] && DD[ED.edgeObj.w] && DD[aD.edgeObj.w])) return 0;
      let sD = !0;
      ED.edgeObj.w === aD.edgeObj.w && (sD = !1);
      let ID = sD ? null != (mD = null == (cD = DD[ED.edgeObj.v]) ? void 0 : cD.rank) ? mD : NaN : null != (TD = null == (kD = DD[ED.edgeObj.w]) ? void 0 : kD.rank) ? TD : NaN,
        uD = Object.entries(DD).find((DD => {
          var aD, cD;
          return (null == (aD = DD[1].edgeObj) ? void 0 : aD.v) === ED.edgeObj.v && (null == (cD = DD[1].edgeObj) ? void 0 : cD.w) === ED.edgeObj.w && DD[1].rank === ID
        })),
        yD = Object.entries(DD).find((DD => {
          var ED, cD;
          return (null == (ED = DD[1].edgeObj) ? void 0 : ED.v) === aD.edgeObj.v && (null == (cD = DD[1].edgeObj) ? void 0 : cD.w) === aD.edgeObj.w && DD[1].rank === ID
        }));
      if (!uD || !yD) return 0;
      let SD = null != (vD = uD[1].order) ? vD : NaN,
        CD = null != (nD = yD[1].order) ? nD : NaN;
      return isNaN(SD - CD) ? 0 : SD - CD
    }
    var kE = "3.1.1";

    function TE(DD) {
      DD._prev._next = DD._next, DD._next._prev = DD._prev, delete DD._next, delete DD._prev
    }

    function vE(DD, ED) {
      if ("_next" !== DD && "_prev" !== DD) return ED
    }
    var nE = class {
        constructor() {
          mD(this, "_sentinel");
          let DD = {};
          DD._next = DD._prev = DD, this._sentinel = DD
        }
        dequeue() {
          let DD = this._sentinel,
            ED = DD._prev;
          if (ED !== DD) return TE(ED), ED
        }
        enqueue(DD) {
          let ED = this._sentinel;
          DD._prev && DD._next && TE(DD), DD._next = ED._next, ED._next._prev = DD, ED._next = DD, DD._prev = ED
        }
        toString() {
          let DD = [],
            ED = this._sentinel,
            aD = ED._prev;
          for (; aD !== ED;) DD.push(JSON.stringify(aD, vE)), aD = aD._prev;
          return "[" + DD.join(", ") + "]"
        }
      },
      sE = () => 1;

    function IE(DD, ED) {
      if (DD.nodeCount() <= 1) return [];
      let aD = function(DD, ED) {
        let aD = new xD,
          cD = 0,
          mD = 0;
        DD.nodes().forEach((DD => {
          aD.setNode(DD, {
            v: DD,
            in: 0,
            out: 0
          })
        })), DD.edges().forEach((DD => {
          let kD = aD.edge(DD.v, DD.w) || 0,
            TD = ED(DD),
            vD = kD + TD;
          aD.setEdge(DD.v, DD.w, vD);
          let nD = aD.node(DD.v),
            sD = aD.node(DD.w);
          mD = Math.max(mD, nD.out += TD), cD = Math.max(cD, sD.in += TD)
        }));
        let kD = function(DD) {
            let ED = [];
            for (let aD = 0; aD < DD; aD++) ED.push(aD);
            return ED
          }(mD + cD + 3).map((() => new nE)),
          TD = cD + 1;
        return aD.nodes().forEach((DD => {
          yE(kD, TD, aD.node(DD))
        })), {
          graph: aD,
          buckets: kD,
          zeroIdx: TD
        }
      }(DD, ED || sE);
      return function(DD, ED, aD) {
        var cD;
        let mD, kD = [],
          TD = ED[ED.length - 1],
          vD = ED[0];
        for (; DD.nodeCount();) {
          for (; mD = vD.dequeue();) uE(DD, ED, aD, mD);
          for (; mD = TD.dequeue();) uE(DD, ED, aD, mD);
          if (DD.nodeCount())
            for (let TD = ED.length - 2; TD > 0; --TD)
              if (mD = null == (cD = ED[TD]) ? void 0 : cD.dequeue(), mD) {
                kD = kD.concat(uE(DD, ED, aD, mD, !0) || []);
                break
              }
        }
        return kD
      }(aD.graph, aD.buckets, aD.zeroIdx).flatMap((ED => DD.outEdges(ED.v, ED.w) || []))
    }

    function uE(DD, ED, aD, cD, mD) {
      let kD = [],
        TD = mD ? kD : void 0;
      return (DD.inEdges(cD.v) || []).forEach((cD => {
        let TD = DD.edge(cD),
          vD = DD.node(cD.v);
        mD && kD.push({
          v: cD.v,
          w: cD.w
        }), vD.out -= TD, yE(ED, aD, vD)
      })), (DD.outEdges(cD.v) || []).forEach((cD => {
        let mD = DD.edge(cD),
          kD = cD.w,
          TD = DD.node(kD);
        TD.in -= mD, yE(ED, aD, TD)
      })), DD.removeNode(cD.v), TD
    }

    function yE(DD, ED, aD) {
      var cD, mD, kD;
      aD.out ? aD.in ? null == (kD = DD[aD.out - aD.in + ED]) || kD.enqueue(aD) : null == (mD = DD[DD.length - 1]) || mD.enqueue(aD) : null == (cD = DD[0]) || cD.enqueue(aD)
    }

    function SE(DD, ED) {
      var aD;
      ("greedy" === DD.graph().acyclicer ? IE(DD, (aD = DD, DD => aD.edge(DD).weight)) : function(DD, ED) {
        let aD = [],
          cD = {},
          mD = {};

        function kD(ED) {
          Object.hasOwn(mD, ED) || (mD[ED] = !0, cD[ED] = !0, DD.outEdges(ED).forEach((DD => {
            Object.hasOwn(cD, DD.w) ? aD.push(DD) : kD(DD.w)
          })), delete cD[ED])
        }

        function TD(kD) {
          var vD;
          Object.hasOwn(mD, kD) || (mD[kD] = !0, cD[kD] = !0, null == (vD = DD.outEdges(kD)) || vD.forEach((mD => {
            var vD, nD;
            Object.hasOwn(cD, mD.w) || (null == (vD = ED.node(kD)) ? void 0 : vD.rank) > (null == (nD = ED.node(mD.w)) ? void 0 : nD.rank) && function(DD, ED, aD) {
              let cD = new Set;

              function mD(ED) {
                var kD;
                if (DD.sources().includes(ED)) return !0;
                cD.add(ED);
                for (let TD of null != (kD = DD.inEdges(ED)) ? kD : [])
                  if ((TD.v !== aD.v || TD.w !== aD.w) && !cD.has(TD.v) && mD(TD.v)) return !0;
                return !1
              }
              return mD(ED)
            }(DD, mD.w, mD) ? aD.push(mD) : TD(mD.w)
          })), delete cD[kD])
        }
        let vD = kD;
        return ED && "function" == typeof ED.node && (vD = TD), DD.sources().forEach(vD), DD.nodes().forEach(vD), aD
      }(DD, null != ED ? ED : null)).forEach((ED => {
        let aD = DD.edge(ED);
        DD.removeEdge(ED), aD.forwardName = ED.name, aD.reversed = !0, DD.setEdge(ED.w, ED.v, aD, dD("rev"))
      }))
    }

    function CE(DD) {
      DD.graph().dummyChains = [], DD.edges().forEach((ED => function(DD, ED) {
        let aD, cD, mD, kD = ED.v,
          TD = DD.node(kD).rank,
          vD = ED.w,
          nD = DD.node(vD).rank,
          sD = ED.name,
          ID = DD.edge(ED),
          uD = ID.labelRank;
        if (nD === TD + 1) return;
        for (DD.removeEdge(ED), mD = 0, ++TD; TD < nD; ++mD, ++TD) ID.points = [], cD = {
          width: 0,
          height: 0,
          edgeLabel: ID,
          edgeObj: ED,
          rank: TD
        }, aD = iD(DD, "edge", cD, "_d"), TD === uD && (cD.width = ID.width, cD.height = ID.height, cD.dummy = "edge-label", cD.labelpos = ID.labelpos), DD.setEdge(kD, aD, {
          weight: ID.weight
        }, sD), 0 === mD && DD.graph().dummyChains.push(aD), kD = aD;
        DD.setEdge(kD, vD, {
          weight: ID.weight
        }, sD)
      }(DD, ED)))
    }

    function FE(DD) {
      let ED = {};
      DD.sources().forEach((function aD(cD) {
        let mD = DD.node(cD);
        if (Object.hasOwn(ED, cD)) return mD.rank;
        ED[cD] = !0;
        let kD = DD.outEdges(cD),
          TD = kD ? kD.map((ED => null == ED ? Number.POSITIVE_INFINITY : aD(ED.w) - DD.edge(ED).minlen)) : [],
          vD = UD(Math.min, TD);
        return vD === Number.POSITIVE_INFINITY && (vD = 0), mD.rank = vD
      }))
    }

    function jE(DD, ED) {
      return DD.node(ED.w).rank - DD.node(ED.v).rank - DD.edge(ED).minlen
    }
    var VE = function(DD) {
      let ED = new xD({
          directed: !1
        }),
        aD = DD.nodes();
      if (0 === aD.length) throw new Error("Graph must have at least one node");
      let cD, mD, kD = aD[0],
        TD = DD.nodeCount();
      for (ED.setNode(kD, {}); eE(ED, DD) < TD && (cD = bE(ED, DD), cD);) mD = ED.hasNode(cD.v) ? jE(DD, cD) : -jE(DD, cD), WE(ED, DD, mD);
      return ED
    };

    function eE(DD, ED) {
      return DD.nodes().forEach((function aD(cD) {
        let mD = ED.nodeEdges(cD);
        mD && mD.forEach((mD => {
          let kD = mD.v,
            TD = cD === kD ? mD.w : kD;
          !DD.hasNode(TD) && !jE(ED, mD) && (DD.setNode(TD, {}), DD.setEdge(cD, TD, {}), aD(TD))
        }))
      })), DD.nodeCount()
    }

    function bE(DD, ED) {
      return ED.edges().reduce(((aD, cD) => {
        let mD = Number.POSITIVE_INFINITY;
        return DD.hasNode(cD.v) !== DD.hasNode(cD.w) && (mD = jE(ED, cD)), mD < aD[0] ? [mD, cD] : aD
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function WE(DD, ED, aD) {
      DD.nodes().forEach((DD => ED.node(DD).rank += aD))
    }
    var {
      preorder: wE,
      postorder: ME
    } = VD, AE = PE;

    function PE(DD) {
      DD = function(DD) {
        let ED = (new xD).setGraph(DD.graph());
        return DD.nodes().forEach((aD => ED.setNode(aD, DD.node(aD)))), DD.edges().forEach((aD => {
          let cD = ED.edge(aD.v, aD.w) || {
              weight: 0,
              minlen: 1
            },
            mD = DD.edge(aD);
          ED.setEdge(aD.v, aD.w, {
            weight: cD.weight + mD.weight,
            minlen: Math.max(cD.minlen, mD.minlen)
          })
        })), ED
      }(DD), FE(DD);
      let ED, aD, cD = VE(DD);
      for (tE(cD), NE(cD, DD); ED = HE(cD);) aD = QE(cD, DD, ED), rE(cD, DD, ED, aD)
    }

    function NE(DD, ED) {
      let aD = ME(DD, DD.nodes());
      aD = aD.slice(0, aD.length - 1), aD.forEach((aD => function(DD, ED, aD) {
        let cD = DD.node(aD).parent,
          mD = DD.edge(aD, cD);
        mD.cutvalue = GE(DD, ED, aD)
      }(DD, ED, aD)))
    }

    function GE(DD, ED, aD) {
      let cD = DD.node(aD).parent,
        mD = !0,
        kD = ED.edge(aD, cD),
        TD = 0;
      kD || (mD = !1, kD = ED.edge(cD, aD)), TD = kD.weight;
      let vD = ED.nodeEdges(aD);
      return vD && vD.forEach((kD => {
        let vD = kD.v === aD,
          nD = vD ? kD.w : kD.v;
        if (nD !== cD) {
          let cD = vD === mD,
            sD = ED.edge(kD).weight;
          if (TD += cD ? sD : -sD, function(DD, ED, aD) {
              return DD.hasEdge(ED, aD)
            }(DD, aD, nD)) {
            let ED = DD.edge(aD, nD).cutvalue;
            TD += cD ? -ED : ED
          }
        }
      })), TD
    }

    function tE(DD, ED) {
      arguments.length < 2 && (ED = DD.nodes()[0]), KE(DD, {}, 1, ED)
    }

    function KE(DD, ED, aD, cD, mD) {
      let kD = aD,
        TD = DD.node(cD);
      ED[cD] = !0;
      let vD = DD.neighbors(cD);
      return vD && vD.forEach((mD => {
        Object.hasOwn(ED, mD) || (aD = KE(DD, ED, aD, mD, cD))
      })), TD.low = kD, TD.lim = aD++, mD ? TD.parent = mD : delete TD.parent, aD
    }

    function HE(DD) {
      return DD.edges().find((ED => DD.edge(ED).cutvalue < 0))
    }

    function QE(DD, ED, aD) {
      let cD = aD.v,
        mD = aD.w;
      ED.hasEdge(cD, mD) || (cD = aD.w, mD = aD.v);
      let kD = DD.node(cD),
        TD = DD.node(mD),
        vD = kD,
        nD = !1;
      return kD.lim > TD.lim && (vD = TD, nD = !0), ED.edges().filter((ED => nD === qE(DD, DD.node(ED.v), vD) && nD !== qE(DD, DD.node(ED.w), vD))).reduce(((DD, aD) => jE(ED, aD) < jE(ED, DD) ? aD : DD))
    }

    function rE(DD, ED, aD, cD) {
      let mD = aD.v,
        kD = aD.w;
      DD.removeEdge(mD, kD), DD.setEdge(cD.v, cD.w, {}), tE(DD), NE(DD, ED),
        function(DD, ED) {
          let aD = DD.nodes().find((ED => !DD.node(ED).parent));
          if (!aD) return;
          let cD = wE(DD, [aD]);
          cD = cD.slice(1), cD.forEach((aD => {
            let cD = DD.node(aD).parent,
              mD = ED.edge(aD, cD),
              kD = !1;
            mD || (mD = ED.edge(cD, aD), kD = !0), ED.node(aD).rank = ED.node(cD).rank + (kD ? mD.minlen : -mD.minlen)
          }))
        }(DD, ED)
    }

    function qE(DD, ED, aD) {
      return aD.low <= ED.lim && ED.lim <= aD.lim
    }
    PE.initLowLimValues = tE, PE.initCutValues = NE, PE.calcCutValue = GE, PE.leaveEdge = HE, PE.enterEdge = QE, PE.exchangeEdges = rE;
    var BE = function(DD) {
      let ED = DD.graph().ranker;
      if ("function" == typeof ED) return ED(DD);
      switch (ED) {
        case "network-simplex":
        default:
          RE(DD);
          break;
        case "tight-tree":
          ! function(DD) {
            FE(DD), VE(DD)
          }(DD);
          break;
        case "longest-path":
          JE(DD);
        case "none":
      }
    };
    var JE = FE;

    function RE(DD) {
      AE(DD)
    }
    var XE = function(DD) {
      let ED = function(DD) {
          let ED = {},
            aD = 0;

          function cD(mD) {
            let kD = aD;
            DD.children(mD).forEach(cD), ED[mD] = {
              low: kD,
              lim: aD++
            }
          }
          return DD.children(cE).forEach(cD), ED
        }(DD),
        aD = DD.graph();
      if (!Array.isArray(aD.dummyChains)) return;
      aD.dummyChains.forEach((aD => {
        let cD = DD.node(aD),
          mD = cD.edgeObj,
          kD = function(DD, ED, aD, cD) {
            let mD, kD = [],
              TD = [],
              vD = Math.min(ED[aD].low, ED[cD].low),
              nD = Math.max(ED[aD].lim, ED[cD].lim);
            mD = aD;
            do {
              mD = DD.parent(mD), kD.push(mD)
            } while (mD && (ED[mD].low > vD || nD > ED[mD].lim));
            let sD = mD,
              ID = cD;
            for (;
              (ID = DD.parent(ID)) !== sD;) TD.push(ID);
            return {
              path: kD.concat(TD.reverse()),
              lca: sD
            }
          }(DD, ED, mD.v, mD.w),
          TD = kD.path,
          vD = kD.lca,
          nD = 0,
          sD = TD[nD],
          ID = !0;
        for (; aD !== mD.w;) {
          if (cD = DD.node(aD), ID) {
            for (;
              (sD = TD[nD]) !== vD && DD.node(sD).maxRank < cD.rank;) nD++;
            sD === vD && (ID = !1)
          }
          if (!ID) {
            for (; nD < TD.length - 1 && DD.node(TD[nD + 1]).minRank <= cD.rank;) nD++;
            sD = TD[nD]
          }
          void 0 !== sD && DD.setParent(aD, sD), aD = DD.successors(aD)[0]
        }
      }))
    };

    function oE(DD) {
      let ED = iD(DD, "root", {}, "_root"),
        aD = function(DD) {
          let ED = {};

          function aD(cD, mD) {
            let kD = DD.children(cD);
            kD && kD.length && kD.forEach((DD => aD(DD, mD + 1))), ED[cD] = mD
          }
          return DD.children(cE).forEach((DD => aD(DD, 1))), ED
        }(DD),
        cD = Object.values(aD),
        mD = UD(Math.max, cD) - 1,
        kD = 2 * mD + 1;
      DD.graph().nestingRoot = ED, DD.edges().forEach((ED => DD.edge(ED).minlen *= kD));
      let TD = function(DD) {
        return DD.edges().reduce(((ED, aD) => ED + DD.edge(aD).weight), 0)
      }(DD) + 1;
      DD.children(cE).forEach((cD => {
        LE(DD, ED, kD, TD, mD, aD, cD)
      })), DD.graph().nodeRankFactor = kD
    }

    function LE(DD, ED, aD, cD, mD, kD, TD) {
      var vD;
      let nD = DD.children(TD);
      if (!nD.length) return void(TD !== ED && DD.setEdge(ED, TD, {
        weight: 0,
        minlen: aD
      }));
      let sD = hD(DD, "_bt"),
        ID = hD(DD, "_bb"),
        uD = DD.node(TD);
      DD.setParent(sD, TD), uD.borderTop = sD, DD.setParent(ID, TD), uD.borderBottom = ID, nD.forEach((vD => {
        var nD;
        LE(DD, ED, aD, cD, mD, kD, vD);
        let uD = DD.node(vD),
          yD = uD.borderTop ? uD.borderTop : vD,
          SD = uD.borderBottom ? uD.borderBottom : vD,
          CD = uD.borderTop ? cD : 2 * cD,
          FD = yD !== SD ? 1 : mD - (null != (nD = kD[TD]) ? nD : 0) + 1;
        DD.setEdge(sD, yD, {
          weight: CD,
          minlen: FD,
          nestingEdge: !0
        }), DD.setEdge(SD, ID, {
          weight: CD,
          minlen: FD,
          nestingEdge: !0
        })
      })), DD.parent(TD) || DD.setEdge(ED, sD, {
        weight: 0,
        minlen: mD + (null != (vD = kD[TD]) ? vD : 0)
      })
    }
    var xE = function(DD) {
      DD.children(cE).forEach((function ED(aD) {
        let cD = DD.children(aD),
          mD = DD.node(aD);
        if (cD.length && cD.forEach(ED), mD && Object.hasOwn(mD, "minRank")) {
          mD.borderLeft = [], mD.borderRight = [];
          for (let ED = mD.minRank, cD = mD.maxRank + 1; ED < cD; ++ED) iE(DD, "borderLeft", "_bl", aD, mD, ED), iE(DD, "borderRight", "_br", aD, mD, ED)
        }
      }))
    };

    function iE(DD, ED, aD, cD, mD, kD) {
      let TD = {
          width: 0,
          height: 0,
          rank: kD,
          borderType: ED
        },
        vD = mD[ED][kD - 1],
        nD = iD(DD, "border", TD, aD);
      mD[ED][kD] = nD, DD.setParent(nD, cD), vD && DD.setEdge(vD, nD, {
        weight: 1
      })
    }

    function zE(DD) {
      var ED;
      let aD = null == (ED = DD.graph().rankdir) ? void 0 : ED.toLowerCase();
      ("bt" === aD || "rl" === aD) && function(DD) {
        DD.nodes().forEach((ED => hE(DD.node(ED)))), DD.edges().forEach((ED => {
          var aD;
          let cD = DD.edge(ED);
          null == (aD = cD.points) || aD.forEach(hE), Object.hasOwn(cD, "y") && hE(cD)
        }))
      }(DD), ("lr" === aD || "rl" === aD) && (function(DD) {
        DD.nodes().forEach((ED => YE(DD.node(ED)))), DD.edges().forEach((ED => {
          var aD;
          let cD = DD.edge(ED);
          null == (aD = cD.points) || aD.forEach(YE), Object.hasOwn(cD, "x") && YE(cD)
        }))
      }(DD), fE(DD))
    }

    function fE(DD) {
      DD.nodes().forEach((ED => lE(DD.node(ED)))), DD.edges().forEach((ED => lE(DD.edge(ED))))
    }

    function lE(DD) {
      let ED = DD.width;
      DD.width = DD.height, DD.height = ED
    }

    function hE(DD) {
      DD.y = -DD.y
    }

    function YE(DD) {
      let ED = DD.x;
      DD.x = DD.y, DD.y = ED
    }

    function UE(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        aD = {},
        cD = DD.nodes().filter((ED => !DD.children(ED).length)),
        mD = cD.map((ED => DD.node(ED).rank)),
        kD = DE(UD(Math.max, mD) + 1).map((() => []));
      return cD.sort(((ED, aD) => DD.node(ED).rank - DD.node(aD).rank)).forEach((function cD(mD) {
        if (aD[mD]) return;
        aD[mD] = !0;
        let TD = DD.node(mD);
        kD[TD.rank].push(mD);
        let vD = DD.successors(mD);
        vD && [...vD].sort(((aD, cD) => function(aD, cD) {
          let mD = DD.node(aD),
            kD = DD.node(cD);
          return mE(ED, mD, kD)
        }(aD, cD))).forEach(cD)
      })), kD
    }

    function pE(DD, ED) {
      let aD = 0;
      for (let cD = 1; cD < ED.length; ++cD) aD += gE(DD, ED[cD - 1], ED[cD]);
      return aD
    }

    function gE(DD, ED, aD) {
      let cD = function(DD, ED) {
          return DD.reduce(((DD, aD, cD) => (DD[aD] = ED[cD], DD)), {})
        }(aD, aD.map(((DD, ED) => ED))),
        mD = ED.flatMap((ED => {
          let aD = DD.outEdges(ED);
          return aD ? aD.map((ED => ({
            pos: cD[ED.w],
            weight: DD.edge(ED).weight
          }))).sort(((DD, ED) => DD.pos - ED.pos)) : []
        })),
        kD = 1;
      for (; kD < aD.length;) kD <<= 1;
      let TD = 2 * kD - 1;
      kD -= 1;
      let vD = new Array(TD).fill(0),
        nD = 0;
      return mD.forEach((DD => {
        let ED = DD.pos + kD;
        vD[ED] += DD.weight;
        let aD = 0;
        for (; ED > 0;) ED % 2 && (aD += vD[ED + 1]), ED = ED - 1 >> 1, vD[ED] += DD.weight;
        nD += DD.weight * aD
      })), nD
    }

    function ZE(DD, ED) {
      let aD = {};
      return DD.forEach(((DD, ED) => {
          let cD = {
            indegree: 0,
            in: [],
            out: [],
            vs: [DD.v],
            i: ED
          };
          void 0 !== DD.barycenter && (cD.barycenter = DD.barycenter, cD.weight = DD.weight), aD[DD.v] = cD
        })), ED.edges().forEach((DD => {
          let ED = aD[DD.v],
            cD = aD[DD.w];
          void 0 !== ED && void 0 !== cD && (cD.indegree++, ED.out.push(cD))
        })),
        function(DD) {
          let ED = [];

          function aD(DD) {
            return ED => {
              ED.merged || (void 0 === ED.barycenter || void 0 === DD.barycenter || ED.barycenter >= DD.barycenter) && function(DD, ED) {
                let aD = 0,
                  cD = 0;
                DD.weight && (aD += DD.barycenter * DD.weight, cD += DD.weight), ED.weight && (aD += ED.barycenter * ED.weight, cD += ED.weight), DD.vs = ED.vs.concat(DD.vs), DD.barycenter = aD / cD, DD.weight = cD, DD.i = Math.min(ED.i, DD.i), ED.merged = !0
              }(DD, ED)
            }
          }

          function cD(ED) {
            return aD => {
              aD.in.push(ED), 0 === --aD.indegree && DD.push(aD)
            }
          }
          for (; DD.length;) {
            let mD = DD.pop();
            ED.push(mD), mD.in.reverse().forEach(aD(mD)), mD.out.forEach(cD(mD))
          }
          return ED.filter((DD => !DD.merged)).map((DD => EE(DD, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(aD).filter((DD => !DD.indegree)))
    }

    function OE(DD, ED, aD, cD, mD) {
      let kD = {},
        TD = null,
        vD = null,
        nD = mD;
      "boolean" == typeof ED ? (nD = ED, kD = {}) : ED && (kD = ED, TD = null != aD ? aD : null, vD = null != cD ? cD : null);
      let sD = function(DD, ED) {
          let aD = {
            lhs: [],
            rhs: []
          };
          return DD.forEach((DD => {
            ED(DD) ? aD.lhs.push(DD) : aD.rhs.push(DD)
          })), aD
        }(DD, (DD => Object.hasOwn(DD, "barycenter"))),
        ID = sD.lhs,
        uD = sD.rhs.sort(((DD, ED) => ED.i - DD.i)),
        yD = [],
        SD = 0,
        CD = 0,
        FD = 0;
      ID.sort(function(DD, ED, aD) {
        return (cD, mD) => {
          if (cD.barycenter < mD.barycenter) return -1;
          if (cD.barycenter > mD.barycenter) return 1;
          if (DD && ("string" == typeof cD.vs[0] || "string" == typeof mD.vs[0])) {
            let aD = DD.node(cD.vs[0]),
              kD = DD.node(mD.vs[0]),
              TD = mE(ED, aD, kD);
            if (0 !== TD) return TD
          }
          return aD ? mD.i - cD.i : cD.i - mD.i
        }
      }(vD, TD, !!nD));
      for (let [VD, eD] of Object.entries(kD)) {
        let DD = ID.findIndex((DD => DD.vs[0] === VD));
        ID.splice(DD + 1, 0, eD)
      }
      FD = dE(yD, uD, FD), ID.forEach((DD => {
        FD += DD.vs.length, yD.push(DD.vs), SD += DD.barycenter * DD.weight, CD += DD.weight, FD = dE(yD, uD, FD)
      }));
      let jD = {
        vs: yD.flat(1)
      };
      return CD && (jD.barycenter = SD / CD, jD.weight = CD), jD
    }

    function dE(DD, ED, aD) {
      let cD;
      for (; ED.length && (cD = ED[ED.length - 1]).i <= aD;) ED.pop(), DD.push(cD.vs), aD++;
      return aD
    }

    function Da(DD, ED, aD, cD, mD) {
      var kD, TD, vD, nD, sD, ID, uD, yD, SD, CD, FD;
      let jD = null,
        VD = mD;
      "boolean" == typeof cD ? (VD = cD, jD = null) : void 0 !== cD && (jD = cD);
      let eD = DD.children(ED),
        bD = DD.node(ED),
        WD = bD ? bD.borderLeft : void 0,
        wD = bD ? bD.borderRight : void 0,
        MD = {};
      WD && (eD = eD.filter((DD => DD !== WD && DD !== wD)));
      let AD = function(DD) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((ED => {
          let aD = DD.inEdges(ED);
          if (!aD || !aD.length) return {
            v: ED
          };
          {
            let cD = aD.reduce(((ED, aD) => {
              let cD = DD.edge(aD),
                mD = DD.node(aD.v);
              return {
                sum: ED.sum + cD.weight * mD.order,
                weight: ED.weight + cD.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: ED,
              barycenter: cD.sum / cD.weight,
              weight: cD.weight
            }
          }
        }))
      }(DD, eD);
      AD.forEach((ED => {
        if (DD.children(ED.v).length) {
          let {
            result: cD
          } = Da(DD, ED.v, aD, jD, VD);
          MD[ED.v] = cD, Object.hasOwn(cD, "barycenter") && function(DD, ED) {
            void 0 !== DD.barycenter ? (DD.barycenter = (DD.barycenter * DD.weight + ED.barycenter * ED.weight) / (DD.weight + ED.weight), DD.weight += ED.weight) : (DD.barycenter = ED.barycenter, DD.weight = ED.weight)
          }(ED, cD)
        }
      }));
      let PD = ZE(AD, aD);
      ! function(DD, ED) {
        DD.forEach((DD => {
          DD.vs = DD.vs.flatMap((DD => ED[DD] ? ED[DD].vs : DD))
        }))
      }(PD, MD);
      let ND = {},
        GD = !1;
      for (let KD = 0; KD < PD.length; KD++)
        for (let ED = KD + 1; ED < PD.length; ED++)
          if (PD[KD] && PD[ED] && null != (kD = PD[KD]) && kD.barycenter && null != (TD = PD[ED]) && TD.barycenter && (null == (vD = PD[KD]) ? void 0 : vD.barycenter) === PD[ED].barycenter) {
            let aD = null != (sD = null == (nD = PD[KD]) ? void 0 : nD.vs[0]) ? sD : "",
              cD = null != (uD = null == (ID = PD[ED]) ? void 0 : ID.vs[0]) ? uD : "",
              mD = DD.node(aD),
              kD = DD.node(cD);
            if ("edge" === mD.dummy && "edge" === kD.dummy && (null == (yD = mD.edgeObj) ? void 0 : yD.v) === (null == (SD = kD.edgeObj) ? void 0 : SD.v) && (null == (CD = mD.edgeObj) ? void 0 : CD.w) === (null == (FD = kD.edgeObj) ? void 0 : FD.w)) {
              if (mD.edgeLabel.reversed) {
                ND[cD] = PD[KD], PD.splice(KD, 1), KD--;
                break
              }
              ND[aD] = PD[ED], PD.splice(ED, 1), ED--
            } else GD = !0
          } let tD = OE(PD, ND, jD, DD, VD);
      if (WD && wD) {
        tD.vs = [WD, tD.vs, wD].flat(1);
        let ED = DD.predecessors(WD);
        if (ED && ED.length) {
          let aD = DD.node(ED[0]),
            cD = DD.predecessors(wD),
            mD = DD.node(cD[0]);
          Object.hasOwn(tD, "barycenter") || (tD.barycenter = 0, tD.weight = 0), tD.barycenter = (tD.barycenter * tD.weight + aD.order + mD.order) / (tD.weight + 2), tD.weight += 2
        }
      }
      return Object.defineProperty(tD, "result", {
        value: tD,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(tD, "usedBias", {
        value: GD,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), tD
    }

    function Ea(DD, ED, aD, cD) {
      cD || (cD = DD.nodes());
      let mD = function(DD) {
          let ED;
          for (; DD.hasNode(ED = dD("_root")););
          return ED
        }(DD),
        kD = new xD({
          compound: !0
        }).setGraph({
          root: mD
        }).setDefaultNodeLabel((ED => DD.node(ED)));
      return cD.forEach((cD => {
        let TD = DD.node(cD),
          vD = DD.parent(cD);
        if (TD.rank === ED || TD.minRank <= ED && ED <= TD.maxRank) {
          kD.setNode(cD), kD.setParent(cD, vD || mD);
          let nD = DD[aD](cD);
          nD && nD.forEach((ED => {
            let aD = ED.v === cD ? ED.w : ED.v,
              mD = kD.edge(aD, cD),
              TD = void 0 !== mD ? mD.weight : 0;
            kD.setEdge(aD, cD, {
              weight: DD.edge(ED).weight + TD
            })
          })), Object.hasOwn(TD, "minRank") && kD.setNode(cD, {
            borderLeft: TD.borderLeft[ED],
            borderRight: TD.borderRight[ED]
          })
        }
      })), kD
    }

    function aa(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof ED.customOrder) return void ED.customOrder(DD, aa);
      let cD = pD(DD),
        mD = ca(DD, DE(1, cD + 1), "inEdges"),
        kD = ca(DD, DE(cD - 1, -1, -1), "outEdges"),
        TD = UE(DD, aD);
      if (ka(DD, TD), ED.disableOptimalOrderHeuristic) return;
      let vD, nD = Number.POSITIVE_INFINITY,
        sD = ED.constraints || [];
      for (let ID = 0, uD = 0; uD < 4; ++ID, ++uD) {
        ma(ID % 2 ? mD : kD, ID % 4 >= 2, sD, aD), TD = lD(DD);
        let ED = pE(DD, TD);
        ED < nD ? (uD = 0, vD = Object.assign({}, TD), nD = ED) : ED === nD && (vD = structuredClone(TD))
      }
      ka(DD, vD)
    }

    function ca(DD, ED, aD) {
      let cD = new Map,
        mD = (DD, ED) => {
          cD.has(DD) || cD.set(DD, []), cD.get(DD).push(ED)
        };
      for (let kD of DD.nodes()) {
        let ED = DD.node(kD);
        if ("number" == typeof ED.rank && mD(ED.rank, kD), "number" == typeof ED.minRank && "number" == typeof ED.maxRank)
          for (let DD = ED.minRank; DD <= ED.maxRank; DD++) DD !== ED.rank && mD(DD, kD)
      }
      return ED.map((function(ED) {
        return Ea(DD, ED, aD, cD.get(ED) || [])
      }))
    }

    function ma(DD, ED, aD, cD) {
      let mD = !0,
        kD = new xD;
      DD.forEach((function(DD) {
        aD.forEach((DD => kD.setEdge(DD.left, DD.right)));
        let TD = DD.graph().root,
          {
            result: vD,
            usedBias: nD
          } = Da(DD, TD, kD, cD, mD);
        ED && nD && (mD = !mD), vD.vs.forEach(((ED, aD) => DD.node(ED).order = aD)),
          function(DD, ED, aD) {
            let cD, mD = {};
            aD.forEach((aD => {
              let kD, TD, vD = DD.parent(aD);
              for (; vD;) {
                if (kD = DD.parent(vD), kD ? (TD = mD[kD], mD[kD] = vD) : (TD = cD, cD = vD), TD && TD !== vD) return void ED.setEdge(TD, vD);
                vD = kD
              }
            }))
          }(DD, kD, vD.vs)
      }))
    }

    function ka(DD, ED) {
      Object.values(ED).forEach((ED => ED.forEach(((ED, aD) => DD.node(ED).order = aD))))
    }

    function Ta(DD, ED, aD) {
      if (ED > aD) {
        let DD = ED;
        ED = aD, aD = DD
      }
      let cD = DD[ED];
      cD || (DD[ED] = cD = {}), cD[aD] = !0
    }

    function va(DD, ED, aD) {
      if (ED > aD) {
        let DD = ED;
        ED = aD, aD = DD
      }
      let cD = DD[ED];
      return void 0 !== cD && Object.hasOwn(cD, aD)
    }

    function na(DD, ED, aD, cD) {
      let mD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        kD = {},
        TD = function(DD, ED, aD, cD) {
          let mD = new xD,
            kD = DD.graph(),
            TD = function(DD, ED, aD) {
              return (cD, mD, kD) => {
                let TD, vD = cD.node(mD),
                  nD = cD.node(kD),
                  sD = 0;
                if (sD += vD.width / 2, Object.hasOwn(vD, "labelpos")) switch (vD.labelpos.toLowerCase()) {
                  case "l":
                    TD = -vD.width / 2;
                    break;
                  case "r":
                    TD = vD.width / 2
                }
                if (TD && (sD += aD ? TD : -TD), TD = void 0, sD += (vD.dummy ? ED : DD) / 2, sD += (nD.dummy ? ED : DD) / 2, sD += nD.width / 2, Object.hasOwn(nD, "labelpos")) switch (nD.labelpos.toLowerCase()) {
                  case "l":
                    TD = nD.width / 2;
                    break;
                  case "r":
                    TD = -nD.width / 2
                }
                return TD && (sD += aD ? TD : -TD), sD
              }
            }(kD.nodesep, kD.edgesep, cD);
          return ED.forEach((ED => {
            let cD;
            ED.forEach((ED => {
              let kD = aD[ED];
              if (void 0 !== kD) {
                if (mD.setNode(kD), void 0 !== cD) {
                  let vD = aD[cD];
                  if (void 0 !== vD) {
                    let aD = mD.edge(vD, kD);
                    mD.setEdge(vD, kD, Math.max(TD(DD, ED, cD), aD || 0))
                  }
                }
                cD = ED
              }
            }))
          })), mD
        }(DD, ED, aD, mD),
        vD = mD ? "borderLeft" : "borderRight";

      function nD(DD, ED) {
        let aD = TD.nodes().slice(),
          cD = {},
          mD = aD.pop();
        for (; mD;) {
          if (cD[mD]) DD(mD);
          else {
            cD[mD] = !0, aD.push(mD);
            for (let DD of ED(mD)) aD.push(DD)
          }
          mD = aD.pop()
        }
      }
      return nD((function(DD) {
        let ED = TD.inEdges(DD);
        kD[DD] = ED ? ED.reduce(((DD, ED) => {
          var aD;
          let cD = null != (aD = kD[ED.v]) ? aD : 0,
            mD = TD.edge(ED);
          return Math.max(DD, cD + (void 0 !== mD ? mD : 0))
        }), 0) : 0
      }), (function(DD) {
        return TD.predecessors(DD) || []
      })), nD((function(ED) {
        let aD = TD.outEdges(ED),
          cD = Number.POSITIVE_INFINITY;
        aD && (cD = aD.reduce(((DD, ED) => {
          let aD = kD[ED.w],
            cD = TD.edge(ED);
          return Math.min(DD, (void 0 !== aD ? aD : 0) - (void 0 !== cD ? cD : 0))
        }), Number.POSITIVE_INFINITY));
        let mD = DD.node(ED);
        cD !== Number.POSITIVE_INFINITY && mD.borderType !== vD && (kD[ED] = Math.max(void 0 !== kD[ED] ? kD[ED] : 0, cD))
      }), (function(DD) {
        return TD.successors(DD) || []
      })), Object.keys(cD).forEach((DD => {
        var ED;
        let cD = aD[DD];
        void 0 !== cD && (kD[DD] = null != (ED = kD[cD]) ? ED : 0)
      })), kD
    }

    function sa(DD, ED) {
      let aD, cD = lD(DD),
        mD = Object.assign(function(DD, ED) {
          let aD = {};
          return ED.length && ED.reduce((function(ED, cD) {
            let mD = 0,
              kD = 0,
              TD = ED.length,
              vD = cD[cD.length - 1];
            return cD.forEach(((ED, nD) => {
              let sD = function(DD, ED) {
                  if (DD.node(ED).dummy) {
                    let aD = DD.predecessors(ED);
                    if (aD) return aD.find((ED => DD.node(ED).dummy))
                  }
                }(DD, ED),
                ID = sD ? DD.node(sD).order : TD;
              (sD || ED === vD) && (cD.slice(kD, nD + 1).forEach((ED => {
                let cD = DD.predecessors(ED);
                cD && cD.forEach((cD => {
                  let kD = DD.node(cD),
                    TD = kD.order;
                  (TD < mD || ID < TD) && (!kD.dummy || !DD.node(ED).dummy) && Ta(aD, cD, ED)
                }))
              })), kD = nD + 1, mD = ID)
            })), cD
          })), aD
        }(DD, cD), function(DD, ED) {
          let aD = {};

          function cD(ED, cD, mD, kD, TD) {
            DE(cD, mD).forEach((cD => {
              let mD = ED[cD];
              if (void 0 !== mD && DD.node(mD).dummy) {
                let ED = DD.predecessors(mD);
                ED && ED.forEach((ED => {
                  if (void 0 === ED) return;
                  let cD = DD.node(ED);
                  cD.dummy && (cD.order < kD || cD.order > TD) && Ta(aD, ED, mD)
                }))
              }
            }))
          }
          return ED.length && ED.reduce((function(ED, aD) {
            let mD = -1,
              kD = -1,
              TD = 0;
            return aD.forEach(((vD, nD) => {
              if ("border" === DD.node(vD).dummy) {
                let ED = DD.predecessors(vD);
                if (ED && ED.length) {
                  let vD = ED[0];
                  if (void 0 === vD) return;
                  kD = DD.node(vD).order, cD(aD, TD, nD, mD, kD), TD = nD, mD = kD
                }
              }
              cD(aD, TD, aD.length, kD, ED.length)
            })), aD
          })), aD
        }(DD, cD)),
        kD = {};
      ["u", "d"].forEach((TD => {
        aD = "u" === TD ? cD : Object.values(cD).reverse(), ["l", "r"].forEach((cD => {
          "r" === cD && (aD = aD.map((DD => Object.values(DD).reverse())));
          let vD = function(DD, ED, aD, cD, mD) {
              let kD = {},
                TD = {},
                vD = {};
              return ED.forEach((DD => {
                DD.forEach(((DD, ED) => {
                  kD[DD] = DD, TD[DD] = DD, vD[DD] = ED
                }))
              })), ED.forEach((ED => {
                let nD = -1,
                  sD = -1,
                  ID = !1,
                  uD = ED,
                  yD = ED.findIndex((ED => (null == mD ? void 0 : mD.includes(ED)) || Ia(ED, DD, mD)));
                yD > 0 && (uD = [ED[yD], ...ED.slice(0, yD), ...ED.slice(yD + 1)], ID = !0), uD.forEach((ED => {
                  var uD;
                  let yD = cD(ED);
                  if (yD && yD.length) {
                    null != mD && mD.includes(ED) && (yD = yD.filter((ED => Ia(ED, DD, mD))));
                    let cD = yD.sort(((DD, ED) => {
                        let aD = vD[DD],
                          cD = vD[ED];
                        return (void 0 !== aD ? aD : 0) - (void 0 !== cD ? cD : 0)
                      })),
                      SD = (cD.length - 1) / 2;
                    for (let DD = Math.floor(SD), mD = Math.ceil(SD); DD <= mD; ++DD) {
                      let mD = cD[DD];
                      if (void 0 === mD) continue;
                      let yD = vD[mD];
                      if (void 0 !== yD && TD[ED] === ED && nD < yD && vD[mD] !== sD && !va(aD, ED, mD)) {
                        let DD = kD[mD];
                        void 0 !== DD && (TD[mD] = ED, TD[ED] = kD[ED] = DD, nD = yD, ID && (nD = -1, sD = null != (uD = vD[mD]) ? uD : -1, ID = !1))
                      }
                    }
                  }
                }))
              })), {
                root: kD,
                align: TD
              }
            }(DD, aD, mD, (ED => ("u" === TD ? DD.predecessors(ED) : DD.successors(ED)) || []), ED),
            nD = na(DD, aD, vD.root, vD.align, "r" === cD);
          "r" === cD && (nD = aE(nD, (DD => -DD))), kD[TD + cD] = nD
        }))
      }));
      let TD = function(DD, ED) {
        return Object.values(ED).reduce(((ED, aD) => {
          let cD = Number.NEGATIVE_INFINITY,
            mD = Number.POSITIVE_INFINITY;
          Object.entries(aD).forEach((ED => {
            let [aD, kD] = ED, TD = function(DD, ED) {
              return DD.node(ED).width
            }(DD, aD) / 2;
            cD = Math.max(kD + TD, cD), mD = Math.min(kD - TD, mD)
          }));
          let kD = cD - mD;
          return kD < ED[0] && (ED = [kD, aD]), ED
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(DD, kD);
      return function(DD, ED) {
          let aD = Object.values(ED),
            cD = UD(Math.min, aD),
            mD = UD(Math.max, aD);
          ["u", "d"].forEach((aD => {
            ["l", "r"].forEach((kD => {
              let TD = aD + kD,
                vD = DD[TD];
              if (!vD || vD === ED) return;
              let nD = Object.values(vD),
                sD = cD - UD(Math.min, nD);
              "l" !== kD && (sD = mD - UD(Math.max, nD)), sD && (DD[TD] = aE(vD, (DD => DD + sD)))
            }))
          }))
        }(kD, TD),
        function(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            aD = DD.ul;
          return aD ? aE(aD, ((aD, cD) => {
            var mD, kD;
            if (ED) {
              let aD = ED.toLowerCase(),
                mD = DD[aD];
              if (mD && void 0 !== mD[cD]) return mD[cD]
            }
            let TD = Object.values(DD).map((DD => {
              let ED = DD[cD];
              return void 0 !== ED ? ED : 0
            })).sort(((DD, ED) => DD - ED));
            return ((null != (mD = TD[1]) ? mD : 0) + (null != (kD = TD[2]) ? kD : 0)) / 2
          })) : {}
        }(kD, DD.graph().align)
    }

    function Ia(DD, ED, aD) {
      var cD;
      if (!aD) return !1;
      let mD = null == (cD = ED.node(DD)) ? void 0 : cD.edgeObj;
      if (!mD || ED.node(DD).edgeLabel.reversed) return !1;
      let kD = aD.indexOf(null == mD ? void 0 : mD.v),
        TD = aD.indexOf(null == mD ? void 0 : mD.w);
      return -1 !== kD && -1 !== TD && kD === (TD + 1) % aD.length || kD === (TD - 1) % aD.length
    }

    function ua(DD, ED) {
      (function(DD) {
        let ED = lD(DD),
          aD = DD.graph(),
          cD = aD.ranksep,
          mD = aD.rankalign,
          kD = 0;
        ED.forEach((ED => {
          let aD = ED.reduce(((ED, aD) => {
            var cD;
            let mD = null != (cD = DD.node(aD).height) ? cD : 0;
            return ED > mD ? ED : mD
          }), 0);
          ED.forEach((ED => {
            let cD = DD.node(ED);
            cD.y = "top" === mD ? kD + cD.height / 2 : "bottom" === mD ? kD + aD - cD.height / 2 : kD + aD / 2
          })), kD += aD + cD
        }))
      })(DD = zD(DD)), Object.entries(sa(DD, ED)).forEach((ED => {
        let [aD, cD] = ED;
        return DD.node(aD).x = cD
      }))
    }
    var ya = new WeakMap;

    function Sa(DD) {
      return Fa(DD, ZD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), DD
    }

    function Ca(DD, ED, aD) {
      let cD = ED;
      for (; void 0 !== cD;) {
        let ED = DD.parent(cD);
        if (ED === aD) return cD;
        cD = ED
      }
    }

    function Fa(DD, ED, aD) {
      var cD;
      let mD = DD.nodes().filter((ED => DD.children(ED).length)),
        kD = {};
      mD.forEach((cD => {
        let mD = DD.node(cD);
        if (mD && mD.rankdir) {
          let TD = new xD({
            multigraph: !0,
            compound: !0
          });
          TD.setGraph({
            rankdir: mD.rankdir
          });
          let vD = DD.children(cD);
          vD.forEach((ED => {
            let aD = {
              ...DD.node(ED)
            };
            TD.setNode(ED, aD);
            let mD = DD.parent(ED);
            mD && mD !== cD && vD.includes(mD) && TD.setParent(ED, mD)
          }));
          let nD = new Set;
          DD.edges().forEach((ED => {
            let aD = Ca(DD, ED.v, cD),
              mD = Ca(DD, ED.w, cD);
            if (aD && mD && aD !== mD) {
              let cD = `${aD}\0${mD}`;
              nD.has(cD) || (nD.add(cD), TD.setEdge(aD, mD, {
                ...DD.edge(ED)
              }))
            }
          })), Fa(TD, ED, aD);
          let sD = Ga(TD);
          ja(sD, ED, aD, null), Va(TD, sD);
          let ID = 1 / 0,
            uD = 1 / 0,
            yD = -1 / 0,
            SD = -1 / 0;
          TD.nodes().forEach((DD => {
            if (DD === cD) return;
            let ED = TD.node(DD);
            ED && "number" == typeof ED.x && "number" == typeof ED.y && "number" == typeof ED.width && "number" == typeof ED.height && (ID = Math.min(ID, ED.x - ED.width / 2), yD = Math.max(yD, ED.x + ED.width / 2), uD = Math.min(uD, ED.y - ED.height / 2), SD = Math.max(SD, ED.y + ED.height / 2))
          })), (!isFinite(ID) || !isFinite(uD) || !isFinite(yD) || !isFinite(SD)) && (ID = uD = 0, yD = SD = 0);
          let CD = yD - ID,
            FD = SD - uD;
          kD[cD] = {
            minX: ID,
            jE: uD,
            maxX: yD,
            VE: SD,
            width: CD,
            height: FD,
            offsetX: ID,
            offsetY: uD
          }, mD._dagreClusterSubgraph = TD
        }
      }));
      let TD = [],
        vD = new Map;
      mD.forEach((ED => {
        let aD = DD.node(ED);
        aD && aD.rankdir && kD[ED] && vD.set(ED, (DD.children(ED) || []).filter((DD => DD !== ED)))
      }));
      let nD = new Set([...vD.values()].flat()),
        sD = new Map;
      vD.forEach(((ED, aD) => {
        nD.has(aD) || sD.set(aD, (ED => {
          let aD = [],
            cD = (DD.children(ED) || []).filter((DD => DD !== ED));
          for (; cD.length > 0;) {
            let ED = cD.shift();
            aD.push(ED), (DD.children(ED) || []).filter((DD => DD !== ED)).forEach((DD => cD.push(DD)))
          }
          return aD
        })(aD))
      }));
      let ID = new Set([...sD.values()].flat()),
        uD = DD => {
          for (let [ED, aD] of sD)
            if (aD.includes(DD)) return ED;
          return DD
        },
        yD = [];
      DD.edges().forEach((ED => {
        (ID.has(ED.v) || ID.has(ED.w)) && yD.push({
          edge: ED,
          label: DD.edge(ED)
        })
      }));
      let SD = new Map;
      ID.forEach((ED => {
        let aD = DD.parent(ED);
        SD.set(ED, "string" == typeof aD ? aD : void 0)
      })), sD.forEach(((ED, aD) => {
        let cD = DD.node(aD),
          mD = [];
        ED.forEach((ED => {
          let aD = DD.node(ED);
          aD && (mD.push({
            id: ED,
            node: aD,
            parent: SD.get(ED)
          }), DD.removeNode(ED))
        }));
        let vD = yD.filter((DD => {
            let {
              edge: aD
            } = DD;
            return ED.includes(aD.v) || ED.includes(aD.w)
          })),
          nD = kD[aD];
        cD && (TD.push({
          clusterId: aD,
          subgraph: cD._dagreClusterSubgraph,
          bounds: nD,
          children: ED,
          removedNodes: mD,
          removedEdges: vD
        }), cD.width = nD.width, cD.height = nD.height)
      }));
      let CD = new Set;
      yD.forEach((ED => {
        let {
          edge: aD,
          label: cD
        } = ED, mD = uD(aD.v), kD = uD(aD.w);
        if (mD !== kD && DD.hasNode(mD) && DD.hasNode(kD)) {
          let ED = `${mD}\0${kD}`;
          CD.has(ED) || (CD.add(ED), DD.setEdge(mD, kD, {
            ...cD,
            width: 0,
            height: 0
          }))
        }
      }));
      let FD = Ga(DD),
        jD = ja(FD, ED, aD, null != (cD = ya.get(DD)) ? cD : null);
      ya.set(DD, jD), Va(DD, FD), CD.forEach((ED => {
        let aD = ED.indexOf("\0"),
          cD = ED.slice(0, aD),
          mD = ED.slice(aD + 1);
        DD.hasEdge(cD, mD) && DD.removeEdge(cD, mD)
      })), TD.forEach((ED => {
        let {
          clusterId: aD,
          subgraph: cD,
          bounds: mD,
          removedNodes: kD,
          removedEdges: TD
        } = ED;
        var vD, nD;
        let sD = DD.node(aD),
          ID = null != (vD = null == sD ? void 0 : sD.x) ? vD : 0,
          uD = null != (nD = null == sD ? void 0 : sD.y) ? nD : 0,
          yD = (mD.minX + mD.maxX) / 2,
          SD = (mD.jE + mD.VE) / 2;
        kD.forEach((ED => {
          let {
            id: aD,
            node: cD,
            parent: mD
          } = ED;
          DD.setNode(aD, cD), void 0 !== mD && DD.setParent(aD, mD)
        })), TD.forEach((ED => {
          let {
            edge: aD,
            label: cD
          } = ED;
          DD.setEdge(aD, cD)
        })), cD.nodes().forEach((ED => {
          if (ED === aD) return;
          let mD = cD.node(ED),
            kD = DD.node(ED);
          kD && mD && "number" == typeof mD.x && "number" == typeof mD.y && (kD.x = ID + (mD.x - yD), kD.y = uD + (mD.y - SD))
        })), delete sD._dagreClusterSubgraph
      })), mD.forEach((ED => {
        var aD, cD;
        let mD = DD.node(ED),
          TD = kD[ED];
        if (mD && mD.rankdir && mD._dagreClusterSubgraph && TD) {
          let kD = mD._dagreClusterSubgraph,
            vD = null != (aD = mD.x) ? aD : 0,
            nD = null != (cD = mD.y) ? cD : 0,
            sD = (TD.minX + TD.maxX) / 2,
            ID = (TD.jE + TD.VE) / 2;
          kD.nodes().forEach((aD => {
            if (aD === ED) return;
            let cD = kD.node(aD),
              mD = DD.node(aD);
            if (mD && cD && "number" == typeof cD.x && "number" == typeof cD.y) {
              let DD = cD.x - sD,
                ED = cD.y - ID;
              mD.x = vD + DD, mD.y = nD + ED
            }
          })), delete mD._dagreClusterSubgraph
        }
      }))
    }

    function ja(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var mD, kD;
      let TD = !1 !== (null == aD ? void 0 : aD.useDynamic),
        vD = TD && null != (mD = null == cD ? void 0 : cD.graph) ? mD : null,
        nD = TD && null != (kD = null == cD ? void 0 : cD.rawNodes) ? kD : null;
      ED("    makeSpaceForEdgeLabels", (() => function(DD) {
        let ED = DD.graph();
        ED.ranksep /= 2, DD.edges().forEach((aD => {
          var cD;
          let mD = DD.edge(aD);
          mD.minlen *= 2, "c" !== (null != (cD = mD.labelpos) ? cD : "r").toLowerCase() && ("TB" === ED.rankdir || "BT" === ED.rankdir ? mD.width += mD.labeloffset : mD.height += mD.labeloffset)
        }))
      }(DD))), ED("    removeSelfEdges", (() => function(DD) {
        DD.edges().forEach((ED => {
          if (ED.v === ED.w) {
            let aD = DD.node(ED.v);
            aD.selfEdges || (aD.selfEdges = []), aD.selfEdges.push({
              e: ED,
              label: DD.edge(ED)
            }), DD.removeEdge(ED)
          }
        }))
      }(DD))), ED("    acyclic", (() => SE(DD, vD))), ED("    nestingGraph.run", (() => oE(DD))), ED("    rank", (() => BE(zD(DD)))), ED("    injectEdgeLabelProxies", (() => function(DD) {
        DD.edges().forEach((ED => {
          let aD = DD.edge(ED);
          if (aD.width && aD.height) {
            let aD = DD.node(ED.v),
              cD = {
                rank: (DD.node(ED.w).rank - aD.rank) / 2 + aD.rank,
                e: ED
              };
            iD(DD, "edge-proxy", cD, "_ep")
          }
        }))
      }(DD))), ED("    removeEmptyRanks", (() => function(DD) {
        let ED = DD.nodes().map((ED => DD.node(ED).rank)).filter((DD => void 0 !== DD)),
          aD = UD(Math.min, ED),
          cD = [];
        DD.nodes().forEach((ED => {
          let mD = DD.node(ED).rank - aD;
          cD[mD] || (cD[mD] = []), cD[mD].push(ED)
        }));
        let mD = 0,
          kD = DD.graph().nodeRankFactor;
        Array.from(cD).forEach(((ED, aD) => {
          void 0 === ED && aD % kD !== 0 ? --mD : void 0 !== ED && mD && ED.forEach((ED => DD.node(ED).rank += mD))
        }))
      }(DD))), ED("    nestingGraph.cleanup", (() => function(DD) {
        let ED = DD.graph();
        DD.removeNode(ED.nestingRoot), delete ED.nestingRoot, DD.edges().forEach((ED => {
          DD.edge(ED).nestingEdge && DD.removeEdge(ED)
        }))
      }(DD))), ED("    normalizeRanks", (() => function(DD) {
        let ED = DD.nodes().map((ED => {
            let aD = DD.node(ED).rank;
            return void 0 === aD ? Number.MAX_VALUE : aD
          })),
          aD = UD(Math.min, ED);
        DD.nodes().forEach((ED => {
          let cD = DD.node(ED);
          Object.hasOwn(cD, "rank") && (cD.rank -= aD)
        }))
      }(DD))), ED("    assignRankMinMax", (() => function(DD) {
        let ED = 0;
        DD.nodes().forEach((aD => {
          let cD = DD.node(aD);
          cD.borderTop && (cD.minRank = DD.node(cD.borderTop).rank, cD.maxRank = DD.node(cD.borderBottom).rank, ED = Math.max(ED, cD.maxRank))
        })), DD.graph().maxRank = ED
      }(DD))), ED("    removeEdgeLabelProxies", (() => function(DD) {
        DD.nodes().forEach((ED => {
          let aD = DD.node(ED);
          if ("edge-proxy" === aD.dummy) {
            let cD = aD;
            DD.edge(cD.e).labelRank = aD.rank, DD.removeNode(ED)
          }
        }))
      }(DD))), ED("    normalize.run", (() => CE(DD))), ED("    parentDummyChains", (() => XE(DD))), ED("    addBorderSegments", (() => xE(DD))), ED("    order", (() => aa(DD, aD, nD))), ED("    insertSelfEdges", (() => function(DD) {
        lD(DD).forEach((ED => {
          let aD = 0;
          ED.forEach(((ED, cD) => {
            let mD = DD.node(ED);
            "number" != typeof mD.rank && (mD.rank = 0), mD.order = cD + aD, (mD.selfEdges || []).forEach((ED => {
              iD(DD, "selfedge", {
                width: ED.label.width,
                height: ED.label.height,
                rank: mD.rank,
                order: cD + ++aD,
                e: ED.e,
                edgeLabel: ED.label
              }, "_se"), (!Array.isArray(ED.label.points) || 7 !== ED.label.points.length) && (ED.label.points = [{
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
            })), delete mD.selfEdges
          }))
        }))
      }(DD))), ED("    adjustCoordinateSystem", (() => function(DD) {
        var ED;
        let aD = null == (ED = DD.graph().rankdir) ? void 0 : ED.toLowerCase();
        ("lr" === aD || "rl" === aD) && fE(DD)
      }(DD))), ED("    position", (() => ua(DD, aD.corePath))), ED("    positionSelfEdges", (() => function(DD) {
        DD.nodes().forEach((ED => {
          let aD = DD.node(ED),
            cD = DD => "number" == typeof DD && isFinite(DD);
          if ("selfedge" === aD.dummy) {
            let mD = aD,
              kD = DD.node(mD.e.v),
              TD = cD(null == kD ? void 0 : kD.x) ? kD.x : 0,
              vD = cD(null == kD ? void 0 : kD.y) ? kD.y : 0,
              nD = cD(null == kD ? void 0 : kD.width) ? kD.width : 0,
              sD = cD(null == kD ? void 0 : kD.height) ? kD.height : 0,
              ID = cD(aD.x) ? aD.x : TD,
              uD = cD(aD.y) ? aD.y : vD,
              yD = nD / 2,
              SD = sD / 2;
            mD.edgeLabel.points = [{
              x: ID + yD,
              y: uD - SD
            }, {
              x: ID + yD,
              y: uD - SD
            }, {
              x: ID,
              y: uD
            }, {
              x: ID - yD,
              y: uD + SD
            }, {
              x: ID - yD,
              y: uD + SD
            }, {
              x: ID,
              y: uD
            }, {
              x: ID,
              y: uD
            }], mD.edgeLabel.x = ID, mD.edgeLabel.y = uD, DD.setEdge(mD.e, mD.edgeLabel), DD.removeNode(ED)
          } else aD && Array.isArray(aD.selfEdges) && aD.selfEdges.forEach((DD => {
            if (!Array.isArray(DD.label.points) || 7 !== DD.label.points.length) {
              let ED = cD(aD.x) ? aD.x : 0,
                mD = cD(aD.y) ? aD.y : 0,
                kD = (cD(aD.width) ? aD.width : 0) / 2,
                TD = (cD(aD.height) ? aD.height : 0) / 2;
              DD.label.points = [{
                x: ED + kD,
                y: mD - TD
              }, {
                x: ED + kD,
                y: mD - TD
              }, {
                x: ED,
                y: mD
              }, {
                x: ED - kD,
                y: mD + TD
              }, {
                x: ED - kD,
                y: mD + TD
              }, {
                x: ED,
                y: mD
              }, {
                x: ED,
                y: mD
              }]
            }
          }))
        }))
      }(DD)));
      let sD = JSON.parse(JSON.stringify(DD._nodes));
      return ED("    removeBorderNodes", (() => function(DD) {
        DD.nodes().forEach((ED => {
          if (DD.children(ED).length) {
            let aD = DD.node(ED),
              cD = DD.node(aD.borderTop),
              mD = DD.node(aD.borderBottom),
              kD = DD.node(aD.borderLeft[aD.borderLeft.length - 1]),
              TD = DD.node(aD.borderRight[aD.borderRight.length - 1]);
            aD.width = Math.abs(TD.x - kD.x), aD.height = Math.abs(mD.y - cD.y), aD.x = kD.x + aD.width / 2, aD.y = cD.y + aD.height / 2
          }
        })), DD.nodes().forEach((ED => {
          "border" === DD.node(ED).dummy && DD.removeNode(ED)
        }))
      }(DD))), ED("    normalize.undo", (() => function(DD) {
        DD.graph().dummyChains.forEach((ED => {
          let aD, cD = DD.node(ED),
            mD = cD.edgeLabel;
          for (DD.setEdge(cD.edgeObj, mD); cD.dummy;) aD = DD.successors(ED)[0], DD.removeNode(ED), mD.points.push({
            x: cD.x,
            y: cD.y
          }), "edge-label" === cD.dummy && (mD.x = cD.x, mD.y = cD.y, mD.width = cD.width, mD.height = cD.height), ED = aD, cD = DD.node(ED)
        }))
      }(DD))), ED("    fixupEdgeLabelCoords", (() => function(DD) {
        DD.edges().forEach((ED => {
          let aD = DD.edge(ED);
          if (Object.hasOwn(aD, "x")) switch (("l" === aD.labelpos || "r" === aD.labelpos) && (aD.width -= aD.labeloffset), aD.labelpos) {
            case "l":
              aD.x -= aD.width / 2 + aD.labeloffset;
              break;
            case "r":
              aD.x += aD.width / 2 + aD.labeloffset
          }
        }))
      }(DD))), ED("    undoCoordinateSystem", (() => zE(DD))), ED("    translateGraph", (() => function(DD) {
        let ED = Number.POSITIVE_INFINITY,
          aD = 0,
          cD = Number.POSITIVE_INFINITY,
          mD = 0,
          kD = DD.graph(),
          TD = kD.marginx || 0,
          vD = kD.marginy || 0;

        function nD(DD) {
          let kD = DD.x,
            TD = DD.y,
            vD = DD.width,
            nD = DD.height;
          ED = Math.min(ED, kD - vD / 2), aD = Math.max(aD, kD + vD / 2), cD = Math.min(cD, TD - nD / 2), mD = Math.max(mD, TD + nD / 2)
        }
        DD.nodes().forEach((ED => nD(DD.node(ED)))), DD.edges().forEach((ED => {
          let aD = DD.edge(ED);
          Object.hasOwn(aD, "x") && nD(aD)
        })), ED -= TD, cD -= vD, DD.nodes().forEach((aD => {
          let mD = DD.node(aD);
          mD.x -= ED, mD.y -= cD
        })), DD.edges().forEach((aD => {
          let mD = DD.edge(aD);
          mD.points.forEach((DD => {
            DD.x -= ED, DD.y -= cD
          })), Object.hasOwn(mD, "x") && (mD.x -= ED), Object.hasOwn(mD, "y") && (mD.y -= cD)
        })), kD.width = aD - ED + TD, kD.height = mD - cD + vD
      }(DD))), ED("    assignNodeIntersects", (() => function(DD) {
        DD.edges().forEach((ED => {
          if (ED.v === ED.w) return;
          let aD, cD, mD = DD.edge(ED),
            kD = DD.node(ED.v),
            TD = DD.node(ED.w);
          mD.points ? (aD = mD.points[0], cD = mD.points[mD.points.length - 1]) : (mD.points = [], aD = TD, cD = kD), mD.points.unshift(fD(kD, aD)), mD.points.push(fD(TD, cD))
        }))
      }(DD))), ED("    reversePoints", (() => function(DD) {
        DD.edges().forEach((ED => {
          let aD = DD.edge(ED);
          aD.reversed && aD.points.reverse()
        }))
      }(DD))), ED("    acyclic.undo", (() => function(DD) {
        DD.edges().forEach((ED => {
          let aD = DD.edge(ED);
          if (aD.reversed) {
            DD.removeEdge(ED);
            let cD = aD.forwardName;
            delete aD.reversed, delete aD.forwardName, DD.setEdge(ED.w, ED.v, aD, cD)
          }
        }))
      }(DD))), {
        graph: DD,
        rawNodes: sD
      }
    }

    function Va(DD, ED) {
      DD.nodes().forEach((aD => {
        let cD = DD.node(aD),
          mD = ED.node(aD);
        cD && (cD.x = mD.x, cD.y = mD.y, cD.order = mD.order, cD.rank = mD.rank, ED.children(aD).length && (cD.width = mD.width, cD.height = mD.height))
      })), DD.edges().forEach((aD => {
        let cD = DD.edge(aD),
          mD = ED.edge(aD);
        cD.points = mD.points, Object.hasOwn(mD, "x") && (cD.x = mD.x, cD.y = mD.y)
      })), DD.graph().width = ED.graph().width, DD.graph().height = ED.graph().height
    }
    var ea = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      ba = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      Wa = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      wa = ["width", "height", "rank"],
      Ma = {
        width: 0,
        height: 0
      },
      Aa = ["minlen", "weight", "width", "height", "labeloffset"],
      Pa = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      Na = ["labelpos"];

    function Ga(DD) {
      let ED = new xD({
          multigraph: !0,
          compound: !0
        }),
        aD = Ka(DD.graph());
      return ED.setGraph(Object.assign({}, ba, ta(aD, ea), EE(aD, Wa))), DD.nodes().forEach((aD => {
        let cD = ta(Ka(DD.node(aD)), wa);
        Object.keys(Ma).forEach((DD => {
          void 0 === cD[DD] && (cD[DD] = Ma[DD])
        })), ED.setNode(aD, cD);
        let mD = DD.parent(aD);
        void 0 !== mD && ED.setParent(aD, mD)
      })), DD.edges().forEach((aD => {
        let cD = Ka(DD.edge(aD));
        ED.setEdge(aD, Object.assign({}, Pa, ta(cD, Aa), EE(cD, Na)))
      })), ED
    }

    function ta(DD, ED) {
      return aE(EE(DD, ED), Number)
    }

    function Ka(DD) {
      let ED = {};
      return DD && Object.entries(DD).forEach((DD => {
        let [aD, cD] = DD;
        "string" == typeof aD && (aD = aD.toLowerCase()), ED[aD] = cD
      })), ED
    }

    function Ha(DD) {
      let ED = lD(DD),
        aD = new xD({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return DD.nodes().forEach((ED => {
        aD.setNode(ED, {
          label: ED
        }), aD.setParent(ED, "layer" + DD.node(ED).rank)
      })), DD.edges().forEach((DD => aD.setEdge(DD.v, DD.w, {}, DD.name))), ED.forEach(((DD, ED) => {
        let cD = "layer" + ED;
        aD.setNode(cD, {
          rank: "same"
        }), DD.reduce(((DD, ED) => (aD.setEdge(DD, ED, {
          style: "invis"
        }), ED)))
      })), aD
    }
    var Qa = {
        time: gD,
        notime: ZD
      },
      ra = {
        graphlib: kD,
        version: kE,
        layout: Sa,
        debug: Ha,
        util: {
          time: gD,
          notime: ZD
        }
      }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);