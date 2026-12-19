# Verification

Ran the entry locally with Node and `MAKEFUN_OUTPUT_DIR` pointing at a
scratch directory. The program wrote `entry.txt` with 887 characters,
inside the 1-to-1000 character gate. The recipe lists every ingredient
in grams (pear and pink pepper top; black coffee, jasmine and orange
blossom heart; vanilla, patchouli and cedar base; plus perfumer's
alcohol carrier), the amounts sum to 30.0 g at 15% fragrance strength,
and it includes mixing steps, 14-day maceration and a patch-test safety
note. The program itself validates the gram total, the presence of all
eight public notes and the character gate before writing. Entry file
unchanged in this commit.
