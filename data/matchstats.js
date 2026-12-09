/* =========================================================
   MATCH STATS — completed games only
   Keyed by the match id (the end of its match centre link,
   e.g. #match-intl-13-0-0 → "intl-13-0-0").

   Player of the Match: TEAM Full Name
   Team Stats: one line each, home side first
   Then each team's code and one line per player, in team-list order:
     No | ROLE | Name | Rating | MINS AR ARM PASS T MT TB LB K KMG TA ERR PEN TRIES C FG PG
   ROLE: FB W C 5/8 HB PR HK SR L      Rating: number or N/A
   (AR all runs, ARM run metres, T tackles, MT missed tackles, TB tackle busts,
    LB line breaks, K kicks, KMG kick metres, TA try assists, ERR errors,
    PEN penalties, C conversions, FG field goals, PG penalty goals)
   ========================================================= */
window.MATCH_STATS = {

"intl-13-3-1": `
Player of the Match: AUS Fletcher Sharpe
Team Stats:
Tries 7 - 1
Goals 8 - 0
Field Goals 0 - 0
Possession 59% - 41%
Completions 10/17 - 2/9
Errors 8 - 9
Penalties Conceded 0 - 2
Tackles 29 - 70
Missed Tackles 1 - 5
Line Breaks 33 - 16

AUS:
1  | FB  | Reece Walsh             | 69  | 80 9 93 9 2 0 0 1 0 0 0 0 0 0 0 0 0
2  | W   | Xavier Savage           | 84  | 80 5 54 3 3 0 0 2 0 0 0 2 0 1 0 0 0
3  | FB  | Tom Trbojevic           | 115 | 80 10 157 10 0 0 0 7 0 0 1 0 0 1 0 0 0
4  | FB  | Latrell Mitchell        | 88  | 80 7 78 4 0 0 0 6 0 0 1 1 0 1 0 0 0
5  | C   | Jack Bostock            | 92  | 80 3 6 2 3 0 0 2 0 0 0 0 0 2 0 0 0
6  | 5/8 | Fletcher Sharpe         | 137 | 80 22 190 14 3 0 0 6 1 40 1 1 0 1 0 0 0
7  | HB  | Nathan Cleary           | 55  | 80 10 67 9 5 0 0 1 1 13 1 3 0 0 6 0 2
8  | L   | Patrick Carrigan        | 54  | 61 9 45 9 1 0 0 0 0 0 0 0 0 0 0 0 0
9  | HK  | Harry Grant             | 81  | 80 20 93 36 1 0 0 0 0 0 0 0 0 0 0 0 0
10 | L   | Cameron Murray          | 46  | 61 7 36 5 1 0 0 0 0 0 0 0 0 0 0 0 0
11 | SR  | Dylan Lucas             | 116 | 80 14 109 8 3 0 0 4 0 0 2 0 0 1 0 0 0
12 | SR  | Hudson Young            | 60  | 80 8 50 8 1 1 0 0 0 0 1 0 0 0 0 0 0
13 | L   | Isaah Yeo               | 61  | 73 11 34 8 3 0 0 2 0 0 0 0 0 0 0 0 0
14 | SR  | Liam Martin             | 43  | 27 4 23 3 1 0 0 1 0 0 0 1 0 0 0 0 0
15 | PR  | Reuben Cotter           | 50  | 20 3 29 2 2 0 0 1 0 0 0 0 0 0 0 0 0
16 | 5/8 | Ethan Strange           | 30  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | PR  | Lindsay Collins         | 30  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0

TON:
1  | W   | Lehi Hopoate            | 18  | 80 3 23 1 3 0 0 0 0 0 0 0 0 0 0 0 0
2  | W   | Dallin Watene-Zelezniak | 20  | 80 2 4 3 4 2 0 0 0 0 0 0 0 0 0 0 0
3  | C   | Tolutau Koula           | 31  | 80 2 26 1 4 0 0 1 0 0 0 0 0 0 0 0 0
4  | C   | Robert Toia             | 15  | 80 1 7 1 2 0 0 0 0 0 0 1 0 0 0 0 0
5  | W   | Jojo Fifita             | 26  | 80 1 11 1 3 0 0 1 0 0 0 0 0 0 0 0 0
6  | C   | Kotoni Staggs           | 18  | 80 5 21 4 2 0 0 0 0 0 0 1 0 0 0 0 0
7  | HB  | Isaiya Katoa            | 54  | 80 4 94 2 8 0 0 4 0 0 1 0 0 0 0 0 0
8  | PR  | Addin Fonua-Blake       | 15  | 53 1 4 2 5 0 0 0 0 0 0 0 0 0 0 0 0
9  | HK  | Soni Luke               | 40  | 80 5 24 15 6 3 0 1 0 0 0 1 0 1 0 0 0
10 | L   | Jason Taumalolo         | 9   | 52 0 0 0 3 0 0 0 0 0 0 0 0 0 0 0 0
11 | SR  | Haumole Olakau'atu      | 16  | 80 4 35 4 6 0 0 2 0 0 0 2 0 0 0 0 0
12 | SR  | Eliesa Katoa            | 26  | 80 3 10 3 7 0 0 0 0 0 0 0 0 0 0 0 0
13 | PR  | Keaon Koloamatangi      | 43  | 66 2 8 2 12 0 0 1 0 0 0 1 2 0 0 0 0
14 | PR  | Stefano Utoikamanu      | 41  | 42 5 61 2 4 0 0 3 0 0 0 0 0 0 0 0 0
15 | SR  | Kulikefu Finefeuiaki    | 35  | 28 6 49 5 3 0 0 3 0 0 0 0 0 0 0 0 0
16 | C   | Paul Alamoti            | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | SR  | Leka Halasima           | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
`,

"intl-13-3-0": `
Player of the Match: SAM Jeremiah Nanai
Team Stats:
Tries 5 - 5
Goals 3 - 5
Field Goals 0 - 0
Possession 41% - 59%
Completions 6/12 - 8/14
Errors 8 - 6
Penalties Conceded 1 - 0
Tackles 58 - 40
Missed Tackles 1 - 1
Line Breaks 15 - 21

SAM:
1  | FB  | Sualauvi Fa'alogo       | 13  | 80 3 12 2 1 1 0 0 0 0 0 0 0 0 0 0 0
2  | W   | Brian To'o              | 37  | 80 2 17 0 2 0 0 1 0 0 0 0 0 1 0 0 0
3  | C   | Stephen Crichton        | 67  | 80 6 85 6 4 0 0 2 1 52 2 1 0 1 3 0 0
4  | FB  | Hamiso Tabuai-Fidow     | 41  | 80 4 28 6 3 0 0 1 0 0 0 0 0 1 0 0 0
5  | C   | Deine Mariner           | 43  | 80 3 95 2 4 0 0 3 0 0 0 0 0 0 0 0 0
6  | 5/8 | Jarome Luai             | 23  | 80 7 22 7 2 0 0 0 0 0 0 0 0 0 0 0 0
7  | 5/8 | Dylan Brown             | 65  | 80 12 83 11 6 0 0 1 1 1 1 1 0 1 0 0 0
8  | PR  | Payne Haas              | 22  | 64 4 36 3 4 0 0 0 0 0 0 0 0 0 0 0 0
9  | HK  | Benaiah Ioelu           | 47  | 80 11 47 23 8 0 0 2 0 0 0 0 0 0 0 0 0
10 | PR  | Terrell May             | 11  | 64 6 34 4 6 0 0 0 0 0 0 1 0 0 0 0 0
11 | SR  | Jeremiah Nanai          | 73  | 80 8 128 6 4 0 0 4 0 0 1 0 0 1 0 0 0
12 | SR  | Connelly Lemuelu        | 43  | 80 5 38 5 8 0 0 1 0 0 1 0 0 0 0 0 0
13 | PR  | Tino Fa'asuamaleaui     | 30  | 67 7 36 2 8 0 0 0 0 0 0 1 1 0 0 0 0
14 | SR  | Francis Manuleleua      | 14  | 30 4 8 2 2 0 0 0 0 0 0 0 0 0 0 0 0
15 | PR  | Spencer Leniu           | 6   | 17 2 11 1 1 0 0 0 0 0 0 2 0 0 0 0 0
16 | SR  | Simi Sasagi             | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | PR  | Junior Paulo            | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0

FIJ:
1  | FB  | Jahream Bula            | 43  | 80 7 43 5 6 0 0 1 0 0 0 0 0 0 0 0 0
2  | W   | Maika Sivo              | 72  | 80 5 71 0 2 0 0 5 0 0 0 1 0 2 0 0 0
3  | W   | Semi Valemei            | 51  | 80 6 59 9 4 0 0 2 0 0 1 0 0 0 0 0 0
4  | C   | Waqa Blake              | 29  | 80 2 2 2 1 0 0 0 0 0 1 0 0 0 0 0 0
5  | W   | Sunia Turuva            | 47  | 80 3 24 0 1 0 0 1 0 0 0 0 0 1 0 0 0
6  | 5/8 | Kurt Donoghoe           | 52  | 80 14 70 10 4 0 0 1 0 0 0 2 0 1 0 0 0
7  | 5/8 | Brandon Wakeham         | 47  | 80 6 48 5 2 0 0 2 2 105 0 1 0 0 5 0 0
8  | PR  | Caleb Navale            | 37  | 60 5 45 3 4 0 0 2 0 0 0 0 0 0 0 0 0
9  | HK  | Apisai Koroisau         | 58  | 80 10 23 33 8 0 0 1 0 0 1 0 0 0 0 0 0
10 | PR  | Jacob Saifiti           | 40  | 60 8 59 2 4 0 0 0 0 0 0 1 0 1 0 0 0
11 | SR  | Viliame Kikau           | 45  | 80 6 35 4 4 1 0 1 0 0 1 0 0 0 0 0 0
12 | SR  | Siua Wong               | 36  | 80 5 30 4 1 0 0 1 0 0 0 0 0 0 0 0 0
13 | SR  | Taane Milne             | 43  | 66 5 34 4 3 0 0 2 0 0 1 0 0 0 0 0 0
14 | SR  | Kitione Kautoga         | 15  | 21 2 26 0 1 0 0 0 0 0 0 0 0 0 0 0 0
15 | PR  | Mitchell Prest          | 26  | 21 4 31 4 1 0 0 1 0 0 0 0 0 0 0 0 0
16 | W   | Jethro Rinakama         | 16  | 15 1 15 2 0 0 0 1 0 0 0 1 0 0 0 0 0
17 | SR  | Elijah Keung            | 8   | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
`,

"intl-13-2-3": `
Player of the Match: PNG Alex Johnston
Team Stats:
Tries 6 - 2
Goals 5 - 1
Field Goals 0 - 0
Possession 66% - 34%
Completions 9/15 - 4/11
Errors 6 - 8
Penalties Conceded 0 - 1
Tackles 34 - 73
Missed Tackles 2 - 3
Line Breaks 19 - 20

PNG:
1  | FB  | Morea Morea             | 60  | 80 7 40 7 6 1 0 0 0 0 0 0 0 0 0 0 0
2  | W   | Xavier Coates           | 101 | 80 7 112 1 0 0 0 3 0 0 0 0 0 2 0 0 0
3  | W   | Alex Johnston           | 120 | 80 8 123 11 1 0 0 3 0 0 2 0 0 2 0 0 0
4  | C   | Zac Laybutt             | 70  | 80 6 65 6 3 0 0 2 0 0 1 0 0 0 0 0 0
5  | W   | Robert Derby            | 61  | 80 2 10 2 2 1 0 0 0 0 0 0 0 1 0 0 0
6  | HB  | Kyle Laybutt            | 67  | 80 12 40 11 1 0 0 1 2 70 0 1 0 0 0 0 0
7  | 5/8 | Lachlan Lam             | 51  | 80 8 41 10 3 0 0 1 0 0 0 2 0 0 0 0 0
8  | PR  | Valentine Richard       | 71  | 64 10 139 6 1 0 0 5 0 0 1 1 0 0 0 0 0
9  | HK  | Edwin Ipape             | 82  | 80 15 66 37 5 0 0 0 0 0 0 0 0 0 0 0 0
10 | SR  | Luca Moretti            | 54  | 65 9 55 7 2 0 0 1 0 0 0 0 0 0 0 0 0
11 | SR  | Rhyse Martin            | 101 | 80 15 85 12 3 0 0 1 0 0 2 1 0 1 5 0 0
12 | SR  | Nixon Putt              | 57  | 80 7 10 5 2 0 0 1 0 0 0 0 0 0 0 0 0
13 | HK  | Liam Horne              | 61  | 70 10 49 10 6 0 0 0 0 0 0 1 0 0 0 0 0
14 | L   | Jack de Belin           | 36  | 24 4 11 1 0 0 0 0 0 0 0 0 0 0 0 0 0
15 | PR  | Epel Kapinias           | 48  | 15 2 22 1 3 0 0 1 0 0 0 0 0 0 0 0 0
16 | HB  | Bailey Biondi-Odo       | 30  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | PR  | Sylvester Namo          | 30  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0

COK:
1  | FB  | Esom Ioka               | 11  | 80 2 10 3 6 1 0 0 0 0 0 1 0 0 0 0 0
2  | W   | Paul Ulberg             | 75  | 80 5 64 2 3 0 0 3 0 0 0 0 0 2 0 0 0
3  | C   | Valentine Holmes        | 62  | 80 7 128 5 5 0 0 5 0 0 1 0 0 0 1 0 0
4  | C   | KL Iro                  | 38  | 80 4 57 1 5 0 0 2 0 0 0 0 0 0 0 0 0
5  | C   | Reubenn Rennie          | 31  | 80 2 31 2 2 0 0 2 0 0 0 1 0 0 0 0 0
6  | C   | Brad Takairangi         | 27  | 80 6 31 7 4 1 0 2 0 0 1 1 0 0 0 0 0
7  | C   | Esan Marsters           | 21  | 80 3 13 3 7 1 0 1 0 0 0 1 1 0 0 0 0
8  | PR  | Davvy Moale             | 30  | 62 4 28 2 3 0 0 2 0 0 0 0 0 0 0 0 0
9  | HK  | Rua Ngatikaura          | 49  | 80 9 44 16 9 0 0 0 1 4 0 0 0 0 0 0 0
10 | PR  | Makahesi Makatoa        | 30  | 62 2 27 1 10 0 0 1 0 0 0 1 0 0 0 0 0
11 | SR  | Brendan Piakura         | 24  | 80 8 63 5 2 0 0 2 0 0 0 1 0 0 0 0 0
12 | SR  | Marata Niukore          | 26  | 80 2 10 3 7 0 0 0 0 0 0 1 0 0 0 0 0
13 | L   | Mason Teague            | 28  | 66 3 15 1 9 0 0 0 0 0 0 0 0 0 0 0 0
14 | PR  | Rhys Dakin              | 8   | 33 3 18 2 1 0 0 0 0 0 0 0 0 0 0 0 0
15 | SR  | Amare Milford           | 9   | 19 1 14 0 2 0 0 0 0 0 0 0 0 0 0 0 0
16 | C   | Delahia Wigmore         | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | PR  | K-Ci Newton-Whare       | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
`,

"intl-13-2-2": `
Player of the Match: FIJ Semi Valemei
Team Stats:
Tries 1 - 2
Goals 1 - 2
Field Goals 0 - 1
Possession 38% - 62%
Completions 5/12 - 5/13
Errors 7 - 10
Penalties Conceded 0 - 2
Tackles 68 - 46
Missed Tackles 2 - 4
Line Breaks 21 - 18

SAM:
1  | FB  | Sualauvi Fa'alogo       | 37  | 80 3 32 4 7 1 0 2 0 0 0 1 0 0 0 0 0
2  | W   | Brian To'o              | 38  | 80 7 72 0 1 1 0 2 0 0 0 0 0 0 0 0 0
3  | C   | Stephen Crichton        | 20  | 80 4 7 6 4 0 0 1 0 0 0 1 0 0 1 0 0
4  | FB  | Hamiso Tabuai-Fidow     | 63  | 80 6 56 4 3 0 0 4 0 0 0 0 0 1 0 0 0
5  | C   | Deine Mariner           | 18  | 80 1 3 0 1 0 0 2 0 0 0 0 0 0 0 0 0
6  | 5/8 | Jarome Luai             | 37  | 80 8 119 5 2 0 0 1 0 0 0 1 0 0 0 0 0
7  | 5/8 | Dylan Brown             | 41  | 80 8 38 9 10 0 0 0 0 0 0 0 0 0 0 0 0
8  | PR  | Payne Haas              | 16  | 62 2 27 2 4 0 0 2 0 0 0 1 0 0 0 0 0
9  | HK  | Benaiah Ioelu           | 46  | 80 12 62 24 10 0 0 0 0 0 0 1 0 0 0 0 0
10 | PR  | Terrell May             | 23  | 51 6 38 4 3 0 0 1 0 0 0 0 0 0 0 0 0
11 | SR  | Jeremiah Nanai          | 26  | 80 5 45 3 0 0 0 2 0 0 0 0 0 0 0 0 0
12 | SR  | Connelly Lemuelu        | 27  | 80 5 28 4 6 0 0 2 0 0 1 1 0 0 0 0 0
13 | PR  | Tino Fa'asuamaleaui     | 43  | 69 5 26 3 13 0 0 0 0 0 0 0 0 0 0 0 0
14 | SR  | Francis Manuleleua      | 20  | 30 1 14 1 5 0 0 1 0 0 0 0 0 0 0 0 0
15 | PR  | Spencer Leniu           | 13  | 29 0 0 2 5 0 0 1 0 0 0 0 0 0 0 0 0
16 | SR  | Simi Sasagi             | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | PR  | Junior Paulo            | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0

FIJ:
1  | FB  | Jahream Bula            | 49  | 80 6 40 7 4 1 0 0 0 0 1 0 0 0 0 0 0
2  | W   | Maika Sivo              | 53  | 80 4 85 2 0 1 0 4 0 0 0 1 0 1 0 0 0
3  | W   | Semi Valemei            | 81  | 80 7 64 10 2 0 0 4 0 0 1 0 0 1 0 0 0
4  | C   | Waqa Blake              | 51  | 80 5 50 7 6 2 0 3 0 0 0 2 1 0 0 0 0
5  | W   | Sunia Turuva            | 36  | 80 1 5 2 4 0 0 0 0 0 0 0 0 0 0 0 0
6  | 5/8 | Kurt Donoghoe           | 48  | 80 9 67 10 2 0 0 3 2 82 0 1 0 0 0 0 0
7  | 5/8 | Brandon Wakeham         | 44  | 80 13 55 13 3 0 0 0 0 0 0 2 0 0 2 1 0
8  | PR  | Caleb Navale            | 43  | 62 8 75 4 3 0 0 0 0 0 0 0 0 0 0 0 0
9  | HK  | Apisai Koroisau         | 66  | 80 19 146 30 4 0 0 2 0 0 0 1 0 0 0 0 0
10 | PR  | Jacob Saifiti           | 20  | 62 6 29 5 3 0 0 0 0 0 0 1 0 0 0 0 0
11 | SR  | Viliame Kikau           | 47  | 80 8 55 3 2 0 0 2 0 0 0 0 0 0 0 0 0
12 | SR  | Siua Wong               | 42  | 80 6 20 4 4 0 0 0 0 0 0 0 0 0 0 0 0
13 | SR  | Taane Milne             | 41  | 80 7 32 7 8 0 0 0 0 0 0 0 0 0 0 0 0
14 | SR  | Kitione Kautoga         | 27  | 19 2 15 1 2 0 0 0 0 0 0 0 0 0 0 0 0
15 | PR  | Mitchell Prest          | 17  | 19 1 5 1 2 0 0 0 0 0 0 0 1 0 0 0 0
16 | W   | Jethro Rinakama         | 14  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | SR  | Elijah Keung            | 14  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
`,

"intl-13-2-1": `
Player of the Match: TON Tolutau Koula
Team Stats:
Tries 2 - 2
Goals 1 - 2
Field Goals 0 - 0
Possession 42% - 58%
Completions 6/13 - 7/10
Errors 8 - 6
Penalties Conceded 1 - 2
Tackles 66 - 41
Missed Tackles 5 - 4
Line Breaks 19 - 15

NZL:
1  | FB  | Kalyn Ponga             | 24  | 80 5 28 4 3 0 0 0 0 0 0 2 0 0 0 0 0
2  | W   | Ronaldo Mulitalo        | 79  | 80 5 88 2 1 0 0 6 0 0 0 0 0 2 0 0 0
3  | FB  | Kaeo Weekes             | 30  | 80 5 5 6 4 0 0 0 0 0 1 0 0 0 0 0 0
4  | C   | Casey McLean            | 18  | 80 3 11 2 4 0 0 0 0 0 0 0 0 0 0 0 0
5  | W   | Jamayne Isaako          | 22  | 80 3 25 2 4 1 0 1 0 0 0 0 1 0 1 0 0
6  | HB  | Kodi Nikorima           | 38  | 80 7 38 7 4 0 1 2 0 0 0 0 0 0 0 0 0
7  | HB  | Jahrome Hughes          | 79  | 80 12 136 9 8 0 0 3 2 45 1 2 0 0 0 0 0
8  | PR  | Moses Leota             | 45  | 62 5 72 1 8 0 0 2 0 0 0 0 0 0 0 0 0
9  | HK  | Jeremy Marshall-King    | 64  | 80 12 47 28 7 0 0 1 0 0 0 1 0 0 0 0 0
10 | PR  | James Fisher-Harris     | 33  | 62 5 81 3 4 0 0 2 0 0 0 0 0 0 0 0 0
11 | SR  | Briton Nikora           | 9   | 80 6 30 5 2 0 0 1 0 0 0 1 0 0 0 0 0
12 | SR  | Scott Sorensen          | 33  | 80 4 14 5 9 1 0 1 0 0 0 1 0 0 0 0 0
13 | SR  | Joseph Tapine           | 31  | 69 3 13 3 7 1 0 0 0 0 0 0 0 0 0 0 0
14 | PR  | Naufahu Whyte           | 10  | 30 1 9 0 2 0 0 0 0 0 0 0 0 0 0 0 0
15 | HK  | Erin Clark              | 6   | 19 1 2 1 2 2 0 0 0 0 0 0 0 0 0 0 0
16 | FB  | Keano Kini              | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | SR  | Isaiah Papali'i         | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0

TON:
1  | W   | Lehi Hopoate            | 28  | 80 5 26 3 3 2 0 0 0 0 0 0 0 0 0 0 0
2  | W   | Dallin Watene-Zelezniak | 38  | 80 10 46 1 1 0 0 3 0 0 0 0 1 0 0 0 0
3  | C   | Tolutau Koula           | 80  | 80 8 124 10 0 0 0 6 0 0 0 0 0 1 0 0 0
4  | C   | Robert Toia             | 18  | 80 1 5 1 1 0 0 0 0 0 0 0 0 0 0 0 0
5  | W   | Jojo Fifita             | 25  | 80 1 7 3 2 1 1 0 0 0 0 0 0 0 0 0 0
6  | C   | Kotoni Staggs           | 42  | 80 12 71 8 3 0 0 1 1 7 0 1 0 0 0 0 0
7  | HB  | Isaiya Katoa            | 31  | 80 7 26 6 1 0 0 0 3 90 0 0 0 0 2 0 0
8  | PR  | Addin Fonua-Blake       | 33  | 49 3 43 0 5 1 0 2 0 0 0 0 0 0 0 0 0
9  | HK  | Soni Luke               | 45  | 80 15 45 38 5 0 0 0 0 0 0 0 0 0 0 0 0
10 | L   | Jason Taumalolo         | 29  | 38 6 54 2 4 0 0 0 0 0 0 0 0 0 0 0 0
11 | SR  | Haumole Olakau'atu      | 26  | 80 8 27 4 4 0 0 0 0 0 0 1 0 0 0 0 0
12 | SR  | Eliesa Katoa            | 35  | 80 6 56 5 6 0 0 1 0 0 0 0 1 0 0 0 0
13 | PR  | Keaon Koloamatangi      | 38  | 66 8 47 5 5 0 0 0 0 0 0 2 0 0 0 0 0
14 | PR  | Stefano Utoikamanu      | 41  | 42 5 49 4 4 0 0 2 0 0 1 0 0 0 0 0 0
15 | SR  | Kulikefu Finefeuiaki    | 41  | 42 6 30 1 3 0 0 0 0 0 0 0 0 1 0 0 0
16 | C   | Paul Alamoti            | 4   | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | SR  | Leka Halasima           | 4   | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
`,

"intl-13-2-0": `
Player of the Match: AUS Fletcher Sharpe
Team Stats:
Tries 10 - 3
Goals 10 - 3
Field Goals 0 - 0
Possession 62% - 38%
Completions 12/17 - 6/12
Errors 6 - 7
Penalties Conceded 1 - 1
Tackles 34 - 54
Missed Tackles 1 - 2
Line Breaks 29 - 13

AUS:
1  | FB  | Reece Walsh             | 55  | 80 7 54 7 3 0 0 0 0 0 0 0 0 0 0 0 0
2  | W   | Xavier Savage           | 102 | 80 5 111 4 1 1 0 3 0 0 0 0 0 2 0 0 0
3  | FB  | Tom Trbojevic           | 98  | 80 7 107 3 2 0 0 3 0 0 1 1 0 1 0 0 0
4  | FB  | Latrell Mitchell        | 57  | 80 3 21 4 1 0 0 1 0 0 0 0 0 0 0 0 0
5  | C   | Jack Bostock            | 57  | 80 3 31 1 1 0 0 2 0 0 0 0 0 0 0 0 0
6  | 5/8 | Fletcher Sharpe         | 177 | 80 15 277 12 2 0 0 4 1 52 2 0 0 3 0 0 0
7  | HB  | Nathan Cleary           | 91  | 80 13 97 13 4 0 0 3 0 0 1 2 0 1 10 0 0
8  | L   | Patrick Carrigan        | 46  | 56 5 31 3 0 0 0 0 0 0 0 1 0 0 0 0 0
9  | HK  | Harry Grant             | 137 | 80 16 183 23 4 0 0 3 0 0 2 0 1 2 0 0 0
10 | L   | Cameron Murray          | 63  | 56 5 44 2 6 0 0 1 0 0 0 0 0 0 0 0 0
11 | SR  | Dylan Lucas             | 115 | 80 9 144 7 1 0 0 5 0 0 2 0 0 1 0 0 0
12 | SR  | Hudson Young            | 77  | 80 7 74 6 3 0 0 3 0 0 0 0 0 0 0 0 0
13 | L   | Isaah Yeo               | 59  | 74 8 32 8 4 0 0 1 0 0 0 0 0 0 0 0 0
14 | SR  | Liam Martin             | 42  | 30 0 0 0 3 0 0 0 0 0 0 0 0 0 0 0 0
15 | PR  | Reuben Cotter           | 42  | 24 3 32 1 2 0 0 0 0 0 0 0 0 0 0 0 0
16 | 5/8 | Ethan Strange           | 30  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | PR  | Lindsay Collins         | 30  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0

ENG:
1  | FB  | AJ Brimson              | 17  | 80 2 26 2 3 1 0 0 0 0 0 0 0 0 0 0 0
2  | C   | Zach Eckersley          | 16  | 80 3 18 1 0 0 0 1 0 0 0 0 0 0 0 0 0
3  | C   | Herbie Farnworth        | 33  | 80 4 32 5 2 0 0 2 0 0 0 0 0 0 0 0 0
4  | 5/8 | Hugo Savala             | 29  | 80 2 56 1 2 0 0 1 0 0 0 0 0 0 3 0 0
5  | W   | Dominic Young           | 21  | 80 1 4 1 3 0 0 0 0 0 0 0 0 0 0 0 0
6  | HB  | George Williams         | 62  | 80 8 101 5 1 0 0 2 1 42 0 0 0 1 0 0 0
7  | HB  | Jamie Humphreys         | 30  | 80 5 67 5 3 0 0 2 0 0 0 1 0 0 0 0 0
8  | PR  | Max King                | 23  | 59 3 34 1 5 0 0 1 0 0 0 0 0 0 0 0 0
9  | HK  | Brad O'Neill            | 49  | 80 9 23 23 8 0 0 0 0 0 1 1 1 0 0 0 0
10 | PR  | Luke Thompson           | 19  | 46 5 19 4 6 1 0 0 0 0 0 1 0 0 0 0 0
11 | SR  | Kai Pearce-Paul         | 33  | 80 5 46 2 5 0 0 1 0 0 0 0 0 0 0 0 0
12 | SR  | Junior Nsemba           | 44  | 80 5 54 4 6 0 0 2 0 0 1 2 0 0 0 0 0
13 | L   | Victor Radley           | 32  | 67 5 25 2 9 0 0 0 0 0 0 0 0 0 0 0 0
14 | L   | Morgan Smithies         | 16  | 35 5 40 3 1 0 0 0 0 0 0 0 0 0 0 0 0
15 | SR  | Matty Nicholson         | 54  | 34 3 59 1 2 0 0 1 0 0 0 0 0 2 0 0 0
16 | HB  | Harry Smith             | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | PR  | Ethan Havard            | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
`,

"intl-13-1-3": `
Player of the Match: SAM Stephen Crichton
Team Stats:
Tries 4 - 5
Goals 3 - 5
Field Goals 0 - 0
Possession 54% - 46%
Completions 7/11 - 6/12
Errors 4 - 7
Penalties Conceded 0 - 1
Tackles 48 - 61
Missed Tackles 4 - 2
Line Breaks 15 - 20

PNG:
1  | FB  | Morea Morea             | 18  | 80 3 12 6 2 1 0 0 0 0 0 0 0 0 0 0 0
2  | W   | Xavier Coates           | 51  | 80 4 93 2 2 0 0 3 0 0 0 0 0 1 0 0 0
3  | W   | Alex Johnston           | 56  | 80 6 28 6 5 0 0 1 0 0 1 1 0 1 0 0 0
4  | C   | Zac Laybutt             | 45  | 80 6 37 5 4 0 0 2 0 0 1 1 0 0 0 0 0
5  | W   | Robert Derby            | 44  | 80 4 47 1 2 0 0 2 0 0 0 0 0 1 0 0 0
6  | HB  | Kyle Laybutt            | 23  | 80 3 10 4 2 1 1 0 1 36 0 0 0 0 0 0 0
7  | 5/8 | Lachlan Lam             | 29  | 80 10 36 8 3 0 0 0 1 59 0 1 0 0 0 0 0
8  | PR  | Valentine Richard       | 40  | 74 15 90 13 3 1 0 1 0 0 0 0 0 0 0 0 0
9  | HK  | Edwin Ipape             | 44  | 80 15 44 35 7 0 0 0 0 0 1 0 0 0 0 0 0
10 | SR  | Luca Moretti            | 32  | 74 9 79 3 5 1 0 0 0 0 0 0 0 0 0 0 0
11 | SR  | Rhyse Martin            | 71  | 80 11 92 7 4 0 0 3 0 0 1 0 0 1 3 0 0
12 | SR  | Nixon Putt              | 6   | 80 4 22 3 3 0 0 0 0 0 0 1 0 0 0 0 0
13 | HK  | Liam Horne              | 43  | 72 7 70 6 6 0 0 3 0 0 0 1 0 0 0 0 0
14 | L   | Jack de Belin           | 4   | 13 0 0 0 2 0 0 0 0 0 0 0 0 0 0 0 0
15 | PR  | Epel Kapinias           | 2   | 5 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 0
16 | HB  | Bailey Biondi-Odo       | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | PR  | Sylvester Namo          | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0

SAM:
1  | FB  | Sualauvi Fa'alogo       | 49  | 80 8 72 3 3 1 0 2 0 0 0 0 0 0 0 0 0
2  | W   | Brian To'o              | 71  | 80 4 97 7 0 0 0 2 0 0 1 0 0 1 0 0 0
3  | C   | Stephen Crichton        | 94  | 80 7 117 1 2 0 0 3 0 0 0 0 1 2 5 0 0
4  | FB  | Hamiso Tabuai-Fidow     | 50  | 80 4 34 3 2 0 0 2 0 0 1 0 0 0 0 0 0
5  | C   | Deine Mariner           | 52  | 80 2 17 4 1 0 0 1 0 0 0 0 0 1 0 0 0
6  | 5/8 | Jarome Luai             | 55  | 80 10 55 10 1 1 0 1 0 0 1 0 0 0 0 0 0
7  | 5/8 | Dylan Brown             | 38  | 80 8 24 6 7 0 0 1 0 0 0 1 0 0 0 0 0
8  | PR  | Payne Haas              | 66  | 55 9 81 4 5 0 0 1 0 0 0 0 0 1 0 0 0
9  | HK  | Benaiah Ioelu           | 80  | 80 13 41 26 12 0 1 0 0 0 0 0 0 0 0 0 0
10 | PR  | Terrell May             | 46  | 42 3 43 2 6 0 0 1 0 0 0 1 0 0 0 0 0
11 | SR  | Jeremiah Nanai          | 58  | 80 8 115 8 4 0 0 4 0 0 0 3 0 0 0 0 0
12 | SR  | Connelly Lemuelu        | 54  | 80 6 39 6 6 0 0 1 0 0 0 0 0 0 0 0 0
13 | PR  | Tino Fa'asuamaleaui     | 39  | 67 4 15 3 5 0 0 0 0 0 0 0 0 0 0 0 0
14 | SR  | Francis Manuleleua      | 33  | 39 2 13 2 3 0 0 0 0 0 1 0 0 0 0 0 0
15 | PR  | Spencer Leniu           | 36  | 39 2 24 3 5 0 0 1 0 0 0 0 0 0 0 0 0
16 | SR  | Simi Sasagi             | 16  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | PR  | Junior Paulo            | 16  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
`,

"intl-13-1-2": `
Player of the Match: FIJ Maika Sivo
Team Stats:
Tries 5 - 2
Goals 6 - 1
Field Goals 0 - 0
Possession 59% - 41%
Completions 8/13 - 6/9
Errors 5 - 5
Penalties Conceded 0 - 2
Tackles 53 - 55
Missed Tackles 0 - 0
Line Breaks 21 - 9

FIJ:
1  | FB  | Jahream Bula            | 77  | 80 5 109 4 4 0 0 2 0 0 0 0 0 0 0 0 0
2  | W   | Maika Sivo              | 132 | 80 7 173 1 2 0 0 5 0 0 0 0 0 3 0 0 0
3  | W   | Semi Valemei            | 92  | 80 7 53 7 2 0 0 3 0 0 2 1 0 1 0 0 0
4  | C   | Waqa Blake              | 52  | 80 4 20 6 2 0 0 1 0 0 0 1 0 0 0 0 0
5  | W   | Sunia Turuva            | 53  | 80 2 14 1 5 0 0 1 0 0 0 1 0 0 0 0 0
6  | 5/8 | Kurt Donoghoe           | 73  | 80 12 44 14 4 0 0 1 2 91 0 0 0 0 0 0 0
7  | 5/8 | Brandon Wakeham         | 71  | 80 13 41 11 3 0 0 0 0 0 1 0 0 0 5 0 1
8  | PR  | Caleb Navale            | 77  | 69 9 79 4 9 0 0 3 0 0 0 1 0 0 0 0 0
9  | HK  | Apisai Koroisau         | 71  | 80 9 38 33 3 0 0 0 0 0 0 1 0 0 0 0 0
10 | PR  | Jacob Saifiti           | 70  | 69 5 42 8 6 0 0 1 0 0 0 0 0 0 0 0 0
11 | SR  | Viliame Kikau           | 87  | 80 11 57 10 6 0 0 1 0 0 2 0 0 0 0 0 0
12 | SR  | Siua Wong               | 84  | 80 9 60 4 2 0 0 2 0 0 0 0 0 1 0 0 0
13 | SR  | Taane Milne             | 68  | 80 8 56 6 6 0 0 1 0 0 0 0 0 0 0 0 0
14 | SR  | Kitione Kautoga         | 34  | 10 2 19 1 0 0 0 0 0 0 0 0 0 0 0 0 0
15 | PR  | Mitchell Prest          | 31  | 10 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
16 | W   | Jethro Rinakama         | 30  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | SR  | Elijah Keung            | 30  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0

COK:
1  | FB  | Esom Ioka               | 25  | 80 2 12 1 5 0 0 0 0 0 0 0 0 0 0 0 0
2  | W   | Paul Ulberg             | 18  | 80 1 4 3 2 0 0 0 0 0 0 0 0 0 0 0 0
3  | C   | Valentine Holmes        | 73  | 80 7 98 7 6 0 0 3 0 0 0 0 0 1 1 0 0
4  | C   | KL Iro                  | 36  | 80 2 17 1 5 0 0 0 0 0 0 0 0 1 0 0 0
5  | C   | Reubenn Rennie          | 12  | 80 0 0 1 3 0 0 0 0 0 0 0 0 0 0 0 0
6  | C   | Brad Takairangi         | 37  | 80 9 53 6 4 0 0 1 2 74 0 0 0 0 0 0 0
7  | C   | Esan Marsters           | 22  | 80 5 15 6 4 0 0 0 2 51 0 1 0 0 0 0 0
8  | PR  | Davvy Moale             | 19  | 60 3 12 3 4 0 0 0 0 0 0 0 1 0 0 0 0
9  | HK  | Rua Ngatikaura          | 41  | 80 8 41 22 4 0 0 1 0 0 0 0 0 0 0 0 0
10 | PR  | Makahesi Makatoa        | 27  | 60 8 60 4 3 0 0 1 0 0 0 0 0 0 0 0 0
11 | SR  | Brendan Piakura         | 33  | 80 5 43 4 7 0 0 1 0 0 0 1 0 0 0 0 0
12 | SR  | Marata Niukore          | 36  | 80 6 50 6 3 0 0 2 0 0 1 0 0 0 0 0 0
13 | L   | Mason Teague            | 30  | 69 7 31 2 7 0 0 0 0 0 0 0 0 0 0 0 0
14 | PR  | Rhys Dakin              | 12  | 31 1 1 1 1 0 0 0 0 0 1 0 0 0 0 0 0
15 | SR  | Amare Milford           | 8   | 21 1 3 0 2 0 0 0 0 0 0 0 1 0 0 0 0
16 | C   | Delahia Wigmore         | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | PR  | K-Ci Newton-Whare       | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
`,

"intl-13-1-1": `
Player of the Match: AUS Nathan Cleary
Team Stats:
Tries 1 - 4
Goals 1 - 4
Field Goals 0 - 0
Possession 39% - 61%
Completions 5/9 - 9/11
Errors 4 - 2
Penalties Conceded 0 - 0
Tackles 64 - 41
Missed Tackles 2 - 3
Line Breaks 9 - 23

NZL:
1  | FB  | Kalyn Ponga             | 33  | 80 3 21 2 4 0 0 1 0 0 1 0 0 0 0 0 0
2  | W   | Ronaldo Mulitalo        | N/A | 80 1 13 1 1 0 0 0 0 0 0 1 0 0 0 0 0
3  | FB  | Kaeo Weekes             | 61  | 80 4 40 4 6 0 0 2 0 0 0 0 0 1 0 0 0
4  | C   | Casey McLean            | 31  | 80 4 57 5 3 0 0 2 0 0 0 1 0 0 0 0 0
5  | W   | Jamayne Isaako          | 28  | 80 2 37 2 4 0 0 2 0 0 0 0 0 0 1 0 0
6  | HB  | Kodi Nikorima           | 28  | 80 2 14 6 4 1 0 0 2 48 0 0 0 0 0 0 0
7  | HB  | Jahrome Hughes          | 33  | 80 8 88 6 2 0 0 1 1 31 0 0 0 0 0 0 0
8  | PR  | Moses Leota             | 24  | 52 4 42 1 6 0 0 0 0 0 0 0 0 0 0 0 0
9  | HK  | Jeremy Marshall-King    | 48  | 80 14 42 25 10 0 0 0 0 0 0 0 0 0 0 0 0
10 | PR  | James Fisher-Harris     | 12  | 40 4 30 2 2 0 0 0 0 0 0 1 0 0 0 0 0
11 | SR  | Briton Nikora           | 19  | 80 5 27 3 3 1 0 0 0 0 0 0 0 0 0 0 0
12 | SR  | Scott Sorensen          | 17  | 80 3 10 2 4 0 0 0 0 0 0 0 0 0 0 0 0
13 | SR  | Joseph Tapine           | 33  | 68 6 27 3 8 0 0 0 0 0 0 0 0 0 0 0 0
14 | PR  | Naufahu Whyte           | 33  | 41 5 64 3 4 0 0 1 0 0 0 1 0 0 0 0 0
15 | HK  | Erin Clark              | 14  | 41 3 23 1 3 0 0 0 0 0 0 0 0 0 0 0 0
16 | FB  | Keano Kini              | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | SR  | Isaiah Papali'i         | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0

AUS:
1  | FB  | Reece Walsh             | 68  | 80 7 97 5 2 1 0 3 0 0 0 0 0 0 0 0 0
2  | W   | Xavier Savage           | 86  | 80 5 85 5 2 0 0 3 0 0 0 1 0 1 0 0 0
3  | FB  | Tom Trbojevic           | 57  | 80 4 57 2 1 0 0 2 0 0 0 0 0 0 0 0 0
4  | FB  | Latrell Mitchell        | 62  | 80 6 43 4 2 0 0 2 0 0 0 0 0 0 0 0 0
5  | C   | Jack Bostock            | 67  | 80 5 23 4 1 0 0 2 0 0 1 0 0 0 0 0 0
6  | 5/8 | Fletcher Sharpe         | 79  | 80 10 121 9 5 0 0 2 0 0 0 0 0 0 0 0 0
7  | HB  | Nathan Cleary           | 111 | 80 12 106 5 0 0 0 2 3 72 0 0 0 2 4 0 0
8  | L   | Patrick Carrigan        | 58  | 52 6 73 2 2 0 0 1 0 0 0 0 0 0 0 0 0
9  | HK  | Harry Grant             | 92  | 80 16 50 33 10 0 0 0 0 0 1 0 0 0 0 0 0
10 | L   | Cameron Murray          | 42  | 39 5 18 3 3 0 0 1 0 0 0 1 0 0 0 0 0
11 | SR  | Dylan Lucas             | 55  | 80 4 11 5 3 1 0 1 0 0 0 0 0 0 0 0 0
12 | SR  | Hudson Young            | 100 | 80 10 62 7 3 0 0 3 0 0 1 0 0 1 0 0 0
13 | L   | Isaah Yeo               | 65  | 67 11 32 8 8 0 0 0 0 0 0 0 0 0 0 0 0
14 | SR  | Liam Martin             | 45  | 41 3 25 2 1 1 0 1 0 0 0 0 0 0 0 0 0
15 | PR  | Reuben Cotter           | 39  | 41 4 11 3 1 0 0 0 0 0 0 0 0 0 0 0 0
16 | 5/8 | Ethan Strange           | 30  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | PR  | Lindsay Collins         | 30  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
`,

"intl-13-1-0": `
Player of the Match: TON Tolutau Koula
Team Stats:
Tries 10 - 2
Goals 10 - 0
Field Goals 0 - 0
Possession 59% - 41%
Completions 11/16 - 5/8
Errors 6 - 3
Penalties Conceded 0 - 0
Tackles 41 - 47
Missed Tackles 1 - 4
Line Breaks 27 - 21

TON:
1  | W   | Lehi Hopoate            | 95  | 80 8 132 8 4 1 0 1 0 0 0 0 0 1 0 0 0
2  | W   | Dallin Watene-Zelezniak | 123 | 80 6 120 5 3 0 0 4 0 0 2 0 0 2 0 0 0
3  | C   | Tolutau Koula           | 140 | 80 10 192 8 1 0 0 5 0 0 2 1 0 2 0 0 0
4  | C   | Robert Toia             | 56  | 80 4 9 3 3 0 0 0 0 0 1 0 0 0 0 0 0
5  | W   | Jojo Fifita             | 103 | 80 7 151 5 0 0 0 6 0 0 0 0 0 1 0 0 0
6  | C   | Kotoni Staggs           | 129 | 80 16 145 12 3 0 0 2 0 0 1 0 0 2 0 0 0
7  | HB  | Isaiya Katoa            | 98  | 80 14 179 11 4 0 0 1 1 37 0 0 0 1 10 0 0
8  | PR  | Addin Fonua-Blake       | 65  | 61 8 50 4 2 0 0 2 0 0 1 0 0 0 0 0 0
9  | HK  | Soni Luke               | 76  | 80 13 90 20 5 0 0 1 0 0 0 0 0 0 0 0 0
10 | L   | Jason Taumalolo         | 50  | 61 3 9 4 4 0 0 0 0 0 0 0 0 0 0 0 0
11 | SR  | Haumole Olakau'atu      | 96  | 80 14 100 11 2 0 0 2 0 0 1 1 0 1 0 0 0
12 | SR  | Eliesa Katoa            | 56  | 80 9 41 10 3 0 0 2 0 0 1 3 0 0 0 0 0
13 | PR  | Keaon Koloamatangi      | 67  | 68 7 50 5 6 0 0 1 0 0 0 0 0 0 0 0 0
14 | PR  | Stefano Utoikamanu      | 38  | 32 4 8 3 1 0 0 0 0 0 0 0 0 0 0 0 0
15 | SR  | Kulikefu Finefeuiaki    | 34  | 20 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0
16 | C   | Paul Alamoti            | 30  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | SR  | Leka Halasima           | 30  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0

ENG:
1  | FB  | AJ Brimson              | 29  | 80 2 23 1 5 2 0 0 0 0 0 0 0 0 0 0 0
2  | C   | Zach Eckersley          | 38  | 80 3 27 1 6 0 0 2 0 0 0 0 0 0 0 0 0
3  | C   | Herbie Farnworth        | 36  | 80 6 34 7 3 0 0 2 0 0 0 2 0 0 0 0 0
4  | 5/8 | Hugo Savala             | 43  | 80 6 65 9 3 0 0 3 0 0 1 1 0 0 0 0 0
5  | W   | Dominic Young           | 58  | 80 5 53 2 2 0 0 3 0 0 1 0 0 1 0 0 0
6  | HB  | George Williams         | 34  | 80 8 31 5 2 0 0 1 2 34 0 0 0 0 0 0 0
7  | HB  | Jamie Humphreys         | 56  | 80 7 48 6 1 0 0 3 0 0 0 0 0 1 0 0 0
8  | PR  | Max King                | 18  | 62 7 14 6 3 0 0 0 0 0 0 0 0 0 0 0 0
9  | HK  | Brad O'Neill            | 48  | 80 9 47 21 7 1 0 1 0 0 0 0 0 0 0 0 0
10 | PR  | Luke Thompson           | 27  | 62 6 39 4 4 0 0 1 0 0 0 0 0 0 0 0 0
11 | SR  | Kai Pearce-Paul         | 34  | 80 8 58 6 2 0 0 2 0 0 0 1 0 0 0 0 0
12 | SR  | Junior Nsemba           | 33  | 80 6 44 5 4 0 0 2 0 0 0 0 0 0 0 0 0
13 | L   | Victor Radley           | 37  | 72 7 60 5 6 0 0 1 0 0 0 0 0 0 0 0 0
14 | L   | Morgan Smithies         | 3   | 27 0 0 0 1 1 0 0 0 0 0 0 0 0 0 0 0
15 | SR  | Matty Nicholson         | 9   | 19 2 6 2 2 0 0 0 0 0 0 0 0 0 0 0 0
16 | HB  | Harry Smith             | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | PR  | Ethan Havard            | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
`,

"intl-13-0-3": `
Player of the Match: PNG Zac Laybutt
Team Stats:
Tries 5 - 6
Goals 5 - 5
Field Goals 0 - 0
Possession 37% - 63%
Completions 5/12 - 8/11
Errors 7 - 3
Penalties Conceded 0 - 0
Tackles 57 - 27
Missed Tackles 1 - 1
Line Breaks 17 - 23

FIJ:
1  | FB  | Jahream Bula            | 27  | 80 3 13 4 6 0 0 0 0 0 0 0 0 0 0 0 0
2  | W   | Maika Sivo              | 52  | 80 3 28 1 8 0 0 2 0 0 0 1 0 1 0 0 0
3  | W   | Semi Valemei            | 73  | 80 7 127 4 3 1 0 3 0 0 2 2 0 1 0 0 0
4  | C   | Waqa Blake              | 26  | 80 4 13 4 3 0 0 2 0 0 0 0 0 0 0 0 0
5  | W   | Sunia Turuva            | 25  | 80 2 10 2 4 0 0 1 0 0 0 0 0 0 0 0 0
6  | 5/8 | Kurt Donoghoe           | 49  | 80 7 68 6 3 0 0 3 1 15 2 1 0 0 0 0 0
7  | 5/8 | Brandon Wakeham         | 52  | 80 9 106 7 3 0 0 0 0 0 0 0 0 1 5 0 0
8  | PR  | Caleb Navale            | 34  | 69 6 39 6 4 0 0 2 0 0 0 1 0 0 0 0 0
9  | HK  | Apisai Koroisau         | 38  | 80 8 35 15 4 0 0 0 0 0 0 1 0 1 0 0 0
10 | PR  | Jacob Saifiti           | 40  | 69 9 103 3 6 0 0 1 0 0 0 0 0 0 0 0 0
11 | SR  | Viliame Kikau           | 57  | 80 7 63 7 5 0 0 2 0 0 0 1 0 1 0 0 0
12 | SR  | Siua Wong               | 30  | 80 2 35 1 5 0 0 1 0 0 1 0 0 0 0 0 0
13 | SR  | Taane Milne             | 28  | 65 2 4 2 6 0 0 0 0 0 0 0 0 0 0 0 0
14 | SR  | Kitione Kautoga         | 11  | 26 3 22 2 1 0 0 0 0 0 0 0 0 0 0 0 0
15 | PR  | Mitchell Prest          | 12  | 12 3 5 3 1 0 0 0 0 0 0 0 0 0 0 0 0
16 | W   | Jethro Rinakama         | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | SR  | Elijah Keung            | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0

PNG:
1  | FB  | Morea Morea             | 32  | 80 5 29 9 3 0 0 0 0 0 0 0 0 0 0 0 0
2  | W   | Xavier Coates           | 54  | 80 3 30 3 3 0 0 1 0 0 0 0 0 1 0 0 0
3  | W   | Alex Johnston           | 65  | 80 5 58 3 4 0 0 3 0 0 0 0 0 1 0 0 0
4  | C   | Zac Laybutt             | 90  | 80 10 66 10 2 0 0 5 0 0 2 1 0 1 0 0 0
5  | W   | Robert Derby            | 86  | 80 6 69 4 2 0 0 4 0 0 0 0 0 2 0 0 0
6  | HB  | Kyle Laybutt            | 57  | 80 14 74 12 2 0 0 2 1 41 0 0 0 0 0 0 0
7  | 5/8 | Lachlan Lam             | 38  | 80 18 57 17 0 0 0 1 0 0 0 1 0 0 0 0 0
8  | PR  | Valentine Richard       | 39  | 63 10 50 9 2 0 0 1 0 0 1 0 0 0 0 0 0
9  | HK  | Edwin Ipape             | 72  | 80 9 104 26 4 0 0 0 0 0 0 0 0 1 0 0 0
10 | SR  | Luca Moretti            | 34  | 63 11 55 10 2 0 0 0 0 0 0 0 0 0 0 0 0
11 | SR  | Rhyse Martin            | 66  | 80 12 101 10 2 0 0 4 0 0 2 1 0 0 5 0 0
12 | SR  | Nixon Putt              | 45  | 80 11 32 11 1 0 0 1 0 0 1 0 0 0 0 0 0
13 | HK  | Liam Horne              | 37  | 70 10 34 10 3 0 0 0 0 0 0 1 0 0 0 0 0
14 | L   | Jack de Belin           | 27  | 28 5 41 4 2 0 0 1 0 0 0 0 0 0 0 0 0
15 | PR  | Epel Kapinias           | 12  | 18 1 7 2 1 1 0 0 0 0 0 0 0 0 0 0 0
16 | HB  | Bailey Biondi-Odo       | 8   | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | PR  | Sylvester Namo          | 8   | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
`,

"intl-13-0-2": `
Player of the Match: SAM Stephen Crichton
Team Stats:
Tries 8 - 3
Goals 7 - 3
Field Goals 0 - 0
Possession 61% - 39%
Completions 8/16 - 4/12
Errors 10 - 9
Penalties Conceded 1 - 0
Tackles 38 - 51
Missed Tackles 1 - 7
Line Breaks 34 - 24

SAM:
1  | FB  | Sualauvi Fa'alogo       | 75  | 80 6 68 4 4 0 0 3 0 0 0 0 0 0 0 0 0
2  | W   | Brian To'o              | 93  | 80 7 116 7 1 0 0 4 0 0 0 0 0 1 0 0 0
3  | C   | Stephen Crichton        | 134 | 80 11 151 5 2 0 0 5 0 0 1 0 0 2 7 0 0
4  | FB  | Hamiso Tabuai-Fidow     | 110 | 80 10 139 9 3 0 0 6 0 0 1 2 0 1 0 0 0
5  | C   | Deine Mariner           | 85  | 80 5 35 7 4 1 0 2 0 0 1 1 0 1 0 0 0
6  | 5/8 | Jarome Luai             | 55  | 80 9 26 10 0 0 0 1 0 0 0 2 0 0 0 0 0
7  | 5/8 | Dylan Brown             | 122 | 80 20 144 18 5 0 0 3 1 11 2 0 0 1 0 0 0
8  | PR  | Payne Haas              | 48  | 54 4 10 6 3 0 0 0 0 0 0 0 0 0 0 0 0
9  | HK  | Benaiah Ioelu           | 68  | 80 10 63 24 5 0 0 1 0 0 0 0 0 0 0 0 0
10 | PR  | Terrell May             | 52  | 54 6 41 4 1 0 0 1 0 0 0 0 0 0 0 0 0
11 | SR  | Jeremiah Nanai          | 74  | 80 9 88 9 0 0 0 3 0 0 1 1 0 0 0 0 0
12 | SR  | Connelly Lemuelu        | 114 | 80 12 94 12 3 0 0 5 0 0 1 2 0 2 0 0 0
13 | PR  | Tino Fa'asuamaleaui     | 60  | 73 3 6 2 8 0 0 0 0 0 0 0 1 0 0 0 0
14 | SR  | Francis Manuleleua      | 40  | 33 5 14 4 0 0 0 0 0 0 0 0 0 0 0 0 0
15 | PR  | Spencer Leniu           | 35  | 26 2 6 3 0 0 0 0 0 0 0 0 0 0 0 0 0
16 | SR  | Simi Sasagi             | 30  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | PR  | Junior Paulo            | 30  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0

COK:
1  | FB  | Esom Ioka               | 28  | 80 6 35 6 5 2 0 1 0 0 0 1 0 0 0 0 0
2  | W   | Paul Ulberg             | 52  | 80 6 64 2 4 1 0 2 0 0 0 3 0 1 0 0 0
3  | C   | Valentine Holmes        | 66  | 80 8 95 8 5 0 0 4 0 0 0 0 0 1 3 0 0
4  | C   | KL Iro                  | 55  | 80 4 59 2 1 0 0 6 0 0 0 0 0 0 0 0 0
5  | C   | Reubenn Rennie          | 28  | 80 4 33 3 2 1 0 2 0 0 0 0 0 0 0 0 0
6  | C   | Brad Takairangi         | 36  | 80 11 37 9 4 0 0 1 0 0 0 0 0 0 0 0 0
7  | C   | Esan Marsters           | 16  | 80 6 34 6 2 0 0 1 0 0 0 1 0 0 0 0 0
8  | PR  | Davvy Moale             | 51  | 62 9 59 7 4 0 0 2 0 0 2 0 0 0 0 0 0
9  | HK  | Rua Ngatikaura          | 50  | 80 10 50 21 5 1 0 1 0 0 1 1 0 1 0 0 0
10 | PR  | Makahesi Makatoa        | 13  | 49 4 15 2 2 0 0 0 0 0 0 0 0 0 0 0 0
11 | SR  | Brendan Piakura         | 41  | 80 8 59 6 4 0 0 3 0 0 0 1 0 0 0 0 0
12 | SR  | Marata Niukore          | 39  | 80 4 45 5 5 0 0 1 0 0 0 1 0 0 0 0 0
13 | L   | Mason Teague            | 18  | 67 4 12 3 5 1 0 0 0 0 0 0 0 0 0 0 0
14 | PR  | Rhys Dakin              | 14  | 32 2 6 1 3 0 0 0 0 0 0 0 0 0 0 0 0
15 | SR  | Amare Milford           | 6   | 32 1 1 1 3 1 0 0 0 0 0 0 0 0 0 0 0
16 | C   | Delahia Wigmore         | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | PR  | K-Ci Newton-Whare       | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
`,

"intl-13-0-1": `
Player of the Match: NZL Kaeo Weekes
Team Stats:
Tries 6 - 3
Goals 6 - 3
Field Goals 0 - 0
Possession 58% - 42%
Completions 8/13 - 4/11
Errors 5 - 9
Penalties Conceded 0 - 1
Tackles 44 - 54
Missed Tackles 1 - 4
Line Breaks 28 - 17

NZL:
1  | FB  | Kalyn Ponga             | 61  | 80 5 74 6 3 1 0 3 0 0 0 1 0 0 0 0 0
2  | W   | Ronaldo Mulitalo        | 75  | 80 6 55 4 2 0 0 5 0 0 0 0 0 0 0 0 0
3  | FB  | Kaeo Weekes             | 126 | 80 12 117 10 5 0 0 6 0 0 0 2 0 1 0 0 0
4  | C   | Casey McLean            | 103 | 80 6 62 7 3 0 0 3 0 0 2 0 0 1 0 0 0
5  | W   | Jamayne Isaako          | 115 | 80 6 160 5 2 0 0 4 0 0 0 0 0 2 6 0 0
6  | HB  | Kodi Nikorima           | 83  | 80 10 54 8 3 0 0 2 0 0 0 0 0 1 0 0 0
7  | HB  | Jahrome Hughes          | 66  | 80 12 72 10 3 0 0 1 0 0 0 1 0 1 0 0 0
8  | PR  | Moses Leota             | 42  | 64 5 7 4 1 0 0 0 0 0 0 0 0 0 0 0 0
9  | HK  | Jeremy Marshall-King    | 71  | 80 10 69 24 3 0 1 1 0 0 0 0 0 0 0 0 0
10 | PR  | James Fisher-Harris     | 55  | 64 6 40 5 4 0 0 0 0 0 0 0 0 0 0 0 0
11 | SR  | Briton Nikora           | 78  | 80 10 50 11 3 0 0 1 0 0 1 0 0 0 0 0 0
12 | SR  | Scott Sorensen          | 64  | 80 10 17 12 5 0 0 0 0 0 1 0 0 0 0 0 0
13 | SR  | Joseph Tapine           | 64  | 74 10 28 9 5 0 0 1 0 0 0 0 0 0 0 0 0
14 | PR  | Naufahu Whyte           | 55  | 23 3 24 4 3 0 0 1 0 0 1 1 0 0 0 0 0
15 | HK  | Erin Clark              | 35  | 17 2 3 2 1 0 0 0 0 0 0 0 0 0 0 0 0
16 | FB  | Keano Kini              | 30  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | SR  | Isaiah Papali'i         | 30  | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0

ENG:
1  | FB  | AJ Brimson              | 10  | 80 2 26 6 4 1 0 0 0 0 0 1 0 0 0 0 0
2  | C   | Zach Eckersley          | 27  | 80 5 28 6 5 0 0 3 0 0 0 3 0 0 0 0 0
3  | C   | Herbie Farnworth        | 86  | 80 7 68 7 4 0 0 4 0 0 0 0 1 2 0 0 0
4  | 5/8 | Hugo Savala             | 27  | 80 5 50 2 4 0 0 1 0 0 0 0 0 0 3 0 0
5  | W   | Dominic Young           | 46  | 80 1 24 0 4 0 0 1 0 0 0 0 0 1 0 0 0
6  | HB  | George Williams         | 44  | 80 10 85 8 3 0 0 2 0 0 0 0 0 0 0 0 0
7  | HB  | Jamie Humphreys         | 29  | 80 8 20 10 3 0 0 0 1 48 0 1 0 0 0 0 0
8  | PR  | Max King                | 29  | 61 5 26 5 6 0 0 0 0 0 1 0 0 0 0 0 0
9  | HK  | Brad O'Neill            | 49  | 80 12 62 25 8 1 0 1 0 0 1 1 0 0 0 0 0
10 | PR  | Luke Thompson           | 35  | 61 8 74 7 4 2 1 2 0 0 0 0 0 0 0 0 0
11 | SR  | Kai Pearce-Paul         | 36  | 80 8 50 9 3 0 0 2 0 0 0 1 0 0 0 0 0
12 | SR  | Junior Nsemba           | 25  | 80 3 24 3 3 0 0 1 0 0 0 0 0 0 0 0 0
13 | L   | Victor Radley           | 12  | 68 2 7 3 3 0 0 0 0 0 0 0 0 0 0 0 0
14 | L   | Morgan Smithies         | 11  | 32 1 5 1 3 0 0 0 0 0 0 0 0 0 0 0 0
15 | SR  | Matty Nicholson         | 4   | 20 1 3 1 1 0 0 0 0 0 0 0 0 0 0 0 0
16 | HB  | Harry Smith             | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | PR  | Ethan Havard            | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
`,

"intl-13-0-0": `
Player of the Match: AUS Fletcher Sharpe
Team Stats:
Tries 2 - 2
Goals 3 - 2
Field Goals 0 - 0
Possession 45% - 55%
Completions 4/12 - 5/13
Errors 8 - 9
Penalties Conceded 0 - 1
Tackles 68 - 46
Missed Tackles 4 - 3
Line Breaks 19 - 14

AUS:
1  | FB  | Reece Walsh             | 39  | 80 6 49 6 5 1 0 1 0 0 0 1 0 0 0 0 0
2  | W   | Xavier Savage           | 36  | 80 6 49 2 0 1 0 3 0 0 0 0 0 0 0 0 0
3  | FB  | Tom Trbojevic           | 56  | 80 6 42 4 3 0 0 2 0 0 0 0 0 1 0 0 0
4  | FB  | Latrell Mitchell        | 32  | 80 7 42 5 0 1 0 2 0 0 0 0 0 0 0 0 0
5  | C   | Jack Bostock            | 35  | 80 3 51 2 4 1 0 1 0 0 0 1 0 0 0 0 0
6  | 5/8 | Fletcher Sharpe         | 64  | 80 14 155 10 3 0 0 3 1 35 1 2 0 0 0 0 0
7  | HB  | Nathan Cleary           | 46  | 80 9 61 8 5 0 0 2 0 0 0 1 0 0 2 0 1
8  | L   | Patrick Carrigan        | 32  | 67 4 49 2 6 0 0 2 0 0 0 1 0 0 0 0 0
9  | HK  | Harry Grant             | 50  | 80 14 60 22 13 0 0 0 0 0 0 0 0 0 0 0 0
10 | L   | Cameron Murray          | 50  | 67 9 43 8 9 0 0 1 0 0 0 0 0 0 0 0 0
11 | SR  | Dylan Lucas             | 54  | 80 7 61 6 7 0 0 2 0 0 0 1 0 1 0 0 0
12 | SR  | Hudson Young            | 35  | 80 4 24 3 8 0 0 0 0 0 0 1 0 0 0 0 0
13 | L   | Isaah Yeo               | 26  | 73 5 22 5 7 0 0 0 0 0 0 1 0 0 0 0 0
14 | SR  | Liam Martin             | 19  | 20 2 5 1 2 0 0 0 0 0 1 0 0 0 0 0 0
15 | PR  | Reuben Cotter           | 11  | 13 1 2 1 1 0 0 0 0 0 0 0 0 0 0 0 0
16 | 5/8 | Ethan Strange           | 4   | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | PR  | Lindsay Collins         | 4   | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0

TON:
1  | W   | Lehi Hopoate            | 20  | 80 3 17 3 5 0 0 0 0 0 0 0 0 0 0 0 0
2  | W   | Dallin Watene-Zelezniak | 54  | 80 5 44 4 4 1 0 3 0 0 0 1 0 1 0 0 0
3  | C   | Tolutau Koula           | 41  | 80 6 30 6 5 0 0 1 0 0 1 2 0 1 0 0 0
4  | C   | Robert Toia             | 18  | 80 2 55 1 1 0 0 2 0 0 0 1 0 0 0 0 0
5  | W   | Jojo Fifita             | 23  | 80 1 8 0 4 0 0 0 0 0 0 0 0 0 0 0 0
6  | C   | Kotoni Staggs           | 39  | 80 11 72 13 4 0 0 1 1 30 0 1 0 0 0 0 0
7  | HB  | Isaiya Katoa            | 32  | 80 7 28 7 4 0 0 0 1 35 0 1 0 0 2 0 0
8  | PR  | Addin Fonua-Blake       | 33  | 61 8 51 5 4 0 0 1 0 0 0 0 0 0 0 0 0
9  | HK  | Soni Luke               | 39  | 80 13 51 39 4 0 0 0 0 0 0 0 1 0 0 0 0
10 | L   | Jason Taumalolo         | 30  | 61 9 78 2 1 1 0 2 0 0 0 0 0 0 0 0 0
11 | SR  | Haumole Olakau'atu      | 31  | 80 10 58 8 7 1 0 1 0 0 1 1 0 0 0 0 0
12 | SR  | Eliesa Katoa            | 47  | 80 8 60 4 5 0 0 3 0 0 0 1 0 0 0 0 0
13 | PR  | Keaon Koloamatangi      | 24  | 66 8 23 8 2 0 0 0 0 0 0 0 0 0 0 0 0
14 | PR  | Stefano Utoikamanu      | 10  | 34 2 8 1 1 0 0 0 0 0 0 0 0 0 0 0 0
15 | SR  | Kulikefu Finefeuiaki    | 5   | 20 3 8 3 2 0 0 0 0 0 0 1 0 0 0 0 0
16 | C   | Paul Alamoti            | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
17 | SR  | Leka Halasima           | N/A | 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
`

};
