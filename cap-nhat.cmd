@echo off
chcp 65001 >nul
call npx -y wrangler d1 execute trung_phan_pos_db --remote --file=./schema.sql
call npx -y wrangler deploy
echo DA CAP NHAT XONG!
pause
