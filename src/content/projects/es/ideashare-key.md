---
id: ideashare-key
locale: es
order: 8
featured: true
title: IdeaShare Key en Linux
tagline: Proyectar a la pizarra Huawei desde Arch
problem: >-
  La llave USB que proyecta la laptop a las pizarras Huawei IdeaHub, de la UTP, solo trae
  cliente para Kylin y UOS. En Arch con Wayland la app abría, pero la pizarra
  se quedaba en negro.
highlights:
  - Reempaquetado propio con PKGBUILD en vez de debtap, sin los scripts de Huawei que corrían como root, recorrían /home y abrían la llave con permisos 0666.
  - "Encontré la causa de la pantalla negra desensamblando la librería de video: en x86_64 siempre usa el capturador de X11, y bajo XWayland ese capturador no recibe nada."
  - "La solución no toca ningún binario de Huawei: una captura por wlr-screencopy a ~30 fps y un LD_PRELOAD que sustituye solo la lectura de la pantalla raíz."
  - Corrige las coordenadas entre XWayland y el compositor, así que funciona con escalas distintas de 1, rotaciones y varias pantallas.
  - Comando ideashare con diagnóstico (doctor) y un widget para la barra de Omarchy con el estado y los fps.
  - El repo no distribuye software de Huawei. El PKGBUILD toma el .deb del CD virtual de la propia llave al compilar.
status: Probado con un IdeaHub real · código abierto
stack:
  - Arch Linux
  - PKGBUILD
  - C
  - Wayland
  - udev
  - systemd
image: /projects/ideashare-key.svg
imageCaption: el recorrido de la imagen, de Wayland a la pizarra
repo: https://github.com/Jesus41844/ideashare-key-linux
footnote: >-
  Es un paquete de Linux que se usa frente a una pizarra física.
---
