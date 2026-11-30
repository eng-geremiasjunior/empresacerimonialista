#!/usr/bin/env bash
# Compila o aplicativo Android.
#
#   bash aplicativo/compilar.sh          → APK de teste (instala direto no celular)
#   bash aplicativo/compilar.sh loja     → AAB assinado para a Play Store
#
# Por que numa cópia: nesta máquina os programas do Windows (Java/Gradle)
# não conseguem escrever dentro da pasta do repositório. A cópia mora em
# %LOCALAPPDATA%\eorganizei-build e o resultado volta para aplicativo/saida/.
#
# O Java 21 e o Android SDK ficam em %LOCALAPPDATA%\Android (instalados em
# 30/11/2026). O google-services.json NÃO está no repositório: vem de
# %LOCALAPPDATA%\eorganizei-build\chaves\ (ou do Firebase, Configurações
# do projeto › Seus apps).
set -euo pipefail

AQUI="$(cd "$(dirname "$0")" && pwd)"
BASE="$(cygpath "$LOCALAPPDATA")"
DESTINO="$BASE/eorganizei-build"
CHAVES="$DESTINO/chaves"
export JAVA_HOME="$BASE/Android/jdk-21"
export ANDROID_HOME="$BASE/Android/Sdk"
export PATH="/c/Program Files/nodejs:$PATH"

cd "$AQUI"
npx cap sync android >/dev/null

mkdir -p "$DESTINO" "$AQUI/saida"
rm -rf "$DESTINO/aplicativo"
cp -r "$AQUI" "$DESTINO/"
rm -rf "$DESTINO/aplicativo/android/.gradle" "$DESTINO/aplicativo/saida"
if [ ! -f "$DESTINO/aplicativo/android/app/google-services.json" ] && [ -f "$CHAVES/google-services.json" ]; then
  cp "$CHAVES/google-services.json" "$DESTINO/aplicativo/android/app/"
fi
echo "sdk.dir=$(cygpath -m "$ANDROID_HOME")" > "$DESTINO/aplicativo/android/local.properties"

cd "$DESTINO/aplicativo/android"
if [ "${1:-}" = "loja" ]; then
  [ -f "$CHAVES/assinatura.properties" ] || { echo "Falta $CHAVES/assinatura.properties (a chave de envio da loja)."; exit 1; }
  cp "$CHAVES/assinatura.properties" .
  ./gradlew.bat bundleRelease --console=plain -q
  cp app/build/outputs/bundle/release/app-release.aab "$AQUI/saida/eorganizei.aab"
  echo "Pronto: aplicativo/saida/eorganizei.aab"
else
  ./gradlew.bat assembleDebug --console=plain -q
  cp app/build/outputs/apk/debug/app-debug.apk "$AQUI/saida/eorganizei-teste.apk"
  echo "Pronto: aplicativo/saida/eorganizei-teste.apk"
fi
