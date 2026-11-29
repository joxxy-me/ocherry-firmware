#pragma once
// Ocherry logo: pixel grid 44x45. r/R = cherry and its shade, g/G = stem and leaf, w = highlight, '.' = empty.
#include "ocherry.h"
#include <globals.h>
#include <stdint.h>

#define OCHERRY_LOGO_W 44
#define OCHERRY_LOGO_H 45

static const char *const OCHERRY_LOGO[OCHERRY_LOGO_H] = {
    "..........................GGGGGGG...........",
    "..........................GGGGGGG...........",
    "....................GG..GGgggggggGGG........",
    "....................GG..GGgggggggGGG........",
    "....................ggggGGggggggggggGG......",
    "....................gggg..ggggggggggGG......",
    "....................gggg..GGggggggggGGGG....",
    "....................gggg..GGggggggggggGG....",
    "..................gg..gg....GGggggggggGG....",
    "..................gg..gggg....ggggggggGG....",
    "................gggg....gg.....GGGgggggGGG..",
    "................gggg....gg......GGggggggGG..",
    "..............gggg......gggg......GGGGGGGG..",
    "..............gggg......gggg......GGGGGGGG..",
    "..............gggg........gg................",
    "..............ggg.........gg................",
    "............gggg..........gggg..............",
    "............gggg............gg..............",
    "............ggg.............gg..............",
    "............ggg.............gggg............",
    "..........gggg..............gggg............",
    "..........gggg................gg............",
    "..........ggg..................gg...........",
    "..........ggg..................gg...........",
    "....RRRRRRggRRRRRR........RRRRRRggRRRRRR....",
    "....RRRRRRggRRRRRR........RRRRRRggRRRRRR....",
    "..RRrrrrrRgGRrrrrrRR....RRrrrrrRggRrrrrrRR..",
    "..RRrrrrrRGGRrrrrrRR....RRrrrrrRGGRrrrrrRR..",
    "RRrrwwrrRRRRRRrrrrrrRRRRrrwwrrRRRRRRrrrrrrRR",
    "RRrrwwrrrrRRRRrrrrrrRRRRrrwwrrrrRRRRrrrrrrRR",
    "RRrrwwwwrrrrrrrrrrrrRRRRrrwwwwrrrrrrrrrrrrRR",
    "RRrrwwwwrrrrrrrrrrrrRRRRrrwwwwrrrrrrrrrrrrRR",
    "RRrrrrwwrrrrrrrrrrrrRRRRrrrrwwrrrrrrrrrrrrRR",
    "RRrrrrwwrrrrrrrrrrrrRRRRrrrrwwrrrrrrrrrrrrRR",
    "RRrrwwrrrrrrrrrrrrrRRRRRrrwwrrrrrrrrrrrrrRRR",
    "RRrrwwrrrrrrrrrrrrrRRRRRrrwwrrrrrrrrrrrrrRRR",
    "RRrrrrrrrrrrrrrrrrRRRRRRrrrrrrrrrrrrrrrrRRRR",
    "RRrrrrrrrrrrrrrrrrRRRRRRrrrrrrrrrrrrrrrrRRRR",
    "..RRrrrrrrrrrrrrRRRR....RRrrrrrrrrrrrrRRRR..",
    "..RRrrrrrrrrrrrrRRRR....RRrrrrrrrrrrrrRRRR..",
    "..RRRRrrrrrrRRRRRRRR....RRRRrrrrrrRRRRRRRR..",
    "....RRRRRRRRRRRRRR........RRRRRRRRRRRRRR....",
    "....RRRRRRRRRRRRRR........RRRRRRRRRRRRRR....",
    "......RRRRRRRRRR............RRRRRRRRRR......",
    "......RRRRRRRRRR............RRRRRRRRRR......"
};

static inline uint16_t ocherryLogoColor(char c) {
    switch (c) {
        case 'r': return tft.color565(226, 10, 10);
        case 'R': return tft.color565(144, 2, 12);
        case 'g': return tft.color565(68, 159, 20);
        case 'G': return tft.color565(9, 81, 5);
        default: return tft.color565(255, 255, 255);
    }
}

// Draws the logo with its top-left corner at (x, y); every grid cell becomes scale x scale pixels.
static inline void ocherryDrawLogo(int x, int y, int scale) {
    for (int row = 0; row < OCHERRY_LOGO_H; row++) {
        const char *line = OCHERRY_LOGO[row];
        int col = 0;
        while (col < OCHERRY_LOGO_W) {
            char c = line[col];
            if (c == '.') {
                col++;
                continue;
            }
            int run = 1;
            while (col + run < OCHERRY_LOGO_W && line[col + run] == c) run++;
            tft.fillRect(x + col * scale, y + row * scale, run * scale, scale, ocherryLogoColor(c));
            col += run;
        }
    }
}
