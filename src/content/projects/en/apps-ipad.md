---
id: apps-ipad
locale: en
order: 9
title: iPad apps
tagline: Giving work to an iPad nobody updates anymore
problem: >-
  I needed to use my iPad, but it is an iPad Air 1 stuck on iOS 12: the App
  Store no longer has versions for it, the Files app cannot see its folders and
  almost nothing installs. So I built the apps I was missing.
highlights:
  - "Second Screen: the iPad as an extended touch monitor for the laptop over USB. Windows encodes a virtual monitor to H.264 in hardware, and the app decodes it with VideoToolbox and sends touches back as clicks."
  - "Reader: opens PDF, EPUB, video, audio, text and Office documents. It reads the iPad's folders directly because it is signed without a sandbox."
  - "Dashboard: tasks, schedule, habits and commits from the Vision API, works offline and controls the laptop's music."
  - "TV Remote: controls the TV through a Raspberry Pi, with a touchpad and wallpaper changes over ADB."
  - "Send: a Windows app in C# to push files to the iPad over USB, with progress and size verification."
  - All native in Objective-C, built with Theos on WSL and packaged as .deb for the jailbroken iPad.
status: In use on my iPad · iOS 12
stack:
  - Objective-C
  - UIKit
  - Theos
  - VideoToolbox
  - C#
  - Python
footnote: >-
  The repositories are private and the apps only run on a jailbroken iPad, so
  there is no code link or demo.
---
