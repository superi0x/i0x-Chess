@echo off
echo ============================================================
echo   Building i0x Chess Engine (C++)
echo ============================================================
echo.

g++ -O2 -Wall -std=c++11 attack.cpp bitboards.cpp board.cpp data.cpp evaluate.cpp hashkeys.cpp init.cpp io.cpp makemove.cpp misc.cpp movegen.cpp perft.cpp polybook.cpp polykeys.cpp pvtable.cpp search.cpp uci.cpp validate.cpp main.cpp xboard.cpp -o i0x.exe

if %ERRORLEVEL% EQU 0 (
    echo.
    echo [SUCCESS] i0x.exe compiled successfully!
    echo To run the engine in console mode, execute: .\i0x.exe
    echo Then type 'i0x' for interactive console play, or connect to Arena / Cutechess via UCI.
    echo.
) else (
    echo.
    echo [ERROR] Build failed. Please check compiler errors above.
    echo.
)
pause
