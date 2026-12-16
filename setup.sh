#!/usr/bin/env bash
# Prepares a fresh machine (about 2 minutes)
set -e
cd "$(dirname "$0")"
pip install -q --break-system-packages --root-user-action ignore sherpa-onnx==1.12.26 numpy scipy soundfile playwright
[ -d node_modules/three ] || npm install --silent
mkdir -p ~/models && cd ~/models
B=https://github.com/k2-fsa/sherpa-onnx/releases/download
[ -d kokoro-en-v0_19 ] || curl -sSfL $B/tts-models/kokoro-en-v0_19.tar.bz2 | tar xj
[ -d sherpa-onnx-whisper-base.en ] || curl -sSfL $B/asr-models/sherpa-onnx-whisper-base.en.tar.bz2 | tar xj
python3 - <<'P' || playwright install --with-deps chromium
from playwright.sync_api import sync_playwright
with sync_playwright() as p: p.chromium.launch().close()
P
for t in ffmpeg montage node; do command -v $t >/dev/null || echo "MISSING: $t"; done
echo READY
