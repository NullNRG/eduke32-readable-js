#!/usr/bin/env bash
# Run from any directory on x86-64 Ubuntu 24.04.
set -euo pipefail
cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.."

if [[ $(uname -s) != Linux || $(uname -m) != x86_64 ]]; then
  echo 'Linux setup requires an x86-64 Linux host.' >&2
  exit 1
fi
if [[ ${1:-} == --install-system ]]; then
  shift
  apt=(apt-get)
  if (( EUID != 0 )); then apt=(sudo apt-get); fi
  "${apt[@]}" update
  "${apt[@]}" install -y build-essential clang-18 libsdl2-dev pkg-config python3-venv git ca-certificates
fi
if (( $# )); then
  echo 'Usage: bash tools/bootstrap_linux.sh [--install-system]' >&2
  exit 2
fi

for tool in python3 make gcc g++ clang-18 clang++-18 sdl2-config pkg-config git node npm; do
  if ! command -v "$tool" >/dev/null; then
    printf 'Missing %s. Install Node.js 24 or rerun with --install-system for system packages.\n' "$tool" >&2
    exit 1
  fi
done

deps="$PWD/work/dependencies"
venv="$deps/linux-venv"
sdk="${EDUKE32_EMSDK:-$deps/emsdk}"
python3 -m venv "$venv"
"$venv/bin/python" -m pip install -r dev-requirements.txt
if [[ ! -d "$sdk" ]]; then
  mkdir -p -- "$(dirname -- "$sdk")"
  git clone --depth 1 --branch 6.0.13 https://github.com/emscripten-core/emsdk.git "$sdk"
fi
"$venv/bin/python" "$sdk/emsdk.py" install 6.0.13
"$venv/bin/python" "$sdk/emsdk.py" activate 6.0.13
npm ci

# Write paths with shell escaping so checkout and SDK names may contain spaces.
{
  printf 'export PYTHON=%q\n' "$venv/bin/python"
  printf 'export EDUKE32_CLANG=%q\n' "$(command -v clang-18)"
  printf 'export EDUKE32_CLANGXX=%q\n' "$(command -v clang++-18)"
  printf 'export EDUKE32_EMSDK=%q\n' "$(cd "$sdk" && pwd)"
  printf 'unset EDUKE32_SYSROOT EDUKE32_LIBCLANG_RESOURCE_DIR EDUKE32_PYTHON_PACKAGES\n'
} > "$deps/linux-env.sh"
echo 'From the repository root, run: source work/dependencies/linux-env.sh'
