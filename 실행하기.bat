@echo off
chcp 65001 > nul
echo 짝꿍 톡톡! 메모리 놀이를 시작합니다...
start "" http://127.0.0.1:4173
node server.mjs
pause
