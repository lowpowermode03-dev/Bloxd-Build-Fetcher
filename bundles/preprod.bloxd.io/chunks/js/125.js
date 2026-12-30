export const id = 125;
export const ids = [125];
export const modules = {
  8532: (mm, xm, Qm) => {
    Qm.d(xm, {
      $: () => nm,
      B: () => um,
      Bb: () => Um,
      Cc: () => Hm,
      Db: () => cm,
      F: () => fm,
      Fc: () => xx,
      Hb: () => Tm,
      I: () => Yx,
      Jc: () => Qx,
      Kc: () => Em,
      L: () => bm,
      Lb: () => Sm,
      N: () => Im,
      Nb: () => Mm,
      Nc: () => Bm,
      P: () => gx,
      Qb: () => Wm,
      R: () => Dm,
      Rc: () => nx,
      Sb: () => jm,
      Tc: () => Xm,
      V: () => wm,
      Vb: () => im,
      Wc: () => cx,
      Yb: () => qm,
      Z: () => Nm,
      ac: () => Ox,
      b: () => om,
      bb: () => gm,
      bc: () => ax,
      e: () => km,
      eb: () => am,
      fc: () => mx,
      gb: () => Om,
      gc: () => zm,
      h: () => Am,
      i: () => Zm,
      ic: () => Rm,
      jc: () => Lm,
      kb: () => hm,
      m: () => tm,
      mb: () => Kx,
      mc: () => rm,
      n: () => Jm,
      nb: () => em,
      nc: () => dm,
      o: () => Vm,
      oc: () => lm,
      rb: () => Fm,
      rc: () => pm,
      s: () => Gm,
      t: () => sm,
      ub: () => ym,
      v: () => vx,
      vc: () => Cm,
      wb: () => Km,
      x: () => Pm,
      yb: () => Ym,
      zc: () => Xx
    });
    const am = 42,
      Xm = 33.333333333333336,
      Om = {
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
        RenderEmitUs: 37,
        UploadBytes: 38,
        UploadImageBytes: 39,
        UploadLargestImage: 40,
        GrowthCopyBytes: 41
      },
      nm = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      gm = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Ym = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      cm = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Km = {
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
      ym = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      em = 22,
      Fm = {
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
        WorldgenReplaced: 17,
        RequestsWaiting: 18,
        OldestRequestMs: 19,
        ChunksWanted: 20,
        JobsQueued: 21
      },
      bm = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      Vm = {
        Block: 0,
        CanChange: 1,
        Rule: 2,
        Area: 3,
        Refused: 6,
        Capture: 12,
        Undos: 13,
        UndoAgeMs: 14,
        AltHeld: 15,
        BreakHeld: 16,
        Words: 17
      },
      Dm = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      um = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      Pm = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      tm = {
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
      Jm = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      Am = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      Zm = 16,
      km = 524288,
      om = 1048576,
      Sm = 8,
      Tm = 1,
      rm = {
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
      dm = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      sm = 6,
      Gm = 1,
      fm = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      hm = {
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
      Um = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Nm = {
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
      wm = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Im = 4,
      Em = 4,
      Bm = 65535,
      pm = {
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
      lm = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Mm = 88,
      im = 0,
      Wm = 24,
      jm = 48,
      qm = 80,
      zm = {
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
      Lm = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Cm = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Rm = {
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
      Hm = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      mx = 65535,
      xx = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Qx = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      ax = 2,
      Xx = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Ox = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      nx = {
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
      gx = {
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
      Yx = {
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
      vx = 8,
      cx = {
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
      Kx = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  44394: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Vm,
      h: () => tm,
      l: () => Pm,
      m: () => Dm
    });
    var am = Qm(23),
      Xm = Qm(44397),
      Om = Qm(42310),
      nm = Qm(44401),
      gm = Qm(44387),
      Ym = Qm(44409),
      cm = Qm(44428);

    function Km(mm) {
      var xm, Qm;
      const am = (0, Om.g)();
      return am ? null === (xm = (0, Xm.d)(am.api, mm[0], mm[1], mm[2])) || void 0 === xm || null === (Qm = xm.persisted) || void 0 === Qm ? void 0 : Qm.shared : void 0
    }

    function ym(mm) {
      return `${mm[0]},${mm[1]},${mm[2]}`
    }
    const em = new Map;
    let Fm = null,
      bm = 0;

    function Vm() {
      return bm
    }

    function Dm(mm) {
      const xm = null !== Fm && Fm.key === ym(mm.pos) ? Fm.type : null;
      if (null === xm) return mm;
      let Qm = null;
      if ("Iron" === xm) {
        const {
          cachedPasskey: xm,
          ...am
        } = um(mm.pos);
        Qm = {
          Lg: null !== xm && void 0 !== xm ? xm : [0, 0, 0, 0],
          ...am
        }
      }
      return {
        ...mm,
        type: xm,
        ironChest: Qm
      }
    }

    function um(mm) {
      const xm = Km(mm),
        Qm = null === xm || void 0 === xm ? void 0 : xm.ownerDbId,
        am = function(mm) {
          var xm;
          let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Km(mm);
          const am = ym(mm),
            Xm = em.get(am);
          return Xm ? Xm.lastOpened < (null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.passkeyLastUpdated) && void 0 !== xm ? xm : 0) ? (em.delete(am), null) : [...Xm.Lg] : null
        }(mm, xm);
      return void 0 === Qm ? {
        cachedPasskey: am
      } : {
        ownerDbId: Qm,
        cachedPasskey: am
      }
    }(0, cm.k)(nm.c, (mm => {
      const xm = (0, Ym.f)(nm.c, mm);
      if (!(0, Ym.b)(xm) || xm.fQ) return;
      if (bm++, !xm.TQ || null === xm.sQ) return void(Fm = null);
      const Qm = ym(xm.sQ);
      Fm = {
        key: Qm,
        type: xm.dQ
      }, null !== xm.GQ && em.set(Qm, {
        Lg: [...xm.GQ],
        lastOpened: Date.now()
      })
    })), (0, cm.e)((() => {
      em.clear(), Fm = null, bm++
    })), (0, cm.i)((() => {
      am.k.LK("gameConnectionResumed"), null !== Fm && (Fm = null, bm++, am.k.LK("chestToggleFromServer", !1, !0))
    }));
    const Pm = {
        boardEditRequested: {
          watch: mm => (0, am.n)("EditBoard", (xm => {
            let {
              pos: Qm
            } = xm;
            if (null === Qm) return void mm(null);
            const am = (0, Om.g)(),
              Xm = (0, Om.q)();
            am && Xm && mm(Xm.readBoardToEdit(am.api, am.chunks, Qm))
          }))
        },
        ironChestOpenRequested: {
          watch: mm => (0, am.n)("OpenIronChest", (xm => {
            let {
              pos: Qm
            } = xm;
            mm(function(mm) {
              return {
                pos: mm,
                ...um(mm)
              }
            }(Qm))
          }))
        }
      },
      tm = {
        writeOnBoard(mm) {
          var xm;
          let {
            pos: Qm,
            text: am,
            zn: Xm,
            textSize: nm
          } = mm;
          null === (xm = (0, Om.g)()) || void 0 === xm || xm.send(gm.e.UpdateBoard, (0, gm.lb)({
            jn: Qm,
            qn: am,
            zn: Xm,
            Ln: nm
          }))
        },
        writeBook(mm) {
          var xm;
          let {
            pages: Qm,
            title: am,
            published: Xm
          } = mm;
          null === (xm = (0, Om.g)()) || void 0 === xm || xm.send(gm.e.UpdateBook, (0, gm.pb)({
            EK: Qm,
            BK: am,
            pK: Xm
          }))
        },
        writeNameTag(mm) {
          var xm;
          null === (xm = (0, Om.g)()) || void 0 === xm || xm.send(gm.e.UpdateNameTag, mm)
        },
        setCustomLobbyBlock(mm) {
          let {
            pos: xm,
            blockName: Qm
          } = mm;
          const am = (0, Om.q)(),
            Xm = (0, Om.g)();
          am && Xm && Xm.send(gm.e.SetCustomLobbyBlock, (0, gm.X)({
            qY: am.blockIdOf(Qm),
            jY: xm
          }))
        }
      }
  },
  44433: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => ym,
      h: () => nm,
      l: () => Km
    });
    var am = Qm(44376),
      Xm = Qm(8514),
      Om = Qm(42310);

    function nm() {
      var mm;
      const xm = null === (mm = (0, Om.g)()) || void 0 === mm ? void 0 : mm.api.localId;
      return void 0 === xm || xm === am.gd ? null : String(xm)
    }
    const gm = new Set;
    let Ym = null;

    function cm() {
      const mm = (0, Om.g)();
      if (null === mm) return;
      let xm = null;
      for (const am of gm) try {
        am.follow(mm)
      } catch (Qm) {
        xm ??= {
          error: Qm
        }
      }
      if (null !== xm) throw xm.error
    }

    function Km(mm) {
      let xm = null,
        Qm = null,
        am = !1;
      const nm = {
        follow(Xm) {
          if (am || Xm === xm) return;
          const Om = Qm;
          if (xm = Xm, Qm = null, null === Om || void 0 === Om || Om(), am) return;
          const nm = mm(Xm);
          am ? nm() : Qm = nm
        }
      };
      gm.add(nm), Ym ??= (0, Xm.m)(cm);
      const Km = () => {
          var mm;
          (am = !0, gm.delete(nm), 0 === gm.size) && (null === (mm = Ym) || void 0 === mm || mm(), Ym = null);
          const Xm = Qm;
          xm = null, Qm = null, null === Xm || void 0 === Xm || Xm()
        },
        ym = (0, Om.g)();
      if (null !== ym) try {
        nm.follow(ym)
      } catch (em) {
        throw Km(), em
      }
      return Km
    }

    function ym(mm, xm, Qm) {
      return {
        current: () => {
          const Qm = (0, Om.g)();
          return null === Qm ? xm : mm(Qm)()
        },
        watch: xm => Km((am => {
          const Xm = mm(am);
          let Om = Xm();
          return xm(Om), Qm((() => {
            const mm = Xm();
            mm !== Om && (Om = mm, xm(mm))
          }))
        }))
      }
    }
  },
  44430: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => cm
    });
    var am = Qm(42310),
      Xm = Qm(44433),
      Om = Qm(44439);

    function nm() {
      var mm, xm;
      return null !== (mm = null === (xm = (0, am.g)()) || void 0 === xm ? void 0 : xm.itemBridgeSources) && void 0 !== mm ? mm : Om.d
    }

    function gm(mm) {
      return {
        current: () => nm().states[mm].current(),
        watch: xm => (0, Xm.l)((Qm => {
          const am = Qm.itemBridgeSources.states[mm];
          return xm(am.current()), am.watch(xm)
        }))
      }
    }

    function Ym(mm) {
      return {
        watch: xm => (0, Xm.l)((Qm => Qm.itemBridgeSources.events[mm].watch(xm)))
      }
    }
    const cm = {
      states: {
        inventory: gm("inventory"),
        hotbar: gm("hotbar"),
        crafting: gm("crafting"),
        heldItemAim: gm("heldItemAim")
      },
      events: {
        hotbarSlotRequested: Ym("hotbarSlotRequested"),
        hotbarScrolled: Ym("hotbarScrolled"),
        numberKeyPressed: Ym("numberKeyPressed"),
        inventoryDropRequested: Ym("inventoryDropRequested"),
        chestToggled: Ym("chestToggled"),
        chestRefreshed: Ym("chestRefreshed"),
        inventorySynced: Ym("inventorySynced"),
        enchantingTableOpened: Ym("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: mm => nm().commands.selectHotbarSlot(mm),
        removeInventoryItem: mm => nm().commands.removeInventoryItem(mm),
        swapInventorySlots: mm => nm().commands.swapInventorySlots(mm),
        moveInventoryItem: mm => nm().commands.moveInventoryItem(mm),
        quickMoveInventoryItem: mm => nm().commands.quickMoveInventoryItem(mm),
        closeChest: mm => nm().commands.closeChest(mm),
        focusCrafting: mm => nm().commands.focusCrafting(mm),
        craftRecipe: mm => nm().commands.craftRecipe(mm),
        salvageItem: mm => nm().commands.salvageItem(mm),
        enchantItem: mm => nm().commands.enchantItem(mm)
      },
      queries: {
        enchantingOffer: mm => nm().queries.enchantingOffer(mm)
      }
    }
  },
  44379: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Sm,
      h: () => om,
      k: () => Tm,
      m: () => km,
      q: () => Am
    });
    var am = Qm(44454),
      Xm = Qm(715),
      Om = Qm(2724),
      nm = Qm(2742),
      gm = Qm(6955),
      Ym = Qm(42876),
      cm = Qm(1747),
      Km = Qm(42310),
      ym = Qm(8336),
      em = Qm(5031),
      Fm = Qm(44387),
      bm = Qm(44394),
      Vm = Qm(44430);
    let Dm = null;

    function um(mm) {
      const xm = new Map,
        Qm = Qm => {
          if ("string" !== typeof Qm) return;
          let am = xm.get(Qm);
          return void 0 === am && (am = mm(Qm), void 0 !== am && xm.set(Qm, am)), am
        };
      return new Proxy({}, {
        get: (mm, xm) => Qm(xm),
        has: (mm, xm) => void 0 !== Qm(xm)
      })
    }

    function Pm(mm) {
      const xm = (0, gm.e)(mm);
      return void 0 !== xm && (0, gm.f)(xm) === mm
    }

    function tm(mm) {
      var xm;
      const Qm = null === (xm = (0, Km.g)()) || void 0 === xm ? void 0 : xm.tables;
      if (void 0 === Qm || !Pm(mm)) return;
      const am = {
          displayName: Qm.getDisplayName(mm)
        },
        Xm = Qm.getItemStat(mm, "description");
      void 0 !== Xm && null !== Xm && (am.description = Xm);
      const {
        rootName: Om
      } = Qm.getMetaInfo(mm);
      Om !== mm && (am.rootName = Om);
      const nm = Qm.getItemStat(mm, "armourReduction");
      return void 0 !== nm && null !== nm && (am.armourReduction = nm), am
    }(0, Km.t)((mm => {
      Dm = mm
    }));
    const Jm = (0, nm.c)("DisplayName", "Description");

    function Am() {
      return Boolean(Om.d.get("useInventory") && Om.d.get("useFullInventory"))
    }
    let Zm = null;
    const km = {
        inventory: function() {
          const mm = Vm.d.states.inventory;
          let xm = null;
          const Qm = mm => {
            var Qm;
            return null === mm.chest ? mm : ((null === (Qm = xm) || void 0 === Qm ? void 0 : Qm.from) === mm && xm.chestVersion === (0, bm.d)() || (xm = {
              from: mm,
              chestVersion: (0, bm.d)(),
              view: {
                ...mm,
                chest: (0, bm.m)(mm.chest)
              }
            }), xm.view)
          };
          return {
            current: () => Qm(mm.current()),
            watch: xm => mm.watch((mm => {
              xm(Qm(mm))
            }))
          }
        }(),
        crafting: Vm.d.states.crafting,
        stationItems: {
          current() {
            var mm;
            return (null === (mm = Zm) || void 0 === mm ? void 0 : mm.namesVersion) !== (0, gm.j)() && (Zm = {
              namesVersion: (0, gm.j)(),
              items: {
                enchantable: um((mm => {
                  const xm = (0, gm.e)(mm);
                  return void 0 !== xm && null !== Dm && Dm.enchantmentPerksOf(xm).length > 0 || void 0
                })),
                salvageable: um((mm => !(!Pm(mm) || null === (0, Ym.e)(mm)) || void 0))
              }
            }), Zm.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let mm = null;
          const xm = () => {
            var xm;
            return (null === (xm = mm) || void 0 === xm ? void 0 : xm.namesVersion) !== (0, gm.j)() && (mm = {
              namesVersion: (0, gm.j)(),
              infos: um(tm)
            }), mm.infos
          };
          return {
            current: xm,
            watch: Qm => (0, nm.i)((am => {
              am.some(Jm) && (mm = null, Qm(xm()))
            }))
          }
        }(),
        creativeVisibility: (0, nm.f)((function() {
          const mm = {};
          for (const Xm of null !== (xm = null === (Qm = Dm) || void 0 === Qm ? void 0 : Qm.creativeItemIds()) && void 0 !== xm ? xm : []) {
            var xm, Qm, nm, Ym;
            const cm = (0, gm.f)(Xm);
            if (void 0 === cm) continue;
            const Km = null !== (nm = Om.d.get((0, am.h)(cm, "showInCreativeInven"))) && void 0 !== nm ? nm : null === (Ym = Dm) || void 0 === Ym ? void 0 : Ym.showInCreativeInvenOf(Xm);
            "boolean" === typeof Km && (mm[cm] = Km)
          }
          return {
            publicLobby: (0, Xm.w)((0, cm.e)().lobbyName),
            shownInGame: mm
          }
        }), ["connectedGameChanged"], (0, nm.c)("ShowInCreativeInven")),
        fullInventory: (0, nm.f)(Am, [], (0, nm.d)("useInventory", "useFullInventory"))
      },
      om = {
        inventoryDropRequested: Vm.d.events.inventoryDropRequested,
        chestToggled: Vm.d.events.chestToggled,
        chestRefreshed: Vm.d.events.chestRefreshed,
        inventorySynced: Vm.d.events.inventorySynced,
        enchantingTableOpened: Vm.d.events.enchantingTableOpened
      },
      Sm = {
        removeInventoryItem: Vm.d.commands.removeInventoryItem,
        swapInventorySlots: Vm.d.commands.swapInventorySlots,
        moveInventoryItem: Vm.d.commands.moveInventoryItem,
        quickMoveInventoryItem: Vm.d.commands.quickMoveInventoryItem,
        closeChest: Vm.d.commands.closeChest,
        setInventoryOpen(mm) {
          (0, ym.e)(em.t.InventoryOpen, mm ? em.t.InventoryOpen : 0)
        },
        focusCrafting: Vm.d.commands.focusCrafting,
        craftRecipe: Vm.d.commands.craftRecipe,
        salvageItem: Vm.d.commands.salvageItem,
        enchantItem: Vm.d.commands.enchantItem,
        changeIronChestPasskey(mm) {
          var xm;
          let {
            pos: Qm,
            Lg: am
          } = mm;
          null === (xm = (0, Km.g)()) || void 0 === xm || xm.send(Fm.e.ChangeIronChestPasskey, (0, Fm.l)({
            sQ: Qm,
            Lg: am
          }))
        },
        openIronChest(mm) {
          var xm;
          let {
            pos: Qm,
            Lg: am
          } = mm;
          null === (xm = (0, Km.g)()) || void 0 === xm || xm.send(Fm.e.OpenIronChest, (0, Fm.R)({
            sQ: Qm,
            Lg: am
          }))
        }
      },
      Tm = {
        enchantingOffer: Vm.d.queries.enchantingOffer
      }
  },
  44397: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => cm,
      e: () => Ym,
      i: () => gm
    });
    var am = Qm(1518),
      Xm = Qm(44376);
    const Om = new TextDecoder,
      nm = new TextEncoder;

    function gm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const nm = mm.queries.entityName(xm);
      if (nm === Xm.Nc) return;
      const gm = mm.memoryData(mm.scratch(), 4 + nm, 4, "entity_name's answer");
      if (!gm) return;
      const Ym = gm.getUint32(0, !0),
        cm = Om.decode(new Uint8Array(gm.buffer, gm.byteOffset + 4, nm));
      return (0, am.b)(cm, Qm, Ym === Xm.Zd ? null : Ym)
    }

    function Ym(mm, xm, Qm) {
      const am = nm.encode(Qm);
      if (am.length > Xm.Jb) return !1;
      const Om = mm.memoryView(Uint8Array, mm.scratch(), am.length, "has_effect's name");
      return !!Om && (Om.set(am), 1 === mm.queries.hasEffect(xm, am.length))
    }

    function cm(mm, xm, Qm, am) {
      const nm = mm.queries.blockData(xm, Qm, am);
      if (nm === Xm.Nc) return;
      const gm = mm.memoryView(Uint8Array, mm.scratch(), nm, "block_data's answer");
      return gm ? JSON.parse(Om.decode(gm)) : void 0
    }
  },
  42277: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am,
      h: () => Km,
      k: () => nm,
      l: () => Xm,
      o: () => gm,
      p: () => cm
    });
    class am extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Xm(mm) {
      return mm instanceof RangeError && /call stack/i.test(mm.message) || mm instanceof Error && "InternalError" === mm.name && /recursion/i.test(mm.message)
    }
    const Om = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function nm(mm) {
      var xm;
      return mm instanceof WebAssembly.RuntimeError || mm instanceof am || Xm(mm) && Om.test(null !== (xm = mm.stack) && void 0 !== xm ? xm : "")
    }

    function gm(mm, xm) {
      if (nm(mm)) throw mm;
      console.error(xm, mm)
    }

    function Ym(mm, xm, Qm, Xm, Om) {
      if (xm % Xm !== 0 || xm + Qm > mm.byteLength) throw new am(`${Om}: ${Qm} bytes at ${xm}, ${Xm}-aligned, outside ${mm.byteLength} bytes of memory`)
    }

    function cm(mm, xm, Qm, am, Xm) {
      return 0 === Qm ? null : (Ym(xm, Qm, am * mm.BYTES_PER_ELEMENT, mm.BYTES_PER_ELEMENT, Xm), new mm(xm, Qm, am))
    }

    function Km(mm, xm, Qm, am, Xm) {
      return 0 === xm ? null : (Ym(mm, xm, Qm, am, Xm), new DataView(mm, xm, Qm))
    }
  },
  42310: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am,
      f: () => um,
      g: () => Vm,
      h: () => Dm,
      l: () => em,
      m: () => Fm,
      q: () => Km,
      t: () => ym,
      x: () => bm
    });
    class am extends Error {
      constructor(mm) {
        super(`the join's code did not load: ${mm instanceof Error?mm.message:String(mm)}`, {
          cause: mm
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === mm || void 0 === mm ? void 0 : mm.request
      }
    }
    let Xm = null,
      Om = null,
      nm = null;
    const gm = [];
    let Ym = null;

    function cm(mm, xm) {
      try {
        mm(xm)
      } catch (Qm) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Qm)
      }
    }

    function Km() {
      return Ym
    }

    function ym(mm) {
      null === Ym ? gm.push(mm) : cm(mm, Ym)
    }

    function em(mm) {
      return Xm ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(140), Qm.e(228), Qm.e(107), Qm.e(267), Qm.e(310), Qm.e(167), Qm.e(293), Qm.e(137), Qm.e(314), Qm.e(349), Qm.e(350), Qm.e(112), Qm.e(114), Qm.e(292), Qm.e(171), Qm.e(271), Qm.e(60), Qm.e(128), Qm.e(351), Qm.e(337), Qm.e(324), Qm.e(309), Qm.e(82)]).then((() => Qm(45683))).then((xm => {
        xm.loadAudio(mm), Ym = xm;
        for (const mm of gm.splice(0)) cm(mm, xm);
        return xm
      })).catch((mm => {
        throw Xm = null, mm
      })), Xm
    }
    async function Fm(mm, xm) {
      try {
        const Qm = await em(mm);
        await Qm.loadClientGame(xm)
      } catch (Qm) {
        throw new am(Qm)
      }
    }

    function bm(mm, xm) {
      Om = {
        running: mm,
        shell: xm
      }
    }

    function Vm() {
      return nm
    }
    async function Dm(mm) {
      const xm = Om;
      if ((null === xm || void 0 === xm ? void 0 : xm.running) !== mm) throw new Error("the core's session has ended");
      const Qm = await em(xm.shell.audio).catch((mm => {
        throw new am(mm)
      }));
      if (null !== nm) return nm;
      if (Om !== xm || mm.isStopped) throw new Error("the core stopped while the game code loaded");
      if (nm = Qm.startGameHost(mm, xm.shell), null === nm) throw new Error("the core's shared tables didn't read, so the game can't start");
      return nm
    }

    function um() {
      null !== nm && (null !== Ym ? Ym.endGameHost(nm) : nm.closeGame()), nm = null, Om = null
    }
  },
  44454: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om,
      h: () => gm
    });
    var am = Qm(135),
      Xm = Qm(10523);
    const Om = new Set(Xm.j),
      nm = new Map;

    function gm(mm, xm) {
      let Qm = nm.get(xm);
      void 0 === Qm && (Qm = new Map, nm.set(xm, Qm));
      let Xm = Qm.get(mm);
      return void 0 === Xm && (Xm = `${mm}${(0,am.l)(xm)}`, Qm.set(mm, Xm)), Xm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);