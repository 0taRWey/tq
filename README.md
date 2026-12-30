# Titan Quest Database

**A free, fan-made reference for _Titan Quest Anniversary Edition_ (all expansions: Immortal Throne, Ragnarök, Atlantis, Eternal Embers): gear and where it drops, a class build simulator, maps and quests, and how the game's mechanics work.**

### ▶ Open it: **https://0tarwey.github.io/tq/**

It runs in the browser. There's nothing to install and no account to make. The site is in English and Chinese; the front page opens in Chinese when your browser is set to Chinese.

**[English](https://0tarwey.github.io/tq/)** · [中文](https://0tarwey.github.io/tq/zh.html)

### 📱 Android app
The gear, map, mechanics and build simulator pages in an app that **works offline**. Download **`TitanQuestDB_Android_3.1.1.apk`** from the [latest release](https://github.com/0taRWey/tq/releases/latest) (Android 7.0 or later). It installs over version 3.0.5 or later and keeps your favorites and saved builds; the release page lists the SHA-256 and signing certificate so you can check your download.

The site has three sections, **Gear & Masteries**, **Maps & Quests** and **Mechanics**, plus **Rules & notes** at the top right.

---

## Gear & Masteries

### Find the gear that fits your build
Pick the stats you care about, such as attack speed, a damage type, a resistance or a skill bonus. Give each one a weight and an optional minimum. The site then ranks every obtainable item for you:
- weapons, armor and jewelry;
- sets;
- relics and charms;
- scrolls, potions and keys.

The **Affixes** tab ranks prefixes and suffixes the same way. Stats are grouped the way a hit actually plays out (wind-up → hit check → base damage → bonuses → defenses …), so related stats are easy to find.

![Ranking equipment by Attack Speed %](docs/screenshots/search.webp)

Each item page shows:
- its base stats and the range each value can roll in;
- which prefixes and suffixes it can roll at each difficulty (and with Durin's upgrade), and which combinations can actually occur;
- the best combination for the stats you picked;
- its attributes in the same order as the game shows them;
- a **?** beside each attribute that opens its entry on the Mechanics page.

For rare items, pick a prefix and a suffix to see the chance that one drop carries that pair on each difficulty.

Tick 2–4 items to **compare them side by side**, with a *Differences only* switch. You can star favorites and mark the items you own to keep track of your collection, and filter by expansion (the expansions in your collection progress are links too).

### See where an item drops, and how often
Every item lists where you can get it, most likely first:
- monsters and heroes;
- chests, with each boss's chest named;
- quest rewards;
- merchants, including the electrum merchants' orbs.

Each source shows the chance per kill or per opening and where it is found; click a place to see it on the map.

![Where to get an item, with chances per source](docs/screenshots/drop-sources.webp)

### Plan a whole build
The **Class build simulator** works like the in-game character sheet:
- choose masteries and skills;
- spend attribute points;
- equip items with their affixes and relics, with two weapon sets;
- turn on toggled skills, item-granted buffs and shrine curses.

The character sheet updates as you go: health, energy and energy reserved, offensive and defensive ability, resistances, attack speed, damage and damage per second.

You can import a game save to fill in your gear, points and skills, save builds, share them with a code or a link, compare two builds, record how points are spent level by level, and start from a recommended build.

![The class build simulator](docs/screenshots/build-simulator.webp)

## Maps & Quests
Maps of all seven acts, 55 teleport areas in all, with entrances and doors, monster spawn points, heroes and bosses, quest characters, merchants, shrines and chests.
- Click a spawn point or a boss for the champions, heroes and bosses that can appear there, with their stats, skills and drops on all three difficulties.
- Every quest (149 in all) is listed step by step with its rewards on each difficulty; click a name in a step to find it on the map.
- The search box finds monsters (nicknames too), places, quests, merchants and NPCs, item drops, shrines and chests.

![A quest on its map](docs/screenshots/map.webp)

## Mechanics
150+ entries on how the game works, in six groups: basics; attacks and hits; damage; defense; status effects; skills, summons and gear. Each entry starts with the conclusion, then gives the details, examples, and figures or tables of values.
- The search box finds entries by attribute, skill or keyword.
- In item details and the class build simulator, the **?** beside an attribute opens its entry.
- Entries that mention another entry link to it.

![An entry on the Mechanics page](docs/screenshots/mechanics.webp)

## Tools
- **[Character save converter](https://0tarwey.github.io/tq/convert.html).** Move a character between PC Steam and mobile (iOS / Android), in either direction. Use it on a computer; your save is handled there, nothing is uploaded, and the original files are not changed. Back up your save folder first.
- **[PC Steam patch](https://0tarwey.github.io/tq/patch.html).** Brings mobile features to the PC version: Difficulty Multiplier, automatic potions, automatic pickup and more. The game's own files are not changed; delete the patch and everything is back as it was (if you used the optional 4 GB tool, press “Restore” first). Windows only, for PC Steam 2.10.21415. Back up your saves before using it.

## Also
- **PC / Mobile switch.** The iOS and Android versions differ in the item requirement formulas, a few items, a few skill rules and one quest reward. Switch to Mobile and the site shows and computes them as on mobile; the Mechanics page lists the differences.
- **Android app.** Gear, maps, mechanics and the build simulator all work offline in the app; the save converter and the PC patch page open in the browser; see [Releases](https://github.com/0taRWey/tq/releases/latest).
- **Works offline in the browser too.** On a phone, open the site and choose *Add to Home Screen* to open it full screen. What you have viewed also opens without a connection; in parts you have not viewed yet, icons and map pictures do not show offline.
- **A search box for everything**: items, sets, affixes, relics and more.
- **Rules & notes** (top right): how each part of the site works, the change log, and About & Downloads.

## Data
The data is from _Titan Quest Anniversary Edition_ on PC Steam 2.10.21415 (all expansions). The mobile versions are Android Google Play UE 3.0.5364, Android Google Play OE 3.0.5365 and Android Google Play LE 3.0.5365, and iOS App Store HD 3.0.5362 and iOS App Store UE 3.0.5339.

All item, affix, skill and stat texts come from the game's own English and Chinese texts. Until version 3.0.1 the site also had pages in 11 more game languages. They were removed in 3.0.1, and their old addresses now open the English page.

## Feedback
Found a wrong number, a missing drop, or a mistranslation? Please [open an issue](https://github.com/0taRWey/tq/issues) and include:
- the item or skill name;
- what the game shows (a screenshot helps a lot).

The change log is in the page: **Rules & notes** (top right) → **Change log**.

## Credits & disclaimer
Compiled by **贴吧用户_0taRWey** (0taRWey on Baidu Tieba). Thanks to the Titan Quest forum on Baidu Tieba (百度贴吧-泰坦之旅吧) and its players; the names are under **Rules & notes** → **About & Downloads**.

This is an unofficial, non-commercial fan project, not affiliated with or endorsed by THQ Nordic. *Titan Quest* and all related names, texts and images are © THQ Nordic.

---

## 中文简介
**泰坦之旅资料库**是玩家自制、免费、非商业的工具，对应 PC Steam 2.10.21415 的《泰坦之旅》周年纪念版（Titan Quest Anniversary Edition，含不朽王座、诸神黄昏、亚特兰迪斯、永恒余烬）。网址：**https://0tarwey.github.io/tq/**（中文页：https://0tarwey.github.io/tq/zh.html）

**安卓 App**：装备、地图、机制、职业BD模拟不联网也能用；装过 3.0.5 及以上旧版的直接覆盖安装，收藏、BD 等数据保留。下载：[GitHub Releases](https://github.com/0taRWey/tq/releases/latest)；中国大陆地区下载：[百度网盘](https://pan.baidu.com/s/1BBQNHq2e3C6dMHR_F4wAyA?pwd=w66p)（提取码 w66p）· [夸克网盘](https://pan.quark.cn/s/e1281179f325?pwd=LsvR)（提取码 LsvR）。安装包 SHA-256 和签名证书指纹见 Release 页面和网站「规则说明 → 关于与下载」。

网站分三个板块：

- **装备与专精**：按属性排名装备、套装、镶嵌物、卷轴、药剂、钥匙，词缀也能按属性排；每件物品有数值范围、各难度能出的前缀后缀和组合（含杜林强化），属性按游戏里的顺序排列，属性旁的「?」打开对应的机制说明；特绿可以选一对前缀和后缀，看三个难度各自带上这一对的几率。勾 2 ~ 4 件装备可以并排对比；可以按资料片筛选，收集进度里的资料片也能点。每件物品列出掉落来源和几率（怪物、宝箱、任务奖励、商人），点地点直接看地图。**职业BD模拟**：选专精和技能、加点、配装备（两套武器），开关技能、装备增益和神庙诅咒，人物面板随之变化；能导入游戏存档；BD 可以保存、用 BD码或链接分享、和别的 BD 对比、按等级记录加点，也有推荐BD。
- **地图与任务**：七个章节、55 个传送区域的地图，标出出入口、刷怪点、英雄和首领、任务人物、商人、神坛、宝箱；点怪物看三个难度的属性、技能和掉落；149 个任务按步骤列出，写明各难度的奖励，点步骤里的名字看它在地图上的位置；搜索框能找怪物（含俗称）、地点、任务、商人和 NPC、掉落物品、神坛和宝箱。
- **机制与公式**：150 多条游戏机制，分基础、出手和命中、伤害、防御、附带效果、技能召唤和装备六类；每条先写结论，再有细节、例子、示意图或数值表；装备详情和职业BD模拟里属性旁的「?」直接打开对应的一条。

两个工具：

- **[人物存档转换](https://0tarwey.github.io/tq/convert.html)**：电脑 Steam 版和手机版（iOS / 安卓）的人物存档互转。请在电脑上用；存档只在你的电脑上处理，不会上传，也不改原文件。用之前先备份存档文件夹。
- **[电脑 Steam 版补丁](https://0tarwey.github.io/tq/patch.html)**：让电脑版也有手机版的难度调整、自动喝药、自动拾取等功能。不改游戏自己的文件，删掉就恢复原样；用过可选的 4 GB 小程序，要先点「还原」。只支持 Windows 上的 PC Steam 2.10.21415。用之前请先备份存档。

另外：**安卓 App**（见上）；**电脑 / 手机开关**，切到手机就按手机版（Android Google Play UE 3.0.5364、Android Google Play OE 3.0.5365、Android Google Play LE 3.0.5365，iOS App Store HD 3.0.5362、iOS App Store UE 3.0.5339）显示和计算，差别列在机制页；可离线使用（「添加到主屏幕」；看过的内容离线也能打开，没看过的部分图标和地图图片离线时不显示）；网站有中文和英文两种语言，浏览器是中文时，打开首页自动进入中文页；右上角「规则说明」里有各部分的用法、更新日志和关于（含致谢）。

整理：贴吧用户_0taRWey。感谢百度贴吧-泰坦之旅吧和吧里的玩家（名单见「规则说明 · 关于与下载」）。《泰坦之旅》版权归 THQ Nordic 所有。
