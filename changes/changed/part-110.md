# Changed — Bundle Modifications Report (Part 110 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `110 / 182` (**267** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 109](part-109.md) · [Part 111 →](part-111.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/331.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/331.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824)

#### 4. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L244-L246` → after: `L197-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L197-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L197-L207) · [Before (L244-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L244-L246)

```diff
-         emoteWheel: kh.g,
-         quickChatWheel: wh.b,
-         actionWheel: lh.p
+         type: "Arena",
+         title: "Battle Arena",
+         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
+         smallPicture: "battle_arena",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L248-L291` → after: `L209-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L209-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L209-L221) · [Before (L248-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L248-L291)

```diff
-       ih = Object.keys(Ch),
-       Yh = "dead",
-       Qh = hh => (0, Hh.u)().includes(hh),
-       Lh = [{
-         isOpen: kh.k,
-         openButton: () => (0, vh.j)("emoteWheel"),
-         aim: hh => {
-           Vh.i.OW("emoteWheelPadAim", hh)
-         },
-         commit: hh => {
-           Vh.i.OW("requestEmoteWheelPadCommit", hh)
-         },
-         close: () => {
-           Vh.i.OW("requestEmoteWheelClose")
-         }
-       }, {
- ... (28 more removed lines; see GitHub link above)
+       vx = {
+         type: "Arena",
+         title: "Goldrush",
+         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
+         smallPicture: "goldrushThumbnail",
+         largePicture: "goldrushThumbnailLarge",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L293-L343` → after: `L223-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L223-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L223-L232) · [Before (L293-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L293-L343)

```diff
-       dh = hh => (0, vh.P)(hh.openButton()),
-       Ih = (hh, bh) => !(0, nh.C)(hh.frame.values, bh);
-     var Jh = Bh(19),
-       Sh = Bh(2129),
-       ah = Bh(7139),
-       Nh = Bh(13429),
-       gh = Bh(12918),
-       Fh = Bh(1851),
-       sh = Bh(2249),
-       qh = Bh(13389),
-       zh = Bh(13544),
-       ch = Bh(2639),
-       Dh = Bh(13480),
-       jh = Bh(13476),
-       eh = Bh(13432);
-     class Gh {
- ... (35 more removed lines; see GitHub link above)
+       cx = {
+         type: "Arena",
+         title: "Walls",
+         description: "Prepare with your team before the walls comes down and you need to fight to the death!",
+         smallPicture: "wallsThumbnail2",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L473-L474` → after: `L235-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L235-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L235-L251) · [Before (L473-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L473-L474)

```diff
-         running: !1,
-         latchedAtMs: -1 / 0
+         type: "Arena",
+         title: "Dodge Bow",
+         description: "Runners use speed and cover to survive until the timer ends. Hunters use bows, trying to eliminate all runners before time runs out.",
+         smallPicture: "image-c",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:65e726de81c0cd0bf02d97",
+           measurementId: "G-KYV287K7XD"
+         },
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L476-L713` → after: `L253-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L253-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L253-L271) · [Before (L476-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L476-L713)

```diff
-       Tb = hh => {
-         const bh = {
-           x: 0,
-           y: 0,
-           magnitude: 0,
-           headingOffset: 0,
-           jumpHeld: !1,
-           jumpPressed: !1,
-           running: !1,
-           sprintHeld: !1
-         };
-         let Bh = Wb;
-         const kh = new bb,
-           Oh = Vh.i.subscribe("appManagerUpdated|activeInputDevice", (bh => {
-             hh.deviceChanged(bh)
-           }));
- ... (222 more removed lines; see GitHub link above)
+       yx = {
+         type: "Arena",
+         title: "BattleBox",
+         description: "Battle other teams in rounds!",
+         largePicture: "bloxd_battlebox_thumbnail_large",
+         smallPicture: "bloxd_battlebox_thumbnail_small",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         countdownInformation: {
+           type: "releaseCountdown",
+           previewText: "general:comingSoon",
+           countdownStartTime: new Date("2025-08-13T12:00:00Z"),
+           countdownToTime: new Date("2025-08-18T13:30:00Z")
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L724-L725` → after: `L274-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L274-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L274-L285) · [Before (L724-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L724-L725)

```diff
-         SpecialAction1: Qb("SpecialAction1"),
-         SpecialAction2: Qb("SpecialAction2")
+         type: "Simulator",
+         title: "game:petSim",
+         description: "game:petSimDescription",
+         smallPicture: "bloxd_pet_sim_thumbnail_small_1",
+         largePicture: "bloxd_pet_sim_thumbnail_large_1",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L727-L728` → after: `L287-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L287-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L287-L296) · [Before (L727-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L727-L728)

```diff
-       Fb = (hh, bh) => {
-         (0, ib.s)(Xb._.PadAction, hh, 0, 0, (0, ib.o)(bh, performance.now()))
+       Fx = {
+         type: "Shooting",
+         title: "Defusal",
+         description: "Defuse or detonate the spike!",
+         smallPicture: "thumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L730-L731` → after: `L298-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L298-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L298-L306) · [Before (L730-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L730-L731)

```diff
-       sb = hh => {
-         Fb(hh, fb.ud.Down)
+       bx = {
+         type: "Arena",
+         title: "Capture the Flag",
+         description: "Classic 'Capture the Flag' with kits.",
+         smallPicture: "ctf",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: []
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L733-L734` → after: `L308-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L308-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L308-L325) · [Before (L733-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L733-L734)

```diff
-       qb = hh => {
-         Fb(hh, 0)
+       Vx = {
+         type: "Arena",
+         title: "Conqueror",
+         description: "Make tactical choices to conquer your enemies!",
+         smallPicture: "duos_combined_pic",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:c3d095738f8bde05f02d97",
+           measurementId: "G-SCYFMGGGEW"
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L736-L737` → after: `L327-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L327-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L327-L338) · [Before (L736-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L736-L737)

```diff
-       zb = hh => {
-         sb(hh), qb(hh)
+       Dx = {
+         type: "Arena",
+         title: "Capture the Flag",
+         description: "Capture the flag to win! It's that simple!",
+         smallPicture: "bloxd_capture_the_flag_thumbnail_small",
+         largePicture: "bloxd_capture_the_flag_thumbnail_large",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: []
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L739-L741` → after: `L340-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L340-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L340-L349) · [Before (L739-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L739-L741)

```diff
-       cb = () => {
-         const hh = (0, wb.h)();
-         return null !== hh && void 0 !== hh && hh.isCoreRunning ? hh : null
+       ux = {
+         type: "Survival",
+         title: "Survival Royale",
+         description: "Fortnite but way better ofc ;)",
+         smallPicture: "survivalRoyale",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L743-L765` → after: `L351-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L351-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L351-L366) · [Before (L743-L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L743-L765)

```diff
-       Db = hh => fb.r.playerFlags(hh.api.apiView, 0),
-       jb = hh => null !== hh && fb.r.targetBlockId(hh.api.apiView, 0) !== fb.ed,
-       eb = () => {
-         const hh = (0, xh.c)(),
-           bh = new oh;
-         let Bh = !1;
-         const Vh = (hh, bh) => {
-             (0, ib.s)(Xb._.PadLook, fb.Ed.Rate, hh, bh, 0)
-           },
-           kh = () => {
-             Bh = !1, bh.reset(), Vh(0, 0)
-           };
-         return {
-           update: (xh, kh, Oh) => {
-             Bh || (hh.discardPending(), Bh = !0);
-             const vh = Wh(bh, xh, kh, Oh, performance.now());
- ... (7 more removed lines; see GitHub link above)
+       Px = {
+         type: "Parkour",
+         title: "Parkour Builder",
+         description: "Race through a parkour map with a twist - each round, you get to add a new block to the course!",
+         smallPicture: "uchThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         visibleBetweenDates: {
+           startDate: new Date("2025-10-24T14:00:00Z"),
+           endDate: new Date("2025-10-25T14:00:00Z")
+         },
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L767-L769` → after: `L368-L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L368-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L368-L377) · [Before (L767-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L767-L769)

```diff
-       Gb = () => {
-         const hh = cb();
-         return null !== hh && 0 !== (Db(hh) & fb.Ld.PadSneakToggled)
+       tx = {
+         type: "Arena",
+         title: "The Pit",
+         description: "Jump in the pit, beat everyone else!",
+         smallPicture: "thePitThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L771-L891` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L379-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L379-L390) · [Before (L771-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L771-L891)

```diff
-       yb = () => {
-         const hh = (hh => {
-           const bh = hh => function() {
-             return (0, Cb.c)(), hh(...arguments)
-           };
-           return {
-             primaryFireDown: bh((hh => (Fb(Lb, fb.ud.Down | (hh ? fb.ud.Repeat : 0)), 0))),
-             primaryFireUp: bh((() => {
-               qb(Lb)
-             })),
-             altFireDown: bh((() => (sb(pb), 0))),
-             altFireUp: bh((() => {
-               qb(pb)
-             })),
-             jumpDown: bh((() => {
-               zb(Ib)
- ... (105 more removed lines; see GitHub link above)
+       Jx = {
+         type: "Racing",
+         title: "Rush Racing",
+         description: "Compete against other players in a fast-paced racing game!",
+         smallPicture: "racing_thumbnail_compressed",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L950-L1164` → after: `L393-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L393-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L393-L407) · [Before (L950-L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L950-L1164)

```diff
-         states: {
-           health: kh({
-             health: null,
-             maxHealth: null,
-             shield: null,
-             maxShield: null
-           }),
-           inventory: kh({
-             player: [],
-             chestOrCreative: [],
-             chest: null,
-             creative: !1,
-             selectedSlot: 0,
-             freeSlots: 0
-           }),
-           hotbar: kh({
- ... (199 more removed lines; see GitHub link above)
+         title: "Prison",
+         type: "Roleplay",
+         description: "Survive in maximum security prison!",
+         smallPicture: "prison_thumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:bd6d1461bd147389f02d97",
+           measurementId: "G-3NHZG8TJSS"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1166-L1376` → after: `L409-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L409-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L409-L418) · [Before (L1166-L1376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L1166-L1376)

```diff
-         lookups: {
-           localPos: () => vh,
-           targetedBlockPos: () => null,
-           blockAtViewPoint: () => null,
-           momentumFrac: () => 0,
-           screenPos: () => ({
-             x: 0,
-             y: 0
-           }),
-           cameraZoom: () => 0,
-           freeCameraPos: () => null,
-           blocksStandingOn: () => [],
-           dropAhead: () => !1,
-           replayCamera: () => null,
-           leaveGameReloadsPage: () => !1,
-           codeBlockClickable: () => !1
- ... (195 more removed lines; see GitHub link above)
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       };
+     var Zx = Qm(2070),
+       kx = Qm(2079),
+       ox = Qm(7159),
+       Sx = Qm(7162),
+       Tx = Qm(2077),
+       rx = Qm(6030),
+       dx = Qm(2042),
+       sx = Qm(2093);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1378-L1380` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L420-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L420-L421) · [Before (L1378-L1380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L1378-L1380)

```diff
-     function Sh(hh) {
-       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.bW)];
-       var bh
+     function Gx(mm, xm, Qm) {
+       return `<${mm}><h2>${(0,dx.e)(xm)}</h2>${Qm}</${mm}>`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1384-L1387` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L425) · [Before (L1384-L1387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L1384-L1387)

```diff
-       return (nh ??= (0, xh.e)().map((hh => hh.name)), nh).map((bh => {
-         return "string" === typeof(Bh = hh[bh]) ? Oh(Bh) : kh(Bh, Rh);
-         var Bh
-       }))
+       return mm.map((mm => `<p>${(0,dx.e)(mm)}</p>`)).join("")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1391` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L429) · [Before (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L1391)

```diff
-       return Oh(hh)
+       return `<ul>${mm.map((mm=>`<li>${mm}</li>`)).join("")}</ul>`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1394-L1396` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L432-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L432-L433) · [Before (L1394-L1396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L1394-L1396)

```diff
-     function gh(hh) {
-       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.ov), Oh(bh.Wv)];
-       var bh
+     function Ux(mm) {
+       return hx(mm.map(dx.e))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1399-L1401` → after: `L436-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L436-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L436-L441) · [Before (L1399-L1401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L1399-L1401)

```diff
-     function Fh(hh) {
-       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.Sv), bh.accepted, bh.av];
-       var bh
+     function Nx(mm, xm) {
+       return hx(mm.similarGames.map((mm => {
+         var Qm, Xm;
+         const Om = null !== (Qm = null === (Xm = sx.b[mm]) || void 0 === Xm ? void 0 : Xm.name) && void 0 !== Qm ? Qm : xm(am.c[mm].title);
+         return `<a href="${(0,dx.e)((0,dx.w)(mm))}">${(0,dx.e)(Om)}</a>`
+       })))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1403-L1406` → after: `L443-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L443-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L443-L455) · [Before (L1403-L1406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L1403-L1406)

```diff
- 
-     function sh(hh) {
-       return null === (bh = hh) || "object" !== typeof bh ? bh : [bh.Tv, bh.Hv, bh.tv];
-       var bh
+     async function wx(mm, xm) {
+       const Qm = (0, dx.z)(mm);
+       if (!Qm) return null;
+       const am = await (0, sx.g)(Qm),
+         Xm = (0, sx.c)(am),
+         Om = am.faq.map((mm => {
+           let {
+             question: xm,
+             answer: Qm
+           } = mm;
+           return `<h3>${(0,dx.e)(xm)}</h3><p>${(0,dx.e)(Qm)}</p>`
+         })).join("");
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,dx.e)(am.name)}</h1><p>${(0,dx.e)(am.description)}</p></header>`,Gx("section",Xm.whatIs,fx(am.whatIs)),Gx("section",Xm.howToPlay,fx(am.howToPlay)) … [truncated]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1409` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L461) · [Before (L1409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L1409)

```diff
-   44466: (hh, bh, Bh) => {
+   42615: (mm, xm, Qm) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1411-L1412` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L463) · [Before (L1411-L1412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L1411-L1412)

```diff
-       c: () => xh,
-       d: () => Vh
+       e: () => Xm
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1414` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L465) · [Before (L1414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L1414)

```diff
-     const xh = ["creative", "useCreativeInventory"];
+     var am = Qm(110);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1417` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L468-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/331.js#L468-L469) · [Before (L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/331.js#L1417)

```diff
-       return Boolean(hh("creative")) || Boolean(hh("useCreativeInventory"))
+       var xm, Qm;
+       return null !== (xm = null === (Qm = (0, am.j)(mm)) || void 0 === Qm ? void 0 : Qm.defaultListedVariation) && void 0 !== xm ? xm : mm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/332.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/332.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782)

#### 1. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L4-L7)

```diff
-   43112: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Hx,
-       ungzip: () => Tx
+   43723: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => zm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L11-L348` → after: `L69-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L69-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L69-L101) · [Before (L11-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L11-L348)

```diff
-       let bh = hh.length;
-       for (; --bh >= 0;) hh[bh] = 0
-     }
-     const Vh = 256,
-       kh = 286,
-       Oh = 30,
-       vh = 15,
-       Zh = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]),
-       Rh = new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]),
-       nh = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]),
-       oh = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
-       Wh = new Array(576);
-     xh(Wh);
-     const Th = new Array(60);
-     xh(Th);
-     const Hh = new Array(512);
- ... (322 more removed lines; see GitHub link above)
+       let {
+         heatmap: xm,
+         scale: Qm,
+         fullyOpaqueFrom: hm,
+         bounds: Em,
+         fitBounds: Bm,
+         schematic: pm,
+         controls: lm,
+         onStepTime: Mm,
+         onShowAllTime: im,
+         onTogglePlaying: Wm,
+         getReadout: qm = null
+       } = mm;
+       const {
+         t: zm
+       } = (0, Vm.A)(), {
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L351-L379` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L104-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L104-L107) · [Before (L351-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L351-L379)

```diff
-         } while ((bh = oh[bh & nh]) > Zh && 0 !== --Vh);
-         return Oh <= hh.lookahead ? Oh : hh.lookahead
-       },
-       ab = hh => {
-         const bh = hh.w_size;
-         let Bh, xh, Vh, kh, Oh;
-         do {
-           if (kh = hh.window_size - hh.lookahead - hh.strstart, hh.strstart >= bh + (bh - Kb)) {
-             hh.window.set(hh.window.subarray(bh, bh + bh), 0), hh.match_start -= bh, hh.strstart -= bh, hh.block_start -= bh, xh = hh.hash_size, Bh = xh;
-             do {
-               Vh = hh.head[--Bh], hh.head[Bh] = Vh >= bh ? Vh - bh : 0
-             } while (--xh);
-             xh = bh, Bh = xh;
-             do {
-               Vh = hh.prev[--Bh], hh.prev[Bh] = Vh >= bh ? Vh - bh : 0
-             } while (--xh);
- ... (13 more removed lines; see GitHub link above)
+           return {
+             positions: Int32Array.from(Qm),
+             values: Float64Array.from(am),
+             count: am.length
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L381-L399` → after: `L109-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L109-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L109-L115) · [Before (L381-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L381-L399)

```diff
-           if (Bh = 0, hh.lookahead >= 3 && (hh.ins_h = Qb(hh, hh.ins_h, hh.window[hh.strstart + 3 - 1]), Bh = hh.prev[hh.strstart & hh.w_mask] = hh.head[hh.ins_h], hh.head[hh.ins_h] = hh.strstart), 0 !== Bh && hh.strstart - Bh <= hh.w_size - Kb && (hh.match_length = Sb(hh, Bh)),  … [truncated]
-             if (xh = Mh(hh, hh.strstart - hh.match_start, hh.match_length - 3), hh.lookahead -= hh.match_length, hh.match_length <= hh.max_lazy_match && hh.lookahead >= 3) {
-               hh.match_length--;
-               do {
-                 hh.strstart++, hh.ins_h = Qb(hh, hh.ins_h, hh.window[hh.strstart + 3 - 1]), Bh = hh.prev[hh.strstart & hh.w_mask] = hh.head[hh.ins_h], hh.head[hh.ins_h] = hh.strstart
-               } while (0 !== --hh.match_length);
-               hh.strstart++
-             } else hh.strstart += hh.match_length, hh.match_length = 0, hh.ins_h = hh.window[hh.strstart], hh.ins_h = Qb(hh, hh.ins_h, hh.window[hh.strstart + 1]);
-           else xh = Mh(hh, 0, hh.window[hh.strstart]), hh.lookahead--, hh.strstart++;
-           if (xh && (pb(hh, !1), 0 === hh.strm.avail_out)) return 1
-         }
-         return hh.insert = hh.strstart < 2 ? hh.strstart : 2, bh === Bb ? (pb(hh, !0), 0 === hh.strm.avail_out ? 3 : 4) : hh.last_lit && (pb(hh, !1), 0 === hh.strm.avail_out) ? 1 : 2
-       },
-       gb = (hh, bh) => {
-         let Bh, xh, Vh;
-         for (;;) {
- ... (3 more removed lines; see GitHub link above)
+         }(xm, dx)), [xm, dx]),
+         Ux = Sm * nx.cameraFOV / 100,
+         Nx = yx.height > 0 ? yx.width / yx.height : 1,
+         wx = (0, am.useMemo)((() => function(mm, xm) {
+           return {
+             min: [mm.min[0] - xm[0], mm.min[1] - xm[1], mm.min[2] - xm[2]],
+             max: [mm.max[0] - xm[0] + 1, mm.max[1] - xm[1] + 1, mm.max[2] - xm[2] + 1]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L401-L452` → after: `L117-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L117-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L117-L130) · [Before (L401-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L401-L452)

```diff
-           if (Bh = 0, hh.lookahead >= 3 && (hh.ins_h = Qb(hh, hh.ins_h, hh.window[hh.strstart + 3 - 1]), Bh = hh.prev[hh.strstart & hh.w_mask] = hh.head[hh.ins_h], hh.head[hh.ins_h] = hh.strstart), hh.prev_length = hh.match_length, hh.prev_match = hh.match_start, hh.match_length  … [truncated]
-             Vh = hh.strstart + hh.lookahead - 3, xh = Mh(hh, hh.strstart - 1 - hh.prev_match, hh.prev_length - 3), hh.lookahead -= hh.prev_length - 1, hh.prev_length -= 2;
-             do {
-               ++hh.strstart <= Vh && (hh.ins_h = Qb(hh, hh.ins_h, hh.window[hh.strstart + 3 - 1]), Bh = hh.prev[hh.strstart & hh.w_mask] = hh.head[hh.ins_h], hh.head[hh.ins_h] = hh.strstart)
-             } while (0 !== --hh.prev_length);
-             if (hh.match_available = 0, hh.match_length = 2, hh.strstart++, xh && (pb(hh, !1), 0 === hh.strm.avail_out)) return 1
-           } else if (hh.match_available) {
-             if (xh = Mh(hh, 0, hh.window[hh.strstart - 1]), xh && pb(hh, !1), hh.strstart++, hh.lookahead--, 0 === hh.strm.avail_out) return 1
-           } else hh.match_available = 1, hh.strstart++, hh.lookahead--
-         }
-         return hh.match_available && (xh = Mh(hh, 0, hh.window[hh.strstart - 1]), hh.match_available = 0), hh.insert = hh.strstart < 2 ? hh.strstart : 2, bh === Bb ? (pb(hh, !0), 0 === hh.strm.avail_out ? 3 : 4) : hh.last_lit && (pb(hh, !1), 0 === hh.strm.avail_out) ? 1 : 2
-       };
- 
-     function Fb(hh, bh, Bh, xh, Vh) {
-       this.good_length = hh, this.max_lazy = bh, this.nice_length = Bh, this.max_chain = xh, this.func = Vh
-     }
- ... (36 more removed lines; see GitHub link above)
+         }(Bm, dx)), [Bm, dx]),
+         Ix = ax(wx, Nx, Ux),
+         Ex = null !== Tx && void 0 !== Tx ? Tx : Ix,
+         Bx = (0, am.useRef)({
+           fittedView: Ix,
+           fieldOfView: Ux,
+           mouseSensitivity: nx.mouseSensitivity,
+           canLock: Dx
+         });
+       Bx.current = {
+         fittedView: Ix,
+         fieldOfView: Ux,
+         mouseSensitivity: nx.mouseSensitivity,
+         canLock: Dx
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L454-L512` → after: `L132-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L132-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L132-L148) · [Before (L454-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L454-L512)

```diff
-     var jb = {
-       deflateInit: (hh, bh) => Db(hh, bh, fb, 15, 8, Hb),
-       deflateInit2: Db,
-       deflateReset: cb,
-       deflateResetKeep: zb,
-       deflateSetHeader: (hh, bh) => hh && hh.state ? 2 !== hh.state.wrap ? Ob : (hh.state.gzhead = bh, Vb) : Ob,
-       deflate: (hh, bh) => {
-         let Bh, xh;
-         if (!hh || !hh.state || bh > xb || bh < 0) return hh ? Cb(hh, Ob) : Ob;
-         const Vh = hh.state;
-         if (!hh.output || !hh.input && 0 !== hh.avail_in || Vh.status === lb && bh !== Bb) return Cb(hh, 0 === hh.avail_out ? Zb : Ob);
-         Vh.strm = hh;
-         const kh = Vh.last_flush;
-         if (Vh.last_flush = bh, 42 === Vh.status)
-           if (2 === Vh.wrap) hh.adler = 0, db(Vh, 31), db(Vh, 139), db(Vh, 8), Vh.gzhead ? (db(Vh, (Vh.gzhead.text ? 1 : 0) + (Vh.gzhead.hcrc ? 2 : 0) + (Vh.gzhead.extra ? 4 : 0) + (Vh.gzhead.name ? 8 : 0) + (Vh.gzhead.comment ? 16 : 0)), db(Vh, 255 & Vh.gzhead.time), db(Vh, Vh.g … [truncated]
-           else {
- ... (43 more removed lines; see GitHub link above)
+       const px = (0, am.useMemo)((() => {
+           if (!Ax) return null;
+           const mm = (mm, Qm, am) => {
+               var Xm, Om, nm;
+               return null !== (Xm = null === (Om = xm.frequencies[mm + dx[0]]) || void 0 === Om || null === (nm = Om[Qm + dx[1]]) || void 0 === nm ? void 0 : nm[am + dx[2]]) && void 0 !== Xm ? Xm : 0
+             },
+             am = function(mm, xm, Qm, am) {
+               let Xm = 0,
+                 Om = 1 / 0;
+               for (const ym of [0, 1, 2]) {
+                 if (0 === xm[ym]) {
+                   if (mm[ym] < 0 || mm[ym] > Qm[ym]) return null;
+                   continue
+                 }
+                 const am = (0 - mm[ym]) / xm[ym],
+                   nm = (Qm[ym] - mm[ym]) / xm[ym];
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L514-L523` → after: `L150-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L150-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L150-L165) · [Before (L514-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L514-L523)

```diff
-               if (hh.match_length = 0, Bh = Mh(hh, 0, hh.window[hh.strstart]), hh.lookahead--, hh.strstart++, Bh && (pb(hh, !1), 0 === hh.strm.avail_out)) return 1
-             }
-             return hh.insert = 0, bh === Bb ? (pb(hh, !0), 0 === hh.strm.avail_out ? 3 : 4) : hh.last_lit && (pb(hh, !1), 0 === hh.strm.avail_out) ? 1 : 2
-           })(Vh, bh) : Vh.strategy === Wb ? ((hh, bh) => {
-             let Bh, xh, Vh, kh;
-             const Oh = hh.window;
-             for (;;) {
-               if (hh.lookahead <= Xb) {
-                 if (ab(hh), hh.lookahead <= Xb && bh === uh) return 1;
-                 if (0 === hh.lookahead) break
+               if (Xm > Om) return null;
+               const nm = [0, 1, 2].map((am => Math.min(Qm[am] - 1, Math.max(0, Math.floor(mm[am] + xm[am] * Xm))))),
+                 gm = [0, 1, 2].map((mm => Math.sign(xm[mm]))),
+                 Ym = [0, 1, 2].map((Qm => {
+                   if (0 === gm[Qm]) return 1 / 0;
+                   return ((gm[Qm] > 0 ? nm[Qm] + 1 : nm[Qm]) - mm[Qm]) / xm[Qm]
+                 })),
+                 cm = [0, 1, 2].map((mm => 0 === gm[mm] ? 1 / 0 : Math.abs(1 / xm[mm])));
+               let Km = null;
+               for (;;) {
+                 const mm = am(nm[0], nm[1], nm[2]);
+                 if (mm >= 1) return nm;
+                 mm > 0 && (Km = [nm[0], nm[1], nm[2]]);
+                 const xm = Ym[0] < Ym[1] ? Ym[0] < Ym[2] ? 0 : 2 : Ym[1] < Ym[2] ? 1 : 2;
+                 if (Ym[xm] > Om) return Km;
+                 if (nm[xm] += gm[xm], Ym[xm] += cm[xm], nm[xm] < 0 || nm[xm] >= Qm[xm]) return Km
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L525-L528` → after: `L167-L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L167-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L167-L186) · [Before (L525-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L525-L528)

```diff
-               if (hh.match_length = 0, hh.lookahead >= 3 && hh.strstart > 0 && (Vh = hh.strstart - 1, xh = Oh[Vh], xh === Oh[++Vh] && xh === Oh[++Vh] && xh === Oh[++Vh])) {
-                 kh = hh.strstart + Xb;
-                 do {} while (xh === Oh[++Vh] && xh === Oh[++Vh] && xh === Oh[++Vh] && xh === Oh[++Vh] && xh === Oh[++Vh] && xh === Oh[++Vh] && xh === Oh[++Vh] && xh === Oh[++Vh] && Vh < kh);
-                 hh.match_length = Xb - (kh - Vh), hh.match_length > hh.lookahead && (hh.match_length = hh.lookahead)
+             }(Ex.position, xx(Ex), fx, ((xm, am, Xm) => (0, Jm.t)(mm(xm, am, Xm), Qm, hm)));
+           return null === am ? null : {
+             x: am[0] + dx[0],
+             y: am[1] + dx[1],
+             z: am[2] + dx[2],
+             value: mm(am[0], am[1], am[2])
+           }
+         }), [Ax, xm, dx, Ex, fx, Qm, hm]),
+         {
+           keyHandlers: lx
+         } = (0, Am.h)({
+           isEnabled: Ax,
+           claimedKeyCodes: Gm,
+           IU: mm => {
+             rx((xm => function(mm, xm) {
+               const Qm = [Math.sin(mm.heading), 0, Math.cos(mm.heading)],
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L530-L535` → after: `L188-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L188-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L188-L249) · [Before (L530-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L530-L535)

```diff
-               if (hh.match_length >= 3 ? (Bh = Mh(hh, 1, hh.match_length - 3), hh.lookahead -= hh.match_length, hh.strstart += hh.match_length, hh.match_length = 0) : (Bh = Mh(hh, 0, hh.window[hh.strstart]), hh.lookahead--, hh.strstart++), Bh && (pb(hh, !1), 0 === hh.strm.avail_o … [truncated]
-             }
-             return hh.insert = 0, bh === Bb ? (pb(hh, !0), 0 === hh.strm.avail_out ? 3 : 4) : hh.last_lit && (pb(hh, !1), 0 === hh.strm.avail_out) ? 1 : 2
-           })(Vh, bh) : sb[Vh.level].func(Vh, bh);
-           if (3 !== Bh && 4 !== Bh || (Vh.status = lb), 1 === Bh || 3 === Bh) return 0 === hh.avail_out && (Vh.last_flush = -1), Vb;
-           if (2 === Bh && (bh === hb ? Eh(Vh) : bh !== xb && (Uh(Vh, 0, 0, !1), bh === bb && (Yb(Vh.head), 0 === Vh.lookahead && (Vh.strstart = 0, Vh.block_start = 0, Vh.insert = 0))), Lb(hh), 0 === hh.avail_out)) return Vh.last_flush = -1, Vb
+             }(null !== xm && void 0 !== xm ? xm : Bx.current.fittedView, mm)))
+           },
+           onZoomChange: kx
+         });
+       (0, am.useEffect)((() => {
+         const mm = cx.current;
+         if (!mm) return;
+         let xm;
+         try {
+           xm = function(mm, xm) {
+             const Qm = new Xm.b(mm, !0, {
+                 stencil: !1
+               }, !0),
+               am = new Om.e(Qm),
+               [Fm, bm, Vm] = Jm.G;
+             am.clearColor = new cm.f(Fm / 255, bm / 255, Vm / 255, 1);
+ ... (46 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L537-L553` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L251-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L251-L255) · [Before (L537-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L537-L553)

```diff
-         return bh !== Bb ? Vb : Vh.wrap <= 0 ? kb : (2 === Vh.wrap ? (db(Vh, 255 & hh.adler), db(Vh, hh.adler >> 8 & 255), db(Vh, hh.adler >> 16 & 255), db(Vh, hh.adler >> 24 & 255), db(Vh, 255 & hh.total_in), db(Vh, hh.total_in >> 8 & 255), db(Vh, hh.total_in >> 16 & 255), db(Vh … [truncated]
-       },
-       deflateEnd: hh => {
-         if (!hh || !hh.state) return Ob;
-         const bh = hh.state.status;
-         return 42 !== bh && 69 !== bh && 73 !== bh && 91 !== bh && bh !== mb && bh !== wb && bh !== lb ? Cb(hh, Ob) : (hh.state = null, bh === wb ? Cb(hh, vb) : Vb)
-       },
-       deflateSetDictionary: (hh, bh) => {
-         let Bh = bh.length;
-         if (!hh || !hh.state) return Ob;
-         const xh = hh.state,
-           Vh = xh.wrap;
-         if (2 === Vh || 1 === Vh && 42 !== xh.status || xh.lookahead) return Ob;
-         if (1 === Vh && (hh.adler = jh(hh.adler, bh, Bh, 0)), xh.wrap = 0, Bh >= xh.w_size) {
-           0 === Vh && (Yb(xh.head), xh.strstart = 0, xh.block_start = 0, xh.insert = 0);
-           let hh = new Uint8Array(xh.w_size);
- ... (1 more removed lines; see GitHub link above)
+         return Kx.current = xm, xm.engine.runRenderLoop((() => {
+           const mm = xm.camera;
+           mm.fov !== xm.targetFieldOfView && (mm.fov += (xm.targetFieldOfView - mm.fov) * (mm.fov > xm.targetFieldOfView ? .3 : .2), Math.abs(xm.targetFieldOfView - mm.fov) < 5e-4 && (mm.fov = xm.targetFieldOfView), xm.needsRender = !0), xm.needsRender && (xm.xx.render(), xm.need … [truncated]
+         })), () => {
+           Kx.current = null, xm.engine.dispose()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L555-L564` → after: `L257-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L257-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L257-L280) · [Before (L555-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L555-L564)

```diff
-         const kh = hh.avail_in,
-           Oh = hh.next_in,
-           vh = hh.input;
-         for (hh.avail_in = Bh, hh.next_in = 0, hh.input = bh, ab(xh); xh.lookahead >= 3;) {
-           let hh = xh.strstart,
-             bh = xh.lookahead - 2;
-           do {
-             xh.ins_h = Qb(xh, xh.ins_h, xh.window[hh + 3 - 1]), xh.prev[hh & xh.w_mask] = xh.head[xh.ins_h], xh.head[xh.ins_h] = hh, hh++
-           } while (--bh);
-           xh.strstart = hh, xh.lookahead = 2, ab(xh)
+       }), []), (0, am.useEffect)((() => {
+         const mm = cx.current;
+         if (!mm) return;
+         const xm = () => {
+             Px.current = !1, Vx(document.pointerLockElement === mm)
+           },
+           Qm = () => {
+             Px.current && (Px.current = !1, ux(!1))
+           },
+           am = xm => {
+             const Qm = !Bx.current.canLock && document.activeElement === mm && 0 !== (1 & xm.buttons);
+             if (document.pointerLockElement !== mm && !Qm) return;
+             const am = Bx.current.mouseSensitivity * km.f;
+             rx((mm => function(mm, xm, Qm) {
+               const am = 2 * Math.PI;
+               return {
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L566-L577` → after: `L282-L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L282-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L282-L388) · [Before (L566-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L566-L577)

```diff
-         return xh.strstart += xh.lookahead, xh.block_start = xh.strstart, xh.insert = xh.lookahead, xh.lookahead = 0, xh.match_length = xh.prev_length = 2, xh.match_available = 0, hh.next_in = Oh, hh.input = vh, hh.avail_in = kh, xh.wrap = Vh, Vb
-       },
-       deflateInfo: "pako deflate (from Nodeca project)"
-     };
-     const eb = (hh, bh) => Object.prototype.hasOwnProperty.call(hh, bh);
-     var Gb = function(hh) {
-         const bh = Array.prototype.slice.call(arguments, 1);
-         for (; bh.length;) {
-           const Bh = bh.shift();
-           if (Bh) {
-             if ("object" !== typeof Bh) throw new TypeError(Bh + "must be non-object");
-             for (const bh in Bh) eb(Bh, bh) && (hh[bh] = Bh[bh])
+       }), []), (0, am.useEffect)((() => {
+         const mm = Kx.current;
+         null !== mm && 0 !== yx.width && 0 !== yx.height && (mm.engine.resize(), mm.needsRender = !0)
+       }), [yx.width, yx.height]), (0, am.useEffect)((() => {
+         const mm = Kx.current;
+         null !== mm && (mm.targetFieldOfView = Ux * (Zx ? Tm : 1))
+       }), [Ux, Zx]), (0, am.useEffect)((() => {
+         const mm = Kx.current;
+         null !== mm && function(mm, xm, Qm, am) {
+           const Xm = [],
+             Om = [],
+             nm = [],
+             gm = [];
+           for (let Ym = 0; Ym < xm.count; Ym++) {
+             const mm = xm.values[Ym],
+               cm = (0, Jm.t)(mm, Qm, am);
+ ... (91 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L581-L588` → after: `L577-L591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L577-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L577-L591) · [Before (L581-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L581-L588)

```diff
-       },
-       yb = hh => {
-         let bh = 0;
-         for (let xh = 0, Vh = hh.length; xh < Vh; xh++) bh += hh[xh].length;
-         const Bh = new Uint8Array(bh);
-         for (let xh = 0, Vh = 0, kh = hh.length; xh < kh; xh++) {
-           let bh = hh[xh];
-           Bh.set(bh, Vh), Vh += bh.length
+       })), Dm = -Xm[1], um = [];
+       for (const cm of Vm) um.push([new Km.c(Fm[0], Dm, cm), new Km.c(Fm[Fm.length - 1], Dm, cm)]);
+       for (const cm of Fm) um.push([new Km.c(cm, Dm, Vm[0]), new Km.c(cm, Dm, Vm[Vm.length - 1])]);
+       const Pm = (0, em.b)("Heatmap3DChunkGrid", {
+         lines: um
+       }, mm.xx);
+       Pm.color = new cm.e(.45, .6, .78), Pm.mw = !1, Pm.isVisible = ym, mm.chunkGrid = Pm, mm.chunkGridCentre = gm, mm.needsRender = !0
+     }
+ 
+     function Rm(mm, xm, Qm, am) {
+       mm.Mw("matrix", function(mm, xm) {
+         const Qm = new Float32Array(16 * xm);
+         for (let am = 0; am < xm; am++) {
+           const xm = 16 * am;
+           Qm[xm] = 1, Qm[xm + 5] = 1, Qm[xm + 10] = 1, Qm[xm + 12] = mm[3 * am], Qm[xm + 13] = mm[3 * am + 1], Qm[xm + 14] = mm[3 * am + 2], Qm[xm + 15] = 1
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L591-L596` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L594) · [Before (L591-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L591-L596)

```diff
-       };
-     let Pb = !0;
-     try {
-       String.fromCharCode.apply(null, new Uint8Array(1))
-     } catch (tx) {
-       Pb = !1
+       }(xm, am), 16, !0), mm.Mw("color", Qm, 4, !0), mm.isVisible = am > 0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L657-L672` → after: `L598-L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L598-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L598-L610) · [Before (L657-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L657-L672)

```diff
-       this.options = Gb({
-         level: OB,
-         method: ZB,
-         KW: 16384,
-         windowBits: 15,
-         memLevel: 8,
-         strategy: vB
-       }, hh || {});
-       let bh = this.options;
-       bh.raw && bh.windowBits > 0 ? bh.windowBits = -bh.windowBits : bh.gzip && bh.windowBits > 0 && bh.windowBits < 16 && (bh.windowBits += 16), this.err = 0, this.kv = "", this.ended = !1, this.chunks = [], this.strm = new Eb, this.strm.avail_out = 0;
-       let Bh = jb.deflateInit2(this.strm, bh.level, bh.method, bh.windowBits, bh.memLevel, bh.strategy);
-       if (Bh !== VB) throw new Error(yh[Bh]);
-       if (bh.header && jb.deflateSetHeader(this.strm, bh.header), bh.dictionary) {
-         let hh;
-         if (hh = "string" === typeof bh.dictionary ? Ub(bh.dictionary) : "[object ArrayBuffer]" === ub.call(bh.dictionary) ? new Uint8Array(bh.dictionary) : bh.dictionary, Bh = jb.deflateSetDictionary(this.strm, hh), Bh !== VB) throw new Error(yh[Bh]);
-         this._dict_set = !0
+       const {
+         camera: xm,
+         translucent: Qm
+       } = mm, am = [xm.position.x, xm.position.y, xm.position.z], Xm = mm.translucentSortedFrom;
+       if (null !== Xm && Math.hypot(am[0] - Xm[0], am[1] - Xm[1], am[2] - Xm[2]) < hm) return;
+       mm.translucentSortedFrom = am;
+       const Om = new Float64Array(Qm.count),
+         nm = new Uint32Array(Qm.count);
+       for (let cm = 0; cm < Qm.count; cm++) {
+         const mm = Qm.wG[3 * cm] - am[0],
+           xm = Qm.wG[3 * cm + 1] - am[1],
+           Xm = Qm.wG[3 * cm + 2] - am[2];
+         Om[cm] = mm * mm + xm * xm + Xm * Xm, nm[cm] = cm
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L677-L679` → after: `L621-L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L621-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L621-L625) · [Before (L677-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L677-L679)

```diff
-       const Bh = new RB(bh);
-       if (Bh.push(hh, !0), Bh.err) throw Bh.kv || yh[Bh.err];
-       return Bh.result
+       const Qm = (Qm, am, Xm) => new Km.c(0 === Qm ? mm[0] : xm[0], 0 === am ? mm[1] : xm[1], 0 === Xm ? mm[2] : xm[2]),
+         am = [];
+       for (const Xm of [0, 1])
+         for (const mm of [0, 1]) am.push([Qm(0, Xm, mm), Qm(1, Xm, mm)], [Qm(Xm, 0, mm), Qm(Xm, 1, mm)], [Qm(Xm, mm, 0), Qm(Xm, mm, 1)]);
+       return am
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L681-L790` → after: `L627-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L627-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L627-L653) · [Before (L681-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L681-L790)

```diff
-     RB.prototype.push = function(hh, bh) {
-       const Bh = this.strm,
-         xh = this.options.KW;
-       let Vh, kh;
-       if (this.ended) return !1;
-       for (kh = bh === ~~bh ? bh : !0 === bh ? xB : hB, "string" === typeof hh ? Bh.input = Ub(hh) : "[object ArrayBuffer]" === ub.call(hh) ? Bh.input = new Uint8Array(hh) : Bh.input = hh, Bh.next_in = 0, Bh.avail_in = Bh.input.length;;)
-         if (0 === Bh.avail_out && (Bh.output = new Uint8Array(xh), Bh.next_out = 0, Bh.avail_out = xh), (kh === bB || kh === BB) && Bh.avail_out <= 6) this.onData(Bh.output.subarray(0, Bh.next_out)), Bh.avail_out = 0;
-         else {
-           if (Vh = jb.deflate(Bh, kh), Vh === kB) return Bh.next_out > 0 && this.onData(Bh.output.subarray(0, Bh.next_out)), Vh = jb.deflateEnd(this.strm), this.onEnd(Vh), this.ended = !0, Vh === VB;
-           if (0 !== Bh.avail_out) {
-             if (kh > 0 && Bh.next_out > 0) this.onData(Bh.output.subarray(0, Bh.next_out)), Bh.avail_out = 0;
-             else if (0 === Bh.avail_in) break
-           } else this.onData(Bh.output)
-         } return !0
-     }, RB.prototype.onData = function(hh) {
-       this.chunks.push(hh)
- ... (94 more removed lines; see GitHub link above)
+ 
+     function xx(mm) {
+       return [Math.sin(mm.heading) * Math.cos(mm.pitch), -Math.sin(mm.pitch), Math.cos(mm.heading) * Math.cos(mm.pitch)]
+     }
+ 
+     function Qx(mm) {
+       return [Math.cos(mm), 0, -Math.sin(mm)]
+     }
+ 
+     function ax(mm, xm, Qm) {
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: Em,
+         pitch: Bm
+       };
+       const Xm = [mm.max[0] - mm.min[0], mm.max[1] - mm.min[1], mm.max[2] - mm.min[2]],
+         Om = xx(am),
+ ... (11 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L792-L845` → after: `L655-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L655-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L655-L658) · [Before (L792-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L792-L845)

```diff
-           break
-         }
-       } while (Bh < xh && Vh < Oh);
-       wh = Th >> 3, Bh -= wh, Th -= wh << 3, Wh &= (1 << Th) - 1, hh.next_in = Bh, hh.next_out = Vh, hh.avail_in = Bh < xh ? xh - Bh + 5 : 5 - (Bh - xh), hh.avail_out = Vh < Oh ? Oh - Vh + 257 : 257 - (Vh - Oh), Lh.hold = Wh, Lh.bits = Th
-     };
-     const TB = 15,
-       HB = new Uint16Array([3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0]),
-       tB = new Uint8Array([16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78]),
-       fB = new Uint16Array([1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0]),
-       XB = new Uint8Array([16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64]);
-     var KB = (hh, bh, Bh, xh, Vh, kh, Oh, vh) => {
-       const Zh = vh.bits;
-       let Rh, nh, oh, Wh, Th, Hh, th = 0,
-         fh = 0,
-         Xh = 0,
-         Kh = 0,
- ... (38 more removed lines; see GitHub link above)
+       return {
+         position: gx([mm.min[0] + Xm[0] / 2, mm.min[1] + Xm[1] / 2, mm.min[2] + Xm[2] / 2], Yx(Om, -Km * pm)),
+         heading: am.heading,
+         pitch: am.pitch
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L847-L861` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L660) · [Before (L847-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L847-L861)

```diff
-       return 0 !== Yh && (Vh[Th + Yh] = th - lh << 24 | 64 << 16), vh.bits = mh, 0
-     };
-     const {
-       Z_FINISH: mB,
-       Z_BLOCK: wB,
-       Z_TREES: lB,
-       Z_OK: CB,
-       Z_STREAM_END: iB,
-       Z_NEED_DICT: YB,
-       Z_STREAM_ERROR: QB,
-       Z_DATA_ERROR: LB,
-       Z_MEM_ERROR: pB,
-       Z_BUF_ERROR: dB,
-       Z_DEFLATED: IB
-     } = Ph, JB = 12, SB = 30, aB = hh => (hh >>> 24 & 255) + (hh >>> 8 & 65280) + ((65280 & hh) << 8) + ((255 & hh) << 24);
+     }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L863-L864` → after: `L662-L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L662-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L662-L675) · [Before (L863-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L863-L864)

```diff
-     function NB() {
-       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
+     function Xx(mm, xm, Qm) {
+       const am = nx(mm),
+         Xm = nx(Qm),
+         Om = gx(mm.position, Yx(xm, -1)),
+         nm = [0, 1, 2].reduce(((mm, xm) => gx(mm, Yx(Xm[xm], vx(Om, am[xm])))), [0, 0, 0]);
+       return {
+         position: gx(xm, nm),
+         heading: Qm.heading,
+         pitch: Qm.pitch
+       }
+     }
+ 
+     function Ox(mm) {
+       return Yx(gx(mm.min, mm.max), .5)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L1327-L1336` → after: `L679-L681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L679-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L679-L681) · [Before (L1327-L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L1327-L1336)

```diff
-       this.options = Gb({
-         KW: 65536,
-         windowBits: 15,
-         to: ""
-       }, hh || {});
-       const bh = this.options;
-       bh.raw && bh.windowBits >= 0 && bh.windowBits < 16 && (bh.windowBits = -bh.windowBits, 0 === bh.windowBits && (bh.windowBits = -15)), !(bh.windowBits >= 0 && bh.windowBits < 16) || hh && hh.windowBits || (bh.windowBits += 32), bh.windowBits > 15 && bh.windowBits < 48 && 0 = … [truncated]
-       let Bh = GB.inflateInit2(this.strm, bh.windowBits);
-       if (Bh !== AB) throw new Error(yh[Bh]);
-       if (this.header = new yB, GB.inflateGetHeader(this.strm, this.header), bh.dictionary && ("string" === typeof bh.dictionary ? bh.dictionary = Ub(bh.dictionary) : "[object ArrayBuffer]" === PB.call(bh.dictionary) && (bh.dictionary = new Uint8Array(bh.dictionary)), bh.raw && ( … [truncated]
+       const xm = xx(mm),
+         Qm = Qx(mm.heading);
+       return [xm, Qm, cx(xm, Qm)]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L1340-L1342` → after: `L685-L772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L685-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/332.js#L685-L772) · [Before (L1340-L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/332.js#L1340-L1342)

```diff
-       const Bh = new Bx(bh);
-       if (Bh.push(hh), Bh.err) throw Bh.kv || yh[Bh.err];
-       return Bh.result
+       return [mm[0] + xm[0], mm[1] + xm[1], mm[2] + xm[2]]
+     }
+ 
+     function Yx(mm, xm) {
+       return [mm[0] * xm, mm[1] * xm, mm[2] * xm]
+     }
+ 
+     function vx(mm, xm) {
+       return mm[0] * xm[0] + mm[1] * xm[1] + mm[2] * xm[2]
+     }
+ 
+     function cx(mm, xm) {
+       return [mm[1] * xm[2] - mm[2] * xm[1], mm[2] * xm[0] - mm[0] * xm[2], mm[0] * xm[1] - mm[1] * xm[0]]
+     }
+   },
+   42797: (mm, xm, Qm) => {
+ ... (72 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L4` → after: `L4-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L178) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/333.js#L4)

```diff
-   43175: (hh, bh, Bh) => {
+   44448: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am,
+       f: () => Xm
+     });
+     const am = "The world isn't loaded, so no blocks can be seen.",
+       Xm = "The world isn't loaded, so nothing in it can be seen."
+   },
+   43033: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Zm,
+       e: () => Am
+     });
+     var am = Qm(4856),
+       Xm = Qm(1920),
+       Om = Qm(54),
+ ... (159 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L6-L17` → after: `L180-L1199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L180-L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/333.js#L180-L1199) · [Before (L6-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/333.js#L6-L17)

```diff
-       default: () => fh
-     });
-     Bh(43173);
-     var xh = Bh(52),
-       Vh = Bh(2015),
-       kh = Bh(1467),
-       Oh = Bh(1804),
-       vh = Bh(1461),
-       Zh = Bh(7714),
-       Rh = Bh(1974),
-       nh = Bh(1546);
-     let oh;
+       startWasmPadGameplay: () => qx
+     });
+     var am = Qm(13665);
+     var Xm = Qm(23),
+       Om = Qm(13570),
+       nm = Qm(13581),
+       gm = Qm(12932),
+       Ym = Qm(12960),
+       cm = Qm(12940),
+       Km = Qm(12912);
+     class ym {
+       constructor() {
+         this.fullTiltSinceMs = null
+       }
+       update(mm, xm, Qm) {
+         const am = (0, Km.l)(mm, xm.lookDeadzone);
+ ... (1004 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L21` → after: `L1203-L1276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1203-L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/333.js#L1203-L1276) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/333.js#L21)

```diff
-       void 0 === oh && (oh = null !== (hh = window.bloxdGiftCardCode) && void 0 !== hh ? hh : null, delete window.bloxdGiftCardCode);
+       null === (mm = am) || void 0 === mm || mm()
+     }
+   },
+   44387: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       C: () => Nm,
+       F: () => rm,
+       J: () => Sm,
+       N: () => km,
+       R: () => sm,
+       S: () => Jm,
+       V: () => Am,
+       X: () => Dm,
+       Z: () => Tm,
+       bb: () => fm,
+       e: () => Xm,
+ ... (58 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L25-L26` → after: `L1282-L1317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1282-L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/333.js#L1282-L1317) · [Before (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/333.js#L25-L26)

```diff
-     function Th() {
-       oh = null
+     function cm(mm) {
+       return mm
+     }
+     let Km;
+ 
+     function ym(mm) {
+       return null === mm || "object" !== typeof mm ? mm : [nm(mm.policy), nm(mm.dg)]
+     }
+ 
+     function em(mm) {
+       return null === mm || "object" !== typeof mm ? mm : [Om(mm.sQ, cm), Om(mm.Lg, cm)]
+     }
+ 
+     function Fm(mm) {
+       return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.DK), nm(xm.uK)];
+       var xm
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L28-L29` → after: `L1319-L1449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1319-L1449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/333.js#L1319-L1449) · [Before (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/333.js#L28-L29)

```diff
-     var Hh = Bh(39595),
-       th = Bh(1364);
+ 
+     function Pm(mm) {
+       return null === (xm = mm) || "object" !== typeof xm ? xm : [Om(xm.jn, cm), nm(xm.qn), nm(xm.zn), xm.Ln];
+       var xm
+     }
+ 
+     function tm(mm) {
+       return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.CQ), nm(xm.RQ)];
+       var xm
+     }
+ 
+     function Jm(mm) {
+       return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.tY)];
+       var xm
+     }
+ 
+ ... (115 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L32-L56` → after: `L1452-L1482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1452-L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/333.js#L1452-L1482) · [Before (L32-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/333.js#L32-L56)

```diff
-       const {
-         t: hh
-       } = (0, kh.D)(), [bh] = (0, xh.useState)(Wh);
-       return (0, xh.useEffect)((() => Th), []), (0, th.jsxs)(Zh.f, {
-         children: [(0, th.jsxs)("main", {
-           className: "GiftCardPageBody GiftCardRedeemPage",
-           children: [(0, th.jsx)("header", {
-             className: "GiftCardPageHeader",
-             children: (0, th.jsx)("h1", {
-               className: "FullyFancyText",
-               children: hh("giftCard:heading")
-             })
-           }), (0, th.jsx)(nh.c, {
-             level: 2,
-             surface: "panel",
-             className: "GiftCardRedeemPanel",
- ... (9 more removed lines; see GitHub link above)
+       if (null !== Om) return Om;
+       const mm = [],
+         xm = [],
+         Qm = [],
+         nm = [];
+       for (const Om of Object.keys(Xm.m))(0, am.f)(Om) ? mm.push(Om) : (0, am.k)(Om) && xm.push(Om), (0, am.j)(Om) && Qm.push(Om), (Om.includes(" Bed Head") || Om.includes(" Strongbed Head")) && nm.push(Om);
+       return Om = {
+         leafBeds: mm,
+         woolBeds: xm,
+         strongBeds: Qm,
+         beds: [...mm, ...xm, ...Qm],
+         bedHeads: nm
+       }, Om
+     }
+     const gm = {
+       get leafBeds() {
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L59` → after: `L1485-L1517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1485-L1517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/333.js#L1485-L1517) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/333.js#L59)

```diff
-   43173: () => {}
+   43041: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm,
+       g: () => Xm,
+       h: () => Ym,
+       k: () => Om,
+       o: () => cm,
+       p: () => am,
+       q: () => gm
+     });
+     let am = function(mm) {
+         return mm[mm.DEFAULT = 0] = "DEFAULT", mm[mm.BOAT = 1] = "BOAT", mm[mm.GLIDER = 2] = "GLIDER", mm[mm.BALLOON = 3] = "BALLOON", mm[mm.SLEEPING = 4] = "SLEEPING", mm[mm.RIDING_MOB = 5] = "RIDING_MOB", mm[mm.CAR = 6] = "CAR", mm[mm.HOVERCRAFT = 7] = "HOVERCRAFT", mm
+       }({}),
+       Xm = function(mm) {
+         return mm[mm.WOOD = 0] = "WOOD", mm[mm.OBSIDIAN = 1] = "OBSIDIAN", mm[mm.SPEED = 2] = "SPEED", mm
+       }({}),
+ ... (17 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/334.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/334.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L4)

```diff
-   43282: (hh, bh, Bh) => {
+   43068: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L6)

```diff
-       c: () => Rh
+       d: () => ba,
+       ungzip: () => Fa
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L12-L18` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L11-L12) · [Before (L12-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L12-L18)

```diff
-       return new Promise(((bh, Bh) => {
-         hh.onsuccess = () => {
-           bh(hh.result)
-         }, hh.onerror = () => {
-           Bh(hh.error)
-         }
-       }))
+       let xm = mm.length;
+       for (; --xm >= 0;) mm[xm] = 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L21-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L34-L35) · [Before (L21-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L21-L35)

```diff
-     function Oh(hh) {
-       return new Promise(((bh, Bh) => {
-         hh.oncomplete = () => {
-           bh()
-         }, hh.onerror = () => {
-           Bh(hh.error)
-         }, hh.onabort = () => {
-           var bh;
-           Bh(null !== (bh = hh.error) && void 0 !== bh ? bh : new Error("IndexedDB transaction aborted"))
-         }
-       }))
-     }
- 
-     function vh(hh) {
-       return IDBKeyRange.bound([hh], [hh, []])
+     function Pm(mm, xm, Qm, am, Xm) {
+       this.static_tree = mm, this.extra_bits = xm, this.extra_base = Qm, this.elems = am, this.max_length = Xm, this.has_stree = mm && mm.length
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L39` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L40) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L39)

```diff
-       return IDBKeyRange.bound([hh, bh], [hh, bh, []])
+       this.dyn_tree = mm, this.max_code = 0, this.stat_desc = xm
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L41-L52` → after: `L42-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L42-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L42-L66) · [Before (L41-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L41-L52)

```diff
-     class Rh {
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
-       }
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
+     am(um);
+     const km = mm => mm < 256 ? bm[mm] : bm[256 + (mm >>> 7)],
+       om = (mm, xm) => {
+         mm.pending_buf[mm.pending++] = 255 & xm, mm.pending_buf[mm.pending++] = xm >>> 8 & 255
+       },
+       Sm = (mm, xm, Qm) => {
+         mm.bi_valid > 16 - Qm ? (mm.bi_buf |= xm << mm.bi_valid & 65535, om(mm, mm.bi_buf), mm.bi_buf = xm >> 16 - mm.bi_valid, mm.bi_valid += Qm - 16) : (mm.bi_buf |= xm << mm.bi_valid & 65535, mm.bi_valid += Qm)
+       },
+       Tm = (mm, xm, Qm) => {
+         Sm(mm, Qm[2 * xm], Qm[2 * xm + 1])
+       },
+       rm = (mm, xm) => {
+         let Qm = 0;
+         do {
+           Qm |= 1 & mm, mm >>>= 1, Qm <<= 1
+         } while (--xm > 0);
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L54-L83` → after: `L68-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L68-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L68-L128) · [Before (L54-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L54-L83)

```diff
-       }
-       putRecording(hh) {
-         this.write(["recordings"], (bh => {
-           bh.objectStore("recordings").put(hh)
-         }))
-       }
-       putVideoSequence(hh, bh, Bh) {
-         this.write(["recordings", "videoSequences"], (xh => {
-           xh.objectStore("recordings").put(hh), xh.objectStore("videoSequences").put({
-             recordingId: hh.recordingId,
-             segmentId: bh,
-             sequence: Bh
-           })
-         }))
-       }
-       appendVideo(hh, bh) {
- ... (14 more removed lines; see GitHub link above)
+       },
+       sm = mm => {
+         let xm;
+         for (xm = 0; xm < Om; xm++) mm.dyn_ltree[2 * xm] = 0;
+         for (xm = 0; xm < nm; xm++) mm.dyn_dtree[2 * xm] = 0;
+         for (xm = 0; xm < 19; xm++) mm.bl_tree[2 * xm] = 0;
+         mm.dyn_ltree[512] = 1, mm.opt_len = mm.static_len = 0, mm.last_lit = mm.matches = 0
+       },
+       Gm = mm => {
+         mm.bi_valid > 8 ? om(mm, mm.bi_buf) : mm.bi_valid > 0 && (mm.pending_buf[mm.pending++] = mm.bi_buf), mm.bi_buf = 0, mm.bi_valid = 0
+       },
+       fm = (mm, xm, Qm, am) => {
+         const Xm = 2 * xm,
+           Om = 2 * Qm;
+         return mm[Xm] < mm[Om] || mm[Xm] === mm[Om] && am[xm] <= am[Qm]
+       },
+ ... (45 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L85-L170` → after: `L130-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L130-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L130-L208) · [Before (L85-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L85-L170)

```diff
-         }))
-       }
-       removeVideoChunks(hh, bh) {
-         this.write(["videoChunks"], (Bh => {
-           Bh.objectStore("videoChunks").delete(Zh(hh, bh))
-         }))
-       }
-       removeVideo(hh, bh) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Bh => {
-           Bh.objectStore("videoHeaders").delete([hh, bh]), Bh.objectStore("videoChunks").delete(Zh(hh, bh)), Bh.objectStore("videoSequences").delete([hh, bh]), Bh.objectStore("videoProgress").delete([hh, bh])
-         }))
-       }
-       putTelemetry(hh) {
-         this.write(["telemetry"], (bh => {
-           bh.objectStore("telemetry").put(hh)
-         }))
- ... (70 more removed lines; see GitHub link above)
+         })(mm, xm), dm(Qm, Km, mm.bl_count)
+       },
+       wm = (mm, xm, Qm) => {
+         let am, Xm, Om = -1,
+           nm = xm[1],
+           gm = 0,
+           Ym = 7,
+           cm = 4;
+         for (0 === nm && (Ym = 138, cm = 3), xm[2 * (Qm + 1) + 1] = 65535, am = 0; am <= Qm; am++) Xm = nm, nm = xm[2 * (am + 1) + 1], ++gm < Ym && Xm === nm || (gm < cm ? mm.bl_tree[2 * Xm] += gm : 0 !== Xm ? (Xm !== Om && mm.bl_tree[2 * Xm]++, mm.bl_tree[32]++) : gm <= 10 ? mm. … [truncated]
+       },
+       Im = (mm, xm, Qm) => {
+         let am, Xm, Om = -1,
+           nm = xm[1],
+           gm = 0,
+           Ym = 7,
+           cm = 4;
+ ... (63 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L172-L203` → after: `L210-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L210-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L210-L349) · [Before (L172-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L172-L203)

```diff
-       }
-       async deleteRecording(hh) {
-         const bh = (await this.open()).transaction([...Vh], "readwrite");
-         bh.objectStore("recordings").delete(hh);
-         for (const Bh of Vh.slice(1)) bh.objectStore(Bh).delete(vh(hh));
-         await Oh(bh)
-       }
-       async forgetSent(hh, bh) {
-         const Bh = (await this.open()).transaction([...Vh], "readwrite"),
-           {
-             recordingId: xh
-           } = hh;
-         Bh.objectStore("recordings").put(hh);
-         for (const Vh of bh.videoSegmentIds) Bh.objectStore("videoHeaders").delete([xh, Vh]), Bh.objectStore("videoChunks").delete(Zh(xh, Vh)), Bh.objectStore("videoSequences").delete([xh, Vh]), Bh.objectStore("videoProgress").delete([xh, Vh]);
-         for (const Vh of bh.telemetrySequences) Bh.objectStore("telemetry").delete([xh, Vh]);
-         for (const Vh of bh.domSequences) Bh.objectStore("dom").delete([xh, Vh]);
- ... (16 more removed lines; see GitHub link above)
+       };
+     var Mm = (mm, xm, Qm, am) => {
+       let Xm = 65535 & mm,
+         Om = mm >>> 16 & 65535,
+         nm = 0;
+       for (; 0 !== Qm;) {
+         nm = Qm > 2e3 ? 2e3 : Qm, Qm -= nm;
+         do {
+           Xm = Xm + xm[am++] | 0, Om = Om + Xm | 0
+         } while (--nm);
+         Xm %= 65521, Om %= 65521
+       }
+       return Xm | Om << 16
+     };
+     const im = new Uint32Array((() => {
+       let mm, xm = [];
+ ... (124 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L205-L223` → after: `L351-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L351-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L351-L390) · [Before (L205-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L205-L223)

```diff
-         };
-         null === this.db ? this.open().then(xh, (hh => {
-           this.fail(hh)
-         })) : xh(this.db)
-       }
-       fail(hh) {
-         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", hh), this.dropTails())
-       }
-       dropTails() {
-         if (null === this.db || 0 === this.tailRecordings.size) return;
-         const hh = hh => {
-           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", hh)
-         };
-         try {
-           const bh = this.db.transaction(["domTail"], "readwrite");
-           for (const hh of this.tailRecordings) bh.objectStore("domTail").delete(vh(hh));
- ... (3 more removed lines; see GitHub link above)
+         } while ((xm = ym[xm & Km]) > Ym && 0 !== --Xm);
+         return nm <= mm.lookahead ? nm : mm.lookahead
+       },
+       hx = mm => {
+         const xm = mm.w_size;
+         let Qm, am, Xm, Om, nm;
+         do {
+           if (Om = mm.window_size - mm.lookahead - mm.strstart, mm.strstart >= xm + (xm - Px)) {
+             mm.window.set(mm.window.subarray(xm, xm + xm), 0), mm.match_start -= xm, mm.strstart -= xm, mm.block_start -= xm, am = mm.hash_size, Qm = am;
+             do {
+               Xm = mm.head[--Qm], mm.head[Qm] = Xm >= xm ? Xm - xm : 0
+             } while (--am);
+             am = xm, Qm = am;
+             do {
+               Xm = mm.prev[--Qm], mm.prev[Qm] = Xm >= xm ? Xm - xm : 0
+             } while (--am);
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L225-L260` → after: `L392-L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L392-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L392-L399) · [Before (L225-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L225-L260)

```diff
-       }
-       open() {
-         return this.opening ??= new Promise(((hh, bh) => {
-           const Bh = indexedDB.open(xh.j, 5);
-           Bh.onupgradeneeded = hh => {
-             const bh = Bh.result;
-             hh.oldVersion < 1 && (bh.createObjectStore("recordings", {
-               keyPath: "recordingId"
-             }), bh.createObjectStore("videoHeaders", {
-               keyPath: ["recordingId", "segmentId"]
-             }), bh.createObjectStore("videoChunks", {
-               keyPath: ["recordingId", "segmentId", "index"]
-             }), bh.createObjectStore("videoSequences", {
-               keyPath: ["recordingId", "segmentId"]
-             }), bh.createObjectStore("telemetry", {
-               keyPath: ["recordingId", "sequence"]
- ... (20 more removed lines; see GitHub link above)
+         return mm.insert = mm.strstart < 2 ? mm.strstart : 2, xm === ax ? (rx(mm, !0), 0 === mm.strm.avail_out ? 3 : 4) : mm.last_lit && (rx(mm, !1), 0 === mm.strm.avail_out) ? 1 : 2
+       },
+       Nx = (mm, xm) => {
+         let Qm, am, Xm;
+         for (;;) {
+           if (mm.lookahead < Px) {
+             if (hx(mm), mm.lookahead < Px && xm === mx) return 1;
+             if (0 === mm.lookahead) break
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L262-L307` → after: `L401-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L401-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L401-L409) · [Before (L262-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L262-L307)

```diff
-         })), this.opening
-       }
-     }
-   },
-   43253: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Zh,
-       i: () => kh,
-       j: () => vh
-     });
-     var xh = Bh(43237);
-     const Vh = new TextEncoder;
- 
-     function kh(hh, bh) {
-       return new Blob([Vh.encode(`${JSON.stringify(hh)}\n`), bh], {
-         type: "text/plain"
- ... (30 more removed lines; see GitHub link above)
+           if (Qm = 0, mm.lookahead >= 3 && (mm.ins_h = Sx(mm, mm.ins_h, mm.window[mm.strstart + 3 - 1]), Qm = mm.prev[mm.strstart & mm.w_mask] = mm.head[mm.ins_h], mm.head[mm.ins_h] = mm.strstart), mm.prev_length = mm.match_length, mm.prev_match = mm.match_start, mm.match_length  … [truncated]
+             Xm = mm.strstart + mm.lookahead - 3, am = Rm(mm, mm.strstart - 1 - mm.prev_match, mm.prev_length - 3), mm.lookahead -= mm.prev_length - 1, mm.prev_length -= 2;
+             do {
+               ++mm.strstart <= Xm && (mm.ins_h = Sx(mm, mm.ins_h, mm.window[mm.strstart + 3 - 1]), Qm = mm.prev[mm.strstart & mm.w_mask] = mm.head[mm.ins_h], mm.head[mm.ins_h] = mm.strstart)
+             } while (0 !== --mm.prev_length);
+             if (mm.match_available = 0, mm.match_length = 2, mm.strstart++, am && (rx(mm, !1), 0 === mm.strm.avail_out)) return 1
+           } else if (mm.match_available) {
+             if (am = Rm(mm, 0, mm.window[mm.strstart - 1]), am && rx(mm, !1), mm.strstart++, mm.lookahead--, 0 === mm.strm.avail_out) return 1
+           } else mm.match_available = 1, mm.strstart++, mm.lookahead--
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L309-L347` → after: `L411-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L411-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L411-L412) · [Before (L309-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L309-L347)

```diff
-         return "refused" === Rh.outcome ? (console.info(`Session replay's part joiner refused to relay (${Rh.reason}); uploading straight to storage.`), this.refused = !0, null) : Rh.status
-       }
-       beacon(hh, bh, Bh, xh) {
-         if (this.goesDirect(bh, Bh)) return null;
-         const Vh = kh({
-           token: this.token,
-           contentType: Bh,
-           target: hh
-         }, bh);
-         return xh.sendUploadBeacon(this.relay.url, Vh, Vh.size)
-       }
-       goesDirect(hh, bh) {
-         return this.refused || this.nowMs() < this.skipUntilMs || hh.byteLength > this.relay.maxBytes || "video/mp4" === bh
-       }
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+         return mm.match_available && (am = Rm(mm, 0, mm.window[mm.strstart - 1]), mm.match_available = 0), mm.insert = mm.strstart < 2 ? mm.strstart : 2, xm === ax ? (rx(mm, !0), 0 === mm.strm.avail_out ? 3 : 4) : mm.last_lit && (rx(mm, !1), 0 === mm.strm.avail_out) ? 1 : 2
+       };
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L349-L350` → after: `L414-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L414-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L414-L415) · [Before (L349-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L349-L350)

```diff
-     function vh(hh) {
-       return 6e4 + Math.ceil(hh / 16384 * 1e3)
+     function wx(mm, xm, Qm, am, Xm) {
+       this.good_length = mm, this.max_lazy = xm, this.nice_length = Qm, this.max_chain = am, this.func = Xm
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L352-L361` → after: `L417-L427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L417-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L417-L427) · [Before (L352-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L352-L361)

```diff
- 
-     function Zh(hh, bh, Bh) {
-       const Vh = new FormData;
-       let kh = bh.byteLength + Oh;
-       for (const [Oh, vh] of Object.entries(hh.fields)) Vh.append(Oh, vh), kh += (0, xh.g)(Oh) + (0, xh.g)(vh);
-       return Vh.append("file", new Blob([bh], {
-         type: Bh
-       })), {
-         form: Vh,
-         byteLength: kh
+     const Ix = [new wx(0, 0, 0, 0, ((mm, xm) => {
+       let Qm = 65535;
+       for (Qm > mm.pending_buf_size - 5 && (Qm = mm.pending_buf_size - 5);;) {
+         if (mm.lookahead <= 1) {
+           if (hx(mm), 0 === mm.lookahead && xm === mx) return 1;
+           if (0 === mm.lookahead) break
+         }
+         mm.strstart += mm.lookahead, mm.lookahead = 0;
+         const am = mm.block_start + Qm;
+         if ((0 === mm.strstart || mm.strstart >= am) && (mm.lookahead = mm.strstart - am, mm.strstart = am, rx(mm, !1), 0 === mm.strm.avail_out)) return 1;
+         if (mm.strstart - mm.block_start >= mm.w_size - Px && (rx(mm, !1), 0 === mm.strm.avail_out)) return 1
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L363-L371` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L429-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L429-L430) · [Before (L363-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L363-L371)

```diff
-     }
- 
-     function Rh(hh, bh, Bh) {
-       return new kh.b(`Segment ${hh} failed with ${bh}${null===Bh?"":` (${Bh})`}`, bh, Bh)
-     }
- 
-     function nh(hh) {
-       if (hh < 200 || hh > 299) throw Rh("POST", hh, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
-     }
+       return mm.insert = 0, xm === ax ? (rx(mm, !0), 0 === mm.strm.avail_out ? 3 : 4) : (mm.strstart > mm.block_start && (rx(mm, !1), mm.strm.avail_out), 1)
+     })), new wx(4, 4, 8, 4, Ux), new wx(4, 5, 16, 8, Ux), new wx(4, 6, 32, 32, Ux), new wx(4, 4, 16, 16, Nx), new wx(8, 16, 32, 32, Nx), new wx(8, 16, 128, 128, Nx), new wx(8, 32, 128, 256, Nx), new wx(32, 128, 258, 1024, Nx), new wx(32, 258, 258, 4096, Nx)];
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L373-L385` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L432-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L432-L433) · [Before (L373-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L373-L385)

```diff
-     function oh(hh, bh) {
-       if ((hh < 200 || hh > 299) && (!bh || 412 !== hh)) throw Rh("PUT", hh, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }
-     async function Wh(hh) {
-       var bh, Bh;
-       if (hh.ok) return null;
-       let xh;
-       try {
-         xh = await hh.text()
-       } catch (Vh) {
-         return console.warn("Session replay couldn't read storage's error answer", Vh), null
-       }
-       return null !== (bh = null === (Bh = /<Code>([^<]+)<\/Code>/.exec(xh)) || void 0 === Bh ? void 0 : Bh[1]) && void 0 !== bh ? bh : null
+     function Ex() {
+       this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = Dx, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, thi … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L387-L388` → after: `L435-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L435-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L435-L442) · [Before (L387-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L387-L388)

```diff
-     class Th {
-       constructor(hh) {
+     const Bx = mm => {
+         if (!mm || !mm.state) return Zx(mm, gx);
+         mm.total_in = mm.total_out = 0, mm.data_type = Vx;
+         const xm = mm.state;
+         return xm.pending = 0, xm.pending_out = 0, xm.wrap < 0 && (xm.wrap = -xm.wrap), xm.status = xm.wrap ? 42 : Jx, mm.adler = 2 === xm.wrap ? 0 : 1, xm.last_flush = mx, zm(xm), Ox
+       },
+       px = mm => {
+         const xm = Bx(mm);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L390-L461` → after: `L444-L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L444-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L444-L535) · [Before (L390-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L390-L461)

```diff
-         let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = hh, this.deadline = void 0, this.relay = void 0, this.deadline = Bh.deadline, this.relay = null !== (bh = Bh.relay) && void 0 !== bh ? bh : null
-       }
-       requestPutUrl(hh) {
-         return this.presign(hh)
-       }
-       requestPostTargets(hh) {
-         return this.presign(hh)
-       }
-       async presign(hh) {
-         const bh = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
-           },
-           body: JSON.stringify(hh),
- ... (56 more removed lines; see GitHub link above)
+         return xm === Ox && ((Qm = mm.state).window_size = 2 * Qm.w_size, ox(Qm.head), Qm.max_lazy_match = Ix[Qm.level].max_lazy, Qm.good_match = Ix[Qm.level].good_length, Qm.nice_match = Ix[Qm.level].nice_length, Qm.max_chain_length = Ix[Qm.level].max_chain, Qm.strstart = 0, Qm. … [truncated]
+       },
+       lx = (mm, xm, Qm, am, Xm, Om) => {
+         if (!mm) return gx;
+         let nm = 1;
+         if (xm === cx && (xm = 6), am < 0 ? (nm = 0, am = -am) : am > 15 && (nm = 2, am -= 16), Xm < 1 || Xm > 9 || Qm !== Dx || am < 8 || am > 15 || xm < 0 || xm > 9 || Om < 0 || Om > Fx) return Zx(mm, gx);
+         8 === am && (am = 9);
+         const gm = new Ex;
+         return mm.state = gm, gm.strm = mm, gm.wrap = nm, gm.gzhead = null, gm.w_bits = am, gm.w_size = 1 << gm.w_bits, gm.w_mask = gm.w_size - 1, gm.hash_bits = Xm + 7, gm.hash_size = 1 << gm.hash_bits, gm.hash_mask = gm.hash_size - 1, gm.hash_shift = ~~((gm.hash_bits + 3 - 1) / … [truncated]
+       };
+     var Mx = {
+       deflateInit: (mm, xm) => lx(mm, xm, Dx, 15, 8, bx),
+       deflateInit2: lx,
+       deflateReset: px,
+       deflateResetKeep: Bx,
+       deflateSetHeader: (mm, xm) => mm && mm.state ? 2 !== mm.state.wrap ? gx : (mm.state.gzhead = xm, Ox) : gx,
+ ... (76 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L463-L472` → after: `L537-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L537-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L537-L553) · [Before (L463-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L463-L472)

```diff
-       }
-       async requestPostTargets(hh) {
-         return {
-           targets: Array.from({
-             length: hh.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
+         return xm !== ax ? Ox : Xm.wrap <= 0 ? nx : (2 === Xm.wrap ? (dx(Xm, 255 & mm.adler), dx(Xm, mm.adler >> 8 & 255), dx(Xm, mm.adler >> 16 & 255), dx(Xm, mm.adler >> 24 & 255), dx(Xm, 255 & mm.total_in), dx(Xm, mm.total_in >> 8 & 255), dx(Xm, mm.total_in >> 16 & 255), dx(Xm … [truncated]
+       },
+       deflateEnd: mm => {
+         if (!mm || !mm.state) return gx;
+         const xm = mm.state.status;
+         return 42 !== xm && 69 !== xm && 73 !== xm && 91 !== xm && xm !== tx && xm !== Jx && xm !== Ax ? Zx(mm, gx) : (mm.state = null, xm === Jx ? Zx(mm, Yx) : Ox)
+       },
+       deflateSetDictionary: (mm, xm) => {
+         let Qm = xm.length;
+         if (!mm || !mm.state) return gx;
+         const am = mm.state,
+           Xm = am.wrap;
+         if (2 === Xm || 1 === Xm && 42 !== am.status || am.lookahead) return gx;
+         if (1 === Xm && (mm.adler = Mm(mm.adler, xm, Qm, 0)), am.wrap = 0, Qm >= am.w_size) {
+           0 === Xm && (ox(am.head), am.strstart = 0, am.block_start = 0, am.insert = 0);
+           let mm = new Uint8Array(am.w_size);
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L474-L526` → after: `L555-L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L555-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L555-L564) · [Before (L474-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L474-L526)

```diff
-       }
-       put() {
-         return Promise.resolve()
-       }
-       post() {
-         return Promise.resolve()
-       }
-     }
-   },
-   43209: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Oh
-     });
-     var xh = Bh(41990),
-       Vh = Bh.n(xh);
- 
- ... (37 more removed lines; see GitHub link above)
+         const Om = mm.avail_in,
+           nm = mm.next_in,
+           gm = mm.input;
+         for (mm.avail_in = Qm, mm.next_in = 0, mm.input = xm, hx(am); am.lookahead >= 3;) {
+           let mm = am.strstart,
+             xm = am.lookahead - 2;
+           do {
+             am.ins_h = Sx(am, am.ins_h, am.window[mm + 3 - 1]), am.prev[mm & am.w_mask] = am.head[am.ins_h], am.head[am.ins_h] = mm, mm++
+           } while (--xm);
+           am.strstart = mm, am.lookahead = 2, hx(am)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L528-L561` → after: `L566-L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L566-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L566-L577) · [Before (L528-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L528-L561)

```diff
-         return this.worker.onmessage = hh => {
-           const {
-             id: bh,
-             bytes: Bh,
-             inflatedBytes: xh
-           } = hh.data, Vh = this.waiting.get(bh);
-           this.waiting.delete(bh), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Vh || void 0 === Vh || Vh.resolve({
-             bytes: Bh,
-             inflatedBytes: xh
-           })
-         }, this.worker.onerror = hh => {
-           this.broke(hh.message || "it didn't load")
-         }, this.worker.onmessageerror = () => {
-           this.broke("a reply couldn't be read")
-         }, this.worker
-       }
- ... (18 more removed lines; see GitHub link above)
+         return am.strstart += am.lookahead, am.block_start = am.strstart, am.insert = am.lookahead, am.lookahead = 0, am.match_length = am.prev_length = 2, am.match_available = 0, mm.next_in = nm, mm.input = gm, mm.avail_in = Om, am.wrap = Xm, Ox
+       },
+       deflateInfo: "pako deflate (from Nodeca project)"
+     };
+     const ix = (mm, xm) => Object.prototype.hasOwnProperty.call(mm, xm);
+     var Wx = function(mm) {
+         const xm = Array.prototype.slice.call(arguments, 1);
+         for (; xm.length;) {
+           const Qm = xm.shift();
+           if (Qm) {
+             if ("object" !== typeof Qm) throw new TypeError(Qm + "must be non-object");
+             for (const xm in Qm) ix(Qm, xm) && (mm[xm] = Qm[xm])
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L563-L565` → after: `L579-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L579-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L579-L596) · [Before (L563-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L563-L565)

```diff
-           of this.waiting.values()) Bh(hh);
-         this.waiting.clear()
-       }
+         }
+         return mm
+       },
+       jx = mm => {
+         let xm = 0;
+         for (let am = 0, Xm = mm.length; am < Xm; am++) xm += mm[am].length;
+         const Qm = new Uint8Array(xm);
+         for (let am = 0, Xm = 0, Om = mm.length; am < Om; am++) {
+           let xm = mm[am];
+           Qm.set(xm, Xm), Xm += xm.length
+         }
+         return Qm
+       };
+     let qx = !0;
+     try {
+       String.fromCharCode.apply(null, new Uint8Array(1))
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L567-L572` → after: `L598-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L598-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L598-L654) · [Before (L567-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L567-L572)

```diff
-   },
-   43186: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Vh
-     });
-     var xh = Bh(43189);
+     const zx = new Uint8Array(256);
+     for (let Da = 0; Da < 256; Da++) zx[Da] = Da >= 252 ? 6 : Da >= 248 ? 5 : Da >= 240 ? 4 : Da >= 224 ? 3 : Da >= 192 ? 2 : 1;
+     zx[254] = zx[254] = 1;
+     var Lx = mm => {
+         if ("function" === typeof TextEncoder && TextEncoder.prototype.encode) return (new TextEncoder).encode(mm);
+         let xm, Qm, am, Xm, Om, nm = mm.length,
+           gm = 0;
+         for (Xm = 0; Xm < nm; Xm++) Qm = mm.charCodeAt(Xm), 55296 === (64512 & Qm) && Xm + 1 < nm && (am = mm.charCodeAt(Xm + 1), 56320 === (64512 & am) && (Qm = 65536 + (Qm - 55296 << 10) + (am - 56320), Xm++)), gm += Qm < 128 ? 1 : Qm < 2048 ? 2 : Qm < 65536 ? 3 : 4;
+         for (xm = new Uint8Array(gm), Om = 0, Xm = 0; Om < gm; Xm++) Qm = mm.charCodeAt(Xm), 55296 === (64512 & Qm) && Xm + 1 < nm && (am = mm.charCodeAt(Xm + 1), 56320 === (64512 & am) && (Qm = 65536 + (Qm - 55296 << 10) + (am - 56320), Xm++)), Qm < 128 ? xm[Om++] = Qm : Qm < 20 … [truncated]
+         return xm
+       },
+       Cx = (mm, xm) => {
+         const Qm = xm || mm.length;
+         if ("function" === typeof TextDecoder && TextDecoder.prototype.decode) return (new TextDecoder).decode(mm.subarray(0, xm));
+         let am, Xm;
+         const Om = new Array(2 * Qm);
+ ... (41 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L575-L578` → after: `L657-L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L657-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L657-L672) · [Before (L575-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L575-L578)

```diff
-       const bh = (new TextEncoder).encode(hh);
-       return {
-         bytes: (0, xh.e)(bh),
-         inflatedBytes: bh.byteLength
+       this.options = Wx({
+         level: gQ,
+         method: vQ,
+         vy: 16384,
+         windowBits: 15,
+         memLevel: 8,
+         strategy: YQ
+       }, mm || {});
+       let xm = this.options;
+       xm.raw && xm.windowBits > 0 ? xm.windowBits = -xm.windowBits : xm.gzip && xm.windowBits > 0 && xm.windowBits < 16 && (xm.windowBits += 16), this.err = 0, this.DK = "", this.ended = !1, this.chunks = [], this.strm = new Hx, this.strm.avail_out = 0;
+       let Qm = Mx.deflateInit2(this.strm, xm.level, xm.method, xm.windowBits, xm.memLevel, xm.strategy);
+       if (Qm !== OQ) throw new Error(jm[Qm]);
+       if (xm.header && Mx.deflateSetHeader(this.strm, xm.header), xm.dictionary) {
+         let mm;
+         if (mm = "string" === typeof xm.dictionary ? Lx(xm.dictionary) : "[object ArrayBuffer]" === mQ.call(xm.dictionary) ? new Uint8Array(xm.dictionary) : xm.dictionary, Qm = Mx.deflateSetDictionary(this.strm, mm), Qm !== OQ) throw new Error(jm[Qm]);
+         this._dict_set = !0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L589-L592` → after: `L676-L679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L676-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L676-L679) · [Before (L589-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L589-L592)

```diff
-     function kh() {
-       const hh = performance.now(),
-         bh = Date.now();
-       return Math.abs(bh - (hh + Vh)) > xh && (Vh = bh - hh), hh + Vh
+     function KQ(mm, xm) {
+       const Qm = new cQ(xm);
+       if (Qm.push(mm, !0), Qm.err) throw Qm.DK || jm[Qm.err];
+       return Qm.result
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L594-L610` → after: `L681-L844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L681-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L681-L844) · [Before (L594-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L594-L610)

```diff
-   },
-   43219: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Oh
-     });
-     var xh = Bh(43225),
-       Vh = Bh(43234),
-       kh = Bh(1473);
- 
-     function Oh() {
-       return {
-         segmentUploadUrl: `${kh.clientSideServerUrls.indexUrl}${xh.l}`,
-         manifestUrl: `${kh.clientSideServerUrls.indexUrl}${xh.g}`,
-         timeline: {
-           url: `${kh.clientSideServerUrls.indexUrl}${Vh.n}`,
-           maxEvents: Vh.g,
- ... (1 more removed lines; see GitHub link above)
+     cQ.prototype.push = function(mm, xm) {
+       const Qm = this.strm,
+         am = this.options.vy;
+       let Xm, Om;
+       if (this.ended) return !1;
+       for (Om = xm === ~~xm ? xm : !0 === xm ? XQ : xQ, "string" === typeof mm ? Qm.input = Lx(mm) : "[object ArrayBuffer]" === mQ.call(mm) ? Qm.input = new Uint8Array(mm) : Qm.input = mm, Qm.next_in = 0, Qm.avail_in = Qm.input.length;;)
+         if (0 === Qm.avail_out && (Qm.output = new Uint8Array(am), Qm.next_out = 0, Qm.avail_out = am), (Om === QQ || Om === aQ) && Qm.avail_out <= 6) this.onData(Qm.output.subarray(0, Qm.next_out)), Qm.avail_out = 0;
+         else {
+           if (Xm = Mx.deflate(Qm, Om), Xm === nQ) return Qm.next_out > 0 && this.onData(Qm.output.subarray(0, Qm.next_out)), Xm = Mx.deflateEnd(this.strm), this.onEnd(Xm), this.ended = !0, Xm === OQ;
+           if (0 !== Qm.avail_out) {
+             if (Om > 0 && Qm.next_out > 0) this.onData(Qm.output.subarray(0, Qm.next_out)), Qm.avail_out = 0;
+             else if (0 === Qm.avail_in) break
+           } else this.onData(Qm.output)
+         } return !0
+     }, cQ.prototype.onData = function(mm) {
+       this.chunks.push(mm)
+ ... (148 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L613-L622` → after: `L847-L861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L847-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L847-L861) · [Before (L613-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L613-L622)

```diff
-     }
-   },
-   43237: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Vh,
-       e: () => Oh,
-       g: () => kh
-     });
-     var xh = Bh(2206);
-     const Vh = 32768;
+       return 0 !== om && (Xm[Fm + om] = Vm - Am << 24 | 64 << 16), gm.bits = tm, 0
+     };
+     const {
+       Z_FINISH: tQ,
+       Z_BLOCK: JQ,
+       Z_TREES: AQ,
+       Z_OK: ZQ,
+       Z_STREAM_END: kQ,
+       Z_NEED_DICT: oQ,
+       Z_STREAM_ERROR: SQ,
+       Z_DATA_ERROR: TQ,
+       Z_MEM_ERROR: rQ,
+       Z_BUF_ERROR: dQ,
+       Z_DEFLATED: sQ
+     } = qm, GQ = 12, fQ = 30, hQ = mm => (mm >>> 24 & 255) + (mm >>> 8 & 65280) + ((65280 & mm) << 8) + ((255 & mm) << 24);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L624-L625` → after: `L863-L864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L863-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L863-L864) · [Before (L624-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L624-L625)

```diff
-     function kh(hh) {
-       return (new TextEncoder).encode(hh).byteLength
+     function UQ() {
+       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L627-L636` → after: `L866-L876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L866-L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L866-L876) · [Before (L627-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L627-L636)

```diff
-     const Oh = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(hh, bh, Bh, Vh, kh) {
-         if (this.inFlightBytes + Bh > 49152) return await fetch(hh, bh);
-         this.inFlightBytes += Bh, this.countLabel(Vh, 1), null === kh || void 0 === kh || kh(!0);
-         const Oh = () => {
-           this.inFlightBytes -= Bh, this.countLabel(Vh, -1)
-         };
+     const NQ = mm => {
+         if (!mm || !mm.state) return SQ;
+         const xm = mm.state;
+         return mm.total_in = mm.total_out = xm.total = 0, mm.DK = "", xm.wrap && (mm.adler = 1 & xm.wrap), xm.mode = 1, xm.last = 0, xm.havedict = 0, xm.dmax = 32768, xm.head = null, xm.hold = 0, xm.bits = 0, xm.lencode = xm.lendyn = new Int32Array(852), xm.distcode = xm.distdyn  … [truncated]
+       },
+       wQ = mm => {
+         if (!mm || !mm.state) return SQ;
+         const xm = mm.state;
+         return xm.wsize = 0, xm.whave = 0, xm.wnext = 0, NQ(mm)
+       },
+       IQ = (mm, xm) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L638-L646` → after: `L878-L903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L878-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L878-L903) · [Before (L638-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L638-L646)

```diff
-         try {
-           vh = await fetch(hh, {
-             ...bh,
-             keepalive: !0
-           })
-         } catch (Rh) {
-           var Zh;
-           if (Oh(), null !== (Zh = bh.signal) && void 0 !== Zh && Zh.aborted || (0, xh.d)()) throw Rh;
-           return console.info("Session replay keepalive request failed; retrying without keepalive.", Rh), null === kh || void 0 === kh || kh(!1), await fetch(hh, bh)
+         if (!mm || !mm.state) return SQ;
+         const am = mm.state;
+         return xm < 0 ? (Qm = 0, xm = -xm) : (Qm = 1 + (xm >> 4), xm < 48 && (xm &= 15)), xm && (xm < 8 || xm > 15) ? SQ : (null !== am.window && am.wbits !== xm && (am.window = null), am.wrap = Qm, am.wbits = xm, wQ(mm))
+       },
+       EQ = (mm, xm) => {
+         if (!mm) return SQ;
+         const Qm = new UQ;
+         mm.state = Qm, Qm.window = null;
+         const am = IQ(mm, xm);
+         return am !== ZQ && (mm.state = null), am
+       };
+     let BQ, pQ, lQ = !0;
+     const MQ = mm => {
+         if (lQ) {
+           BQ = new Int32Array(512), pQ = new Int32Array(32);
+           let xm = 0;
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L648-L710` → after: `L905-L1324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L905-L1324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L905-L1324) · [Before (L648-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L648-L710)

```diff
-         return Oh(), vh
-       }
-       isInFlight(hh) {
-         var bh;
-         return (null !== (bh = this.inFlightLabels.get(hh)) && void 0 !== bh ? bh : 0) > 0
-       }
-       sendBeacon(hh, bh) {
-         const Bh = kh(bh);
-         return !(this.inFlightBytes + Bh > 57344) && this.beaconSent(navigator.sendBeacon(hh, new Blob([bh], {
-           type: "text/plain"
-         })), Bh)
-       }
-       sendUploadBeacon(hh, bh, Bh) {
-         return !(this.inFlightBytes + Bh > 40960) && this.beaconSent(navigator.sendBeacon(hh, bh), Bh)
-       }
-       countLabel(hh, bh) {
- ... (47 more removed lines; see GitHub link above)
+         mm.lencode = BQ, mm.lenbits = 9, mm.distcode = pQ, mm.distbits = 5
+       },
+       iQ = (mm, xm, Qm, am) => {
+         let Xm;
+         const Om = mm.state;
+         return null === Om.window && (Om.wsize = 1 << Om.wbits, Om.wnext = 0, Om.whave = 0, Om.window = new Uint8Array(Om.wsize)), am >= Om.wsize ? (Om.window.set(xm.subarray(Qm - Om.wsize, Qm), 0), Om.wnext = 0, Om.whave = Om.wsize) : (Xm = Om.wsize - Om.wnext, Xm > am && (Xm =  … [truncated]
+       };
+     var WQ = {
+       inflateReset: wQ,
+       inflateReset2: IQ,
+       inflateResetKeep: NQ,
+       inflateInit: mm => EQ(mm, 15),
+       inflateInit2: EQ,
+       inflate: (mm, xm) => {
+         let Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um, Pm, tm, Jm, Am, Zm, km, om = 0;
+         const Sm = new Uint8Array(4);
+ ... (404 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L712-L745` → after: `L1326-L1336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1326-L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L1326-L1336) · [Before (L712-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L712-L745)

```diff
-     function vh(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vh;
-       const {
-         domSegments: vh,
-         ...Zh
-       } = hh.manifest, Rh = () => ({
-         ...hh,
-         manifest: {
-           ...Zh,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), nh = (0, xh.g)(JSON.stringify(Rh())), oh = [];
-       let Wh = {
- ... (18 more removed lines; see GitHub link above)
+     function aa(mm) {
+       this.options = Wx({
+         vy: 65536,
+         windowBits: 15,
+         to: ""
+       }, mm || {});
+       const xm = this.options;
+       xm.raw && xm.windowBits >= 0 && xm.windowBits < 16 && (xm.windowBits = -xm.windowBits, 0 === xm.windowBits && (xm.windowBits = -15)), !(xm.windowBits >= 0 && xm.windowBits < 16) || mm && mm.windowBits || (xm.windowBits += 32), xm.windowBits > 15 && xm.windowBits < 48 && 0 = … [truncated]
+       let Qm = WQ.inflateInit2(this.strm, xm.windowBits);
+       if (Qm !== CQ) throw new Error(jm[Qm]);
+       if (this.header = new jQ, WQ.inflateGetHeader(this.strm, this.header), xm.dictionary && ("string" === typeof xm.dictionary ? xm.dictionary = Lx(xm.dictionary) : "[object ArrayBuffer]" === qQ.call(xm.dictionary) && (xm.dictionary = new Uint8Array(xm.dictionary)), xm.raw && ( … [truncated]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L748-L773` → after: `L1339-L1342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1339-L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L1339-L1342) · [Before (L748-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L748-L773)

```diff
-     function Zh(hh) {
-       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vh;
-       return vh(hh, function(hh) {
-         var bh;
-         return [...hh.creatorGrants.map((hh => ({
-           list: "creatorGrants",
-           value: hh
-         }))), ...hh.manifest.games.map((hh => ({
-           list: "games",
-           value: hh
-         }))), ...hh.manifest.videoSegments.map((hh => ({
-           list: "videoSegments",
-           value: hh
-         }))), ...hh.manifest.telemetrySegments.map((hh => ({
-           list: "telemetrySegments",
-           value: hh
- ... (10 more removed lines; see GitHub link above)
+     function Xa(mm, xm) {
+       const Qm = new aa(xm);
+       if (Qm.push(mm), Qm.err) throw Qm.DK || jm[Qm.err];
+       return Qm.result
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L775-L783` → after: `L1344-L1369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1344-L1369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L1344-L1369) · [Before (L775-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L775-L783)

```diff
-   },
-   43255: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => xh
-     });
-     class xh extends Error {
-       constructor(hh, bh) {
-         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(hh), this.status = bh, this.storageCode = Bh
+     aa.prototype.push = function(mm, xm) {
+       const Qm = this.strm,
+         am = this.options.vy,
+         Xm = this.options.dictionary;
+       let Om, nm, gm;
+       if (this.ended) return !1;
+       for (nm = xm === ~~xm ? xm : !0 === xm ? LQ : zQ, "[object ArrayBuffer]" === qQ.call(mm) ? Qm.input = new Uint8Array(mm) : Qm.input = mm, Qm.next_in = 0, Qm.avail_in = Qm.input.length;;) {
+         for (0 === Qm.avail_out && (Qm.output = new Uint8Array(am), Qm.next_out = 0, Qm.avail_out = am), Om = WQ.inflate(Qm, nm), Om === HQ && Xm && (Om = WQ.inflateSetDictionary(Qm, Xm), Om === CQ ? Om = WQ.inflate(Qm, nm) : Om === xa && (Om = HQ)); Qm.avail_in > 0 && Om === RQ  … [truncated]
+         switch (Om) {
+           case ma:
+           case xa:
+           case HQ:
+           case Qa:
+             return this.onEnd(Om), this.ended = !0, !1
+         }
+         if (gm = Qm.avail_out, Qm.next_out && (0 === Qm.avail_out || Om === RQ))
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L785-L817` → after: `L1371-L1407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1371-L1407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/334.js#L1371-L1407) · [Before (L785-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/334.js#L785-L817)

```diff
-     }
-   },
-   43234: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Vh,
-       g: () => kh,
-       i: () => Oh,
-       m: () => vh,
-       n: () => xh
-     });
-     const xh = "/index/replay/timeline",
-       Vh = 102400,
-       kh = 100,
-       Oh = 64,
-       vh = 32768
-   },
- ... (17 more removed lines; see GitHub link above)
+       return !0
+     }, aa.prototype.onData = function(mm) {
+       this.chunks.push(mm)
+     }, aa.prototype.onEnd = function(mm) {
+       mm === CQ && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = jx(this.chunks)), this.chunks = [], this.err = mm, this.DK = this.strm.DK
+     };
+     var Oa = {
+       Inflate: aa,
+       inflate: Xa,
+       inflateRaw: function(mm, xm) {
+         return (xm = xm || {}).raw = !0, Xa(mm, xm)
+       },
+       ungzip: Xa,
+       constants: qm
+     };
+     const {
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/335.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/335.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/335.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/335.js#L4-L7)

```diff
-   44446: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => xh,
-       i: () => Vh
+   43160: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => Dm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9-L64` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/335.js#L8-L17) · [Before (L9-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/335.js#L9-L64)

```diff
-     const xh = "The world isn't loaded, so no blocks can be seen.",
-       Vh = "The world isn't loaded, so nothing in it can be seen."
-   },
-   44587: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       C: () => zh,
-       E: () => qh,
-       G: () => Zb,
-       J: () => gh,
-       K: () => Dh,
-       N: () => ch,
-       O: () => Nh,
-       Q: () => uh,
-       R: () => xb,
-       S: () => Bb,
-       T: () => sh,
- ... (40 more removed lines; see GitHub link above)
+     Qm(43151);
+     var am = Qm(54),
+       Xm = Qm(2045),
+       Om = Qm(1469),
+       nm = Qm(1805),
+       gm = Qm(1460),
+       Ym = Qm(7894),
+       cm = Qm(2007),
+       Km = Qm(1523);
+     let ym;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L71` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/335.js#L26) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/335.js#L71)

```diff
-       return Ch
+       ym = null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L75-L206` → after: `L32-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L32-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/335.js#L32-L56) · [Before (L75-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/335.js#L75-L206)

```diff
-       return ph
-     }
- 
-     function Nh() {
-       return (0, Oh.E)() && !ph
-     }
- 
-     function gh(hh) {
-       let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (hh !== ph) {
-         ph = hh;
-         for (const hh of [...Ih]) hh(ph);
-         bh && Bb()
-       }
-     }
- 
- ... (116 more removed lines; see GitHub link above)
+       const {
+         t: mm
+       } = (0, Om.A)(), [xm] = (0, am.useState)(em);
+       return (0, am.useEffect)((() => Fm), []), (0, Vm.jsxs)(Ym.d, {
+         children: [(0, Vm.jsxs)("main", {
+           className: "GiftCardPageBody GiftCardRedeemPage",
+           children: [(0, Vm.jsx)("header", {
+             className: "GiftCardPageHeader",
+             children: (0, Vm.jsx)("h1", {
+               className: "FullyFancyText",
+               children: mm("giftCard:heading")
+             })
+           }), (0, Vm.jsx)(Km.e, {
+             level: 2,
+             surface: "panel",
+             className: "GiftCardRedeemPanel",
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L209-L727` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/335.js#L59) · [Before (L209-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/335.js#L209-L727)

```diff
-   43273: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => th,
-       g: () => fh,
-       k: () => Xh,
-       o: () => nh,
-       p: () => Hh,
-       s: () => Wh,
-       v: () => Rh,
-       w: () => Th,
-       y: () => oh
-     });
-     var xh = Bh(41996);
-     const Vh = {
-       memoryBytes: () => 0,
-       busy: () => !1
- ... (503 more removed lines; see GitHub link above)
+   43151: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/336.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/336.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L4)

```diff
-   43304: (hh, bh, Bh) => {
+   43276: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L6-L7)

```diff
-       e: () => fR,
-       h: () => rT
+       d: () => cm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L9-L131` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L8-L9) · [Before (L9-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L9-L131)

```diff
-     const xh = "0.9.4",
-       Vh = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: xh
-       };
-     var kh = Vh;
-     const Oh = "$early_access_features",
-       vh = "$active_feature_flags",
-       Zh = "$feature_flag_details",
-       Rh = "$feature_flag_errors",
-       nh = "$feature_flag_evaluated_at",
-       oh = "$feature_flag_request_id",
-       Wh = "$minimal_flag_called_events",
-       Th = "$enabled_feature_flags",
- ... (107 more removed lines; see GitHub link above)
+     var am = Qm(7934);
+     const Xm = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L133-L134` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L11-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L11-L18) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L133-L134)

```diff
-     function WB(hh, bh) {
-       return -1 !== hh.indexOf(bh)
+     function Om(mm) {
+       return new Promise(((xm, Qm) => {
+         mm.onsuccess = () => {
+           xm(mm.result)
+         }, mm.onerror = () => {
+           Qm(mm.error)
+         }
+       }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L144-L159` → after: `L22-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L22-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L22-L29) · [Before (L144-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L144-L159)

```diff
-       var bh;
-       const Bh = [];
-       return null !== (bh = JSON.stringify(hh, (function(hh, bh) {
-         if ("bigint" == typeof bh) return bh.toString();
-         if ("function" != typeof bh && "symbol" != typeof bh) {
-           if (bh instanceof Error) return {
-             name: bh.name,
-             message: bh.message,
-             stack: bh.stack
-           };
-           if (bh && "object" == typeof bh) {
-             for (; Bh.length > 0 && Bh[Bh.length - 1] !== this;) Bh.pop();
-             if (Bh.includes(bh)) return "[Circular]";
-             Bh.push(bh)
-           }
-           return bh
+       return new Promise(((xm, Qm) => {
+         mm.oncomplete = () => {
+           xm()
+         }, mm.onerror = () => {
+           Qm(mm.error)
+         }, mm.onabort = () => {
+           var xm;
+           Qm(null !== (xm = mm.error) && void 0 !== xm ? xm : new Error("IndexedDB transaction aborted"))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L161` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L31) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L161)

```diff
-       }))) && void 0 !== bh ? bh : "null"
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L191` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L35) · [Before (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L191)

```diff
-       return null === hh || "object" != typeof hh
+       return IDBKeyRange.bound([mm], [mm, []])
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L195` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L39) · [Before (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L195)

```diff
-       return {}.toString.call(hh) === `[object ${bh}]`
+       return IDBKeyRange.bound([mm, xm], [mm, xm, []])
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L197-L207` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L41-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L41-L43) · [Before (L197-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L197-L207)

```diff
- 
-     function FB(hh) {
-       switch ({}.toString.call(hh)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return qB(hh, Error)
+     class cm {
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L209-L219` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L45-L46) · [Before (L209-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L209-L219)

```diff
-     }
- 
-     function sB(hh) {
-       return "u" > typeof Event && qB(hh, Event)
-     }
- 
-     function qB(hh, bh) {
-       try {
-         return hh instanceof bh
-       } catch (hh) {
-         return !1
+       get working() {
+         return !this.failed
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L221-L231` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L48-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L48-L53) · [Before (L221-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L221-L231)

```diff
-     }
-     const zB = [!0, "true", 1, "1", "yes"],
-       cB = hh => WB(zB, hh),
-       DB = [!1, "false", 0, "0", "no"];
- 
-     function jB(hh, bh, Bh, xh, Vh, kh, Oh) {
-       try {
-         var vh = hh[kh](Oh),
-           Zh = vh.value
-       } catch (hh) {
-         return void Bh(hh)
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
+         }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L233-L248` → after: `L55-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L55-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L55-L83) · [Before (L233-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L233-L248)

```diff
-       vh.done ? bh(Zh) : Promise.resolve(Zh).then(xh, Vh)
-     }
- 
-     function eB(hh) {
-       return function() {
-         var bh = this,
-           Bh = arguments;
-         return new Promise((function(xh, Vh) {
-           var kh = hh.apply(bh, Bh);
- 
-           function Oh(hh) {
-             jB(kh, xh, Vh, Oh, vh, "next", hh)
-           }
- 
-           function vh(hh) {
-             jB(kh, xh, Vh, Oh, vh, "throw", hh)
+       putRecording(mm) {
+         this.write(["recordings"], (xm => {
+           xm.objectStore("recordings").put(mm)
+         }))
+       }
+       putVideoSequence(mm, xm, Qm) {
+         this.write(["recordings", "videoSequences"], (am => {
+           am.objectStore("recordings").put(mm), am.objectStore("videoSequences").put({
+             recordingId: mm.recordingId,
+             segmentId: xm,
+             sequence: Qm
+           })
+         }))
+       }
+       appendVideo(mm, xm) {
+         this.write(["videoHeaders", "videoChunks"], (Qm => {
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L253-L279` → after: `L87-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L87-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L87-L95) · [Before (L253-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L253-L279)

```diff
-     }
-     const GB = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       yB = new Map,
-       PB = function(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!hh) return !1;
-         const Bh = function(hh, bh) {
-             let Bh = "";
-             for (let xh = 0; bh.length > xh; xh++) {
-               const hh = bh[xh];
-               Bh += hh.length + ":" + hh
-             }
-             return hh.length + ":" + hh + "|" + bh.length + ":" + Bh
-           }(hh, bh),
-           xh = yB.get(Bh);
-         if (void 0 !== xh) return xh;
- ... (11 more removed lines; see GitHub link above)
+       removeVideoChunks(mm, xm) {
+         this.write(["videoChunks"], (Qm => {
+           Qm.objectStore("videoChunks").delete(Ym(mm, xm))
+         }))
+       }
+       removeVideo(mm, xm) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Qm => {
+           Qm.objectStore("videoHeaders").delete([mm, xm]), Qm.objectStore("videoChunks").delete(Ym(mm, xm)), Qm.objectStore("videoSequences").delete([mm, xm]), Qm.objectStore("videoProgress").delete([mm, xm])
+         }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L281-L283` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L97-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L97-L100) · [Before (L281-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L281-L283)

```diff
-       _applyRefill(hh, bh) {
-         const Bh = Math.floor((bh - hh.lastAccess) / this._refillInterval);
-         Bh > 0 && (hh.tokens = Math.min(hh.tokens + Bh * this._refillRate, this._bucketSize), hh.lastAccess = hh.lastAccess + Bh * this._refillInterval)
+       putTelemetry(mm) {
+         this.write(["telemetry"], (xm => {
+           xm.objectStore("telemetry").put(mm)
+         }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L285-L293` → after: `L102-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L102-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L102-L124) · [Before (L285-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L285-L293)

```diff
-       consumeRateLimit(hh) {
-         var bh;
-         const Bh = Date.now(),
-           xh = String(hh);
-         let Vh = this._buckets[xh];
-         return Vh ? this._applyRefill(Vh, Bh) : (Vh = {
-           tokens: this._bucketSize,
-           lastAccess: Bh
-         }, this._buckets[xh] = Vh), 0 === Vh.tokens || (Vh.tokens--, 0 === Vh.tokens && (null === (bh = this._onBucketRateLimited) || void 0 === bh || bh.call(this, hh)), 0 === Vh.tokens)
+       removeTelemetry(mm, xm) {
+         this.write(["telemetry"], (Qm => {
+           Qm.objectStore("telemetry").delete([mm, xm])
+         }))
+       }
+       putDom(mm) {
+         this.write(["dom"], (xm => {
+           xm.objectStore("dom").put(mm)
+         }))
+       }
+       queueDom(mm, xm, Qm) {
+         this.write(["recordings", "dom", "domTail"], (am => {
+           am.objectStore("recordings").put(mm), am.objectStore("dom").put(xm), am.objectStore("domTail").delete(Ym(xm.recordingId, Qm))
+         }), (am => {
+           console.warn(`Session replay couldn't journal page recording chunk ${xm.sequence}; a closing tab may lose it.`, am), this.write(["recordings", "domTail"], (am => {
+             am.objectStore("recordings").put(mm), am.objectStore("domTail").delete(Ym(xm.recordingId, Qm))
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L295-L296` → after: `L126-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L126-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L126-L149) · [Before (L295-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L295-L296)

```diff
-       stop() {
-         this._buckets = {}
+       removeDomTail(mm, xm) {
+         this.write(["domTail"], (Qm => {
+           Qm.objectStore("domTail").delete(Ym(mm, xm))
+         }))
+       }
+       removeDom(mm, xm) {
+         this.write(["dom"], (Qm => {
+           Qm.objectStore("dom").delete([mm, xm])
+         }))
+       }
+       putTimeline(mm) {
+         this.write(["timeline"], (xm => {
+           xm.objectStore("timeline").put(mm)
+         }))
+       }
+       removeTimeline(mm, xm) {
+ ... (8 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L298-L404` → after: `L151-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L151-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L151-L170) · [Before (L298-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L298-L404)

```diff
-     };
-     const AB = "Mobile",
-       MB = "Android",
-       EB = "Tablet",
-       uB = "Android Tablet",
-       hx = "iPad",
-       bx = "Apple Watch",
-       Bx = "Safari",
-       xx = "BlackBerry",
-       Vx = "Samsung Internet",
-       kx = "Chrome",
-       Ox = "Chrome iOS",
-       vx = "Internet Explorer",
-       Zx = "Internet Explorer Mobile",
-       Rx = "Opera",
-       nx = "Microsoft Edge",
- ... (91 more removed lines; see GitHub link above)
+       async read(mm) {
+         const xm = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
+           Qm = gm(mm.recordingId),
+           am = mm => Om(xm.objectStore(mm).getAll(Qm)),
+           [Xm, nm, Ym, cm, Km, ym, em, Fm] = await Promise.all([am("videoHeaders"), am("videoChunks"), am("videoSequences"), am("videoProgress"), am("telemetry"), am("dom"), am("domTail"), am("timeline")]);
+         return {
+           recording: mm,
+           telemetry: Km,
+           dom: ym,
+           domTails: em,
+           timeline: Fm,
+           video: Xm.map((mm => {
+             var xm, Qm, am;
+             return {
+               header: mm,
+               sequence: null !== (xm = null === (Qm = Ym.find((xm => xm.segmentId === mm.segmentId))) || void 0 === Qm ? void 0 : Qm.sequence) && void 0 !== xm ? xm : null,
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L406-L419` → after: `L172-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L172-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L172-L203) · [Before (L406-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L406-L419)

```diff
-         return null
-       },
-       Ux = [
-         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), hh => [tx, hh && hh[1] || ""]],
-         [new RegExp(Tx, "i"), [Tx, ""]],
-         [new RegExp(Hx, "i"), [Hx, ""]],
-         [ex, [xx, ""]],
-         [new RegExp(Kx, "i"), (hh, bh) => {
-           if (/Phone/.test(bh) || /WPDesktop/.test(bh)) return [mx, ""];
-           if (new RegExp(AB).test(bh) && !/IEMobile\b/.test(bh)) return ["Windows Mobile", ""];
-           const Bh = /Windows NT ([0-9.]+)/i.exec(bh);
-           if (Bh && Bh[1]) {
-             let hh = Gx[Bh[1]] || "";
-             return /arm/i.test(bh) && (hh = "RT"), [Kx, hh]
+       }
+       async deleteRecording(mm) {
+         const xm = (await this.open()).transaction([...Xm], "readwrite");
+         xm.objectStore("recordings").delete(mm);
+         for (const Qm of Xm.slice(1)) xm.objectStore(Qm).delete(gm(mm));
+         await nm(xm)
+       }
+       async forgetSent(mm, xm) {
+         const Qm = (await this.open()).transaction([...Xm], "readwrite"),
+           {
+             recordingId: am
+           } = mm;
+         Qm.objectStore("recordings").put(mm);
+         for (const Xm of xm.videoSegmentIds) Qm.objectStore("videoHeaders").delete([am, Xm]), Qm.objectStore("videoChunks").delete(Ym(am, Xm)), Qm.objectStore("videoSequences").delete([am, Xm]), Qm.objectStore("videoProgress").delete([am, Xm]);
+         for (const Xm of xm.telemetrySequences) Qm.objectStore("telemetry").delete([am, Xm]);
+         for (const Xm of xm.domSequences) Qm.objectStore("dom").delete([am, Xm]);
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L421-L483` → after: `L205-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L205-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L205-L223) · [Before (L421-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L421-L483)

```diff
-           return [Kx, ""]
-         }],
-         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, hh => hh && hh[3] ? ["iOS", [hh[3], hh[4], hh[5] || "0"].join(".")] : ["iOS", ""]],
-         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, hh => {
-           let bh = "";
-           return hh && hh.length >= 3 && (bh = iB(hh[2]) ? hh[3] : hh[2]), ["watchOS", bh]
-         }],
-         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), hh => hh && hh[2] ? [MB, [hh[2], hh[3], hh[4] || "0"].join(".")] : [MB, ""]],
-         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, hh => {
-           const bh = ["Mac OS X", ""];
-           return hh && hh[1] && (bh[1] = [hh[1], hh[2], hh[3] || "0"].join(".")), bh
-         }],
-         [/Mac/i, ["Mac OS X", ""]],
-         [/CrOS/, ["Chrome OS", ""]],
-         [/Linux|debian/i, ["Linux", ""]]
-       ],
- ... (47 more removed lines; see GitHub link above)
+         };
+         null === this.db ? this.open().then(am, (mm => {
+           this.fail(mm)
+         })) : am(this.db)
+       }
+       fail(mm) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", mm), this.dropTails())
+       }
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const mm = mm => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", mm)
+         };
+         try {
+           const xm = this.db.transaction(["domTail"], "readwrite");
+           for (const mm of this.tailRecordings) xm.objectStore("domTail").delete(gm(mm));
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L486` → after: `L226-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L226-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L226-L263) · [Before (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L486)

```diff
-       return bh
+       open() {
+         return this.opening ??= new Promise(((mm, xm) => {
+           const Qm = indexedDB.open(am.k, 5);
+           Qm.onupgradeneeded = mm => {
+             const xm = Qm.result;
+             mm.oldVersion < 1 && (xm.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), xm.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), xm.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), xm.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), xm.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+             })), mm.oldVersion < 2 && xm.createObjectStore("videoProgress", {
+ ... (22 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L490-L495` → after: `L276-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L276-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L276-L283) · [Before (L490-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L490-L495)

```diff
-       if (!bh) return hh;
-       let Bh = [];
-       try {
-         Bh = Object.keys(bh)
-       } catch (hh) {
-         Bh = []
+       return new Blob([Xm.encode(`${JSON.stringify(mm)}\n`), xm], {
+         type: "text/plain"
+       })
+     }
+     class nm {
+       constructor(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.token = mm, this.relay = xm, this.nowMs = Qm, this.refused = !1, this.skipUntilMs = 0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L497` → after: `L285-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L285-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L285-L299) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L497)

```diff
-       for (const xh of Bh) {
+       async send(mm, xm, Qm, Xm, nm) {
+         if (this.goesDirect(xm, Qm)) return null;
+         const gm = Om({
+             token: this.token,
+             contentType: Qm,
+             target: mm
+           }, xm),
+           Ym = {
+             method: "POST",
+             headers: {
+               "Content-Type": "text/plain"
+             },
+             body: gm,
+             signal: Xm
+           };
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L500` → after: `L302-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L302-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L302-L304) · [Before (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L500)

```diff
-           Bh = bh[xh]
+           const mm = xm.byteLength <= am.e ? await am.g.fetch(this.relay.url, Ym, gm.size, Qm) : await fetch(this.relay.url, Ym);
+           if (!mm.ok) throw new Error(`HTTP ${mm.status}`);
+           if (cm = await mm.json(), "refused" !== cm.outcome && ("forwarded" !== cm.outcome || !Number.isInteger(cm.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(cm)}`)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L502` → after: `L306-L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L306-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L306-L307) · [Before (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L502)

```diff
-           Bh = BV
+           if (!0 === (null === nm || void 0 === nm ? void 0 : nm.aborted)) throw Km;
+           return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Km), this.skipUntilMs = this.nowMs() + 12e4, null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L504-L524` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L309) · [Before (L504-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L504-L524)

```diff
-         Object.defineProperty(hh, xh, {
-           value: Bh,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
-       }
-       return hh
-     }
-     Date, Date;
-     const kV = 3e5;
-     var OV = class {
-       record(hh) {
-         if ("too-large" === hh.kind) return;
-         if ("retry-later" !== hh.kind) return void this.reset();
-         if (!hh.retryAfterMs) return;
- ... (5 more removed lines; see GitHub link above)
+         return "refused" === cm.outcome ? (console.info(`Session replay's part joiner refused to relay (${cm.reason}); uploading straight to storage.`), this.refused = !0, null) : cm.status
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L526-L536` → after: `L311-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L311-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L311-L318) · [Before (L526-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L526-L536)

```diff
-       remainingMs() {
-         const hh = Date.now();
-         if (this._installedAt - 5e3 > hh) return this.reset(), 0;
-         const bh = Math.min(kV, Math.max(0, this._until - hh));
-         return 0 === bh && this.reset(), bh
-       }
-       isOpen() {
-         return this.remainingMs() > 0
-       }
-       reset() {
-         this._until = 0, this._installedAt = 0
+       beacon(mm, xm, Qm, am) {
+         if (this.goesDirect(xm, Qm)) return null;
+         const Xm = Om({
+           token: this.token,
+           contentType: Qm,
+           target: mm
+         }, xm);
+         return am.sendUploadBeacon(this.relay.url, Xm, Xm.size)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L538-L539` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L320-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L320-L321) · [Before (L538-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L538-L539)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
+       goesDirect(mm, xm) {
+         return this.refused || this.nowMs() < this.skipUntilMs || mm.byteLength > this.relay.maxBytes || "video/mp4" === xm
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L563` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L326) · [Before (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L563)

```diff
-       return hh ? hh.split("#")[0] : hh
+       return void 0 === (null === mm || void 0 === mm ? void 0 : mm.relay) ? null : new nm(mm.token, mm.relay)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L565-L570` → after: `L328-L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L328-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L328-L334) · [Before (L565-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L565-L570)

```diff
- 
-     function oV(hh) {
-       try {
-         return hh()
-       } catch (hh) {
-         return
+     class Ym {
+       constructor() {
+         this.relays = new Map
+       }
+       for (mm) {
+         let xm = this.relays.get(mm.recordingId);
+         return void 0 === xm && (xm = gm(mm.partJoiner), this.relays.set(mm.recordingId, xm)), xm
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L573-L600` → after: `L337-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L337-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L337-L347) · [Before (L573-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L573-L600)

```diff
- 
-     function WV(hh, bh) {
-       const Bh = setTimeout(hh, bh);
-       return null != Bh && Bh.unref && (null == Bh || Bh.unref()), Bh
-     }
- 
-     function TV(hh, bh, Bh) {
-       return HV.apply(this, arguments)
-     }
- 
-     function HV() {
-       return (HV = eB((function*(hh, bh, Bh) {
-         let xh;
-         try {
-           return yield Promise.race([hh, new Promise(((hh, Vh) => {
-             xh = WV((() => {
- ... (12 more removed lines; see GitHub link above)
+   },
+   43252: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => bm,
+       f: () => Fm,
+       g: () => Ym
+     });
+     var am = Qm(43233),
+       Xm = Qm(1493),
+       Om = Qm(43249);
+     const nm = 1024;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L603-L607` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L350) · [Before (L603-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L603-L607)

```diff
-       return tV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
-         return typeof hh
-       } : function(hh) {
-         return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
-       }, tV(hh)
+       return 6e4 + Math.ceil(mm / 16384 * 1e3)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L611-L637` → after: `L354-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L354-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L354-L361) · [Before (L611-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L611-L637)

```diff
-       return (bh = function(hh) {
-         var bh = function(hh) {
-           if ("object" != tV(hh) || !hh) return hh;
-           var bh = hh[Symbol.toPrimitive];
-           if (void 0 !== bh) {
-             var Bh = bh.call(hh, "string");
-             if ("object" != tV(Bh)) return Bh;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(hh)
-         }(hh);
-         return "symbol" == tV(bh) ? bh : bh + ""
-       }(bh)) in hh ? Object.defineProperty(hh, bh, {
-         value: Bh,
-         enumerable: !0,
-         configurable: !0,
- ... (11 more removed lines; see GitHub link above)
+       const Xm = new FormData;
+       let Om = xm.byteLength + nm;
+       for (const [nm, gm] of Object.entries(mm.fields)) Xm.append(nm, gm), Om += (0, am.i)(nm) + (0, am.i)(gm);
+       return Xm.append("file", new Blob([xm], {
+         type: Qm
+       })), {
+         form: Xm,
+         byteLength: Om
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L642-L651` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L365-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L365-L366) · [Before (L642-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L642-L651)

```diff
-     function KV(hh) {
-       for (var bh = 1; arguments.length > bh; bh++) {
-         var Bh = null != arguments[bh] ? arguments[bh] : {};
-         bh % 2 ? XV(Object(Bh), !0).forEach((function(bh) {
-           fV(hh, bh, Bh[bh])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : XV(Object(Bh)).forEach((function(bh) {
-           Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
-         }))
-       }
-       return hh
+     function cm(mm, xm, Qm) {
+       return new Om.b(`Segment ${mm} failed with ${xm}${null===Qm?"":` (${Qm})`}`, xm, Qm)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L656-L684` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L370) · [Before (L656-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L656-L684)

```diff
-       var bh;
-       const Bh = globalThis._posthogChunkIds,
-         xh = globalThis._debugIds;
-       if (!Bh && !xh) return;
-       const Vh = Bh ? Object.keys(Bh) : [],
-         kh = xh ? Object.keys(xh) : [];
-       if (CV && YV(Bh, Vh, wV) && YV(xh, kh, lV)) return CV;
-       wV = Bh ? KV({}, Bh) : void 0, lV = xh ? KV({}, xh) : void 0, CV = {}, null !== (bh = mV) && void 0 !== bh || (mV = {});
-       const Oh = (bh, Bh) => {
-         for (const Vh of bh) {
-           const bh = Bh[Vh];
-           if (!bh) continue;
-           const kh = null == mV ? void 0 : mV[Vh];
-           if (kh) {
-             CV[kh] = bh;
-             continue
- ... (13 more removed lines; see GitHub link above)
+       if (mm < 200 || mm > 299) throw cm("POST", mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L687-L688` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L373-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L373-L374) · [Before (L687-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L687-L688)

```diff
-     function YV(hh, bh, Bh) {
-       return hh && Bh ? bh.length === Object.keys(Bh).length && bh.every((bh => hh[bh] === Bh[bh])) : hh === Bh
+     function ym(mm, xm) {
+       if ((mm < 200 || mm > 299) && (!xm || 412 !== mm)) throw cm("PUT", mm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L690-L693` → after: `L376-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L376-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L376-L383) · [Before (L690-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L690-L693)

```diff
-     var QV = class {
-       constructor(hh, bh) {
-         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = hh, this.stackParser = bh, this.modifiers = Bh
+     async function em(mm) {
+       var xm, Qm;
+       if (mm.ok) return null;
+       let am;
+       try {
+         am = await mm.text()
+       } catch (Xm) {
+         return console.warn("Session replay couldn't read storage's error answer", Xm), null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L695` → after: `L385-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L385-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L385-L389) · [Before (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L695)

```diff
-       buildFromUnknown(hh) {
+       return null !== (xm = null === (Qm = /<Code>([^<]+)<\/Code>/.exec(am)) || void 0 === Qm ? void 0 : Qm[1]) && void 0 !== xm ? xm : null
+     }
+     class Fm {
+       constructor(mm) {
+         var xm;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L697-L707` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L391) · [Before (L697-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L697-L707)

```diff
-         const Bh = bh && bh.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           xh = this.buildCoercingContext(Bh, bh, 0).apply(hh),
-           Vh = this.buildParsingContext(bh),
-           kh = this.parseStacktrace(xh, Vh);
-         return {
-           $exception_list: this.convertToExceptionList(kh, Bh),
-           $exception_level: "error"
-         }
+         this.segmentUploadUrl = mm, this.deadline = void 0, this.relay = void 0, this.deadline = Qm.deadline, this.relay = null !== (xm = Qm.relay) && void 0 !== xm ? xm : null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L709-L714` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L393-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L393-L394) · [Before (L709-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L709-L714)

```diff
-       modifyFrames(hh) {
-         var bh = this;
-         return eB((function*() {
-           for (const Bh of hh) Bh.stacktrace && Bh.stacktrace.frames && mB(Bh.stacktrace.frames) && (Bh.stacktrace.frames = yield bh.applyModifiers(Bh.stacktrace.frames));
-           return hh
-         }))()
+       requestPutUrl(mm) {
+         return this.presign(mm)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L716-L723` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L396-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L396-L397) · [Before (L716-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L716-L723)

```diff
-       coerceFallback(hh) {
-         var bh;
-         return {
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (bh = hh.syntheticException) || void 0 === bh ? void 0 : bh.stack,
-           synthetic: !0
-         }
+       requestPostTargets(mm) {
+         return this.presign(mm)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L725-L735` → after: `L399-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L399-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L399-L430) · [Before (L725-L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L725-L735)

```diff
-       parseStacktrace(hh, bh) {
-         var Bh;
-         let xh, Vh;
-         if (null != hh.cause && (xh = this.parseStacktrace(hh.cause, bh)), "" != hh.stack && null != hh.stack) try {
-           Vh = this.applyChunkIds(this.stackParser(hh.stack, hh.synthetic ? bh.skipFirstLines : 0), bh.chunkIdMap)
-         } catch (hh) {}
-         return KV(KV({}, hh), {}, {
-           cause: xh,
-           stack: Vh,
-           errors: null === (Bh = hh.errors) || void 0 === Bh ? void 0 : Bh.map((hh => this.parseStacktrace(hh, bh)))
-         })
+       async presign(mm) {
+         const xm = await fetch(this.segmentUploadUrl, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
+           },
+           body: JSON.stringify(mm),
+           signal: this.signal(6e4)
+         });
+         if (!xm.ok) throw new Om.b(`Segment presign failed with ${xm.status}`, xm.status);
+         return await xm.json()
+       }
+       async put(mm, xm, Qm, Xm) {
+         const Om = await this.sendThroughRelay({
+           method: "PUT",
+           url: mm,
+ ... (16 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L737-L738` → after: `L432-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L432-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L432-L447) · [Before (L737-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L737-L738)

```diff
-       applyChunkIds(hh, bh) {
-         return hh.map((hh => (hh.filename && bh && (hh.chunk_id = bh[hh.filename]), hh)))
+       async post(mm, xm, Qm) {
+         const Xm = await this.sendThroughRelay({
+           method: "POST",
+           url: mm.url,
+           fields: mm.fields
+         }, xm, Qm);
+         if (null !== Xm) return void Km(Xm);
+         const {
+           form: Om,
+           byteLength: nm
+         } = Ym(mm, xm, Qm), cm = {
+           method: "POST",
+           body: Om,
+           signal: this.signal(gm(nm))
+         }, ym = nm <= am.e ? await am.g.fetch(mm.url, cm, nm, Qm) : await fetch(mm.url, cm);
+         Km(ym.status, await em(ym))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L740-L743` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L449-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L449-L450) · [Before (L740-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L740-L743)

```diff
-       applyCoercers(hh, bh) {
-         for (const Bh of this.coercers)
-           if (Bh.match(hh)) return Bh.coerce(hh, bh);
-         return this.coerceFallback(bh)
+       async sendThroughRelay(mm, xm, Qm) {
+         return null === this.relay ? null : await this.relay.send(mm, xm, Qm, this.signal(gm(xm.byteLength)), this.deadline)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L745-L751` → after: `L452-L454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L452-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L452-L454) · [Before (L745-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L745-L751)

```diff
-       applyModifiers(hh) {
-         var bh = this;
-         return eB((function*() {
-           let Bh = hh;
-           for (const hh of bh.modifiers) Bh = yield hh(Bh);
-           return Bh
-         }))()
+       signal(mm) {
+         const xm = (0, Xm.y)(mm);
+         return void 0 === this.deadline ? xm : (0, Xm.o)([this.deadline, xm])
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L753-L785` → after: `L456-L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L456-L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L456-L462) · [Before (L753-L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L753-L785)

```diff
-       convertToExceptionList(hh, bh) {
-         const Bh = [],
-           xh = (hh, Vh, kh) => {
-             var Oh;
-             const vh = Bh.length,
-               Zh = void 0 === Vh ? KV(KV({
-                 type: "string" == typeof bh.type && bh.type.length > 0 ? bh.type : "generic"
-               }, "boolean" == typeof bh.handled ? {
-                 handled: bh.handled
-               } : void 0 === bh.handled ? {
-                 handled: !0
-               } : {}), {}, {
-                 synthetic: "boolean" == typeof bh.synthetic ? bh.synthetic : hh.synthetic,
-                 exception_id: vh
-               }) : {
-                 type: "chained",
- ... (17 more removed lines; see GitHub link above)
+     }
+     class bm {
+       async requestPutUrl(mm) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
+         }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L787-L788` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L464) · [Before (L787-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L787-L788)

```diff
-       buildParsingContext(hh) {
-         var bh;
+       async requestPostTargets(mm) {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L790-L791` → after: `L466-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L466-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L466-L472) · [Before (L790-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L790-L791)

```diff
-           chunkIdMap: iV(this.stackParser),
-           skipFirstLines: null !== (bh = hh.skipFirstLines) && void 0 !== bh ? bh : 1
+           targets: Array.from({
+             length: mm.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L794-L808` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L475-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L475-L476) · [Before (L794-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L794-L808)

```diff
-       getAggregateErrors(hh) {
-         try {
-           if (FB(hh)) {
-             let Bh = Object.getPrototypeOf(hh);
-             for (let xh = 0; Bh && 100 > xh; xh++) {
-               var bh;
-               const xh = null === (bh = Object.getOwnPropertyDescriptor(Bh, "constructor")) || void 0 === bh ? void 0 : bh.value;
-               if ("function" == typeof xh && "AggregateError" === xh.name) {
-                 const bh = hh.errors;
-                 return mB(bh) ? bh : void 0
-               }
-               Bh = Object.getPrototypeOf(Bh)
-             }
-           }
-         } catch (hh) {}
+       put() {
+         return Promise.resolve()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L810-L885` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L478-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L478-L479) · [Before (L810-L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L810-L885)

```diff
-       buildCoercingContext(hh, bh) {
-         var Bh = this;
-         let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Vh = 0,
-           kh = 0,
-           Oh = !1;
-         const vh = new Set,
-           Zh = [],
-           Rh = {},
-           nh = function(hh, bh) {
-             let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const nh = oh(bh, xh),
-               Wh = nh.apply;
-             if (nh.apply = bh => {
-                 Zh.push(hh);
-                 try {
- ... (60 more removed lines; see GitHub link above)
+       post() {
+         return Promise.resolve()
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L897-L904` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L490-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L490-L491) · [Before (L897-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L897-L904)

```diff
-     function IV(hh, bh, Bh, xh, Vh) {
-       const kh = {
-         platform: hh,
-         filename: bh,
-         function: "<anonymous>" === Bh ? "?" : Bh,
-         in_app: dV(bh)
-       };
-       return iB(xh) || (kh.lineno = xh), iB(Vh) || (kh.colno = Vh), kh
+     function Om() {
+       return Xm()('(()=>{var mm={4:(mm,xm,Qm)=>{function am(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Xm(mm){return mm instanceof Uint8Array&&(!am()||!Buffer.isBuffer(mm))}function Om(mm){return mm i … [truncated]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L906-L927` → after: `L493-L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L493-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L493-L526) · [Before (L906-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L906-L927)

```diff
-     const JV = (hh, bh) => {
-         const Bh = -1 !== hh.indexOf("safari-extension"),
-           xh = -1 !== hh.indexOf("safari-web-extension");
-         return Bh || xh ? [-1 !== hh.indexOf("@") ? hh.split("@")[0] : "?", Bh ? `safari-extension:${bh}` : `safari-web-extension:${bh}`] : [hh, bh]
-       },
-       SV = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
-       aV = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
-       NV = /\((\S*)(?::(\d+))(?::(\d+))\)/,
-       gV = (hh, bh) => {
-         const Bh = SV.exec(hh);
-         if (Bh) {
-           const [, hh, xh, Vh] = Bh;
-           return IV(bh, hh, "?", +xh, +Vh)
-         }
-         const xh = aV.exec(hh);
-         if (xh) {
- ... (6 more removed lines; see GitHub link above)
+     class nm {
+       constructor() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = mm, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(mm) {
+         return new Promise(((xm, Qm) => {
+           var am;
+           const Xm = null !== (am = this.worker) && void 0 !== am ? am : this.start();
+           if (null === Xm) return void Qm(this.failure);
+           const Om = this.nextId++;
+           this.waiting.set(Om, {
+             resolve: xm,
+             reject: Qm
+           });
+           const nm = {
+ ... (18 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L929-L937` → after: `L528-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L528-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L528-L561) · [Before (L929-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L929-L937)

```diff
-       },
-       FV = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
-       sV = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
-       qV = (hh, bh) => {
-         const Bh = FV.exec(hh);
-         if (Bh) {
-           if (Bh[3] && Bh[3].indexOf(" > eval") > -1) {
-             const hh = sV.exec(Bh[3]);
-             hh && (Bh[1] = Bh[1] || "eval", Bh[3] = hh[1], Bh[4] = hh[2], Bh[5] = "")
+         return this.worker.onmessage = mm => {
+           const {
+             id: xm,
+             bytes: Qm,
+             inflatedBytes: am
+           } = mm.data, Xm = this.waiting.get(xm);
+           this.waiting.delete(xm), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Xm || void 0 === Xm || Xm.resolve({
+             bytes: Qm,
+             inflatedBytes: am
+           })
+         }, this.worker.onerror = mm => {
+           this.broke(mm.message || "it didn't load")
+         }, this.worker.onmessageerror = () => {
+           this.broke("a reply couldn't be read")
+         }, this.worker
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L939-L947` → after: `L563-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L563-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L563-L565) · [Before (L939-L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L939-L947)

```diff
-           let hh = Bh[3],
-             xh = Bh[1] || "?";
-           return [xh, hh] = JV(xh, hh), IV(bh, hh, xh, Bh[4] ? +Bh[4] : void 0, Bh[5] ? +Bh[5] : void 0)
-         }
-       },
-       zV = /\(error: (.*)\)/;
- 
-     function cV(hh, bh) {
-       return hh.filename === bh.filename && hh.function === bh.function && hh.module === bh.module && hh.lineno === bh.lineno && hh.colno === bh.colno
+           of this.waiting.values()) Qm(mm);
+         this.waiting.clear()
+       }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L951-L965` → after: `L575-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L575-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L575-L578) · [Before (L951-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L951-L965)

```diff
-       for (let bh = 1; 10 >= bh; bh++) {
-         const Bh = hh.length - 2 * bh;
-         if (0 > Bh) break;
-         let xh = !0;
-         for (let Vh = 0; bh > Vh; Vh++)
-           if (!cV(hh[Bh + Vh], hh[Bh + bh + Vh])) {
-             xh = !1;
-             break
-           } if (xh) {
-           for (let xh = 0; bh > xh; xh++) hh[Bh + xh] = hh[Bh + bh + xh];
-           return hh.length = Bh + bh, {
-             start: Bh,
-             length: bh
-           }
-         }
+       const xm = (new TextEncoder).encode(mm);
+       return {
+         bytes: (0, am.c)(xm),
+         inflatedBytes: xm.byteLength
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L969-L992` → after: `L589-L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L589-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L589-L592) · [Before (L969-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L969-L992)

```diff
-     function jV(hh, bh) {
-       const Bh = bh.start + bh.length,
-         xh = GV(hh, bh);
-       xh && hh.splice(Bh + xh === hh.length ? Bh : bh.start, xh)
-     }
- 
-     function eV(hh, bh) {
-       let Bh = bh.start;
-       for (; Bh > 0 && cV(hh[Bh - 1], hh[Bh - 1 + bh.length]);) Bh--;
-       return bh.start - Bh
-     }
- 
-     function GV(hh, bh) {
-       const Bh = bh.start + bh.length;
-       let xh = Bh;
-       for (; hh.length > xh && cV(hh[xh], hh[xh - bh.length]);) xh++;
- ... (8 more removed lines; see GitHub link above)
+     function Om() {
+       const mm = performance.now(),
+         xm = Date.now();
+       return Math.abs(xm - (mm + Xm)) > am && (Xm = xm - mm), mm + Xm
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L995-L1102` → after: `L603-L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L603-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L603-L610) · [Before (L995-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L995-L1102)

```diff
-     function PV(hh, bh, Bh) {
-       for (let xh = 0; hh.length > xh; xh++) {
-         const Vh = hh[(bh + xh) % hh.length],
-           kh = hh[(Bh + xh) % hh.length];
-         if (Vh !== kh) return kh > Vh
-       }
-       return !1
-     }
-     var rV = class {
-         match(hh) {
-           return this.isDOMException(hh) || this.isDOMError(hh)
-         }
-         coerce(hh, bh) {
-           const Bh = YB(hh.stack);
-           return {
-             type: this.getType(hh),
- ... (92 more removed lines; see GitHub link above)
+     function nm() {
+       return {
+         segmentUploadUrl: `${Om.clientSideServerUrls.indexUrl}${am.n}`,
+         manifestUrl: `${Om.clientSideServerUrls.indexUrl}${am.k}`,
+         timeline: {
+           url: `${Om.clientSideServerUrls.indexUrl}${Xm.q}`,
+           maxEvents: Xm.e,
+           maxBodyBytes: Xm.d
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1124-L1245` → after: `L614-L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L614-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L614-L622) · [Before (L1124-L1245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1124-L1245)

```diff
-     var bk = class {
-         match(hh) {
-           return "object" == typeof hh && null !== hh
-         }
-         coerce(hh, bh) {
-           var Bh, xh;
-           const Vh = this.getErrorPropertyFromObject(hh);
-           return Vh ? bh.apply(Vh) : {
-             type: this.getType(hh),
-             value: this.getValue(hh),
-             stack: null !== (Bh = this.getStack(hh)) && void 0 !== Bh ? Bh : null === (xh = bh.syntheticException) || void 0 === xh ? void 0 : xh.stack,
-             level: this.isSeverityLevel(hh.level) ? hh.level : "error",
-             synthetic: !0
-           }
-         }
-         getType(hh) {
- ... (106 more removed lines; see GitHub link above)
+   },
+   43233: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Xm,
+       g: () => nm,
+       i: () => Om
+     });
+     var am = Qm(2253);
+     const Xm = 32768;
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1248-L1318` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L625) · [Before (L1248-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1248-L1318)

```diff
-       var bh;
-       return hh ? {
-         enabled: null !== (bh = hh.enabled) && void 0 !== bh ? bh : Zk.enabled,
-         max_bytes: Wk(hh.max_bytes, Zk.max_bytes)
-       } : KV({}, Zk)
-     }
-     var nk = class {
-       constructor(hh) {
-         this._entries = [], this._totalBytes = 0, this._config = Rk(hh)
-       }
-       setConfig(hh) {
-         this._config = Rk(hh), this._trimToMaxBytes()
-       }
-       add(hh) {
-         const bh = function(hh) {
-           let bh;
- ... (55 more removed lines; see GitHub link above)
+       return (new TextEncoder).encode(mm).byteLength
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1320-L1325` → after: `L627-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L627-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L627-L629) · [Before (L1320-L1325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1320-L1325)

```diff
-     const Tk = hh => {
-       if ("string" != typeof hh) return hh;
-       try {
-         return JSON.parse(hh)
-       } catch (Vh) {
-         return hh
+     const nm = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1327-L1375` → after: `L631-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L631-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L631-L637) · [Before (L1327-L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1327-L1375)

```diff
-     };
- 
-     function Hk(hh) {
-       return "string" == typeof hh || hh
-     }
- 
-     function tk(hh) {
-       return "string" == typeof hh ? hh : void 0
-     }
-     const fk = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       Xk = "NativeGzipValidationError",
-       Kk = hh => hh.length >= 2 && 31 === hh[0] && 139 === hh[1],
-       mk = (hh, bh) => hh === RB.GZipJS || bh === RB.GZipJS || "gzip" === bh,
-       wk = hh => !(!hh || "object" != typeof hh) && "NotReadableError" === ("name" in hh ? String(hh.name) : "");
-     let lk;
-     const Ck = hh => {
- ... (33 more removed lines; see GitHub link above)
+       async fetch(mm, xm, Qm, Xm, Om) {
+         if (this.inFlightBytes + Qm > 49152) return await fetch(mm, xm);
+         this.inFlightBytes += Qm, this.countLabel(Xm, 1), null === Om || void 0 === Om || Om(!0);
+         const nm = () => {
+           this.inFlightBytes -= Qm, this.countLabel(Xm, -1)
+         };
+         let gm;
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1377-L1390` → after: `L639-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L639-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L639-L642) · [Before (L1377-L1390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1377-L1390)

```diff
-           const bh = (new TextEncoder).encode(hh),
-             Bh = new globalThis.CompressionStream("gzip"),
-             Vh = Bh.writable.getWriter(),
-             kh = Vh.write(bh).then((() => Vh.close())).catch((xh = eB((function*(hh) {
-               try {
-                 yield Vh.abort(hh)
-               } catch (hh) {}
-               throw hh
-             })), function(hh) {
-               return xh.apply(this, arguments)
-             })),
-             Oh = new Response(Bh.readable).blob(),
-             [vh] = yield Promise.all([Oh, kh]);
-           return yield ik(vh, bh), vh
+           gm = await fetch(mm, {
+             ...xm,
+             keepalive: !0
+           })
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1392-L1393` → after: `L644-L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L644-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L644-L646) · [Before (L1392-L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1392-L1393)

```diff
-           if (null == Bh ? void 0 : Bh.rethrow) throw hh;
-           return bh && console.error("Failed to gzip compress data", hh), null
+           var Ym;
+           if (nm(), null !== (Ym = xm.signal) && void 0 !== Ym && Ym.aborted || (0, am.e)()) throw cm;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", cm), null === Om || void 0 === Om || Om(!1), await fetch(mm, xm)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1395-L1470` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L648) · [Before (L1395-L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1395-L1470)

```diff
-         var xh
-       })), Qk.apply(this, arguments)
-     }
- 
-     function Lk(hh, bh) {
-       if (null == hh) return {};
-       var Bh, xh, Vh = function(hh, bh) {
-         if (null == hh) return {};
-         var Bh = {};
-         for (var xh in hh)
-           if ({}.hasOwnProperty.call(hh, xh)) {
-             if (bh.includes(xh)) continue;
-             Bh[xh] = hh[xh]
-           } return Bh
-       }(hh, bh);
-       if (Object.getOwnPropertySymbols) {
- ... (60 more removed lines; see GitHub link above)
+         return nm(), gm
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1472-L1475` → after: `L650-L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L650-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L650-L652) · [Before (L1472-L1475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1472-L1475)

```diff
-       return {
-         changed: xh,
-         lastFieldSensitive: Vh,
-         serialized: Bh.toString()
+       isInFlight(mm) {
+         var xm;
+         return (null !== (xm = this.inFlightLabels.get(mm)) && void 0 !== xm ? xm : 0) > 0
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1477-L1487` → after: `L654-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L654-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L654-L658) · [Before (L1477-L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1477-L1487)

```diff
-     }
- 
-     function VO(hh, bh) {
-       if (!hh.includes("=")) return {
-         value: kO(hh, bh),
-         lastFieldSensitive: !1
-       };
-       const Bh = xO(hh, bh);
-       return {
-         value: Bh.changed ? Bh.serialized : hh,
-         lastFieldSensitive: Bh.lastFieldSensitive
+       sendBeacon(mm, xm) {
+         const Qm = Om(xm);
+         return !(this.inFlightBytes + Qm > 57344) && this.beaconSent(navigator.sendBeacon(mm, new Blob([xm], {
+           type: "text/plain"
+         })), Qm)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1489-L1523` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L660-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L660-L661) · [Before (L1489-L1523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1489-L1523)

```diff
-     }
- 
-     function kO(hh, bh) {
-       return bh ? ZO(hh, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : qk.test(hh) ? pk : hh
-     }
- 
-     function OO(hh, bh, Bh) {
-       return "#" === hh ? !bh.fragment && (bh.fragment = !0) : "?" === hh && (bh.fragment ? "=" !== Bh && !bh.fragmentQuery && (bh.fragmentQuery = !0) : !bh.query && (bh.query = !0))
-     }
- 
-     function vO(hh, bh) {
-       var Bh;
-       if (hh.length > 8192 && ck.test(hh)) return pk;
- ... (19 more removed lines; see GitHub link above)
+       sendUploadBeacon(mm, xm, Qm) {
+         return !(this.inFlightBytes + Qm > 40960) && this.beaconSent(navigator.sendBeacon(mm, xm), Qm)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1525-L1598` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L663-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L663-L665) · [Before (L1525-L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1525-L1598)

```diff
-       const Oh = kh.search.slice(1),
-         vh = "" !== kh.hash,
-         Zh = function(hh) {
-           const bh = hh.slice(1),
-             Bh = bh.indexOf("?");
-           return 0 > Bh ? {
-             head: bh,
-             tail: null
-           } : {
-             head: bh.slice(0, Bh),
-             tail: bh.slice(Bh + 1)
-           }
-         }(kh.hash);
-       if (bO(Oh) || bO(Zh.head) || bO(null !== (Bh = Zh.tail) && void 0 !== Bh ? Bh : "")) return pk + Vh;
-       let Rh = !1;
-       (kh.username || kh.password) && (kh.username = pk, kh.password = "", Rh = !0);
- ... (58 more removed lines; see GitHub link above)
+       countLabel(mm, xm) {
+         var Qm;
+         void 0 !== mm && this.inFlightLabels.set(mm, (null !== (Qm = this.inFlightLabels.get(mm)) && void 0 !== Qm ? Qm : 0) + xm)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1600-L1617` → after: `L667-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L667-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L667-L670) · [Before (L1600-L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1600-L1617)

```diff
-       return bh % 10 == 0
-     }
- 
-     function oO(hh) {
-       const bh = [];
-       for (let kh = Mk.exec(hh); null !== kh; kh = Mk.exec(hh)) bh.push({
-         digits: kh[0],
-         start: kh.index,
-         end: kh.index + kh[0].length
-       });
-       let Bh = "",
-         xh = 0,
-         Vh = 0;
-       for (; bh.length > Vh;) {
-         let kh = "",
-           Oh = -1;
- ... (2 more removed lines; see GitHub link above)
+       beaconSent(mm, xm) {
+         return mm && (this.inFlightBytes += xm, setTimeout((() => {
+           this.inFlightBytes -= xm
+         }), 1e4)), mm
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1621-L1623` → after: `L673-L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L673-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L673-L682) · [Before (L1621-L1623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1621-L1623)

```diff
-     const WO = {}.propertyIsEnumerable;
- 
-     function TO(hh, bh) {
+   },
+   43237: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => nm
+     });
+     var am = Qm(43233),
+       Xm = Qm(1493);
+     const Om = 6e4;
+     async function nm(mm, xm) {
+       const Qm = JSON.stringify(xm);
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1625-L1628` → after: `L684-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L684-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L684-L696) · [Before (L1625-L1628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1625-L1628)

```diff
-         return fO(hh, bh, {
-           ancestors: new WeakSet,
-           remainingNodes: 1e4
-         }, 0)
+         const xm = await am.g.fetch(mm, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+           },
+           body: Qm,
+           signal: (0, Xm.y)(Om)
+         }, (0, am.i)(Qm));
+         return await async function(mm) {
+           if (!mm.ok) return 413 === mm.status ? "refused" : "retryLater";
+           const xm = await mm.json();
+           return "rejected" in xm ? (console.warn(`Session replay manifest refused: ${xm.reason}`), xm.retryable ? "retryLater" : "refused") : "uploaded"
+         }(xm)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1630` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L698) · [Before (L1630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1630)

```diff
-         return []
+         return console.warn("Session replay manifest upload failed.", nm), "retryLater"
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1634-L1716` → after: `L712-L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L712-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L712-L773) · [Before (L1634-L1716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1634-L1716)

```diff
-     function HO(hh, bh, Bh, xh) {
-       if (0 >= Bh.remainingNodes) return {
-         stringValue: bV
-       };
-       if (Bh.remainingNodes--, JB(hh)) return {
-         boolValue: hh
-       };
-       if ("bigint" == typeof hh) return function(hh, bh) {
-         const Bh = hh.toString(),
-           xh = BigInt("9223372036854775808");
-         return hh >= xh || -xh > hh ? (null == bh || bh.debug(`Attribute ${Bh} is outside the int64 range; encoding it as a string`), {
-           stringValue: Bh
-         }) : {
-           intValue: Bh
-         }
-       }(hh, bh);
- ... (67 more removed lines; see GitHub link above)
+     function gm(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xm;
+       const {
+         domSegments: gm,
+         ...Ym
+       } = mm.manifest, cm = () => ({
+         ...mm,
+         manifest: {
+           ...Ym,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), Km = (0, am.i)(JSON.stringify(cm())), ym = [];
+       let em = {
+ ... (46 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1718-L1730` → after: `L775-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L775-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L775-L783) · [Before (L1718-L1730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1718-L1730)

```diff
- 
-     function tO(hh, bh, Bh, xh) {
-       const Vh = [],
-         kh = Math.min(hh.length, 1e3);
-       let Oh = 0;
-       for (; kh > Oh && Bh.remainingNodes > 0; Oh++) try {
-         const kh = Oh in hh ? hh[Oh] : void 0;
-         if (pB(kh)) continue;
-         Vh.push(HO(kh, bh, Bh, xh))
-       } catch (hh) {
-         Vh.push({
-           stringValue: BV
-         })
+   },
+   43249: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+     });
+     class am extends Error {
+       constructor(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(mm), this.status = xm, this.storageCode = Qm
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1766-L1827` → after: `L786-L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L786-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L786-L812) · [Before (L1766-L1827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1766-L1827)

```diff
- 
-     function XO(hh, bh, Bh) {
-       return KV(KV(KV(KV({}, VV({}, hh.resourceAttributes)), {}, {
-         "service.name": hh.serviceName || "unknown_service"
-       }, hh.environment && {
-         "deployment.environment": hh.environment
-       }), hh.serviceVersion && {
-         "service.version": hh.serviceVersion
-       }), {}, {
-         "telemetry.sdk.name": bh,
-         "telemetry.sdk.version": Bh
-       })
-     }
-     const KO = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];
- 
-     function mO(hh, bh) {
- ... (46 more removed lines; see GitHub link above)
+   },
+   43224: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Xm,
+       e: () => Om,
+       i: () => nm,
+       m: () => gm,
+       q: () => am
+     });
+     const am = "/index/replay/timeline",
+       Xm = 102400,
+       Om = 100,
+       nm = 64,
+       gm = 32768
+   },
+   43219: (mm, xm, Qm) => {
+ ... (11 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1830-L1833` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L815-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L815-L817) · [Before (L1830-L1833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1830-L1833)

```diff
-       try {
-         return xV(String(hh))
-       } catch (hh) {
-         return BV
+       return {
+         count: Math.ceil(mm.segmentDurationMs / mm.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * mm.bitrate / 8 * (mm.partDurationMs / 1e3)) + 32768
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1836-L12783` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L820-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/336.js#L820-L821) · [Before (L1836-L12783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/336.js#L1836-L12783)

```diff
- 
-     function YO(hh, bh, Bh, xh) {
-       const Vh = hh.level || "info",
-         {
-           text: kh,
-           number: Oh
-         } = lO[Vh] || CO,
-         vh = function() {
-           let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-           return String(hh) + "000000"
-         }(dB(xh) ? xh : void 0),
-         Zh = {};
-       bh.distinctId && (Zh.posthogDistinctId = bh.distinctId), bh.sessionId && (Zh.sessionId = bh.sessionId), bh.windowId && (Zh["window.id"] = bh.windowId), pB(bh.sessionStartTimestamp) || (Zh.sessionStartTimestamp = String(bh.sessionStartTimestamp)), pB(bh.lastActivityTimestamp … [truncated]
-       const Rh = KV({}, Zh),
-         nh = hh.attributes;
-       if (nh) {
- ... (10932 more removed lines; see GitHub link above)
+     const gm = 24576,
+       Ym = (Math.ceil(gm / 3), 432e5)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/337.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/337.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/337.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/337.js#L4-L6)

```diff
-   43416: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       playDocsSound: () => Zh
+   44448: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am,
+       f: () => Xm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8-L26` → after: `L9-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L9-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/337.js#L9-L87) · [Before (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/337.js#L8-L26)

```diff
-     var xh = Bh(8465),
-       Vh = Bh(14148),
-       kh = Bh(1473),
-       Oh = Bh(14134);
-     const vh = new Map;
- 
-     function Zh(hh, bh, Bh, Zh, Rh) {
-       let nh, oh = 0;
-       if (bh) nh = new xh.Howl({
-         src: [`${kh.clientSideServerUrls.staticUrl}/sounds/music/${hh}.mp3`],
-         html5: !0,
-         volume: Bh
-       });
-       else {
-         const bh = (0, Vh.r)(hh);
-         oh = bh.ms / 1e3, nh = vh.get(hh), nh || (nh = new xh.Howl({
- ... (3 more removed lines; see GitHub link above)
+     const am = "The world isn't loaded, so no blocks can be seen.",
+       Xm = "The world isn't loaded, so nothing in it can be seen."
+   },
+   44548: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       B: () => Gm,
+       F: () => Lm,
+       H: () => wm,
+       L: () => Bm,
+       P: () => Em,
+       R: () => vx,
+       V: () => Nm,
+       Z: () => lm,
+       _: () => pm,
+       ab: () => Um,
+       d: () => Ox,
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L28-L36` → after: `L89-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L89-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/337.js#L89-L362) · [Before (L28-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/337.js#L28-L36)

```diff
-       const Wh = bh ? nh.play() : nh.play(Oh.c);
-       (0, Oh.f)(nh, Bh, Wh), Zh > 0 && nh.seek(Zh, Wh);
-       const Th = () => {
-         const hh = nh.duration();
-         return bh || hh > 0 ? hh : oh
-       };
-       let Hh = !1;
-       const th = hh => {
-           Hh || (Hh = !0, nh.off("play", fh, Wh), nh.off("end", Xh, Wh), nh.off("loaderror", mh), nh.off("playerror", Kh, Wh), bh && nh.unload(), Rh.onEnd(hh))
+     }
+ 
+     function wm(mm) {
+       return sm.add(mm), () => {
+         sm.delete(mm)
+       }
+     }
+ 
+     function Im() {
+       (0, Ym.e)(gm.t.Menu, (0, nm.H)() ? 0 : gm.t.Menu)
+     }
+ 
+     function Em() {
+       Zm = !1, km = 0, Im(), ax()
+     }
+ 
+ ... (258 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L38-L39` → after: `L364-L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L364-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/337.js#L364-L424) · [Before (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/337.js#L38-L39)

```diff
-         fh = () => {
-           Rh.onPlay(Th())
+         events: {
+           hotbarSlotRequested: {
+             watch: () => () => {}
+           },
+           hotbarScrolled: {
+             watch: () => () => {}
+           },
+           hotbarDropRequested: {
+             watch: () => () => {}
+           },
+           inventoryDropRequested: {
+             watch: () => () => {}
+           },
+           numberKeyPressed: {
+             watch: () => () => {}
+           },
+ ... (45 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L41-L42` → after: `L426-L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L426-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/337.js#L426-L501) · [Before (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/337.js#L41-L42)

```diff
-         Xh = () => {
-           th(!1)
+         commands: {
+           selectHotbarSlot: nm,
+           removeInventoryItem: () => !1,
+           swapInventorySlots: () => !1,
+           moveInventoryItem: () => !1,
+           quickMoveInventoryItem: () => null,
+           closeChest: nm,
+           setInventoryOpen: nm,
+           changeIronChestPasskey: nm,
+           dragReplayCamera: nm,
+           applyTemporaryThirdPerson: nm,
+           holdEmoteWheel: nm,
+           recordFlyingMiddleText: nm,
+           focusCrafting: nm,
+           craftRecipe: () => ({
+             YY: 0,
+ ... (60 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L44-L45` → after: `L503-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L503-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/337.js#L503-L509) · [Before (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/337.js#L44-L45)

```diff
-         Kh = (bh, Bh) => {
-           console.error(`Could not play docs sound ${hh}`, Bh), th(!0)
+         queries: {
+           enchantingOffer: () => ({
+             perks: [],
+             options: []
+           }),
+           worldCodeAiChunk: () => am.c,
+           worldCodeAiGameState: () => am.f
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L47-L71` → after: `L511-L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L511-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/337.js#L511-L526) · [Before (L47-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/337.js#L47-L71)

```diff
-         mh = (Bh, xh) => {
-           bh || vh.get(hh) !== nh || (vh.delete(hh), nh.unload()), Kh(Bh, xh)
-         };
-       return nh.on("play", fh, Wh), nh.once("end", Xh, Wh), nh.once("loaderror", mh), nh.once("playerror", Kh, Wh), {
-         pause: () => {
-           nh.pause(Wh)
-         },
-         resume: () => {
-           nh.play(Wh)
-         },
-         seek: hh => {
-           const bh = Th(),
-             Bh = Math.max(hh, 0);
-           nh.seek(bh > 0 ? Math.min(Bh, bh) : Bh, Wh)
-         },
-         mC: () => {
- ... (9 more removed lines; see GitHub link above)
+         lookups: {
+           localPos: () => gm,
+           targetedBlockPos: () => null,
+           blockAtViewPoint: () => null,
+           momentumFrac: () => 0,
+           screenPos: () => ({
+             x: 0,
+             y: 0
+           }),
+           cameraZoom: () => 0,
+           freeCameraPos: () => null,
+           blocksStandingOn: () => [],
+           dropAhead: () => !1,
+           replayCamera: () => null,
+           leaveGameReloadsPage: () => !1,
+           codeBlockClickable: () => !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/338.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/338.js` (533 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4)

```diff
-   44036: (hh, bh, Bh) => {
+   43304: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10-L55` → after: `L9-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9-L159) · [Before (L10-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10-L55)

```diff
-     var xh = Bh(43834),
-       Vh = Bh(43759),
-       kh = Bh(43977),
-       Oh = Bh(43863);
-     class vh {
-       get lBh() {
-         return this._isDisposed
-       }
-       constructor(hh, bh, Bh) {
-         let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           kh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           vh = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           Zh = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           Rh = arguments.length > 7 ? arguments[7] : void 0,
-           nh = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Oh.c)(), hh && hh.KBh ? this._engine = hh.KBh().NK() : this._engine = hh, this._updatable = Bh, this._instanced = vh, this._divisor = Rh || 1, this._label = nh, bh instanceof xh.d ? (this._data = null, this._buffer = b … [truncated]
- ... (30 more removed lines; see GitHub link above)
+     const am = "0.9.4",
+       Xm = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: am
+       };
+     var Om = Xm;
+     const nm = "$early_access_features",
+       gm = "$active_feature_flags",
+       Ym = "$feature_flag_details",
+       cm = "$feature_flag_errors",
+       Km = "$feature_flag_evaluated_at",
+       ym = "$feature_flag_request_id",
+       em = "$minimal_flag_called_events",
+       Fm = "$enabled_feature_flags",
+ ... (135 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L57-L70` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L161) · [Before (L57-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L57-L70)

```diff
-       }
-       update(hh) {
-         this.create(hh)
-       }
-       updateDirectly(hh, bh, Bh) {
-         let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, hh, xh ? bh : bh * Float32Array.BYTES_PER_ELEMENT, Bh ? Bh * this.byteStride : void 0), this._data = 0 === bh && void 0 === Bh ? hh : null)
-       }
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
-       }
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
-       }
+       }))) && void 0 !== xm ? xm : "null"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L72-L118` → after: `L163-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L163-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L163-L175) · [Before (L72-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L72-L118)

```diff
-     class Zh {
-       get lBh() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(hh) {
-         const bh = 0 != hh;
-         this._instanceDivisor = hh, bh !== this._instanced && (this._instanced = bh, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const hh = this.getData();
-         return hh ? Array.isArray(hh) ? hh.length / (this.byteStride / 4) - this.byteOffset / 4 : (hh.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(hh, bh, Bh, xh, Vh, Oh, oh, Wh, Th, Hh) {
- ... (31 more removed lines; see GitHub link above)
+     const DQ = Object.prototype,
+       uQ = DQ.hasOwnProperty,
+       PQ = DQ.toString,
+       tQ = Array.isArray || function(mm) {
+         return "[object Array]" === PQ.call(mm)
+       },
+       JQ = mm => "function" == typeof mm,
+       AQ = mm => mm === Object(mm) && !tQ(mm),
+       ZQ = mm => {
+         if (AQ(mm)) {
+           for (const xm in mm)
+             if (uQ.call(mm, xm)) return !1;
+           return !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L121-L138` → after: `L209-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L209-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L209-L219) · [Before (L121-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L121-L138)

```diff
-       _computeHashCode() {
-         this.hashCode = (Zh._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
-       }
-       _rebuild() {
-         this._buffer?._rebuild()
-       }
-       getKind() {
-         return this._kind
-       }
-       isUpdatable() {
-         return this._buffer.isUpdatable()
-       }
-       getData() {
-         return this._buffer.getData()
-       }
-       getFloatData(hh, bh) {
- ... (2 more removed lines; see GitHub link above)
+     }
+ 
+     function IQ(mm) {
+       return "u" > typeof Event && EQ(mm, Event)
+     }
+ 
+     function EQ(mm, xm) {
+       try {
+         return mm instanceof xm
+       } catch (mm) {
+         return !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L140-L141` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L221-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L221-L231) · [Before (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L140-L141)

```diff
-       getBuffer() {
-         return this._buffer.getBuffer()
+     }
+     const BQ = [!0, "true", 1, "1", "yes"],
+       pQ = mm => eQ(BQ, mm),
+       lQ = [!1, "false", 0, "0", "no"];
+ 
+     function MQ(mm, xm, Qm, am, Xm, Om, nm) {
+       try {
+         var gm = mm[Om](nm),
+           Ym = gm.value
+       } catch (mm) {
+         return void Qm(mm)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L143-L144` → after: `L233-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L233-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L233-L251) · [Before (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L143-L144)

```diff
-       getWrapperBuffer() {
-         return this._buffer
+       gm.done ? xm(Ym) : Promise.resolve(Ym).then(am, Xm)
+     }
+ 
+     function iQ(mm) {
+       return function() {
+         var xm = this,
+           Qm = arguments;
+         return new Promise((function(am, Xm) {
+           var Om = mm.apply(xm, Qm);
+ 
+           function nm(mm) {
+             MQ(Om, am, Xm, nm, gm, "next", mm)
+           }
+ 
+           function gm(mm) {
+             MQ(Om, am, Xm, nm, gm, "throw", mm)
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L146-L147` → after: `L253-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L253-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L253-L279) · [Before (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L146-L147)

```diff
-       getStrideSize() {
-         return this.byteStride / (0, kh.p)(this.type)
+     }
+     const WQ = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       jQ = new Map,
+       qQ = function(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!mm) return !1;
+         const Qm = function(mm, xm) {
+             let Qm = "";
+             for (let am = 0; xm.length > am; am++) {
+               const mm = xm[am];
+               Qm += mm.length + ":" + mm
+             }
+             return mm.length + ":" + mm + "|" + xm.length + ":" + Qm
+           }(mm, xm),
+           am = jQ.get(Qm);
+         if (void 0 !== am) return am;
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L149-L150` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L281-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L281-L283) · [Before (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L149-L150)

```diff
-       SBh() {
-         return this.byteOffset / (0, kh.p)(this.type)
+       _applyRefill(mm, xm) {
+         const Qm = Math.floor((xm - mm.lastAccess) / this._refillInterval);
+         Qm > 0 && (mm.tokens = Math.min(mm.tokens + Qm * this._refillRate, this._bucketSize), mm.lastAccess = mm.lastAccess + Qm * this._refillInterval)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L152-L153` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L285-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L285-L293) · [Before (L152-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L152-L153)

```diff
-       getSize() {
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, kh.p)(this.type) : this._size
+       consumeRateLimit(mm) {
+         var xm;
+         const Qm = Date.now(),
+           am = String(mm);
+         let Xm = this._buckets[am];
+         return Xm ? this._applyRefill(Xm, Qm) : (Xm = {
+           tokens: this._bucketSize,
+           lastAccess: Qm
+         }, this._buckets[am] = Xm), 0 === Xm.tokens || (Xm.tokens--, 0 === Xm.tokens && (null === (xm = this._onBucketRateLimited) || void 0 === xm || xm.call(this, mm)), 0 === Xm.tokens)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L155-L156` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L295-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L295-L296) · [Before (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L155-L156)

```diff
-       getIsInstanced() {
-         return this._instanced
+       stop() {
+         this._buckets = {}
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L158-L159` → after: `L298-L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L298-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L298-L484) · [Before (L158-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L158-L159)

```diff
-       getInstanceDivisor() {
-         return this._instanceDivisor
+     };
+     const CQ = "Mobile",
+       RQ = "Android",
+       HQ = "Tablet",
+       ma = "Android Tablet",
+       xa = "iPad",
+       Qa = "Apple Watch",
+       aa = "Safari",
+       Xa = "BlackBerry",
+       Oa = "Samsung Internet",
+       na = "Chrome",
+       ga = "Chrome iOS",
+       Ya = "Internet Explorer",
+       va = "Internet Explorer Mobile",
+       ca = "Opera",
+       Ka = "Microsoft Edge",
+ ... (171 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L161-L162` → after: `L486-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L486-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L486-L495) · [Before (L161-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L161-L162)

```diff
-       create(hh) {
-         this._buffer.create(hh), this._alignBuffer()
+       return xm
+     }
+ 
+     function OX(mm, xm) {
+       if (!xm) return mm;
+       let Qm = [];
+       try {
+         Qm = Object.keys(xm)
+       } catch (mm) {
+         Qm = []
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L164-L165` → after: `L497-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L497-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L497-L509) · [Before (L164-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L164-L165)

```diff
-       update(hh) {
-         this._buffer.update(hh), this._alignBuffer()
+       for (const am of Qm) {
+         let Qm;
+         try {
+           Qm = xm[am]
+         } catch (mm) {
+           Qm = aX
+         }
+         Object.defineProperty(mm, am, {
+           value: Qm,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L167-L169` → after: `L511-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L511-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L511-L533) · [Before (L167-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L167-L169)

```diff
-       updateDirectly(hh, bh) {
-         let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._buffer.updateDirectly(hh, bh, void 0, Bh), this._alignBuffer()
+       return mm
+     }
+     Date, Date;
+     const nX = 3e5;
+     var gX = class {
+       record(mm) {
+         if ("too-large" === mm.kind) return;
+         if ("retry-later" !== mm.kind) return void this.reset();
+         if (!mm.retryAfterMs) return;
+         const xm = this.isOpen(),
+           Qm = Date.now(),
+           am = Math.min(mm.retryAfterMs, nX);
+         if (!xm) return this._installedAt = Qm, void(this._until = Qm + am);
+         this._until = Math.max(this._until, Math.min(Qm + am, this._installedAt + nX))
+       }
+       remainingMs() {
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L171-L172` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L535-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L535-L536) · [Before (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L171-L172)

```diff
-       dispose() {
-         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       reset() {
+         this._until = 0, this._installedAt = 0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L174-L177` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L538-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L538-L539) · [Before (L174-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L174-L177)

```diff
-       forEach(hh, bh) {
-         (0, kh.f)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, hh, this.normalized, ((hh, Bh) => {
-           for (let xh = 0; xh < this._size; xh++) bh(hh[xh], Bh + xh)
-         }))
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L179` → after: `L541-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L541-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L541-L546) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L179)

```diff
-       _alignBuffer() {}
+     };
+     const YX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
+ 
+     function vX(mm, xm) {
+       return "string" == typeof(Qm = mm) && YX.test(Qm) ? mm : xm();
+       var Qm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L182-L204` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L549-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L549-L559) · [Before (L182-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L182-L204)

```diff
-     function Rh(hh) {
-       switch (hh) {
-         case Zh.UVKind:
-         case Zh.UV2Kind:
-         case Zh.UV3Kind:
-         case Zh.UV4Kind:
-         case Zh.UV5Kind:
-         case Zh.UV6Kind:
-           return 2;
-         case Zh.NormalKind:
-         case Zh.PositionKind:
-           return 3;
-         case Zh.ColorKind:
-         case Zh.ColorInstanceKind:
-         case Zh.MatricesIndicesKind:
-         case Zh.MatricesIndicesExtraKind:
- ... (7 more removed lines; see GitHub link above)
+     function cX(mm, xm) {
+       const Qm = new Error(xm);
+       try {
+         Object.defineProperty(Qm, "name", {
+           value: mm,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (mm) {}
+       return Qm
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L208` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L563) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L208)

```diff
-       return hh instanceof Int8Array ? Zh.BYTE : hh instanceof Uint8Array ? Zh.UNSIGNED_BYTE : hh instanceof Int16Array ? Zh.SHORT : hh instanceof Uint16Array ? Zh.UNSIGNED_SHORT : hh instanceof Int32Array ? Zh.INT : hh instanceof Uint32Array ? Zh.UNSIGNED_INT : Zh.FLOAT
+       return mm ? mm.split("#")[0] : mm
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L224-L251` → after: `L566-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L566-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L566-L570) · [Before (L224-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L224-L251)

```diff
-     function kh(hh, bh, Bh, xh) {
-       switch (bh) {
-         case 5120: {
-           let bh = hh.getInt8(Bh);
-           return xh && (bh = Math.max(bh / 127, -1)), bh
-         }
-         case 5121: {
-           let bh = hh.getUint8(Bh);
-           return xh && (bh /= 255), bh
-         }
-         case 5122: {
-           let bh = hh.getInt16(Bh, !0);
-           return xh && (bh = Math.max(bh / 32767, -1)), bh
-         }
-         case 5123: {
-           let bh = hh.getUint16(Bh, !0);
- ... (12 more removed lines; see GitHub link above)
+     function yX(mm) {
+       try {
+         return mm()
+       } catch (mm) {
+         return
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L255-L283` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L574-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L574-L576) · [Before (L255-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L255-L283)

```diff
-     function Oh(hh, bh, Bh, xh, kh) {
-       switch (bh) {
-         case 5120:
-           xh && (kh = Math.round(127 * kh)), hh.setInt8(Bh, kh);
-           break;
-         case 5121:
-           xh && (kh = Math.round(255 * kh)), hh.setUint8(Bh, kh);
-           break;
-         case 5122:
-           xh && (kh = Math.round(32767 * kh)), hh.setInt16(Bh, kh, !0);
-           break;
-         case 5123:
-           xh && (kh = Math.round(65535 * kh)), hh.setUint16(Bh, kh, !0);
-           break;
-         case 5131:
-           hh.setUint16(Bh, (0, Vh.j)(kh), !0);
- ... (13 more removed lines; see GitHub link above)
+     function eX(mm, xm) {
+       const Qm = setTimeout(mm, xm);
+       return null != Qm && Qm.unref && (null == Qm || Qm.unref()), Qm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L286-L301` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L579-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L579-L580) · [Before (L286-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L286-L301)

```diff
-     function vh(hh) {
-       switch (hh) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${hh}'`)
-       }
+     function FX(mm, xm, Qm) {
+       return bX.apply(this, arguments)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L304-L323` → after: `L583-L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L583-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L583-L597) · [Before (L304-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L304-L323)

```diff
-     function Zh(hh, bh, Bh, xh, Vh, Zh, Rh, nh) {
-       const oh = new Array(xh),
-         Wh = new Array(xh);
-       if (hh instanceof Array) {
-         let Vh = bh / 4;
-         const kh = Bh / 4;
-         for (let bh = 0; bh < Zh; bh += xh) {
-           for (let bh = 0; bh < xh; bh++) oh[bh] = Wh[bh] = hh[Vh + bh];
-           nh(Wh, bh);
-           for (let bh = 0; bh < xh; bh++) oh[bh] !== Wh[bh] && (hh[Vh + bh] = Wh[bh]);
-           Vh += kh
-         }
-       } else {
-         const Th = ArrayBuffer.isView(hh) ? new DataView(hh.buffer, hh.byteOffset, hh.byteLength) : new DataView(hh),
-           Hh = vh(Vh);
-         for (let hh = 0; hh < Zh; hh += xh) {
- ... (4 more removed lines; see GitHub link above)
+     function bX() {
+       return (bX = iQ((function*(mm, xm, Qm) {
+         let am;
+         try {
+           return yield Promise.race([mm, new Promise(((mm, Xm) => {
+             am = eX((() => {
+               try {
+                 null == Qm || Qm(), mm()
+               } catch (mm) {
+                 Xm(mm)
+               }
+             }), xm)
+           }))])
+         } finally {
+           clearTimeout(am)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L325` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L599) · [Before (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L325)

```diff
-       }
+       }))).apply(this, arguments)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L328-L348` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L602-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L602-L607) · [Before (L328-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L328-L348)

```diff
-     function Rh(hh, bh, Bh, Vh, kh, Oh, Rh, nh) {
-       const oh = bh * vh(Bh),
-         Wh = Rh * bh;
-       if (5126 !== Bh || kh !== oh) {
-         const xh = new Float32Array(Wh);
-         return Zh(hh, Vh, kh, bh, Bh, Wh, Oh, ((hh, Bh) => {
-           for (let Vh = 0; Vh < bh; Vh++) xh[Bh + Vh] = hh[Vh]
-         })), xh
-       }
-       if (!(hh instanceof Array || hh instanceof Float32Array) || 0 !== Vh || hh.length !== Wh) {
-         if (hh instanceof Array) {
-           const bh = Vh / 4;
-           return hh.slice(bh, bh + Wh)
-         }
-         if (ArrayBuffer.isView(hh)) {
-           const bh = hh.byteOffset + Vh;
- ... (5 more removed lines; see GitHub link above)
+     function VX(mm) {
+       return VX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
+         return typeof mm
+       } : function(mm) {
+         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
+       }, VX(mm)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L351-L402` → after: `L610-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L610-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L610-L628) · [Before (L351-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L351-L402)

```diff
-     function nh(hh, bh, Bh, Vh, kh, Oh, Rh) {
-       const nh = vh(Bh),
-         oh = function(hh) {
-           switch (hh) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
- ... (36 more removed lines; see GitHub link above)
+     function DX(mm, xm, Qm) {
+       return (xm = function(mm) {
+         var xm = function(mm) {
+           if ("object" != VX(mm) || !mm) return mm;
+           var xm = mm[Symbol.toPrimitive];
+           if (void 0 !== xm) {
+             var Qm = xm.call(mm, "string");
+             if ("object" != VX(Qm)) return Qm;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(mm)
+         }(mm);
+         return "symbol" == VX(xm) ? xm : xm + ""
+       }(xm)) in mm ? Object.defineProperty(mm, xm, {
+         value: Qm,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L405-L423` → after: `L631-L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L631-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L631-L639) · [Before (L405-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L405-L423)

```diff
-     function oh(hh, bh, Bh, Vh, kh, Oh, Rh, nh) {
-       const oh = bh * vh(Bh),
-         Wh = Rh * bh;
-       if (nh.length !== Wh) throw new Error("Output length is not valid");
-       if (5126 === Bh && kh === oh)
-         if (hh instanceof Array) {
-           const bh = Vh / 4;
-           nh.set(hh, bh)
-         } else if (ArrayBuffer.isView(hh)) {
-         const bh = hh.byteOffset + Vh;
-         if (0 !== (3 & bh)) return xh.c.Warn("Float array must be aligned to 4-bytes border"), void nh.set(new Float32Array(hh.buffer.slice(bh, bh + Wh * Float32Array.BYTES_PER_ELEMENT)));
-         const Bh = new Float32Array(hh.buffer, bh, Wh);
-         nh.set(Bh)
-       } else {
-         const bh = new Float32Array(hh, Vh, Wh);
-         nh.set(bh)
- ... (3 more removed lines; see GitHub link above)
+     function uX(mm, xm) {
+       var Qm = Object.keys(mm);
+       if (Object.getOwnPropertySymbols) {
+         var am = Object.getOwnPropertySymbols(mm);
+         xm && (am = am.filter((function(xm) {
+           return Object.getOwnPropertyDescriptor(mm, xm).enumerable
+         }))), Qm.push.apply(Qm, am)
+       }
+       return Qm
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L427-L442` → after: `L643-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L643-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L643-L649) · [Before (L427-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L427-L442)

```diff
-       const bh = hh.buffer;
-       if (bh instanceof ArrayBuffer) return hh;
-       const Bh = new ArrayBuffer(hh.byteLength);
-       return new Uint8Array(Bh).set(new Uint8Array(bh, hh.byteOffset, hh.byteLength)), Bh
-     }
-   },
-   43834: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => xh
-     });
-     class xh {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = xh._Counter++
+       for (var xm = 1; arguments.length > xm; xm++) {
+         var Qm = null != arguments[xm] ? arguments[xm] : {};
+         xm % 2 ? uX(Object(Qm), !0).forEach((function(xm) {
+           DX(mm, xm, Qm[xm])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : uX(Object(Qm)).forEach((function(xm) {
+           Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
+         }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L445-L463` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L653-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L653-L655) · [Before (L445-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L445-L463)

```diff
-     xh._Counter = 0
-   },
-   44104: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => th
-     });
-     var xh = Bh(43917),
-       Vh = Bh(43923),
-       kh = Bh(44017),
-       Oh = Bh(43744),
-       vh = Bh(43880),
-       Zh = Bh(44110),
-       Rh = Bh(43759),
-       nh = Bh(43788),
-       oh = Bh(44113),
-       Wh = Bh(44083),
- ... (3 more removed lines; see GitHub link above)
+     let tX, JX, AX, ZX;
+ 
+     function kX(mm) {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L465-L510` → after: `L657-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L657-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L657-L680) · [Before (L465-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L465-L510)

```diff
-       let bh, Bh, th, fh, Xh, Kh, mh, wh, lh, Ch, ih, Yh, Qh, Lh, ph, dh, Ih, Jh, Sh = Zh.b,
-         ah = [],
-         Nh = [],
-         gh = [],
-         Fh = [],
-         sh = [],
-         qh = [],
-         zh = [],
-         ch = [],
-         Dh = [],
-         jh = [],
-         eh = [],
-         Gh = [],
-         yh = [],
-         Ph = [],
-         rh = [],
- ... (30 more removed lines; see GitHub link above)
+       const Qm = globalThis._posthogChunkIds,
+         am = globalThis._debugIds;
+       if (!Qm && !am) return;
+       const Xm = Qm ? Object.keys(Qm) : [],
+         Om = am ? Object.keys(am) : [];
+       if (ZX && oX(Qm, Xm, JX) && oX(am, Om, AX)) return ZX;
+       JX = Qm ? PX({}, Qm) : void 0, AX = am ? PX({}, am) : void 0, ZX = {}, null !== (xm = tX) && void 0 !== xm || (tX = {});
+       const nm = (xm, Qm) => {
+         for (const Xm of xm) {
+           const xm = Qm[Xm];
+           if (!xm) continue;
+           const Om = null == tX ? void 0 : tX[Xm];
+           if (Om) {
+             ZX[Om] = xm;
+             continue
+           }
+ ... (8 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L556-L557` → after: `L683-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L683-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L683-L706) · [Before (L556-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L556-L557)

```diff
-         get mode() {
-           return this._mode
+       };
+       return am && nm(Om, am), Qm && nm(Xm, Qm), ZX
+     }
+ 
+     function oX(mm, xm, Qm) {
+       return mm && Qm ? xm.length === Object.keys(Qm).length && xm.every((xm => mm[xm] === Qm[xm])) : mm === Qm
+     }
+     var SX = class {
+       constructor(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = mm, this.stackParser = xm, this.modifiers = Qm
+       }
+       buildFromUnknown(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Qm = xm && xm.mechanism || {
+             handled: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L559-L560` → after: `L708-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L708-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L708-L722) · [Before (L559-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L559-L560)

```diff
-         get hasMoved() {
-           return this._hasMoved
+       }
+       modifyFrames(mm) {
+         var xm = this;
+         return iQ((function*() {
+           for (const Qm of mm) Qm.stacktrace && Qm.stacktrace.frames && tQ(Qm.stacktrace.frames) && (Qm.stacktrace.frames = yield xm.applyModifiers(Qm.stacktrace.frames));
+           return mm
+         }))()
+       }
+       coerceFallback(mm) {
+         var xm;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (xm = mm.syntheticException) || void 0 === xm ? void 0 : xm.stack,
+           synthetic: !0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L562-L584` → after: `L724-L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L724-L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L724-L749) · [Before (L562-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L562-L584)

```diff
-         constructor(bh, Bh, Vh) {
-           let Zh = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-           (0, Th.d)(), super(bh, Vh, !1), this.inputs = (0, xh.j)(this, ah), this._position = (0, xh.j)(this, Nh, vh.l.Zero()), this._upVector = ((0, xh.j)(this, gh), (0, xh.j)(this, Fh, vh.l.Up())), this.oblique = ((0, xh.j)(this, sh), null), this._orthoLeft = null, this._orthoR … [truncated]
-         }
-         storeState() {
-           return this._stateStored = !0, this._storedFov = this.fov, this
-         }
-         hasStateStored() {
-           return !!this._stateStored
-         }
-         _restoreStateValues() {
-           return !!this._stateStored && (this.fov = this._storedFov, !0)
-         }
-         restoreState() {
-           return !!this._restoreStateValues() && (this.onRestoreStateObservable.notifyObservers(this), !0)
-         }
- ... (7 more removed lines; see GitHub link above)
+       }
+       parseStacktrace(mm, xm) {
+         var Qm;
+         let am, Xm;
+         if (null != mm.cause && (am = this.parseStacktrace(mm.cause, xm)), "" != mm.stack && null != mm.stack) try {
+           Xm = this.applyChunkIds(this.stackParser(mm.stack, mm.synthetic ? xm.skipFirstLines : 0), xm.chunkIdMap)
+         } catch (mm) {}
+         return PX(PX({}, mm), {}, {
+           cause: am,
+           stack: Xm,
+           errors: null === (Qm = mm.errors) || void 0 === Qm ? void 0 : Qm.map((mm => this.parseStacktrace(mm, xm)))
+         })
+       }
+       applyChunkIds(mm, xm) {
+         return mm.map((mm => (mm.filename && xm && (mm.chunk_id = xm[mm.filename]), mm)))
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L587-L592` → after: `L793-L918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L793-L918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L793-L918) · [Before (L587-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L587-L592)

```diff
-         applyVerticalCorrection() {
-           const hh = this.absoluteRotation.toEulerAngles();
-           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -hh.x : hh.x
-         }
-         get globalPosition() {
-           return this._globalPosition
+       }
+       getAggregateErrors(mm) {
+         try {
+           if (wQ(mm)) {
+             let Qm = Object.getPrototypeOf(mm);
+             for (let am = 0; Qm && 100 > am; am++) {
+               var xm;
+               const am = null === (xm = Object.getOwnPropertyDescriptor(Qm, "constructor")) || void 0 === xm ? void 0 : xm.value;
+               if ("function" == typeof am && "AggregateError" === am.name) {
+                 const xm = mm.errors;
+                 return tQ(xm) ? xm : void 0
+               }
+               Qm = Object.getPrototypeOf(Qm)
+             }
+           }
+         } catch (mm) {}
+ ... (110 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L594-L595` → after: `L920-L927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L920-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L920-L927) · [Before (L594-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L594-L595)

```diff
-         getActiveMeshes() {
-           return this._activeMeshes
+         const am = hX.exec(mm);
+         if (am) {
+           if (am[2] && 0 === am[2].indexOf("eval")) {
+             const mm = UX.exec(am[2]);
+             mm && (am[2] = mm[1], am[3] = mm[2], am[4] = mm[3])
+           }
+           const [mm, Qm] = GX(am[1] || "?", am[2]);
+           return sX(xm, Qm, mm, am[3] ? +am[3] : void 0, am[4] ? +am[4] : void 0)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L597-L598` → after: `L929-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L929-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L929-L941) · [Before (L597-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L597-L598)

```diff
-         isActiveMesh(hh) {
-           return -1 !== this._activeMeshes.indexOf(hh)
+       },
+       wX = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       IX = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       EX = (mm, xm) => {
+         const Qm = wX.exec(mm);
+         if (Qm) {
+           if (Qm[3] && Qm[3].indexOf(" > eval") > -1) {
+             const mm = IX.exec(Qm[3]);
+             mm && (Qm[1] = Qm[1] || "eval", Qm[3] = mm[1], Qm[4] = mm[2], Qm[5] = "")
+           }
+           let mm = Qm[3],
+             am = Qm[1] || "?";
+           return [am, mm] = GX(am, mm), sX(xm, mm, am, Qm[4] ? +Qm[4] : void 0, Qm[5] ? +Qm[5] : void 0)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L600-L605` → after: `L943-L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L943-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L943-L964) · [Before (L600-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L600-L605)

```diff
-         isReady() {
-           let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (hh)
-             for (const bh of this._postProcesses)
-               if (bh && !bh.isReady()) return !1;
-           return super.isReady(hh)
+       },
+       BX = /\(error: (.*)\)/;
+ 
+     function pX(mm, xm) {
+       return mm.filename === xm.filename && mm.function === xm.function && mm.module === xm.module && mm.lineno === xm.lineno && mm.colno === xm.colno
+     }
+ 
+     function lX(mm) {
+       for (let xm = 1; 10 >= xm; xm++) {
+         const Qm = mm.length - 2 * xm;
+         if (0 > Qm) break;
+         let am = !0;
+         for (let Xm = 0; xm > Xm; Xm++)
+           if (!pX(mm[Qm + Xm], mm[Qm + xm + Xm])) {
+             am = !1;
+             break
+ ... (6 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L607-L608` → after: `L966-L1005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L966-L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L966-L1005) · [Before (L607-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L607-L608)

```diff
-         _initCache() {
-           super._initCache(), this._cache.position = new vh.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new vh.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
+       }
+     }
+ 
+     function MX(mm, xm) {
+       const Qm = xm.start + xm.length,
+         am = WX(mm, xm);
+       am && mm.splice(Qm + am === mm.length ? Qm : xm.start, am)
+     }
+ 
+     function iX(mm, xm) {
+       let Qm = xm.start;
+       for (; Qm > 0 && pX(mm[Qm - 1], mm[Qm - 1 + xm.length]);) Qm--;
+       return xm.start - Qm
+     }
+ 
+     function WX(mm, xm) {
+ ... (24 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L610-L611` → after: `L1007-L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1007-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1007-L1015) · [Before (L610-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L610-L611)

```diff
-         _updateCache(hh) {
-           hh || super._updateCache(), this._cache.position.Cbh(this.position), this._cache.upVector.Cbh(this.upVector)
+         coerce(mm, xm) {
+           const Qm = oQ(mm.stack);
+           return {
+             type: this.getType(mm),
+             value: this.getValue(mm),
+             stack: Qm ? mm.stack : void 0,
+             cause: mm.cause ? xm.next(mm.cause) : void 0,
+             synthetic: !1
+           }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L613-L614` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1017-L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1017-L1018) · [Before (L613-L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L613-L614)

```diff
-         _isSynchronized() {
-           return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
+         getType(mm) {
+           return this.isDOMError(mm) ? "DOMError" : "DOMException"
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L616-L617` → after: `L1020-L1022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1020-L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1020-L1022) · [Before (L616-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L616-L617)

```diff
-         _isSynchronizedViewMatrix() {
-           return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
+         getValue(mm) {
+           const xm = mm.name || (this.isDOMError(mm) ? "DOMError" : "DOMException");
+           return mm.message ? `${xm}: ${mm.message}` : xm
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L619-L624` → after: `L1024-L1025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1024-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1024-L1025) · [Before (L619-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L619-L624)

```diff
-         _isSynchronizedProjectionMatrix() {
-           const bh = this.ignoreCameraMaxZ ? 0 : this.maxZ;
-           let Bh = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === bh;
-           if (!Bh) return !1;
-           const xh = this.NK();
-           return this.mode === hh.PERSPECTIVE_CAMERA ? Bh = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === xh.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (Bh = this._cache.orthoLeft == … [truncated]
+         isDOMException(mm) {
+           return NQ(mm, "DOMException")
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L626-L629` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1027-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1027-L1028) · [Before (L626-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L626-L629)

```diff
-         attachControl(hh, bh) {}
-         detachControl(hh) {}
-         update() {
-           this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== hh.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
+         isDOMError(mm) {
+           return NQ(mm, "DOMError")
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L631-L632` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1030-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1030-L1033) · [Before (L631-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L631-L632)

```diff
-         _checkInputs() {
-           this.onAfterCheckInputsObservable.notifyObservers(this)
+       },
+       LX = class {
+         match(mm) {
+           return wQ(mm)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L634-L635` → after: `L1035-L1046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1035-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1035-L1046) · [Before (L634-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L634-L635)

```diff
-         get rigCameras() {
-           return this._rigCameras
+         coerce(mm, xm) {
+           var Qm;
+           const am = this.getStack(mm),
+             Xm = void 0 === am ? null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack : void 0,
+             Om = !!Xm;
+           return {
+             type: this.getType(mm),
+             value: this.getMessage(mm, xm),
+             stack: null != am ? am : Xm,
+             cause: mm.cause ? xm.next(mm.cause) : void 0,
+             synthetic: Om
+           }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L637-L638` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1048-L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1048-L1049) · [Before (L637-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L637-L638)

```diff
-         get rigPostProcess() {
-           return this._rigPostProcess
+         getType(mm) {
+           return mm.name || mm.constructor.name
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L640-L643` → after: `L1051-L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1051-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1051-L1053) · [Before (L640-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L640-L643)

```diff
-         _getFirstPostProcess() {
-           for (let hh = 0; hh < this._postProcesses.length; hh++)
-             if (null !== this._postProcesses[hh]) return this._postProcesses[hh];
-           return null
+         getMessage(mm, xm) {
+           const Qm = mm.message;
+           return String(Qm.error && "string" == typeof Qm.error.message ? Qm.error.message : Qm)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L645-L653` → after: `L1055-L1062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1055-L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1055-L1062) · [Before (L645-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L645-L653)

```diff
-         _cascadePostProcessesToRigCams() {
-           const hh = this._getFirstPostProcess();
-           hh && hh.markTextureDirty();
-           for (let bh = 0, Bh = this._rigCameras.length; bh < Bh; bh++) {
-             const hh = this._rigCameras[bh],
-               Bh = hh._rigPostProcess;
-             if (Bh) {
-               "pass" === Bh.getEffectName() && (hh.isIntermediate = 0 === this._postProcesses.length), hh._postProcesses = this._postProcesses.slice(0).concat(Bh), Bh.markTextureDirty()
-             } else hh._postProcesses = this._postProcesses.slice(0)
+         getStack(mm) {
+           try {
+             const xm = mm.stacktrace;
+             if ("string" == typeof xm && xm.length > 0) return xm;
+             const Qm = mm.stack;
+             return "string" == typeof Qm && Qm.length > 0 ? Qm : void 0
+           } catch (mm) {
+             return
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L656-L658` → after: `L1065-L1068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1065-L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1065-L1068) · [Before (L656-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L656-L658)

```diff
-         attachPostProcess(hh) {
-           let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           return !hh.isReusable() && this._postProcesses.indexOf(hh) > -1 ? (Rh.c.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == bh || bh < 0 ? this._postProcesses.push(hh) : null === this._postProcesses[bh] ? this._postProcesses[bh] = hh : … [truncated]
+       },
+       CX = class {
+         match(mm) {
+           return !!NQ(mm, "ErrorEvent") && (null != mm.error || this._hasUsableMessage(mm))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L660-L661` → after: `L1070-L1077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1070-L1077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1070-L1077) · [Before (L660-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L660-L661)

```diff
-         detachPostProcess(hh) {
-           const bh = this._postProcesses.indexOf(hh); - 1 !== bh && (this._postProcesses[bh] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.markAsDirty(), this._cascadePostProcessesToRigCams()
+         coerce(mm, xm) {
+           var Qm;
+           if (null != mm.error) return xm.apply(mm.error);
+           const am = xm.apply(mm.message);
+           return PX(PX({}, am), {}, {
+             stack: null !== (Qm = this._buildLocationStack(mm)) && void 0 !== Qm ? Qm : am.stack,
+             synthetic: !0
+           })
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L663-L664` → after: `L1079-L1080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1079-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1079-L1080) · [Before (L663-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L663-L664)

```diff
-         getWorldMatrix() {
-           return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
+         _hasUsableMessage(mm) {
+           return oQ(mm.message) && mm.message.length > 0
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L666-L667` → after: `L1082-L1087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1082-L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1082-L1087) · [Before (L666-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L666-L667)

```diff
-         _getViewMatrix() {
-           return vh.d.Identity()
+         _buildLocationStack(mm) {
+           var xm, Qm;
+           const am = mm,
+             Xm = null !== (xm = am.lineno) && void 0 !== xm ? xm : 0,
+             Om = null !== (Qm = am.colno) && void 0 !== Qm ? Qm : 0;
+           if (oQ(am.filename) && 0 !== am.filename.length && 0 !== Xm) return `Error\n    at ${am.filename}:${Xm}:${Om}`
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L669-L670` → after: `L1089-L1102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1089-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1089-L1102) · [Before (L669-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L669-L670)

```diff
-         getViewMatrix(hh) {
-           return !hh && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.KBh().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams  … [truncated]
+       };
+     const RX = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
+     var HX = class {
+       match(mm) {
+         return "string" == typeof mm
+       }
+       coerce(mm, xm) {
+         var Qm;
+         const [am, Xm] = this.getInfos(mm);
+         return {
+           type: null != am ? am : "Error",
+           value: null != Xm ? Xm : mm,
+           stack: null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack,
+           synthetic: !0
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L672-L673` → after: `L1104-L1161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1104-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1104-L1161) · [Before (L672-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L672-L673)

```diff
-         freezeProjectionMatrix(hh) {
-           this._doNotComputeProjectionMatrix = !0, void 0 !== hh && (this._projectionMatrix = hh)
+       }
+       getInfos(mm) {
+         let xm = "Error",
+           Qm = mm;
+         const am = mm.match(RX);
+         return am && (xm = am[1], Qm = am[2]), [xm, Qm]
+       }
+     };
+     const mO = ["fatal", "error", "warning", "log", "info", "debug"];
+ 
+     function xO(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const Qm = Object.keys(mm);
+       if (Qm.sort(), !Qm.length) return "[object has no keys]";
+       for (let am = Qm.length; am > 0; am--) {
+         const mm = Qm.slice(0, am).join(", ");
+ ... (42 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L675-L676` → after: `L1163-L1168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1163-L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1163-L1168) · [Before (L675-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L675-L676)

```diff
-         unfreezeProjectionMatrix() {
-           this._doNotComputeProjectionMatrix = !1
+         getErrorPropertyFromObject(mm) {
+           for (const xm in mm)
+             if ({}.hasOwnProperty.call(mm, xm)) {
+               const Qm = mm[xm];
+               if (wQ(Qm)) return Qm
+             }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L678-L691` → after: `L1170-L1175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1170-L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1170-L1175) · [Before (L678-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L678-L691)

```diff
-         getProjectionMatrix(bh) {
-           if (this._doNotComputeProjectionMatrix || !bh && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
-           const Bh = this.ignoreCameraMaxZ ? 0 : this.maxZ;
-           this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = Bh, this._refreshFrustumPlanes = !0;
-           const xh = this.NK(),
-             Vh = this.KBh(),
-             kh = xh.useReverseDepthBuffer;
-           if (this.mode === hh.PERSPECTIVE_CAMERA) {
-             let bh;
-             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = xh.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), bh = Vh.useRightHandedSystem ? vh.d.PerspectiveFovRHToRef … [truncated]
-           } else {
-             const hh = xh.getRenderWidth() / 2,
-               bh = xh.getRenderHeight() / 2;
-             Vh.useRightHandedSystem ? this.oblique ? vh.d.ObliqueOffCenterRHToRef(this.orthoLeft ?? -hh, this.orthoRight ?? hh, this.orthoBottom ?? -bh, this.orthoTop ?? bh, kh ? Bh : this.minZ, kh ? this.minZ : Bh, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+         getObjectClassName(mm) {
+           try {
+             const xm = Object.getPrototypeOf(mm);
+             return xm ? xm.constructor.name : void 0
+           } catch (mm) {
+             return
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L695-L696` → after: `L1178-L1181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1178-L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1178-L1181) · [Before (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L695-L696)

```diff
-         getTransformationMatrix() {
-           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
+       },
+       aO = class {
+         match(mm) {
+           return IQ(mm)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L698-L699` → after: `L1183-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1183-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1183-L1191) · [Before (L698-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L698-L699)

```diff
-         _computeObliqueDistance(hh) {
-           return (this.radius || (this.target ? vh.l.Distance(this.position, this.target) : this.position.length())) + hh
+         coerce(mm, xm) {
+           var Qm;
+           const am = mm.constructor.name;
+           return {
+             type: am,
+             value: `${am} captured as exception with keys: ${xO(mm)}`,
+             stack: null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack,
+             synthetic: !0
+           }
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L701-L702` → after: `L1193-L1196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1193-L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1193-L1196) · [Before (L701-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L701-L702)

```diff
-         _updateFrustumPlanes() {
-           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? Wh.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = Wh.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
+       },
+       XO = class {
+         match(mm) {
+           return UQ(mm)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L704-L709` → after: `L1198-L1204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1198-L1204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1198-L1204) · [Before (L704-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L704-L709)

```diff
-         isInFrustum(hh) {
-           let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._updateFrustumPlanes(), bh && this.rigCameras.length > 0) {
-             let bh = !1;
-             for (const Bh of this.rigCameras) Bh._updateFrustumPlanes(), bh = bh || hh.isInFrustum(Bh._frustumPlanes);
-             return bh
+         coerce(mm, xm) {
+           var Qm;
+           return {
+             type: "Error",
+             value: `Primitive value captured as exception: ${String(mm)}`,
+             stack: null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack,
+             synthetic: !0
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L713-L714` → after: `L1207-L1210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1207-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1207-L1210) · [Before (L713-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L713-L714)

```diff
-         isCompletelyInFrustum(hh) {
-           return this._updateFrustumPlanes(), hh.isCompletelyInFrustum(this._frustumPlanes)
+       },
+       OO = class {
+         match(mm) {
+           return NQ(mm, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(mm)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L716-L717` → after: `L1212-L1219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1212-L1219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1212-L1219) · [Before (L716-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L716-L717)

```diff
-         getForwardRay() {
-           throw (0, nh.m)("Ray")
+         isCustomEventWrappingRejection(mm) {
+           if (!IQ(mm)) return !1;
+           try {
+             const xm = mm.detail;
+             return null != xm && "object" == typeof xm && "reason" in xm
+           } catch (mm) {
+             return !1
+           }
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L719-L720` → after: `L1221-L1236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1221-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1221-L1236) · [Before (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L719-L720)

```diff
-         getForwardRayToRef(hh) {
-           throw (0, nh.m)("Ray")
+         coerce(mm, xm) {
+           var Qm;
+           const am = this.getUnhandledRejectionReason(mm);
+           return UQ(am) ? {
+             type: "UnhandledRejection",
+             value: `Non-Error promise rejection captured with value: ${String(am)}`,
+             stack: null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack,
+             synthetic: !0
+           } : xm.apply(am)
+         }
+         getUnhandledRejectionReason(mm) {
+           try {
+             if ("reason" in mm) return mm.reason;
+             if ("detail" in mm && null != mm.detail && "object" == typeof mm.detail && "reason" in mm.detail) return mm.detail.reason
+           } catch (mm) {}
+           return mm
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L722-L730` → after: `L1238-L1267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1238-L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1238-L1267) · [Before (L722-L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L722-L730)

```diff
-         dispose(bh) {
-           let Bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.KBh().stopAnimation(this), this.KBh().removeCame … [truncated]
-             const hh = this._rigCameras.pop();
-             hh && hh.dispose()
-           }
-           if (this._parentContainer) {
-             const hh = this._parentContainer.cameras.indexOf(this);
-             hh > -1 && this._parentContainer.cameras.splice(hh, 1), this._parentContainer = null
+       };
+     const nO = "$message",
+       gO = "$timestamp",
+       YO = new Set([nO, gO]),
+       vO = {
+         enabled: !0,
+         max_bytes: 32768
+       };
+ 
+     function cO(mm) {
+       var xm;
+       return mm ? {
+         enabled: null !== (xm = mm.enabled) && void 0 !== xm ? xm : vO.enabled,
+         max_bytes: yO(mm.max_bytes, vO.max_bytes)
+       } : PX({}, vO)
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L732-L738` → after: `L1269-L1279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1269-L1279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1269-L1279) · [Before (L732-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L732-L738)

```diff
-           if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
-           else if (this.cameraRigMode !== hh.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
-           else {
-             let hh = this._postProcesses.length;
-             for (; --hh >= 0;) {
-               const bh = this._postProcesses[hh];
-               bh && bh.dispose(this)
+           try {
+             const mm = JSON.parse(xm);
+             if (!AQ(mm)) return;
+             const Qm = mm,
+               am = Qm[nO],
+               Xm = Qm[gO];
+             if (!oQ(am) || 0 === am.trim().length) return;
+             if (!oQ(Xm) && !dQ(Xm)) return;
+             return {
+               step: Qm,
+               json: xm
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L741-L761` → after: `L1284-L1310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1284-L1310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1284-L1310) · [Before (L741-L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L741-L761)

```diff
-           let xh = this.customRenderTargets.length;
-           for (; --xh >= 0;) this.customRenderTargets[xh].dispose();
-           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.KBh().NK().releaseRenderPassId(this.renderPassId), super.dispose(bh, Bh)
-         }
-         get isLeftCamera() {
-           return this._isLeftCamera
-         }
-         get isRightCamera() {
-           return this._isRightCamera
-         }
-         get leftCamera() {
-           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
-         }
-         get rightCamera() {
-           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
-         }
- ... (5 more removed lines; see GitHub link above)
+         }(mm);
+         if (!xm) return;
+         const Qm = function(mm) {
+           if ("u" > typeof TextEncoder) return (new TextEncoder).encode(mm).length;
+           const xm = encodeURIComponent(mm);
+           let Qm = 0;
+           for (let am = 0; xm.length > am; am++) "%" === xm[am] ? (Qm += 1, am += 2) : Qm += 1;
+           return Qm
+         }(xm.json);
+         Qm > this._config.max_bytes || (this._entries.push({
+           step: xm.step,
+           bytes: Qm
+         }), this._totalBytes += Qm, this._trimToMaxBytes())
+       }
+       getAttachable() {
+         return this._entries.map((mm => mm.step))
+ ... (11 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L763-L773` → after: `L1312-L1357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1312-L1357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1312-L1357) · [Before (L763-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L763-L773)

```diff
-         setCameraRigMode(bh, Bh) {
-           if (this.cameraRigMode !== bh) {
-             for (; this._rigCameras.length > 0;) {
-               const hh = this._rigCameras.pop();
-               hh && hh.dispose()
-             }
-             if (this.cameraRigMode = bh, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = Bh.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== hh.RI … [truncated]
-               const hh = this.createRigCamera(this.name + "_L", 0);
-               hh && (hh._isLeftCamera = !0);
-               const bh = this.createRigCamera(this.name + "_R", 1);
-               bh && (bh._isRightCamera = !0), hh && bh && (this._rigCameras.push(hh), this._rigCameras.push(bh))
+       }
+     };
+ 
+     function yO(mm, xm) {
+       if (!dQ(mm) || 1 / 0 === mm || -1 / 0 === mm) return xm;
+       const Qm = Math.floor(mm);
+       return 0 > Qm ? xm : Qm
+     }
+     const eO = mm => {
+       if ("string" != typeof mm) return mm;
+       try {
+         return JSON.parse(mm)
+       } catch (Xm) {
+         return mm
+       }
+     };
+ ... (30 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L775-L810` → after: `L1359-L1393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1359-L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1359-L1393) · [Before (L775-L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L775-L810)

```diff
-             this._setRigMode(Bh), this._cascadePostProcessesToRigCams(), this.update()
-           }
-         }
-         _setRigMode(hh) {}
-         _getVRProjectionMatrix() {
-           return vh.d.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.NK().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
-         }
-         setCameraRigParameter(hh, bh) {
-           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[hh] = bh, "interaxialDistance" === hh && (this._cameraRigParams.stereoHalfAngle = bh / .0637 * (Math.PI / 180))
-         }
-         createRigCamera(hh, bh) {
-           return null
-         }
-         _updateRigCameras() {
-           for (let hh = 0; hh < this._rigCameras.length; hh++) this._rigCameras[hh].minZ = this.minZ, this._rigCameras[hh].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[hh].fov = this.fov, this._rigCameras[hh].upVector.Cbh(this.upVector);
-           this.cameraRigMode === hh.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
- ... (20 more removed lines; see GitHub link above)
+             return JO
+           })();
+           let Qm = 4294967295;
+           for (let am = 0; mm.length > am; am++) Qm = xm[255 & (Qm ^ mm[am])] ^ Qm >>> 8;
+           return (4294967295 ^ Qm) >>> 0
+         })(xm) && AO("invalid-crc");
+         const Xm = xm.length >>> 0;
+         am.getUint32(4, !0) !== Xm && AO("invalid-size")
+       })), function(mm, xm) {
+         return kO.apply(this, arguments)
+       });
+     var kO;
+ 
+     function oO() {
+       return oO = iQ((function*(mm) {
+         let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+ ... (19 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L812-L1088` → after: `L1395-L1412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1395-L1412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1395-L1412) · [Before (L812-L1088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L812-L1088)

```diff
-         static GetConstructorFromName(bh, Bh, xh) {
-           let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-             kh = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-           const Oh = Zh.b.Construct(bh, Bh, xh, {
-             interaxial_distance: Vh,
-             isStereoscopicSideBySide: kh
-           });
-           return Oh || (() => hh._CreateDefaultParsedCamera(Bh, xh))
-         }
-         computeWorldMatrix() {
-           return this.getWorldMatrix()
-         }
-         _calculateHandednessMultiplier() {
-           let hh = this.KBh().useRightHandedSystem ? -1 : 1;
-           return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (hh *= -1), hh
-         }
- ... (261 more removed lines; see GitHub link above)
+         var am
+       })), oO.apply(this, arguments)
+     }
+ 
+     function SO(mm, xm) {
+       if (null == mm) return {};
+       var Qm, am, Xm = function(mm, xm) {
+         if (null == mm) return {};
+         var Qm = {};
+         for (var am in mm)
+           if ({}.hasOwnProperty.call(mm, am)) {
+             if (xm.includes(am)) continue;
+             Qm[am] = mm[am]
+           } return Qm
+       }(mm, xm);
+       if (Object.getOwnPropertySymbols) {
+ ... (2 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1090-L1094` → after: `L1414-L1470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1414-L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1414-L1470) · [Before (L1090-L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1090-L1094)

```diff
-       getFrameIndependentDecay(hh) {
-         const bh = this._scene.NK().getDeltaTime(),
-           Bh = this._getEffectiveDeltaMs(bh),
-           xh = 1e3 / this.referenceFrameRate;
-         return Math.pow(hh, Bh / xh)
+       return Xm
+     }
+     const TO = "[redacted]",
+       rO = /^[A-Za-z0-9+/\n\r]+=*$/,
+       dO = /^[A-Za-z0-9_-]+={0,2}$/,
+       sO = /[-_]/,
+       GO = /^data:[^,\s]*;base64,/i,
+       fO = /^[A-Za-z0-9+/_-]+={0,2}$/,
+       hO = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
+       UO = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
+       NO = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
+       wO = /[\s<>"]/,
+       IO = new RegExp(NO.source, "i"),
+       EO = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
+       BO = new RegExp(`^${EO.source}`, "i"),
+       pO = new RegExp(EO.source, "gi"),
+ ... (41 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1096-L1099` → after: `L1472-L1475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1472-L1475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1472-L1475) · [Before (L1096-L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1096-L1099)

```diff
-       getFrameIndependentInputScale(hh) {
-         const bh = 1 - hh;
-         if (bh <= 0) return 1;
-         return (1 - this.getFrameIndependentDecay(hh)) / bh
+       return {
+         changed: am,
+         lastFieldSensitive: Xm,
+         serialized: Qm.toString()
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1101-L1102` → after: `L1477-L1487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1477-L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1477-L1487) · [Before (L1101-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1101-L1102)

```diff
-       _getEffectiveDeltaMs(hh) {
-         return hh > 0 ? hh : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+     }
+ 
+     function Xn(mm, xm) {
+       if (!mm.includes("=")) return {
+         value: On(mm, xm),
+         lastFieldSensitive: !1
+       };
+       const Qm = an(mm, xm);
+       return {
+         value: Qm.changed ? Qm.serialized : mm,
+         lastFieldSensitive: Qm.lastFieldSensitive
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1104-L1114` → after: `L1489-L1523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1489-L1523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1489-L1523) · [Before (L1104-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1104-L1114)

```diff
-       _calculateCurrentVelocity(hh, bh, Bh) {
-         let xh = hh;
-         const Vh = this._scene.NK().getDeltaTime(),
-           kh = this._getEffectiveDeltaMs(Vh);
-         if (0 === kh) return xh;
-         const Oh = this.getFrameIndependentDecay(Bh);
-         if (xh *= Oh, 0 !== bh || this.activeInput) {
-           const hh = 1 - Bh;
-           xh += bh / kh * (hh > 0 ? (1 - Oh) / hh : 1)
-         } else Math.abs(xh) < 1e-6 && (xh = 0);
-         return xh
+     }
+ 
+     function On(mm, xm) {
+       return xm ? Yn(mm, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : IO.test(mm) ? TO : mm
+     }
+ 
+     function nn(mm, xm, Qm) {
+       return "#" === mm ? !xm.fragment && (xm.fragment = !0) : "?" === mm && (xm.fragment ? "=" !== Qm && !xm.fragmentQuery && (xm.fragmentQuery = !0) : !xm.query && (xm.query = !0))
+     }
+ 
+     function gn(mm, xm) {
+       var Qm;
+       if (mm.length > 8192 && BO.test(mm)) return TO;
+ ... (19 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1117-L1119` → after: `L1554-L1598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1554-L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1554-L1598) · [Before (L1117-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1117-L1119)

```diff
-     class nh {
-       constructor(hh, bh) {
-         this.inputMap = [], this.handlers = hh, this._createDefaultEntries = bh, this.resetInputMap()
+ 
+     function Yn(mm, xm) {
+       return mm.replace(NO, (Qm => function(mm, xm) {
+         const Qm = function(mm) {
+           if (!mm.includes("://")) return [];
+           const xm = [...mm.matchAll(pO)].map((mm => mm.index)),
+             Qm = [],
+             am = {
+               query: !1,
+               fragment: !1,
+               fragmentQuery: !1
+             };
+           let Xm = 0,
+             Om = !1,
+             nm = "";
+           for (let gm = 0; mm.length > gm && xm.length > Xm; gm++) {
+ ... (29 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1121-L1124` → after: `L1600-L1617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1600-L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1600-L1617) · [Before (L1121-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1121-L1124)

```diff
-       resolveInteraction(hh, bh) {
-         for (const Bh of this.inputMap)
-           if (Bh.source === hh && this._entryMatches(Bh, bh)) return Bh;
-         return null
+       return xm % 10 == 0
+     }
+ 
+     function Kn(mm) {
+       const xm = [];
+       for (let Om = CO.exec(mm); null !== Om; Om = CO.exec(mm)) xm.push({
+         digits: Om[0],
+         start: Om.index,
+         end: Om.index + Om[0].length
+       });
+       let Qm = "",
+         am = 0,
+         Xm = 0;
+       for (; xm.length > Xm;) {
+         let Om = "",
+           nm = -1;
+ ... (2 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1126-L1127` → after: `L1619-L1630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1619-L1630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1619-L1630) · [Before (L1126-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1126-L1127)

```diff
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
+       return Qm + mm.slice(am)
+     }
+     const yn = {}.propertyIsEnumerable;
+ 
+     function en(mm, xm) {
+       try {
+         return Vn(mm, xm, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (mm) {
+         return []
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1129-L1133` → after: `L1632-L1647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1632-L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1632-L1647) · [Before (L1129-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1129-L1133)

```diff
-       getEntry(hh, bh, Bh) {
-         const xh = this.inputMap;
-         for (let Vh = 0; Vh < xh.length; Vh++) {
-           const kh = xh[Vh];
-           if (kh.source === hh && kh.interaction === bh && this._entryConditionsMatch(kh, Bh)) return kh
+     }
+ 
+     function Fn(mm, xm, Qm, am) {
+       if (0 >= Qm.remainingNodes) return {
+         stringValue: QX
+       };
+       if (Qm.remainingNodes--, GQ(mm)) return {
+         boolValue: mm
+       };
+       if ("bigint" == typeof mm) return function(mm, xm) {
+         const Qm = mm.toString(),
+           am = BigInt("9223372036854775808");
+         return mm >= am || -am > mm ? (null == xm || xm.debug(`Attribute ${Qm} is outside the int64 range; encoding it as a string`), {
+           stringValue: Qm
+         }) : {
+           intValue: Qm
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1135-L1141` → after: `L1649-L1666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1649-L1666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1649-L1666) · [Before (L1135-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1135-L1141)

```diff
-       }
-       getEntries(hh, bh, Bh) {
-         const xh = [],
-           Vh = this.inputMap;
-         for (let kh = 0; kh < Vh.length; kh++) {
-           const Oh = Vh[kh];
-           Oh.source === hh && Oh.interaction === bh && this._entryConditionsMatch(Oh, Bh) && xh.push(Oh)
+       }(mm, xm);
+       if ("number" == typeof mm) {
+         if (!Number.isFinite(mm)) return {
+           stringValue: String(mm)
+         };
+         if (Number.isInteger(mm)) {
+           if (Number.isSafeInteger(mm)) return {
+             intValue: String(mm)
+           };
+           if (typeof BigInt > "u") return {
+             stringValue: String(mm)
+           };
+           const Qm = BigInt(mm).toString();
+           return mm >= 0x8000000000000000 || -0x8000000000000000 > mm ? (null == xm || xm.debug(`Attribute ${Qm} is outside the int64 range; encoding it as a string`), {
+             stringValue: Qm
+           }) : {
+ ... (2 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1143-L1172` → after: `L1668-L1669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1668-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1668-L1669) · [Before (L1143-L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1143-L1172)

```diff
-         return xh
-       }
-       addEntry(hh) {
-         const bh = this._entrySpecificity(hh);
-         let Bh = this.inputMap.length;
-         for (let xh = 0; xh < this.inputMap.length; xh++)
-           if (this._entrySpecificity(this.inputMap[xh]) < bh) {
-             Bh = xh;
-             break
-           } this.inputMap.splice(Bh, 0, hh)
-       }
-       setInteraction(hh, bh, Bh) {
-         const xh = this.resolveInteraction(hh, bh);
-         return xh && this._entryCoversAllConditionsOf(xh, bh) ? (xh.interaction = Bh, !0) : (this.addEntry({
-           source: hh,
-           ...bh ?? {},
- ... (14 more removed lines; see GitHub link above)
+         return {
+           doubleValue: mm
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1176-L1181` → after: `L1672-L1693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1672-L1693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1672-L1693) · [Before (L1176-L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1176-L1181)

```diff
-       setInteractions(hh, bh, Bh) {
-         let xh = 0;
-         const Vh = this.inputMap;
-         for (let kh = 0; kh < Vh.length; kh++) {
-           const Oh = Vh[kh];
-           Oh.source === hh && this._entryMatches(Oh, bh) && (Oh.interaction = Bh, xh++)
+       if ("string" == typeof mm) return {
+         stringValue: XX(mm)
+       };
+       if ("function" == typeof mm) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof mm) return {
+         stringValue: String(mm)
+       };
+       if ("object" == typeof mm && null !== mm) {
+         if (Qm.ancestors.has(mm)) return {
+           stringValue: "[Circular]"
+         };
+         if (am >= 20) return {
+           stringValue: QX
+         };
+ ... (6 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1183-L1209` → after: `L1695-L1703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1695-L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1695-L1703) · [Before (L1183-L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1183-L1209)

```diff
-         return xh
-       }
-       _entryMatches(hh, bh) {
-         switch (hh.source) {
-           case "pointer":
-             return (void 0 === hh.button || hh.button === bh?.button) && this._matchModifiers(hh.modifiers, bh?.modifiers);
-           case "wheel":
-             return this._matchModifiers(hh.modifiers, bh?.modifiers);
-           case "touch":
-             return void 0 === hh.touchCount || hh.touchCount === bh?.touchCount;
-           case "keyboard":
-             return (void 0 === hh.key || (Array.isArray(hh.key) ? -1 !== hh.key.indexOf(bh?.key ?? -1) : hh.key === bh?.key)) && this._matchModifiers(hh.modifiers, bh?.modifiers)
-         }
-       }
-       _entryConditionsMatch(hh, bh) {
-         if (!bh) return !0;
- ... (11 more removed lines; see GitHub link above)
+         Qm.ancestors.add(mm);
+         try {
+           try {
+             const Xm = mm.toJSON;
+             if ("function" == typeof Xm) return Fn(Xm.call(mm), xm, Qm, am + 1)
+           } catch (mm) {}
+           return tQ(mm) ? {
+             arrayValue: {
+               values: bn(mm, xm, Qm, am + 1)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1211` → after: `L1705-L1711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1705-L1711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1705-L1711) · [Before (L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1211)

```diff
-             return !("modifiers" in bh) || this._entryModifiersMatch(hh.modifiers, bh.modifiers)
+           } : {
+             kvlistValue: {
+               values: Vn(mm, xm, Qm, am + 1)
+             }
+           }
+         } finally {
+           Qm.ancestors.delete(mm)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1214-L1223` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1714-L1715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1714-L1715) · [Before (L1214-L1223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1214-L1223)

```diff
-       _entrySpecificity(hh) {
-         let bh = 0;
-         return "button" in hh && void 0 !== hh.button && bh++, "key" in hh && void 0 !== hh.key && bh++, "touchCount" in hh && void 0 !== hh.touchCount && bh++, "modifiers" in hh && hh.modifiers && bh++, bh
-       }
-       _matchModifiers(hh, bh) {
-         return !hh || (void 0 === hh.ctrl || hh.ctrl === (bh?.ctrl ?? !1)) && ((void 0 === hh.shift || hh.shift === (bh?.shift ?? !1)) && (void 0 === hh.alt || hh.alt === (bh?.alt ?? !1)))
-       }
-       _entryModifiersMatch(hh, bh) {
-         if (!bh) return !hh;
-         return void 0 !== bh.ctrl || void 0 !== bh.shift || void 0 !== bh.alt ? (void 0 === bh.ctrl || hh?.ctrl === bh.ctrl) && ((void 0 === bh.shift || hh?.shift === bh.shift) && (void 0 === bh.alt || hh?.alt === bh.alt)) : !hh || void 0 === hh.ctrl && void 0 === hh.shift && voi … [truncated]
+       return {
+         stringValue: XX(String(mm))
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1226-L1253` → after: `L1718-L1730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1718-L1730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1718-L1730) · [Before (L1226-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1226-L1253)

```diff
-     class oh extends Rh {
-       constructor(hh, bh, Bh) {
-         super(hh, bh, Bh), this.input = new nh({
-           translate: (hh, bh, Bh) => {
-             this.panAccumulatedPixels.x += hh, this.panAccumulatedPixels.y += bh, this.panAccumulatedPixels.z += Bh
-           },
-           rotate: (hh, bh) => {
-             this.rotationAccumulatedPixels.x += hh, this.rotationAccumulatedPixels.y += bh
-           }
-         }, (() => this._createDefaultInputMap()))
-       }
-       _createDefaultInputMap() {
-         return [{
-           source: "pointer",
-           interaction: "rotate"
-         }, {
- ... (12 more removed lines; see GitHub link above)
+ 
+     function bn(mm, xm, Qm, am) {
+       const Xm = [],
+         Om = Math.min(mm.length, 1e3);
+       let nm = 0;
+       for (; Om > nm && Qm.remainingNodes > 0; nm++) try {
+         const Om = nm in mm ? mm[nm] : void 0;
+         if (rQ(Om)) continue;
+         Xm.push(Fn(Om, xm, Qm, am))
+       } catch (mm) {
+         Xm.push({
+           stringValue: aX
+         })
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1256-L1353` → after: `L1736-L1743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1736-L1743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1736-L1743) · [Before (L1256-L1353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1256-L1353)

```diff
-     const Wh = kh.d.Zero(),
-       Th = kh.e.Identity();
-     let Hh = (() => {
-       var hh;
-       let bh, Bh, Rh, nh, Hh = Oh.d,
-         th = [],
-         fh = [],
-         Xh = [],
-         Kh = [],
-         mh = [],
-         wh = [],
-         lh = [],
-         Ch = [];
-       return hh = class extends Hh {
-         get inertia() {
-           return this._targetInertia
- ... (82 more removed lines; see GitHub link above)
+ 
+     function Vn(mm, xm, Qm, am) {
+       const Xm = [];
+       for (const Om in mm)
+         if (yn.call(mm, Om)) {
+           if (!Om) {
+             null == xm || xm.debug("Dropping an attribute with an empty key");
+             continue
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1355-L1369` → after: `L1745-L1747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1745-L1747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1745-L1747) · [Before (L1355-L1369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1355-L1369)

```diff
-           this.cameraDirection.setAll(0), this.cameraRotation.set(0, 0), super._checkInputs()
-         }
-         _updateCameraRotationMatrix() {
-           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : kh.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
-         }
-         _rotateUpVectorWithCameraRotationMatrix() {
-           return kh.l.TransformNormalToRef(kh.l.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
-         }
-         _getViewMatrix() {
-           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
-         }
-         _computeViewMatrix(hh, bh, Bh) {
-           if (this.KBh().useRightHandedSystem ? kh.d.LookAtRHToRef(hh, bh, Bh, this._viewMatrix) : kh.d.LookAtLHToRef(hh, bh, Bh, this._viewMatrix), this.parent) {
-             const hh = this.parent.getWorldMatrix();
-             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(hh, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+           if (Xm.length >= 1e3 || 0 >= Qm.remainingNodes) {
+             null == xm || xm.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1371-L1375` → after: `L1749-L1762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1749-L1762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1749-L1762) · [Before (L1371-L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1371-L1375)

```diff
-         }
-         createRigCamera(bh, Bh) {
-           if (this.cameraRigMode !== Oh.d.RIG_MODE_NONE) {
-             const Bh = new hh(bh, this.position.clone(), this.KBh());
-             return Bh.isRigCamera = !0, Bh.rigParent = this, this.cameraRigMode === Oh.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new kh.e), Bh._cameraRigParams = {}, Bh.rotationQuaternion = new kh.e), Bh.mode = this.mode, Bh.orthoLeft = this.orthoLef … [truncated]
+           try {
+             const nm = mm[Om];
+             if (TQ(nm) || kQ(nm)) continue;
+             Xm.push({
+               key: XX(Om),
+               value: Fn(nm, xm, Qm, am)
+             })
+           } catch (mm) {
+             Xm.push({
+               key: XX(Om),
+               value: {
+                 stringValue: aX
+               }
+             })
```
