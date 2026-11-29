window.NAMAY_TOUR = {
 "start": "entrada",
 "eyeHeight": 1.55,
 "mapYawOffset": 61.8,
 "nodes": [
  {
   "id": "entrada",
   "name": "Entrada",
   "local": [
    -1.4,
    1.5
   ],
   "ue": [
    54040.7,
    -4084.6,
    4554.0
   ],
   "links": [
    "centro",
    "escritorio"
   ]
  },
  {
   "id": "centro",
   "name": "Estar Â· TV",
   "local": [
    0.2,
    0.25
   ],
   "ue": [
    54122.6,
    -3898.8,
    4554.0
   ],
   "links": [
    "entrada",
    "escritorio",
    "descanso",
    "bano"
   ]
  },
  {
   "id": "escritorio",
   "name": "Escritorio",
   "local": [
    1.6,
    0.3
   ],
   "ue": [
    54248.3,
    -3837.0,
    4554.0
   ],
   "links": [
    "centro",
    "entrada",
    "descanso"
   ]
  },
  {
   "id": "descanso",
   "name": "Descanso Â· camarote",
   "local": [
    -1.2,
    -0.6
   ],
   "ue": [
    53959.0,
    -3890.0,
    4554.0
   ],
   "links": [
    "centro",
    "escritorio"
   ]
  },
  {
   "id": "bano",
   "name": "BaÃ±o",
   "local": [
    -3.2,
    -0.3
   ],
   "ue": [
    53797.0,
    -4011.0,
    4554.0
   ],
   "links": [
    "centro"
   ]
  }
 ],
 "styles": [
  {
   "id": "original",
   "name": "Nogal y terracota",
   "swatch": ""
  }
 ]
};
window.NAMAY_TOUR.path = (node, style) => `pano/${node}_360.jpg`;

