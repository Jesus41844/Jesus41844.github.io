---
id: ideashare-key
locale: en
order: 8
featured: true
title: IdeaShare Key on Linux
tagline: Casting to a Huawei whiteboard from Arch
problem: >-
  The USB dongle that casts a laptop to Huawei IdeaHub whiteboards at the UTP only ships a
  client for Kylin and UOS. On Arch with Wayland the app opened, but the
  whiteboard stayed black.
highlights:
  - My own PKGBUILD repackaging instead of debtap, without Huawei's root scripts that walked through /home and opened the dongle with 0666 permissions.
  - "I found the cause of the black screen by disassembling the video library: on x86_64 it always picks the X11 capturer, and under XWayland that capturer gets nothing."
  - "The fix touches none of Huawei's binaries: a wlr-screencopy capture at ~30 fps and an LD_PRELOAD that replaces only the root-window read."
  - It translates coordinates between XWayland and the compositor, so it works with non-1 scaling, rotations and multiple displays.
  - An ideashare command with diagnostics (doctor) and a widget for the Omarchy bar showing status and fps.
  - The repo does not ship Huawei software. The PKGBUILD takes the .deb from the dongle's own virtual CD at build time.
status: Tested with a real IdeaHub · open source
stack:
  - Arch Linux
  - PKGBUILD
  - C
  - Wayland
  - udev
  - systemd
image: /projects/ideashare-key-en.svg
imageCaption: how the picture travels, from Wayland to the whiteboard
repo: https://github.com/Jesus41844/ideashare-key-linux
footnote: >-
  It is a Linux package used in front of a physical whiteboard.
---
