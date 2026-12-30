export const id = 124;
export const ids = [124];
export const modules = {
  8645: (KK, wK, iK) => {
    iK.d(wK, {
      $: () => dK,
      $b: () => BK,
      A: () => PK,
      Bb: () => OK,
      Cc: () => Kw,
      D: () => cK,
      Db: () => QK,
      Ec: () => ww,
      F: () => JK,
      Hb: () => hK,
      Hc: () => oK,
      Ib: () => HK,
      J: () => Vw,
      Jb: () => yK,
      Kc: () => FK,
      L: () => jK,
      Lc: () => Aw,
      Mb: () => SK,
      N: () => eK,
      Nc: () => aK,
      Ob: () => mK,
      Qc: () => Qw,
      R: () => Xw,
      Sb: () => zK,
      Tb: () => TK,
      Ub: () => aw,
      V: () => RK,
      X: () => fK,
      Yb: () => iw,
      ac: () => GK,
      cb: () => XK,
      dc: () => lK,
      e: () => LK,
      g: () => IK,
      gb: () => VK,
      hc: () => EK,
      i: () => qK,
      jb: () => pK,
      k: () => gK,
      lc: () => NK,
      mb: () => AK,
      nb: () => MK,
      o: () => uK,
      ob: () => Ww,
      oc: () => bK,
      p: () => YK,
      pc: () => xK,
      q: () => tK,
      qb: () => vK,
      s: () => DK,
      sc: () => ZK,
      tb: () => sK,
      u: () => CK,
      vb: () => UK,
      w: () => rw,
      wc: () => kK,
      xb: () => WK,
      xc: () => pw,
      yb: () => rK,
      zc: () => nK
    });
    const pK = 42,
      aK = 33.333333333333336,
      AK = {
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
      XK = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      VK = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      rK = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      QK = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      WK = {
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
      UK = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      vK = 22,
      sK = {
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
      jK = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      tK = {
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
      RK = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      cK = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      PK = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      uK = {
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
      YK = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      qK = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      gK = 16,
      IK = 524288,
      LK = 1048576,
      HK = 8,
      hK = 1,
      NK = {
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
      bK = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      CK = 6,
      DK = 1,
      JK = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      MK = {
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
      OK = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      dK = {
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
      fK = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      eK = 4,
      oK = 4,
      FK = 65535,
      ZK = {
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
      xK = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      yK = 88,
      zK = 0,
      SK = 24,
      mK = 48,
      TK = 80,
      GK = {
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
      EK = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      kK = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      lK = {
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
      nK = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      BK = 65535,
      Kw = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      ww = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      iw = 2,
      pw = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      aw = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Aw = {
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
      Xw = {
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
      Vw = {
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
      rw = 8,
      Qw = {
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
      Ww = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  44422: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => tK,
      e: () => uK,
      h: () => PK,
      l: () => RK
    });
    var pK = iK(29),
      aK = iK(44427),
      AK = iK(42387),
      XK = iK(44434),
      VK = iK(44417),
      rK = iK(44436),
      QK = iK(44453);

    function WK(KK) {
      var wK, iK;
      const pK = (0, AK.j)();
      return pK ? null === (wK = (0, aK.d)(pK.api, KK[0], KK[1], KK[2])) || void 0 === wK || null === (iK = wK.persisted) || void 0 === iK ? void 0 : iK.shared : void 0
    }

    function UK(KK) {
      return `${KK[0]},${KK[1]},${KK[2]}`
    }
    const vK = new Map;
    let sK = null,
      jK = 0;

    function tK() {
      return jK
    }

    function RK(KK) {
      const wK = null !== sK && sK.key === UK(KK.pos) ? sK.type : null;
      if (null === wK) return KK;
      let iK = null;
      if ("Iron" === wK) {
        const {
          cachedPasskey: wK,
          ...pK
        } = cK(KK.pos);
        iK = {
          Vr: null !== wK && void 0 !== wK ? wK : [0, 0, 0, 0],
          ...pK
        }
      }
      return {
        ...KK,
        type: wK,
        ironChest: iK
      }
    }

    function cK(KK) {
      const wK = WK(KK),
        iK = null === wK || void 0 === wK ? void 0 : wK.ownerDbId,
        pK = function(KK) {
          var wK;
          let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WK(KK);
          const pK = UK(KK),
            aK = vK.get(pK);
          return aK ? aK.lastOpened < (null !== (wK = null === iK || void 0 === iK ? void 0 : iK.passkeyLastUpdated) && void 0 !== wK ? wK : 0) ? (vK.delete(pK), null) : [...aK.Vr] : null
        }(KK, wK);
      return void 0 === iK ? {
        cachedPasskey: pK
      } : {
        ownerDbId: iK,
        cachedPasskey: pK
      }
    }(0, QK.g)(XK.d, (KK => {
      const wK = (0, rK.g)(XK.d, KK);
      if (!(0, rK.e)(wK) || wK.FA) return;
      if (jK++, !wK.MA || null === wK.eA) return void(sK = null);
      const iK = UK(wK.eA);
      sK = {
        key: iK,
        type: wK.dA
      }, null !== wK.oA && vK.set(iK, {
        Vr: [...wK.oA],
        lastOpened: Date.now()
      })
    })), (0, QK.c)((() => {
      vK.clear(), sK = null, jK++
    })), (0, QK.f)((() => {
      pK.m.OU("gameConnectionResumed"), null !== sK && (sK = null, jK++, pK.m.OU("chestToggleFromServer", !1, !0))
    }));
    const PK = {
        boardEditRequested: {
          watch: KK => (0, pK.o)("EditBoard", (wK => {
            let {
              pos: iK
            } = wK;
            if (null === iK) return void KK(null);
            const pK = (0, AK.j)(),
              aK = (0, AK.r)();
            pK && aK && KK(aK.readBoardToEdit(pK.api, pK.chunks, iK))
          }))
        },
        ironChestOpenRequested: {
          watch: KK => (0, pK.o)("OpenIronChest", (wK => {
            let {
              pos: iK
            } = wK;
            KK(function(KK) {
              return {
                pos: KK,
                ...cK(KK)
              }
            }(iK))
          }))
        }
      },
      uK = {
        writeOnBoard(KK) {
          var wK;
          let {
            pos: iK,
            text: pK,
            er: aK,
            textSize: XK
          } = KK;
          null === (wK = (0, AK.j)()) || void 0 === wK || wK.send(VK.c.UpdateBoard, (0, VK._)({
            Mr: iK,
            dr: pK,
            er: aK,
            Fr: XK
          }))
        },
        writeBook(KK) {
          var wK;
          let {
            pages: iK,
            title: pK,
            published: aK
          } = KK;
          null === (wK = (0, AK.j)()) || void 0 === wK || wK.send(VK.c.UpdateBook, (0, VK.cb)({
            nX: iK,
            BX: pK,
            KV: aK
          }))
        },
        writeNameTag(KK) {
          var wK;
          null === (wK = (0, AK.j)()) || void 0 === wK || wK.send(VK.c.UpdateNameTag, KK)
        },
        setCustomLobbyBlock(KK) {
          let {
            pos: wK,
            blockName: iK
          } = KK;
          const pK = (0, AK.r)(),
            aK = (0, AK.j)();
          pK && aK && aK.send(VK.c.SetCustomLobbyBlock, (0, VK.O)({
            jr: pK.blockIdOf(iK),
            sr: wK
          }))
        }
      }
  },
  44458: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => UK,
      d: () => XK,
      g: () => WK
    });
    var pK = iK(44404),
      aK = iK(8627),
      AK = iK(42387);

    function XK() {
      var KK;
      const wK = null === (KK = (0, AK.j)()) || void 0 === KK ? void 0 : KK.api.localId;
      return void 0 === wK || wK === pK.Nc ? null : String(wK)
    }
    const VK = new Set;
    let rK = null;

    function QK() {
      const KK = (0, AK.j)();
      if (null === KK) return;
      let wK = null;
      for (const pK of VK) try {
        pK.follow(KK)
      } catch (iK) {
        wK ??= {
          error: iK
        }
      }
      if (null !== wK) throw wK.error
    }

    function WK(KK) {
      let wK = null,
        iK = null,
        pK = !1;
      const XK = {
        follow(aK) {
          if (pK || aK === wK) return;
          const AK = iK;
          if (wK = aK, iK = null, null === AK || void 0 === AK || AK(), pK) return;
          const XK = KK(aK);
          pK ? XK() : iK = XK
        }
      };
      VK.add(XK), rK ??= (0, aK.p)(QK);
      const WK = () => {
          var KK;
          (pK = !0, VK.delete(XK), 0 === VK.size) && (null === (KK = rK) || void 0 === KK || KK(), rK = null);
          const aK = iK;
          wK = null, iK = null, null === aK || void 0 === aK || aK()
        },
        UK = (0, AK.j)();
      if (null !== UK) try {
        XK.follow(UK)
      } catch (vK) {
        throw WK(), vK
      }
      return WK
    }

    function UK(KK, wK, iK) {
      return {
        current: () => {
          const iK = (0, AK.j)();
          return null === iK ? wK : KK(iK)()
        },
        watch: wK => WK((pK => {
          const aK = KK(pK);
          let AK = aK();
          return wK(AK), iK((() => {
            const KK = aK();
            KK !== AK && (AK = KK, wK(KK))
          }))
        }))
      }
    }
  },
  44455: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => QK
    });
    var pK = iK(42387),
      aK = iK(44458),
      AK = iK(44467);

    function XK() {
      var KK, wK;
      return null !== (KK = null === (wK = (0, pK.j)()) || void 0 === wK ? void 0 : wK.itemBridgeSources) && void 0 !== KK ? KK : AK.e
    }

    function VK(KK) {
      return {
        current: () => XK().states[KK].current(),
        watch: wK => (0, aK.g)((iK => {
          const pK = iK.itemBridgeSources.states[KK];
          return wK(pK.current()), pK.watch(wK)
        }))
      }
    }

    function rK(KK) {
      return {
        watch: wK => (0, aK.g)((iK => iK.itemBridgeSources.events[KK].watch(wK)))
      }
    }
    const QK = {
      states: {
        inventory: VK("inventory"),
        hotbar: VK("hotbar"),
        crafting: VK("crafting"),
        heldItemAim: VK("heldItemAim")
      },
      events: {
        hotbarSlotRequested: rK("hotbarSlotRequested"),
        hotbarScrolled: rK("hotbarScrolled"),
        numberKeyPressed: rK("numberKeyPressed"),
        inventoryDropRequested: rK("inventoryDropRequested"),
        chestToggled: rK("chestToggled"),
        chestRefreshed: rK("chestRefreshed"),
        inventorySynced: rK("inventorySynced"),
        enchantingTableOpened: rK("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: KK => XK().commands.selectHotbarSlot(KK),
        removeInventoryItem: KK => XK().commands.removeInventoryItem(KK),
        swapInventorySlots: KK => XK().commands.swapInventorySlots(KK),
        moveInventoryItem: KK => XK().commands.moveInventoryItem(KK),
        quickMoveInventoryItem: KK => XK().commands.quickMoveInventoryItem(KK),
        closeChest: KK => XK().commands.closeChest(KK),
        focusCrafting: KK => XK().commands.focusCrafting(KK),
        craftRecipe: KK => XK().commands.craftRecipe(KK),
        salvageItem: KK => XK().commands.salvageItem(KK),
        enchantItem: KK => XK().commands.enchantItem(KK)
      },
      queries: {
        enchantingOffer: KK => XK().queries.enchantingOffer(KK)
      }
    }
  },
  44410: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => HK,
      d: () => LK,
      g: () => hK,
      k: () => IK,
      l: () => qK
    });
    var pK = iK(44482),
      aK = iK(710),
      AK = iK(2765),
      XK = iK(2778),
      VK = iK(6918),
      rK = iK(42912),
      QK = iK(1787),
      WK = iK(42387),
      UK = iK(8414),
      vK = iK(4964),
      sK = iK(44417),
      jK = iK(44422),
      tK = iK(44455);
    let RK = null;

    function cK(KK) {
      const wK = new Map,
        iK = iK => {
          if ("string" !== typeof iK) return;
          let pK = wK.get(iK);
          return void 0 === pK && (pK = KK(iK), void 0 !== pK && wK.set(iK, pK)), pK
        };
      return new Proxy({}, {
        get: (KK, wK) => iK(wK),
        has: (KK, wK) => void 0 !== iK(wK)
      })
    }

    function PK(KK) {
      const wK = (0, VK.b)(KK);
      return void 0 !== wK && (0, VK.f)(wK) === KK
    }

    function uK(KK) {
      var wK;
      const iK = null === (wK = (0, WK.j)()) || void 0 === wK ? void 0 : wK.tables;
      if (void 0 === iK || !PK(KK)) return;
      const pK = {
          displayName: iK.getDisplayName(KK)
        },
        aK = iK.getItemStat(KK, "description");
      void 0 !== aK && null !== aK && (pK.description = aK);
      const {
        rootName: AK
      } = iK.getMetaInfo(KK);
      AK !== KK && (pK.rootName = AK);
      const XK = iK.getItemStat(KK, "armourReduction");
      return void 0 !== XK && null !== XK && (pK.armourReduction = XK), pK
    }(0, WK.t)((KK => {
      RK = KK
    }));
    const YK = (0, XK.f)("DisplayName", "Description");

    function qK() {
      return Boolean(AK.e.get("useInventory") && AK.e.get("useFullInventory"))
    }
    let gK = null;
    const IK = {
        inventory: function() {
          const KK = tK.b.states.inventory;
          let wK = null;
          const iK = KK => {
            var iK;
            return null === KK.chest ? KK : ((null === (iK = wK) || void 0 === iK ? void 0 : iK.from) === KK && wK.chestVersion === (0, jK.d)() || (wK = {
              from: KK,
              chestVersion: (0, jK.d)(),
              view: {
                ...KK,
                chest: (0, jK.l)(KK.chest)
              }
            }), wK.view)
          };
          return {
            current: () => iK(KK.current()),
            watch: wK => KK.watch((KK => {
              wK(iK(KK))
            }))
          }
        }(),
        crafting: tK.b.states.crafting,
        stationItems: {
          current() {
            var KK;
            return (null === (KK = gK) || void 0 === KK ? void 0 : KK.namesVersion) !== (0, VK.i)() && (gK = {
              namesVersion: (0, VK.i)(),
              items: {
                enchantable: cK((KK => {
                  const wK = (0, VK.b)(KK);
                  return void 0 !== wK && null !== RK && RK.enchantmentPerksOf(wK).length > 0 || void 0
                })),
                salvageable: cK((KK => !(!PK(KK) || null === (0, rK.b)(KK)) || void 0))
              }
            }), gK.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let KK = null;
          const wK = () => {
            var wK;
            return (null === (wK = KK) || void 0 === wK ? void 0 : wK.namesVersion) !== (0, VK.i)() && (KK = {
              namesVersion: (0, VK.i)(),
              infos: cK(uK)
            }), KK.infos
          };
          return {
            current: wK,
            watch: iK => (0, XK.q)((pK => {
              pK.some(YK) && (KK = null, iK(wK()))
            }))
          }
        }(),
        creativeVisibility: (0, XK.m)((function() {
          const KK = {};
          for (const aK of null !== (wK = null === (iK = RK) || void 0 === iK ? void 0 : iK.creativeItemIds()) && void 0 !== wK ? wK : []) {
            var wK, iK, XK, rK;
            const QK = (0, VK.f)(aK);
            if (void 0 === QK) continue;
            const WK = null !== (XK = AK.e.get((0, pK.e)(QK, "showInCreativeInven"))) && void 0 !== XK ? XK : null === (rK = RK) || void 0 === rK ? void 0 : rK.showInCreativeInvenOf(aK);
            "boolean" === typeof WK && (KK[QK] = WK)
          }
          return {
            publicLobby: (0, aK.B)((0, QK.b)().lobbyName),
            shownInGame: KK
          }
        }), ["connectedGameChanged"], (0, XK.f)("ShowInCreativeInven")),
        fullInventory: (0, XK.m)(qK, [], (0, XK.i)("useInventory", "useFullInventory"))
      },
      LK = {
        inventoryDropRequested: tK.b.events.inventoryDropRequested,
        chestToggled: tK.b.events.chestToggled,
        chestRefreshed: tK.b.events.chestRefreshed,
        inventorySynced: tK.b.events.inventorySynced,
        enchantingTableOpened: tK.b.events.enchantingTableOpened
      },
      HK = {
        removeInventoryItem: tK.b.commands.removeInventoryItem,
        swapInventorySlots: tK.b.commands.swapInventorySlots,
        moveInventoryItem: tK.b.commands.moveInventoryItem,
        quickMoveInventoryItem: tK.b.commands.quickMoveInventoryItem,
        closeChest: tK.b.commands.closeChest,
        setInventoryOpen(KK) {
          (0, UK.g)(vK.u.InventoryOpen, KK ? vK.u.InventoryOpen : 0)
        },
        focusCrafting: tK.b.commands.focusCrafting,
        craftRecipe: tK.b.commands.craftRecipe,
        salvageItem: tK.b.commands.salvageItem,
        enchantItem: tK.b.commands.enchantItem,
        changeIronChestPasskey(KK) {
          var wK;
          let {
            pos: iK,
            Vr: pK
          } = KK;
          null === (wK = (0, WK.j)()) || void 0 === wK || wK.send(sK.c.ChangeIronChestPasskey, (0, sK.m)({
            eA: iK,
            Vr: pK
          }))
        },
        openIronChest(KK) {
          var wK;
          let {
            pos: iK,
            Vr: pK
          } = KK;
          null === (wK = (0, WK.j)()) || void 0 === wK || wK.send(sK.c.OpenIronChest, (0, sK.J)({
            eA: iK,
            Vr: pK
          }))
        }
      },
      hK = {
        enchantingOffer: tK.b.queries.enchantingOffer
      }
  },
  44427: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => QK,
      f: () => rK,
      h: () => VK
    });
    var pK = iK(1561),
      aK = iK(44404);
    const AK = new TextDecoder,
      XK = new TextEncoder;

    function VK(KK, wK) {
      const iK = KK.queries.entityName(wK);
      if (iK === aK.zc) return;
      const XK = KK.memoryData(KK.scratch(), 4 + iK, 4, "entity_name's answer");
      if (!XK) return;
      const VK = XK.getUint32(0, !0),
        rK = AK.decode(new Uint8Array(XK.buffer, XK.byteOffset + 4, iK));
      return (0, pK.c)(rK, !1, VK === aK.Ed ? null : VK)
    }

    function rK(KK, wK, iK) {
      const pK = XK.encode(iK);
      if (pK.length > aK.zb) return !1;
      const AK = KK.memoryView(Uint8Array, KK.scratch(), pK.length, "has_effect's name");
      return !!AK && (AK.set(pK), 1 === KK.queries.hasEffect(wK, pK.length))
    }

    function QK(KK, wK, iK, pK) {
      const XK = KK.queries.blockData(wK, iK, pK);
      if (XK === aK.zc) return;
      const VK = KK.memoryView(Uint8Array, KK.scratch(), XK, "block_data's answer");
      return VK ? JSON.parse(AK.decode(VK)) : void 0
    }
  },
  42339: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => pK,
      d: () => WK,
      h: () => XK,
      l: () => aK,
      p: () => VK,
      q: () => QK
    });
    class pK extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function aK(KK) {
      return KK instanceof RangeError && /call stack/i.test(KK.message) || KK instanceof Error && "InternalError" === KK.name && /recursion/i.test(KK.message)
    }
    const AK = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function XK(KK) {
      var wK;
      return KK instanceof WebAssembly.RuntimeError || KK instanceof pK || aK(KK) && AK.test(null !== (wK = KK.stack) && void 0 !== wK ? wK : "")
    }

    function VK(KK, wK) {
      if (XK(KK)) throw KK;
      console.error(wK, KK)
    }

    function rK(KK, wK, iK, aK, AK) {
      if (wK % aK !== 0 || wK + iK > KK.byteLength) throw new pK(`${AK}: ${iK} bytes at ${wK}, ${aK}-aligned, outside ${KK.byteLength} bytes of memory`)
    }

    function QK(KK, wK, iK, pK, aK) {
      return 0 === iK ? null : (rK(wK, iK, pK * KK.BYTES_PER_ELEMENT, KK.BYTES_PER_ELEMENT, aK), new KK(wK, iK, pK))
    }

    function WK(KK, wK, iK, pK, aK) {
      return 0 === wK ? null : (rK(KK, wK, iK, pK, aK), new DataView(KK, wK, iK))
    }
  },
  42387: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      g: () => cK,
      j: () => tK,
      m: () => RK,
      o: () => vK,
      q: () => sK,
      r: () => WK,
      t: () => UK,
      u: () => jK
    });
    class pK extends Error {
      constructor(KK) {
        super(`the join's code did not load: ${KK instanceof Error?KK.message:String(KK)}`, {
          cause: KK
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === KK || void 0 === KK ? void 0 : KK.request
      }
    }
    let aK = null,
      AK = null,
      XK = null;
    const VK = [];
    let rK = null;

    function QK(KK, wK) {
      try {
        KK(wK)
      } catch (iK) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", iK)
      }
    }

    function WK() {
      return rK
    }

    function UK(KK) {
      null === rK ? VK.push(KK) : QK(KK, rK)
    }

    function vK(KK) {
      return aK ??= Promise.all([iK.e(102), iK.e(139), iK.e(227), iK.e(106), iK.e(265), iK.e(308), iK.e(166), iK.e(291), iK.e(136), iK.e(347), iK.e(348), iK.e(312), iK.e(111), iK.e(113), iK.e(290), iK.e(170), iK.e(269), iK.e(60), iK.e(127), iK.e(349), iK.e(335), iK.e(322), iK.e(307), iK.e(82)]).then((() => iK(45786))).then((wK => {
        wK.loadAudio(KK), rK = wK;
        for (const KK of VK.splice(0)) QK(KK, wK);
        return wK
      })).catch((KK => {
        throw aK = null, KK
      })), aK
    }
    async function sK(KK, wK) {
      try {
        const iK = await vK(KK);
        await iK.loadClientGame(wK)
      } catch (iK) {
        throw new pK(iK)
      }
    }

    function jK(KK, wK) {
      AK = {
        running: KK,
        shell: wK
      }
    }

    function tK() {
      return XK
    }
    async function RK(KK) {
      const wK = AK;
      if ((null === wK || void 0 === wK ? void 0 : wK.running) !== KK) throw new Error("the core's session has ended");
      const iK = await vK(wK.shell.audio).catch((KK => {
        throw new pK(KK)
      }));
      if (null !== XK) return XK;
      if (AK !== wK || KK.isStopped) throw new Error("the core stopped while the game code loaded");
      if (XK = iK.startGameHost(KK, wK.shell), null === XK) throw new Error("the core's shared tables didn't read, so the game can't start");
      return XK
    }

    function cK() {
      null !== XK && (null !== rK ? rK.endGameHost(XK) : XK.closeGame()), XK = null, AK = null
    }
  },
  44482: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      e: () => VK
    });
    var pK = iK(146),
      aK = iK(10680);
    const AK = new Set(aK.k),
      XK = new Map;

    function VK(KK, wK) {
      let iK = XK.get(wK);
      void 0 === iK && (iK = new Map, XK.set(wK, iK));
      let aK = iK.get(KK);
      return void 0 === aK && (aK = `${KK}${(0,pK.m)(wK)}`, iK.set(KK, aK)), aK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);