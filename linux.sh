#!/bin/bash
set -eu
R=https://github.com/weskerty/InfoWeb/releases/latest/download
S=${XDG_DATA_HOME:-$HOME/.local/share}
C=${XDG_CONFIG_HOME:-$HOME/.config}
P=$S/CheAgana
E=$(xdg-user-dir DESKTOP 2>/dev/null || echo "$HOME/Desktop")
FA(){ echo "$1"; exit 1; }
[ "$(uname -sm)" = "Linux x86_64" ] || FA "Solo para PC Linux de 64 bits."
[ "$(id -u)" != 0 ] || FA "Corre el comando sin sudo."
getconf GNU_LIBC_VERSION >/dev/null 2>&1 || FA "Este Linux no usa glibc, no es compatible."
for x in curl tar xz sha256sum; do command -v $x >/dev/null || FA "Falta $x. Instalalo y volve a correr el comando."; done
mkdir -p "$S/applications" "$C/autostart" "$HOME/.local/bin"
T=$(mktemp -d -p "$S" .cheagana.XXXXXX)
trap 'rm -rf "${T:?}"' EXIT
echo "Bajando Che Agana..."
curl -fsSL "$R/linux.json" -o "$T/j"
curl -fL# "$R/CheAgana-linux.tar.xz" -o "$T/p"
H=$(grep -o '"h": *"[0-9a-f]*"' "$T/j" | cut -d'"' -f4)
echo "$H  $T/p" | sha256sum -c --quiet || FA "La descarga vino mal. Proba de nuevo."
echo "Instalando..."
tar xJf "$T/p" -C "$T"
pkill -u "$UID" -x che-agana && sleep 4 || true
pkill -9 -u "$UID" -f "$P/(che-agana|resources/rt)" || true
[ ! -e "$P" ] || mv "$P" "$T/ant"
mv "$T/CheAgana" "$P"
L=$(ldd "$P/che-agana" | awk '/not found/{print $1}' | xargs)
[ -z "$L" ] || echo "Faltan librerias, instalalas con tu gestor de paquetes: $L"
ln -sf "$P/cheagana" "$HOME/.local/bin/cheagana"
F=$S/applications/cheagana.desktop
M="x-scheme-handler/magnet;x-scheme-handler/ed2k;image/jpeg;image/png;image/webp;image/gif;video/mp4;video/webm;video/x-matroska;audio/mpeg;audio/ogg;audio/mp4;audio/x-wav;application/pdf;text/plain;"
if command -v xdg-mime >/dev/null; then
  for x in ${M//;/ }; do
    A=$(xdg-mime query default "$x" 2>/dev/null || true)
    [ -z "$A" ] || [ "$A" = cheagana.desktop ] || xdg-mime default "$A" "$x" || true
  done
else M=; fi
cat > "$F" <<X
[Desktop Entry]
Type=Application
Name=Che Agana
Comment=Descargas, stickers, television y chat
Exec="$P/cheagana" %U
Icon=$P/resources/app/ic.png
Terminal=false
Categories=Network;
StartupWMClass=cheagana
MimeType=${M}x-scheme-handler/cheagana;
X
sed -e 's/ %U$/ -m/' -e '/^MimeType/d' "$F" > "$C/autostart/cheagana.desktop"
if [ -d "$E" ]; then
  cp "$F" "$E/cheagana.desktop"
  chmod +x "$E/cheagana.desktop"
  gio set "$E/cheagana.desktop" metadata::trusted true 2>/dev/null || true
fi
command -v update-desktop-database >/dev/null && update-desktop-database -q "$S/applications" || true
case ":$PATH:" in *":$HOME/.local/bin:"*) ;; *)
  for x in .bashrc .zshrc; do
    [ ! -f "$HOME/$x" ] || grep -q '\.local/bin' "$HOME/$x" || echo 'export PATH="$HOME/.local/bin:$PATH"' >> "$HOME/$x"
  done;;
esac
echo "Listo. Esta en el menu como Che Agana. Para borrarlo: cheagana --borrar"
if [ -n "${DISPLAY:-}${WAYLAND_DISPLAY:-}" ]; then setsid "$P/cheagana" </dev/null >/dev/null 2>&1 & fi
