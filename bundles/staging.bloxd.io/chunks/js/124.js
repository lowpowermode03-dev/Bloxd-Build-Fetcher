export const id = 124;
export const ids = [124];
export const modules = {
  8576: (mm, Hm, Um) => {
    Um.d(Hm, {
      $: () => Bm,
      B: () => Im,
      Bb: () => Lm,
      Cb: () => Xm,
      Cc: () => em,
      E: () => nm,
      Ec: () => Sm,
      Fb: () => cm,
      Gc: () => DH,
      I: () => PH,
      Ib: () => ym,
      Jb: () => Vm,
      Jc: () => xm,
      K: () => km,
      M: () => Tm,
      Nb: () => Wm,
      Nc: () => FH,
      Pb: () => Em,
      Q: () => BH,
      Sb: () => Om,
      T: () => lm,
      V: () => um,
      Wb: () => AH,
      X: () => Jm,
      Z: () => Dm,
      Zb: () => dH,
      _b: () => mH,
      b: () => qm,
      cb: () => dm,
      cc: () => fm,
      d: () => Qm,
      dc: () => Ym,
      e: () => Mm,
      eb: () => Am,
      ec: () => Gm,
      fc: () => tm,
      gc: () => jm,
      i: () => Km,
      ib: () => om,
      k: () => sm,
      kc: () => gm,
      l: () => pm,
      lb: () => hH,
      nc: () => rm,
      o: () => Rm,
      ob: () => bm,
      oc: () => wm,
      qb: () => am,
      rc: () => xH,
      s: () => Cm,
      sb: () => hm,
      tc: () => im,
      v: () => Zm,
      vb: () => Fm,
      wb: () => Pm,
      wc: () => HH,
      x: () => LH,
      xb: () => zm,
      z: () => Nm,
      zc: () => UH
    });
    const dm = 42,
      xm = 33.333333333333336,
      Am = {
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
      Dm = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Bm = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Pm = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Lm = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Fm = {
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
      hm = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      bm = 22,
      am = {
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
      km = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      Rm = {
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
      lm = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      Im = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      Nm = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      sm = {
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
      pm = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      Mm = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      Km = 16,
      Qm = 524288,
      qm = 1048576,
      cm = 8,
      Xm = 1,
      tm = {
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
      jm = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      Zm = 6,
      Cm = 1,
      nm = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      om = {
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
      zm = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Jm = {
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
      um = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Tm = 4,
      em = 4,
      Sm = 65535,
      rm = {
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
      gm = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      ym = 88,
      Em = 0,
      Vm = 24,
      Wm = 48,
      Om = 80,
      fm = {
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
      Gm = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      wm = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Ym = {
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
      im = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      mH = 65535,
      HH = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      UH = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      dH = 2,
      xH = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      AH = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      DH = {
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
      BH = {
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
      PH = {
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
      LH = 8,
      FH = {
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
      hH = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  44745: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Rm,
      e: () => sm,
      i: () => Nm,
      j: () => lm
    });
    var dm = Um(17),
      xm = Um(44747),
      Am = Um(42722),
      Dm = Um(44753),
      Bm = Um(44736),
      Pm = Um(44758),
      Lm = Um(44779);

    function Fm(mm) {
      var Hm, Um;
      const dm = (0, Am.h)();
      return dm ? null === (Hm = (0, xm.d)(dm.api, mm[0], mm[1], mm[2])) || void 0 === Hm || null === (Um = Hm.persisted) || void 0 === Um ? void 0 : Um.shared : void 0
    }

    function hm(mm) {
      return `${mm[0]},${mm[1]},${mm[2]}`
    }
    const bm = new Map;
    let am = null,
      km = 0;

    function Rm() {
      return km
    }

    function lm(mm) {
      const Hm = null !== am && am.key === hm(mm.pos) ? am.type : null;
      if (null === Hm) return mm;
      let Um = null;
      if ("Iron" === Hm) {
        const {
          cachedPasskey: Hm,
          ...dm
        } = Im(mm.pos);
        Um = {
          pP: null !== Hm && void 0 !== Hm ? Hm : [0, 0, 0, 0],
          ...dm
        }
      }
      return {
        ...mm,
        type: Hm,
        ironChest: Um
      }
    }

    function Im(mm) {
      const Hm = Fm(mm),
        Um = null === Hm || void 0 === Hm ? void 0 : Hm.ownerDbId,
        dm = function(mm) {
          var Hm;
          let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fm(mm);
          const dm = hm(mm),
            xm = bm.get(dm);
          return xm ? xm.lastOpened < (null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.passkeyLastUpdated) && void 0 !== Hm ? Hm : 0) ? (bm.delete(dm), null) : [...xm.pP] : null
        }(mm, Hm);
      return void 0 === Um ? {
        cachedPasskey: dm
      } : {
        ownerDbId: Um,
        cachedPasskey: dm
      }
    }(0, Lm.h)(Dm.d, (mm => {
      const Hm = (0, Pm.i)(Dm.d, mm);
      if (!(0, Pm.e)(Hm) || Hm.OA) return;
      if (km++, !Hm.gA || null === Hm.VA) return void(am = null);
      const Um = hm(Hm.VA);
      am = {
        key: Um,
        type: Hm.EA
      }, null !== Hm.WA && bm.set(Um, {
        pP: [...Hm.WA],
        lastOpened: Date.now()
      })
    })), (0, Lm.e)((() => {
      bm.clear(), am = null, km++
    })), (0, Lm.g)((() => {
      dm.l.Oh("gameConnectionResumed"), null !== am && (am = null, km++, dm.l.Oh("chestToggleFromServer", !1, !0))
    }));
    const Nm = {
        boardEditRequested: {
          watch: mm => (0, dm.p)("EditBoard", (Hm => {
            let {
              pos: Um
            } = Hm;
            if (null === Um) return void mm(null);
            const dm = (0, Am.h)(),
              xm = (0, Am.t)();
            dm && xm && mm(xm.readBoardToEdit(dm.api, dm.chunks, Um))
          }))
        },
        ironChestOpenRequested: {
          watch: mm => (0, dm.p)("OpenIronChest", (Hm => {
            let {
              pos: Um
            } = Hm;
            mm(function(mm) {
              return {
                pos: mm,
                ...Im(mm)
              }
            }(Um))
          }))
        }
      },
      sm = {
        writeOnBoard(mm) {
          var Hm;
          let {
            pos: Um,
            text: dm,
            GP: xm,
            textSize: Dm
          } = mm;
          null === (Hm = (0, Am.h)()) || void 0 === Hm || Hm.send(Bm.c.UpdateBoard, (0, Bm.cb)({
            OP: Um,
            fP: dm,
            GP: xm,
            wP: Dm
          }))
        },
        writeBook(mm) {
          var Hm;
          let {
            pages: Um,
            title: dm,
            published: xm
          } = mm;
          null === (Hm = (0, Am.h)()) || void 0 === Hm || Hm.send(Bm.c.UpdateBook, (0, Bm.eb)({
            FB: Um,
            hB: dm,
            bB: xm
          }))
        },
        writeNameTag(mm) {
          var Hm;
          null === (Hm = (0, Am.h)()) || void 0 === Hm || Hm.send(Bm.c.UpdateNameTag, mm)
        },
        setCustomLobbyBlock(mm) {
          let {
            pos: Hm,
            blockName: Um
          } = mm;
          const dm = (0, Am.t)(),
            xm = (0, Am.h)();
          dm && xm && xm.send(Bm.c.SetCustomLobbyBlock, (0, Bm.R)({
            XP: dm.blockIdOf(Um),
            vP: Hm
          }))
        }
      }
  },
  44790: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => hm,
      g: () => Dm,
      h: () => Fm
    });
    var dm = Um(44727),
      xm = Um(8555),
      Am = Um(42722);

    function Dm() {
      var mm;
      const Hm = null === (mm = (0, Am.h)()) || void 0 === mm ? void 0 : mm.api.localId;
      return void 0 === Hm || Hm === dm.Rc ? null : String(Hm)
    }
    const Bm = new Set;
    let Pm = null;

    function Lm() {
      const mm = (0, Am.h)();
      if (null === mm) return;
      let Hm = null;
      for (const dm of Bm) try {
        dm.follow(mm)
      } catch (Um) {
        Hm ??= {
          error: Um
        }
      }
      if (null !== Hm) throw Hm.error
    }

    function Fm(mm) {
      let Hm = null,
        Um = null,
        dm = !1;
      const Dm = {
        follow(xm) {
          if (dm || xm === Hm) return;
          const Am = Um;
          if (Hm = xm, Um = null, null === Am || void 0 === Am || Am(), dm) return;
          const Dm = mm(xm);
          dm ? Dm() : Um = Dm
        }
      };
      Bm.add(Dm), Pm ??= (0, xm.v)(Lm);
      const Fm = () => {
          var mm;
          (dm = !0, Bm.delete(Dm), 0 === Bm.size) && (null === (mm = Pm) || void 0 === mm || mm(), Pm = null);
          const xm = Um;
          Hm = null, Um = null, null === xm || void 0 === xm || xm()
        },
        hm = (0, Am.h)();
      if (null !== hm) try {
        Dm.follow(hm)
      } catch (bm) {
        throw Fm(), bm
      }
      return Fm
    }

    function hm(mm, Hm, Um) {
      return {
        current: () => {
          const Um = (0, Am.h)();
          return null === Um ? Hm : mm(Um)()
        },
        watch: Hm => Fm((dm => {
          const xm = mm(dm);
          let Am = xm();
          return Hm(Am), Um((() => {
            const mm = xm();
            mm !== Am && (Am = mm, Hm(mm))
          }))
        }))
      }
    }
  },
  44785: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Lm
    });
    var dm = Um(42722),
      xm = Um(44790),
      Am = Um(44792);

    function Dm() {
      var mm, Hm;
      return null !== (mm = null === (Hm = (0, dm.h)()) || void 0 === Hm ? void 0 : Hm.itemBridgeSources) && void 0 !== mm ? mm : Am.e
    }

    function Bm(mm) {
      return {
        current: () => Dm().states[mm].current(),
        watch: Hm => (0, xm.h)((Um => {
          const dm = Um.itemBridgeSources.states[mm];
          return Hm(dm.current()), dm.watch(Hm)
        }))
      }
    }

    function Pm(mm) {
      return {
        watch: Hm => (0, xm.h)((Um => Um.itemBridgeSources.events[mm].watch(Hm)))
      }
    }
    const Lm = {
      states: {
        inventory: Bm("inventory"),
        hotbar: Bm("hotbar"),
        crafting: Bm("crafting"),
        heldItemAim: Bm("heldItemAim")
      },
      events: {
        hotbarSlotRequested: Pm("hotbarSlotRequested"),
        hotbarScrolled: Pm("hotbarScrolled"),
        numberKeyPressed: Pm("numberKeyPressed"),
        inventoryDropRequested: Pm("inventoryDropRequested"),
        chestToggled: Pm("chestToggled"),
        chestRefreshed: Pm("chestRefreshed"),
        inventorySynced: Pm("inventorySynced"),
        enchantingTableOpened: Pm("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: mm => Dm().commands.selectHotbarSlot(mm),
        removeInventoryItem: mm => Dm().commands.removeInventoryItem(mm),
        swapInventorySlots: mm => Dm().commands.swapInventorySlots(mm),
        moveInventoryItem: mm => Dm().commands.moveInventoryItem(mm),
        quickMoveInventoryItem: mm => Dm().commands.quickMoveInventoryItem(mm),
        closeChest: mm => Dm().commands.closeChest(mm),
        focusCrafting: mm => Dm().commands.focusCrafting(mm),
        craftRecipe: mm => Dm().commands.craftRecipe(mm),
        salvageItem: mm => Dm().commands.salvageItem(mm),
        enchantItem: mm => Dm().commands.enchantItem(mm)
      },
      queries: {
        enchantingOffer: mm => Dm().queries.enchantingOffer(mm)
      }
    }
  },
  44729: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => cm,
      f: () => qm,
      g: () => Xm,
      h: () => Qm,
      i: () => Mm
    });
    var dm = Um(44803),
      xm = Um(780),
      Am = Um(2727),
      Dm = Um(2739),
      Bm = Um(6897),
      Pm = Um(43245),
      Lm = Um(1762),
      Fm = Um(42722),
      hm = Um(8343),
      bm = Um(4938),
      am = Um(44736),
      km = Um(44745),
      Rm = Um(44785);
    let lm = null;

    function Im(mm) {
      const Hm = new Map,
        Um = Um => {
          if ("string" !== typeof Um) return;
          let dm = Hm.get(Um);
          return void 0 === dm && (dm = mm(Um), void 0 !== dm && Hm.set(Um, dm)), dm
        };
      return new Proxy({}, {
        get: (mm, Hm) => Um(Hm),
        has: (mm, Hm) => void 0 !== Um(Hm)
      })
    }

    function Nm(mm) {
      const Hm = (0, Bm.e)(mm);
      return void 0 !== Hm && (0, Bm.i)(Hm) === mm
    }

    function sm(mm) {
      var Hm;
      const Um = null === (Hm = (0, Fm.h)()) || void 0 === Hm ? void 0 : Hm.tables;
      if (void 0 === Um || !Nm(mm)) return;
      const dm = {
          displayName: Um.getDisplayName(mm)
        },
        xm = Um.getItemStat(mm, "description");
      void 0 !== xm && null !== xm && (dm.description = xm);
      const {
        rootName: Am
      } = Um.getMetaInfo(mm);
      Am !== mm && (dm.rootName = Am);
      const Dm = Um.getItemStat(mm, "armourReduction");
      return void 0 !== Dm && null !== Dm && (dm.armourReduction = Dm), dm
    }(0, Fm.u)((mm => {
      lm = mm
    }));
    const pm = (0, Dm.g)("DisplayName", "Description");

    function Mm() {
      return Boolean(Am.c.get("useInventory") && Am.c.get("useFullInventory"))
    }
    let Km = null;
    const Qm = {
        inventory: function() {
          const mm = Rm.e.states.inventory;
          let Hm = null;
          const Um = mm => {
            var Um;
            return null === mm.chest ? mm : ((null === (Um = Hm) || void 0 === Um ? void 0 : Um.from) === mm && Hm.chestVersion === (0, km.d)() || (Hm = {
              from: mm,
              chestVersion: (0, km.d)(),
              view: {
                ...mm,
                chest: (0, km.j)(mm.chest)
              }
            }), Hm.view)
          };
          return {
            current: () => Um(mm.current()),
            watch: Hm => mm.watch((mm => {
              Hm(Um(mm))
            }))
          }
        }(),
        crafting: Rm.e.states.crafting,
        stationItems: {
          current() {
            var mm;
            return (null === (mm = Km) || void 0 === mm ? void 0 : mm.namesVersion) !== (0, Bm.k)() && (Km = {
              namesVersion: (0, Bm.k)(),
              items: {
                enchantable: Im((mm => {
                  const Hm = (0, Bm.e)(mm);
                  return void 0 !== Hm && null !== lm && lm.enchantmentPerksOf(Hm).length > 0 || void 0
                })),
                salvageable: Im((mm => !(!Nm(mm) || null === (0, Pm.c)(mm)) || void 0))
              }
            }), Km.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let mm = null;
          const Hm = () => {
            var Hm;
            return (null === (Hm = mm) || void 0 === Hm ? void 0 : Hm.namesVersion) !== (0, Bm.k)() && (mm = {
              namesVersion: (0, Bm.k)(),
              infos: Im(sm)
            }), mm.infos
          };
          return {
            current: Hm,
            watch: Um => (0, Dm.r)((dm => {
              dm.some(pm) && (mm = null, Um(Hm()))
            }))
          }
        }(),
        creativeVisibility: (0, Dm.l)((function() {
          const mm = {};
          for (const xm of null !== (Hm = null === (Um = lm) || void 0 === Um ? void 0 : Um.creativeItemIds()) && void 0 !== Hm ? Hm : []) {
            var Hm, Um, Dm, Pm;
            const Lm = (0, Bm.i)(xm);
            if (void 0 === Lm) continue;
            const Fm = null !== (Dm = Am.c.get((0, dm.g)(Lm, "showInCreativeInven"))) && void 0 !== Dm ? Dm : null === (Pm = lm) || void 0 === Pm ? void 0 : Pm.showInCreativeInvenOf(xm);
            "boolean" === typeof Fm && (mm[Lm] = Fm)
          }
          return {
            publicLobby: (0, xm.C)((0, Lm.b)().lobbyName),
            shownInGame: mm
          }
        }), ["connectedGameChanged"], (0, Dm.g)("ShowInCreativeInven")),
        fullInventory: (0, Dm.l)(Mm, [], (0, Dm.k)("useInventory", "useFullInventory"))
      },
      qm = {
        inventoryDropRequested: Rm.e.events.inventoryDropRequested,
        chestToggled: Rm.e.events.chestToggled,
        chestRefreshed: Rm.e.events.chestRefreshed,
        inventorySynced: Rm.e.events.inventorySynced,
        enchantingTableOpened: Rm.e.events.enchantingTableOpened
      },
      cm = {
        removeInventoryItem: Rm.e.commands.removeInventoryItem,
        swapInventorySlots: Rm.e.commands.swapInventorySlots,
        moveInventoryItem: Rm.e.commands.moveInventoryItem,
        quickMoveInventoryItem: Rm.e.commands.quickMoveInventoryItem,
        closeChest: Rm.e.commands.closeChest,
        setInventoryOpen(mm) {
          (0, hm.j)(bm.z.InventoryOpen, mm ? bm.z.InventoryOpen : 0)
        },
        focusCrafting: Rm.e.commands.focusCrafting,
        craftRecipe: Rm.e.commands.craftRecipe,
        salvageItem: Rm.e.commands.salvageItem,
        enchantItem: Rm.e.commands.enchantItem,
        changeIronChestPasskey(mm) {
          var Hm;
          let {
            pos: Um,
            pP: dm
          } = mm;
          null === (Hm = (0, Fm.h)()) || void 0 === Hm || Hm.send(am.c.ChangeIronChestPasskey, (0, am.j)({
            VA: Um,
            pP: dm
          }))
        },
        openIronChest(mm) {
          var Hm;
          let {
            pos: Um,
            pP: dm
          } = mm;
          null === (Hm = (0, Fm.h)()) || void 0 === Hm || Hm.send(am.c.OpenIronChest, (0, am.J)({
            VA: Um,
            pP: dm
          }))
        }
      },
      Xm = {
        enchantingOffer: Rm.e.queries.enchantingOffer
      }
  },
  44747: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Lm,
      f: () => Pm,
      g: () => Bm
    });
    var dm = Um(1533),
      xm = Um(44727);
    const Am = new TextDecoder,
      Dm = new TextEncoder;

    function Bm(mm, Hm) {
      const Um = mm.queries.entityName(Hm);
      if (Um === xm.Ac) return;
      const Dm = mm.memoryData(mm.scratch(), 4 + Um, 4, "entity_name's answer");
      if (!Dm) return;
      const Bm = Dm.getUint32(0, !0),
        Pm = Am.decode(new Uint8Array(Dm.buffer, Dm.byteOffset + 4, Um));
      return (0, dm.c)(Pm, !1, Bm === xm.Cd ? null : Bm)
    }

    function Pm(mm, Hm, Um) {
      const dm = Dm.encode(Um);
      if (dm.length > xm.Fb) return !1;
      const Am = mm.memoryView(Uint8Array, mm.scratch(), dm.length, "has_effect's name");
      return !!Am && (Am.set(dm), 1 === mm.queries.hasEffect(Hm, dm.length))
    }

    function Lm(mm, Hm, Um, dm) {
      const Dm = mm.queries.blockData(Hm, Um, dm);
      if (Dm === xm.Ac) return;
      const Bm = mm.memoryView(Uint8Array, mm.scratch(), Dm, "block_data's answer");
      return Bm ? JSON.parse(Am.decode(Bm)) : void 0
    }
  },
  42680: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      d: () => Fm,
      g: () => Dm,
      j: () => xm,
      l: () => Bm,
      m: () => Lm
    });
    class dm extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function xm(mm) {
      return mm instanceof RangeError && /call stack/i.test(mm.message) || mm instanceof Error && "InternalError" === mm.name && /recursion/i.test(mm.message)
    }
    const Am = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Dm(mm) {
      var Hm;
      return mm instanceof WebAssembly.RuntimeError || mm instanceof dm || xm(mm) && Am.test(null !== (Hm = mm.stack) && void 0 !== Hm ? Hm : "")
    }

    function Bm(mm, Hm) {
      if (Dm(mm)) throw mm;
      console.error(Hm, mm)
    }

    function Pm(mm, Hm, Um, xm, Am) {
      if (Hm % xm !== 0 || Hm + Um > mm.byteLength) throw new dm(`${Am}: ${Um} bytes at ${Hm}, ${xm}-aligned, outside ${mm.byteLength} bytes of memory`)
    }

    function Lm(mm, Hm, Um, dm, xm) {
      return 0 === Um ? null : (Pm(Hm, Um, dm * mm.BYTES_PER_ELEMENT, mm.BYTES_PER_ELEMENT, xm), new mm(Hm, Um, dm))
    }

    function Fm(mm, Hm, Um, dm, xm) {
      return 0 === Hm ? null : (Pm(mm, Hm, Um, dm, xm), new DataView(mm, Hm, Um))
    }
  },
  42722: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      d: () => Im,
      h: () => Rm,
      l: () => lm,
      n: () => bm,
      q: () => am,
      t: () => Fm,
      u: () => hm,
      x: () => km
    });
    class dm extends Error {
      constructor(mm) {
        super(`the join's code did not load: ${mm instanceof Error?mm.message:String(mm)}`, {
          cause: mm
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === mm || void 0 === mm ? void 0 : mm.request
      }
    }
    let xm = null,
      Am = null,
      Dm = null;
    const Bm = [];
    let Pm = null;

    function Lm(mm, Hm) {
      try {
        mm(Hm)
      } catch (Um) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Um)
      }
    }

    function Fm() {
      return Pm
    }

    function hm(mm) {
      null === Pm ? Bm.push(mm) : Lm(mm, Pm)
    }

    function bm(mm) {
      return xm ??= Promise.all([Um.e(102), Um.e(139), Um.e(227), Um.e(106), Um.e(265), Um.e(308), Um.e(166), Um.e(291), Um.e(136), Um.e(347), Um.e(348), Um.e(312), Um.e(111), Um.e(113), Um.e(290), Um.e(170), Um.e(269), Um.e(60), Um.e(127), Um.e(349), Um.e(335), Um.e(322), Um.e(307), Um.e(82)]).then((() => Um(46116))).then((Hm => {
        Hm.loadAudio(mm), Pm = Hm;
        for (const mm of Bm.splice(0)) Lm(mm, Hm);
        return Hm
      })).catch((mm => {
        throw xm = null, mm
      })), xm
    }
    async function am(mm, Hm) {
      try {
        const Um = await bm(mm);
        await Um.loadClientGame(Hm)
      } catch (Um) {
        throw new dm(Um)
      }
    }

    function km(mm, Hm) {
      Am = {
        running: mm,
        shell: Hm
      }
    }

    function Rm() {
      return Dm
    }
    async function lm(mm) {
      const Hm = Am;
      if ((null === Hm || void 0 === Hm ? void 0 : Hm.running) !== mm) throw new Error("the core's session has ended");
      const Um = await bm(Hm.shell.audio).catch((mm => {
        throw new dm(mm)
      }));
      if (null !== Dm) return Dm;
      if (Am !== Hm || mm.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Dm = Um.startGameHost(mm, Hm.shell), null === Dm) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Dm
    }

    function Im() {
      null !== Dm && (null !== Pm ? Pm.endGameHost(Dm) : Dm.closeGame()), Dm = null, Am = null
    }
  },
  44803: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      g: () => Bm
    });
    var dm = Um(151),
      xm = Um(10554);
    const Am = new Set(xm.g),
      Dm = new Map;

    function Bm(mm, Hm) {
      let Um = Dm.get(Hm);
      void 0 === Um && (Um = new Map, Dm.set(Hm, Um));
      let xm = Um.get(mm);
      return void 0 === xm && (xm = `${mm}${(0,dm.m)(Hm)}`, Um.set(mm, xm)), xm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);