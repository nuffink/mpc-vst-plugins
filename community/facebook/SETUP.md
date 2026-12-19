# Open MPC Facebook group: setup pack

Everything to create and run the group: images, copy-paste text and the settings to turn on.
Text in the boxes is ready to paste. Facebook moves menu items around, so a setting may sit under a slightly
different name than written here.

## Images (this folder)

| File | Where it goes | Size |
|---|---|---|
| `cover-centred-1640x856.png` | Group cover photo (recommended) | 1640 x 856. Groups have no separate profile picture: Facebook makes the small thumbnail by cropping the centre square of the cover, so this version puts the logo there. |
| `cover-1640x856.png` | Alternative cover | Same size, text left and MPC drawing right. Looks good as a banner but makes a cut-off thumbnail. |
| `start-here-1080x1350.png` | Image on the pinned "Start here" post | 1080 x 1350, the tallest a feed image shows uncropped |
| `badge-1080.png` | Square logo: a linked Facebook Page's profile picture, chat icon, or a share image | 1080 x 1080 |

The source is `src/assets.html` (same colours and fonts as open-mpc.github.io). Edit it and run `node src/render.js` to rebuild
the PNGs.

---

## 1. Create the group

- **Name:** `Open MPC: Plugins, Addins & Apps for MPC and Force`
  (Short enough to read on a phone, and has the words people search for. If you prefer short, just `Open MPC`.)
- **Privacy:** **Public.** Support answers are only useful if people can find them, and links to posts work for
  people who are not members. Facebook lets you go from public to private later, but not back, so starting public keeps
  both options.
- **Visibility:** Visible.
- **Custom URL** (Settings › Customise group › Name and description › Web address): `facebook.com/groups/openmpc`
- **Cover photo:** `cover-centred-1640x856.png` (its centre becomes the group's thumbnail)
- **Admin account:** if you can, create a Facebook **Page** called *Open MPC* (profile picture `badge-1080.png`) and make it a
  group admin. Announcements then come from the project, not your personal profile, and another maintainer can post as the Page
  later. Same reason the catalog prefers org-owned accounts.

## 2. Description (About)

```
A community group for Open MPC: free plugins, addins and apps for Akai MPC standalones (Live, One, X, Key, Sample) and Force.

Use this group to:
- Share plugins, skins, presets and what you made with them
- Get help installing and using plugins, addins and apps
- Ask about the Plugin Manager and the catalog
- Request plugins and talk to the people who build them

Start here:
1. Catalog: https://open-mpc.github.io
2. Install guide: https://open-mpc.github.io/install.html
3. Plugin Manager: https://github.com/open-mpc/plugin-manager
4. Make your own plugin: https://open-mpc.github.io/build.html

For quick chat and release announcements, we are also on Discord: https://discord.gg/sRRysZSgu3

Open MPC is run by the community in spare time. It is not affiliated with, endorsed by or sponsored by Akai Professional or inMusic.
```

## 3. Rules

Settings › Group rules. Facebook allows up to 10; these are 8 so there is room later.

**1. Be kind and helpful**
```
Everyone was new once. Answer the question that was asked, and no put-downs. Harassment, hate speech and personal attacks are removed.
```

**2. No piracy, cracks, ROMs or firmware**
```
Do not share or ask for cracked plugins, keygens, copyrighted ROMs, firmware or sample packs you do not own. Plugins that need ROMs use your own dumps. Posts asking "where do I get the ROM" are removed.
```

**3. Share plugins safely**
```
Plugins run inside MPC and installers run as root on your device. When you share a plugin, link its catalog page or its public source (for example GitHub), not a loose zip file. Never post a download that asks you to turn off a check or run an unknown script.
```

**4. When asking for help, give the details**
```
Please include: your device (e.g. MPC Live II, Force), MPC OS version, the plugin and its version, how you installed it (Plugin Manager, installer app, USB stick) and what you saw. Start the post with [Help]. A photo of the screen helps a lot.
```

**5. Tag your post**
```
Start your post with a tag: [Help], [Showcase], [Release], [Request], [Plugin Manager], [Catalog], [Addins] or [Dev]. It keeps answers findable for the next person.
```

**6. Bugs go where they can be fixed**
```
Happy to talk bugs here, but a confirmed bug in a plugin belongs on that plugin's GitHub issues (linked on its catalog page). Plugin Manager and catalog bugs go to the Open MPC GitHub. Post the issue link back here so others can follow it.
```

**7. Self-promotion: share, do not spam**
```
Developers are welcome to post their own plugins, updates and paid products related to MPC. One post per release. No unrelated selling, giveaways, crypto, or "DM me" offers.
```

**8. Mod your device at your own risk**
```
Addins, device patches and SSH can change how your MPC behaves. Back up first, read the instructions, and ask before you try something you are not sure of. Open MPC is community-run and not affiliated with Akai Professional or inMusic.
```

## 4. Membership questions

Settings › Membership questions. Turn on "Only admins and moderators can approve" and require answers.

1. `Which MPC or Force do you have, and which MPC OS version? (Say "none yet" if you are thinking of buying one.)` (written answer)
2. `What are you most interested in? (Using plugins / Making plugins or skins / Addins and device mods / Just looking)` (checkboxes)
3. `Do you agree to the group rules, including no piracy, cracks or ROM sharing?` (rules agreement)

The first answer also gives helpers the device and OS before the person even posts.

## 5. Post tags (instead of topics)

Facebook retired admin-managed group topics in 2023, so there is no Topics setting any more. Use a plain-text tag at the start
of each post instead. Members can then find them with the group's search box (search `[Help]`, `[Release]` and so on).
Hashtags still work, but a hashtag links to all of Facebook, not just this group.

| Tag | For |
|---|---|
| **[Help]** | Installing, errors, "is this normal?" |
| **[Showcase]** | Videos, beats and tracks made with plugins, skins |
| **[Release]** | New plugins and updates (developers) |
| **[Request]** | "Can someone port X?", feature ideas |
| **[Plugin Manager]** | Plugin Manager VST and App |
| **[Catalog]** | The website, listings, CPU ratings, reports |
| **[Addins]** | Addins, device patches, SSH |
| **[Dev]** | Porting, SDK, skins, Skin Studio |
| **[News]** | Admin only, project news |

## 6. Features and settings checklist

Settings › Group settings, Admin tools and Features:

- [ ] **Post approval:** Facebook has no "new members only" switch here. It is all posts or none. Leave it **off** and let
      Admin Assist (below) hold back new and suspicious accounts. Spam is almost always a new account's first post.
      If spam gets through anyway in the early weeks, turn post approval on for everyone until moderators are in place.
- [ ] **Admin Assist** (Admin tools › Admin Assist), add these criteria:
  - Send to pending (or decline) posts from authors whose **Facebook account** is 1 month old or less. This is the closest
    thing to "new members only".
  - If your Admin Assist offers a criterion for **how long the author has been in the group**, also send posts to pending
    from people who joined in the last 7 days (pick the shortest option it offers).
  - Decline posts containing: `crack`, `keygen`, `cracked`, `torrent`, `rom download`, `whatsapp`, `telegram`, `crypto`, `investment`
  - Decline comments that contain links from accounts 1 month old or less
- [ ] **Keyword alerts** (Admin tools › Keyword alerts): `rom`, `firmware`, `zip`, `bricked`, `won't boot`, `root`, `ssh`, `refund`.
      These are not bans, they just tell you to look. `bricked` and `won't boot` are worth answering fast.
- [ ] **Anonymous posting:** off. Support needs a person to follow up with.
- [ ] **Who can post:** anyone in the group. **Who can create events and chats:** admins and moderators.
- [ ] **Sharing:** allow members to share posts (it is public, and it is how new people find the group).
- [ ] **Badges:** turn on New member, Conversation starter, Rising star, Group expert. Give **Group expert** to plugin
      developers who join, so their answers stand out.
- [ ] **Welcome post:** turn on automatic "new member" tagging, and post the weekly welcome (below) on Mondays.
- [ ] **Featured** (pin up to 3): the Start here post, the How to ask for help post, the Making plugins post.
- [ ] **Linked Page:** link the *Open MPC* Page if you made one.
- [ ] **Moderators:** ask one or two active people from Discord to moderate, ideally in other time zones. Facebook spam
      arrives overnight.

## 7. First posts (pin as Featured)

### Post 1: Start here (attach `start-here-1080x1350.png`)

```
Welcome to Open MPC.

This group is for everyone using or building plugins, addins and apps on MPC standalones and Force. Share what you make, ask questions, help each other out.

Getting started on MPC OS 3.10.1 or later:
1. Turn on Preferences > Enhancements > External Plugin Support.
2. Copy the Plugin Manager into a "VST2 Plugins" folder on a USB stick (or use the installer app) and add it to a track.
3. Open the address it shows on your phone or computer.
4. Pick plugins and press Apply. The MPC restarts once, then they are under External VST Plugins.

Full guide: https://open-mpc.github.io/install.html
Catalog: https://open-mpc.github.io

On MPC OS 3.9.1 or 2.x, or on a Force? The guide has the steps for those too.

Stuck? Start a post with [Help] and tell us your device, MPC OS version, the plugin and how you installed it. A photo of the screen helps.

Everything here is free and run in spare time. If a plugin works well for you, please press Works for me on its catalog card. It helps the next person, and it helps developers know what to fix.

Cheers, and welcome.
```

### Post 2: How to ask for help (and get an answer)

```
How to get help fast

Start your post with [Help], then copy this in and fill it in:

Device:
MPC OS version:
Plugin and version:
Installed with: Plugin Manager / installer app / USB stick / by hand
What I did:
What happened:
What I expected:

Add a photo or short video of the screen if you can.

Before you post, it is worth checking:
- Is External Plugin Support on? (MPC OS 3.10.1 and later)
- Is the plugin in a "VST2 Plugins" folder at the root of a drive?
- Have you restarted MPC since installing?
- Does the plugin's catalog page list your device and OS?

If it turns out to be a bug, we will help you post it on the right GitHub page so it gets fixed.

Thankyou for making it easy to help.
```

### Post 3: Making and listing plugins

```
Building plugins, skins or addins?

Great, this is the place to share them.

- New plugin from scratch: Akai's MPC Plugin SDK, then list it in the catalog. https://github.com/inmusic-software/mpc-plugin-builder-sdk
- Porting an existing synth or effect engine: https://open-mpc.github.io/build.html
- Adding your plugin to the catalog (there is an AI agent prompt that does most of it): https://open-mpc.github.io/workflow.html

Listing is free. The catalog needs public source under an open licence, no ROMs or firmware, and no other company's branding. Free closed-source plugins and paid plugins can be listed as links.

When you release, post it here starting with [Release], with a short video or screenshot. One post per release please.

Developers who join, let us know and we will add the Group expert badge so your answers stand out.
```

## 8. Recurring post templates

**Weekly welcome (Mondays)**
```
Welcome to everyone who joined this week, [tag new members].

Start with the pinned "Start here" post. Tell us what you have, and what you would love to run on it.
```

**New release (developers)**
```
[Release] [Plugin name] [version] is out.

What it is: [one line, e.g. a 4-voice FM synth with 8 Q-Link macros]
Works on: [MPC Live II, One+, X, Key 61, Force / Gen1 and Gen2] with MPC OS [3.10.1+]
What's new: [two or three lines]

Install: Plugin Manager > search "[name]", or https://open-mpc.github.io/#p=[id]
Source: [GitHub link]

[video or screenshot]
```

**Plugin request**
```
[Request] [what you want, e.g. a port of X, or a plugin that does Y]

Why: [what you would use it for]
Open source? [link to the engine or project if you know one]
```

**Monthly roundup (admin)**
```
[News] Open MPC this month

New in the catalog: [list]
Updated: [list]
Plugin Manager: [version and one line]
Most loved: [plugin with the most "working" reports]

Thankyou to everyone who posted reports, answered questions and shipped plugins.
Catalog: https://open-mpc.github.io
```

## 9. Moderation quick guide

| You see | Do |
|---|---|
| Asking for or sharing a ROM, cracked plugin or firmware | Remove the post, then message: "Hi, we removed your post as it asked for ROMs, which we can't allow here. Plugins that need ROMs use your own dumps. Cheers." |
| A loose zip or Google Drive link to a plugin | Ask for the catalog page or source link. If there is none and it installs as root, remove it. |
| A clear bug report | Thank them, link the plugin's GitHub issues (on its catalog page). Plugin Manager: github.com/open-mpc/plugin-manager/issues. Catalog: github.com/open-mpc/mpc-vst-plugins/issues. |
| "Bricked" / "won't boot" | Answer fast. Point to Akai's recovery steps and ask which addin or patch they installed last. |
| A question Akai support should answer (hardware, warranty, licences) | Be friendly and point them to Akai. Do not speak for Akai. |
| Same question three times in a month | Turn the best answer into a short post and add it to Featured, or to the FAQ on the website. |

## 10. Launch

1. Set everything above up, then post Posts 1 to 3 and pin them.
2. Announce in Discord with the group link, and ask a few regulars to join and answer the first week's questions.
3. Add the group link next to the Discord link in the repo README, the catalog site footer and the support page.
   (Docs and site change, one small PR.)
4. Share the Start here post in the larger MPC Facebook groups, where their rules allow it.
5. After a month, look at Group insights: busiest times, most active posts. Post the monthly roundup at the busiest time.
