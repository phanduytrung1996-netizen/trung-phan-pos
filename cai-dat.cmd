@echo off
chcp 65001 >nul
echo ============================================================
echo   TRUNG PHAN POS v1.0.0 — CAI DAT LEN CLOUDFLARE (0 DONG)
echo ============================================================
call npx -y wrangler login
call npx -y wrangler d1 create trung_phan_pos_db
echo LUU Y: Dan database_id vao wrangler.jsonc roi bam phim bat ky!
pause
call npx -y wrangler d1 execute trung_phan_pos_db --remote --file=./schema.sql
call npx -y wrangler deploy
echo HOAN TAT!
pause
