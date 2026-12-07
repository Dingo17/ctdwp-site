/* =========================================================
   SEASON 14 DRAW: locked until the release time below.
   Nothing in here appears anywhere on the site until then: the
   Premiership draw, the Pre-Season Challenge and State of Origin
   are only added once the release time has passed. Until then the
   home page shows a countdown.
   Premiership lines: HOME v AWAY - Stadium, City - Day time [FTA]
   ========================================================= */
window.S14_RELEASE = "2026-12-10T17:00:00+11:00";   // Thursday 10 December, 5pm AEDT

(function(){
  const live = window.S14_FORCE === true || Date.now() >= Date.parse(window.S14_RELEASE);
  window.S14_LIVE = live;
  if(!live) return;

  window.SEASON_DATA[14] = {
    byePoints: 2,
    tieByName: true,   // before Round 1 (and on any full tie) the ladder runs in location order
    results: `
Round 1:
MEL v CBY - MUFG Stadium, Tokyo - Sat 7:30pm
SYD v BRI - Old Trafford, Manchester - Sat 11:00pm
NQL v MAN - Allegiant Stadium, Las Vegas - Sun 1:15pm
PAR v CRO - Allegiant Stadium, Las Vegas - Sun 3:30pm [FTA]
CAN v NEW - GIO Stadium, Canberra - Thu 8:00pm [FTA]
DOL v SGI - Suncorp Stadium, Brisbane - Fri 8:00pm [FTA]
WAR v WST - Eden Park, Auckland - Sat 5:30pm
PEN v GLD - Helloworld Stadium, Penrith - Sat 7:35pm
PER v SOU - Optus Stadium, Perth - Sun 4:05pm [FTA]

Round 2:
MAN v CBY - 4 Pines Park, Sydney - Thu 8:00pm [FTA]
PEN v WAR - Helloworld Stadium, Penrith - Fri 6:00pm
MEL v NEW - AAMI Park, Melbourne - Fri 8:00pm [FTA]
CAN v SGI - GIO Stadium, Canberra - Sat 3:00pm
NQL v WST - Queensland Country Bank Stadium, Townsville - Sat 5:30pm
CRO v BRI - Ocean Protect Stadium, Sydney - Sat 7:35pm
GLD v PAR - Cbus Super Stadium, Gold Coast - Sun 2:00pm
SOU v SYD - Allianz Stadium, Sydney - Sun 4:05pm [FTA]
PER v DOL - HBF Park, Perth - Sun 6:15pm

Round 3 (Multicultural Round):
NEW v PEN - McDonald Jones Stadium, Newcastle - Thu 8:00pm [FTA]
SGI v WST - WIN Stadium, Wollongong - Fri 6:00pm
BRI v CAN - Suncorp Stadium, Brisbane - Fri 8:00pm [FTA]
CBY v GLD - Accor Stadium, Sydney - Sat 3:00pm
SYD v NQL - Allianz Stadium, Sydney - Sat 5:30pm
DOL v SOU - Suncorp Stadium, Brisbane - Sat 7:35pm
WAR v CRO - Go Media Stadium, Auckland - Sun 2:00pm
MAN v PER - 4 Pines Park, Sydney - Sun 4:05pm [FTA]
PAR v MEL - CommBank Stadium, Sydney - Sun 6:15pm

Round 4:
NEW v SGI - McDonald Jones Stadium, Newcastle - Thu 8:00pm [FTA]
WST v CBY - CommBank Stadium, Sydney - Fri 6:00pm
CAN v SYD - GIO Stadium, Canberra - Fri 8:00pm [FTA]
MEL v PER - AAMI Park, Melbourne - Sat 3:00pm
GLD v SOU - Cbus Super Stadium, Gold Coast - Sat 5:30pm
CRO v DOL - Ocean Protect Stadium, Sydney - Sat 7:35pm
BRI v WAR - Suncorp Stadium, Brisbane - Sun 2:00pm
PEN v MAN - Helloworld Stadium, Penrith - Sun 4:05pm [FTA]
PAR v NQL - CommBank Stadium, Sydney - Sun 6:15pm

Round 5:
CBY v NEW - Accor Stadium, Sydney - Thu 7:50pm [FTA]
SGI v MEL - WIN Stadium, Wollongong - Fri 6:00pm
SOU v CRO - Accor Stadium, Sydney - Fri 8:00pm [FTA]
PAR v WAR - CommBank Stadium, Sydney - Sat 3:00pm
SYD v DOL - Allianz Stadium, Sydney - Sat 5:30pm
GLD v BRI - Cbus Super Stadium, Gold Coast - Sat 7:35pm
WST v MAN - Leichhardt Oval, Sydney - Sun 2:00pm
NQL v PEN - Queensland Country Bank Stadium, Townsville - Sun 4:05pm [FTA]
PER v CAN - HBF Park, Perth - Sun 6:15pm

Round 6 (Anzac Round):
SGI v CBY - Allianz Stadium, Sydney - Thu 4:00pm [FTA]
WAR v SOU - Eden Park, Auckland - Thu 6:05pm
MEL v SYD - AAMI Park, Melbourne - Thu 8:10pm [FTA]
DOL v GLD - Suncorp Stadium, Brisbane - Fri 6:00pm
BRI v NQL - Suncorp Stadium, Brisbane - Fri 8:00pm [FTA]
NEW v PER - McDonald Jones Stadium, Newcastle - Sat 5:30pm
PEN v WST - Helloworld Stadium, Penrith - Sat 7:35pm
CRO v CAN - Ocean Protect Stadium, Sydney - Sun 2:00pm
MAN v PAR - 4 Pines Park, Sydney - Sun 4:05pm [FTA]

Round 7:
SOU v BRI - Accor Stadium, Sydney - Fri 8:00pm [FTA]
CAN v PEN - GIO Stadium, Canberra - Sat 5:30pm
DOL v PAR - TIO Stadium, Darwin - Sat 7:35pm
PER v WAR - HBF Park, Perth - Sun 4:05pm [FTA]

Round 8:
CRO v SGI - Ocean Protect Stadium, Sydney - Fri 6:00pm
BRI v PEN - Suncorp Stadium, Brisbane - Fri 8:00pm [FTA]
WAR v MEL - Go Media Stadium, Auckland - Sat 3:00pm
NQL v CAN - Queensland Country Bank Stadium, Townsville - Sat 5:30pm
MAN v DOL - 4 Pines Park, Sydney - Sat 7:35pm
WST v SOU - Campbelltown Sports Stadium, Sydney - Sun 2:00pm
SYD v PER - Allianz Stadium, Sydney - Sun 4:05pm [FTA]
GLD v NEW - Cbus Super Stadium, Gold Coast - Sun 6:15pm
PAR v CBY - CommBank Stadium, Sydney - Mon 7:35pm

Round 9 (Magic Round):
SGI v BRI - Suncorp Stadium, Brisbane - Thu 7:50pm [FTA]
WST v CRO - Suncorp Stadium, Brisbane - Fri 6:00pm
MEL v DOL - Suncorp Stadium, Brisbane - Fri 8:05pm [FTA]
GLD v MAN - Suncorp Stadium, Brisbane - Sat 3:00pm
SOU v NEW - Suncorp Stadium, Brisbane - Sat 5:30pm
PEN v SYD - Suncorp Stadium, Brisbane - Sat 7:45pm [FTA]
CAN v CBY - Suncorp Stadium, Brisbane - Sun 2:00pm
WAR v NQL - Suncorp Stadium, Brisbane - Sun 4:05pm [FTA]
PAR v PER - Suncorp Stadium, Brisbane - Sun 6:15pm

Round 10:
CRO v MEL - Ocean Protect Stadium, Sydney - Thu 7:50pm [FTA]
NEW v SYD - McDonald Jones Stadium, Newcastle - Fri 6:00pm
CBY v PEN - Accor Stadium, Sydney - Fri 8:00pm [FTA]
DOL v WAR - Suncorp Stadium, Brisbane - Sat 3:00pm
PER v SGI - Allianz Stadium, Sydney - Sat 5:30pm
MAN v BRI - 4 Pines Park, Sydney - Sat 7:35pm
CAN v GLD - GIO Stadium, Canberra - Sun 2:00pm
WST v PAR - Leichhardt Oval, Sydney - Sun 4:05pm [FTA]
SOU v NQL - Allianz Stadium, Sydney - Sun 6:15pm

Round 11:
BRI v MEL - Suncorp Stadium, Brisbane - Thu 7:50pm [FTA]
CBY v DOL - Accor Stadium, Sydney - Fri 6:00pm
MAN v SYD - 4 Pines Park, Sydney - Fri 8:00pm [FTA]
PER v WST - HBF Park, Perth - Sat 3:00pm
PEN v SGI - Helloworld Stadium, Penrith - Sat 5:30pm
SOU v CAN - Accor Stadium, Sydney - Sat 7:35pm
GLD v WAR - Cbus Super Stadium, Gold Coast - Sun 2:00pm
NEW v PAR - McDonald Jones Stadium, Newcastle - Sun 4:05pm [FTA]
NQL v CRO - Queensland Country Bank Stadium, Townsville - Sun 6:15pm

Round 12 (Indigenous Round):
MEL v PEN - AAMI Park, Melbourne - Thu 7:50pm [FTA]
WST v NEW - Campbelltown Sports Stadium, Sydney - Fri 6:00pm
DOL v BRI - Suncorp Stadium, Brisbane - Fri 8:00pm [FTA]
PAR v CAN - Adelaide Oval, Adelaide - Sat 3:00pm
NQL v PER - Adelaide Oval, Adelaide - Sat 5:30pm
SGI v MAN - St George Venues Jubilee Stadium, Kogarah - Sat 7:35pm
CRO v GLD - Ocean Protect Stadium, Sydney - Sun 2:00pm
CBY v SOU - Accor Stadium, Sydney - Sun 4:05pm [FTA]
SYD v WAR - Allianz Stadium, Sydney - Sun 6:15pm

Round 13:
MEL v WST - AAMI Park, Melbourne - Thu 7:50pm [FTA]
SGI v NQL - St George Venues Jubilee Stadium, Kogarah - Fri 8:00pm [FTA]
NEW v MAN - McDonald Jones Stadium, Newcastle - Sat 5:30pm
CRO v CBY - Ocean Protect Stadium, Sydney - Sat 7:35pm
SYD v GLD - Allianz Stadium, Sydney - Sun 4:05pm [FTA]

Round 14:
SOU v PAR - Allianz Stadium, Sydney - Fri 6:00pm
BRI v CBY - Suncorp Stadium, Brisbane - Fri 8:00pm [FTA]
CAN v WST - GIO Stadium, Canberra - Sat 3:00pm
PEN v DOL - Carrington Park, Bathurst - Sat 5:30pm
SYD v CRO - Allianz Stadium, Sydney - Sat 7:35pm
NQL v NEW - Queensland Country Bank Stadium, Townsville - Sun 2:00pm
GLD v PER - Cbus Super Stadium, Gold Coast - Sun 4:05pm [FTA]
WAR v SGI - Go Media Stadium, Auckland - Sun 6:15pm
MAN v MEL - 4 Pines Park, Sydney - Mon 7:35pm

Round 15 (Women in League Round):
BRI v PAR - Suncorp Stadium, Brisbane - Thu 7:50pm [FTA]
WST v DOL - Campbelltown Sports Stadium, Sydney - Fri 6:00pm
CBY v SYD - Accor Stadium, Sydney - Fri 8:00pm [FTA]
PER v CRO - HBF Park, Perth - Sat 3:00pm
SGI v GLD - WIN Stadium, Wollongong - Sat 5:30pm
PEN v SOU - Helloworld Stadium, Penrith - Sat 7:35pm [FTA]
NEW v WAR - McDonald Jones Stadium, Newcastle - Sun 2:00pm
CAN v MAN - GIO Stadium, Canberra - Sun 4:05pm [FTA]
NQL v MEL - Queensland Country Bank Stadium, Townsville - Sun 6:15pm

Round 16:
WST v BRI - Campbelltown Sports Stadium, Sydney - Thu 7:50pm [FTA]
SGI v SYD - WIN Stadium, Wollongong - Fri 6:00pm
MAN v SOU - 4 Pines Park, Sydney - Fri 8:00pm [FTA]
MEL v GLD - AAMI Park, Melbourne - Sat 3:00pm
CRO v NEW - Ocean Protect Stadium, Sydney - Sat 5:30pm
PAR v PEN - CommBank Stadium, Sydney - Sat 7:35pm [FTA]
WAR v CAN - Go Media Stadium, Auckland - Sun 2:00pm
DOL v NQL - Suncorp Stadium, Brisbane - Sun 4:05pm [FTA]
CBY v PER - Accor Stadium, Sydney - Sun 6:15pm

Round 17:
SYD v WST - Allianz Stadium, Sydney - Thu 7:50pm [FTA]
PAR v SGI - CommBank Stadium, Sydney - Fri 6:00pm
SOU v MEL - Accor Stadium, Sydney - Fri 8:00pm [FTA]
WAR v CBY - Go Media Stadium, Auckland - Sat 3:00pm
PER v PEN - HBF Park, Perth - Sat 5:30pm
BRI v NEW - Suncorp Stadium, Brisbane - Sat 7:35pm [FTA]
DOL v CAN - Suncorp Stadium, Brisbane - Sun 2:00pm
MAN v CRO - 4 Pines Park, Sydney - Sun 4:05pm [FTA]
GLD v NQL - Cbus Super Stadium, Gold Coast - Sun 6:15pm

Round 18:
SYD v PAR - Allianz Stadium, Sydney - Thu 7:50pm [FTA]
PEN v CRO - Helloworld Stadium, Penrith - Fri 6:00pm
BRI v PER - Suncorp Stadium, Brisbane - Fri 8:00pm [FTA]
WAR v MAN - Go Media Stadium, Auckland - Sat 3:00pm
GLD v WST - Cbus Super Stadium, Gold Coast - Sat 5:30pm
CBY v NQL - Accor Stadium, Sydney - Sat 7:35pm [FTA]
SOU v SGI - Allianz Stadium, Sydney - Sun 2:00pm
NEW v DOL - McDonald Jones Stadium, Newcastle - Sun 4:05pm [FTA]
MEL v CAN - AAMI Park, Melbourne - Sun 6:15pm
`
  };

  window.PSC_DATA[14] = `
Round 1:
Sat 3:00pm SYD v CAN - Polytec Stadium, Gosford
Sat 5:30pm CBY v BRI - Belmore Sports Ground, Sydney
Sat 7:35pm NEW v MEL - McDonald Jones Stadium, Newcastle
Sun 4:05pm PAR v MAN - Campbelltown Sports Stadium, Sydney
Sun 6:15pm CRO v NQL - Ocean Protect Stadium, Sydney

Round 2:
Fri 6:00pm CAN v CBY - GIO Stadium, Canberra
Fri 8:00pm SYD v NEW - Polytec Stadium, Gosford
Sat 2:00pm MAN v CRO - 4 Pines Park, Sydney
Sat 4:00pm NQL v PAR - Barlow Park, Cairns
Sat 6:00pm BRI v MEL - Kayo Stadium, Redcliffe
Sat 8:00pm DOL v GLD - Kayo Stadium, Redcliffe
Sun 2:00pm WAR v SOU - FMG Stadium Waikato, Hamilton
Sun 4:05pm PEN v PER - Leichhardt Oval, Sydney
Sun 6:15pm WST v SGI - Leichhardt Oval, Sydney

Round 3:
Sat 5:30pm GLD v PER - Sunshine Coast Stadium, Sunshine Coast
Sat 7:35pm SGI v SOU - WIN Stadium, Wollongong
Sun 2:00pm DOL v WST - Forsyth Barr Stadium, Dunedin
Sun 4:05pm WAR v PEN - Forsyth Barr Stadium, Dunedin
`;

  window.ORIGIN_DATA[14] = `
Game 1 - QLD v NSW - Adelaide Oval, Adelaide - 8:05pm
Game 2 - QLD v NSW - Suncorp Stadium, Brisbane - 8:05pm
Game 3 - NSW v QLD - Accor Stadium, Sydney - 8:05pm
`;
})();
