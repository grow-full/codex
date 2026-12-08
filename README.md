# Codex 사용량 표시기

Ubuntu GNOME 상단 바에서 Codex 사용량을 확인하는 도구입니다. 상단 바의 **Codex** 아이콘을 누르면 세션과 계정 사용량을 볼 수 있습니다.

## 표시 항목

- **컨텍스트 사용률** · 최근 세션의 컨텍스트 사용률을 링으로 표시합니다. Codex CLI의 계산 방식을 따릅니다.
- **세션 토큰** · 최근 세션의 누적 토큰, 마지막 모델 호출의 토큰, 기록 시각을 보여줍니다.
- **계정 사용량** · 계정에서 제공하는 5시간·주간 한도의 사용률과 누적 토큰을 보여줍니다.

세션 기록은 10초마다, 계정 사용량은 1분마다 갱신합니다. 메뉴에서 **지금 새로고침**을 누르면 계정 사용량을 바로 다시 조회합니다.

## Ubuntu 24.04에서 실행

Codex CLI가 설치되어 있고 `codex` 명령을 실행할 수 있어야 합니다. 계정 사용량을 보려면 Codex CLI에 로그인하세요.

```bash
sudo apt install python3-gi python3-cairo gir1.2-gtk-3.0 libayatana-appindicator3-1 gnome-shell-extension-appindicator

git clone https://github.com/grow-full/codex.git
cd codex
/usr/bin/python3 "codex using"
```

아이콘이 보이지 않으면 GNOME의 **Ubuntu AppIndicators** 확장이 켜져 있는지 확인하세요. 확장을 방금 설치했다면 로그아웃 후 다시 로그인하세요.

## 로그인할 때 자동 실행

저장소 폴더에서 아래 명령을 실행하세요. 다음 로그인부터 표시기가 실행됩니다.

```bash
mkdir -p "$HOME/.config/autostart"
cat > "$HOME/.config/autostart/codex-usage-indicator.desktop" <<DESKTOP
[Desktop Entry]
Type=Application
Name=Codex 사용량
Exec=/usr/bin/python3 "$(pwd -P)/codex using"
Terminal=false
OnlyShowIn=GNOME;
DESKTOP
```

## 사용량을 읽는 위치

세션 사용량은 `~/.codex/sessions`의 로컬 기록에서 읽습니다. `CODEX_HOME`을 설정했다면 해당 경로의 `sessions`를 사용합니다. 계정 사용량은 Codex CLI의 App Server를 통해 조회하며, 응답에서 값이 제공되지 않으면 메뉴에 조회할 수 없다고 표시합니다.

## Ubuntu 독에서 다시 클릭해 창 최소화

Ubuntu 기본 독에서 파일 앱 아이콘을 눌러 폴더 창을 앞으로 가져온 뒤, 같은 아이콘을 다시 눌러 최소화하려면 아래 설정을 적용하세요. 같은 앱의 창이 여러 개 열려 있으면 창 선택 화면이 표시됩니다. 이 설정은 독의 모든 앱 아이콘에 적용됩니다.

```bash
gsettings set org.gnome.shell.extensions.dash-to-dock click-action 'focus-minimize-or-appspread'
```
