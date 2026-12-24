export const id = 124;
export const ids = [122, 124];
export const modules = {
  43984: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei,
      h: () => Ri
    });
    const ei = "The world isn't loaded, so no blocks can be seen.",
      Ri = "The world isn't loaded, so nothing in it can be seen."
  },
  8128: (ii, ui, Ui) => {
    Ui.d(ui, {
      $b: () => ri,
      Ab: () => xi,
      B: () => Zi,
      Bb: () => Ai,
      Bc: () => Ri,
      Cb: () => Mi,
      Dc: () => vu,
      E: () => yi,
      G: () => lu,
      Gb: () => ai,
      H: () => Qi,
      I: () => Ni,
      Jb: () => bi,
      M: () => fi,
      Mb: () => Wu,
      O: () => mi,
      Pb: () => eu,
      Rb: () => iu,
      S: () => li,
      Ub: () => Ji,
      W: () => ei,
      Yb: () => Li,
      Zb: () => wi,
      _: () => Wi,
      ac: () => ki,
      b: () => Ti,
      bb: () => Hi,
      d: () => ti,
      db: () => Su,
      dc: () => Fi,
      f: () => Oi,
      fb: () => Pi,
      g: () => di,
      gb: () => Di,
      hc: () => oi,
      i: () => si,
      kb: () => Si,
      kc: () => Bi,
      l: () => Xi,
      mb: () => vi,
      mc: () => Ru,
      nc: () => Ci,
      p: () => ni,
      pb: () => Gi,
      pc: () => uu,
      q: () => ji,
      qc: () => Uu,
      r: () => Iu,
      sb: () => Ei,
      sc: () => Ki,
      t: () => Yi,
      tb: () => Ii,
      w: () => zi,
      wb: () => gi,
      wc: () => ci,
      x: () => Vi,
      yc: () => mu,
      z: () => Gu,
      zb: () => qi
    });
    const ei = 38,
      Ri = 33.333333333333336,
      Wi = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31,
        NetDrainUs: 32,
        NetKeptStreak: 33,
        RenderSendsUs: 34,
        RenderPrepUs: 35,
        RenderDrawUs: 36,
        RenderEmitUs: 37
      },
      mi = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      li = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Gi = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Ii = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      vi = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256,
        PlaceWaitOut: 512,
        PlacedLateNear: 1024,
        PlacedLateFar: 2048
      },
      Si = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      Pi = 18,
      Di = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13,
        WorldgenResults: 14,
        WorldgenWorkerMs: 15,
        WorldgenKept: 16,
        WorldgenReplaced: 17
      },
      Zi = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      Xi = {
        Block: 0,
        CanChange: 1,
        Rule: 2,
        Area: 3,
        Refused: 6,
        Capture: 12,
        Undos: 13,
        UndoAgeMs: 14,
        Words: 15
      },
      Qi = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      zi = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      Yi = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      di = {
        Leaves: 1,
        SnowDrop: 2,
        SnowFlurry: 4,
        Ice: 8,
        Fireflies: 16,
        Water: 32,
        WaterDrip: 64,
        CrystalGlint: 128,
        OreGlint: 256
      },
      si = {
        Low: 0,
        Default: 1,
        High: 2
      },
      Oi = 16,
      ti = 262144,
      Ti = 524288,
      qi = 8,
      gi = 1,
      ri = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6,
        Stale: 7,
        Audit: 8
      },
      ki = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      ji = 6,
      ni = 1,
      Vi = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Hi = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      Ei = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      fi = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      Ni = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      yi = 4,
      Ki = 4,
      ci = 65535,
      oi = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      Fi = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      xi = 88,
      ai = 0,
      Ai = 24,
      Mi = 48,
      bi = 80,
      Ji = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      wi = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Bi = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Li = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      Ci = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      iu = 65535,
      uu = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Uu = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      eu = 2,
      Ru = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Wu = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      mu = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      lu = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      Gu = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      Iu = 8,
      vu = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      Su = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  43935: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Xi,
      h: () => di,
      j: () => Yi,
      m: () => Qi
    });
    var ei = Ui(31),
      Ri = Ui(43937),
      Wi = Ui(41913),
      mi = Ui(43943),
      li = Ui(43931),
      Gi = Ui(43950),
      Ii = Ui(43964);

    function vi(ii) {
      var ui, Ui;
      const ei = (0, Wi.k)();
      return ei ? null === (ui = (0, Ri.e)(ei.api, ii[0], ii[1], ii[2])) || void 0 === ui || null === (Ui = ui.persisted) || void 0 === Ui ? void 0 : Ui.shared : void 0
    }

    function Si(ii) {
      return `${ii[0]},${ii[1]},${ii[2]}`
    }
    const Pi = new Map;
    let Di = null,
      Zi = 0;

    function Xi() {
      return Zi
    }

    function Qi(ii) {
      const ui = null !== Di && Di.key === Si(ii.pos) ? Di.type : null;
      if (null === ui) return ii;
      let Ui = null;
      if ("Iron" === ui) {
        const {
          cachedPasskey: ui,
          ...ei
        } = zi(ii.pos);
        Ui = {
          iI: null !== ui && void 0 !== ui ? ui : [0, 0, 0, 0],
          ...ei
        }
      }
      return {
        ...ii,
        type: ui,
        ironChest: Ui
      }
    }

    function zi(ii) {
      const ui = vi(ii),
        Ui = null === ui || void 0 === ui ? void 0 : ui.ownerDbId,
        ei = function(ii) {
          var ui;
          let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vi(ii);
          const ei = Si(ii),
            Ri = Pi.get(ei);
          return Ri ? Ri.lastOpened < (null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.passkeyLastUpdated) && void 0 !== ui ? ui : 0) ? (Pi.delete(ei), null) : [...Ri.iI] : null
        }(ii, ui);
      return void 0 === Ui ? {
        cachedPasskey: ei
      } : {
        ownerDbId: Ui,
        cachedPasskey: ei
      }
    }(0, Ii.l)(mi.b, (ii => {
      const ui = (0, Gi.h)(mi.b, ii);
      if (!(0, Gi.e)(ui) || ui.Re) return;
      if (Zi++, !ui.CU || null === ui.Ue) return void(Di = null);
      const Ui = Si(ui.Ue);
      Di = {
        key: Ui,
        type: ui.ue
      }, null !== ui.ee && Pi.set(Ui, {
        iI: [...ui.ee],
        lastOpened: Date.now()
      })
    })), (0, Ii.f)((() => {
      Pi.clear(), Di = null, Zi++
    })), (0, Ii.j)((() => {
      ei.h.dS("gameConnectionResumed"), null !== Di && (Di = null, Zi++, ei.h.dS("chestToggleFromServer", !1, !0))
    }));
    const Yi = {
        boardEditRequested: {
          watch: ii => (0, ei.k)("EditBoard", (ui => {
            let {
              pos: Ui
            } = ui;
            if (null === Ui) return void ii(null);
            const ei = (0, Wi.k)(),
              Ri = (0, Wi.p)();
            ei && Ri && ii(Ri.readBoardToEdit(ei.api, ei.chunks, Ui))
          }))
        },
        ironChestOpenRequested: {
          watch: ii => (0, ei.k)("OpenIronChest", (ui => {
            let {
              pos: Ui
            } = ui;
            ii(function(ii) {
              return {
                pos: ii,
                ...zi(ii)
              }
            }(Ui))
          }))
        }
      },
      di = {
        writeOnBoard(ii) {
          var ui;
          let {
            pos: Ui,
            text: ei,
            Rv: Ri,
            textSize: mi
          } = ii;
          null === (ui = (0, Wi.k)()) || void 0 === ui || ui.send(li.e.UpdateBoard, (0, li.lb)({
            Uv: Ui,
            ev: ei,
            Rv: Ri,
            Wv: mi
          }))
        },
        writeBook(ii) {
          var ui;
          let {
            pages: Ui,
            title: ei,
            published: Ri
          } = ii;
          null === (ui = (0, Wi.k)()) || void 0 === ui || ui.send(li.e.UpdateBook, (0, li.mb)({
            UI: Ui,
            eI: ei,
            RI: Ri
          }))
        },
        writeNameTag(ii) {
          var ui;
          null === (ui = (0, Wi.k)()) || void 0 === ui || ui.send(li.e.UpdateNameTag, ii)
        },
        setCustomLobbyBlock(ii) {
          let {
            pos: ui,
            blockName: Ui
          } = ii;
          const ei = (0, Wi.p)(),
            Ri = (0, Wi.k)();
          ei && Ri && Ri.send(li.e.SetCustomLobbyBlock, (0, li.V)({
            ov: ei.blockIdOf(Ui),
            cv: ui
          }))
        }
      }
  },
  43975: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Si,
      f: () => mi,
      j: () => vi
    });
    var ei = Ui(43919),
      Ri = Ui(8104),
      Wi = Ui(41913);

    function mi() {
      var ii;
      const ui = null === (ii = (0, Wi.k)()) || void 0 === ii ? void 0 : ii.api.localId;
      return void 0 === ui || ui === ei.Sc ? null : String(ui)
    }
    const li = new Set;
    let Gi = null;

    function Ii() {
      const ii = (0, Wi.k)();
      if (null === ii) return;
      let ui = null;
      for (const ei of li) try {
        ei.follow(ii)
      } catch (Ui) {
        ui ??= {
          error: Ui
        }
      }
      if (null !== ui) throw ui.error
    }

    function vi(ii) {
      let ui = null,
        Ui = null,
        ei = !1;
      const mi = {
        follow(Ri) {
          if (ei || Ri === ui) return;
          const Wi = Ui;
          if (ui = Ri, Ui = null, null === Wi || void 0 === Wi || Wi(), ei) return;
          const mi = ii(Ri);
          ei ? mi() : Ui = mi
        }
      };
      li.add(mi), Gi ??= (0, Ri.w)(Ii);
      const vi = () => {
          var ii;
          (ei = !0, li.delete(mi), 0 === li.size) && (null === (ii = Gi) || void 0 === ii || ii(), Gi = null);
          const Ri = Ui;
          ui = null, Ui = null, null === Ri || void 0 === Ri || Ri()
        },
        Si = (0, Wi.k)();
      if (null !== Si) try {
        mi.follow(Si)
      } catch (Pi) {
        throw vi(), Pi
      }
      return vi
    }

    function Si(ii, ui, Ui) {
      return {
        current: () => {
          const Ui = (0, Wi.k)();
          return null === Ui ? ui : ii(Ui)()
        },
        watch: ui => vi((ei => {
          const Ri = ii(ei);
          let Wi = Ri();
          return ui(Wi), Ui((() => {
            const ii = Ri();
            ii !== Wi && (Wi = ii, ui(ii))
          }))
        }))
      }
    }
  },
  43973: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ii
    });
    var ei = Ui(41913),
      Ri = Ui(43975),
      Wi = Ui(43981);

    function mi() {
      var ii, ui;
      return null !== (ii = null === (ui = (0, ei.k)()) || void 0 === ui ? void 0 : ui.itemBridgeSources) && void 0 !== ii ? ii : Wi.b
    }

    function li(ii) {
      return {
        current: () => mi().states[ii].current(),
        watch: ui => (0, Ri.j)((Ui => {
          const ei = Ui.itemBridgeSources.states[ii];
          return ui(ei.current()), ei.watch(ui)
        }))
      }
    }

    function Gi(ii) {
      return {
        watch: ui => (0, Ri.j)((Ui => Ui.itemBridgeSources.events[ii].watch(ui)))
      }
    }
    const Ii = {
      states: {
        inventory: li("inventory"),
        hotbar: li("hotbar"),
        crafting: li("crafting"),
        heldItemAim: li("heldItemAim")
      },
      events: {
        hotbarSlotRequested: Gi("hotbarSlotRequested"),
        hotbarScrolled: Gi("hotbarScrolled"),
        numberKeyPressed: Gi("numberKeyPressed"),
        inventoryDropRequested: Gi("inventoryDropRequested"),
        chestToggled: Gi("chestToggled"),
        chestRefreshed: Gi("chestRefreshed"),
        inventorySynced: Gi("inventorySynced"),
        enchantingTableOpened: Gi("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: ii => mi().commands.selectHotbarSlot(ii),
        removeInventoryItem: ii => mi().commands.removeInventoryItem(ii),
        swapInventorySlots: ii => mi().commands.swapInventorySlots(ii),
        moveInventoryItem: ii => mi().commands.moveInventoryItem(ii),
        quickMoveInventoryItem: ii => mi().commands.quickMoveInventoryItem(ii),
        closeChest: ii => mi().commands.closeChest(ii),
        focusCrafting: ii => mi().commands.focusCrafting(ii),
        craftRecipe: ii => mi().commands.craftRecipe(ii),
        salvageItem: ii => mi().commands.salvageItem(ii),
        enchantItem: ii => mi().commands.enchantItem(ii)
      },
      queries: {
        enchantingOffer: ii => mi().queries.enchantingOffer(ii)
      }
    }
  },
  43981: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi
    });
    var ei = Ui(43984),
      Ri = Ui(42439);

    function Wi(ii) {
      return {
        current: () => ii,
        watch: () => () => {}
      }
    }

    function mi() {}
    const li = Object.freeze([0, 0, 0]),
      Gi = {
        states: {
          health: Wi({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Wi({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Wi({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Wi({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Wi({}),
          creativeVisibility: Wi({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Wi(null),
          heldItemAim: Wi({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: Wi(!1),
          gliderBoostFuel: Wi(0),
          flight: Wi({
            canFly: !1,
            flying: !1
          }),
          crafting: Wi({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Wi({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Wi({}),
          fullInventory: Wi(!1),
          crosshairTarget: Wi({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Wi(!0),
          freeCamera: Wi({
            allowed: !1,
            movesFly: !1
          }),
          replay: Wi(null),
          replayEdits: Wi(null),
          replayRecorder: Wi(Ri.c),
          replayVideoExporting: Wi(!1)
        },
        events: {
          hotbarSlotRequested: {
            watch: () => () => {}
          },
          hotbarScrolled: {
            watch: () => () => {}
          },
          hotbarDropRequested: {
            watch: () => () => {}
          },
          inventoryDropRequested: {
            watch: () => () => {}
          },
          numberKeyPressed: {
            watch: () => () => {}
          },
          chestToggled: {
            watch: () => () => {}
          },
          chestRefreshed: {
            watch: () => () => {}
          },
          inventorySynced: {
            watch: () => () => {}
          },
          enchantingTableOpened: {
            watch: () => () => {}
          },
          cosmeticsUpdated: {
            watch: () => () => {}
          },
          shotDamageToShow: {
            watch: () => () => {}
          },
          boardEditRequested: {
            watch: () => () => {}
          },
          kill: {
            watch: () => () => {}
          },
          chatReceived: {
            watch: () => () => {}
          },
          chatRemoved: {
            watch: () => () => {}
          },
          ironChestOpenRequested: {
            watch: () => () => {}
          },
          localEffectUpdated: {
            watch: () => () => {}
          },
          localPlayerAliveSet: {
            watch: () => () => {}
          },
          replayUiActionRequested: {
            watch: () => () => {}
          },
          replayViewerRequested: {
            watch: () => () => {}
          }
        },
        commands: {
          selectHotbarSlot: mi,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: mi,
          setInventoryOpen: mi,
          changeIronChestPasskey: mi,
          dragReplayCamera: mi,
          applyTemporaryThirdPerson: mi,
          holdEmoteWheel: mi,
          recordFlyingMiddleText: mi,
          focusCrafting: mi,
          craftRecipe: () => ({
            YS: 0,
            hG: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: mi,
          setShopOpen: mi,
          buyShopItem: mi,
          saveBedwarsQuickBuy: mi,
          setLobbyPromoShown: mi,
          lobbyManage: mi,
          sendChatMessage: () => !1,
          ignorePlayer: mi,
          reportPlayer: mi,
          reportWorldCodeChat: mi,
          requestDiscordReportKey: mi,
          reportLobbyOrGame: mi,
          playEmote: mi,
          updateMyCosmetic: mi,
          writeOnBoard: mi,
          writeBook: mi,
          writeNameTag: mi,
          setCustomLobbyBlock: mi,
          openIronChest: mi,
          sendCodeCollab: mi,
          clickCodeBlock: mi,
          bindCustomButtonKeys: mi,
          pressCustomButton: mi,
          moveReplayFreecam: mi,
          holdReplayFreecamVertical: mi,
          respawn: mi,
          wakeUp: mi,
          requestLeaderboard: mi,
          completeTask: mi,
          setServerCookie: mi,
          achievementRequest: mi,
          answerUiRequest: mi,
          chooseRewardedAd: mi,
          answerCreatorPurchase: mi,
          setCameraZoom: mi,
          setFreeCameraMovesFly: mi,
          setBlockHighlight: mi,
          setCrosshairInteractPrompt: mi,
          setLookSensitivity: mi,
          replayAction: mi,
          setReplayPlaying: mi,
          seekReplay: mi,
          setReplayCameraMode: mi,
          syncReplayCameraMode: mi,
          setReplayCameraKeyframe: mi,
          moveReplayCameraKeyframe: mi,
          deleteReplayCameraKeyframes: mi,
          setReplayPlaybackMark: mi,
          playReplayFromStart: mi,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: mi,
          exportReplayVideo: mi,
          toggleRecording: mi,
          saveClip: mi,
          setRecorderPrefs: mi,
          setReplayViewerOpen: mi
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => ei.d,
          worldCodeAiGameState: () => ei.h
        },
        lookups: {
          localPos: () => li,
          targetedBlockPos: () => null,
          blockAtViewPoint: () => null,
          momentumFrac: () => 0,
          screenPos: () => ({
            x: 0,
            y: 0
          }),
          cameraZoom: () => 0,
          freeCameraPos: () => null,
          blocksStandingOn: () => [],
          dropAhead: () => !1,
          replayCamera: () => null,
          leaveGameReloadsPage: () => !1,
          codeBlockClickable: () => !1
        }
      }
  },
  43924: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => gi,
      f: () => qi,
      i: () => ri,
      j: () => Ti,
      m: () => Oi
    });
    var ei = Ui(43987),
      Ri = Ui(764),
      Wi = Ui(2633),
      mi = Ui(2640),
      li = Ui(6599),
      Gi = Ui(42444),
      Ii = Ui(1771),
      vi = Ui(41913),
      Si = Ui(7912),
      Pi = Ui(4500),
      Di = Ui(43931),
      Zi = Ui(43935),
      Xi = Ui(43973);
    let Qi = null;

    function zi(ii) {
      const ui = new Map,
        Ui = Ui => {
          if ("string" !== typeof Ui) return;
          let ei = ui.get(Ui);
          return void 0 === ei && (ei = ii(Ui), void 0 !== ei && ui.set(Ui, ei)), ei
        };
      return new Proxy({}, {
        get: (ii, ui) => Ui(ui),
        has: (ii, ui) => void 0 !== Ui(ui)
      })
    }

    function Yi(ii) {
      const ui = (0, li.c)(ii);
      return void 0 !== ui && (0, li.d)(ui) === ii
    }

    function di(ii) {
      var ui;
      const Ui = null === (ui = (0, vi.k)()) || void 0 === ui ? void 0 : ui.tables;
      if (void 0 === Ui || !Yi(ii)) return;
      const ei = {
          displayName: Ui.getDisplayName(ii)
        },
        Ri = Ui.getItemStat(ii, "description");
      void 0 !== Ri && null !== Ri && (ei.description = Ri);
      const {
        rootName: Wi
      } = Ui.getMetaInfo(ii);
      Wi !== ii && (ei.rootName = Wi);
      const mi = Ui.getItemStat(ii, "armourReduction");
      return void 0 !== mi && null !== mi && (ei.armourReduction = mi), ei
    }(0, vi.r)((ii => {
      Qi = ii
    }));
    const si = (0, mi.g)("DisplayName", "Description");

    function Oi() {
      return Boolean(Wi.e.get("useInventory") && Wi.e.get("useFullInventory"))
    }
    let ti = null;
    const Ti = {
        inventory: function() {
          const ii = Xi.b.states.inventory;
          let ui = null;
          const Ui = ii => {
            var Ui;
            return null === ii.chest ? ii : ((null === (Ui = ui) || void 0 === Ui ? void 0 : Ui.from) === ii && ui.chestVersion === (0, Zi.d)() || (ui = {
              from: ii,
              chestVersion: (0, Zi.d)(),
              view: {
                ...ii,
                chest: (0, Zi.m)(ii.chest)
              }
            }), ui.view)
          };
          return {
            current: () => Ui(ii.current()),
            watch: ui => ii.watch((ii => {
              ui(Ui(ii))
            }))
          }
        }(),
        crafting: Xi.b.states.crafting,
        stationItems: {
          current() {
            var ii;
            return (null === (ii = ti) || void 0 === ii ? void 0 : ii.namesVersion) !== (0, li.h)() && (ti = {
              namesVersion: (0, li.h)(),
              items: {
                enchantable: zi((ii => {
                  const ui = (0, li.c)(ii);
                  return void 0 !== ui && null !== Qi && Qi.enchantmentPerksOf(ui).length > 0 || void 0
                })),
                salvageable: zi((ii => !(!Yi(ii) || null === (0, Gi.e)(ii)) || void 0))
              }
            }), ti.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let ii = null;
          const ui = () => {
            var ui;
            return (null === (ui = ii) || void 0 === ui ? void 0 : ui.namesVersion) !== (0, li.h)() && (ii = {
              namesVersion: (0, li.h)(),
              infos: zi(di)
            }), ii.infos
          };
          return {
            current: ui,
            watch: Ui => (0, mi.t)((ei => {
              ei.some(si) && (ii = null, Ui(ui()))
            }))
          }
        }(),
        creativeVisibility: (0, mi.m)((function() {
          const ii = {};
          for (const Ri of null !== (ui = null === (Ui = Qi) || void 0 === Ui ? void 0 : Ui.creativeItemIds()) && void 0 !== ui ? ui : []) {
            var ui, Ui, mi, Gi;
            const Ii = (0, li.d)(Ri);
            if (void 0 === Ii) continue;
            const vi = null !== (mi = Wi.e.get((0, ei.f)(Ii, "showInCreativeInven"))) && void 0 !== mi ? mi : null === (Gi = Qi) || void 0 === Gi ? void 0 : Gi.showInCreativeInvenOf(Ri);
            "boolean" === typeof vi && (ii[Ii] = vi)
          }
          return {
            publicLobby: (0, Ri.G)((0, Ii.b)().lobbyName),
            shownInGame: ii
          }
        }), ["connectedGameChanged"], (0, mi.g)("ShowInCreativeInven")),
        fullInventory: (0, mi.m)(Oi, [], (0, mi.k)("useInventory", "useFullInventory"))
      },
      qi = {
        inventoryDropRequested: Xi.b.events.inventoryDropRequested,
        chestToggled: Xi.b.events.chestToggled,
        chestRefreshed: Xi.b.events.chestRefreshed,
        inventorySynced: Xi.b.events.inventorySynced,
        enchantingTableOpened: Xi.b.events.enchantingTableOpened
      },
      gi = {
        removeInventoryItem: Xi.b.commands.removeInventoryItem,
        swapInventorySlots: Xi.b.commands.swapInventorySlots,
        moveInventoryItem: Xi.b.commands.moveInventoryItem,
        quickMoveInventoryItem: Xi.b.commands.quickMoveInventoryItem,
        closeChest: Xi.b.commands.closeChest,
        setInventoryOpen(ii) {
          (0, Si.g)(Pi.x.InventoryOpen, ii ? Pi.x.InventoryOpen : 0)
        },
        focusCrafting: Xi.b.commands.focusCrafting,
        craftRecipe: Xi.b.commands.craftRecipe,
        salvageItem: Xi.b.commands.salvageItem,
        enchantItem: Xi.b.commands.enchantItem,
        changeIronChestPasskey(ii) {
          var ui;
          let {
            pos: Ui,
            iI: ei
          } = ii;
          null === (ui = (0, vi.k)()) || void 0 === ui || ui.send(Di.e.ChangeIronChestPasskey, (0, Di.n)({
            Ue: Ui,
            iI: ei
          }))
        },
        openIronChest(ii) {
          var ui;
          let {
            pos: Ui,
            iI: ei
          } = ii;
          null === (ui = (0, vi.k)()) || void 0 === ui || ui.send(Di.e.OpenIronChest, (0, Di.O)({
            Ue: Ui,
            iI: ei
          }))
        }
      },
      ri = {
        enchantingOffer: Xi.b.queries.enchantingOffer
      }
  },
  43937: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ii,
      h: () => Gi,
      j: () => li
    });
    var ei = Ui(1545),
      Ri = Ui(43919);
    const Wi = new TextDecoder,
      mi = new TextEncoder;

    function li(ii, ui) {
      const Ui = ii.queries.entityName(ui);
      if (Ui === Ri.Fc) return;
      const mi = ii.memoryData(ii.scratch(), 4 + Ui, 4, "entity_name's answer");
      if (!mi) return;
      const li = mi.getUint32(0, !0),
        Gi = Wi.decode(new Uint8Array(mi.buffer, mi.byteOffset + 4, Ui));
      return (0, ei.e)(Gi, !1, li === Ri.Kd ? null : li)
    }

    function Gi(ii, ui, Ui) {
      const ei = mi.encode(Ui);
      if (ei.length > Ri.Eb) return !1;
      const Wi = ii.memoryView(Uint8Array, ii.scratch(), ei.length, "has_effect's name");
      return !!Wi && (Wi.set(ei), 1 === ii.queries.hasEffect(ui, ei.length))
    }

    function Ii(ii, ui, Ui, ei) {
      const mi = ii.queries.blockData(ui, Ui, ei);
      if (mi === Ri.Fc) return;
      const li = ii.memoryView(Uint8Array, ii.scratch(), mi, "block_data's answer");
      return li ? JSON.parse(Wi.decode(li)) : void 0
    }
  },
  41884: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei,
      f: () => vi,
      h: () => mi,
      i: () => Ri,
      l: () => li,
      m: () => Ii
    });
    class ei extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Ri(ii) {
      return ii instanceof RangeError && /call stack/i.test(ii.message) || ii instanceof Error && "InternalError" === ii.name && /recursion/i.test(ii.message)
    }
    const Wi = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function mi(ii) {
      var ui;
      return ii instanceof WebAssembly.RuntimeError || ii instanceof ei || Ri(ii) && Wi.test(null !== (ui = ii.stack) && void 0 !== ui ? ui : "")
    }

    function li(ii, ui) {
      if (mi(ii)) throw ii;
      console.error(ui, ii)
    }

    function Gi(ii, ui, Ui, Ri, Wi) {
      if (ui % Ri !== 0 || ui + Ui > ii.byteLength) throw new ei(`${Wi}: ${Ui} bytes at ${ui}, ${Ri}-aligned, outside ${ii.byteLength} bytes of memory`)
    }

    function Ii(ii, ui, Ui, ei, Ri) {
      return 0 === Ui ? null : (Gi(ui, Ui, ei * ii.BYTES_PER_ELEMENT, ii.BYTES_PER_ELEMENT, Ri), new ii(ui, Ui, ei))
    }

    function vi(ii, ui, Ui, ei, Ri) {
      return 0 === ui ? null : (Gi(ii, ui, Ui, ei, Ri), new DataView(ii, ui, Ui))
    }
  },
  41913: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei,
      h: () => zi,
      k: () => Xi,
      l: () => Qi,
      m: () => Pi,
      n: () => Di,
      p: () => vi,
      r: () => Si,
      u: () => Zi
    });
    class ei extends Error {
      constructor(ii) {
        super(`the join's code did not load: ${ii instanceof Error?ii.message:String(ii)}`, {
          cause: ii
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ii || void 0 === ii ? void 0 : ii.request
      }
    }
    let Ri = null,
      Wi = null,
      mi = null;
    const li = [];
    let Gi = null;

    function Ii(ii, ui) {
      try {
        ii(ui)
      } catch (Ui) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Ui)
      }
    }

    function vi() {
      return Gi
    }

    function Si(ii) {
      null === Gi ? li.push(ii) : Ii(ii, Gi)
    }

    function Pi(ii) {
      return Ri ??= Promise.all([Ui.e(101), Ui.e(138), Ui.e(224), Ui.e(105), Ui.e(262), Ui.e(166), Ui.e(303), Ui.e(288), Ui.e(136), Ui.e(344), Ui.e(345), Ui.e(307), Ui.e(110), Ui.e(112), Ui.e(287), Ui.e(170), Ui.e(266), Ui.e(59), Ui.e(126), Ui.e(346), Ui.e(332), Ui.e(302), Ui.e(347), Ui.e(81)]).then((() => Ui(45313))).then((ui => {
        ui.loadAudio(ii), Gi = ui;
        for (const ii of li.splice(0)) Ii(ii, ui);
        return ui
      })).catch((ii => {
        throw Ri = null, ii
      })), Ri
    }
    async function Di(ii, ui) {
      try {
        const Ui = await Pi(ii);
        await Ui.loadClientGame(ui)
      } catch (Ui) {
        throw new ei(Ui)
      }
    }

    function Zi(ii, ui) {
      Wi = {
        running: ii,
        shell: ui
      }
    }

    function Xi() {
      return mi
    }
    async function Qi(ii) {
      const ui = Wi;
      if ((null === ui || void 0 === ui ? void 0 : ui.running) !== ii) throw new Error("the core's session has ended");
      const Ui = await Pi(ui.shell.audio).catch((ii => {
        throw new ei(ii)
      }));
      if (null !== mi) return mi;
      if (Wi !== ui || ii.isStopped) throw new Error("the core stopped while the game code loaded");
      if (mi = Ui.startGameHost(ii, ui.shell), null === mi) throw new Error("the core's shared tables didn't read, so the game can't start");
      return mi
    }

    function zi() {
      null !== mi && (null !== Gi ? Gi.endGameHost(mi) : mi.closeGame()), mi = null, Wi = null
    }
  },
  43987: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      f: () => li
    });
    var ei = Ui(171),
      Ri = Ui(10086);
    const Wi = new Set(Ri.f),
      mi = new Map;

    function li(ii, ui) {
      let Ui = mi.get(ui);
      void 0 === Ui && (Ui = new Map, mi.set(ui, Ui));
      let Ri = Ui.get(ii);
      return void 0 === Ri && (Ri = `${ii}${(0,ei.p)(ui)}`, Ui.set(ii, Ri)), Ri
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);