#!/usr/bin/env bash
# Despliegue opción A: build local + rsync por SSH solo de dist/
# No guarda contraseñas. Usa tu clave SSH o el agente ssh-agent.
set -euo pipefail

# --- Configura estas variables antes de ejecutar ---
SSH_USER="usuario"
SSH_HOST="softcompany.online"
SSH_PORT="22"
REMOTE_DIR="/home/usuario/public_html/portafoliojf"
# ---------------------------------------------------

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DIST_DIR="${ROOT_DIR}/dist"

if [[ ! -d "${DIST_DIR}" ]]; then
  echo "No existe dist/. Ejecuta primero: npm run build" >&2
  exit 1
fi

if [[ "${SSH_USER}" == "usuario" || "${REMOTE_DIR}" == "/home/usuario/public_html/portafoliojf" ]]; then
  echo "Edita SSH_USER, SSH_HOST, SSH_PORT y REMOTE_DIR al inicio de deploy.sh antes de desplegar." >&2
  exit 1
fi

echo "Subiendo ${DIST_DIR}/ -> ${SSH_USER}@${SSH_HOST}:${REMOTE_DIR}/ (puerto ${SSH_PORT})"
rsync -avz --delete \
  -e "ssh -p ${SSH_PORT}" \
  "${DIST_DIR}/" \
  "${SSH_USER}@${SSH_HOST}:${REMOTE_DIR}/"

echo "Listo. Verifica https://${SSH_HOST}/portafoliojf/"
