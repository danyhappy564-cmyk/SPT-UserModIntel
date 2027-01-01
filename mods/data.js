/* 우리 포팅·수정 모드 변경 기록 — 두 페이지(index.html: 다운로드 포함, arca.html: 다운로드 없음)가 같이 쓰는 데이터.
   최신화는 사용자가 "최신화 해줘"라고 할 때만 한다 (projects/SPT-UserModIntel/NOTES.md).
   필드: n 이름 · a 원작자 · kind o=오리지널 v=변형 p=포팅 · side c=게임(클라이언트) s=서버 cs=둘 다 t=별도 프로그램 · s 시작일 ·
   docsEn 영어 설명서 있음 · lang 게임 안 글자(ko 한국어만/en 영어만/both 한·영/multi 여러 언어/none 글자 없음) · langNote 언어 보충 ·
   v 확인 상태(game/part/server/build/none) · repo 우리 저장소 · orig 원작 주소 · pre 원본 선설치(주소) · dlDiscord 디스코드에서만 배포 ·
   donate 후원 버튼(오리지널 중 남의 코드를 안 쓴 것만 — 나랏말싸미 제외, 사용자 2026-11-08) · note 덧붙임 · site 소개 페이지{main 다운로드판용, arca 아카판용} · what 하는 일 · plus 강화한 점 · tl 날짜별 변경 [날짜, 한국어, English] ·
   v5 SPT 5.0판 {st: yes 있음/wip 준비 중/map 맵이 게임에 들어 있음/no 4.1만, ver 판, ko·en 한 줄, items 바뀐 점{ko,en}, known 참고{ko,en}, date 공개일, dl 5.0 릴리즈 태그, dl4 4.1 릴리즈 태그}
   UPDATES = UPDATE 탭(지난 아카라이브 글 뒤에 바뀐 것만, 다음 글 때 새로 씀): n은 MODS의 n과 같게 · from 지난 글의 판 · ver 지금 판 · back 뺐다가 다시 올림 ·
   DELETED = DELETED 탭(내린 모드, 쌓아 둠): n 공식 이름 · ours 내가 올렸던 판 · official 공식판 · url 공식판 주소 · paths 지울 폴더 · dl4 남아 있는 4.1판 태그 */

window.MODS_UPDATED = "2027-01-02";
window.UPDATES = [
{
  "n": "SAIN (zzap)",
  "from": "Rebuild 1.1.2",
  "ver": "Rebuild 1.2.0",
  "date": "2027-01-02",
  "ko": [
    "1.2.0: 분대원이 재장전하거나 치료하는 동안 옆의 봇이 엄호함",
    "1.2.0: 재장전이나 치료를 시작해도 쓰던 엄폐물을 버리지 않음",
    "1.2.0: PMC가 50m 밖의 적과 쏠 때 옆으로 자리를 옮김(설정에서 끌 수 있음)",
    "1.2.0: 팔을 다치면 조준이 느려지고, 손전등 눈부심은 멀수록 약해짐",
    "1.2.0: 은신처에 들렀다 레이드에 들어가면 봇을 두 번씩 계산하던 것 고침",
    "1.1.5: SAIN이 맡지 않는 봇(저격 스캐브, 즈랴치 등)도 총소리를 들음",
    "1.1.4: 새 맵 End of the Line을 연구소 같은 실내 맵으로 읽어 교전 거리와 움직임을 맞춤",
    "1.1.3: 아군이 막으면 비켜서 쏘고, 수류탄에서 흩어지고, 크게 다치면 물러남",
    "1.1.3: 웹 화면에서 봇 진영끼리 적·중립·아군을 정함"
  ],
  "en": [
    "1.2.0: bots cover a squadmate who is reloading or healing",
    "1.2.0: starting a reload or a heal no longer makes a bot leave its cover",
    "1.2.0: PMCs step sideways when trading shots beyond 50 m (you can turn it off)",
    "1.2.0: a wounded arm slows a bot's aim, and flashlight glare fades with distance",
    "1.2.0: visiting the hideout before a raid no longer makes every bot run twice per frame",
    "1.1.5: bots that SAIN does not control (sniper scavs, Zryachiy and others) hear gunshots again",
    "1.1.4: bots read the new map End of the Line as an indoor map like The Lab, so fighting range and movement fit it",
    "1.1.3: bots step aside when a squadmate blocks the shot, scatter from grenades and fall back when badly hurt",
    "1.1.3: decide on the web page which bot sides are enemies, neutral or friends"
  ],
  "note": {
    "ko": "기본 zzap 프리셋은 어두운 곳의 적을 전보다 조금 빨리 알아챕니다. 어려우면 zzap 보통이나 쉬움을 골라 주세요.",
    "en": "The default zzap preset notices enemies in the dark a little sooner. If that is too hard, pick zzap normal or easy."
  }
},
{
  "n": "Gravity",
  "from": "2.0.6",
  "ver": "2.0.9",
  "date": "2027-01-02",
  "ko": [
    "2.0.9: AppleTree: 총은 정한 그대로 두고 부착물만 Gravity가 봇마다 다르게 고르게 할 수 있음",
    "2.0.9: 봇별 아이템 표에서 여러 아이템의 무게를 한꺼번에 바꿈",
    "2.0.9: 60발 이상 탄창이 낮은 티어 PMC에게 나오던 것과 T1~T3 USEC가 거의 PACA만 입던 것 고침",
    "2.0.9: 저격 스캐브 인원의 최소와 최대가 같으면 확률 100%에서도 안 나오던 것 고침",
    "2.0.9: 협동에서 한 사람만 블랙아웃 랩이나 좀비판으로 들어가던 것 고침(실제 협동 판에서는 아직 확인 못 함)",
    "2.0.8: 레이드 중에 오는 PMC를 플레이어 시작 지점에서만 나오게 할 수 있음",
    "2.0.8: AppleTree에서 부품을 사진의 X로 바로 빼고, 다른 세트의 총과 장비를 후보로 가져옴",
    "2.0.7: 봇 진영 14개가 서로 적인지, 중립인지, 아군인지 직접 정함"
  ],
  "en": [
    "2.0.9: AppleTree: keep the gun you chose and let Gravity vary the attachments for each bot",
    "2.0.9: change the weights of several items at once in the per-bot tables",
    "2.0.9: magazines of 60 rounds or more no longer reach low-tier PMCs, and T1–T3 USEC wear more than the PACA",
    "2.0.9: sniper scavs spawn again when their min and max counts are the same",
    "2.0.9: a co-op group now gets the same Blackout Lab or zombie raid (not yet tried in a real co-op raid)",
    "2.0.8: PMCs that arrive mid-raid can be limited to player spawn points",
    "2.0.8: in AppleTree, remove parts with the X on their picture and take guns and gear from other sets as choices",
    "2.0.7: decide whether each of 14 bot sides is an enemy, neutral or a friend"
  ],
  "note": {
    "ko": "서버와 게임 쪽 파일을 함께 바꿔 주세요.",
    "en": "Update the server and game files together."
  }
},
{
  "n": "Dynamic Maps",
  "from": "2.0.1",
  "ver": "2.1.0",
  "date": "2026-12-29",
  "ko": [
    "새 맵 End of the Line 지도를 층과 구역별로 넣음",
    "새 맵의 탈출구, 다른 맵으로 가는 곳, 잠긴 문, 전원 스위치 표시",
    "새 맵에서는 층마다 지도가 화면에 맞게 고정되고 내 표시만 움직임"
  ],
  "en": [
    "A map for the new map End of the Line, split by floor and area",
    "Shows its exits, transits, locked doors and power switches",
    "On the new map each floor stays fitted to the screen and only your marker moves"
  ],
  "note": {
    "ko": "새 맵 모드(Season Backport)를 쓰지 않으면 2.0.1과 같습니다.",
    "en": "Without the new map mod (Season Backport), this is the same as 2.0.1."
  }
},
{
  "n": "Raid Armor Repair",
  "from": "2.0.0",
  "ver": "2.0.1",
  "date": "2026-12-29",
  "ko": [
    "수리하면서 걷거나 다른 키를 누르면 수리가 끊기던 것 고침. \"느리게 걷기\"와 \"제한 없음\" 설정이 제대로 됨",
    "야전 수리 키트가 일부 주머니의 특수 칸에 들어가지 않던 것 고침"
  ],
  "en": [
    "Walking or pressing another key no longer cancels the repair. The slow walk and no limit settings now work",
    "The field repair kit now fits the special slots of every pocket type"
  ]
},
{
  "n": "Ali Baba's Treasure",
  "from": "2.0.0",
  "ver": "2.0.1",
  "date": "2026-12-29",
  "ko": [
    "이 모드의 출입증으로는 연구소와 미궁에 들어갈 수 없던 것 고침"
  ],
  "en": [
    "The passes from this mod now let you into The Lab and The Labyrinth"
  ]
},
{
  "n": "SJ-0 «Nocturne» (Custom Injector Mods)",
  "from": "2.0.0",
  "ver": "2.0.1",
  "date": "2026-12-29",
  "ko": [
    "\"받는 피해 감소\"와 \"중량 한계 증가\"가 맞자마자 사라지던 것 고침",
    "F12에서 효과를 바꾸면 아이템 정보 창에도 바로 나옴"
  ],
  "en": [
    "Damage reduction and the weight limit bonus no longer wear off the moment you inject",
    "The item details window now follows the effects you change in F12"
  ],
  "note": {
    "ko": "중량 한계 값은 퍼센트입니다(15 = 15%).",
    "en": "The weight limit value is a percentage (15 = 15%)."
  }
},
{
  "n": "장비 강화 (Gear Enhance)",
  "from": "2.0.1",
  "ver": "2.0.2",
  "date": "2026-12-29",
  "ko": [
    "은신처에 처음 들어가 맨손일 때 게임 오류가 나던 것 고침. 강화 기록은 그대로 이어짐"
  ],
  "en": [
    "Fixed a game error when you first entered the hideout with empty hands. Your enhancement records carry over"
  ]
},
{
  "n": "Painter",
  "from": "3.0.0",
  "ver": "3.0.1",
  "date": "2026-12-29",
  "ko": [
    "안쪽이 비어 보이던 조준경 2개의 모양 고침",
    "손전등·레이저 14개의 모양 파일을 5.0에 맞춤"
  ],
  "en": [
    "Fixed two scopes that looked hollow inside",
    "Rebuilt 14 flashlight and laser models for 5.0"
  ]
},
{
  "n": "K2-Project-Original",
  "from": "2.0.0",
  "ver": "2.0.1",
  "date": "2026-12-29",
  "ko": [
    "K201 유탄발사기의 아이콘이 세로로 서서 나오던 것 고침. 총의 성능은 그대로"
  ],
  "en": [
    "The K201 grenade launcher icon no longer stands upright. Stats are unchanged"
  ]
},
{
  "n": "HollywoodFX",
  "from": "4.0.0",
  "ver": "4.0.1",
  "date": "2026-12-29",
  "ko": [
    "레이드를 거듭할수록 메모리가 쌓이던 것 고침",
    "레이드가 끝나고 메뉴로 돌아올 때 나던 효과 오류 고침"
  ],
  "en": [
    "Memory no longer builds up from raid to raid",
    "Fixed an effects error on the way back to the menu after a raid"
  ]
},
{
  "n": "HollywoodGraphics",
  "from": "4.0.0",
  "ver": "4.0.1",
  "date": "2026-12-29",
  "ko": [
    "가장 가벼운 묶음을 썼다가 다른 묶음으로 바꾸면 빛 번짐이 지나치게 커지던 것 고침"
  ],
  "en": [
    "Bloom no longer gets far too strong after you switch from the lightest preset to another one"
  ]
},
{
  "n": "Show Me The Money",
  "from": "3.0.0",
  "ver": "3.0.1",
  "date": "2026-12-29",
  "ko": [
    "상인 시세가 레이드를 거듭할수록 메모리에 쌓이던 것 고침"
  ],
  "en": [
    "Trader prices no longer build up in memory from raid to raid"
  ],
  "note": {
    "ko": "Quick Sell을 같이 쓰시면 둘 다 3.0.1로 바꿔 주세요.",
    "en": "If you use Quick Sell, update both to 3.0.1."
  }
},
{
  "n": "Show Me The Money: Quick Sell",
  "from": "3.0.0",
  "ver": "3.0.1",
  "date": "2026-12-29",
  "ko": [
    "Show Me The Money 3.0.1과 함께 켜지게 함. 기능은 3.0.0과 같음"
  ],
  "en": [
    "Now loads with Show Me The Money 3.0.1. Features are the same as 3.0.0"
  ],
  "note": {
    "ko": "3.0.0은 Show Me The Money 3.0.1과 함께 켜지지 않습니다. 둘 다 바꿔 주세요.",
    "en": "Version 3.0.0 does not load with Show Me The Money 3.0.1. Update both."
  }
},
{
  "n": "Reach Extender",
  "from": "2.0.0",
  "ver": "2.0.1",
  "date": "2026-12-29",
  "ko": [
    "거리를 확인하는 표시 공이 설정을 꺼도 화면에 남던 것 고침"
  ],
  "en": [
    "The marker ball that shows your reach no longer stays on screen after you turn it off"
  ]
},
{
  "n": "Transmog",
  "from": "2.0.0",
  "ver": "2.0.1",
  "date": "2026-12-29",
  "ko": [
    "상인 거래 화면의 작은 캐릭터 그림에도 바꾼 모습이 나옴"
  ],
  "en": [
    "The small character picture on the trader screen now shows your changed look too"
  ]
},
{
  "n": "나랏말싸미 (Nalasmalssami)",
  "from": "2.0.0",
  "ver": "2.0.1",
  "date": "2026-12-29",
  "ko": [
    "태그 글자 모양을 \"테두리\"에서 \"깔끔하게\"로 되돌려도 바뀌지 않던 것 고침",
    "밝은 색 태그에서 검은 글씨가 뭉쳐 보이던 것 고침"
  ],
  "en": [
    "Switching the tag text style from Outline back to Clean now takes effect",
    "Black text on bright tags no longer looks smudged"
  ]
},
{
  "n": "Interactable Exfils API",
  "from": "3.0.0",
  "ver": "3.0.1",
  "date": "2026-12-29",
  "ko": [
    "5.0에서 이름이 바뀐 인터체인지 안전실 탈출구를 알아보지 못하던 것 고침. 이 탈출구는 게임 원래 방식대로 열림"
  ],
  "en": [
    "The Interchange safe room exit was renamed in 5.0 and the mod did not recognise it. It now works the way the game intends"
  ],
  "back": true
}
];
window.DELETED = [
{
  "n": "Classic Movement",
  "a": "TheBoogle",
  "ours": "Classic Movement 2.0.0",
  "official": "2.0.0",
  "url": "https://sp-mod.com/mod/1860/classic-movement",
  "date": "2026-12-29",
  "what": {
    "ko": "관성이 없던 예전 타르코프 움직임으로 되돌리는 모드입니다.",
    "en": "Brings back the old Tarkov movement without inertia."
  },
  "paths": [
    "BepInEx/plugins/ClassicMovement",
    "SPT_Runtime/user/mods/ClassicMovementServer"
  ]
},
{
  "n": "Kaeno Trader Scrolling",
  "a": "Kaeno · CWX · DrakiaXYZ",
  "ours": "Kaeno Trader Scrolling 4.0.0",
  "official": "4.2.0",
  "url": "https://sp-mod.com/mod/1089/kaeno-traderscrolling",
  "date": "2026-12-29",
  "what": {
    "ko": "상인이 많을 때 상인 목록을 휠로 굴려 보는 모드입니다.",
    "en": "Lets you scroll the trader list when you have many traders."
  },
  "paths": [
    "BepInEx/plugins/Kaeno-TraderScrolling"
  ]
},
{
  "n": "Search Open Containers",
  "a": "DrakiaXYZ",
  "ours": "Search Open Containers 1.5.0",
  "official": "1.6.0",
  "url": "https://sp-mod.com/mod/934/search-open-containers",
  "date": "2026-12-29",
  "what": {
    "ko": "이미 열려 있는 상자에 \"수색\" 메뉴를 넣는 모드입니다.",
    "en": "Adds a Search option to containers that are already open."
  },
  "paths": [
    "BepInEx/plugins/DrakiaXYZ-SearchOpenContainers"
  ]
},
{
  "n": "Quick Move To Containers",
  "a": "DrakiaXYZ",
  "ours": "Quick Move To Container 1.5.0",
  "official": "1.6.0",
  "url": "https://sp-mod.com/mod/1341/quick-move-to-containers",
  "date": "2026-12-29",
  "what": {
    "ko": "Ctrl+클릭한 물건을 열어 둔 상자 창으로 바로 옮기는 모드입니다.",
    "en": "Ctrl+click moves items into the container window you have open."
  },
  "paths": [
    "BepInEx/plugins/DrakiaXYZ-QuickMoveToContainer"
  ]
},
{
  "n": "Magazine Check Interrupt",
  "a": "ozen-m",
  "ours": "Magazine Check Interrupt 2.0.0",
  "official": "2.0.0",
  "url": "https://sp-mod.com/mod/2643/magazine-check-interrupt",
  "date": "2026-12-29",
  "what": {
    "ko": "탄창을 확인하는 도중에 바로 재장전으로 넘어가는 모드입니다.",
    "en": "Go straight from a magazine check into a reload."
  },
  "paths": [
    "BepInEx/plugins/ozen.MagCheckInterrupt"
  ]
},
{
  "n": "Healing Autocancel",
  "a": "DeltaTwozero",
  "ours": "Healing Auto Cancel 1.1.0",
  "official": "1.6.0",
  "url": "https://sp-mod.com/mod/1274/healing-autocancel",
  "date": "2026-12-29",
  "what": {
    "ko": "부위가 다 나으면 남은 치료 동작을 바로 끝내는 모드입니다.",
    "en": "Ends the healing animation as soon as the body part is full."
  },
  "paths": [
    "BepInEx/plugins/HealingAutoCancel"
  ]
},
{
  "n": "Headshot Damage Redirection",
  "a": "Solarint · AntiGravPilot",
  "ours": "Headshot Damage Redirect 1.8.0",
  "official": "1.10.0",
  "url": "https://sp-mod.com/mod/2953/headshot-damage-redirection",
  "date": "2026-12-29",
  "what": {
    "ko": "머리나 가슴에 맞은 피해를 다른 부위로 나눠 한 방에 죽는 일을 줄이는 모드입니다.",
    "en": "Spreads head and chest damage to other body parts so you are not killed in one hit."
  },
  "paths": [
    "BepInEx/plugins/AntiGravPilot.HeadShotRedirect"
  ]
},
{
  "n": "Hephaestus",
  "a": "alexkarpen (Alexandros)",
  "ours": "Hephaestus 2.0.0",
  "official": "3.0.0",
  "url": "https://sp-mod.com/mod/650/hephaestus",
  "date": "2026-12-29",
  "what": {
    "ko": "내가 저장한 무기 프리셋을 그대로 조립된 총으로 파는 상인을 추가합니다.",
    "en": "Adds a trader that sells your saved weapon presets as built guns."
  },
  "paths": [
    "BepInEx/plugins/HephaestusClient.dll",
    "SPT_Runtime/user/mods/Hephaestus"
  ],
  "repo": "Hephaestus-zzap--bootleg-",
  "dl4": "v1.2.0"
},
{
  "n": "Loot Radius",
  "a": "DrakiaXYZ",
  "ours": "Loot Radius 2.0.0",
  "official": "1.6.0",
  "url": "https://sp-mod.com/mod/1349/loot-radius",
  "date": "2026-12-29",
  "what": {
    "ko": "주변에 떨어진 아이템을 한 화면에 모아 보여 주고 바로 줍게 하는 모드입니다.",
    "en": "Lists nearby loose loot in one panel so you can grab it."
  },
  "paths": [
    "BepInEx/plugins/DrakiaXYZ-LootRadius.dll"
  ],
  "repo": "SPT-LootRadius-zzap--Bootleg-",
  "dl4": "4.1"
},
{
  "n": "Modding Stats Helper",
  "a": "warawanaidene · Soulztorm",
  "ours": "Modding Stats Helper 2.0.0",
  "official": "2.0.0",
  "url": "https://sp-mod.com/mod/1300/modding-stats-helper-by-wara",
  "date": "2026-12-29",
  "what": {
    "ko": "무기 개조 화면에서 부착물을 바꾸면 성능이 얼마나 바뀌는지 비교해 보여 주는 모드입니다.",
    "en": "Compares stat changes when swapping attachments in the modding screen."
  },
  "paths": [
    "BepInEx/plugins/Wara-ModdingStatsHelper.dll"
  ],
  "repo": "Wara-ModdingStatsHelper-zzap--Bootleg-",
  "dl4": "4.1"
},
{
  "n": "Add Missing Quest Weapon Requirements",
  "a": "theGuiltyMan",
  "ours": "Add Missing Quest Weapon Requirements 4.0.0",
  "official": "4.0.0",
  "url": "https://sp-mod.com/mod/1503/add-missing-quest-weapon-requirements",
  "date": "2026-12-29",
  "what": {
    "ko": "'○○ 무기로 처치' 같은 퀘스트에 빠진 같은 종류 무기·모드 무기를 인정해 주는 모드입니다.",
    "en": "Adds missing same-type and modded weapons to weapon-specific quests."
  },
  "paths": [
    "SPT_Runtime/user/mods/AddMissingQuestRequirements"
  ],
  "repo": "SPT-Add-Missing-Quest-Weapon-Requirements-zzap--Bootleg-",
  "dl4": "4.1"
},
{
  "n": "Munitions Expert - Reloaded",
  "a": "IcyClawz",
  "ours": "Munitions Expert 2.0.1",
  "official": "4.1.0",
  "url": "https://sp-mod.com/mod/3006/munitions-expert-reloaded",
  "date": "2026-12-29",
  "what": {
    "ko": "탄약의 관통력·데미지 등을 아이콘과 설명에 보여 주는 모드입니다.",
    "en": "Shows ammo penetration, damage and more on icons and tooltips."
  },
  "note": {
    "ko": "원작을 다른 분(liquidwarp)이 이어받아 낸 판입니다. 같이 나누던 작은 모드 5개도 함께 뺐고, 이 5개는 공식 5.0판이 없습니다.",
    "en": "Continued by liquidwarp from the original. The five small mods I shared with it are removed too, and those five have no official 5.0 release."
  },
  "paths": [
    "BepInEx/plugins/IcyClawz.MunitionsExpert.dll"
  ],
  "repo": "Munitions-Expert-zzap--Bootleg-",
  "dl4": "4.1"
},
{
  "n": "Geko's Better Progression",
  "a": "DrunkGeko (marbL-)",
  "ours": "Geko's Better Progression 4.1",
  "official": "3.1.1",
  "url": "https://sp-mod.com/mod/2088/gekos-better-progression",
  "note": {
    "ko": "저는 SPT 4.1판만 올렸습니다. SPT 5.0에서는 공식판을 쓰시면 됩니다.",
    "en": "I only shared a build for SPT 4.1. On SPT 5.0, use the official one."
  },
  "paths": [
    "BepInEx/plugins/gekos_api",
    "SPT_Runtime/user/mods/Gekos_BetterProgression"
  ],
  "date": "2026-12-29",
  "what": {
    "ko": "스킬·상인·퀘스트 보상 등 성장 속도와 균형을 다시 짜는 모드입니다.",
    "en": "Rebalances progression: skills, traders, quest rewards."
  },
  "repo": "Gekos_BetterProgressionCombied-zzap--Bootleg-"
},
{
  "n": "AutoCompat Framework",
  "a": "Solid-Rhoads",
  "ours": "AutoCompat Framework 2.0.0",
  "official": "",
  "note": {
    "ko": "공식 5.0판은 없습니다. 제 판을 더 고치거나 나누지 않기로 해서 뺐습니다.",
    "en": "There is no official 5.0 release. I stopped updating and sharing my build."
  },
  "paths": [
    "SPT_Runtime/user/mods/AutoCompatFramework"
  ],
  "date": "2026-12-29",
  "what": {
    "ko": "모드 무기·부품·탄약끼리 서로 꽂히도록 서버가 켜질 때 자동으로 맞춰 주는 모드입니다.",
    "en": "At server start, makes modded guns, parts and ammo fit each other automatically."
  },
  "repo": "AutoCompat-Framework-zzap--Bootleg-"
}
];
window.MODS = [
{
  "site": {
    "main": "https://danyhappy564-cmyk.github.io/SAIN-zzap--Bootleg-/",
    "arca": "https://danyhappy564-cmyk.github.io/SAIN-zzap--Bootleg-/arca/"
  },
  "n": "SAIN (zzap)",
  "a": "Solarint · ArchangelWTF",
  "side": "cs",
  "s": "2026-08-18",
  "docsEn": true,
  "v": "game",
  "repo": "SAIN-zzap--Bootleg-",
  "orig": "https://github.com/Solarint/SAIN",
  "what": {
    "ko": "봇(AI)의 생각과 움직임을 통째로 바꾸는 모드입니다.",
    "en": "Replaces how bots (AI) think and move."
  },
  "plus": {
    "ko": [
      "봇이 문 앞에서 끼거나 제자리걸음하던 버그를 여러 차례 고침",
      "기울이기·스텝·방 진입·코너 추격·분대 협공 같은 '고인물' 전술 행동 추가",
      "봇끼리 맵을 돌며 자동으로 싸우게 하고 결과를 분석하는 시험장(시뮬레이션)으로 이상 행동을 찾아 고침",
      "게임 안 설정(F6)과 웹 설정 화면을 한국어로, 바로 쓰는 zzap 프리셋(난이도별) 포함",
      "블랙 디비전·RUAF 같은 다른 모드 봇도 SAIN으로 싸우게 함"
    ],
    "en": [
      "Fixed bots getting stuck at doors or walking in place, several times over",
      "Added veteran-style tactics: leaning, strafing, room entry, corner chasing, squad flanking",
      "Built an automated bot-vs-bot test lab that runs maps and flags odd behaviour, then fixed what it found",
      "In-game (F6) and web settings in Korean, with ready-made zzap presets per difficulty",
      "Bots from other mods (Black Division, RUAF, etc.) now fight with SAIN too"
    ]
  },
  "tl": [
    [
      "2026-08-18",
      "문 끼임 수정 1차(Door FIX 1) — 봇이 문 앞에서 끼던 문제",
      "Door FIX 1 — bots getting stuck at doors"
    ],
    [
      "2026-08-29",
      "문 끼임 수정 2차",
      "Door FIX 2"
    ],
    [
      "2026-09-11",
      "fix3~fix7(9/24까지) — SPT 4.1에 맞추고 문·이동 수정을 이어서 배포",
      "fix3–fix7 (to 9/24) — adapted to SPT 4.1, more door and movement fixes"
    ],
    [
      "2026-09-29",
      "Remake1 — 상황을 보고 판단하는 전투 AI(보이는 적·안 보이는 적·재장전·치료 시점), 기울이기 연타, 방 진입, 코너 추격, 후퇴할 때 고개 숙이기, F6 설정 한국어화",
      "Remake1 — situational combat AI (seen/unseen enemies, reload and heal timing), lean spam, room entry, corner chase, ducking on retreat, Korean F6 settings"
    ],
    [
      "2026-09-30",
      "Remake2 — 서서 죽는 시체 원인 수정, 지난 레이드가 메모리에 남던 누수 수정",
      "Remake2 — fixed corpses dying standing, fixed last raid staying in memory"
    ],
    [
      "2026-10-01",
      "Remake3 — 난이도별 프리셋 5종",
      "Remake3 — five difficulty presets"
    ],
    [
      "2026-10-02",
      "Remake4 — 방 안에 숨은 적에게 수류탄·페이크, 문·코너 흔들기 피킹",
      "Remake4 — grenades and fakes against campers in rooms, door/corner peeking"
    ],
    [
      "2026-10-04",
      "Remix4.1 — 플레이어가 발로 차면 잠긴 문까지 바로 열리던 문제 수정",
      "Remix4.1 — kicking no longer opens locked doors instantly"
    ],
    [
      "2026-10-06",
      "Remix4.2 — 1시간 점검 판 통과 후 작은 수정",
      "Remix4.2 — small fixes after a one-hour check raid"
    ],
    [
      "2026-10-12",
      "Remake5 — 시뮬레이션 시험장 추가, 소리·발소리 반응, 교전 중 피킹 3종, 분대 협동(제압·측면·후방), 주운 총 장전 안 되던 문제",
      "Remake5 — simulation lab, reactions to sound and footsteps, three combat peeks, squad suppress/flank/rear, picked-up guns can be reloaded"
    ],
    [
      "2026-10-14",
      "Remix5.1 — 봇이 문을 몸으로 밀고 들어가기(문 박치기)를 SAIN 기능으로, 박치기 뒤 문에 끼던 문제, 연구소 미닫이문",
      "Remix5.1 — bot door-breaching built into SAIN, stuck-after-breach fixes, Labs sliding doors"
    ],
    [
      "2026-10-18",
      "Remake6 — 게임 안 F6 빠른 설정과 웹 설정 화면 새로 만듦",
      "Remake6 — new F6 quick settings and web settings pages"
    ],
    [
      "2026-10-20",
      "Remix6.1 — 전투 뒤 멍하니 서 있는 시간 줄임, 레이저·손전등 켜고 끄기, 원본 SAIN 설정 무시 버그 수정",
      "Remix6.1 — less idle standing after fights, laser/light toggling, fixed original SAIN settings being ignored"
    ],
    [
      "2026-10-24",
      "Remake7 — 블랙 디비전·RUAF·UNTAR 등 모드 봇 SAIN 지원, 봇 종류별 난이도·AI 고르기",
      "Remake7 — SAIN for modded bots (Black Division, RUAF, UNTAR), per-bot-type difficulty and AI choice"
    ],
    [
      "2026-10-31",
      "Remix7.1 — 열린 문짝을 돌아서 지나감, 문틀을 엄폐로 안 씀, 분대 수색 중 통째로 서 있던 문제",
      "Remix7.1 — bots walk around open door leaves, no cover behind door frames, squads no longer freeze while searching"
    ],
    [
      "2026-11-02",
      "Remix7.2 — 레이드가 끝난 뒤 메뉴에서 지난 레이드 메모리가 남던 것 수정",
      "Remix7.2 — memory from the last raid no longer kept in the menu"
    ],
    [
      "2026-11-03",
      "Remix7.3 — 봇 설정 화면 개편(여러 봇 한꺼번에 고르기)",
      "Remix7.3 — bot settings rework (select several bots at once)"
    ],
    [
      "2026-11-04",
      "Remix7.4 — 설정 화면 정리",
      "Remix7.4 — settings screen cleanup"
    ],
    [
      "2026-11-07",
      "Remix7.5 — 스머글러가 총 맞아도 반격 안 하던 문제, 좀비 태길라를 SAIN으로",
      "Remix7.5 — Smuggler fights back when shot, infected Tagilla uses SAIN"
    ],
    [
      "2026-11-07",
      "Remix7.6 — 대사 설정이 실제로 적용되게, 분대 대사 기본 끔, 봇 종류별 수류탄 설정, 내 설정 슬롯 표시 정리",
      "Remix7.6 — voice-line settings actually apply, squad callouts off by default, per-bot grenade settings, clearer custom slots"
    ],
    [
      "2026-11-30",
      "Remake8 — 분대가 건물 출구를 지키는 포위, 같은 자리 반복 피킹 노리기, 보스 호위 경계, 재장전 판단 고침, SAIN 결함 13개 고침",
      "Remake8 — squads guard building exits, wait on repeat peekers, wary of boss guards, smarter reloads, 13 SAIN defects fixed"
    ],
    [
      "2026-12-02",
      "Remake8.1 — Advanced Movement가 있으면 봇도 슬라이딩·다이빙",
      "Remake8.1 — bots slide and dive if Advanced Movement is installed"
    ],
    [
      "2026-12-04",
      "Remake8.2 — 불리하면 후퇴, 교전 피하기, 멀리서 맞으면 엄폐 먼저, 실내에선 볼트액션 대신 돌격소총",
      "Remake8.2 — bots fall back when losing, avoid some fights, take cover when hit from afar, swap bolt-actions for rifles indoors"
    ],
    [
      "2026-12-23",
      "Rebuild 1.0.0 — SPT 5.0에서 쓰는 판 공개. 게임 기본 팩션 지원과 안 먹던 설정·시야·치료·문 고침",
      "Rebuild 1.0.0 — SPT 5.0 build released. support for the game's own factions, and fixes for dead settings, vision, healing and doors"
    ],
    [
      "2026-12-24",
      "Rebuild 1.0.1 — USEC와 BEAR가 다시 싸움, 건물 포위·장전·단발 사격 고침",
      "Rebuild 1.0.1 — USEC and BEAR fight again; sieges, reloading and single shots fixed"
    ],
    [
      "2026-12-25",
      "Rebuild 1.0.2 — 좀비 전용 공장·연구소의 맵별 설정, 늦게 온 분대원을 쏘던 PMC 고침",
      "Rebuild 1.0.2 — per-map settings on zombie Factory and Labs, PMCs no longer shoot late squadmates"
    ],
    [
      "2026-12-26",
      "Rebuild 1.1.0 — F6와 웹 설정 화면을 새로 만듦, 봇 헤드샷이 다시 통함, 5.0에서 쉬던 코드 되살림",
      "Rebuild 1.1.0 — new F6 and web settings, bot headshots count again, code idle on 5.0 works again"
    ],
    [
      "2026-12-26",
      "Rebuild 1.1.1 — Fika(멀티)에서 부활과 문 부수기 고침",
      "Rebuild 1.1.1 — revive and door ram fixes for Fika (co-op)"
    ],
    [
      "2026-12-27",
      "Rebuild 1.1.2 — PMC가 스캐브를 다시 공격함, 탄창 없는 총을 들고 멈칫하던 봇 고침",
      "Rebuild 1.1.2 — PMCs attack scavs again, bots with no magazine can reload"
    ],
    [
      "2026-12-28",
      "Rebuild 1.1.3 — 봇 진영끼리의 적대 관계를 직접 정함, 새 행동 여러 개, 은신처 야투경 고침",
      "Rebuild 1.1.3 — decide which bot sides fight each other, new bot behaviour, night vision in the hideout fixed"
    ],
    [
      "2026-12-29",
      "Rebuild 1.1.4 — 새 맵 End of the Line 지원",
      "Rebuild 1.1.4 — Support for the new map End of the Line"
    ],
    [
      "2026-12-30",
      "Rebuild 1.1.5 — SAIN이 맡지 않는 봇(저격 스캐브, 즈랴치 등)도 총소리를 들음",
      "Rebuild 1.1.5 — bots that SAIN does not control (sniper scavs, Zryachiy and others) hear gunshots again"
    ],
    [
      "2027-01-02",
      "Rebuild 1.2.0 — 분대원 엄호, 엄폐 지키기, 사격과 시야 계산 고침",
      "Rebuild 1.2.0 — bots cover squadmates and hold their cover, shooting and sight fixes"
    ]
  ],
  "kind": "v",
  "lang": "both",
  "v5": {
    "st": "yes",
    "ver": "Rebuild 1.2.0",
    "ko": "분대원 엄호, 엄폐 지키기, 사격과 시야 계산 고침",
    "en": "Bots cover squadmates and hold their cover, shooting and sight fixes",
    "items": {
      "ko": [
        "분대원이 재장전하거나 치료하는 동안 옆의 봇이 엄호함",
        "재장전이나 치료를 시작해도 쓰던 엄폐물을 버리지 않음",
        "PMC가 50m 밖의 적과 쏠 때 옆으로 자리를 옮김(설정에서 끌 수 있음)",
        "팔을 다치면 조준이 느려지고, 손전등 눈부심은 멀수록 약해짐",
        "은신처에 들렀다 레이드에 들어가면 봇을 두 번씩 계산하던 것 고침",
        "저격 스캐브, 즈랴치와 부하, 직접 바닐라로 둔 봇이 총소리를 전혀 듣지 못하던 것 고침",
        "새 맵 End of the Line을 연구소 같은 실내 맵으로 읽어 교전 거리와 움직임을 맞춤",
        "새 보스 포보디르와 부하, 환영은 새 맵 모드가 만든 싸움을 그대로 둠",
        "적대 관계 화면(웹): 봇 진영 14개가 서로 적인지, 중립인지, 아군인지를 고정하거나 퍼센트로 정함",
        "새 행동: 아군이 총구 앞을 막으면 옆으로 비켜 쏨, 멀리서 사라진 적은 잊음, 크게 다치면 싸움에서 빠지기도 함",
        "어두운 곳에 선 상대는 봇이 알아채는 데 최대 35% 더 걸림(기본 켜짐)",
        "은신처에서 야투경이 켜지지 않던 것 고침",
        "바로 앞에 붙어 선 분대원을 쏘던 것과 수류탄 앞에서 갔다 섰다 하던 것 고침"
      ],
      "en": [
        "Bots cover a squadmate who is reloading or healing",
        "Starting a reload or a heal no longer makes a bot leave its cover",
        "PMCs step sideways when trading shots beyond 50 m (you can turn it off)",
        "A wounded arm slows a bot's aim, and flashlight glare fades with distance",
        "Visiting the hideout before a raid no longer makes every bot run twice per frame",
        "Sniper scavs, Zryachiy and his guards, and bots you set to vanilla never heard a gunshot. Fixed",
        "bots read the new map End of the Line as an indoor map like The Lab, so fighting range and movement fit it",
        "the new boss Povodyr, his guards and phantoms keep the fight made by the new map mod",
        "\"Who fights whom\" web page: set each of 14 bot sides as enemy, neutral or friend, fixed or as a percentage",
        "New behaviour: bots sidestep a squadmate in the line of fire, forget far enemies who vanish, and may break off a fight when badly hurt",
        "Bots take up to 35% longer to notice someone standing in the dark (on by default)",
        "Night vision works in the hideout again",
        "Bots no longer shoot a squadmate right at their muzzle, or run to and fro in front of a grenade"
      ]
    },
    "date": "2027-01-02",
    "known": {
      "ko": [
        "기본 zzap 프리셋은 어두운 곳의 적을 전보다 조금 빨리 알아챕니다.",
        "저격 스캐브가 근처 총소리에 반응할 수 있으므로 전보다 조심하셔야 합니다.",
        "공식 BigBrain 2.0.0을 따로 설치해야 합니다(이제 같이 넣지 않음). Fums의 Pathing Fixes도 권장합니다. 1.0.0을 쓰던 폴더라면 DrakiaXYZ-BigBrain·DrakiaXYZ-Waypoints 폴더를 먼저 지워 주세요.",
        "봇이 전보다 조금 빨리 쏩니다. 어렵게 느껴지시면 zzap 보통이나 쉬움 프리셋을 써 보십시오."
      ],
      "en": [
        "The default zzap preset notices enemies in the dark a little sooner than before.",
        "Sniper scavs can now react to shots nearby, so be more careful around them.",
        "Install the official BigBrain 2.0.0 yourself (no longer included). Pathing Fixes by Fums is recommended. Coming from 1.0.0, first delete the DrakiaXYZ-BigBrain and DrakiaXYZ-Waypoints folders.",
        "Bots shoot a little sooner than before. If that feels too hard, try the zzap normal or easy preset."
      ]
    },
    "dl": "rebuild1.2.0",
    "with": [
      {
        "u": "https://sp-mod.com/mod/902/bigbrain",
        "ko": "BigBrain (필수)",
        "en": "BigBrain (required)"
      },
      {
        "u": "https://github.com/MrFums/PathingFixes-SPT5/releases/latest",
        "ko": "Pathing Fixes · Fums (권장)",
        "en": "Pathing Fixes · Fums (recommended)"
      }
    ],
    "dl4": "remake8.2"
  }
},
{
  "n": "Manimal Icebreaker",
  "a": "Manimal (danauraborealis)",
  "side": "cs",
  "s": "2026-08-29",
  "docsEn": true,
  "v": "game",
  "repo": "ManimalIcebreaker-zzap--Bootleg-",
  "orig": "https://github.com/danauraborealis/ManimalIcebreaker",
  "pre": "https://sp-mod.com/mod/2866/manimals-icebreaker-backport",
  "what": {
    "ko": "쇄빙선 맵을 SPT에 넣는 모드의 수정판입니다. 원본 모드를 먼저 깔고 덮어씁니다.",
    "en": "A fixed build of the mod that adds the Icebreaker map. Install the original first, then overwrite."
  },
  "plus": {
    "ko": [
      "레이드 시작 때 수 초씩 멈추던 렉과 갑판 이동 때 끊김을 줄임",
      "엔진룸·헬리패드·최상갑판 봇이 너무 일찍, 너무 늦게, 또는 일부만 나오던 문제 수정",
      "퀘스트·대사 한국어",
      "레이드가 끝난 뒤 메모리가 남던 문제 수정"
    ],
    "en": [
      "Cut the multi-second freeze at raid start and stutter when moving between decks",
      "Fixed engine room, helipad and top-deck bots spawning too early, too late or only partly",
      "Korean quests and dialogue",
      "Fixed memory being kept after a raid ends"
    ]
  },
  "tl": [
    [
      "2026-08-29",
      "SPT 4.1용 작업 시작 — 레이드 시작 때 17.9초짜리 멈춤, 봇 스폰마다 끊김 등 성능 수정",
      "Started SPT 4.1 work — fixed a 17.9 s frame at raid start, stutter on each bot spawn, etc."
    ],
    [
      "2026-09-08",
      "엔진룸·헬리패드 스폰 시점 수정, 최상갑판 분대가 5명 중 1명만 나오던 문제",
      "Engine room/helipad spawn timing, top-deck squad spawning 1 of 5"
    ],
    [
      "2026-09-15",
      "봇이 선 채로 죽던 문제 수정, 원작 1.1.x 내용 합침",
      "Fixed bots dying standing up, merged original 1.1.x"
    ],
    [
      "2026-09-16",
      "한국어 퀘스트·대사",
      "Korean quests and dialogue"
    ],
    [
      "2026-09-20",
      "엔진룸·헬리패드 동시 스폰 재발, 웨지 조기 스폰, 최상갑판 보스 분대 안 나오던 문제 수정",
      "Fixed recurring engine-room/helipad double spawns, early Wedge spawns, missing top-deck boss squad"
    ],
    [
      "2026-11-02",
      "zzap v1 — 레이드 뒤 메모리 누수 수정, 덮어써도 방문 기록 유지",
      "zzap v1 — post-raid memory leak fixed, visit history kept on overwrite"
    ],
    [
      "2026-11-04",
      "zzap v2 — 엔진룸 매복조가 저절로 풀리는 시간 15분 → 30분",
      "zzap v2 — engine room ambush auto-release 15 → 30 min"
    ],
    [
      "2026-11-12",
      "zzap v3 — 원작 1.2.4 반영",
      "zzap v3 — updated to the original's 1.2.4"
    ]
  ],
  "kind": "v",
  "lang": "both",
  "v5": {
    "st": "map",
    "ko": "쇄빙선 맵은 SPT 5.0 게임에 이미 들어 있어 5.0판이 필요 없습니다.",
    "en": "The Icebreaker map is already part of the game in SPT 5.0, so no 5.0 build is needed."
  },
  "dlDiscord": true,
  "note": {
    "ko": "SPT 4.1용으로 마무리한 모드입니다. 더 고치지 않고, 파일은 디스코드에서 나눕니다.",
    "en": "Finished on SPT 4.1. No more updates. The files are shared on Discord."
  }
},
{
  "n": "HollywoodFX",
  "a": "SleepingPills",
  "side": "c",
  "s": "2026-08-30",
  "docsEn": true,
  "v": "game",
  "repo": "HollywoodFX-zzap--Bootleg-",
  "orig": "https://github.com/SleepingPills/HollywoodFX",
  "what": {
    "ko": "총구 화염·폭발·피 튀김 같은 효과를 영화처럼 화려하게 바꾸는 모드입니다.",
    "en": "Makes muzzle flash, explosions and blood effects more cinematic."
  },
  "plus": {
    "ko": [
      "SPT 4.1에서 바뀐 게임 내부 이름 20종을 새 이름으로 바꿈",
      "패치 하나가 실패하면 뒤의 18개가 같이 죽던 구조를 고쳐, 이제 그 하나만 꺼지고 로그에 이름이 남음",
      "죽어 가는 몸에 혈흔을 붙일 때 나던 오류 수정"
    ],
    "en": [
      "Renamed 20 game types changed in SPT 4.1",
      "One failing patch no longer takes down the 18 after it; only that one turns off and is named in the log",
      "Fixed an error when adding blood decals to a dying body"
    ]
  },
  "tl": [
    [
      "2026-08-30",
      "SPT 4.1 포팅 시작",
      "Started SPT 4.1 port"
    ],
    [
      "2026-09-07",
      "바뀐 이름 맞춤, 패치 하나가 나머지를 죽이던 문제 수정, 실제 레이드에서 25개 패치 적용 확인",
      "Renames matched, one patch no longer kills the rest, all 25 patches confirmed in a real raid"
    ],
    [
      "2026-09-15",
      "혈흔 오류 수정",
      "Blood decal error fixed"
    ],
    [
      "2026-12-23",
      "4.0.0 — SPT 5.0에서 쓰는 판 공개. 효과 파일을 5.0에 맞춤, 겹친 폭발 지워짐 고침",
      "4.0.0 — SPT 5.0 build released. Effect files converted for 5.0, overlapping explosions fixed"
    ],
    [
      "2026-12-29",
      "4.0.1 — 레이드마다 메모리가 쌓이던 것 고침(디스코드)",
      "4.0.1 — Memory no longer builds up from raid to raid (Discord)"
    ]
  ],
  "kind": "p",
  "lang": "en",
  "dlDiscord": true,
  "v5": {
    "st": "yes",
    "ver": "4.0.1",
    "ko": "레이드마다 메모리가 쌓이던 것 고침",
    "en": "Memory no longer builds up from raid to raid",
    "items": {
      "ko": [
        "레이드를 거듭할수록 메모리가 쌓이던 것 고침",
        "레이드가 끝나고 메뉴로 돌아올 때 나던 효과 오류 고침",
        "효과 파일을 5.0에 맞춤. 옛 파일은 5.0에서 효과가 보이지 않습니다.",
        "화면 흐림을 5.0의 새 초점 흐림으로 다시 만듦",
        "폭발이 겹칠 때 앞의 폭발이 지워지던 것 고침",
        "동작하지 않던 \"Ambient Effect Particle Lifetime\"과 \"Fireball Density\" 설정이 이제 적용됨",
        "이전 판의 설정 파일은 처음 한 번 기본값으로 되돌아갑니다."
      ],
      "en": [
        "Memory no longer builds up from raid to raid",
        "Fixed an effects error on the way back to the menu after a raid",
        "Effect files converted for SPT 5.0. The old files show nothing there.",
        "Screen blur rebuilt on the new depth of field in SPT 5.0.",
        "Fixed one explosion wiping out the previous one when they overlap.",
        "\"Ambient Effect Particle Lifetime\" and \"Fireball Density\" now work; before, they did nothing.",
        "A settings file from an older version is reset to defaults once."
      ]
    },
    "date": "2026-12-29",
    "known": {
      "ko": [
        "폭발·불꽃·피의 양 설정은 다음 레이드부터 적용됩니다."
      ],
      "en": [
        "Explosion, spark and blood amount settings apply from the next raid."
      ]
    }
  }
},
{
  "n": "HollywoodGraphics",
  "a": "SleepingPills",
  "side": "c",
  "s": "2026-08-30",
  "docsEn": true,
  "v": "game",
  "repo": "HollywoodGraphics-zzap--Bootleg-",
  "orig": "https://github.com/SleepingPills/HollywoodGraphics",
  "what": {
    "ko": "빛 번짐·그림자·모션 블러 등 화면 그래픽을 손보는 모드입니다.",
    "en": "Tunes screen graphics such as bloom, ambient shadows and motion blur."
  },
  "plus": {
    "ko": [
      "SPT 4.1용으로 이름 맞춤",
      "4.1에서 꺼져 있던 야간투시 그림자 보호 기능을 다시 살림",
      "커스텀 맵에서 모드 전체가 꺼지던 문제 수정"
    ],
    "en": [
      "Renamed for SPT 4.1",
      "Re-enabled the night-vision shadow guard that was dead in 4.1",
      "Fixed the whole mod shutting down on custom maps"
    ]
  },
  "tl": [
    [
      "2026-08-30",
      "SPT 4.1 포팅 시작",
      "Started SPT 4.1 port"
    ],
    [
      "2026-09-07",
      "이름 맞춤, 야간투시 보호 기능 복구, 레이드에서 패치 4개 적용 확인",
      "Renames, night-vision guard restored, 4 patches confirmed in a raid"
    ],
    [
      "2026-09-15",
      "커스텀 맵에서 모드가 꺼지던 문제 수정",
      "Fixed the mod dying on custom maps"
    ],
    [
      "2026-12-23",
      "4.0.0 — SPT 5.0에서 쓰는 판 공개. 5.0 그래픽 방식으로 다시 만듦, 맵별 값이 레이드 중에도 바로 적용",
      "4.0.0 — SPT 5.0 build released. Rebuilt for 5.0 rendering, per-map values apply mid-raid"
    ],
    [
      "2026-12-29",
      "4.0.1 — 지나치게 커지던 빛 번짐 고침(디스코드)",
      "4.0.1 — Bloom no longer gets far too strong (Discord)"
    ]
  ],
  "kind": "p",
  "lang": "en",
  "dlDiscord": true,
  "v5": {
    "st": "yes",
    "ver": "4.0.1",
    "ko": "지나치게 커지던 빛 번짐 고침",
    "en": "Bloom no longer gets far too strong",
    "items": {
      "ko": [
        "가장 가벼운 묶음을 썼다가 다른 묶음으로 바꾸면 빛 번짐이 지나치게 커지던 것 고침",
        "5.0의 새 그래픽 방식에 맞게 빛 번짐, 그늘, 모션 블러, 풀 거리, 등불 번짐을 다시 만듦",
        "쇄빙선과 블랙아웃 랩 맵 설정 추가",
        "맵별 값을 레이드 중에 바꿔도 바로 적용됨",
        "5.0에 없는 별 모양 플레어와 모션 블러 품질 설정은 뺌",
        "이전 판의 설정 파일은 처음 한 번 기본값으로 되돌아갑니다."
      ],
      "en": [
        "Bloom no longer gets far too strong after you switch from the lightest preset to another one",
        "Bloom, ambient occlusion, motion blur, grass distance and lamp glow rebuilt for the new rendering in SPT 5.0.",
        "Added map settings for the Icebreaker and the blackout Lab.",
        "Per-map values now apply right away, even during a raid.",
        "Removed the star flare and motion blur quality settings, which SPT 5.0 no longer has.",
        "A settings file from an older version is reset to defaults once."
      ]
    },
    "date": "2026-12-29"
  }
},
{
  "n": "Show Me The Money",
  "a": "SwiftXP",
  "side": "cs",
  "s": "2026-08-31",
  "docsEn": true,
  "v": "game",
  "repo": "spt-show-me-the-money-zzap--Bootleg-",
  "orig": "https://github.com/swiftxp-hub/spt-show-me-the-money",
  "what": {
    "ko": "아이템에 마우스를 올리면 가격과 가장 비싸게 사 주는 상인을 보여 주는 모드입니다.",
    "en": "Shows an item's price and the best trader to sell to in the tooltip."
  },
  "plus": {
    "ko": [
      "마우스를 올릴 때마다 가격을 처음부터 다시 계산하던 것을 줄여 렉 감소",
      "Quick Sell과 같이 쓰면 인벤토리 클릭이 전부 먹통이 되던 문제 수정",
      "퀵셀로 플리에 팔면 몇 초씩 기다리던 정산을 바로 처리",
      "SPT 4.1 포팅(다른 분의 4.1 판을 합치고 우리 수정 유지)"
    ],
    "en": [
      "Less lag: prices are no longer recalculated from scratch on every hover",
      "Fixed all inventory clicks breaking when used with Quick Sell",
      "Flea quick sales pay out immediately instead of after a wait",
      "SPT 4.1 port (merged another 4.1 port, kept our fixes)"
    ]
  },
  "tl": [
    [
      "2026-08-31",
      "성능 수정, Quick Sell 호환, 플리 즉시 정산",
      "Performance fix, Quick Sell compatibility, instant flea payout"
    ],
    [
      "2026-09-02",
      "레이드 밖 플리 처리 주기 단축",
      "Shorter out-of-raid flea check"
    ],
    [
      "2026-09-07",
      "SPT 4.1 포팅, 서버 모드가 설치 안 되던 문제 수정",
      "SPT 4.1 port, server mod now installs on build"
    ],
    [
      "2026-12-23",
      "3.0.0 — SPT 5.0에서 쓰는 판 공개. 가격 툴팁, 기능 그대로(Quick Sell도 3.0.0으로)",
      "3.0.0 — SPT 5.0 build released. Price tooltips, same features (update Quick Sell too)"
    ],
    [
      "2026-12-29",
      "3.0.1 — 상인 시세가 메모리에 쌓이던 것 고침(디스코드)",
      "3.0.1 — Trader prices no longer pile up in memory (Discord)"
    ]
  ],
  "kind": "v",
  "lang": "en",
  "v5": {
    "st": "yes",
    "ver": "3.0.1",
    "ko": "상인 시세가 메모리에 쌓이던 것 고침",
    "en": "Trader prices no longer pile up in memory",
    "items": {
      "ko": [
        "상인 시세가 레이드를 거듭할수록 메모리에 쌓이던 것 고침",
        "기능과 설정은 이전 판과 같습니다.",
        "클라와 서버를 zip 하나로 합침",
        "Quick Sell을 같이 쓰면 Quick Sell도 3.0.1로 바꾸십시오."
      ],
      "en": [
        "Trader prices no longer build up in memory from raid to raid",
        "Features and settings are the same as before.",
        "Client and server now come in one zip.",
        "If you use Quick Sell, update it to 3.0.1 as well."
      ]
    },
    "date": "2026-12-29",
    "known": {
      "ko": [
        "Quick Sell을 같이 쓰시면 둘 다 3.0.1로 바꿔 주세요."
      ],
      "en": [
        "If you use Quick Sell, update both to 3.0.1."
      ]
    }
  },
  "dlDiscord": true
},
{
  "n": "Show Me The Money: Quick Sell",
  "a": "SwiftXP",
  "side": "c",
  "s": "2026-08-31",
  "docsEn": true,
  "v": "game",
  "repo": "spt-show-me-the-money-quick-sell-zzap--Bootleg-",
  "orig": "https://github.com/swiftxp-hub/spt-show-me-the-money-quick-sell",
  "what": {
    "ko": "단축키+클릭으로 아이템을 상인이나 플리에 바로 파는 Show Me The Money 추가 기능입니다.",
    "en": "Show Me The Money add-on: sell items to traders or flea with a hotkey and a click."
  },
  "plus": {
    "ko": [
      "새로 받으면 빌드가 안 되던 경로 문제 정리",
      "버전이 1.0.0으로 잘못 보이던 것을 2.3.0으로 바로잡음"
    ],
    "en": [
      "Fixed paths that broke fresh builds",
      "Version now reports 2.3.0 instead of 1.0.0"
    ]
  },
  "tl": [
    [
      "2026-08-31",
      "빌드 정리, 버전 표기 수정",
      "Build cleanup, version fixed"
    ],
    [
      "2026-12-23",
      "3.0.0 — SPT 5.0에서 쓰는 판 공개. Q+클릭 바로 팔기, 기능 그대로",
      "3.0.0 — SPT 5.0 build released. Hold Q and click to sell, same features"
    ],
    [
      "2026-12-29",
      "3.0.1 — Show Me The Money 3.0.1과 함께 켜짐(디스코드)",
      "3.0.1 — Loads with Show Me The Money 3.0.1 (Discord)"
    ]
  ],
  "kind": "p",
  "lang": "en",
  "v5": {
    "st": "yes",
    "ver": "3.0.1",
    "ko": "Show Me The Money 3.0.1과 함께 켜짐",
    "en": "Loads with Show Me The Money 3.0.1",
    "items": {
      "ko": [
        "Show Me The Money 3.0.1과 함께 켜지게 함. 기능은 3.0.0과 같음",
        "기능과 설정은 이전 판과 같습니다.",
        "Show Me The Money 3.0.1이 필요합니다."
      ],
      "en": [
        "Now loads with Show Me The Money 3.0.1. Features are the same as 3.0.0",
        "Features and settings are the same as before.",
        "Requires Show Me The Money 3.0.1."
      ]
    },
    "date": "2026-12-29",
    "known": {
      "ko": [
        "3.0.0은 Show Me The Money 3.0.1과 함께 켜지지 않습니다. 둘 다 바꿔 주세요.",
        "확인 창 없이 바로 팔립니다."
      ],
      "en": [
        "Version 3.0.0 does not load with Show Me The Money 3.0.1. Update both.",
        "Items sell without a confirmation window."
      ]
    }
  },
  "dlDiscord": true
},
{
  "n": "Reach Extender",
  "a": "Mattdokn",
  "side": "c",
  "s": "2026-09-07",
  "docsEn": true,
  "v": "game",
  "repo": "ReachExtender-zzap--Bootleg-",
  "orig": "https://hub.sp-tarkov.com/files/file/1758-reach-extender/",
  "what": {
    "ko": "아이템을 줍거나 문을 여는 손 닿는 거리를 늘리는 모드입니다.",
    "en": "Extends how far you can reach to loot and interact."
  },
  "plus": {
    "ko": [
      "SPT 4.1용 이름 1개 바꿈, 빌드 설정 정리"
    ],
    "en": [
      "One rename for SPT 4.1, build setup cleaned up"
    ]
  },
  "tl": [
    [
      "2026-09-07",
      "SPT 4.1 포팅",
      "SPT 4.1 port"
    ],
    [
      "2026-12-23",
      "2.0.0 — SPT 5.0에서 쓰는 판 공개. 바꾼 거리가 레이드 중에도 바로 적용",
      "2.0.0 — SPT 5.0 build released. Distance changes apply mid-raid"
    ],
    [
      "2026-12-29",
      "2.0.1 — 화면에 남던 거리 표시 공 고침(디스코드)",
      "2.0.1 — The marker ball no longer stays on screen (Discord)"
    ]
  ],
  "kind": "p",
  "lang": "en",
  "v5": {
    "st": "yes",
    "ver": "2.0.1",
    "ko": "화면에 남던 거리 표시 공 고침",
    "en": "The marker ball no longer stays on screen",
    "items": {
      "ko": [
        "거리를 확인하는 표시 공이 설정을 꺼도 화면에 남던 것 고침",
        "레이드 중에 F12에서 바꾼 거리가 바로 적용됨",
        "기능과 설정은 이전 판과 같습니다."
      ],
      "en": [
        "The marker ball that shows your reach no longer stays on screen after you turn it off",
        "Distances changed in F12 now apply during the raid.",
        "Features and settings are the same as before."
      ]
    },
    "date": "2026-12-29"
  },
  "dlDiscord": true
},
{
  "n": "Skipper",
  "a": "Terkoiz",
  "side": "cs",
  "s": "2026-09-07",
  "docsEn": true,
  "v": "game",
  "repo": "SPT-Skipper-zzap--Bootleg-",
  "orig": "https://dev.sp-tarkov.com/Terkoiz/Skipper",
  "what": {
    "ko": "퀘스트 목표를 버튼 하나로 건너뛰는 모드입니다.",
    "en": "Skip a quest objective with one button."
  },
  "plus": {
    "ko": [
      "건너뛸 때 돈을 내게 함 — 정액 또는 퀘스트 보상 기준으로 자동 계산",
      "확인창에 얼마가 나가는지 먼저 보여 줌",
      "F12 설정과 게임 안 문구 한국어",
      "메인 스토리(기본 꺼짐)와 등대지기·BTR 조종수 임무도 건너뛸 수 있음"
    ],
    "en": [
      "Skipping now costs money — flat fee or priced from the quest's reward",
      "The confirm box shows the cost first",
      "Korean F12 settings and in-game text",
      "Also works for the main story (off by default) and for Lightkeeper and BTR Driver tasks"
    ]
  },
  "tl": [
    [
      "2026-09-07",
      "SPT 4.1 포팅, 유료 스킵, 한국어",
      "SPT 4.1 port, paid skip, Korean"
    ],
    [
      "2026-12-23",
      "2.0.0 — SPT 5.0에서 쓰는 판 공개. 이미 끝난 목표에 돈을 받지 않음, 버튼 겹침 고침",
      "2.0.0 — SPT 5.0 build released. No charge for finished objectives, buttons no longer pile up"
    ],
    [
      "2026-12-26",
      "2.1.0 — 메인 스토리와 등대지기·BTR 임무도 건너뛰기, 게임을 끄면 스킵이 풀리던 것 고침(디스코드)",
      "2.1.0 — main story, Lightkeeper and BTR Driver tasks; skips now survive a restart (Discord)"
    ]
  ],
  "kind": "v",
  "lang": "ko",
  "v5": {
    "st": "yes",
    "ver": "2.1.0",
    "ko": "메인 스토리와 등대지기·BTR 임무도 건너뛰기, 게임을 끄면 스킵이 풀리던 것 고침",
    "en": "Main story, Lightkeeper and BTR Driver tasks; skips now survive a restart",
    "items": {
      "ko": [
        "스킵한 뒤 임무를 넘기지 않고 게임을 끄면 스킵이 풀리고 돈만 나가던 것 고침",
        "등대지기·BTR 조종수 임무: 활성화된 임무에서 왼쪽 Ctrl을 누르면 SKIP이 나옴",
        "메인 스토리: F12에서 켜면 단순한 할 일에 SKIP이 나옴. 갈림길에는 나오지 않음",
        "보상 기준 요금을 낮추고, 목표 하나에 1만~30만 루블로 한계를 둠"
      ],
      "en": [
        "Skipping and then closing the game before handing the task in no longer undoes the skip and loses the money",
        "Lightkeeper and BTR Driver tasks: hold Left Ctrl under Active tasks to see SKIP",
        "Main story: turn it on in F12 and SKIP appears on simple story tasks, never on branching choices",
        "Reward-based pricing is cheaper, and each objective costs between 10,000 and 300,000 roubles"
      ]
    },
    "date": "2026-12-26",
    "known": {
      "ko": [
        "메인 스토리 스킵은 되돌릴 수 없습니다. 켜기 전에 프로필을 백업해 주세요."
      ],
      "en": [
        "Skipping the main story cannot be undone. Back up your profile before turning it on."
      ]
    }
  },
  "dlDiscord": true
},
{
  "n": "SPT Scope Tweaks",
  "a": "pein (peinwastaken)",
  "side": "c",
  "s": "2026-09-08",
  "docsEn": true,
  "v": "game",
  "repo": "SPTScopeTweak-4.1-zzap--Bootleg-",
  "orig": "https://github.com/peinwastaken/SPTScopeTweak",
  "what": {
    "ko": "스코프 렌즈 표현을 손보는 모드입니다.",
    "en": "Tweaks how scope lenses look."
  },
  "plus": {
    "ko": [
      "코드는 그대로 두고 SPT 4.1용 빌드 설정만 고침",
      "버그 1개 같이 수정"
    ],
    "en": [
      "Code unchanged; build setup fixed for SPT 4.1",
      "One bug fixed along the way"
    ]
  },
  "tl": [
    [
      "2026-09-08",
      "SPT 4.1 포팅",
      "SPT 4.1 port"
    ],
    [
      "2026-12-23",
      "2.0.0 — SPT 5.0에서 쓰는 판 공개. 5.0 렌즈 방식에 맞춤, 배율 겹침 고침",
      "2.0.0 — SPT 5.0 build released. Works with 5.0 lenses, multiplier no longer stacks"
    ]
  ],
  "kind": "p",
  "lang": "en",
  "v5": {
    "st": "yes",
    "ver": "2.0.0",
    "ko": "5.0 렌즈 방식에 맞춤, 배율 겹침 고침",
    "en": "Works with 5.0 lenses, multiplier no longer stacks",
    "items": {
      "ko": [
        "5.0은 스코프 렌즈를 그리는 방식이 달라, 실제로 그릴 때 쓰는 값을 바꾸도록 고침",
        "같은 스코프가 여러 개여도 배율이 겹쳐 곱해지지 않음"
      ],
      "en": [
        "SPT 5.0 draws scope lenses differently, so the mod now changes the value the game actually draws with.",
        "The multiplier no longer stacks when you have several of the same scope."
      ]
    },
    "date": "2026-12-23"
  },
  "dlDiscord": true
},
{
  "n": "Weapon Attachment Modifier",
  "a": "McOnie",
  "side": "cs",
  "s": "2026-09-08",
  "docsEn": true,
  "v": "game",
  "repo": "WeaponAttachmentModifier4.1-zzap--Bootleg-",
  "orig": "https://github.com/McOnie/WeaponAttachmentModifier",
  "what": {
    "ko": "부착물의 인체공학·반동·내구도 소모를 배수로 조절하는 모드입니다.",
    "en": "Scales attachment ergonomics, recoil and durability burn."
  },
  "plus": {
    "ko": [
      "(새 기능) F12에서 게임 중에 바로 조절",
      "값을 정수로 반올림해 최대 67%까지 틀리던 문제 수정",
      "다른 모드가 넣은 부착물까지 같이 조절",
      "설정 파일이 없거나 깨져도 서버가 죽지 않음"
    ],
    "en": [
      "(New) live tuning from F12",
      "No more integer rounding that was off by up to 67%",
      "Also tunes attachments added by other mods",
      "Missing or broken config no longer crashes the server"
    ]
  },
  "tl": [
    [
      "2026-09-08",
      "SPT 4.1.5 포팅 + F12 실시간 조절",
      "SPT 4.1.5 port + live F12 tuning"
    ],
    [
      "2026-12-23",
      "4.0.0 — SPT 5.0에서 쓰는 판 공개. 빠져 있던 제퇴기 164개 포함",
      "4.0.0 — SPT 5.0 build released. Now includes 164 missing muzzle brakes"
    ]
  ],
  "kind": "v",
  "lang": "en",
  "v5": {
    "st": "yes",
    "ver": "4.0.0",
    "ko": "빠져 있던 제퇴기 164개 포함",
    "en": "Now includes 164 missing muzzle brakes",
    "items": {
      "ko": [
        "게임이 따로 분류한 제퇴기 164개가 총구 장치 조절에서 빠지던 것 고침",
        "끄면 원래 값으로 돌아옴"
      ],
      "en": [
        "Fixed 164 muzzle brakes being left out of the muzzle device settings.",
        "Turning it off restores the original values."
      ]
    },
    "date": "2026-12-23",
    "known": {
      "ko": [
        "배수가 모두 1.0이라 설치만 하면 아무것도 바뀌지 않습니다."
      ],
      "en": [
        "All multipliers start at 1.0, so nothing changes until you set them."
      ]
    }
  },
  "dlDiscord": true
},
{
  "n": "Raid Armor Repair",
  "a": "파인애플애호가 (PineappleLover)",
  "side": "cs",
  "s": "2026-09-08",
  "docsEn": true,
  "v": "game",
  "repo": "armorrepair-zzap--Bootleg-",
  "orig": "https://arca.live/b/tarkovspt/179689279",
  "what": {
    "ko": "레이드 중에 J 키를 누르고 있으면 입은 방어구를 수리 키트로 고치는 모드입니다.",
    "en": "Hold J in raid to repair worn armor with a repair kit."
  },
  "plus": {
    "ko": [
      "수리할 때 발전기 수리와 같은 작업 모션",
      "진행도를 한 줄로(예: 전체 수리 완료까지 63%), 다 고치면 완료 효과음",
      "수리 중 움직임 규칙(느리게 걷기·움직이면 취소 등) 선택",
      "F12 설정 전부 한국어",
      "창이 뜨다 바로 꺼지던 문제, 표시 시간 2초 오차 수정"
    ],
    "en": [
      "Work animation while repairing (same as generator repair)",
      "One-line progress (e.g. 63% to full repair) and a done sound",
      "Choose movement rules while repairing (slow walk, cancel on move…)",
      "All F12 settings in Korean",
      "Fixed the window closing instantly and a 2-second timer error"
    ]
  },
  "tl": [
    [
      "2026-09-08",
      "SPT 4.1 포팅",
      "SPT 4.1 port"
    ],
    [
      "2026-09-16",
      "1.3.0 — 표시 시간 2초 오차 수정, 누르자마자 첫 수리, 기본 간격 5초 → 1초",
      "1.3.0 — 2 s timer error fixed, first repair on press, default interval 5 s → 1 s"
    ],
    [
      "2026-10-10",
      "1.4.0~1.9.0 — 봇은 영향 없음, 이동 규칙, F12 한국어, 작업 모션, 디버그 로그 스위치, 한 줄 진행도·완료 효과음",
      "1.4.0–1.9.0 — bots unaffected, movement rules, Korean F12, work animation, debug switch, one-line progress and sound"
    ],
    [
      "2026-12-23",
      "2.0.0 — SPT 5.0에서 쓰는 판 공개. 야전 수리 키트 이름과 플리마켓 판매 고침",
      "2.0.0 — SPT 5.0 build released. Field repair kit name and flea listing fixed"
    ],
    [
      "2026-12-29",
      "2.0.1 — 걸으면 수리가 끊기던 것 고침(디스코드)",
      "2.0.1 — Walking no longer cancels the repair (Discord)"
    ]
  ],
  "kind": "v",
  "lang": "ko",
  "v5": {
    "st": "yes",
    "ver": "2.0.1",
    "ko": "걸으면 수리가 끊기던 것 고침",
    "en": "Walking no longer cancels the repair",
    "items": {
      "ko": [
        "수리하면서 걷거나 다른 키를 누르면 수리가 끊기던 것 고침. \"느리게 걷기\"와 \"제한 없음\" 설정이 제대로 됨",
        "야전 수리 키트가 일부 주머니의 특수 칸에 들어가지 않던 것 고침",
        "야전 수리 키트의 한국어 이름이 영어로 나오던 것 고침",
        "야전 수리 키트가 플리마켓에 나오지 않아 구할 수 없던 것 고침",
        "클라와 서버를 zip 하나로 합침"
      ],
      "en": [
        "Walking or pressing another key no longer cancels the repair. The slow walk and no limit settings now work",
        "The field repair kit now fits the special slots of every pocket type",
        "The field repair kit now shows its Korean name.",
        "The field repair kit is now sold on the flea market; before, there was no way to get one.",
        "Client and server now come in one zip."
      ]
    },
    "date": "2026-12-29",
    "dl": "2.0.0",
    "dl4": "1.9.0",
    "known": {
      "ko": [
        "2.0.1은 디스코드에서만 나눕니다. GitHub에 있는 5.0판은 2.0.0입니다."
      ],
      "en": [
        "2.0.1 is shared on Discord only. The 5.0 build on GitHub is 2.0.0."
      ]
    }
  }
},
{
  "n": "Pity Loot",
  "a": "Bakahashi",
  "side": "s",
  "s": "2026-09-08",
  "docsEn": true,
  "v": "game",
  "repo": "spt-pityloot-zzap--Bootleg-",
  "orig": "https://forge.sp-tarkov.com/mod/1900/pity-loot",
  "what": {
    "ko": "퀘스트·은신처에 필요한데 안 나오는 아이템의 드랍률을, 오래 못 구할수록 조금씩 올려 주는 모드입니다.",
    "en": "Raises drop rates of quest/hideout items you still need, the longer you go without them."
  },
  "plus": {
    "ko": [
      "SPT 4.x 서버 언어(C#)로 약 1,300줄 새로 씀",
      "확률이 겹쳐 계속 불어날 수 없는 구조로 바꿈",
      "원본 동작과 숫자로 대조하는 시험 24개"
    ],
    "en": [
      "Rewrote ~1,300 lines in C# for SPT 4.x servers",
      "Restructured so chances can't compound by accident",
      "24 tests checked against the original's numbers"
    ]
  },
  "tl": [
    [
      "2026-09-08",
      "SPT 4.1 서버용으로 새로 씀",
      "Rewritten for SPT 4.1 server"
    ],
    [
      "2026-12-23",
      "4.0.0 — SPT 5.0에서 쓰는 판 공개. 새 무기 조립 퀘스트 부품도 자동으로 포함",
      "4.0.0 — SPT 5.0 build released. Covers new gunsmith quests automatically"
    ]
  ],
  "kind": "p",
  "lang": "none",
  "v5": {
    "st": "yes",
    "ver": "4.0.0",
    "ko": "새 무기 조립 퀘스트 부품도 자동으로 포함",
    "en": "Covers new gunsmith quests automatically",
    "items": {
      "ko": [
        "새로 생긴 무기 조립 퀘스트도 빠지지 않음. 요구 부품을 퀘스트에서 직접 읽습니다.",
        "계산 방식과 설정 파일은 그대로입니다."
      ],
      "en": [
        "New gunsmith quests are covered too, because the needed parts are read from the quests themselves.",
        "The calculation and settings file are unchanged."
      ]
    },
    "date": "2026-12-23"
  },
  "dlDiscord": true
},
{
  "n": "VeilSight",
  "a": "Sherrifpowpow",
  "side": "c",
  "s": "2026-09-11",
  "docsEn": true,
  "v": "game",
  "repo": "VeilSight-zzap--Bootleg-",
  "orig": "https://github.com/Sherrifpowpow/VeilSight",
  "what": {
    "ko": "어두운 곳에 있으면 봇이 나를 늦게 알아채게 하는 모드입니다.",
    "en": "Bots notice you later when you're in the dark."
  },
  "plus": {
    "ko": [
      "한 번 제대로 본 봇은 10초 기억 — 숨었다 나와도 처음부터 다시 늦게 알아채지 않음",
      "SAIN이 있으면 효과가 두 번 걸리지 않게 지연을 줄임",
      "야시경 쓴 봇·교전 중인 봇은 지연 없음",
      "총 쏘면 노출, 손전등·가시광 레이저는 밝기 판정(IR은 제외)"
    ],
    "en": [
      "A bot that saw you properly remembers you for 10 s",
      "Reduced delay with SAIN so the effect isn't applied twice",
      "No delay for bots with NVG or in a fight",
      "Shooting exposes you; flashlights and visible lasers count, IR doesn't"
    ]
  },
  "tl": [
    [
      "2026-09-11",
      "SPT 4.1.5 포팅(코드 변경 없음)",
      "SPT 4.1.5 port (no code change)"
    ],
    [
      "2026-09-25",
      "v1.2.0~1.2.2 — 봇 인지 규칙 보강, 손전등·레이저 구분 방식 변경, 야간 실전 확인",
      "v1.2.0–1.2.2 — better bot awareness rules, new light/laser detection, checked in night raids"
    ],
    [
      "2026-12-23",
      "2.0.0 — SPT 5.0에서 쓰는 판 공개. 5.0 하늘·날씨에서 밝기를 읽음, 새 맵 포함",
      "2.0.0 — SPT 5.0 build released. Reads brightness from the 5.0 sky and weather, new maps included"
    ]
  ],
  "kind": "v",
  "lang": "en",
  "v5": {
    "st": "yes",
    "ver": "2.0.0",
    "ko": "5.0 하늘·날씨에서 밝기를 읽음, 새 맵 포함",
    "en": "Reads brightness from the 5.0 sky and weather, new maps included",
    "items": {
      "ko": [
        "5.0은 하늘과 날씨를 새 방식으로 그리므로, 햇빛·하늘빛·구름을 새 자리에서 읽도록 고침",
        "쇄빙선과 블랙아웃 랩에서도 밝기를 잼"
      ],
      "en": [
        "SPT 5.0 draws sky and weather in a new way, so sunlight, sky light and clouds are read from the new source.",
        "Brightness is measured on the Icebreaker and in the blackout Lab too."
      ]
    },
    "date": "2026-12-23"
  },
  "dlDiscord": true
},
{
  "n": "Quest Tweaks",
  "a": "sgtlaggy",
  "side": "cs",
  "s": "2026-09-23",
  "docsEn": true,
  "v": "game",
  "repo": "spt-quest-tweaks-zzap--Bootleg-",
  "orig": "https://github.com/sgtlaggy/spt-quest-tweaks",
  "what": {
    "ko": "까다로운 퀘스트 조건(무기·부위·맵·개수 등)을 풀거나 줄이는 모드입니다.",
    "en": "Relaxes tough quest conditions (weapon, body part, map, counts…)."
  },
  "plus": {
    "ko": [
      "(새 기능) 퀘스트에 '사살 수 5 → 3', '거리 100m 이상 → 상관없음'처럼 원래 조건과 지금 조건을 나란히 표시",
      "(새 기능) F12에서 바꾸면 서버 재시작 없이 바로 적용",
      "이미 받은 퀘스트에도 적용하는 옵션",
      "QuestTracker 화면에서 표시가 화면을 덮던 문제 수정"
    ],
    "en": [
      "(New) quests show the old and new condition side by side, such as kills 5 → 3 or distance 100 m+ → any",
      "(New) F12 changes apply without restarting the server",
      "Option to apply to quests you already took",
      "Fixed the tag covering the QuestTracker panel"
    ]
  },
  "tl": [
    [
      "2026-09-23",
      "완화 표시 + F12 실시간 설정 추가",
      "Relaxed tags + live F12 settings"
    ],
    [
      "2026-09-24",
      "표시 색·위치, 일일·모드 퀘스트 대응, 이미 받은 퀘스트에도 적용",
      "Tag colour/position, daily and modded quests, apply to taken quests"
    ],
    [
      "2026-10-09",
      "원본 최신판(4.9.0) 합침",
      "Merged original 4.9.0"
    ],
    [
      "2026-10-20",
      "v4 — QuestTracker 표시 크기 문제 수정",
      "v4 — QuestTracker tag size fix"
    ],
    [
      "2026-12-23",
      "5.0.0 — SPT 5.0에서 쓰는 판 공개. 5.0 퀘스트 문구에 완화 표시, 이야기 퀘스트는 그대로",
      "5.0.0 — SPT 5.0 build released. Labels work with 5.0 quest text, story quests untouched"
    ],
    [
      "2026-12-27",
      "5.0.1 — 완화 표시를 '원래 → 지금'으로, 빠지거나 잘못된 표시와 완화 고침(디스코드)",
      "5.0.1 — labels read \"before → after\", missing or wrong labels and relaxations fixed (Discord)"
    ]
  ],
  "kind": "v",
  "lang": "ko",
  "langNote": {
    "ko": "새로 넣은 표시·F12 설정이 한국어 전용(원작 기능은 글자 없음)",
    "en": "Our added tags and F12 settings are Korean-only"
  },
  "v5": {
    "st": "yes",
    "ver": "5.0.1",
    "ko": "완화 표시를 '원래 → 지금'으로, 빠지거나 잘못된 표시와 완화 고침",
    "en": "Labels read \"before → after\", missing or wrong labels and relaxations fixed",
    "items": {
      "ko": [
        "원래 조건은 회색, 지금 조건은 밝은 글씨로 나란히 보임",
        "조건을 풀어 목표째 사라지는 퀘스트는 설명 맨 위에 알려 줌",
        "구역 제한을 풀면 맵까지 풀리던 목표 고침. 정해진 맵에서 해야 함",
        "목표가 하나도 남지 않은 퀘스트가 목록에서 사라지던 것 고침. 받자마자 완료할 수 있음"
      ],
      "en": [
        "The old condition is grey and the new one bright, side by side",
        "If an objective disappears because its condition is gone, the top of the quest description says so",
        "Removing the zone limit no longer removes the map. You have to be on the right map",
        "Quests left with no objective no longer vanish from the list and can be handed in right away"
      ]
    },
    "date": "2026-12-27",
    "known": {
      "ko": [
        "기본 설정은 모두 꺼져 있습니다. 원하는 완화를 켜야 바뀝니다."
      ],
      "en": [
        "Everything is off by default. Turn on the relaxations you want."
      ]
    }
  },
  "dlDiscord": true
},
{
  "n": "Scrollable Attachments",
  "a": "peinwastaken (pein)",
  "side": "c",
  "s": "2026-09-26",
  "docsEn": true,
  "v": "game",
  "repo": "SPTScrollableAttachments-zzap--Bootleg--",
  "orig": "https://github.com/peinwastaken/SPTScrollableAttachments",
  "what": {
    "ko": "무기 개조 화면의 부착물 목록을 스크롤되는 창으로 바꾸는 모드입니다.",
    "en": "Turns the attachment list in the modding screen into a scrollable window."
  },
  "plus": {
    "ko": [
      "(새 기능) 지금 단 것보다 좋은 부착물을 노란 테두리로 표시",
      "F12 켜고 끄기"
    ],
    "en": [
      "(New) yellow border on attachments better than the current one",
      "F12 toggles"
    ]
  },
  "tl": [
    [
      "2026-09-26",
      "v1.2.0 — SPT 4.1 포팅 + 좋은 부착물 표시",
      "v1.2.0 — SPT 4.1 port + better-attachment highlight"
    ],
    [
      "2026-12-23",
      "2.0.0 — SPT 5.0에서 쓰는 판 공개. 5.0 개조 화면에 맞게 다시 만듦",
      "2.0.0 — SPT 5.0 build released. Rebuilt for the 5.0 modding screen"
    ]
  ],
  "kind": "v",
  "lang": "ko",
  "v5": {
    "st": "yes",
    "ver": "2.0.0",
    "ko": "5.0 개조 화면에 맞게 다시 만듦",
    "en": "Rebuilt for the 5.0 modding screen",
    "items": {
      "ko": [
        "스크롤 창과 노란 테두리를 5.0의 부품 목록에 맞게 다시 만듦. 기능과 설정은 그대로입니다."
      ],
      "en": [
        "The scroll window and yellow borders were rebuilt for the SPT 5.0 part list. Features and settings are unchanged."
      ]
    },
    "date": "2026-12-23"
  },
  "dlDiscord": true
},
{
  "n": "PiP-Disabler",
  "a": "Fiodorwellfme",
  "side": "c",
  "s": "2026-10-01",
  "docsEn": true,
  "v": "game",
  "repo": "PiP-Disabler-zzap--Bootleg--",
  "orig": "https://github.com/Fiodorwellfme/PiP-Disabler",
  "what": {
    "ko": "배율 스코프를 볼 때 화면을 두 번 그리던 것을 한 번만 그려 조준 중 FPS를 올리는 모드입니다.",
    "en": "Draws the scene once instead of twice when aiming a magnified scope, for more FPS."
  },
  "plus": {
    "ko": [
      "스코프 몸통이 렌즈를 가리던 것을 렌즈 원 안만 화면에서 지우는 방식으로 해결",
      "스코프마다 시야각(FOV) 따로 설정, 영점 조절 때 시점이 내려가던 문제 수정",
      "하늘 볼 때 렌즈 안이 검게 보이던 문제, 고배율 줌 떨림(최대 77픽셀 → 약 1픽셀) 수정",
      "F12 한국어/영어, 레이드 끝나면 메모리 정리",
      "COTI·MagicOpticMount·Stance Overhaul 등 다른 모드와 같이 쓰기 대응"
    ],
    "en": [
      "Scope bodies blocking the lens are now erased only inside the lens circle",
      "Per-scope FOV, fixed the view dropping when zeroing",
      "Fixed a black lens when looking at the sky and high-zoom jitter (77 px → ~1 px)",
      "Korean/English F12, memory cleanup after raids",
      "Works with COTI, MagicOpticMount, Stance Overhaul and more"
    ]
  },
  "tl": [
    [
      "2026-10-01",
      "v1 — SPT 4.1 포팅, COTI 호환",
      "v1 — SPT 4.1 port, COTI support"
    ],
    [
      "2026-10-06",
      "v2 — 스코프 몸통 구멍 자동 계산, 스코프별 FOV, 영점 조절 수정, F12 한국어",
      "v2 — auto lens cut-out, per-scope FOV, zeroing fix, Korean F12"
    ],
    [
      "2026-10-10",
      "v3 — 렌즈 원 안만 화면에서 지우는 새 방식(기본), 헤드밥 줄이기, 레이드 뒤 메모리 정리",
      "v3 — new screen-pixel cut-out (default), less head bob, memory cleanup"
    ],
    [
      "2026-10-13",
      "v3.2 — 하늘 렌즈 버그, 줌 떨림 수정",
      "v3.2 — sky lens bug, zoom jitter fixed"
    ],
    [
      "2026-10-23",
      "v3.3 — Stance Overhaul 자세 전환 대응",
      "v3.3 — Stance Overhaul stance changes"
    ],
    [
      "2026-10-23",
      "v3.4 — COTI 3.4.2와 같이 넣으면 모드가 하나도 안 불러와지던 문제 긴급 수정",
      "v3.4 — hotfix: with COTI 3.4.2 no mods loaded at all"
    ],
    [
      "2026-11-13",
      "v3.5 — 스코프가 준비되기 전에 오류가 반복되던 문제 막음",
      "v3.5 — stopped repeating errors when a scope was not ready"
    ],
    [
      "2026-11-21",
      "v3.6~3.7 — 같은 스코프는 어느 총에서나 같은 크기, DLSS·FSR에서 조준선 떨림 고침, 렌즈를 가리는 손 지우기",
      "v3.6–3.7 — same scope looks the same size on any gun, reticle shake with DLSS/FSR fixed, hides your hand in front of the lens"
    ],
    [
      "2026-11-26",
      "v3.8~3.8.1 — Vudu 스코프 테두리 조절, 렌즈 안에 손이 남던 문제와 조준선이 끊겨 보이던 문제 고침",
      "v3.8–3.8.1 — Vudu vignette can be adjusted, leftover hand in the lens and broken reticle lines fixed"
    ],
    [
      "2026-12-23",
      "4.0.0 — SPT 5.0에서 쓰는 판 공개. 5.0 조준경에 맞춤, 걸 곳이 없어진 기능 2개는 뺌",
      "4.0.0 — SPT 5.0 build released. Scope handling moved to 5.0, two features removed"
    ],
    [
      "2026-12-24",
      "4.0.1 — 안 나오던 레티클, 고배율 크기, 조준 중 떨림·끊김 고침",
      "4.0.1 — Missing reticles, high-power scope size, trembling and stutter while aiming fixed"
    ],
    [
      "2026-12-30",
      "4.0.2 — 조준 중 배율을 바꿀 때 검은 원과 레티클이 화면과 따로 움직이던 것 고침",
      "4.0.2 — The black ring and the reticle now move together with the zoom"
    ],
    [
      "2027-01-01",
      "4.0.3 — 게임을 켠 뒤 첫 레이드가 시작될 때 잠깐 멈추던 것 고침",
      "4.0.3 — No more short freeze at the start of the first raid"
    ]
  ],
  "kind": "v",
  "lang": "both",
  "v5": {
    "st": "yes",
    "ver": "4.0.3",
    "ko": "첫 레이드 시작 때 멈춤과 배율을 바꿀 때 스코프가 늦게 맞던 것 고침",
    "en": "No freeze at the start of the first raid, and the scope follows magnification changes",
    "items": {
      "ko": [
        "게임을 켠 뒤 첫 레이드가 시작될 때 잠깐 멈추던 것 고침. 모드가 많을수록 차이가 큼",
        "조준 중 배율을 바꾸면 스코프 둘레의 검은 원과 레티클이 확대되는 화면과 함께 움직임",
        "고배율 스코프 여러 개에서 레티클이 안 나오던 것, 확대가 덜 되고 화면에 꽉 차던 것 고침",
        "조준 중 스코프 떨림과 주기적인 끊김을 고침",
        "배율을 돌려도 스코프 크기가 그대로. 크기는 F12의 \"스코프 크기\"에서 바꿈",
        "영점을 바꿔도 조준선이 화면 가운데에 있음",
        "야간투시·열상 스코프는 게임 원래 방식으로 둠",
        "F12 설정을 7묶음으로 나누고 쉬운 말로 다시 적음"
      ],
      "en": [
        "No more short freeze when the first raid after starting the game begins. The more mods you run, the bigger the difference",
        "When you change magnification while aiming, the black ring and the reticle move together with the view",
        "High-power scopes that showed no reticle, or zoomed too little and filled the screen, are fixed",
        "No more trembling scope and fewer regular stutters while aiming",
        "The scope keeps one size while you change magnification. Set it in F12 under \"Scope size\"",
        "The reticle stays in the middle when you change zeroing",
        "Night vision and thermal scopes are left to the game",
        "F12 settings are sorted into 7 groups in plain words"
      ]
    },
    "date": "2027-01-01",
    "dl": "4.0.3",
    "dl4": "v3.8.1"
  }
},
{
  "n": "Transmog",
  "a": "szszss · IgorEisberg",
  "side": "c",
  "s": "2026-10-12",
  "docsEn": true,
  "v": "game",
  "repo": "Transmog-zzap--Bootleg-",
  "orig": "https://github.com/szszss/EFT.Transmog",
  "what": {
    "ko": "장비의 겉모습만 다른 아이템처럼 바꾸는 모드입니다(성능은 그대로).",
    "en": "Changes how your gear looks without changing its stats."
  },
  "plus": {
    "ko": [
      "Transmog와 Custom Interactions를 파일 하나로 합침 — 따로 깔 필요 없음",
      "우클릭 메뉴를 SPT 4.1 구조에 맞게 다시 만듦"
    ],
    "en": [
      "Merged Transmog and Custom Interactions into one file — no separate install",
      "Rebuilt the right-click menu for SPT 4.1"
    ]
  },
  "tl": [
    [
      "2026-10-12",
      "SPT 4.1 첫 포팅, 사용자 PC에서 동작 확인",
      "First SPT 4.1 port, confirmed on the user's PC"
    ],
    [
      "2026-12-23",
      "2.0.0 — SPT 5.0에서 쓰는 판 공개. 레이드에서 겉모습 일부가 빠지지 않게 함",
      "2.0.0 — SPT 5.0 build released. No missing parts of the look in raids"
    ],
    [
      "2026-12-29",
      "2.0.1 — 상인 화면의 작은 캐릭터에도 바꾼 모습이 나옴(디스코드)",
      "2.0.1 — The trader screen now shows your changed look (Discord)"
    ]
  ],
  "kind": "p",
  "lang": "en",
  "v5": {
    "st": "yes",
    "ver": "2.0.1",
    "ko": "상인 화면의 작은 캐릭터에도 바꾼 모습이 나옴",
    "en": "The trader screen now shows your changed look",
    "items": {
      "ko": [
        "상인 거래 화면의 작은 캐릭터 그림에도 바꾼 모습이 나옴",
        "바꾼 모습의 부속 그림까지 미리 불러와, 레이드에서 빠지는 부분이 없게 함",
        "옷 가게 미리보기에는 적용하지 않음",
        "예전 \"Transmog.dll\"이 다른 자리에 있으면 지우십시오."
      ],
      "en": [
        "The small character picture on the trader screen now shows your changed look too",
        "Every part of the chosen look is loaded ahead, so nothing is missing in the raid.",
        "The clothing preview at the tailor is left alone.",
        "Delete any old \"Transmog.dll\" in another folder."
      ]
    },
    "date": "2026-12-29"
  },
  "dlDiscord": true
},
{
  "n": "Painter",
  "a": "MoxoPixel (4.0: Jayoh99)",
  "side": "s",
  "s": "2026-10-12",
  "docsEn": true,
  "v": "game",
  "repo": "painter-4.1--zzap-bootleg-",
  "orig": "https://github.com/emilanderss0n/Painter",
  "what": {
    "ko": "도색된 총기 부품·방탄복과 전용 퀘스트 12개를 파는 Painter 상인을 추가합니다.",
    "en": "Adds the Painter trader with painted parts, armor and 12 quests."
  },
  "plus": {
    "ko": [
      "퀘스트 'The Dark Knight'를 깰 수 없던 문제 수정",
      "판매 목록에서 빠진 아이템 2개 복구, 도색 방탄복 11종에 기본 플레이트 넣음",
      "개인 설정으로 0이 돼 있던 무게·패널티·신뢰도 조건을 원래 값으로 되돌림"
    ],
    "en": [
      "Fixed the quest 'The Dark Knight' being impossible",
      "Restored 2 missing shop items, added default plates to 11 painted armors",
      "Reverted weight, penalties and loyalty levels that a personal tweak had zeroed"
    ]
  },
  "tl": [
    [
      "2026-10-12",
      "SPT 4.1.5용으로 정리하고 위 문제들 수정",
      "Cleaned up for SPT 4.1.5 with the fixes above"
    ],
    [
      "2026-12-23",
      "3.0.0 — SPT 5.0에서 쓰는 판 공개. 모양 파일과 퀘스트를 5.0에 맞춤",
      "3.0.0 — SPT 5.0 build released. Models and quests converted for 5.0"
    ],
    [
      "2026-12-29",
      "3.0.1 — 비어 보이던 조준경과 손전등 모양 고침(디스코드)",
      "3.0.1 — Fixed hollow scopes and flashlight models (Discord)"
    ]
  ],
  "kind": "p",
  "lang": "en",
  "dlDiscord": true,
  "langNote": {
    "ko": "퀘스트 문구는 영어·러시아어·중국어·독일어(한국어 없음)",
    "en": "Quest text in English, Russian, Chinese, German (no Korean)"
  },
  "v5": {
    "st": "yes",
    "ver": "3.0.1",
    "ko": "비어 보이던 조준경과 손전등 모양 고침",
    "en": "Fixed hollow scopes and flashlight models",
    "items": {
      "ko": [
        "안쪽이 비어 보이던 조준경 2개의 모양 고침",
        "손전등·레이저 14개의 모양 파일을 5.0에 맞춤",
        "모양 파일을 5.0에 맞춤",
        "전용 퀘스트에 5.0이 새로 요구하는 값을 채움",
        "WTT-CommonLib(서버와 클라 모두)이 필요합니다."
      ],
      "en": [
        "Fixed two scopes that looked hollow inside",
        "Rebuilt 14 flashlight and laser models for 5.0",
        "Model files converted for SPT 5.0.",
        "The quests carry the fields SPT 5.0 now requires.",
        "Requires WTT-CommonLib, both server and client."
      ]
    },
    "date": "2026-12-29",
    "known": {
      "ko": [
        "전용 퀘스트 12개를 처음부터 끝까지 진행해 보지는 않았습니다."
      ],
      "en": [
        "The 12 quests have not been played from start to finish."
      ]
    }
  }
},
{
  "n": "Manimal Terminal",
  "a": "Manimal (danauraborealis)",
  "side": "cs",
  "s": "2026-10-26",
  "docsEn": true,
  "v": "game",
  "repo": "ManimalTerminal-zzap--bootleg-",
  "orig": "https://github.com/danauraborealis/ManimalTerminal",
  "pre": "https://pub-38fba86cac60421ebd03a218d2535c13.r2.dev/Manimal-Terminal-SPT-4.1-0.2.20.zip",
  "what": {
    "ko": "터미널 맵 모드의 수정판입니다. 원본 터미널 0.2.20을 먼저 깔고 덮어씁니다.",
    "en": "A fixed build of the Terminal map mod. Install Terminal 0.2.20 first, then overwrite."
  },
  "plus": {
    "ko": [
      "컷신 자막·방송·퀘스트·대화·아이템 등 전부 한국어",
      "레이드 시작 준비 멈춤 7.2초 → 2.4초, 1초 넘는 멈춤 분당 2.7번 → 0.8번",
      "유령 모드(기본 켬): 125m 밖 분대를 재워 부담을 줄이고, 멀리서 싸우는 소리는 남김",
      "등 돌린 채 다가오던 스캐브, 순간이동하던 시민, 다른 모드와 같이 쓰면 튕기던 문제 수정"
    ],
    "en": [
      "Korean cutscene subtitles, broadcasts, quests, dialogue and items",
      "Raid-start freeze 7.2 s → 2.4 s; >1 s hitches 2.7 → 0.8 per minute",
      "Ghost mode (on): squads beyond 125 m sleep to save load, distant fights still heard",
      "Fixed backwards-walking scavs, teleporting civilians, crashes with other mods"
    ]
  },
  "tl": [
    [
      "2026-10-26",
      "원작 0.2.20 기준, 한국어화, 시작 멈춤 줄이기, 다른 모드 충돌 수정",
      "Based on 0.2.20: Korean, shorter start freeze, conflict fixes"
    ],
    [
      "2026-10-28",
      "zzap v1 — 유령 모드 기본 켬, RUAF 무적·중립, 시민 떨림 수정",
      "zzap v1 — ghost mode on, RUAF invulnerable/neutral, civilian jitter fixed"
    ],
    [
      "2026-11-02",
      "zzap v2 — 다른 맵을 끝낸 뒤 메뉴에서 메모리가 남던 것 수정",
      "zzap v2 — memory kept in the menu after other maps fixed"
    ]
  ],
  "kind": "v",
  "lang": "both",
  "v5": {
    "st": "map",
    "ko": "터미널 맵은 SPT 5.0 게임에 이미 들어 있어 5.0판이 필요 없습니다.",
    "en": "Terminal map is already part of the game in SPT 5.0, so no 5.0 build is needed."
  },
  "dlDiscord": true,
  "note": {
    "ko": "SPT 4.1용으로 마무리한 모드입니다. 더 고치지 않고, 파일은 디스코드에서 나눕니다.",
    "en": "Finished on SPT 4.1. No more updates. The files are shared on Discord."
  }
},
{
  "n": "Manimal Interchange",
  "a": "Manimal (danauraborealis)",
  "side": "cs",
  "s": "2026-11-02",
  "docsEn": false,
  "v": "game",
  "repo": "ManimalInterchange-zzap--Bootleg-",
  "orig": "https://github.com/danauraborealis/ManimalInterchange",
  "pre": "https://sp-mod.com/mod/3025/manimals-10-interchange-expansion-backport",
  "what": {
    "ko": "인터체인지 확장 맵 모드의 수정판입니다. 원본 모드를 먼저 깔고 덮어씁니다.",
    "en": "A fixed build of the Interchange expansion. Install the original first, then overwrite."
  },
  "plus": {
    "ko": [
      "이 모드를 깔면 다른 맵(연구소 등)에서도 분당 220~250MB씩 쓰레기 메모리가 생기던 문제 수정"
    ],
    "en": [
      "Fixed 220–250 MB/min of garbage memory on other maps (e.g. Labs) while installed"
    ]
  },
  "tl": [
    [
      "2026-11-02",
      "zzap v1 — 메모리 쓰레기 문제 수정",
      "zzap v1 — garbage memory fix"
    ]
  ],
  "kind": "v",
  "lang": "en",
  "v5": {
    "st": "map",
    "ko": "새 인터체인지 맵은 SPT 5.0 게임에 이미 들어 있어 5.0판이 필요 없습니다.",
    "en": "The new Interchange map is already part of the game in SPT 5.0, so no 5.0 build is needed."
  },
  "dlDiscord": true,
  "note": {
    "ko": "SPT 4.1용으로 마무리한 모드입니다. 더 고치지 않고, 파일은 디스코드에서 나눕니다.",
    "en": "Finished on SPT 4.1. No more updates. The files are shared on Discord."
  }
},
{
  "n": "Manimal Lighthouse",
  "a": "Manimal (danauraborealis)",
  "side": "cs",
  "s": "2026-11-02",
  "docsEn": true,
  "v": "game",
  "repo": "ManimalLighthouse-zzap--Bootleg-",
  "orig": "https://github.com/danauraborealis/ManimalLighthouse",
  "pre": "https://sp-mod.com/mod/3022/manimals-10-lighthouse-rework-backport",
  "what": {
    "ko": "등대 리워크 맵 모드의 수정판입니다. 원본 모드를 먼저 깔고 덮어씁니다.",
    "en": "A fixed build of the Lighthouse rework. Install the original first, then overwrite."
  },
  "plus": {
    "ko": [
      "이 모드를 깔면 다른 맵(연구소 등)에서도 분당 20~58MB씩 쓰레기 메모리가 생기던 문제 수정"
    ],
    "en": [
      "Fixed 20–58 MB/min of garbage memory on other maps (e.g. Labs) while installed"
    ]
  },
  "tl": [
    [
      "2026-11-02",
      "zzap v1 — 메모리 쓰레기 문제 수정",
      "zzap v1 — garbage memory fix"
    ],
    [
      "2026-11-23",
      "zzap v2 — 원작 1.0.8 반영, 조명이 메모리를 계속 쓰던 것 고침",
      "zzap v2 — updated to the original's 1.0.8, lights no longer waste memory"
    ]
  ],
  "kind": "v",
  "lang": "en",
  "v5": {
    "st": "map",
    "ko": "새 등대 맵은 SPT 5.0 게임에 이미 들어 있어 5.0판이 필요 없습니다.",
    "en": "The new Lighthouse map is already part of the game in SPT 5.0, so no 5.0 build is needed."
  },
  "dlDiscord": true,
  "note": {
    "ko": "SPT 4.1용으로 마무리한 모드입니다. 더 고치지 않고, 파일은 디스코드에서 나눕니다.",
    "en": "Finished on SPT 4.1. No more updates. The files are shared on Discord."
  }
},
{
  "n": "Dynamic Maps",
  "a": "mpstark · acidphantasm",
  "side": "c",
  "s": "2026-11-02",
  "docsEn": true,
  "v": "game",
  "repo": "SPT-DynamicMap-zzap--bootleg-",
  "orig": "https://github.com/mpstark/SPT-DynamicMaps",
  "what": {
    "ko": "게임 지도 화면을 내 위치·탈출구가 보이는 쓸 만한 지도로 바꾸는 모드입니다.",
    "en": "Turns the in-game map screen into a usable map with your position and extracts."
  },
  "plus": {
    "ko": [
      "새 지도 6종: 터미널·인터체인지 리워크·등대 리워크·연구소 리워크·공장 클래식·쇄빙선",
      "연구소 1층 비밀 연구실, 지뢰·저격·못 가는 구역 표시",
      "원본/리워크 지도 자동 선택, 지도·F12 한국어",
      "미니맵 끊김 줄임, 세력별 봇 색(RUAF·블랙 디비전·레이더 등)"
    ],
    "en": [
      "6 new maps: Terminal, Interchange rework, Lighthouse rework, Labs rework, Factory Classic, Icebreaker",
      "Labs secret lab, minefields, sniper zones and out-of-bounds areas",
      "Auto original/rework map choice, Korean map and F12",
      "Less minimap stutter, per-faction bot colours"
    ]
  },
  "tl": [
    [
      "2026-11-03",
      "v1 — 새 지도 6종, 한국어, 미니맵 끊김 줄임",
      "v1 — 6 new maps, Korean, less minimap stutter"
    ],
    [
      "2026-11-04",
      "v2 — 세력별 봇 마커 색",
      "v2 — per-faction bot marker colours"
    ],
    [
      "2026-12-23",
      "2.0.0 — SPT 5.0에서 쓰는 판 공개. 5.0 지형 지도 13장(쇄빙선 추가), 지도 첫 열기 멈춤 없음",
      "2.0.0 — SPT 5.0 build released. 13 maps for the 5.0 terrain incl. the Icebreaker, no freeze on first open"
    ],
    [
      "2026-12-24",
      "2.0.1 — 퀘스트 이름 표시, 넓은 화면 여백, 핀 바로 갱신",
      "2.0.1 — Quest names, wide-screen maps, pins that update at once"
    ],
    [
      "2026-12-29",
      "2.1.0 — 새 맵 End of the Line 지도",
      "2.1.0 — A map for End of the Line"
    ]
  ],
  "kind": "v",
  "lang": "both",
  "v5": {
    "st": "yes",
    "ver": "2.1.0",
    "ko": "새 맵 End of the Line 지도",
    "en": "A map for End of the Line",
    "items": {
      "ko": [
        "새 맵 End of the Line 지도를 층과 구역별로 넣음",
        "새 맵의 탈출구, 다른 맵으로 가는 곳, 잠긴 문, 전원 스위치 표시",
        "새 맵에서는 층마다 지도가 화면에 맞게 고정되고 내 표시만 움직임",
        "스토리 퀘스트 핀 밑에 이름이 나옴",
        "16:9보다 넓은 화면에서도 지도가 화면을 가득 채움",
        "퀘스트 목표를 끝내면 핀이 바로 사라지고, 열쇠를 줍거나 버리면 문 표시가 바로 바뀜",
        "해안선·인터체인지·등대에 이동 지점, 문, 금고, 레버, 땅굴, 비밀 통로 표시 추가"
      ],
      "en": [
        "A map for the new map End of the Line, split by floor and area",
        "Shows its exits, transits, locked doors and power switches",
        "On the new map each floor stays fitted to the screen and only your marker moves",
        "Story quest pins show the quest name",
        "The map fills screens wider than 16:9",
        "Quest pins disappear as soon as the objective is done, and door markers react to keys at once",
        "New markers on Shoreline, Interchange and Lighthouse: transits, doors, safes, a lever, a tunnel, a secret passage"
      ]
    },
    "date": "2026-12-29",
    "known": {
      "ko": [
        "새 맵 모드(Season Backport)를 쓰지 않으면 2.0.1과 같습니다.",
        "랩 (연구소) 지도 그림에 아직 없는 구역이 있습니다. 내 위치 표시는 그 구역에서도 맞습니다.",
        "DynamicMaps-Extended와 같이 설치하지 마십시오."
      ],
      "en": [
        "Without the new map mod (Season Backport), this is the same as 2.0.1.",
        "The Lab drawing still misses a few areas. Your position marker is correct there too.",
        "Do not install it together with DynamicMaps-Extended."
      ]
    }
  },
  "dlDiscord": true
},
{
  "site": {
    "main": "https://danyhappy564-cmyk.github.io/Tushonka-Cleaner/",
    "arca": "https://danyhappy564-cmyk.github.io/Tushonka-Cleaner/arca/"
  },
  "n": "Tushonka Cleaner",
  "a": "CactusPie · matsix · EchoStarz (+ Tyrian 착상 · idea)",
  "side": "cs",
  "s": "2026-11-05",
  "docsEn": true,
  "lang": "both",
  "v": "game",
  "kind": "v",
  "repo": "Tushonka-Cleaner",
  "orig": "https://github.com/CactusPie/SPT-RamCleanerInterval",
  "what": {
    "ko": "메모리(RAM) 정리, 서버 최적화, 작은 장식 가리기를 하나로 묶은 성능 모드입니다.",
    "en": "One performance mod combining RAM cleaning, server optimisation and decluttering."
  },
  "plus": {
    "ko": [
      "RAM Cleaner·VRAM Cleaner·CompoundingPerf를 하나로 합침 — 예전 모드는 자동으로 옮겨 둠(지우지 않음)",
      "측정해서 효과가 확인된 기능만 남기고 효과 없거나 위험한 기능은 뺌",
      "게임이 꺼져 있어도 웹 설정 페이지 사용, 한국어/영어 자동",
      "맵별 FPS 측정 결과 공개"
    ],
    "en": [
      "Merged RAM Cleaner, VRAM Cleaner and CompoundingPerf — old mods are moved aside, not deleted",
      "Kept only features proven by measurement; removed useless or risky ones",
      "Web settings work even with the game closed, auto Korean/English",
      "Per-map FPS measurements published"
    ]
  },
  "tl": [
    [
      "2026-11-05",
      "1.0.0 — 세 모드를 하나로 통합",
      "1.0.0 — three mods merged"
    ],
    [
      "2026-11-06",
      "연구소·인터체인지에서 벽·바닥이 사라지던 문제 수정",
      "Fixed walls and floors vanishing on Labs and Interchange"
    ],
    [
      "2026-11-07",
      "1.1.0 — 효과 없는 기능 정리, 맵별 비교 페이지",
      "1.1.0 — cleanup of ineffective features, per-map comparison page"
    ],
    [
      "2026-11-29",
      "1.2.0 — 물리·로딩 개선 기능 통합(원작자 허락)",
      "1.2.0 — physics and loading improvements added with the author's permission"
    ],
    [
      "2026-11-30",
      "1.2.1 — PiP-Disabler와 같이 쓸 때 조준 화면이 돌아가던 문제 고침",
      "1.2.1 — fixed the aim view turning the wrong way with PiP-Disabler"
    ],
    [
      "2026-12-08",
      "1.3.0~1.3.2 — EngineFixes 통합(엔진·그림자·텍스처·메모리·메뉴)",
      "1.3.0–1.3.2 — EngineFixes added (engine, shadows, textures, memory, menus)"
    ],
    [
      "2026-12-24",
      "2.0.0 — 끊긴 이유와 무거운 모드를 찾아 주는 관리 페이지로 다시 만듦",
      "2.0.0 — Rebuilt around a page that finds what caused a stutter and which mods are heavy"
    ]
  ],
  "v5": {
    "st": "yes",
    "ver": "2.0.0",
    "ko": "끊긴 이유와 무거운 모드를 찾아 주는 관리 페이지로 다시 만듦",
    "en": "Rebuilt around a page that finds what caused a stutter and which mods are heavy",
    "items": {
      "ko": [
        "관리 페이지가 현황·원인 찾기·기록·설정으로 나뉘고, 끊긴 이유와 무거운 모드를 순위로 보여 줌",
        "레이드를 거듭할수록 쌓이는 메모리를 메뉴에서 놓아줌",
        "EngineFixes·FuckTheseFX·FuckTheseOptics를 설치하면 그 설정이 관리 페이지에 뜸. 넣어 두었던 코드는 모두 뺌",
        "그래픽 기능은 풀 끄기만 남김(기본 꺼짐)",
        "메모리 자동 정리는 기본 꺼짐. 5.0은 게임이 레이드 중에도 스스로 청소함"
      ],
      "en": [
        "The page has Overview, Find the cause, History and Settings, and ranks stutter causes and heavy mods",
        "Memory that piles up raid after raid is let go in the menu",
        "Install EngineFixes, FuckTheseFX or FuckTheseOptics and their settings show up on the page. The bundled code is gone",
        "Only the grass switch remains from the graphics options (off by default)",
        "Automatic memory cleanup is off by default: on 5.0 the game cleans memory during raids"
      ]
    },
    "date": "2026-12-24",
    "known": {
      "ko": [
        "다른 최적화 모드의 5.0용이 아직 없어, 그 탭은 시험용 모드로 확인했습니다."
      ],
      "en": [
        "The other optimisation mods have no 5.0 build yet, so their tabs were checked with a stand-in mod."
      ]
    },
    "dl": "v2.0.0",
    "dl4": "v1.3.2"
  }
},
{
  "n": "SJ-0 «Nocturne» (Custom Injector Mods)",
  "a": "R_F",
  "side": "cs",
  "s": "2026-09-09",
  "docsEn": true,
  "lang": "ko",
  "v": "game",
  "kind": "o",
  "repo": "Custom-injector-mods",
  "what": {
    "ko": "효과를 게임 안 F12에서 직접 조절하는 커스텀 주사기입니다. 기존 주사기 수치도 한 번에 손볼 수 있습니다.",
    "en": "A custom stimulant whose effects you tune live in F12; can also adjust all vanilla stims."
  },
  "plus": {
    "ko": [
      "효과마다 사용·지속시간·강도를 슬라이더로",
      "레이드에서는 안 나오고 플리마켓·상인에서만 구함",
      "게임에 있는 모델을 그대로 써서 따로 받을 파일 없음"
    ],
    "en": [
      "Use/duration/strength sliders per effect",
      "Never drops in raids; flea market and trader only",
      "Uses an existing in-game model, no extra bundle"
    ]
  },
  "tl": [
    [
      "2026-09-09",
      "첫 버전 — F12 실시간 조절 주사기",
      "First version — live F12 tuned stim"
    ],
    [
      "2026-09-18",
      "부정 효과 제거, 출혈 제거 지속시간 추가",
      "Negative-effect removal, bleed removal duration"
    ],
    [
      "2026-12-23",
      "2.0.0 — SPT 5.0에서 쓰는 판 공개. 주사기 조정이 음식·가스 효과까지 바꾸던 것, 플리 가격 무시 고침",
      "2.0.0 — SPT 5.0 build released. Injector tuning no longer touches food or gas effects, flea price setting works"
    ],
    [
      "2026-12-29",
      "2.0.1 — 맞자마자 사라지던 효과 고침(디스코드)",
      "2.0.1 — Effects that wore off at once now last (Discord)"
    ]
  ],
  "donate": true,
  "v5": {
    "st": "yes",
    "ver": "2.0.1",
    "ko": "맞자마자 사라지던 효과 고침",
    "en": "Effects that wore off at once now last",
    "items": {
      "ko": [
        "\"받는 피해 감소\"와 \"중량 한계 증가\"가 맞자마자 사라지던 것 고침",
        "F12에서 효과를 바꾸면 아이템 정보 창에도 바로 나옴",
        "한국어로 게임할 때 녹턴 설명이 영어로 나오던 것 고침",
        "\"기존 주사기 조정\"이 음식·음료·최루 가스·동상 같은 다른 효과까지 바꾸던 것 고침",
        "서버 설정의 플리 가격이 무시되던 것 고침"
      ],
      "en": [
        "Damage reduction and the weight limit bonus no longer wear off the moment you inject",
        "The item details window now follows the effects you change in F12",
        "Nocturne's description now shows in Korean when the game is set to Korean.",
        "\"Adjust existing injectors\" no longer changes food, drink, tear gas or frostbite effects.",
        "The flea price in the server config is no longer ignored."
      ]
    },
    "date": "2026-12-29",
    "dl": "2.0.0",
    "dl4": "1.2.0",
    "known": {
      "ko": [
        "중량 한계 값은 퍼센트입니다(15 = 15%).",
        "2.0.1은 디스코드에서만 나눕니다. GitHub에 있는 5.0판은 2.0.0입니다."
      ],
      "en": [
        "The weight limit value is a percentage (15 = 15%).",
        "2.0.1 is shared on Discord only. The 5.0 build on GitHub is 2.0.0."
      ]
    }
  }
},
{
  "n": "Ali Baba's Treasure",
  "a": "R_F",
  "side": "cs",
  "s": "2026-10-10",
  "docsEn": true,
  "lang": "both",
  "v": "game",
  "kind": "o",
  "repo": "Ali-babas-Treasure",
  "what": {
    "ko": "여러 번 쓸 수 있는 만능 키카드·열쇠·출입증을 플리마켓에서 파는 모드입니다.",
    "en": "Sells reusable master keycards, keys and access passes on the flea market."
  },
  "plus": {
    "ko": [
      "키카드 문 전부·기계식 자물쇠(마크방 제외)·마크방 전용 열쇠 따로",
      "연구소·래버린스 여러 번 입장 출입증",
      "진짜 열쇠가 있으면 진짜가 먼저 쓰임",
      "F12 설정·디버그 모드, 한국어/영어"
    ],
    "en": [
      "Keycard doors, mechanical locks (minus marked rooms), and a separate marked-room key",
      "Multi-entry passes for Labs and the Labyrinth",
      "Your real key is used first if you have one",
      "F12 settings, debug mode, Korean/English"
    ]
  },
  "tl": [
    [
      "2026-10-10",
      "1.0.0~1.5.0 — 키카드·열쇠 → 마크방 열쇠 → 연구소·래버린스 출입증 → 디버그 → 맵 등장 방식 변경, 첫 공개(제작자 게임 확인)",
      "1.0.0–1.5.0 — keycard/key → marked key → Labs/Labyrinth passes → debug → new spawn method, first public release (tested in game)"
    ],
    [
      "2026-12-23",
      "2.0.0 — SPT 5.0에서 쓰는 판 공개. 플리 가격이 설정보다 비싸던 것, 가격을 내려도 그대로이던 것 고침",
      "2.0.0 — SPT 5.0 build released. Flea prices follow your setting and update right away"
    ],
    [
      "2026-12-29",
      "2.0.1 — 연구소와 미궁에 못 들어가던 출입증 고침(디스코드)",
      "2.0.1 — Passes now let you into The Lab and The Labyrinth (Discord)"
    ]
  ],
  "donate": true,
  "v5": {
    "st": "yes",
    "ver": "2.0.1",
    "ko": "연구소와 미궁에 못 들어가던 출입증 고침",
    "en": "Passes now let you into The Lab and The Labyrinth",
    "items": {
      "ko": [
        "이 모드의 출입증으로는 연구소와 미궁에 들어갈 수 없던 것 고침",
        "플리마켓 가격이 설정보다 1.5~2.5배 비싸게 나오던 것 고침",
        "F12에서 가격을 내려도 서버를 다시 켜기 전까지 매물 가격이 그대로이던 것 고침",
        "5.0에 새로 생긴 맵과 키카드 문에도 같은 규칙으로 동작",
        "클라와 서버를 zip 하나로 합침"
      ],
      "en": [
        "The passes from this mod now let you into The Lab and The Labyrinth",
        "Fixed flea prices coming out 1.5 to 2.5 times higher than your setting.",
        "Lowering a price in F12 now updates the listings right away instead of after a server restart.",
        "Works on the maps and keycard doors SPT 5.0 added.",
        "Client and server now come in one zip."
      ]
    },
    "date": "2026-12-29",
    "known": {
      "ko": [
        "2.0.1은 디스코드에서만 나눕니다. GitHub에 있는 5.0판은 2.0.0입니다.",
        "출입증으로 랩 (연구소)·미궁에 실제로 들어가는 것과, 열쇠를 요구하는 탈출구는 아직 게임에서 확인하지 못했습니다."
      ],
      "en": [
        "2.0.1 is shared on Discord only. The 5.0 build on GitHub is 2.0.0.",
        "Entering the Lab or the Labyrinth with a pass, and exits that ask for a key, have not been checked in game yet."
      ]
    },
    "dl": "2.0.0",
    "dl4": "1.5.0"
  }
},
{
  "n": "나랏말싸미 (Nalasmalssami)",
  "a": "R_F (+ FalconPilot · acidphantasm 코드 · code)",
  "side": "c",
  "s": "2026-10-10",
  "docsEn": true,
  "lang": "ko",
  "v": "game",
  "kind": "o",
  "repo": "Nalasmalssami-SPT",
  "what": {
    "ko": "아이템 태그에 한글을 쓸 수 있게 하는 모드입니다.",
    "en": "Lets you type Korean in item tags."
  },
  "plus": {
    "ko": [
      "태그 칸에서 한글이 바로 지워지던 문제 해결, 한글이 네모로 보이면 글꼴 보강",
      "태그를 이름 위에 보이기·태그 색 18개+회색 9단계(다른 두 모드 기능 포함)",
      "자주 쓰는 태그 버튼, 밝은 색 태그는 검은 글씨"
    ],
    "en": [
      "Korean no longer erased in the tag box; font fallback for □ boxes",
      "Tag over name and 18 colours + 9 greys (features from two other mods)",
      "Quick tag buttons, dark text on bright tags"
    ]
  },
  "tl": [
    [
      "2026-10-10",
      "1.0.0~1.1.4 — 한글 입력, 기능 4개 추가, 인벤토리 칸 한글 안 보이던 문제 수정(게임 확인)",
      "1.0.0–1.1.4 — Korean input, 4 features, fixed Korean missing in grid cells (tested)"
    ],
    [
      "2026-10-12",
      "1.1.5 — 태그 글자가 굵었다 얇았다 하던 문제 수정",
      "1.1.5 — tag text weight flicker fixed"
    ],
    [
      "2026-12-23",
      "2.0.0 — SPT 5.0에서 쓰는 판 공개. 한글 태그 입력, 기능 그대로",
      "2.0.0 — SPT 5.0 build released. Korean item tags, same features"
    ],
    [
      "2026-12-29",
      "2.0.1 — 태그 글자 모양과 뭉쳐 보이던 글씨 고침(디스코드)",
      "2.0.1 — Fixed tag text style and smudged text (Discord)"
    ]
  ],
  "v5": {
    "st": "yes",
    "ver": "2.0.1",
    "ko": "태그 글자 모양과 뭉쳐 보이던 글씨 고침",
    "en": "Fixed tag text style and smudged text",
    "items": {
      "ko": [
        "태그 글자 모양을 \"테두리\"에서 \"깔끔하게\"로 되돌려도 바뀌지 않던 것 고침",
        "밝은 색 태그에서 검은 글씨가 뭉쳐 보이던 것 고침",
        "기능과 F12 설정은 1.1.5와 같습니다.",
        "\"한글 태그 입력 허용\"을 꺼도 5.0에서는 한글이 써집니다. 5.0은 게임이 원래 한글을 허용하기 때문이며, 이때는 특수 문자만 걸러집니다."
      ],
      "en": [
        "Switching the tag text style from Outline back to Clean now takes effect",
        "Black text on bright tags no longer looks smudged",
        "Features and F12 settings are the same as 1.1.5.",
        "Korean can be typed even with the Korean input option turned off, because SPT 5.0 allows it by default. Only special characters are filtered then."
      ]
    },
    "date": "2026-12-29",
    "dl": "2.0.0",
    "dl4": "1.1.5",
    "known": {
      "ko": [
        "2.0.1은 디스코드에서만 나눕니다. GitHub에 있는 5.0판은 2.0.0입니다."
      ],
      "en": [
        "2.0.1 is shared on Discord only. The 5.0 build on GitHub is 2.0.0."
      ]
    }
  }
},
{
  "n": "K2-Project-Original",
  "a": "R_F",
  "side": "s",
  "s": "2026-10-16",
  "docsEn": true,
  "lang": "both",
  "v": "game",
  "kind": "o",
  "repo": "K2-Project-Original",
  "donate": true,
  "what": {
    "ko": "대우 K2 소총과 전용 부품 11종, K201 유탄발사기를 추가합니다(피스키퍼 판매).",
    "en": "Adds the Daewoo K2 rifle, 11 parts and the K201 grenade launcher (sold by Peacekeeper)."
  },
  "plus": {
    "ko": [
      "오른쪽 개머리판 접기·왼쪽 조정간·탄창 곧게 넣기 같은 K2 전용 동작",
      "숙련도별 장전"
    ],
    "en": [
      "K2-specific animations: right-side stock fold, left selector, straight mag insert",
      "Reload by skill level"
    ]
  },
  "tl": [
    [
      "2026-10-18",
      "v1.0.0 첫 정식 릴리즈",
      "v1.0.0 first release"
    ],
    [
      "2026-12-23",
      "2.0.0 — SPT 5.0에서 쓰는 판 공개. 모양 파일을 5.0에 맞춤, 성능은 그대로",
      "2.0.0 — SPT 5.0 build released. Models converted for 5.0, stats unchanged"
    ],
    [
      "2026-12-29",
      "2.0.1 — 세로로 서 있던 K201 아이콘 고침",
      "2.0.1 — The K201 icon no longer stands upright"
    ]
  ],
  "v5": {
    "st": "yes",
    "ver": "2.0.1",
    "ko": "세로로 서 있던 K201 아이콘 고침",
    "en": "The K201 icon no longer stands upright",
    "items": {
      "ko": [
        "K201 유탄발사기의 아이콘이 세로로 서서 나오던 것 고침. 총의 성능은 그대로",
        "총과 부품의 모양 파일 17개를 5.0에 맞춤. 옛 파일은 5.0에서 총이 보이지 않고 쏠 수 없습니다.",
        "성능과 동작은 1.0.0과 같습니다.",
        "설치하기 전에 옛 \"SPT_Runtime/user/mods/K2-Project-Original\" 폴더를 지우십시오."
      ],
      "en": [
        "The K201 grenade launcher icon no longer stands upright. Stats are unchanged",
        "All 17 model files converted for SPT 5.0. With the old files the gun is invisible and cannot fire.",
        "Stats and animations are the same as 1.0.0.",
        "Delete the old \"SPT_Runtime/user/mods/K2-Project-Original\" folder before installing."
      ]
    },
    "date": "2026-12-29",
    "dl": "2.0.1",
    "dl4": "1.0.0"
  }
},
{
  "n": "장비 강화 (Gear Enhance)",
  "a": "R_F",
  "side": "cs",
  "s": "2026-10-22",
  "docsEn": true,
  "lang": "multi",
  "v": "game",
  "kind": "o",
  "repo": "Gear_Enhance",
  "donate": true,
  "what": {
    "ko": "창고의 무기·방어구를 우클릭해 성공률·비용을 보고 강화하는 모드입니다.",
    "en": "Right-click weapons and armor in your stash to enhance them, with odds and costs shown."
  },
  "plus": {
    "ko": [
      "일반 강화 → ★★·★★★ 진화 → 초월 → 신화까지 단계",
      "재료로 성공률 올리기, 파괴·하락 방지권, 강화 보험·프레스티지 보험",
      "한국어·영어·러시아어·중국어, 번역 파일로 새 언어 추가 가능"
    ],
    "en": [
      "Tiers from normal → ★★/★★★ evolution → transcendence → mythic",
      "Materials raise odds; protection tickets; enhancement and prestige insurance",
      "Korean, English, Russian, Chinese; add languages via translation files"
    ]
  },
  "tl": [
    [
      "2026-10-22",
      "1.0.0 첫 정식 릴리즈",
      "1.0.0 first release"
    ],
    [
      "2026-10-23",
      "1.1.0 — 한국어/영어 전환",
      "1.1.0 — Korean/English switch"
    ],
    [
      "2026-10-24",
      "1.2.0~1.3.0 — 방탄판 함께 강화, 초월 강화",
      "1.2.0–1.3.0 — plates enhanced with armor, transcendence"
    ],
    [
      "2026-10-26",
      "1.4.0 — 탭 화면, 신화, 강화 보험, 프레스티지 보험",
      "1.4.0 — tabbed window, mythic, insurance, prestige insurance"
    ],
    [
      "2026-10-27",
      "1.4.1 — 러시아어·중국어 추가",
      "1.4.1 — Russian and Chinese"
    ],
    [
      "2026-10-28",
      "1.4.2 — 터미널 레이드 뒤 강화 기록이 지워지던 문제 수정",
      "1.4.2 — enhancement records lost after Terminal raids fixed"
    ],
    [
      "2026-10-31",
      "1.4.3 — EquipmentIsEternal 호환",
      "1.4.3 — EquipmentIsEternal compatibility"
    ],
    [
      "2026-12-23",
      "2.0.0 — SPT 5.0에서 쓰는 판 공개. 1.4.3 기능 그대로, 강화 기록도 이어짐(클라·서버 같이 교체)",
      "2.0.0 — SPT 5.0 build released. Same features as 1.4.3, records carry over (update client and server together)"
    ],
    [
      "2026-12-24",
      "2.0.1 — 바라클라바 초월 멈춤, 발사 속도 초월, 신화 추가 보호 부위 고침",
      "2.0.1 — Balaclava slowdown, fire rate transcendence and mythic protection fixed"
    ],
    [
      "2026-12-29",
      "2.0.2 — 은신처에 맨손으로 들어갈 때 나던 오류 고침(디스코드)",
      "2.0.2 — Fixed an error when entering the hideout with empty hands (Discord)"
    ]
  ],
  "v5": {
    "st": "yes",
    "ver": "2.0.2",
    "ko": "은신처에 맨손으로 들어갈 때 나던 오류 고침",
    "en": "Fixed an error when entering the hideout with empty hands",
    "items": {
      "ko": [
        "은신처에 처음 들어가 맨손일 때 게임 오류가 나던 것 고침. 강화 기록은 그대로 이어짐",
        "방어 등급이 없는 장비를 초월하면 깜빡이고 게임이 느려지던 것 고침",
        "게임을 켠 직후부터 강화 효과가 적용됨",
        "총기 3성 초월의 발사 속도 증가가 실제로 적용됨(이미 초월한 총 포함)",
        "신화 추가 보호 부위가 방탄재가 붙박이인 방탄복·헬멧에도 적용됨",
        "레이드를 거듭할수록 메모리가 쌓이던 것 고침",
        "클라와 서버를 둘 다 2.0.1로 바꿔야 합니다."
      ],
      "en": [
        "Fixed a game error when you first entered the hideout with empty hands. Your enhancement records carry over",
        "Transcending gear without an armor class no longer makes it flicker and slow the game down",
        "Enhancement effects apply right after starting the game",
        "The fire rate bonus of weapon 3-star transcendence works, including weapons you already transcended",
        "Extra protected areas of mythic gear work on armor and helmets with built-in protection",
        "Memory no longer piles up raid after raid",
        "Update both client and server to 2.0.1."
      ]
    },
    "date": "2026-12-29",
    "dl": "2.0.1",
    "dl4": "1.4.3",
    "known": {
      "ko": [
        "2.0.2은 디스코드에서만 나눕니다. GitHub에 있는 5.0판은 2.0.1입니다."
      ],
      "en": [
        "2.0.2 is shared on Discord only. The 5.0 build on GitHub is 2.0.1."
      ]
    }
  }
},
{
  "n": "SPT-ToolPackage",
  "a": "R_F",
  "side": "t",
  "s": "2026-11-05",
  "docsEn": true,
  "lang": "both",
  "v": "game",
  "kind": "o",
  "repo": "SPT-ToolPackage",
  "what": {
    "ko": "백업·오류 진단·로그 묶음·모드 켜고 끄기 등 SPT 관리 도구 8개를 EXE 하나로 묶은 프로그램입니다.",
    "en": "Eight SPT management tools (backup, diagnosis, log pack, mod toggle…) in one EXE."
  },
  "plus": {
    "ko": [
      "파이썬 없이 더블클릭으로 실행",
      "문제 모드 찾기, 캐시 청소, 모드 아이템 조정, 상인 퀘스트 일괄 변경",
      "자동/한국어/English 선택"
    ],
    "en": [
      "Runs by double-click, no Python",
      "Find problem mods, clean caches, tweak modded items, bulk-set trader quests",
      "Auto / Korean / English"
    ]
  },
  "tl": [
    [
      "2026-11-05",
      "v1.0 첫 공개",
      "v1.0 first release"
    ],
    [
      "2026-12-24",
      "1.2 — 도구 8개를 SPT 5.0과 4.x 양쪽에서 씀",
      "1.2 — All 8 tools run on both SPT 5.0 and 4.x"
    ]
  ],
  "donate": true,
  "v5": {
    "st": "yes",
    "ver": "1.2",
    "ko": "도구 8개를 SPT 5.0과 4.x 양쪽에서 씀",
    "en": "All 8 tools run on both SPT 5.0 and 4.x",
    "items": {
      "ko": [
        "오류 진단이 SPT 판이 다른 모드, 서버 쪽을 빠뜨린 모드, 5.0에서 효과가 없는 패치를 찾아 줌",
        "백업에 모드가 저장한 자료와 게임 설정도 들어감",
        "찌꺼기 청소가 아이템 아이콘 캐시와 5.0 게임 기록도 정리함"
      ],
      "en": [
        "Doctor finds mods made for another SPT version, client mods missing their server half, and patches that have no effect on 5.0",
        "Backup includes data saved by mods and your game settings",
        "Junk Cleaner also clears the item icon cache and 5.0 game logs"
      ]
    },
    "date": "2026-12-24",
    "dl": "v1.2",
    "dl4": "v1.2"
  }
},
{
  "site": {
    "main": "https://danyhappy564-cmyk.github.io/Gravity/",
    "arca": "https://danyhappy564-cmyk.github.io/Gravity/arca/"
  },
  "n": "Gravity",
  "a": "R_F",
  "side": "cs",
  "s": "2026-11-11",
  "docsEn": true,
  "lang": "both",
  "v": "game",
  "kind": "o",
  "repo": "Gravity",
  "donate": true,
  "what": {
    "ko": "레이드에 어떤 봇이 언제, 어디서, 무엇을 들고 나오는지 웹 화면에서 정하는 모드입니다.",
    "en": "Decide in a web page which bots appear in your raids, when, where, and what they carry."
  },
  "plus": {
    "ko": [
      "맵마다 PMC·스캐브·보스의 인원, 확률, 나오는 시각을 정함",
      "봇 장비를 레벨과 티어에 맞춰 조립하고, 모드 아이템도 섞을 수 있음",
      "AppleTree: 봇이 입을 장비 세트를 직접 만들어 입힘",
      "봇 미리보기: 레이드와 같은 방법으로 봇 10명을 만들어 장비·탄·가방 속까지 미리 봄",
      "PMC 난이도를 모두 같게, 봇 티어별, 내 레벨별로 정함",
      "프리셋 저장·나눔, 레이드 미리보기 타임라인, 한국어·영어 화면"
    ],
    "en": [
      "Set counts, chances and timing of PMCs, scavs and bosses per map",
      "Bot gear is built to match level and tier, with modded items if you want them",
      "AppleTree: build your own gear sets and have bots wear them",
      "Bot preview: rolls ten bots the way a raid makes them, down to ammo and backpack items",
      "PMC difficulty: same for all, by bot gear tier, or by your level",
      "Save and share presets, preview a raid on a timeline, Korean and English pages"
    ]
  },
  "tl": [
    [
      "2026-11-11",
      "1.0.0 첫 공개",
      "1.0.0 first release"
    ],
    [
      "2026-11-14",
      "1.0.5 — 보스 맵별 확률, 의상 탭",
      "1.0.5 — boss chance per map, clothing tab"
    ],
    [
      "2026-11-21",
      "1.1.0 — 고티어 봇 총에 조준경이 빠지던 것 고침, 낱개 탄약",
      "1.1.0 — missing sights on high-tier bot guns fixed, loose ammo"
    ],
    [
      "2026-11-25",
      "1.1.3 — UNTAR 관리, 맵별 상한 표",
      "1.1.3 — UNTAR control, per-map cap table"
    ],
    [
      "2026-12-04",
      "1.1.9 — 자동 티어 개편, 방탄 등급 거르기, 총에 맞는 부착물만 보기",
      "1.1.9 — new automatic tiers, armor class filter, show only parts that fit a gun"
    ],
    [
      "2026-12-06",
      "1.2.0 — 쉬움 메뉴와 첫 방문 안내, 티어별 블랙리스트",
      "1.2.0 — easy menu and first-visit guide, blacklist per tier"
    ],
    [
      "2026-12-08",
      "1.2.1 — 기다리는 PMC가 스캐브 보충을 막던 문제 고침",
      "1.2.1 — waiting PMCs no longer block scav refills"
    ],
    [
      "2026-12-19",
      "1.3.0 — AppleTree 장비 세트, 맞지 않는 부품 막기, 보스 호위 수(SPT 4.1 마지막 배포)",
      "1.3.0 — AppleTree gear sets, blocks parts that don't fit, boss guard counts (last SPT 4.1 release)"
    ],
    [
      "2026-12-22",
      "2.0.0 — SPT 5.0에서 쓰는 판 공개. 1.3.0 기능 전부에 불 꺼진 연구소, 게임 기본 팩션, 스커지, 할로윈 좀비판 추가",
      "2.0.0 — SPT 5.0 build released. Everything in 1.3.0, plus the blackout Lab, game factions, Scourge and Halloween zombie raids"
    ],
    [
      "2026-12-24",
      "2.0.1 — USEC와 BEAR가 다시 싸움, 블랙아웃 랩 소리 고침",
      "2.0.1 — USEC and BEAR fight again, Blackout Lab sound fixed"
    ],
    [
      "2026-12-25",
      "2.0.2 — 난이도 탭과 봇 가방 설정, 봇 무장이 난이도를 따라가던 것 고침",
      "2.0.2 — Difficulty tab and bot backpack setting, bot gear no longer drifts with difficulty"
    ],
    [
      "2026-12-25",
      "2.0.3 — 같은 분대 PMC끼리 쏘던 것, 시작 스캐브가 안 나오던 것 고침",
      "2.0.3 — PMC squads no longer shoot each other, starting scavs spawn again"
    ],
    [
      "2026-12-26",
      "2.0.4 — 낮은 티어 PMC가 티어보다 좋은 탄을 들던 것 고침",
      "2.0.4 — low-tier PMCs no longer carry ammo above their tier"
    ],
    [
      "2026-12-26",
      "2.0.5 — 도중에 멎던 스캐브 보충, 조준경 없이 나오던 PMC, 그라운드 제로의 PMC 싸움 고침",
      "2.0.5 — fixed scav refills that stopped, PMCs without sights, and PMC fights on Ground Zero"
    ],
    [
      "2026-12-27",
      "2.0.6 — 봇 미리보기와 게임 안 AppleTree 창, PMC가 스캐브를 다시 공격함",
      "2.0.6 — bot preview, in-game AppleTree window, PMCs attack scavs again"
    ],
    [
      "2026-12-28",
      "2.0.7 — 봇 진영끼리의 적대 관계를 직접 정함, 방탄판이 비던 것 고침",
      "2.0.7 — decide which bot sides fight each other, missing armor plates fixed"
    ],
    [
      "2026-12-30",
      "2.0.8 — 레이드 중에 오는 PMC를 플레이어 시작 지점에서만, AppleTree 부품 빼기와 후보 가져오기",
      "2.0.8 — mid-raid PMCs at player spawns only, quicker part removal and shared choices in AppleTree"
    ],
    [
      "2027-01-02",
      "2.0.9 — AppleTree 부착물을 봇마다 다르게, 무게 한꺼번에 바꾸기, 협동과 낮은 티어 장비 고침",
      "2.0.9 — attachments that vary per bot, change several weights at once, co-op and low-tier gear fixes"
    ]
  ],
  "v5": {
    "st": "yes",
    "ver": "2.0.9",
    "ko": "AppleTree 부착물을 봇마다 다르게, 무게 한꺼번에 바꾸기, 협동과 낮은 티어 장비 고침",
    "en": "Attachments that vary per bot, change several weights at once, co-op and low-tier gear fixes",
    "items": {
      "ko": [
        "AppleTree: 총은 정한 그대로 두고 부착물만 Gravity가 봇마다 다르게 고르게 할 수 있음",
        "봇별 아이템 표에서 여러 아이템의 무게를 한꺼번에 바꿈",
        "60발 이상 탄창이 낮은 티어 PMC에게 나오던 것과 T1~T3 USEC가 거의 PACA만 입던 것 고침",
        "저격 스캐브 인원의 최소와 최대가 같으면 확률 100%에서도 안 나오던 것 고침",
        "협동에서 한 사람만 블랙아웃 랩이나 좀비판으로 들어가던 것 고침(실제 협동 판에서는 아직 확인 못 함)",
        "웨이브 PMC 위치에 \"플레이어 시작 지점만\"을 더함. 맵마다 따로 정하고 기본값은 그대로",
        "AppleTree: 세트 카드의 부품 사진에서 X로 바로 빼고 10초 안에 되돌림",
        "AppleTree: 다른 세트의 총이나 장비를 한 칸의 후보로 가져옴. 끌어다 놓아도 됨",
        "구경이 다른 총을 후보로 둔 세트에서 안 맞는 예비 탄창이 가던 것 고침",
        "적대 관계 화면: 봇 진영 14개가 서로 적인지, 중립인지, 아군인지를 고정하거나 퍼센트로 정함. SAIN이 이 일을 맡으면 Gravity는 자동으로 비켜섬",
        "PMC가 블랙 디비전·웨지·러시아군과 서로 지나치던 것 고침",
        "방탄판 확률을 100%로 두었는데도 판이 비던 것 고침",
        "탄창 없이 나오는 총과 약실이 빈 리볼버 고침",
        "스폰만, 또는 장비만 끄는 스위치를 두 화면 맨 위에도 둠",
        "기본 제공 장비 프리셋 Realistic Live-like를 뺌. 이미 적용한 장비 설정은 그대로 남음"
      ],
      "en": [
        "AppleTree: keep the gun you chose and let Gravity vary the attachments for each bot",
        "Change the weights of several items at once in the per-bot tables",
        "Magazines of 60 rounds or more no longer reach low-tier PMCs, and T1–T3 USEC wear more than the PACA",
        "Sniper scavs spawn again when their min and max counts are the same",
        "A co-op group now gets the same Blackout Lab or zombie raid (not yet tried in a real co-op raid)",
        "New \"Player spawns only\" choice for wave PMCs, set per map. The default has not changed",
        "AppleTree: remove a part with the X on its picture on the set card, with 10 seconds to undo",
        "AppleTree: take guns and gear from another set as choices for a slot, also by dragging",
        "Sets with guns of different calibers no longer give bots spare magazines that do not fit",
        "\"Who fights whom\" page: set each of 14 bot sides as enemy, neutral or friend, fixed or as a percentage. Gravity steps aside when SAIN handles this",
        "PMCs no longer walk past Black Division, Wedge and the Russian soldiers",
        "Armor plates no longer go missing with the plate chance at 100%",
        "Fixed guns without a magazine and revolvers with empty chambers",
        "Switches to turn off only spawns or only loadouts are now at the top of both pages",
        "The built-in loadout preset Realistic Live-like is removed. Loadout settings you already applied stay"
      ]
    },
    "date": "2027-01-02",
    "dl": "v2.0.9",
    "dl4": "v1.3.0",
    "known": {
      "ko": [
        "\"플레이어 시작 지점만\"은 빈 자리가 날 때까지 기다리므로 PMC가 늦게 오거나 덜 올 수 있습니다. 숲과 연구소에서 특히 그렇습니다.",
        "Season Backport의 새 맵 End of the Line과 새 보스 포보디르는 지원하지 않고 그대로 둡니다.",
        "서버와 클라이언트는 2.0.x끼리만 맞습니다. 둘 다 같이 바꿔 주세요.",
        "Fika도 계속 지원합니다. 문제가 생기면 이슈 탭에 로그 파일을 꼭 같이 올려 주세요."
      ],
      "en": [
        "With \"Player spawns only\", squads wait for a free point, so PMCs can come late or in smaller numbers. This shows most on Woods and Labs.",
        "Season Backport's new map End of the Line and new boss Povodyr are not supported and are left alone.",
        "Server and client must both be 2.0.x. Update them together.",
        "Fika support continues. If something breaks, please attach your log files on the Issues tab."
      ]
    }
  }
},
{
  "n": "Right Now",
  "a": "R_F",
  "side": "c",
  "s": "2026-12-29",
  "docsEn": true,
  "v": "game",
  "what": {
    "ko": "임무를 안 했어도 쇄빙선, 미궁(래버린스), 터미널을 지도 화면에서 바로 고르는 모드입니다.",
    "en": "Pick Icebreaker, Labyrinth and Terminal straight from the map screen, whatever your quest progress."
  },
  "plus": {
    "ko": [
      "쇄빙선과 미궁은 처음부터 열려 있고 입장 아이템이 없어도 됩니다. 가지고 있어도 쓰지 않습니다.",
      "터미널은 처음에 닫혀 있습니다. F12에서 켭니다.",
      "End of the Line은 Season Backport를 깔았을 때만 나옵니다.",
      "F12에서 맵마다 열기와 입장 아이템을 따로 켜고 끕니다. 끄면 게임 원래 규칙으로 돌아갑니다."
    ],
    "en": [
      "Icebreaker and Labyrinth are open from the start and need no entry item. If you carry the item, it is not used up.",
      "Terminal is closed at first. Turn it on in F12.",
      "End of the Line is only shown when Season Backport is installed.",
      "F12 has separate switches per map for opening it and for the entry item. Off means the game's own rules."
    ]
  },
  "tl": [
    [
      "2026-12-29",
      "1.0.0 — SPT 5.0에서 쓰는 판 공개(디스코드)",
      "1.0.0 — SPT 5.0 build released (Discord)"
    ]
  ],
  "kind": "o",
  "lang": "both",
  "dlDiscord": true,
  "donate": true,
  "v5": {
    "st": "yes",
    "ver": "1.0.0",
    "date": "2026-12-29",
    "known": {
      "ko": [
        "터미널은 게임의 마지막 이야기 임무입니다. 들어가면 이야기용 아이템 5개가 지워지고 입고 있던 장비를 빼앗깁니다. 레이드에서 얻은 것은 저장되지 않고 열린 탈출구도 없습니다. 준비가 되었을 때만 켜 주세요.",
        "미궁과 End of the Line은 PMC로만 들어갑니다.",
        "Fika에서는 아직 확인하지 못했습니다."
      ],
      "en": [
        "Terminal is the game's final story mission. Entering removes five story items from your profile and takes the gear you are wearing. Nothing from the raid is saved and no extract is open. Turn it on only when you are ready.",
        "Labyrinth and End of the Line are PMC only.",
        "Not tested with Fika yet."
      ]
    }
  },
  "note": {
    "ko": "아이디어: acidphantasm님의 Enable Labyrinth (코드는 새로 썼습니다).",
    "en": "Idea from Enable Labyrinth by acidphantasm (the code was written from scratch)."
  }
},
{
  "n": "Keep Healing",
  "a": "R_F",
  "side": "c",
  "s": "2026-12-23",
  "docsEn": true,
  "v": "game",
  "what": {
    "ko": "구급상자를 한 번 쓰면 다친 부위를 모두 나을 때까지 이어서 치료하는 모드입니다.",
    "en": "Use a med kit once and it keeps going until every injured part is healed."
  },
  "plus": {
    "ko": [
      "수술 도구도 파괴된 부위가 더 있으면 이어서 씁니다. F12에서 끌 수 있습니다.",
      "부위와 부위 사이에 쉬는 시간을 F12에서 정합니다. 처음 값은 0초입니다.",
      "치료 중에 무기 키를 누르면 지금 부위까지만 치료하고 멈춥니다."
    ],
    "en": [
      "Surgery kits also move on to the next destroyed limb. You can turn this off in F12.",
      "Set the pause between body parts in F12. The default is 0 seconds.",
      "Press a weapon key while healing to stop after the current part."
    ]
  },
  "tl": [
    [
      "2026-12-25",
      "1.0.0 — SPT 5.0에서 쓰는 판 공개(디스코드)",
      "1.0.0 — SPT 5.0 build released (Discord)"
    ]
  ],
  "kind": "o",
  "lang": "ko",
  "dlDiscord": true,
  "donate": true,
  "v5": {
    "st": "yes",
    "ver": "1.0.0",
    "date": "2026-12-25"
  }
},
{
  "n": "Bot Grenade Spread",
  "a": "R_F",
  "side": "c",
  "s": "2026-12-24",
  "docsEn": true,
  "v": "game",
  "what": {
    "ko": "봇이 던지는 수류탄을 더 많이 빗나가게 하는 모드입니다.",
    "en": "Makes grenades thrown by bots land further off target."
  },
  "plus": {
    "ko": [
      "빗나가는 정도를 F12에서 0~10배로 정합니다. 처음 값은 2배입니다.",
      "0이면 게임 그대로입니다. 1보다 작은 값은 봇이 더 정확하게 던집니다."
    ],
    "en": [
      "Set the miss multiplier from 0 to 10 in F12. The default is 2.",
      "0 leaves the game as is. Values below 1 make bots more accurate."
    ]
  },
  "tl": [
    [
      "2026-12-25",
      "1.0.0 — SPT 5.0에서 쓰는 판 공개(디스코드)",
      "1.0.0 — SPT 5.0 build released (Discord)"
    ]
  ],
  "kind": "o",
  "lang": "ko",
  "dlDiscord": true,
  "donate": true,
  "v5": {
    "st": "yes",
    "ver": "1.0.0",
    "date": "2026-12-25"
  }
},
{
  "n": "Medical Attention",
  "a": "jbs4bmx",
  "side": "cs",
  "s": "2026-12-23",
  "docsEn": true,
  "v": "game",
  "orig": "https://github.com/jbs4bmx/MedicalAttention",
  "what": {
    "ko": "구급상자·수술 도구·붕대·진통제·주사기의 용량과 효과를 키우는 모드입니다.",
    "en": "Makes med kits, surgery kits, bandages, painkillers and injectors last longer and do more."
  },
  "tl": [
    [
      "2026-12-25",
      "5.0.0 — SPT 5.0에서 쓰는 판 공개(디스코드)",
      "5.0.0 — SPT 5.0 build released (Discord)"
    ]
  ],
  "kind": "p",
  "lang": "ko",
  "dlDiscord": true,
  "v5": {
    "st": "yes",
    "ver": "5.0.0",
    "date": "2026-12-25",
    "items": {
      "ko": [
        "약품마다 용량, 한 번에 낫는 양, 지혈·골절 치료 여부를 설정 파일에서 정합니다.",
        "치료하면서 달리기와 수술하면서 걷기를 F12에서 켜고 끕니다.",
        "설정 파일은 SPT_Runtime/user/mods/MedicalAttention/config.jsonc 입니다. 고친 뒤 서버를 다시 켭니다."
      ],
      "en": [
        "Set the capacity, healing rate, and bleeding or fracture treatment of each item in the config file.",
        "Running while healing and walking during surgery can be toggled in F12.",
        "The config file is SPT_Runtime/user/mods/MedicalAttention/config.jsonc. Restart the server after editing it."
      ]
    },
    "known": {
      "ko": [
        "약품 값을 바꾸는 다른 모드와 함께 쓰면 값이 서로 덮일 수 있습니다."
      ],
      "en": [
        "Other mods that change medical items may overwrite these values."
      ]
    }
  }
},
{
  "n": "Continuous Load Ammo",
  "a": "ozen-m",
  "side": "c",
  "s": "2026-12-24",
  "docsEn": true,
  "v": "game",
  "orig": "https://github.com/ozen-m/SPT-ContinuousLoadAmmo",
  "what": {
    "ko": "인벤토리를 닫고 걸으면서 탄창에 탄을 넣는 모드입니다.",
    "en": "Load magazines while walking, with the inventory closed."
  },
  "tl": [
    [
      "2026-12-25",
      "2.0.0 — SPT 5.0에서 쓰는 판 공개(디스코드)",
      "2.0.0 — SPT 5.0 build released (Discord)"
    ]
  ],
  "kind": "p",
  "lang": "ko",
  "dlDiscord": true,
  "v5": {
    "st": "yes",
    "ver": "2.0.0",
    "date": "2026-12-25",
    "items": {
      "ko": [
        "K 키를 누르면 인벤토리를 열지 않고 바로 탄을 넣습니다. 누른 채 휠을 굴리면 탄을 고릅니다.",
        "마우스를 누르거나 무기를 꺼내면 멈춥니다.",
        "탄과 탄창은 조끼·주머니·보안 컨테이너에 있어야 합니다."
      ],
      "en": [
        "Press K to load ammo without opening the inventory. Hold it and scroll to pick the ammo.",
        "Click or pull out your weapon to stop.",
        "The ammo and magazine must be in your rig, pockets or secure container."
      ]
    },
    "known": {
      "ko": [
        "원작자가 5.0용으로 고치고 있는 코드를 빌드한 것입니다. 정식 5.0판이 나오면 그것으로 바꾸십시오."
      ],
      "en": [
        "Built from the author's own SPT 5.0 work in progress. Switch to the official release when it comes out."
      ]
    }
  }
},
{
  "n": "Mag Retention Reload",
  "a": "Tosox",
  "side": "c",
  "s": "2026-12-24",
  "docsEn": true,
  "v": "game",
  "orig": "https://github.com/Tosox/SPT-MagRetentionReload",
  "what": {
    "ko": "재장전할 때 빼낸 탄창을 바닥에 버리지 않고 조끼에 다시 넣는 모드입니다.",
    "en": "Puts the old magazine back in your rig on reload instead of dropping it."
  },
  "tl": [
    [
      "2026-12-25",
      "1.3.1 — SPT 5.0에서 쓰는 판 공개(디스코드)",
      "1.3.1 — SPT 5.0 build released (Discord)"
    ]
  ],
  "kind": "p",
  "lang": "ko",
  "dlDiscord": true,
  "v5": {
    "st": "yes",
    "ver": "1.3.1",
    "date": "2026-12-25",
    "items": {
      "ko": [
        "새 탄창이 있던 자리에 빼낸 탄창을 넣습니다.",
        "넣을 자리가 없어 탄창을 잃으면 알려 줍니다."
      ],
      "en": [
        "The old magazine goes into the slot the new one came from.",
        "Tells you when a magazine is lost because there was no room."
      ]
    },
    "known": {
      "ko": [
        "멀티플레이(Fika) 맞춤 부분은 뺐습니다."
      ],
      "en": [
        "The Fika sync part was removed."
      ]
    }
  }
},
{
  "n": "Container Quick Loot",
  "a": "CactusPie · hayk4700",
  "side": "c",
  "s": "2026-12-24",
  "docsEn": true,
  "v": "game",
  "orig": "https://github.com/hayk4700/CactusPie.ContainerQuickLoot",
  "what": {
    "ko": "주운 물건을 꼬리표를 단 상자로 바로 보내는 모드입니다.",
    "en": "Sends looted items straight into containers you tagged."
  },
  "tl": [
    [
      "2026-12-25",
      "2.9.1 — SPT 5.0에서 쓰는 판 공개(디스코드)",
      "2.9.1 — SPT 5.0 build released (Discord)"
    ]
  ],
  "kind": "p",
  "lang": "ko",
  "dlDiscord": true,
  "v5": {
    "st": "yes",
    "ver": "2.9.1",
    "date": "2026-12-25",
    "items": {
      "ko": [
        "상자를 우클릭해 태그를 @loot로 정하면, 레이드에서 줍거나 Ctrl+클릭한 물건이 그 상자로 들어갑니다.",
        "@loot1, @loot2처럼 숫자를 붙이면 작은 숫자부터 채웁니다.",
        "돈과 탄은 상자 안의 같은 묶음에 합칩니다."
      ],
      "en": [
        "Right-click a container and set its tag to @loot. Items you pick up or Ctrl+click in a raid go into it.",
        "Add a number (@loot1, @loot2) to set the order. Lower numbers fill first.",
        "Money and ammo merge into stacks already in the container."
      ]
    }
  }
},
{
  "n": "Better Night & Thermal Vision",
  "a": "Klamist",
  "side": "c",
  "s": "2026-12-24",
  "docsEn": true,
  "v": "game",
  "orig": "https://github.com/Klamist/BetterNightThermalVision",
  "what": {
    "ko": "야간투시경과 열상 장비의 화면을 깨끗하게 바꾸는 모드입니다.",
    "en": "Cleans up the picture of night vision and thermal gear."
  },
  "tl": [
    [
      "2026-12-25",
      "3.1.1 — SPT 5.0에서 쓰는 판 공개(디스코드)",
      "3.1.1 — SPT 5.0 build released (Discord)"
    ]
  ],
  "kind": "p",
  "lang": "ko",
  "dlDiscord": true,
  "v5": {
    "st": "yes",
    "ver": "3.1.1",
    "date": "2026-12-25",
    "items": {
      "ko": [
        "흐림, 지직거림, 끊기는 화면, 검은 테두리를 끄고 켭니다.",
        "T-7 열상의 색을 고릅니다. 붉은색과 보라~노랑도 있습니다.",
        "열상 조준경으로 보이는 거리와, 야간투시경을 쓰고 배율경을 볼 때의 밝기를 정합니다."
      ],
      "en": [
        "Turn blur, noise, the low frame rate effect and the black mask on or off.",
        "Pick the T-7 thermal palette, including red-hot and ironbow.",
        "Set the thermal scope range and how bright magnified scopes look under night vision."
      ]
    }
  }
},
{
  "n": "Skill Distribution",
  "a": "danx91",
  "side": "cs",
  "s": "2026-12-23",
  "docsEn": true,
  "v": "part",
  "orig": "https://github.com/danx91/SkillDistribution",
  "what": {
    "ko": "만렙이 된 스킬에서 얻는 경험치를 다른 스킬에 나눠 주는 모드입니다.",
    "en": "Shares the XP of maxed skills with your other skills."
  },
  "tl": [
    [
      "2026-12-25",
      "2.0.2 — SPT 5.0에서 쓰는 판 공개(디스코드)",
      "2.0.2 — SPT 5.0 build released (Discord)"
    ]
  ],
  "kind": "p",
  "lang": "en",
  "dlDiscord": true,
  "v5": {
    "st": "yes",
    "ver": "2.0.2",
    "date": "2026-12-25",
    "items": {
      "ko": [
        "나누는 방식, 받을 스킬 수, 배수를 정합니다.",
        "설정은 서버를 켠 뒤 https://127.0.0.1:6969/skilldistribution 에서 바꿉니다."
      ],
      "en": [
        "Choose how XP is shared, how many skills get it, and the multipliers.",
        "Change the settings at https://127.0.0.1:6969/skilldistribution while the server is running."
      ]
    },
    "known": {
      "ko": [
        "경험치가 실제로 나뉘는 것은 5.0 게임에서 아직 확인하지 못했습니다."
      ],
      "en": [
        "Actual XP sharing has not been checked in SPT 5.0 yet."
      ]
    }
  }
},
{
  "n": "Hideout Shootout",
  "a": "emilanderss0n",
  "side": "c",
  "s": "2026-12-24",
  "docsEn": true,
  "v": "game",
  "orig": "https://github.com/emilanderss0n/spt-hideout-shootout",
  "what": {
    "ko": "은신처 사격장에서 스캐브 표적을 세워 놓고 쏘는 모드입니다.",
    "en": "Spawns scav targets to shoot at in the hideout shooting range."
  },
  "tl": [
    [
      "2026-12-25",
      "1.8.0 — SPT 5.0에서 쓰는 판 공개(디스코드)",
      "1.8.0 — SPT 5.0 build released (Discord)"
    ]
  ],
  "kind": "p",
  "lang": "ko",
  "dlDiscord": true,
  "v5": {
    "st": "yes",
    "ver": "1.8.0",
    "date": "2026-12-25",
    "items": {
      "ko": [
        "사격장에 들어가 F11을 누르면 보고 있는 쪽에 표적이 섭니다. 다시 누르면 새 표적으로 바뀝니다.",
        "사격장 밖으로 걸어 나가도 총을 내리지 않습니다. ESC를 누르면 끝납니다.",
        "키, 거리, 표적이 보는 방향을 F12에서 바꿉니다."
      ],
      "en": [
        "Enter the shooting range and press F11 to place a target where you look. Press it again to replace it.",
        "Your weapon stays up when you walk out of the range. Press ESC to finish.",
        "Change the key, distance and facing in F12."
      ]
    },
    "known": {
      "ko": [
        "5.0판은 서버 모드가 필요 없습니다."
      ],
      "en": [
        "The SPT 5.0 build needs no server mod."
      ]
    }
  }
},
{
  "n": "Plant Time Modifier",
  "a": "CrocodileJonesy",
  "side": "c",
  "s": "2026-12-24",
  "docsEn": true,
  "v": "part",
  "orig": "https://github.com/CrocodileJonesy/PlantTimeModifier",
  "what": {
    "ko": "퀘스트 물건을 숨기거나 표식을 다는 시간을 바꾸는 모드입니다.",
    "en": "Changes how long it takes to hide quest items and place markers."
  },
  "tl": [
    [
      "2026-12-25",
      "1.5.0 — SPT 5.0에서 쓰는 판 공개(디스코드)",
      "1.5.0 — SPT 5.0 build released (Discord)"
    ]
  ],
  "kind": "p",
  "lang": "ko",
  "dlDiscord": true,
  "v5": {
    "st": "yes",
    "ver": "1.5.0",
    "date": "2026-12-25",
    "items": {
      "ko": [
        "숨기기, 표식 설치, 수리, 인계철선 해제 시간을 따로 정합니다.",
        "0.5면 절반, 2면 두 배, 0이면 바로 끝납니다."
      ],
      "en": [
        "Set the time for hiding, markers, repairs and tripwires separately.",
        "0.5 is half, 2 is double, 0 is instant."
      ]
    },
    "known": {
      "ko": [
        "수리와 인계철선 해제는 5.0 게임에서 아직 확인하지 못했습니다."
      ],
      "en": [
        "Repairs and tripwires have not been checked in SPT 5.0 yet."
      ]
    }
  }
},
{
  "n": "Interactable Exfils API",
  "a": "Jehree",
  "side": "c",
  "s": "2026-09-08",
  "docsEn": true,
  "v": "game",
  "orig": "https://github.com/Jehree/SPT-InteractableExfilsAPI",
  "what": {
    "ko": "탈출구에서 F를 눌러 탈출을 시작하거나 취소하는 모드입니다. 다른 모드가 탈출구에 항목을 더할 때도 씁니다.",
    "en": "Press F at an exit to start or cancel extraction. Other mods also use it to add options at exits."
  },
  "plus": {
    "ko": [
      "SPT 4.1용 이름 5개 바꿈(실제 게임 로그로 교차 확인)"
    ],
    "en": [
      "5 renames for SPT 4.1, cross-checked with real game logs"
    ]
  },
  "tl": [
    [
      "2026-09-08",
      "SPT 4.1 포팅",
      "SPT 4.1 port"
    ],
    [
      "2026-12-23",
      "3.0.0 — SPT 5.0에서 쓰는 판 공개. 차량·승강기 안내 물체가 쌓이던 것 고침",
      "3.0.0 — SPT 5.0 build released. Prompt objects no longer pile up at car and elevator exits"
    ],
    [
      "2026-12-29",
      "3.0.1 — 인터체인지 안전실 탈출구를 알아봄(디스코드)",
      "3.0.1 — Recognises the Interchange safe room exit (Discord)"
    ]
  ],
  "kind": "p",
  "lang": "en",
  "v5": {
    "st": "yes",
    "ver": "3.0.1",
    "ko": "인터체인지 안전실 탈출구를 알아봄",
    "en": "Recognises the Interchange safe room exit",
    "items": {
      "ko": [
        "5.0에서 이름이 바뀐 인터체인지 안전실 탈출구를 알아보지 못하던 것 고침. 이 탈출구는 게임 원래 방식대로 열림",
        "차량·승강기 탈출구를 쳐다볼 때마다 안내 물체가 쌓이던 것 고침"
      ],
      "en": [
        "The Interchange safe room exit was renamed in 5.0 and the mod did not recognise it. It now works the way the game intends",
        "Fixed prompt objects piling up each time you looked at a car or elevator exit."
      ]
    },
    "date": "2026-12-29",
    "known": {
      "ko": [
        "기차 탈출에는 안내가 뜨지 않습니다."
      ],
      "en": [
        "The train exit shows no prompt."
      ]
    }
  },
  "dlDiscord": true
}
];
