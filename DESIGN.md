---
name: Systory HRMS
description: "ລະບົບບໍລິຫານບຸກຄະລາກອນພາສາລາວ ທີ່ສະຫງົບ, ແຈ້ງຊັດ ແລະ ເຊື່ອຖືໄດ້."
colors:
  systory-working-teal: "#19827b"
  systory-working-teal-dark: "#2ba495"
  gradient-teal-start: "#046262"
  gradient-teal-end: "#167a78"
  soft-green-neutral: "#f5f7f7"
  soft-green-neutral-dark: "#071c1b"
  card-white: "#ffffff"
  card-green-dark: "#0e2b29"
  sunken-surface: "#f0f4f3"
  sunken-surface-dark: "#133532"
  primary-ink: "#0f2523"
  primary-ink-dark: "#e4f1ef"
  primary-tint: "#e3f2f0"
  primary-tint-dark: "#0f3f3b"
  logo-burgundy: "#81121b"
  poster-red: "#de2323"
  status-success: "#16a34a"
  status-warning: "#f59e0b"
  status-danger: "#dc2626"
  chart-teal: "#008c7c"
  chart-gold: "#b88a00"
  chart-blue: "#2f6fb5"
  chart-red: "#dc2626"
typography:
  clock:
    fontFamily: '"Noto Sans", "Noto Sans Lao", "Phetsarath OT", system-ui, sans-serif'
    fontSize: "36px"
    fontWeight: 700
    lineHeight: "48px"
  stat-money:
    fontFamily: '"Noto Sans", "Noto Sans Lao", "Phetsarath OT", system-ui, sans-serif'
    fontSize: "22px"
    fontWeight: 700
    lineHeight: "34px"
  display:
    fontFamily: '"Noto Sans", "Noto Sans Lao", "Phetsarath OT", system-ui, sans-serif'
    fontSize: "24px"
    fontWeight: 700
    lineHeight: "36px"
  headline:
    fontFamily: '"Noto Sans", "Noto Sans Lao", "Phetsarath OT", system-ui, sans-serif'
    fontSize: "22px"
    fontWeight: 600
    lineHeight: "34px"
  title:
    fontFamily: '"Noto Sans", "Noto Sans Lao", "Phetsarath OT", system-ui, sans-serif'
    fontSize: "18px"
    fontWeight: 600
    lineHeight: "30px"
  body:
    fontFamily: '"Noto Sans", "Noto Sans Lao", "Phetsarath OT", system-ui, sans-serif'
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "24px"
  label:
    fontFamily: '"Noto Sans", "Noto Sans Lao", "Phetsarath OT", system-ui, sans-serif'
    fontSize: "14px"
    fontWeight: 500
    lineHeight: "24px"
  subhead:
    fontFamily: '"Noto Sans", "Noto Sans Lao", "Phetsarath OT", system-ui, sans-serif'
    fontSize: "15px"
    fontWeight: 600
    lineHeight: "26px"
  caption:
    fontFamily: '"Noto Sans", "Noto Sans Lao", "Phetsarath OT", system-ui, sans-serif'
    fontSize: "13px"
    fontWeight: 600
    lineHeight: "22px"
rounded:
  sm: "8px"
  md: "12px"
  pill: "999px"
  none: "0px"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
  space-6: "24px"
  space-8: "32px"
components:
  button-primary:
    backgroundColor: "{colors.systory-working-teal}"
    textColor: "var(--on-primary)"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    height: "36px"
    padding: "0 16px"
  button-outline:
    backgroundColor: "var(--surface-card)"
    textColor: "var(--ink)"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    height: "36px"
    padding: "0 16px"
  card:
    backgroundColor: "var(--surface-card)"
    rounded: "{rounded.md}"
    padding: "20px"
  input:
    backgroundColor: "var(--surface-card)"
    textColor: "var(--ink)"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    height: "36px"
    padding: "0 12px"
  navigation:
    backgroundColor: "var(--secondary)"
    textColor: "var(--on-secondary-muted)"
    typography: "{typography.label}"
    width: "248px"
    padding: "16px"
  status-badge:
    backgroundColor: "var(--success-tint)"
    textColor: "var(--success-text)"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  section-tab:
    backgroundColor: "{colors.systory-working-teal}"
    textColor: "var(--on-primary)"
    typography: "{typography.subhead}"
    padding: "8px 32px 8px 24px"
---

# Design System: Systory HRMS

## Overview

**Creative North Star: "The Trusted Teal Ledger"**

ລະບົບນີ້ຄວນຮູ້ສຶກສະຫງົບ, ແຈ້ງຊັດ ແລະ ໜ້າເຊື່ອຖື ຄືລະບົບບັນຊີທີ່ຈັດລະບຽບດີ, ໃນຮູບແບບ SaaS admin ທີ່ທັນສະໄໝ: ພື້ນຜິວເປັນກາງ, ເສັ້ນຂອບບາງ, ມຸມ 8px ແລະ ຄວາມໜາແໜ້ນພໍດີສຳລັບວຽກທຸກມື້. ເນື້ອຫາ ແລະ ສະຖານະຕ້ອງອ່ານງ່າຍ, ຂໍ້ມູນສຳຄັນຈັດລຽງໃຫ້ສະແກນເບິ່ງໄດ້ໄວ, ແລະ ສີແບຣນໃຊ້ຢ່າງພໍດີ. ອັດລັກຂອງ Systory ຢູ່ໃນສີຂຽວຄາມ, ພື້ນຜິວໂທນຂຽວເຢັນ ແລະ ການຈັດວາງທີ່ຄາດເດົາໄດ້; ບໍ່ໃຫ້ການຕົກແຕ່ງແຂ່ງຂັນກັບວຽກ.

ຮອງຮັບວຽກປະຈຳວັນຂອງພະນັກງານຜ່ານມືຖື ແລະ ວຽກຈັດການລະອຽດຂອງ HR ຜ່ານ desktop. ທຸກອົງປະກອບຄວນຊັດເຈນ, ໃຊ້ງານໄດ້ຈິງ, ແລະ ຮອງຮັບພາສາລາວທີ່ມີສະຫຼະ/ວັນນະຍຸດຊ້ອນກັນໂດຍບໍ່ຖືກຕັດ.

**Key Characteristics:**
- ສະຫງົບ ແລະ ເຊື່ອຖືໄດ້
- ສີຂຽວຄາມເປັນຈຸດຈຳ; ສີອື່ນມີໜ້າທີ່ຊັດເຈນ
- ຂໍ້ມູນອ່ານງ່າຍ ແລະ ຈັດລຽງເປັນລະບຽບ
- ຄວາມໜາແໜ້ນແລະຮູບແບບປັບຕາມໂທລະສັບ/desktop

## Colors

ສີຫຼັກ “Systory Working Teal” ເປັນສີສຳລັບການກະທຳ; “Quiet Green Neutrals” ຮອງຮັບຄວາມອ່ານງ່າຍ ແລະ ສະຫຼັບຕາມ theme. ຄ່າສີໃນ YAML ແມ່ນສີ canonical ຂອງ light theme ຫຼື ຄ່າ dark-theme ທີ່ລະບຸແຍກ.

### Primary
- **Systory Working Teal** (`--primary`, light `#19827b`; dark `#2ba495`): ປຸ່ມຫຼັກ, ຕົວຄວບຄຸມທີ່ເລືອກແລ້ວ ແລະ ຈຸດເນັ້ນສຳຄັນ.
- **Teal Hover** (`--primary-hover`, light `#046262`; dark `#51c4b5`): hover/pressed, ລິ້ງ ແລະ ວົງ focus ທີ່ເຫັນຊັດ.

### Secondary
- **Gradient Teal** (`--secondary` → `--secondary-end`, light `#046262` → `#167a78`; dark `#04403f` → `#0b5a57`): ພື້ນຫຼັງ sidebar ແລະຈຸດໃຊ້ brand ທີ່ກຳນົດໄວ້.
- **Primary Tint** (`--primary-tint`, light `#e3f2f0`; dark `#0f3f3b`): ລາຍການທີ່ເລືອກ, ຂໍ້ຄວາມແຈ້ງ ແລະ ສ່ວນເນັ້ນຂໍ້ມູນ.

### Neutral
- **Soft Neutral** (`--surface-100`, light `#f5f7f7`; dark `#071c1b`): ພື້ນຫຼັງໜ້າ, ຫົວຕາຕະລາງ ແລະ hover ຂອງແຖວ.
- **Card Surface** (`--surface-card`, light `#ffffff`; dark `#0e2b29`): card, header, form field ແລະ dialog.
- **Sunken Surface** (`--surface-sunken`, light `#f0f4f3`; dark `#133532`): hover ຂອງປຸ່ມ ແລະ ເມນູ, ສະຖານະ disabled.
- **Ink** (`--ink`, light `#0f2523`; dark `#e4f1ef`) ແລະ **Muted Ink** (`--ink-muted`, light `#4a605e`; dark `#9bb5b1`): ຂໍ້ຄວາມຫຼັກ ແລະ ຂໍ້ຄວາມຮອງ.
- **Hairline** (`--border`, light `#e1e8e7`; dark `#22453f`) ແລະ **Control Border** (`--border-strong`, light `#778d8a`; dark `#5e8580`): ເສັ້ນແບ່ງບາງ ແລະ ຂອບຄວບຄຸມ.

### Tertiary
- **Logo Burgundy** (`--accent`, light `#81121b`; dark `#f0a0a4`): ຈຸດສີນ້ອຍໆຂອງແບຣນ ເຊັ່ນອັກສອນໃນ avatar.
- **Poster Red** (`--accent-bright`, light `#de2323`; dark `#ff6b6b`): tagline ໃນໜ້າ login ເທົ່ານັ້ນ.
- **Chart Series:** teal `#008c7c`, gold `#b88a00`, blue `#2f6fb5`, red `#dc2626`; dark theme ປັບເປັນ `#2ba495`, `#b88b18`, `#4f8fd6`, `#e05252` ຕາມລຳດັບ.

### Named Rules
**The Gradient-in-Three-Places Rule.** ໃຊ້ gradient ໃນ sidebar/mobile drawer, ແຜງ brand ຂອງ login, ແລະ dashboard card ແບບ featured ໄດ້ສູງສຸດໜຶ່ງໃບຕໍ່ໜ້າ.

**The Status-Has-a-Word Rule.** ສະຖານະຕ້ອງມີຄຳບອກຄວາມໝາຍຄູ່ກັບສີ; ຫ້າມໃຊ້ສີພຽງຢ່າງດຽວ.

## Typography

**Display Font:** Noto Sans, Noto Sans Lao, Phetsarath OT, system-ui, sans-serif  
**Body Font:** Noto Sans, Noto Sans Lao, Phetsarath OT, system-ui, sans-serif  
**Label/Mono Font:** ສະແຕັກດຽວກັບ body; ຕົວເລກທີ່ຈັດລຽງໃຊ້ tabular figures.

**Character:** ຮູບແບບ sans-serif ທີ່ທັນສະໄໝ ແລະ ອ່ານງ່າຍ; Noto Sans Lao ຮອງຮັບຮູບຊົງຕົວອັກສອນລາວ, Noto Sans ຈັດການອັກສອນລາຕິນ ແລະ ຕົວເລກ.

### Hierarchy
ຂະໜາດ / line-height ມີສອງຊຸດ: **ລາວ** (`html lang="lo"`) ແລະ ອັງກິດ. ຄ່າຢູ່ໃນ `styles/tokens.css` (`--text-*`, `--leading-*`); class `text-body` ແລະ ອື່ນໆ ອ່ານຈາກນັ້ນ ແລະ ປ່ຽນເອງເມື່ອປ່ຽນພາສາ.

| Token | ນ້ຳໜັກ | ລາວ | ອັງກິດ | ໃຊ້ກັບ |
|---|---|---|---|---|
| Display (`stat-value`) | 700 | 24 / 36 | 24 / 32 | ຕົວເລກສະຖິຕິ ແລະ ຄ່າສຳຄັນ |
| Stat Money (`stat-money`) | 700 | 22 / 34 | 22 / 32 | ຈຳນວນເງິນກີບໃນກາດສະຖິຕິ (10 ຫຼັກຢູ່ແຖວດຽວໃນ 4 ຖັນ) |
| Headline (`page-title`) | 600 | 22 / 34 | 22 / 32 | ຫົວຂໍ້ຫຼັກຂອງໜ້າ |
| Title (`section-title`) | 600 | 18 / 30 | 18 / 28 | ຫົວຂໍ້ card ແລະ dialog |
| Subhead | 600 | 15 / 26 | 15 / 24 | ຫົວຂໍ້ກຸ່ມຟອມ ແລະ ຫົວຂໍ້ຍ່ອຍ |
| Body | 400 | 14 / 24 | 14 / 22 | ຂໍ້ຄວາມຫຼັກ, ຄ່າໃນຟອມ ແລະ cell |
| Body small (`body-sm`) | 400 | 13 / 22 | 13 / 20 | ຂໍ້ຄວາມປະກອບ, meta |
| Label | 500 | 14 / 24 | 14 / 22 | ປ້າຍກຳກັບ, ປຸ່ມ, ແຖບນຳທາງ |
| Caption | 600 | 13 / 22 | 12 / 18 | badge, ຫົວຕາຕະລາງ |
| Clock | 700 | 36 / 48 | 36 / 44 | ໂມງສົດໃນກາດ check-in ເທົ່ານັ້ນ |

### Named Rules
**The Lao-Line-Height Rule.** ສະຫຼະ ແລະ ວັນນະຍຸດລາວຊ້ອນຢູ່ເທິງ ແລະ ລຸ່ມພະຍັນຊະນະ (ເຊັ່ນ ເຂົ້າ, ຫຼື, ກູ້), ສະນັ້ນຂໍ້ຄວາມລາວໃຊ້ line-height ປະມານ **1.7** ສຳລັບເນື້ອຄວາມ ແລະ **1.5** ສຳລັບຫົວຂໍ້. ຢ່າໃຊ້ `leading-*` ຫຼື ຄວາມສູງຄົງທີ່ທີ່ຕັດຂໍ້ຄວາມ; ໃຊ້ text token ສະເໝີ.

**The Lao-Minimum-Size Rule.** ຂໍ້ຄວາມລາວບໍ່ນ້ອຍກວ່າ **13px**: ນ້ອຍກວ່ານັ້ນ ວັນນະຍຸດຈະມົວ ແລະ ຕິດກັນ. ຢ່າໃຊ້ letter-spacing ຫຼື uppercase ກັບຂໍ້ຄວາມລາວ.

## Layout

- ໃຊ້ spacing scale ທີ່ອີງຕາມ 4px: 4, 8, 12, 16, 24 ແລະ 32px. Card ມັກໃຊ້ padding 24px ແລະ gap 24px.
- ເນື້ອຫາຫຼັກກວ້າງສູງສຸດ 1400px ແລະ ຈັດຕິດຊ້າຍ (ຕິດກັບ sidebar, ບໍ່ຈັດກາງຈໍ); padding 16px ໃນມືຖື ແລະ 24px ຕັ້ງແຕ່ tablet ຂຶ້ນໄປ, ເທົ່າກັບ header ເພື່ອໃຫ້ຂອບຊ້າຍກົງກັນ.
- ໜ້າລາຍການໃຊ້ `ListToolbar`: ຊ່ອງຄົ້ນຫາ ແລະ ຕົວກອງຢູ່ຊ້າຍ, ປຸ່ມເພີ່ມຢູ່ຂວາ, ໃນແຖວດຽວເທິງກາດຕາຕະລາງ.
- App shell ມີ sidebar 248px ຕັ້ງແຕ່ 1024px ຂຶ້ນໄປ; ປັບເປັນ icon rail 72px ໃນຊ່ວງ 768–1023px; ຕ່ຳກວ່າ 768px ໃຊ້ drawer ກວ້າງ 280px.
- Header ສູງ 56px ແລະ sticky. ໜ້າທົ່ວໄປຈັດເປັນ PageHeader → ສະຖິຕິຖ້າມີ → card/ເນື້ອຫາ.
- ແຖວສະຖິຕິໃຊ້ 4 columns ໃນຈໍກວ້າງ, 2 columns ໃນຈໍກາງ, 1 column ໃນຈໍແຄບ; dashboard ຄົງ 2 columns ໃນມືຖື.
- ຕາຕະລາງກວ້າງເລື່ອນພາຍໃນ card ແທນການເຮັດໃຫ້ໜ້າຈໍທັງໜ້າເລື່ອນແນວນອນ.

## Elevation & Depth

ໃຊ້ຄວາມຕ່າງຂອງສີພື້ນ ແລະ ເສັ້ນຂອບເປັນຫຼັກ. ໃນ light theme card ມີເງົາບາງໆພ້ອມ hairline; ໃນ dark theme card ບໍ່ມີເງົາ ແລະ ໃຊ້ contrast ຂອງພື້ນຜິວແທນ. Dialog, dropdown, popover ໃຊ້ເງົາ overlay ທີ່ເຫັນຊັດກວ່າ. ພື້ນຫຼັງ overlay ມືດດ້ວຍສີດຳ 40%.

### Shadow Vocabulary
- **Card (light):** `0 1px 2px rgba(16,40,38,0.05)`.
- **Card (dark):** `none`; ອີງໃສ່ surface ແລະ border.
- **Overlay (light):** `0 12px 32px -8px rgba(16,40,38,0.18), 0 2px 6px rgba(16,40,38,0.06)`.
- **Overlay (dark):** `0 12px 32px rgba(0,0,0,0.5)`.

**The Quiet Resting Surface Rule.** ເກັບເງົາທີ່ໜັກໄວ້ໃຫ້ overlay; card ແລະ ໜ້າທຳງານບໍ່ຄວນເບິ່ງຄືລອຍເດັ່ນຕະຫຼອດເວລາ.

## Shapes

- ປຸ່ມ, navigation item, input, select, checkbox, banner ແລະ icon tile ໃຊ້ມຸມ 8px.
- Badge, avatar ແລະ switch ເທົ່ານັ້ນ ທີ່ໃຊ້ຮູບຊົງ pill (`999px`).
- Card, dialog, dropdown ແລະ popover ໃຊ້ 12px.
- ຂອບ card ແລະຕາຕະລາງເປັນເສັ້ນບາງໂທນຂຽວ; control ໃຊ້ border ເຂັ້ມຂຶ້ນເພື່ອໃຫ້ຂອບເຫັນຊັດ.
- ໃຊ້ຮູບຊົງສີ່ຫຼ່ຽມແຈສາກເທົ່ານັ້ນໃນກຣາຟິກແບຣນທີ່ອີງຕາມໂລໂກ້.

## Components

### Buttons
- **ລັກສະນະ:** ຄວບຄຸມງ່າຍ ແລະ ສຸພາບ; ມຸມ 8px ແບບ SaaS admin.
- **Primary:** ພື້ນ `primary`, ຂໍ້ຄວາມ `on-primary`, ສູງ 36px (ນ້ອຍ 32px) ແລະ padding ຂ້າງ 16px; icon 16px.
- **Hover / Focus:** hover ເປັນ `primary-hover`; focus ໃຊ້ outline 2px ແລະ offset 2px.
- **Outline:** ພື້ນ card, ຂອບ `border-strong`, ຂໍ້ຄວາມ `ink`; hover ເປັນ `surface-sunken`.
- **Ghost / Subtle:** ບໍ່ເນັ້ນພື້ນໃນສະພາບປົກກະຕິ; hover ໃຊ້ tint ຫຼື surface ເບົາ.
- **Disabled:** `surface-sunken` ກັບ `ink-muted`; ປິດການກົດ ແລະ ບໍ່ໃຊ້ຄວາມຈາງເປັນສັນຍານພຽງຢ່າງດຽວ.

### Chips
- **Style:** badge ແລະຕົວກອງໃຊ້ພື້ນສີ tint, ສີຂໍ້ຄວາມທີ່ອ່ານໄດ້ ແລະ ມຸມ pill.
- **State:** ສະຖານະສະແດງຄຳອະທິບາຍຄູ່ກັບສີ; ຕົວເລກໃນ badge ໃຊ້ tabular figures.

### Cards / Containers
- **Corner Style:** 12px.
- **Background:** `surface-card` ຢູ່ເທິງ `surface-100`.
- **Shadow Strategy:** ຕາມ Elevation & Depth; ໃຊ້ hairline `border` ທັງສອງ theme.
- **Internal Padding:** 20px; ຕາຕະລາງໃຊ້ຂອບຊ້າຍ-ຂວາ 20px ເທົ່າກັນ. ຫົວຕາຕະລາງໃຊ້ພື້ນ `surface-100` ພ້ອມເສັ້ນລຸ່ມ.
- **Stat card:** ປ້າຍຢູ່ຊ້າຍ, icon tile 36px ຢູ່ຂວາ, ຕົວເລກຢູ່ລຸ່ມ.

### Inputs / Fields
- **Style:** ສູງ 36px, padding ນອນ 12px, ມຸມ 8px, ພື້ນ `surface-card`, ຂອບ `border-strong`.
- **Focus:** outline 2px ສີ `focus-ring`, offset 2px.
- **Error / Disabled:** error ປ່ຽນຂອບເປັນ danger; disabled ໃຊ້ `surface-sunken` ແລະ `ink-muted`.

### Navigation
- **Style:** sidebar/mobile drawer ໃຊ້ gradient ຂຽວຄາມ ແລະ ລາຍການມຸມ 8px ສູງ 36px.
- **Active:** ພື້ນຂາວໂປ່ງແສງ 15%, ຂໍ້ຄວາມຂາວເຕັມ, ນ້ຳໜັກເຄິ່ງໜາ.
- **Inactive / Hover:** ຂໍ້ຄວາມອ່ອນສີຂາວ; hover ໃຊ້ພື້ນຂາວໂປ່ງແສງ.
- **Responsive:** sidebar ເຕັມ 248px, icon rail 72px, ຫຼື drawer 280px ຕາມຂະໜາດຈໍ.

### Status Badge
- ໃຊ້ສີ success, warning, danger, info ຫຼື neutral ເທິງພື້ນ tint; ເພີ່ມຈຸດນ້ອຍຄູ່ກັບຂໍ້ຄວາມສະຖານະ. ການແປສະຖານະຕ້ອງມາຈາກ locale.

### Section Tab
- ແຖບຫົວຂໍ້ສີ primary ວາງຊິດຂອບຊ້າຍຂອງ card; ມຸມຊ້າຍຮາບ ແລະ ປາຍຂວາເປັນ pill.

## Do's and Don'ts

### Do:
- **Do** ໃຊ້ CSS custom properties/Tailwind semantic tokens ຈາກ `frontend/styles/tokens.css`; ໄຟລ໌ token ນີ້ສ້າງຈາກ design token source ແລະ ບໍ່ຄວນແກ້ໂດຍກົງ.
- **Do** ກວດທຸກຂໍ້ຄວາມໃນ light ແລະ dark theme; ສີຂອງ text ແລະ control ຕ້ອງອ່ານ/ແຍກໄດ້.
- **Do** ໃຫ້ທຸກສະຖານະມີຂໍ້ຄວາມ ຫຼື icon ປະກອບ; icon-only button ຕ້ອງມີ accessible label ແລະ tooltip.
- **Do** ຈັດວາງຕົວເລກເງິນ, ວັນທີ ແລະ ຈຳນວນໃຫ້ສະໝ່ຳສະເໝີດ້ວຍ tabular figures.
- **Do** ຮັກສາຄວາມສູງບັນທັດທີ່ອ່ານອັກສອນລາວໄດ້ຄົບ ແລະ ທົດສອບການຈັດວາງໃນພາສາລາວ.

### Don't:
- **Don't** ໃຊ້ສີ hex ຫຼື utility ສີດິບໃນ component ເມື່ອມີ semantic token ທີ່ເໝາະສົມ.
- **Don't** ນຳ gradient, poster red ຫຼື ສີຕົກແຕ່ງໄປໃສ່ທົ່ວໜ້າທຳງານ; ຮັກສາກົດການໃຊ້ gradient ຕາມທີ່ລະບຸ.
- **Don't** ໃຊ້ສີຢ່າງດຽວເພື່ອສື່ຄວາມໝາຍ ຫຼື ສະຖານະ.
- **Don't** ໃຊ້ line-height ແຄບ/ຕັດຂໍ້ຄວາມລາວດ້ວຍ overflow ຫຼື fixed height ທີ່ບໍ່ເໝາະສົມ.
- **Don't** ເພີ່ມ radius, shadow ຫຼື font size ແບບ one-off; ໃຫ້ເພີ່ມ/ໃຊ້ລະບົບ token ແທນ.