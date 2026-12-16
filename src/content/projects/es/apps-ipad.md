---
id: apps-ipad
locale: es
order: 9
title: Apps para el iPad
tagline: Darle trabajo a un iPad que ya nadie actualiza
problem: >-
  Necesitaba usar el iPad, pero es un iPad Air 1 que se quedó en iOS 12: la App
  Store ya no tiene versiones para él, la app Archivos no ve sus carpetas y casi
  nada se instala. Así que hice las apps que me faltaban.
highlights:
  - "Segunda Pantalla: el iPad como monitor táctil extendido de la laptop por cable USB. Windows codifica un monitor virtual en H.264 por hardware y la app lo decodifica con VideoToolbox y devuelve los toques como clics."
  - "Lector: abre PDF, EPUB, video, audio, texto y documentos de Office. Lee directo las carpetas del iPad porque se firma sin sandbox."
  - "Panel: tablero de tareas, horario, hábitos y commits que consume la API de Vision, funciona sin red y controla la música de la laptop."
  - "Control TV: control remoto de la TV a través de una Raspberry Pi, con touchpad y cambio de fondo por ADB."
  - "Enviar: app de Windows en C# para mandar archivos al iPad por cable, con progreso y verificación de tamaño."
  - Todas nativas en Objective-C, compiladas con Theos en WSL y empaquetadas como .deb para el iPad con jailbreak.
status: En uso en mi iPad · iOS 12
stack:
  - Objective-C
  - UIKit
  - Theos
  - VideoToolbox
  - C#
  - Python
footnote: >-
  Los repositorios son privados y las apps solo corren en un iPad con jailbreak,
  por eso no hay enlace al código ni demo.
---
