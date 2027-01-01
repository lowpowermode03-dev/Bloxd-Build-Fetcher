/*! For license information please see uvb2m.168.04a62ab1.chunk.js.LICENSE.txt */
export const id = 168;
export const ids = [168];
export const modules = {
  10375: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      Graph: () => sC,
      debug: () => XI,
      default: () => LI,
      graphlib: () => gC,
      layout: () => nI,
      util: () => mI,
      version: () => JF
    });
    var IC = Object.defineProperty,
      wC = (CC, FC, zC) => FC in CC ? IC(CC, FC, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: zC
      }) : CC[FC] = zC,
      cC = (CC, FC, zC) => wC(CC, "symbol" != typeof FC ? FC + "" : FC, zC),
      gC = {};
    ((CC, FC) => {
      for (var zC in FC) IC(CC, zC, {
        get: FC[zC],
        enumerable: !0
      })
    })(gC, {
      Graph: () => sC,
      alg: () => UC
    });
    var yC = Object.defineProperty,
      kC = (CC, FC) => {
        for (var zC in FC) yC(CC, zC, {
          get: FC[zC],
          enumerable: !0
        })
      },
      GC = class {
        constructor(CC) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, CC && (this._isDirected = !("directed" in CC) || CC.directed, this._isMultigraph = "multigraph" in CC && CC.multigraph, this._isCompound = "compound" in CC && CC.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(CC) {
          return this._label = CC, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(CC) {
          return this._defaultNodeLabelFn = "function" != typeof CC ? () => CC : CC, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((CC => 0 === Object.keys(this._in[CC]).length))
        }
        sinks() {
          return this.nodes().filter((CC => 0 === Object.keys(this._out[CC]).length))
        }
        setNodes(CC, FC) {
          return CC.forEach((CC => {
            void 0 !== FC ? this.setNode(CC, FC) : this.setNode(CC)
          })), this
        }
        setNode(CC, FC) {
          return CC in this._nodes ? (arguments.length > 1 && (this._nodes[CC] = FC), this) : (this._nodes[CC] = arguments.length > 1 ? FC : this._defaultNodeLabelFn(CC), this._isCompound && (this._parent[CC] = "\0", this._children[CC] = {}, this._children["\0"][CC] = !0), this._in[CC] = {}, this._preds[CC] = {}, this._out[CC] = {}, this._sucs[CC] = {}, ++this._nodeCount, this)
        }
        node(CC) {
          return this._nodes[CC]
        }
        hasNode(CC) {
          return CC in this._nodes
        }
        removeNode(CC) {
          if (CC in this._nodes) {
            let FC = CC => this.removeEdge(this._edgeObjs[CC]);
            delete this._nodes[CC], this._isCompound && (this._removeFromParentsChildList(CC), delete this._parent[CC], this.children(CC).forEach((CC => {
              this.setParent(CC)
            })), delete this._children[CC]), Object.keys(this._in[CC]).forEach(FC), delete this._in[CC], delete this._preds[CC], Object.keys(this._out[CC]).forEach(FC), delete this._out[CC], delete this._sucs[CC], --this._nodeCount
          }
          return this
        }
        setParent(CC, FC) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === FC) FC = "\0";
          else {
            for (let zC = FC += ""; void 0 !== zC; zC = this.parent(zC))
              if (zC === CC) throw new Error("Setting " + FC + " as parent of " + CC + " would create a cycle");
            this.setNode(FC)
          }
          return this.setNode(CC), this._removeFromParentsChildList(CC), this._parent[CC] = FC, this._children[FC][CC] = !0, this
        }
        parent(CC) {
          if (this._isCompound) {
            let FC = this._parent[CC];
            if ("\0" !== FC) return FC
          }
        }
        children() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let FC = this._children[CC];
            if (FC) return Object.keys(FC)
          } else {
            if ("\0" === CC) return this.nodes();
            if (this.hasNode(CC)) return []
          }
          return []
        }
        predecessors(CC) {
          let FC = this._preds[CC];
          if (FC) return Object.keys(FC)
        }
        successors(CC) {
          let FC = this._sucs[CC];
          if (FC) return Object.keys(FC)
        }
        neighbors(CC) {
          let FC = this.predecessors(CC);
          if (FC) {
            let zC = new Set(FC),
              IC = this.successors(CC);
            if (IC)
              for (let CC of IC) zC.add(CC);
            return Array.from(zC.values())
          }
        }
        isLeaf(CC) {
          var FC;
          let zC;
          return zC = this.isDirected() ? this.successors(CC) : this.neighbors(CC), 0 === (null != (FC = null == zC ? void 0 : zC.length) ? FC : 0)
        }
        filterNodes(CC) {
          let FC = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          FC.setGraph(this.graph()), Object.entries(this._nodes).forEach((zC => {
            let [IC, wC] = zC;
            CC(IC) && FC.setNode(IC, wC)
          })), Object.values(this._edgeObjs).forEach((CC => {
            FC.hasNode(CC.v) && FC.hasNode(CC.w) && FC.setEdge(CC, this.edge(CC))
          }));
          let zC = {},
            IC = CC => {
              let wC = this.parent(CC);
              return !wC || FC.hasNode(wC) ? (zC[CC] = wC, wC) : wC in zC ? zC[wC] : IC(wC)
            };
          return this._isCompound && FC.nodes().forEach((CC => FC.setParent(CC, IC(CC)))), FC
        }
        setDefaultEdgeLabel(CC) {
          return this._defaultEdgeLabelFn = "function" != typeof CC ? () => CC : CC, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(CC, FC) {
          return CC.reduce(((CC, zC) => (void 0 !== FC ? this.setEdge(CC, zC, FC) : this.setEdge(CC, zC), zC))), this
        }
        setEdge(CC, FC, zC, IC) {
          let wC, cC, gC, yC, kC = !1;
          "object" == typeof CC && null !== CC && "v" in CC ? (wC = CC.v, cC = CC.w, gC = CC.name, 2 === arguments.length && (yC = FC, kC = !0)) : (wC = CC, cC = FC, gC = IC, arguments.length > 2 && (yC = zC, kC = !0)), wC = "" + wC, cC = "" + cC, void 0 !== gC && (gC = "" + gC);
          let GC = nC(this._isDirected, wC, cC, gC);
          if (GC in this._edgeLabels) return kC && (this._edgeLabels[GC] = yC), this;
          if (void 0 !== gC && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(wC), this.setNode(cC), this._edgeLabels[GC] = kC ? yC : this._defaultEdgeLabelFn(wC, cC, gC);
          let pC = MC(this._isDirected, wC, cC, gC);
          return wC = pC.v, cC = pC.w, Object.freeze(pC), this._edgeObjs[GC] = pC, vC(this._preds[cC], wC), vC(this._sucs[wC], cC), this._in[cC][GC] = pC, this._out[wC][GC] = pC, this._edgeCount++, this
        }
        edge(CC, FC, zC) {
          let IC = 1 === arguments.length ? NC(this._isDirected, CC) : nC(this._isDirected, CC, FC, zC);
          return this._edgeLabels[IC]
        }
        edgeAsObj(CC, FC, zC) {
          let IC = 1 === arguments.length ? this.edge(CC) : this.edge(CC, FC, zC);
          return "object" != typeof IC || null === IC ? {
            label: IC
          } : IC
        }
        hasEdge(CC, FC, zC) {
          return (1 === arguments.length ? NC(this._isDirected, CC) : nC(this._isDirected, CC, FC, zC)) in this._edgeLabels
        }
        removeEdge(CC, FC, zC) {
          let IC = 1 === arguments.length ? NC(this._isDirected, CC) : nC(this._isDirected, CC, FC, zC),
            wC = this._edgeObjs[IC];
          if (wC) {
            let CC = wC.v,
              FC = wC.w;
            delete this._edgeLabels[IC], delete this._edgeObjs[IC], pC(this._preds[FC], CC), pC(this._sucs[CC], FC), delete this._in[FC][IC], delete this._out[CC][IC], this._edgeCount--
          }
          return this
        }
        inEdges(CC, FC) {
          return this.isDirected() ? this.filterEdges(this._in[CC], CC, FC) : this.nodeEdges(CC, FC)
        }
        outEdges(CC, FC) {
          return this.isDirected() ? this.filterEdges(this._out[CC], CC, FC) : this.nodeEdges(CC, FC)
        }
        nodeEdges(CC, FC) {
          if (CC in this._nodes) return this.filterEdges({
            ...this._in[CC],
            ...this._out[CC]
          }, CC, FC)
        }
        _removeFromParentsChildList(CC) {
          delete this._children[this._parent[CC]][CC]
        }
        filterEdges(CC, FC, zC) {
          if (!CC) return;
          let IC = Object.values(CC);
          return zC ? IC.filter((CC => CC.v === FC && CC.w === zC || CC.v === zC && CC.w === FC)) : IC
        }
      };

    function vC(CC, FC) {
      CC[FC] ? CC[FC]++ : CC[FC] = 1
    }

    function pC(CC, FC) {
      void 0 !== CC[FC] && !--CC[FC] && delete CC[FC]
    }

    function nC(CC, FC, zC, IC) {
      let wC = "" + FC,
        cC = "" + zC;
      if (!CC && wC > cC) {
        let CC = wC;
        wC = cC, cC = CC
      }
      return wC + "\x01" + cC + "\x01" + (void 0 === IC ? "\0" : IC)
    }

    function MC(CC, FC, zC, IC) {
      let wC = "" + FC,
        cC = "" + zC;
      if (!CC && wC > cC) {
        let CC = wC;
        wC = cC, cC = CC
      }
      let gC = {
        v: wC,
        w: cC
      };
      return IC && (gC.name = IC), gC
    }

    function NC(CC, FC) {
      return nC(CC, FC.v, FC.w, FC.name)
    }

    function iC(CC) {
      let FC = {
          options: {
            directed: CC.isDirected(),
            multigraph: CC.isMultigraph(),
            compound: CC.isCompound()
          },
          nodes: tC(CC),
          edges: JC(CC)
        },
        zC = CC.graph();
      return void 0 !== zC && (FC.value = structuredClone(zC)), FC
    }

    function tC(CC) {
      return CC.nodes().map((FC => {
        let zC = CC.node(FC),
          IC = CC.parent(FC),
          wC = {
            v: FC
          };
        return void 0 !== zC && (wC.value = zC), void 0 !== IC && (wC.parent = IC), wC
      }))
    }

    function JC(CC) {
      return CC.edges().map((FC => {
        let zC = CC.edge(FC),
          IC = {
            v: FC.v,
            w: FC.w
          };
        return void 0 !== FC.name && (IC.name = FC.name), void 0 !== zC && (IC.value = zC), IC
      }))
    }

    function fC(CC) {
      let FC = new GC(CC.options);
      return void 0 !== CC.value && FC.setGraph(CC.value), CC.nodes.forEach((CC => {
        FC.setNode(CC.v, CC.value), CC.parent && FC.setParent(CC.v, CC.parent)
      })), CC.edges.forEach((CC => {
        FC.setEdge({
          v: CC.v,
          w: CC.w,
          name: CC.name
        }, CC.value)
      })), FC
    }
    kC({}, {
      read: () => fC,
      write: () => iC
    });
    var UC = {};
    kC(UC, {
      CycleException: () => uC,
      bellmanFord: () => PC,
      components: () => VC,
      dijkstra: () => RC,
      dijkstraAll: () => bC,
      findCycles: () => ZC,
      floydWarshall: () => QC,
      isAcyclic: () => dC,
      postorder: () => XC,
      preorder: () => mC,
      prim: () => LC,
      shortestPaths: () => lC,
      tarjan: () => xC,
      topsort: () => qC
    });
    var SC = () => 1;

    function PC(CC, FC, zC, IC) {
      return WC(CC, String(FC), zC || SC, IC || function(FC) {
        var zC;
        return null != (zC = CC.outEdges(FC)) ? zC : []
      })
    }

    function WC(CC, FC, zC, IC) {
      let wC, cC = {},
        gC = 0,
        yC = CC.nodes(),
        kC = function(CC) {
          let FC = cC[CC.v],
            IC = cC[CC.w];
          if (!FC || !IC) return;
          let gC = zC(CC);
          FC.distance + gC < IC.distance && (cC[CC.w] = {
            distance: FC.distance + gC,
            predecessor: CC.v
          }, wC = !0)
        },
        GC = function() {
          yC.forEach((function(CC) {
            IC(CC).forEach((function(FC) {
              let zC = FC.v === CC ? FC.v : FC.w,
                IC = zC === FC.v ? FC.w : FC.v;
              kC({
                v: zC,
                w: IC
              })
            }))
          }))
        };
      yC.forEach((function(CC) {
        let zC = CC === FC ? 0 : Number.POSITIVE_INFINITY;
        cC[CC] = {
          distance: zC,
          predecessor: ""
        }
      }));
      let vC = yC.length;
      for (let pC = 1; pC < vC && (wC = !1, gC++, GC(), wC); pC++);
      if (gC === vC - 1 && (wC = !1, GC(), wC)) throw new Error("The graph contains a negative weight cycle");
      return cC
    }

    function VC(CC) {
      let FC, zC = {},
        IC = [];

      function wC(IC) {
        var cC, gC;
        IC in zC || (zC[IC] = !0, FC.push(IC), null == (cC = CC.successors(IC)) || cC.forEach(wC), null == (gC = CC.predecessors(IC)) || gC.forEach(wC))
      }
      return CC.nodes().forEach((function(CC) {
        FC = [], wC(CC), FC.length && IC.push(FC)
      })), IC
    }
    var aC = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((CC => CC.key))
        }
        has(CC) {
          return CC in this._keyIndices
        }
        priority(CC) {
          let FC = this._keyIndices[CC];
          if (void 0 !== FC) return this._arr[FC].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(CC, FC) {
          let zC = this._keyIndices,
            IC = String(CC);
          if (!(IC in zC)) {
            let CC = this._arr,
              wC = CC.length;
            return zC[IC] = wC, CC.push({
              key: IC,
              priority: FC
            }), this._decrease(wC), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let CC = this._arr.pop();
          return delete this._keyIndices[CC.key], this._heapify(0), CC.key
        }
        decrease(CC, FC) {
          let zC = this._keyIndices[CC];
          if (void 0 === zC) throw new Error(`Key not found: ${CC}`);
          let IC = this._arr[zC].priority;
          if (FC > IC) throw new Error(`New priority is greater than current priority. Key: ${CC} Old: ${IC} New: ${FC}`);
          this._arr[zC].priority = FC, this._decrease(zC)
        }
        _heapify(CC) {
          let FC = this._arr,
            zC = 2 * CC,
            IC = zC + 1,
            wC = CC;
          zC < FC.length && (wC = FC[zC].priority < FC[wC].priority ? zC : wC, IC < FC.length && (wC = FC[IC].priority < FC[wC].priority ? IC : wC), wC !== CC && (this._swap(CC, wC), this._heapify(wC)))
        }
        _decrease(CC) {
          let FC, zC = this._arr,
            IC = zC[CC].priority;
          for (; 0 !== CC && (FC = CC >> 1, !(zC[FC].priority < IC));) this._swap(CC, FC), CC = FC
        }
        _swap(CC, FC) {
          let zC = this._arr,
            IC = this._keyIndices,
            wC = zC[CC],
            cC = zC[FC];
          zC[CC] = cC, zC[FC] = wC, IC[cC.key] = CC, IC[wC.key] = FC
        }
      },
      HC = () => 1;

    function RC(CC, FC, zC, IC) {
      return OC(CC, String(FC), zC || HC, IC || function(FC) {
        var zC;
        return null != (zC = CC.outEdges(FC)) ? zC : []
      })
    }

    function OC(CC, FC, zC, IC) {
      let wC, cC, gC = {},
        yC = new aC,
        kC = function(CC) {
          let FC = CC.v !== wC ? CC.v : CC.w,
            IC = gC[FC];
          if (!IC) return;
          let kC = zC(CC),
            GC = cC.distance + kC;
          if (kC < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + CC + " Weight: " + kC);
          GC < IC.distance && (IC.distance = GC, IC.predecessor = wC, yC.decrease(FC, GC))
        };
      for (CC.nodes().forEach((function(CC) {
          let zC = CC === FC ? 0 : Number.POSITIVE_INFINITY;
          gC[CC] = {
            distance: zC,
            predecessor: ""
          }, yC.add(CC, zC)
        })); yC.size() > 0;) {
        wC = yC.removeMin();
        let CC = gC[wC];
        if (!CC || CC.distance === Number.POSITIVE_INFINITY) break;
        cC = CC, IC(wC).forEach(kC)
      }
      return gC
    }

    function bC(CC, FC, zC) {
      return CC.nodes().reduce((function(IC, wC) {
        return IC[wC] = RC(CC, wC, FC, zC), IC
      }), {})
    }

    function xC(CC) {
      let FC = 0,
        zC = [],
        IC = {},
        wC = [];

      function cC(gC) {
        var yC;
        let kC = IC[gC] = {
          onStack: !0,
          lowlink: FC,
          index: FC++
        };
        if (zC.push(gC), null == (yC = CC.successors(gC)) || yC.forEach((function(CC) {
            if (CC in IC) {
              let FC = IC[CC];
              null != FC && FC.onStack && (kC.lowlink = Math.min(kC.lowlink, FC.index))
            } else {
              cC(CC);
              let FC = IC[CC];
              FC && (kC.lowlink = Math.min(kC.lowlink, FC.lowlink))
            }
          })), kC.lowlink === kC.index) {
          let CC, FC = [];
          do {
            CC = zC.pop();
            let wC = IC[CC];
            wC && (wC.onStack = !1), FC.push(CC)
          } while (gC !== CC);
          wC.push(FC)
        }
      }
      return CC.nodes().forEach((function(CC) {
        CC in IC || cC(CC)
      })), wC
    }

    function ZC(CC) {
      return xC(CC).filter((function(FC) {
        var zC;
        let IC = FC[0];
        return !!IC && (FC.length > 1 || 1 === FC.length && (null != (zC = CC.outEdges(IC, IC)) ? zC : []).length > 0)
      }))
    }
    var EC = () => 1;

    function QC(CC, FC, zC) {
      return DC(CC, FC || EC, zC || function(FC) {
        var zC;
        return null != (zC = CC.outEdges(FC)) ? zC : []
      })
    }

    function DC(CC, FC, zC) {
      let IC = {},
        wC = CC.nodes();
      return wC.forEach((function(CC) {
        let cC = {};
        IC[CC] = cC, cC[CC] = {
          distance: 0,
          predecessor: ""
        }, wC.forEach((function(FC) {
          CC !== FC && (cC[FC] = {
            distance: Number.POSITIVE_INFINITY,
            predecessor: ""
          })
        })), zC(CC).forEach((function(zC) {
          let IC = zC.v === CC ? zC.w : zC.v,
            wC = FC(zC);
          cC[IC] = {
            distance: wC,
            predecessor: CC
          }
        }))
      })), wC.forEach((function(CC) {
        let FC = IC[CC];
        FC && wC.forEach((function(zC) {
          let cC = IC[zC];
          cC && wC.forEach((function(zC) {
            let IC = cC[CC],
              wC = FC[zC],
              gC = cC[zC];
            if (IC && wC && gC) {
              let CC = IC.distance + wC.distance;
              CC < gC.distance && (gC.distance = CC, gC.predecessor = wC.predecessor)
            }
          }))
        }))
      })), IC
    }
    var uC = class extends Error {
      constructor(CC) {
        super(CC), this.name = "CycleException"
      }
    };

    function qC(CC) {
      let FC = {},
        zC = {},
        IC = [];
      if (CC.sinks().forEach((function wC(cC) {
          var gC;
          if (cC in zC) throw new uC;
          cC in FC || (zC[cC] = !0, FC[cC] = !0, null == (gC = CC.predecessors(cC)) || gC.forEach(wC), delete zC[cC], IC.push(cC))
        })), Object.keys(FC).length !== CC.nodeCount()) throw new uC;
      return IC
    }

    function dC(CC) {
      try {
        qC(CC)
      } catch (FC) {
        if (FC instanceof uC) return !1;
        throw FC
      }
      return !0
    }

    function hC(CC, FC, zC, IC, wC) {
      Array.isArray(FC) || (FC = [FC]);
      let cC = FC => {
          var zC;
          return null != (zC = CC.isDirected() ? CC.successors(FC) : CC.neighbors(FC)) ? zC : []
        },
        gC = {};
      return FC.forEach((function(FC) {
        if (!CC.hasNode(FC)) throw new Error("Graph does not have node: " + FC);
        wC = TC(CC, FC, "post" === zC, gC, cC, IC, wC)
      })), wC
    }

    function TC(CC, FC, zC, IC, wC, cC, gC) {
      return FC in IC || (IC[FC] = !0, zC || (gC = cC(gC, FC)), wC(FC).forEach((function(FC) {
        gC = TC(CC, FC, zC, IC, wC, cC, gC)
      })), zC && (gC = cC(gC, FC))), gC
    }

    function BC(CC, FC, zC) {
      return hC(CC, FC, zC, (function(CC, FC) {
        return CC.push(FC), CC
      }), [])
    }

    function XC(CC, FC) {
      return BC(CC, FC, "post")
    }

    function mC(CC, FC) {
      return BC(CC, FC, "pre")
    }

    function LC(CC, FC) {
      var zC;
      let IC, wC = new GC,
        cC = {},
        gC = new aC;

      function yC(CC) {
        let zC = CC.v === IC ? CC.w : CC.v,
          wC = gC.priority(zC);
        if (void 0 !== wC) {
          let yC = FC(CC);
          yC < wC && (cC[zC] = IC, gC.decrease(zC, yC))
        }
      }
      if (0 === CC.nodeCount()) return wC;
      CC.nodes().forEach((function(CC) {
        gC.add(CC, Number.POSITIVE_INFINITY), wC.setNode(CC)
      }));
      let kC = CC.nodes()[0];
      void 0 !== kC && gC.decrease(kC, 0);
      let vC = !1;
      for (; gC.size() > 0;) {
        if (IC = gC.removeMin(), IC in cC) wC.setEdge(IC, cC[IC]);
        else {
          if (vC) throw new Error("Input graph is not connected: " + CC);
          vC = !0
        }
        null == (zC = CC.nodeEdges(IC)) || zC.forEach(yC)
      }
      return wC
    }

    function lC(CC, FC, zC, IC) {
      return eC(CC, FC, zC, null != IC ? IC : FC => {
        var zC;
        return null != (zC = CC.outEdges(FC)) ? zC : []
      })
    }

    function eC(CC, FC, zC, IC) {
      if (void 0 === zC) return RC(CC, FC, zC, IC);
      let wC = !1,
        cC = CC.nodes();
      for (let gC = 0; gC < cC.length; gC++) {
        let yC = cC[gC];
        if (void 0 === yC) continue;
        let kC = IC(yC);
        for (let CC = 0; CC < kC.length; CC++) {
          let FC = kC[CC];
          if (!FC) continue;
          let IC = FC.v === yC ? FC.v : FC.w;
          zC({
            v: IC,
            w: IC === FC.v ? FC.w : FC.v
          }) < 0 && (wC = !0)
        }
        if (wC) return PC(CC, FC, zC, IC)
      }
      return RC(CC, FC, zC, IC)
    }
    var sC = GC;

    function jC(CC, FC, zC, IC) {
      let wC = IC;
      for (; CC.hasNode(wC);) wC = vF(IC);
      return zC.dummy = FC, CC.setNode(wC, zC), wC
    }

    function KC(CC) {
      let FC = (new sC).setGraph(CC.graph());
      return CC.nodes().forEach((zC => FC.setNode(zC, CC.node(zC)))), CC.edges().forEach((zC => {
        let IC = FC.edge(zC.v, zC.w) || {
            weight: 0,
            minlen: 1
          },
          wC = CC.edge(zC);
        FC.setEdge(zC.v, zC.w, {
          weight: IC.weight + wC.weight,
          minlen: Math.max(IC.minlen, wC.minlen)
        })
      })), FC
    }

    function YC(CC) {
      let FC = new sC({
        multigraph: CC.isMultigraph()
      }).setGraph(CC.graph());
      return CC.nodes().forEach((zC => {
        CC.children(zC).length || FC.setNode(zC, CC.node(zC))
      })), CC.edges().forEach((zC => {
        FC.setEdge(zC, CC.edge(zC))
      })), FC
    }

    function rC(CC, FC) {
      let zC, IC, wC = CC.x,
        cC = CC.y,
        gC = FC.x - wC,
        yC = FC.y - cC,
        kC = CC.width / 2,
        GC = CC.height / 2;
      if (!gC && !yC) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(yC) * kC > Math.abs(gC) * GC ? (yC < 0 && (GC = -GC), zC = GC * gC / yC, IC = GC) : (gC < 0 && (kC = -kC), zC = kC, IC = kC * yC / gC), {
        x: wC + zC,
        y: cC + IC
      }
    }

    function AC(CC) {
      let FC = pF(cF(CC) + 1).map((() => []));
      return CC.nodes().forEach((zC => {
        let IC = CC.node(zC),
          wC = IC.rank;
        void 0 !== wC && (FC[wC] || (FC[wC] = []), FC[wC][IC.order] = zC)
      })), FC
    }

    function oC(CC) {
      let FC = CC.nodes().map((FC => {
          let zC = CC.node(FC).rank;
          return void 0 === zC ? Number.MAX_VALUE : zC
        })),
        zC = wF(Math.min, FC);
      CC.nodes().forEach((FC => {
        let IC = CC.node(FC);
        Object.hasOwn(IC, "rank") && (IC.rank -= zC)
      }))
    }

    function CF(CC) {
      let FC = CC.nodes().map((FC => CC.node(FC).rank)).filter((CC => void 0 !== CC)),
        zC = wF(Math.min, FC),
        IC = [];
      CC.nodes().forEach((FC => {
        let wC = CC.node(FC).rank - zC;
        IC[wC] || (IC[wC] = []), IC[wC].push(FC)
      }));
      let wC = 0,
        cC = CC.graph().nodeRankFactor;
      Array.from(IC).forEach(((FC, zC) => {
        void 0 === FC && zC % cC !== 0 ? --wC : void 0 !== FC && wC && FC.forEach((FC => CC.node(FC).rank += wC))
      }))
    }

    function FF(CC, FC, zC, IC) {
      let wC = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (wC.rank = zC, wC.order = IC), jC(CC, "border", wC, FC)
    }

    function zF(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IF,
        zC = [];
      for (let IC = 0; IC < CC.length; IC += FC) {
        let wC = CC.slice(IC, IC + FC);
        zC.push(wC)
      }
      return zC
    }
    var IF = 65535;

    function wF(CC, FC) {
      if (FC.length > IF) {
        let zC = zF(FC);
        return CC(...zC.map((FC => CC(...FC))))
      }
      return CC(...FC)
    }

    function cF(CC) {
      let FC = CC.nodes().map((FC => {
        let zC = CC.node(FC).rank;
        return void 0 === zC ? Number.MIN_VALUE : zC
      }));
      return wF(Math.max, FC)
    }

    function gF(CC, FC) {
      let zC = {
        lhs: [],
        rhs: []
      };
      return CC.forEach((CC => {
        FC(CC) ? zC.lhs.push(CC) : zC.rhs.push(CC)
      })), zC
    }

    function yF(CC, FC) {
      let zC = Date.now();
      try {
        return FC()
      } finally {
        console.log(CC + " time: " + (Date.now() - zC) + "ms")
      }
    }

    function kF(CC, FC) {
      return FC()
    }
    var GF = 0;

    function vF(CC) {
      return CC + "" + ++GF
    }

    function pF(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == FC && (FC = CC, CC = 0);
      let IC = CC => CC < FC;
      zC < 0 && (IC = CC => FC < CC);
      let wC = [];
      for (let cC = CC; IC(cC); cC += zC) wC.push(cC);
      return wC
    }

    function nF(CC, FC) {
      let zC = {};
      for (let IC of FC) void 0 !== CC[IC] && (zC[IC] = CC[IC]);
      return zC
    }

    function MF(CC, FC) {
      let zC;
      return zC = "string" == typeof FC ? CC => CC[FC] : FC, Object.entries(CC).reduce(((CC, FC) => {
        let [IC, wC] = FC;
        return CC[IC] = zC(wC, IC), CC
      }), {})
    }

    function NF(CC, FC) {
      return CC.reduce(((CC, zC, IC) => (CC[zC] = FC[IC], CC)), {})
    }
    var iF = "\0";

    function tF(CC, FC, zC) {
      var IC, wC, cC, gC, yC, kC;
      if (!(CC && FC && zC && "edge" === FC.dummy && "edge" === zC.dummy && FC.edgeObj && zC.edgeObj && CC[FC.edgeObj.v] && CC[zC.edgeObj.v] && CC[FC.edgeObj.w] && CC[zC.edgeObj.w])) return 0;
      let GC = !0;
      FC.edgeObj.w === zC.edgeObj.w && (GC = !1);
      let vC = GC ? null != (wC = null == (IC = CC[FC.edgeObj.v]) ? void 0 : IC.rank) ? wC : NaN : null != (gC = null == (cC = CC[FC.edgeObj.w]) ? void 0 : cC.rank) ? gC : NaN,
        pC = Object.entries(CC).find((CC => {
          var zC, IC;
          return (null == (zC = CC[1].edgeObj) ? void 0 : zC.v) === FC.edgeObj.v && (null == (IC = CC[1].edgeObj) ? void 0 : IC.w) === FC.edgeObj.w && CC[1].rank === vC
        })),
        nC = Object.entries(CC).find((CC => {
          var FC, IC;
          return (null == (FC = CC[1].edgeObj) ? void 0 : FC.v) === zC.edgeObj.v && (null == (IC = CC[1].edgeObj) ? void 0 : IC.w) === zC.edgeObj.w && CC[1].rank === vC
        }));
      if (!pC || !nC) return 0;
      let MC = null != (yC = pC[1].order) ? yC : NaN,
        NC = null != (kC = nC[1].order) ? kC : NaN;
      return isNaN(MC - NC) ? 0 : MC - NC
    }
    var JF = "3.1.1";

    function fF(CC) {
      CC._prev._next = CC._next, CC._next._prev = CC._prev, delete CC._next, delete CC._prev
    }

    function UF(CC, FC) {
      if ("_next" !== CC && "_prev" !== CC) return FC
    }
    var SF = class {
        constructor() {
          cC(this, "_sentinel");
          let CC = {};
          CC._next = CC._prev = CC, this._sentinel = CC
        }
        dequeue() {
          let CC = this._sentinel,
            FC = CC._prev;
          if (FC !== CC) return fF(FC), FC
        }
        enqueue(CC) {
          let FC = this._sentinel;
          CC._prev && CC._next && fF(CC), CC._next = FC._next, FC._next._prev = CC, FC._next = CC, CC._prev = FC
        }
        toString() {
          let CC = [],
            FC = this._sentinel,
            zC = FC._prev;
          for (; zC !== FC;) CC.push(JSON.stringify(zC, UF)), zC = zC._prev;
          return "[" + CC.join(", ") + "]"
        }
      },
      PF = () => 1;

    function WF(CC, FC) {
      if (CC.nodeCount() <= 1) return [];
      let zC = HF(CC, FC || PF);
      return VF(zC.graph, zC.buckets, zC.zeroIdx).flatMap((FC => CC.outEdges(FC.v, FC.w) || []))
    }

    function VF(CC, FC, zC) {
      var IC;
      let wC, cC = [],
        gC = FC[FC.length - 1],
        yC = FC[0];
      for (; CC.nodeCount();) {
        for (; wC = yC.dequeue();) aF(CC, FC, zC, wC);
        for (; wC = gC.dequeue();) aF(CC, FC, zC, wC);
        if (CC.nodeCount())
          for (let gC = FC.length - 2; gC > 0; --gC)
            if (wC = null == (IC = FC[gC]) ? void 0 : IC.dequeue(), wC) {
              cC = cC.concat(aF(CC, FC, zC, wC, !0) || []);
              break
            }
      }
      return cC
    }

    function aF(CC, FC, zC, IC, wC) {
      let cC = [],
        gC = wC ? cC : void 0;
      return (CC.inEdges(IC.v) || []).forEach((IC => {
        let gC = CC.edge(IC),
          yC = CC.node(IC.v);
        wC && cC.push({
          v: IC.v,
          w: IC.w
        }), yC.out -= gC, RF(FC, zC, yC)
      })), (CC.outEdges(IC.v) || []).forEach((IC => {
        let wC = CC.edge(IC),
          cC = IC.w,
          gC = CC.node(cC);
        gC.in -= wC, RF(FC, zC, gC)
      })), CC.removeNode(IC.v), gC
    }

    function HF(CC, FC) {
      let zC = new sC,
        IC = 0,
        wC = 0;
      CC.nodes().forEach((CC => {
        zC.setNode(CC, {
          v: CC,
          in: 0,
          out: 0
        })
      })), CC.edges().forEach((CC => {
        let cC = zC.edge(CC.v, CC.w) || 0,
          gC = FC(CC),
          yC = cC + gC;
        zC.setEdge(CC.v, CC.w, yC);
        let kC = zC.node(CC.v),
          GC = zC.node(CC.w);
        wC = Math.max(wC, kC.out += gC), IC = Math.max(IC, GC.in += gC)
      }));
      let cC = OF(wC + IC + 3).map((() => new SF)),
        gC = IC + 1;
      return zC.nodes().forEach((CC => {
        RF(cC, gC, zC.node(CC))
      })), {
        graph: zC,
        buckets: cC,
        zeroIdx: gC
      }
    }

    function RF(CC, FC, zC) {
      var IC, wC, cC;
      zC.out ? zC.in ? null == (cC = CC[zC.out - zC.in + FC]) || cC.enqueue(zC) : null == (wC = CC[CC.length - 1]) || wC.enqueue(zC) : null == (IC = CC[0]) || IC.enqueue(zC)
    }

    function OF(CC) {
      let FC = [];
      for (let zC = 0; zC < CC; zC++) FC.push(zC);
      return FC
    }

    function bF(CC, FC) {
      var zC;
      ("greedy" === CC.graph().acyclicer ? WF(CC, (zC = CC, CC => zC.edge(CC).weight)) : xF(CC, null != FC ? FC : null)).forEach((FC => {
        let zC = CC.edge(FC);
        CC.removeEdge(FC), zC.forwardName = FC.name, zC.reversed = !0, CC.setEdge(FC.w, FC.v, zC, vF("rev"))
      }))
    }

    function xF(CC, FC) {
      let zC = [],
        IC = {},
        wC = {};
      let cC = function FC(cC) {
        Object.hasOwn(wC, cC) || (wC[cC] = !0, IC[cC] = !0, CC.outEdges(cC).forEach((CC => {
          Object.hasOwn(IC, CC.w) ? zC.push(CC) : FC(CC.w)
        })), delete IC[cC])
      };
      return FC && "function" == typeof FC.node && (cC = function cC(gC) {
        var yC;
        Object.hasOwn(wC, gC) || (wC[gC] = !0, IC[gC] = !0, null == (yC = CC.outEdges(gC)) || yC.forEach((wC => {
          var yC, kC;
          Object.hasOwn(IC, wC.w) || (null == (yC = FC.node(gC)) ? void 0 : yC.rank) > (null == (kC = FC.node(wC.w)) ? void 0 : kC.rank) && EF(CC, wC.w, wC) ? zC.push(wC) : cC(wC.w)
        })), delete IC[gC])
      }), CC.sources().forEach(cC), CC.nodes().forEach(cC), zC
    }

    function ZF(CC) {
      CC.edges().forEach((FC => {
        let zC = CC.edge(FC);
        if (zC.reversed) {
          CC.removeEdge(FC);
          let IC = zC.forwardName;
          delete zC.reversed, delete zC.forwardName, CC.setEdge(FC.w, FC.v, zC, IC)
        }
      }))
    }

    function EF(CC, FC, zC) {
      let IC = new Set;
      return function FC(wC) {
        var cC;
        if (CC.sources().includes(wC)) return !0;
        IC.add(wC);
        for (let gC of null != (cC = CC.inEdges(wC)) ? cC : [])
          if ((gC.v !== zC.v || gC.w !== zC.w) && !IC.has(gC.v) && FC(gC.v)) return !0;
        return !1
      }(FC)
    }

    function QF(CC) {
      CC.graph().dummyChains = [], CC.edges().forEach((FC => DF(CC, FC)))
    }

    function DF(CC, FC) {
      let zC, IC, wC, cC = FC.v,
        gC = CC.node(cC).rank,
        yC = FC.w,
        kC = CC.node(yC).rank,
        GC = FC.name,
        vC = CC.edge(FC),
        pC = vC.labelRank;
      if (kC !== gC + 1) {
        for (CC.removeEdge(FC), wC = 0, ++gC; gC < kC; ++wC, ++gC) vC.points = [], IC = {
          width: 0,
          height: 0,
          edgeLabel: vC,
          edgeObj: FC,
          rank: gC
        }, zC = jC(CC, "edge", IC, "_d"), gC === pC && (IC.width = vC.width, IC.height = vC.height, IC.dummy = "edge-label", IC.labelpos = vC.labelpos), CC.setEdge(cC, zC, {
          weight: vC.weight
        }, GC), 0 === wC && CC.graph().dummyChains.push(zC), cC = zC;
        CC.setEdge(cC, yC, {
          weight: vC.weight
        }, GC)
      }
    }

    function uF(CC) {
      CC.graph().dummyChains.forEach((FC => {
        let zC, IC = CC.node(FC),
          wC = IC.edgeLabel;
        for (CC.setEdge(IC.edgeObj, wC); IC.dummy;) zC = CC.successors(FC)[0], CC.removeNode(FC), wC.points.push({
          x: IC.x,
          y: IC.y
        }), "edge-label" === IC.dummy && (wC.x = IC.x, wC.y = IC.y, wC.width = IC.width, wC.height = IC.height), FC = zC, IC = CC.node(FC)
      }))
    }

    function qF(CC) {
      let FC = {};
      CC.sources().forEach((function zC(IC) {
        let wC = CC.node(IC);
        if (Object.hasOwn(FC, IC)) return wC.rank;
        FC[IC] = !0;
        let cC = CC.outEdges(IC),
          gC = cC ? cC.map((FC => null == FC ? Number.POSITIVE_INFINITY : zC(FC.w) - CC.edge(FC).minlen)) : [],
          yC = wF(Math.min, gC);
        return yC === Number.POSITIVE_INFINITY && (yC = 0), wC.rank = yC
      }))
    }

    function dF(CC, FC) {
      return CC.node(FC.w).rank - CC.node(FC.v).rank - CC.edge(FC).minlen
    }
    var hF = function(CC) {
      let FC = new sC({
          directed: !1
        }),
        zC = CC.nodes();
      if (0 === zC.length) throw new Error("Graph must have at least one node");
      let IC, wC, cC = zC[0],
        gC = CC.nodeCount();
      for (FC.setNode(cC, {}); TF(FC, CC) < gC && (IC = BF(FC, CC), IC);) wC = FC.hasNode(IC.v) ? dF(CC, IC) : -dF(CC, IC), XF(FC, CC, wC);
      return FC
    };

    function TF(CC, FC) {
      return CC.nodes().forEach((function zC(IC) {
        let wC = FC.nodeEdges(IC);
        wC && wC.forEach((wC => {
          let cC = wC.v,
            gC = IC === cC ? wC.w : cC;
          !CC.hasNode(gC) && !dF(FC, wC) && (CC.setNode(gC, {}), CC.setEdge(IC, gC, {}), zC(gC))
        }))
      })), CC.nodeCount()
    }

    function BF(CC, FC) {
      return FC.edges().reduce(((zC, IC) => {
        let wC = Number.POSITIVE_INFINITY;
        return CC.hasNode(IC.v) !== CC.hasNode(IC.w) && (wC = dF(FC, IC)), wC < zC[0] ? [wC, IC] : zC
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function XF(CC, FC, zC) {
      CC.nodes().forEach((CC => FC.node(CC).rank += zC))
    }
    var {
      preorder: mF,
      postorder: LF
    } = UC, lF = eF;

    function eF(CC) {
      qF(CC = KC(CC));
      let FC, zC, IC = hF(CC);
      for (YF(IC), sF(IC, CC); FC = AF(IC);) zC = oF(IC, CC, FC), Cz(IC, CC, FC, zC)
    }

    function sF(CC, FC) {
      let zC = LF(CC, CC.nodes());
      zC = zC.slice(0, zC.length - 1), zC.forEach((zC => jF(CC, FC, zC)))
    }

    function jF(CC, FC, zC) {
      let IC = CC.node(zC).parent;
      CC.edge(zC, IC).cutvalue = KF(CC, FC, zC)
    }

    function KF(CC, FC, zC) {
      let IC = CC.node(zC).parent,
        wC = !0,
        cC = FC.edge(zC, IC),
        gC = 0;
      cC || (wC = !1, cC = FC.edge(IC, zC)), gC = cC.weight;
      let yC = FC.nodeEdges(zC);
      return yC && yC.forEach((cC => {
        let yC = cC.v === zC,
          kC = yC ? cC.w : cC.v;
        if (kC !== IC) {
          let IC = yC === wC,
            GC = FC.edge(cC).weight;
          if (gC += IC ? GC : -GC, zz(CC, zC, kC)) {
            let FC = CC.edge(zC, kC).cutvalue;
            gC += IC ? -FC : FC
          }
        }
      })), gC
    }

    function YF(CC, FC) {
      arguments.length < 2 && (FC = CC.nodes()[0]), rF(CC, {}, 1, FC)
    }

    function rF(CC, FC, zC, IC, wC) {
      let cC = zC,
        gC = CC.node(IC);
      FC[IC] = !0;
      let yC = CC.neighbors(IC);
      return yC && yC.forEach((wC => {
        Object.hasOwn(FC, wC) || (zC = rF(CC, FC, zC, wC, IC))
      })), gC.low = cC, gC.lim = zC++, wC ? gC.parent = wC : delete gC.parent, zC
    }

    function AF(CC) {
      return CC.edges().find((FC => CC.edge(FC).cutvalue < 0))
    }

    function oF(CC, FC, zC) {
      let IC = zC.v,
        wC = zC.w;
      FC.hasEdge(IC, wC) || (IC = zC.w, wC = zC.v);
      let cC = CC.node(IC),
        gC = CC.node(wC),
        yC = cC,
        kC = !1;
      return cC.lim > gC.lim && (yC = gC, kC = !0), FC.edges().filter((FC => kC === Iz(CC, CC.node(FC.v), yC) && kC !== Iz(CC, CC.node(FC.w), yC))).reduce(((CC, zC) => dF(FC, zC) < dF(FC, CC) ? zC : CC))
    }

    function Cz(CC, FC, zC, IC) {
      let wC = zC.v,
        cC = zC.w;
      CC.removeEdge(wC, cC), CC.setEdge(IC.v, IC.w, {}), YF(CC), sF(CC, FC), Fz(CC, FC)
    }

    function Fz(CC, FC) {
      let zC = CC.nodes().find((FC => !CC.node(FC).parent));
      if (!zC) return;
      let IC = mF(CC, [zC]);
      IC = IC.slice(1), IC.forEach((zC => {
        let IC = CC.node(zC).parent,
          wC = FC.edge(zC, IC),
          cC = !1;
        wC || (wC = FC.edge(IC, zC), cC = !0), FC.node(zC).rank = FC.node(IC).rank + (cC ? wC.minlen : -wC.minlen)
      }))
    }

    function zz(CC, FC, zC) {
      return CC.hasEdge(FC, zC)
    }

    function Iz(CC, FC, zC) {
      return zC.low <= FC.lim && FC.lim <= zC.lim
    }
    eF.initLowLimValues = YF, eF.initCutValues = sF, eF.calcCutValue = KF, eF.leaveEdge = AF, eF.enterEdge = oF, eF.exchangeEdges = Cz;
    var wz = function(CC) {
      let FC = CC.graph().ranker;
      if ("function" == typeof FC) return FC(CC);
      switch (FC) {
        case "network-simplex":
        default:
          yz(CC);
          break;
        case "tight-tree":
          gz(CC);
          break;
        case "longest-path":
          cz(CC);
        case "none":
      }
    };
    var cz = qF;

    function gz(CC) {
      qF(CC), hF(CC)
    }

    function yz(CC) {
      lF(CC)
    }
    var kz = function(CC) {
      let FC = vz(CC),
        zC = CC.graph();
      if (!Array.isArray(zC.dummyChains)) return;
      zC.dummyChains.forEach((zC => {
        let IC = CC.node(zC),
          wC = IC.edgeObj,
          cC = Gz(CC, FC, wC.v, wC.w),
          gC = cC.path,
          yC = cC.lca,
          kC = 0,
          GC = gC[kC],
          vC = !0;
        for (; zC !== wC.w;) {
          if (IC = CC.node(zC), vC) {
            for (;
              (GC = gC[kC]) !== yC && CC.node(GC).maxRank < IC.rank;) kC++;
            GC === yC && (vC = !1)
          }
          if (!vC) {
            for (; kC < gC.length - 1 && CC.node(gC[kC + 1]).minRank <= IC.rank;) kC++;
            GC = gC[kC]
          }
          void 0 !== GC && CC.setParent(zC, GC), zC = CC.successors(zC)[0]
        }
      }))
    };

    function Gz(CC, FC, zC, IC) {
      let wC, cC = [],
        gC = [],
        yC = Math.min(FC[zC].low, FC[IC].low),
        kC = Math.max(FC[zC].lim, FC[IC].lim);
      wC = zC;
      do {
        wC = CC.parent(wC), cC.push(wC)
      } while (wC && (FC[wC].low > yC || kC > FC[wC].lim));
      let GC = wC,
        vC = IC;
      for (;
        (vC = CC.parent(vC)) !== GC;) gC.push(vC);
      return {
        path: cC.concat(gC.reverse()),
        lca: GC
      }
    }

    function vz(CC) {
      let FC = {},
        zC = 0;
      return CC.children(iF).forEach((function IC(wC) {
        let cC = zC;
        CC.children(wC).forEach(IC), FC[wC] = {
          low: cC,
          lim: zC++
        }
      })), FC
    }

    function pz(CC) {
      let FC = jC(CC, "root", {}, "_root"),
        zC = Mz(CC),
        IC = Object.values(zC),
        wC = wF(Math.max, IC) - 1,
        cC = 2 * wC + 1;
      CC.graph().nestingRoot = FC, CC.edges().forEach((FC => CC.edge(FC).minlen *= cC));
      let gC = Nz(CC) + 1;
      CC.children(iF).forEach((IC => {
        nz(CC, FC, cC, gC, wC, zC, IC)
      })), CC.graph().nodeRankFactor = cC
    }

    function nz(CC, FC, zC, IC, wC, cC, gC) {
      var yC;
      let kC = CC.children(gC);
      if (!kC.length) return void(gC !== FC && CC.setEdge(FC, gC, {
        weight: 0,
        minlen: zC
      }));
      let GC = FF(CC, "_bt"),
        vC = FF(CC, "_bb"),
        pC = CC.node(gC);
      CC.setParent(GC, gC), pC.borderTop = GC, CC.setParent(vC, gC), pC.borderBottom = vC, kC.forEach((yC => {
        var kC;
        nz(CC, FC, zC, IC, wC, cC, yC);
        let pC = CC.node(yC),
          nC = pC.borderTop ? pC.borderTop : yC,
          MC = pC.borderBottom ? pC.borderBottom : yC,
          NC = pC.borderTop ? IC : 2 * IC,
          iC = nC !== MC ? 1 : wC - (null != (kC = cC[gC]) ? kC : 0) + 1;
        CC.setEdge(GC, nC, {
          weight: NC,
          minlen: iC,
          nestingEdge: !0
        }), CC.setEdge(MC, vC, {
          weight: NC,
          minlen: iC,
          nestingEdge: !0
        })
      })), CC.parent(gC) || CC.setEdge(FC, GC, {
        weight: 0,
        minlen: wC + (null != (yC = cC[gC]) ? yC : 0)
      })
    }

    function Mz(CC) {
      let FC = {};

      function zC(IC, wC) {
        let cC = CC.children(IC);
        cC && cC.length && cC.forEach((CC => zC(CC, wC + 1))), FC[IC] = wC
      }
      return CC.children(iF).forEach((CC => zC(CC, 1))), FC
    }

    function Nz(CC) {
      return CC.edges().reduce(((FC, zC) => FC + CC.edge(zC).weight), 0)
    }

    function iz(CC) {
      let FC = CC.graph();
      CC.removeNode(FC.nestingRoot), delete FC.nestingRoot, CC.edges().forEach((FC => {
        CC.edge(FC).nestingEdge && CC.removeEdge(FC)
      }))
    }
    var tz = function(CC) {
      CC.children(iF).forEach((function FC(zC) {
        let IC = CC.children(zC),
          wC = CC.node(zC);
        if (IC.length && IC.forEach(FC), wC && Object.hasOwn(wC, "minRank")) {
          wC.borderLeft = [], wC.borderRight = [];
          for (let FC = wC.minRank, IC = wC.maxRank + 1; FC < IC; ++FC) Jz(CC, "borderLeft", "_bl", zC, wC, FC), Jz(CC, "borderRight", "_br", zC, wC, FC)
        }
      }))
    };

    function Jz(CC, FC, zC, IC, wC, cC) {
      let gC = {
          width: 0,
          height: 0,
          rank: cC,
          borderType: FC
        },
        yC = wC[FC][cC - 1],
        kC = jC(CC, "border", gC, zC);
      wC[FC][cC] = kC, CC.setParent(kC, IC), yC && CC.setEdge(yC, kC, {
        weight: 1
      })
    }

    function fz(CC) {
      var FC;
      let zC = null == (FC = CC.graph().rankdir) ? void 0 : FC.toLowerCase();
      ("lr" === zC || "rl" === zC) && Sz(CC)
    }

    function Uz(CC) {
      var FC;
      let zC = null == (FC = CC.graph().rankdir) ? void 0 : FC.toLowerCase();
      ("bt" === zC || "rl" === zC) && Wz(CC), ("lr" === zC || "rl" === zC) && (az(CC), Sz(CC))
    }

    function Sz(CC) {
      CC.nodes().forEach((FC => Pz(CC.node(FC)))), CC.edges().forEach((FC => Pz(CC.edge(FC))))
    }

    function Pz(CC) {
      let FC = CC.width;
      CC.width = CC.height, CC.height = FC
    }

    function Wz(CC) {
      CC.nodes().forEach((FC => Vz(CC.node(FC)))), CC.edges().forEach((FC => {
        var zC;
        let IC = CC.edge(FC);
        null == (zC = IC.points) || zC.forEach(Vz), Object.hasOwn(IC, "y") && Vz(IC)
      }))
    }

    function Vz(CC) {
      CC.y = -CC.y
    }

    function az(CC) {
      CC.nodes().forEach((FC => Hz(CC.node(FC)))), CC.edges().forEach((FC => {
        var zC;
        let IC = CC.edge(FC);
        null == (zC = IC.points) || zC.forEach(Hz), Object.hasOwn(IC, "x") && Hz(IC)
      }))
    }

    function Hz(CC) {
      let FC = CC.x;
      CC.x = CC.y, CC.y = FC
    }

    function Rz(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        zC = {},
        IC = CC.nodes().filter((FC => !CC.children(FC).length)),
        wC = IC.map((FC => CC.node(FC).rank)),
        cC = pF(wF(Math.max, wC) + 1).map((() => []));

      function gC(zC, IC) {
        let wC = CC.node(zC),
          cC = CC.node(IC);
        return tF(FC, wC, cC)
      }
      return IC.sort(((FC, zC) => CC.node(FC).rank - CC.node(zC).rank)).forEach((function FC(IC) {
        if (zC[IC]) return;
        zC[IC] = !0;
        let wC = CC.node(IC);
        cC[wC.rank].push(IC);
        let yC = CC.successors(IC);
        yC && [...yC].sort(((CC, FC) => gC(CC, FC))).forEach(FC)
      })), cC
    }

    function Oz(CC, FC) {
      let zC = 0;
      for (let IC = 1; IC < FC.length; ++IC) zC += bz(CC, FC[IC - 1], FC[IC]);
      return zC
    }

    function bz(CC, FC, zC) {
      let IC = NF(zC, zC.map(((CC, FC) => FC))),
        wC = FC.flatMap((FC => {
          let zC = CC.outEdges(FC);
          return zC ? zC.map((FC => ({
            pos: IC[FC.w],
            weight: CC.edge(FC).weight
          }))).sort(((CC, FC) => CC.pos - FC.pos)) : []
        })),
        cC = 1;
      for (; cC < zC.length;) cC <<= 1;
      let gC = 2 * cC - 1;
      cC -= 1;
      let yC = new Array(gC).fill(0),
        kC = 0;
      return wC.forEach((CC => {
        let FC = CC.pos + cC;
        yC[FC] += CC.weight;
        let zC = 0;
        for (; FC > 0;) FC % 2 && (zC += yC[FC + 1]), FC = FC - 1 >> 1, yC[FC] += CC.weight;
        kC += CC.weight * zC
      })), kC
    }

    function xz(CC) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((FC => {
        let zC = CC.inEdges(FC);
        if (!zC || !zC.length) return {
          v: FC
        };
        {
          let IC = zC.reduce(((FC, zC) => {
            let IC = CC.edge(zC),
              wC = CC.node(zC.v);
            return {
              sum: FC.sum + IC.weight * wC.order,
              weight: FC.weight + IC.weight
            }
          }), {
            sum: 0,
            weight: 0
          });
          return {
            v: FC,
            barycenter: IC.sum / IC.weight,
            weight: IC.weight
          }
        }
      }))
    }

    function Zz(CC, FC) {
      let zC = {};
      return CC.forEach(((CC, FC) => {
        let IC = {
          indegree: 0,
          in: [],
          out: [],
          vs: [CC.v],
          i: FC
        };
        void 0 !== CC.barycenter && (IC.barycenter = CC.barycenter, IC.weight = CC.weight), zC[CC.v] = IC
      })), FC.edges().forEach((CC => {
        let FC = zC[CC.v],
          IC = zC[CC.w];
        void 0 !== FC && void 0 !== IC && (IC.indegree++, FC.out.push(IC))
      })), Ez(Object.values(zC).filter((CC => !CC.indegree)))
    }

    function Ez(CC) {
      let FC = [];

      function zC(CC) {
        return FC => {
          FC.merged || (void 0 === FC.barycenter || void 0 === CC.barycenter || FC.barycenter >= CC.barycenter) && Qz(CC, FC)
        }
      }

      function IC(FC) {
        return zC => {
          zC.in.push(FC), 0 === --zC.indegree && CC.push(zC)
        }
      }
      for (; CC.length;) {
        let wC = CC.pop();
        FC.push(wC), wC.in.reverse().forEach(zC(wC)), wC.out.forEach(IC(wC))
      }
      return FC.filter((CC => !CC.merged)).map((CC => nF(CC, ["vs", "i", "barycenter", "weight"])))
    }

    function Qz(CC, FC) {
      let zC = 0,
        IC = 0;
      CC.weight && (zC += CC.barycenter * CC.weight, IC += CC.weight), FC.weight && (zC += FC.barycenter * FC.weight, IC += FC.weight), CC.vs = FC.vs.concat(CC.vs), CC.barycenter = zC / IC, CC.weight = IC, CC.i = Math.min(FC.i, CC.i), FC.merged = !0
    }

    function Dz(CC, FC, zC, IC, wC) {
      let cC = {},
        gC = null,
        yC = null,
        kC = wC;
      "boolean" == typeof FC ? (kC = FC, cC = {}) : FC && (cC = FC, gC = null != zC ? zC : null, yC = null != IC ? IC : null);
      let GC = gF(CC, (CC => Object.hasOwn(CC, "barycenter"))),
        vC = GC.lhs,
        pC = GC.rhs.sort(((CC, FC) => FC.i - CC.i)),
        nC = [],
        MC = 0,
        NC = 0,
        iC = 0;
      vC.sort(qz(yC, gC, !!kC));
      for (let [JC, fC] of Object.entries(cC)) {
        let CC = vC.findIndex((CC => CC.vs[0] === JC));
        vC.splice(CC + 1, 0, fC)
      }
      iC = uz(nC, pC, iC), vC.forEach((CC => {
        iC += CC.vs.length, nC.push(CC.vs), MC += CC.barycenter * CC.weight, NC += CC.weight, iC = uz(nC, pC, iC)
      }));
      let tC = {
        vs: nC.flat(1)
      };
      return NC && (tC.barycenter = MC / NC, tC.weight = NC), tC
    }

    function uz(CC, FC, zC) {
      let IC;
      for (; FC.length && (IC = FC[FC.length - 1]).i <= zC;) FC.pop(), CC.push(IC.vs), zC++;
      return zC
    }

    function qz(CC, FC, zC) {
      return (IC, wC) => {
        if (IC.barycenter < wC.barycenter) return -1;
        if (IC.barycenter > wC.barycenter) return 1;
        if (CC && ("string" == typeof IC.vs[0] || "string" == typeof wC.vs[0])) {
          let zC = CC.node(IC.vs[0]),
            cC = CC.node(wC.vs[0]),
            gC = tF(FC, zC, cC);
          if (0 !== gC) return gC
        }
        return zC ? wC.i - IC.i : IC.i - wC.i
      }
    }

    function dz(CC, FC, zC, IC, wC) {
      var cC, gC, yC, kC, GC, vC, pC, nC, MC, NC, iC;
      let tC = null,
        JC = wC;
      "boolean" == typeof IC ? (JC = IC, tC = null) : void 0 !== IC && (tC = IC);
      let fC = CC.children(FC),
        UC = CC.node(FC),
        SC = UC ? UC.borderLeft : void 0,
        PC = UC ? UC.borderRight : void 0,
        WC = {};
      SC && (fC = fC.filter((CC => CC !== SC && CC !== PC)));
      let VC = xz(CC, fC);
      VC.forEach((FC => {
        if (CC.children(FC.v).length) {
          let {
            result: IC
          } = dz(CC, FC.v, zC, tC, JC);
          WC[FC.v] = IC, Object.hasOwn(IC, "barycenter") && Tz(FC, IC)
        }
      }));
      let aC = Zz(VC, zC);
      hz(aC, WC);
      let HC = {},
        RC = !1;
      for (let bC = 0; bC < aC.length; bC++)
        for (let FC = bC + 1; FC < aC.length; FC++)
          if (aC[bC] && aC[FC] && null != (cC = aC[bC]) && cC.barycenter && null != (gC = aC[FC]) && gC.barycenter && (null == (yC = aC[bC]) ? void 0 : yC.barycenter) === aC[FC].barycenter) {
            let zC = null != (GC = null == (kC = aC[bC]) ? void 0 : kC.vs[0]) ? GC : "",
              IC = null != (pC = null == (vC = aC[FC]) ? void 0 : vC.vs[0]) ? pC : "",
              wC = CC.node(zC),
              cC = CC.node(IC);
            if ("edge" === wC.dummy && "edge" === cC.dummy && (null == (nC = wC.edgeObj) ? void 0 : nC.v) === (null == (MC = cC.edgeObj) ? void 0 : MC.v) && (null == (NC = wC.edgeObj) ? void 0 : NC.w) === (null == (iC = cC.edgeObj) ? void 0 : iC.w)) {
              if (wC.edgeLabel.reversed) {
                HC[IC] = aC[bC], aC.splice(bC, 1), bC--;
                break
              }
              HC[zC] = aC[FC], aC.splice(FC, 1), FC--
            } else RC = !0
          } let OC = Dz(aC, HC, tC, CC, JC);
      if (SC && PC) {
        OC.vs = [SC, OC.vs, PC].flat(1);
        let FC = CC.predecessors(SC);
        if (FC && FC.length) {
          let zC = CC.node(FC[0]),
            IC = CC.predecessors(PC),
            wC = CC.node(IC[0]);
          Object.hasOwn(OC, "barycenter") || (OC.barycenter = 0, OC.weight = 0), OC.barycenter = (OC.barycenter * OC.weight + zC.order + wC.order) / (OC.weight + 2), OC.weight += 2
        }
      }
      return Object.defineProperty(OC, "result", {
        value: OC,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(OC, "usedBias", {
        value: RC,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), OC
    }

    function hz(CC, FC) {
      CC.forEach((CC => {
        CC.vs = CC.vs.flatMap((CC => FC[CC] ? FC[CC].vs : CC))
      }))
    }

    function Tz(CC, FC) {
      void 0 !== CC.barycenter ? (CC.barycenter = (CC.barycenter * CC.weight + FC.barycenter * FC.weight) / (CC.weight + FC.weight), CC.weight += FC.weight) : (CC.barycenter = FC.barycenter, CC.weight = FC.weight)
    }

    function Bz(CC, FC, zC, IC) {
      IC || (IC = CC.nodes());
      let wC = Xz(CC),
        cC = new sC({
          compound: !0
        }).setGraph({
          root: wC
        }).setDefaultNodeLabel((FC => CC.node(FC)));
      return IC.forEach((IC => {
        let gC = CC.node(IC),
          yC = CC.parent(IC);
        if (gC.rank === FC || gC.minRank <= FC && FC <= gC.maxRank) {
          cC.setNode(IC), cC.setParent(IC, yC || wC);
          let kC = CC[zC](IC);
          kC && kC.forEach((FC => {
            let zC = FC.v === IC ? FC.w : FC.v,
              wC = cC.edge(zC, IC),
              gC = void 0 !== wC ? wC.weight : 0;
            cC.setEdge(zC, IC, {
              weight: CC.edge(FC).weight + gC
            })
          })), Object.hasOwn(gC, "minRank") && cC.setNode(IC, {
            borderLeft: gC.borderLeft[FC],
            borderRight: gC.borderRight[FC]
          })
        }
      })), cC
    }

    function Xz(CC) {
      let FC;
      for (; CC.hasNode(FC = vF("_root")););
      return FC
    }

    function mz(CC, FC, zC) {
      let IC, wC = {};
      zC.forEach((zC => {
        let cC, gC, yC = CC.parent(zC);
        for (; yC;) {
          if (cC = CC.parent(yC), cC ? (gC = wC[cC], wC[cC] = yC) : (gC = IC, IC = yC), gC && gC !== yC) return void FC.setEdge(gC, yC);
          yC = cC
        }
      }))
    }

    function Lz(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof FC.customOrder) return void FC.customOrder(CC, Lz);
      let IC = cF(CC),
        wC = lz(CC, pF(1, IC + 1), "inEdges"),
        cC = lz(CC, pF(IC - 1, -1, -1), "outEdges"),
        gC = Rz(CC, zC);
      if (sz(CC, gC), FC.disableOptimalOrderHeuristic) return;
      let yC, kC = Number.POSITIVE_INFINITY,
        GC = FC.constraints || [];
      for (let vC = 0, pC = 0; pC < 4; ++vC, ++pC) {
        ez(vC % 2 ? wC : cC, vC % 4 >= 2, GC, zC), gC = AC(CC);
        let FC = Oz(CC, gC);
        FC < kC ? (pC = 0, yC = Object.assign({}, gC), kC = FC) : FC === kC && (yC = structuredClone(gC))
      }
      sz(CC, yC)
    }

    function lz(CC, FC, zC) {
      let IC = new Map,
        wC = (CC, FC) => {
          IC.has(CC) || IC.set(CC, []), IC.get(CC).push(FC)
        };
      for (let cC of CC.nodes()) {
        let FC = CC.node(cC);
        if ("number" == typeof FC.rank && wC(FC.rank, cC), "number" == typeof FC.minRank && "number" == typeof FC.maxRank)
          for (let CC = FC.minRank; CC <= FC.maxRank; CC++) CC !== FC.rank && wC(CC, cC)
      }
      return FC.map((function(FC) {
        return Bz(CC, FC, zC, IC.get(FC) || [])
      }))
    }

    function ez(CC, FC, zC, IC) {
      let wC = !0,
        cC = new sC;
      CC.forEach((function(CC) {
        zC.forEach((CC => cC.setEdge(CC.left, CC.right)));
        let gC = CC.graph().root,
          {
            result: yC,
            usedBias: kC
          } = dz(CC, gC, cC, IC, wC);
        FC && kC && (wC = !wC), yC.vs.forEach(((FC, zC) => CC.node(FC).order = zC)), mz(CC, cC, yC.vs)
      }))
    }

    function sz(CC, FC) {
      Object.values(FC).forEach((FC => FC.forEach(((FC, zC) => CC.node(FC).order = zC))))
    }

    function jz(CC, FC) {
      let zC = {};
      return FC.length && FC.reduce((function(FC, IC) {
        let wC = 0,
          cC = 0,
          gC = FC.length,
          yC = IC[IC.length - 1];
        return IC.forEach(((FC, kC) => {
          let GC = Yz(CC, FC),
            vC = GC ? CC.node(GC).order : gC;
          (GC || FC === yC) && (IC.slice(cC, kC + 1).forEach((FC => {
            let IC = CC.predecessors(FC);
            IC && IC.forEach((IC => {
              let cC = CC.node(IC),
                gC = cC.order;
              (gC < wC || vC < gC) && (!cC.dummy || !CC.node(FC).dummy) && rz(zC, IC, FC)
            }))
          })), cC = kC + 1, wC = vC)
        })), IC
      })), zC
    }

    function Kz(CC, FC) {
      let zC = {};

      function IC(FC, IC, wC, cC, gC) {
        pF(IC, wC).forEach((IC => {
          let wC = FC[IC];
          if (void 0 !== wC && CC.node(wC).dummy) {
            let FC = CC.predecessors(wC);
            FC && FC.forEach((FC => {
              if (void 0 === FC) return;
              let IC = CC.node(FC);
              IC.dummy && (IC.order < cC || IC.order > gC) && rz(zC, FC, wC)
            }))
          }
        }))
      }
      return FC.length && FC.reduce((function(FC, zC) {
        let wC = -1,
          cC = -1,
          gC = 0;
        return zC.forEach(((yC, kC) => {
          if ("border" === CC.node(yC).dummy) {
            let FC = CC.predecessors(yC);
            if (FC && FC.length) {
              let yC = FC[0];
              if (void 0 === yC) return;
              cC = CC.node(yC).order, IC(zC, gC, kC, wC, cC), gC = kC, wC = cC
            }
          }
          IC(zC, gC, zC.length, cC, FC.length)
        })), zC
      })), zC
    }

    function Yz(CC, FC) {
      if (CC.node(FC).dummy) {
        let zC = CC.predecessors(FC);
        if (zC) return zC.find((FC => CC.node(FC).dummy))
      }
    }

    function rz(CC, FC, zC) {
      if (FC > zC) {
        let CC = FC;
        FC = zC, zC = CC
      }
      let IC = CC[FC];
      IC || (CC[FC] = IC = {}), IC[zC] = !0
    }

    function Az(CC, FC, zC) {
      if (FC > zC) {
        let CC = FC;
        FC = zC, zC = CC
      }
      let IC = CC[FC];
      return void 0 !== IC && Object.hasOwn(IC, zC)
    }

    function oz(CC, FC, zC, IC, wC) {
      let cC = {},
        gC = {},
        yC = {};
      return FC.forEach((CC => {
        CC.forEach(((CC, FC) => {
          cC[CC] = CC, gC[CC] = CC, yC[CC] = FC
        }))
      })), FC.forEach((FC => {
        let kC = -1,
          GC = -1,
          vC = !1,
          pC = FC,
          nC = FC.findIndex((FC => (null == wC ? void 0 : wC.includes(FC)) || kI(FC, CC, wC)));
        nC > 0 && (pC = [FC[nC], ...FC.slice(0, nC), ...FC.slice(nC + 1)], vC = !0), pC.forEach((FC => {
          var pC;
          let nC = IC(FC);
          if (nC && nC.length) {
            null != wC && wC.includes(FC) && (nC = nC.filter((FC => kI(FC, CC, wC))));
            let IC = nC.sort(((CC, FC) => {
                let zC = yC[CC],
                  IC = yC[FC];
                return (void 0 !== zC ? zC : 0) - (void 0 !== IC ? IC : 0)
              })),
              MC = (IC.length - 1) / 2;
            for (let CC = Math.floor(MC), wC = Math.ceil(MC); CC <= wC; ++CC) {
              let wC = IC[CC];
              if (void 0 === wC) continue;
              let nC = yC[wC];
              if (void 0 !== nC && gC[FC] === FC && kC < nC && yC[wC] !== GC && !Az(zC, FC, wC)) {
                let CC = cC[wC];
                void 0 !== CC && (gC[wC] = FC, gC[FC] = cC[FC] = CC, kC = nC, vC && (kC = -1, GC = null != (pC = yC[wC]) ? pC : -1, vC = !1))
              }
            }
          }
        }))
      })), {
        root: cC,
        align: gC
      }
    }

    function CI(CC, FC, zC, IC) {
      let wC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        cC = {},
        gC = FI(CC, FC, zC, wC),
        yC = wC ? "borderLeft" : "borderRight";

      function kC(CC, FC) {
        let zC = gC.nodes().slice(),
          IC = {},
          wC = zC.pop();
        for (; wC;) {
          if (IC[wC]) CC(wC);
          else {
            IC[wC] = !0, zC.push(wC);
            for (let CC of FC(wC)) zC.push(CC)
          }
          wC = zC.pop()
        }
      }
      return kC((function(CC) {
        let FC = gC.inEdges(CC);
        cC[CC] = FC ? FC.reduce(((CC, FC) => {
          var zC;
          let IC = null != (zC = cC[FC.v]) ? zC : 0,
            wC = gC.edge(FC);
          return Math.max(CC, IC + (void 0 !== wC ? wC : 0))
        }), 0) : 0
      }), (function(CC) {
        return gC.predecessors(CC) || []
      })), kC((function(FC) {
        let zC = gC.outEdges(FC),
          IC = Number.POSITIVE_INFINITY;
        zC && (IC = zC.reduce(((CC, FC) => {
          let zC = cC[FC.w],
            IC = gC.edge(FC);
          return Math.min(CC, (void 0 !== zC ? zC : 0) - (void 0 !== IC ? IC : 0))
        }), Number.POSITIVE_INFINITY));
        let wC = CC.node(FC);
        IC !== Number.POSITIVE_INFINITY && wC.borderType !== yC && (cC[FC] = Math.max(void 0 !== cC[FC] ? cC[FC] : 0, IC))
      }), (function(CC) {
        return gC.successors(CC) || []
      })), Object.keys(IC).forEach((CC => {
        var FC;
        let IC = zC[CC];
        void 0 !== IC && (cC[CC] = null != (FC = cC[IC]) ? FC : 0)
      })), cC
    }

    function FI(CC, FC, zC, IC) {
      let wC = new sC,
        cC = CC.graph(),
        gC = gI(cC.nodesep, cC.edgesep, IC);
      return FC.forEach((FC => {
        let IC;
        FC.forEach((FC => {
          let cC = zC[FC];
          if (void 0 !== cC) {
            if (wC.setNode(cC), void 0 !== IC) {
              let yC = zC[IC];
              if (void 0 !== yC) {
                let zC = wC.edge(yC, cC);
                wC.setEdge(yC, cC, Math.max(gC(CC, FC, IC), zC || 0))
              }
            }
            IC = FC
          }
        }))
      })), wC
    }

    function zI(CC, FC) {
      return Object.values(FC).reduce(((FC, zC) => {
        let IC = Number.NEGATIVE_INFINITY,
          wC = Number.POSITIVE_INFINITY;
        Object.entries(zC).forEach((FC => {
          let [zC, cC] = FC, gC = yI(CC, zC) / 2;
          IC = Math.max(cC + gC, IC), wC = Math.min(cC - gC, wC)
        }));
        let cC = IC - wC;
        return cC < FC[0] && (FC = [cC, zC]), FC
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function II(CC, FC) {
      let zC = Object.values(FC),
        IC = wF(Math.min, zC),
        wC = wF(Math.max, zC);
      ["u", "d"].forEach((zC => {
        ["l", "r"].forEach((cC => {
          let gC = zC + cC,
            yC = CC[gC];
          if (!yC || yC === FC) return;
          let kC = Object.values(yC),
            GC = IC - wF(Math.min, kC);
          "l" !== cC && (GC = wC - wF(Math.max, kC)), GC && (CC[gC] = MF(yC, (CC => CC + GC)))
        }))
      }))
    }

    function wI(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
        zC = CC.ul;
      return zC ? MF(zC, ((zC, IC) => {
        var wC, cC;
        if (FC) {
          let zC = FC.toLowerCase(),
            wC = CC[zC];
          if (wC && void 0 !== wC[IC]) return wC[IC]
        }
        let gC = Object.values(CC).map((CC => {
          let FC = CC[IC];
          return void 0 !== FC ? FC : 0
        })).sort(((CC, FC) => CC - FC));
        return ((null != (wC = gC[1]) ? wC : 0) + (null != (cC = gC[2]) ? cC : 0)) / 2
      })) : {}
    }

    function cI(CC, FC) {
      let zC, IC = AC(CC),
        wC = Object.assign(jz(CC, IC), Kz(CC, IC)),
        cC = {};
      ["u", "d"].forEach((gC => {
        zC = "u" === gC ? IC : Object.values(IC).reverse(), ["l", "r"].forEach((IC => {
          "r" === IC && (zC = zC.map((CC => Object.values(CC).reverse())));
          let yC = oz(CC, zC, wC, (FC => ("u" === gC ? CC.predecessors(FC) : CC.successors(FC)) || []), FC),
            kC = CI(CC, zC, yC.root, yC.align, "r" === IC);
          "r" === IC && (kC = MF(kC, (CC => -CC))), cC[gC + IC] = kC
        }))
      }));
      let gC = zI(CC, cC);
      return II(cC, gC), wI(cC, CC.graph().align)
    }

    function gI(CC, FC, zC) {
      return (IC, wC, cC) => {
        let gC, yC = IC.node(wC),
          kC = IC.node(cC),
          GC = 0;
        if (GC += yC.width / 2, Object.hasOwn(yC, "labelpos")) switch (yC.labelpos.toLowerCase()) {
          case "l":
            gC = -yC.width / 2;
            break;
          case "r":
            gC = yC.width / 2
        }
        if (gC && (GC += zC ? gC : -gC), gC = void 0, GC += (yC.dummy ? FC : CC) / 2, GC += (kC.dummy ? FC : CC) / 2, GC += kC.width / 2, Object.hasOwn(kC, "labelpos")) switch (kC.labelpos.toLowerCase()) {
          case "l":
            gC = kC.width / 2;
            break;
          case "r":
            gC = -kC.width / 2
        }
        return gC && (GC += zC ? gC : -gC), GC
      }
    }

    function yI(CC, FC) {
      return CC.node(FC).width
    }

    function kI(CC, FC, zC) {
      var IC;
      if (!zC) return !1;
      let wC = null == (IC = FC.node(CC)) ? void 0 : IC.edgeObj;
      if (!wC || FC.node(CC).edgeLabel.reversed) return !1;
      let cC = zC.indexOf(null == wC ? void 0 : wC.v),
        gC = zC.indexOf(null == wC ? void 0 : wC.w);
      return -1 !== cC && -1 !== gC && cC === (gC + 1) % zC.length || cC === (gC - 1) % zC.length
    }

    function GI(CC, FC) {
      vI(CC = YC(CC)), Object.entries(cI(CC, FC)).forEach((FC => {
        let [zC, IC] = FC;
        return CC.node(zC).x = IC
      }))
    }

    function vI(CC) {
      let FC = AC(CC),
        zC = CC.graph(),
        IC = zC.ranksep,
        wC = zC.rankalign,
        cC = 0;
      FC.forEach((FC => {
        let zC = FC.reduce(((FC, zC) => {
          var IC;
          let wC = null != (IC = CC.node(zC).height) ? IC : 0;
          return FC > wC ? FC : wC
        }), 0);
        FC.forEach((FC => {
          let IC = CC.node(FC);
          IC.y = "top" === wC ? cC + IC.height / 2 : "bottom" === wC ? cC + zC - IC.height / 2 : cC + zC / 2
        })), cC += zC + IC
      }))
    }
    var pI = new WeakMap;

    function nI(CC) {
      return NI(CC, kF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), CC
    }

    function MI(CC, FC, zC) {
      let IC = FC;
      for (; void 0 !== IC;) {
        let FC = CC.parent(IC);
        if (FC === zC) return IC;
        IC = FC
      }
    }

    function NI(CC, FC, zC) {
      var IC;
      let wC = CC.nodes().filter((FC => CC.children(FC).length)),
        cC = {};
      wC.forEach((IC => {
        let wC = CC.node(IC);
        if (wC && wC.rankdir) {
          let gC = new sC({
            multigraph: !0,
            compound: !0
          });
          gC.setGraph({
            rankdir: wC.rankdir
          });
          let yC = CC.children(IC);
          yC.forEach((FC => {
            let zC = {
              ...CC.node(FC)
            };
            gC.setNode(FC, zC);
            let wC = CC.parent(FC);
            wC && wC !== IC && yC.includes(wC) && gC.setParent(FC, wC)
          }));
          let kC = new Set;
          CC.edges().forEach((FC => {
            let zC = MI(CC, FC.v, IC),
              wC = MI(CC, FC.w, IC);
            if (zC && wC && zC !== wC) {
              let IC = `${zC}\0${wC}`;
              kC.has(IC) || (kC.add(IC), gC.setEdge(zC, wC, {
                ...CC.edge(FC)
              }))
            }
          })), NI(gC, FC, zC);
          let GC = HI(gC);
          iI(GC, FC, zC, null), tI(gC, GC);
          let vC = 1 / 0,
            pC = 1 / 0,
            nC = -1 / 0,
            MC = -1 / 0;
          gC.nodes().forEach((CC => {
            if (CC === IC) return;
            let FC = gC.node(CC);
            FC && "number" == typeof FC.x && "number" == typeof FC.y && "number" == typeof FC.width && "number" == typeof FC.height && (vC = Math.min(vC, FC.x - FC.width / 2), nC = Math.max(nC, FC.x + FC.width / 2), pC = Math.min(pC, FC.y - FC.height / 2), MC = Math.max(MC, FC.y + FC.height / 2))
          })), (!isFinite(vC) || !isFinite(pC) || !isFinite(nC) || !isFinite(MC)) && (vC = pC = 0, nC = MC = 0);
          let NC = nC - vC,
            iC = MC - pC;
          cC[IC] = {
            minX: vC,
            Zw: pC,
            maxX: nC,
            Ew: MC,
            width: NC,
            height: iC,
            offsetX: vC,
            offsetY: pC
          }, wC._dagreClusterSubgraph = gC
        }
      }));
      let gC = [],
        yC = FC => {
          let zC = [],
            IC = (CC.children(FC) || []).filter((CC => CC !== FC));
          for (; IC.length > 0;) {
            let FC = IC.shift();
            zC.push(FC), (CC.children(FC) || []).filter((CC => CC !== FC)).forEach((CC => IC.push(CC)))
          }
          return zC
        },
        kC = new Map;
      wC.forEach((FC => {
        let zC = CC.node(FC);
        zC && zC.rankdir && cC[FC] && kC.set(FC, (CC.children(FC) || []).filter((CC => CC !== FC)))
      }));
      let GC = new Set([...kC.values()].flat()),
        vC = new Map;
      kC.forEach(((CC, FC) => {
        GC.has(FC) || vC.set(FC, yC(FC))
      }));
      let pC = new Set([...vC.values()].flat()),
        nC = CC => {
          for (let [FC, zC] of vC)
            if (zC.includes(CC)) return FC;
          return CC
        },
        MC = [];
      CC.edges().forEach((FC => {
        (pC.has(FC.v) || pC.has(FC.w)) && MC.push({
          edge: FC,
          label: CC.edge(FC)
        })
      }));
      let NC = new Map;
      pC.forEach((FC => {
        let zC = CC.parent(FC);
        NC.set(FC, "string" == typeof zC ? zC : void 0)
      })), vC.forEach(((FC, zC) => {
        let IC = CC.node(zC),
          wC = [];
        FC.forEach((FC => {
          let zC = CC.node(FC);
          zC && (wC.push({
            id: FC,
            node: zC,
            parent: NC.get(FC)
          }), CC.removeNode(FC))
        }));
        let yC = MC.filter((CC => {
            let {
              edge: zC
            } = CC;
            return FC.includes(zC.v) || FC.includes(zC.w)
          })),
          kC = cC[zC];
        IC && (gC.push({
          clusterId: zC,
          subgraph: IC._dagreClusterSubgraph,
          bounds: kC,
          children: FC,
          removedNodes: wC,
          removedEdges: yC
        }), IC.width = kC.width, IC.height = kC.height)
      }));
      let iC = new Set;
      MC.forEach((FC => {
        let {
          edge: zC,
          label: IC
        } = FC, wC = nC(zC.v), cC = nC(zC.w);
        if (wC !== cC && CC.hasNode(wC) && CC.hasNode(cC)) {
          let FC = `${wC}\0${cC}`;
          iC.has(FC) || (iC.add(FC), CC.setEdge(wC, cC, {
            ...IC,
            width: 0,
            height: 0
          }))
        }
      }));
      let tC = HI(CC),
        JC = iI(tC, FC, zC, null != (IC = pI.get(CC)) ? IC : null);
      pI.set(CC, JC), tI(CC, tC), iC.forEach((FC => {
        let zC = FC.indexOf("\0"),
          IC = FC.slice(0, zC),
          wC = FC.slice(zC + 1);
        CC.hasEdge(IC, wC) && CC.removeEdge(IC, wC)
      })), gC.forEach((FC => {
        let {
          clusterId: zC,
          subgraph: IC,
          bounds: wC,
          removedNodes: cC,
          removedEdges: gC
        } = FC;
        var yC, kC;
        let GC = CC.node(zC),
          vC = null != (yC = null == GC ? void 0 : GC.x) ? yC : 0,
          pC = null != (kC = null == GC ? void 0 : GC.y) ? kC : 0,
          nC = (wC.minX + wC.maxX) / 2,
          MC = (wC.Zw + wC.Ew) / 2;
        cC.forEach((FC => {
          let {
            id: zC,
            node: IC,
            parent: wC
          } = FC;
          CC.setNode(zC, IC), void 0 !== wC && CC.setParent(zC, wC)
        })), gC.forEach((FC => {
          let {
            edge: zC,
            label: IC
          } = FC;
          CC.setEdge(zC, IC)
        })), IC.nodes().forEach((FC => {
          if (FC === zC) return;
          let wC = IC.node(FC),
            cC = CC.node(FC);
          cC && wC && "number" == typeof wC.x && "number" == typeof wC.y && (cC.x = vC + (wC.x - nC), cC.y = pC + (wC.y - MC))
        })), delete GC._dagreClusterSubgraph
      })), wC.forEach((FC => {
        var zC, IC;
        let wC = CC.node(FC),
          gC = cC[FC];
        if (wC && wC.rankdir && wC._dagreClusterSubgraph && gC) {
          let cC = wC._dagreClusterSubgraph,
            yC = null != (zC = wC.x) ? zC : 0,
            kC = null != (IC = wC.y) ? IC : 0,
            GC = (gC.minX + gC.maxX) / 2,
            vC = (gC.Zw + gC.Ew) / 2;
          cC.nodes().forEach((zC => {
            if (zC === FC) return;
            let IC = cC.node(zC),
              wC = CC.node(zC);
            if (wC && IC && "number" == typeof IC.x && "number" == typeof IC.y) {
              let CC = IC.x - GC,
                FC = IC.y - vC;
              wC.x = yC + CC, wC.y = kC + FC
            }
          })), delete wC._dagreClusterSubgraph
        }
      }))
    }

    function iI(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var wC, cC;
      let gC = !1 !== (null == zC ? void 0 : zC.useDynamic),
        yC = gC && null != (wC = null == IC ? void 0 : IC.graph) ? wC : null,
        kC = gC && null != (cC = null == IC ? void 0 : IC.rawNodes) ? cC : null;
      FC("    makeSpaceForEdgeLabels", (() => RI(CC))), FC("    removeSelfEdges", (() => qI(CC))), FC("    acyclic", (() => bF(CC, yC))), FC("    nestingGraph.run", (() => pz(CC))), FC("    rank", (() => wz(YC(CC)))), FC("    injectEdgeLabelProxies", (() => OI(CC))), FC("    removeEmptyRanks", (() => CF(CC))), FC("    nestingGraph.cleanup", (() => iz(CC))), FC("    normalizeRanks", (() => oC(CC))), FC("    assignRankMinMax", (() => bI(CC))), FC("    removeEdgeLabelProxies", (() => xI(CC))), FC("    normalize.run", (() => QF(CC))), FC("    parentDummyChains", (() => kz(CC))), FC("    addBorderSegments", (() => tz(CC))), FC("    order", (() => Lz(CC, zC, kC))), FC("    insertSelfEdges", (() => dI(CC))), FC("    adjustCoordinateSystem", (() => fz(CC))), FC("    position", (() => GI(CC, zC.corePath))), FC("    positionSelfEdges", (() => hI(CC)));
      let GC = JSON.parse(JSON.stringify(CC._nodes));
      return FC("    removeBorderNodes", (() => uI(CC))), FC("    normalize.undo", (() => uF(CC))), FC("    fixupEdgeLabelCoords", (() => QI(CC))), FC("    undoCoordinateSystem", (() => Uz(CC))), FC("    translateGraph", (() => ZI(CC))), FC("    assignNodeIntersects", (() => EI(CC))), FC("    reversePoints", (() => DI(CC))), FC("    acyclic.undo", (() => ZF(CC))), {
        graph: CC,
        rawNodes: GC
      }
    }

    function tI(CC, FC) {
      CC.nodes().forEach((zC => {
        let IC = CC.node(zC),
          wC = FC.node(zC);
        IC && (IC.x = wC.x, IC.y = wC.y, IC.order = wC.order, IC.rank = wC.rank, FC.children(zC).length && (IC.width = wC.width, IC.height = wC.height))
      })), CC.edges().forEach((zC => {
        let IC = CC.edge(zC),
          wC = FC.edge(zC);
        IC.points = wC.points, Object.hasOwn(wC, "x") && (IC.x = wC.x, IC.y = wC.y)
      })), CC.graph().width = FC.graph().width, CC.graph().height = FC.graph().height
    }
    var JI = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      fI = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      UI = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      SI = ["width", "height", "rank"],
      PI = {
        width: 0,
        height: 0
      },
      WI = ["minlen", "weight", "width", "height", "labeloffset"],
      VI = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      aI = ["labelpos"];

    function HI(CC) {
      let FC = new sC({
          multigraph: !0,
          compound: !0
        }),
        zC = BI(CC.graph());
      return FC.setGraph(Object.assign({}, fI, TI(zC, JI), nF(zC, UI))), CC.nodes().forEach((zC => {
        let IC = TI(BI(CC.node(zC)), SI);
        Object.keys(PI).forEach((CC => {
          void 0 === IC[CC] && (IC[CC] = PI[CC])
        })), FC.setNode(zC, IC);
        let wC = CC.parent(zC);
        void 0 !== wC && FC.setParent(zC, wC)
      })), CC.edges().forEach((zC => {
        let IC = BI(CC.edge(zC));
        FC.setEdge(zC, Object.assign({}, VI, TI(IC, WI), nF(IC, aI)))
      })), FC
    }

    function RI(CC) {
      let FC = CC.graph();
      FC.ranksep /= 2, CC.edges().forEach((zC => {
        var IC;
        let wC = CC.edge(zC);
        wC.minlen *= 2, "c" !== (null != (IC = wC.labelpos) ? IC : "r").toLowerCase() && ("TB" === FC.rankdir || "BT" === FC.rankdir ? wC.width += wC.labeloffset : wC.height += wC.labeloffset)
      }))
    }

    function OI(CC) {
      CC.edges().forEach((FC => {
        let zC = CC.edge(FC);
        if (zC.width && zC.height) {
          let zC = CC.node(FC.v),
            IC = {
              rank: (CC.node(FC.w).rank - zC.rank) / 2 + zC.rank,
              e: FC
            };
          jC(CC, "edge-proxy", IC, "_ep")
        }
      }))
    }

    function bI(CC) {
      let FC = 0;
      CC.nodes().forEach((zC => {
        let IC = CC.node(zC);
        IC.borderTop && (IC.minRank = CC.node(IC.borderTop).rank, IC.maxRank = CC.node(IC.borderBottom).rank, FC = Math.max(FC, IC.maxRank))
      })), CC.graph().maxRank = FC
    }

    function xI(CC) {
      CC.nodes().forEach((FC => {
        let zC = CC.node(FC);
        if ("edge-proxy" === zC.dummy) {
          let IC = zC;
          CC.edge(IC.e).labelRank = zC.rank, CC.removeNode(FC)
        }
      }))
    }

    function ZI(CC) {
      let FC = Number.POSITIVE_INFINITY,
        zC = 0,
        IC = Number.POSITIVE_INFINITY,
        wC = 0,
        cC = CC.graph(),
        gC = cC.marginx || 0,
        yC = cC.marginy || 0;

      function kC(CC) {
        let cC = CC.x,
          gC = CC.y,
          yC = CC.width,
          kC = CC.height;
        FC = Math.min(FC, cC - yC / 2), zC = Math.max(zC, cC + yC / 2), IC = Math.min(IC, gC - kC / 2), wC = Math.max(wC, gC + kC / 2)
      }
      CC.nodes().forEach((FC => kC(CC.node(FC)))), CC.edges().forEach((FC => {
        let zC = CC.edge(FC);
        Object.hasOwn(zC, "x") && kC(zC)
      })), FC -= gC, IC -= yC, CC.nodes().forEach((zC => {
        let wC = CC.node(zC);
        wC.x -= FC, wC.y -= IC
      })), CC.edges().forEach((zC => {
        let wC = CC.edge(zC);
        wC.points.forEach((CC => {
          CC.x -= FC, CC.y -= IC
        })), Object.hasOwn(wC, "x") && (wC.x -= FC), Object.hasOwn(wC, "y") && (wC.y -= IC)
      })), cC.width = zC - FC + gC, cC.height = wC - IC + yC
    }

    function EI(CC) {
      CC.edges().forEach((FC => {
        if (FC.v === FC.w) return;
        let zC, IC, wC = CC.edge(FC),
          cC = CC.node(FC.v),
          gC = CC.node(FC.w);
        wC.points ? (zC = wC.points[0], IC = wC.points[wC.points.length - 1]) : (wC.points = [], zC = gC, IC = cC), wC.points.unshift(rC(cC, zC)), wC.points.push(rC(gC, IC))
      }))
    }

    function QI(CC) {
      CC.edges().forEach((FC => {
        let zC = CC.edge(FC);
        if (Object.hasOwn(zC, "x")) switch (("l" === zC.labelpos || "r" === zC.labelpos) && (zC.width -= zC.labeloffset), zC.labelpos) {
          case "l":
            zC.x -= zC.width / 2 + zC.labeloffset;
            break;
          case "r":
            zC.x += zC.width / 2 + zC.labeloffset
        }
      }))
    }

    function DI(CC) {
      CC.edges().forEach((FC => {
        let zC = CC.edge(FC);
        zC.reversed && zC.points.reverse()
      }))
    }

    function uI(CC) {
      CC.nodes().forEach((FC => {
        if (CC.children(FC).length) {
          let zC = CC.node(FC),
            IC = CC.node(zC.borderTop),
            wC = CC.node(zC.borderBottom),
            cC = CC.node(zC.borderLeft[zC.borderLeft.length - 1]),
            gC = CC.node(zC.borderRight[zC.borderRight.length - 1]);
          zC.width = Math.abs(gC.x - cC.x), zC.height = Math.abs(wC.y - IC.y), zC.x = cC.x + zC.width / 2, zC.y = IC.y + zC.height / 2
        }
      })), CC.nodes().forEach((FC => {
        "border" === CC.node(FC).dummy && CC.removeNode(FC)
      }))
    }

    function qI(CC) {
      CC.edges().forEach((FC => {
        if (FC.v === FC.w) {
          let zC = CC.node(FC.v);
          zC.selfEdges || (zC.selfEdges = []), zC.selfEdges.push({
            e: FC,
            label: CC.edge(FC)
          }), CC.removeEdge(FC)
        }
      }))
    }

    function dI(CC) {
      AC(CC).forEach((FC => {
        let zC = 0;
        FC.forEach(((FC, IC) => {
          let wC = CC.node(FC);
          "number" != typeof wC.rank && (wC.rank = 0), wC.order = IC + zC, (wC.selfEdges || []).forEach((FC => {
            jC(CC, "selfedge", {
              width: FC.label.width,
              height: FC.label.height,
              rank: wC.rank,
              order: IC + ++zC,
              e: FC.e,
              edgeLabel: FC.label
            }, "_se"), (!Array.isArray(FC.label.points) || 7 !== FC.label.points.length) && (FC.label.points = [{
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
          })), delete wC.selfEdges
        }))
      }))
    }

    function hI(CC) {
      CC.nodes().forEach((FC => {
        let zC = CC.node(FC),
          IC = CC => "number" == typeof CC && isFinite(CC);
        if ("selfedge" === zC.dummy) {
          let wC = zC,
            cC = CC.node(wC.e.v),
            gC = IC(null == cC ? void 0 : cC.x) ? cC.x : 0,
            yC = IC(null == cC ? void 0 : cC.y) ? cC.y : 0,
            kC = IC(null == cC ? void 0 : cC.width) ? cC.width : 0,
            GC = IC(null == cC ? void 0 : cC.height) ? cC.height : 0,
            vC = IC(zC.x) ? zC.x : gC,
            pC = IC(zC.y) ? zC.y : yC,
            nC = kC / 2,
            MC = GC / 2;
          wC.edgeLabel.points = [{
            x: vC + nC,
            y: pC - MC
          }, {
            x: vC + nC,
            y: pC - MC
          }, {
            x: vC,
            y: pC
          }, {
            x: vC - nC,
            y: pC + MC
          }, {
            x: vC - nC,
            y: pC + MC
          }, {
            x: vC,
            y: pC
          }, {
            x: vC,
            y: pC
          }], wC.edgeLabel.x = vC, wC.edgeLabel.y = pC, CC.setEdge(wC.e, wC.edgeLabel), CC.removeNode(FC)
        } else zC && Array.isArray(zC.selfEdges) && zC.selfEdges.forEach((CC => {
          if (!Array.isArray(CC.label.points) || 7 !== CC.label.points.length) {
            let FC = IC(zC.x) ? zC.x : 0,
              wC = IC(zC.y) ? zC.y : 0,
              cC = (IC(zC.width) ? zC.width : 0) / 2,
              gC = (IC(zC.height) ? zC.height : 0) / 2;
            CC.label.points = [{
              x: FC + cC,
              y: wC - gC
            }, {
              x: FC + cC,
              y: wC - gC
            }, {
              x: FC,
              y: wC
            }, {
              x: FC - cC,
              y: wC + gC
            }, {
              x: FC - cC,
              y: wC + gC
            }, {
              x: FC,
              y: wC
            }, {
              x: FC,
              y: wC
            }]
          }
        }))
      }))
    }

    function TI(CC, FC) {
      return MF(nF(CC, FC), Number)
    }

    function BI(CC) {
      let FC = {};
      return CC && Object.entries(CC).forEach((CC => {
        let [zC, IC] = CC;
        "string" == typeof zC && (zC = zC.toLowerCase()), FC[zC] = IC
      })), FC
    }

    function XI(CC) {
      let FC = AC(CC),
        zC = new sC({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return CC.nodes().forEach((FC => {
        zC.setNode(FC, {
          label: FC
        }), zC.setParent(FC, "layer" + CC.node(FC).rank)
      })), CC.edges().forEach((CC => zC.setEdge(CC.v, CC.w, {}, CC.name))), FC.forEach(((CC, FC) => {
        let IC = "layer" + FC;
        zC.setNode(IC, {
          rank: "same"
        }), CC.reduce(((CC, FC) => (zC.setEdge(CC, FC, {
          style: "invis"
        }), FC)))
      })), zC
    }
    var mI = {
        time: yF,
        notime: kF
      },
      LI = {
        graphlib: gC,
        version: JF,
        layout: nI,
        debug: XI,
        util: {
          time: yF,
          notime: kF
        }
      }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);