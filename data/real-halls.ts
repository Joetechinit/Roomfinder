import type { Hall } from "@/types";

/**
 * Real event halls — directory listings added by the RoomFinder
 * team (5 per day from 15 Dec 2026, Lagos first, then Abuja, then
 * Nigeria, then Africa). Every hall is UNCLAIMED and not yet
 * bookable until its owner claims it and RoomFinder verifies it in
 * person — same model as data/real-hotels.ts. Facts come from the
 * venue's official pages plus a second source (see
 * docs/lagos-halls-batch-*-research.md); prices are indicative and
 * pricePerDay 0 means price on request. The 8 invented demo halls
 * in data/halls.ts are NOT part of this list and are never shown
 * to guests. Landmark Centre's photo is a generated stand-in
 * (imageMissing) until the venue supplies an official one.
 */
export const realHalls: Hall[] = [
  {
    "id": 101,
    "slug": "landmark-centre",
    "name": "Landmark Centre",
    "city": "Lagos",
    "area": "Victoria Island Annex, Oniru",
    "capacity": 2500,
    "rating": 0,
    "reviewsCount": 0,
    "pricePerDay": 0,
    "image": "/images/halls/landmark-centre.jpg",
    "facilities": [
      "Two subdividable halls",
      "Conference and meeting rooms",
      "Green rooms",
      "In-house catering",
      "Exhibition vehicle access",
      "Beachfront setting"
    ],
    "description": "A large beachfront exhibition and events centre in Landmark Village, Victoria Island Annex, with two subdividable halls, meeting rooms and green rooms for exhibitions, conferences, banquets and concerts.",
    "verificationStatus": "unclaimed",
    "address": "Plot 3 & 4 Water Corporation Road, Victoria Island Annex, Lagos",
    "phone": "+234 700 777 7777",
    "email": "info@landmarklagos.com",
    "website": "https://landmarklagos.com/",
    "metaTitle": "Landmark Centre, Victoria Island — Event Hall | RoomFinder",
    "metaDescription": "Landmark Centre in Victoria Island Annex, Lagos: halls for up to 2,500 theatre-style or 1,500 banquet, with meeting rooms and green rooms.",
    "priceNote": "Price on request — confirm current rates with the venue.",
    "imageMissing": true,
    "guide": [
      {
        "heading": "Where it is",
        "paragraphs": [
          "Landmark Centre sits inside Landmark Village on Water Corporation Road, Victoria Island Annex, in the Oniru beachfront district — close to Victoria Island's business hotels and the Lekki corridor."
        ]
      },
      {
        "heading": "The hall & capacity",
        "paragraphs": [
          "The venue's own floor plans list Hall ABC at 2,230 square metres holding 1,500 banquet-style or 2,500 theatre-style, and Hall 2 at 1,452 square metres holding 850 banquet or 1,500 theatre-style. Smaller conference rooms take about 150 theatre-style and meeting rooms 35 to 65, and the halls subdivide for smaller events."
        ]
      },
      {
        "heading": "Events it suits",
        "paragraphs": [
          "Exhibitions and trade shows are a natural fit — heavy-duty floors and roller-shutter access let vehicles in — alongside conferences, award nights, banquets and concerts."
        ]
      },
      {
        "heading": "Facilities & good to know",
        "paragraphs": [
          "Up to four green rooms serve as changing, bridal or organiser rooms, power points run under the floor at regular intervals, and catering is available in-house through Landmark Astoria. This is a directory listing: confirm rates and availability with the venue."
        ]
      }
    ]
  },
  {
    "id": 102,
    "slug": "the-civic-centre",
    "name": "The Civic Centre",
    "city": "Lagos",
    "area": "Victoria Island",
    "capacity": 800,
    "rating": 0,
    "reviewsCount": 0,
    "pricePerDay": 6950000,
    "image": "/images/halls/the-civic-centre.jpg",
    "facilities": [
      "Stage and podium",
      "Audio-visuals and projector",
      "Tables and chairs",
      "Wheelchair access",
      "Parking with security",
      "Waterfront setting"
    ],
    "description": "A waterfront events centre opposite 1004 Estate on Ozumba Mbadiwe Avenue, Victoria Island, with five halls from meeting rooms to a grand banquet hall for weddings, galas and corporate events.",
    "verificationStatus": "unclaimed",
    "address": "Opposite 1004 Estate, Ozumba Mbadiwe Avenue, Victoria Island, Lagos",
    "phone": "+234 704 700 6770",
    "email": "info@theciviccentre.com",
    "website": "https://www.theciviccentre.com/",
    "metaTitle": "The Civic Centre, Victoria Island — Event Hall | RoomFinder",
    "metaDescription": "The Civic Centre, Victoria Island, Lagos: Grand Banquet Hall for 500 banquet or 800 conference guests, plus four smaller waterfront halls.",
    "priceNote": "Grand Banquet Hall from ₦6,950,000/day on the venue's 2026 rate card (excl. tax; peak Oct–Dec ₦7,500,000). Indicative — confirm with the venue.",
    "guide": [
      {
        "heading": "Where it is",
        "paragraphs": [
          "The Civic Centre stands on the Victoria Island waterfront on Ozumba Mbadiwe Avenue, opposite 1004 Estate — an easy address for Island guests, with lagoon views from its halls."
        ]
      },
      {
        "heading": "The hall & capacity",
        "paragraphs": [
          "Its 2026 rate card lists the Grand Banquet Hall at 500 banquet, 360 classroom or 800 conference and cocktail guests. The Panoramic View Hall takes 130 banquet or 200 conference, the Waterfront 200 banquet, and two meeting rooms 40 to 80 depending on setup."
        ]
      },
      {
        "heading": "Events it suits",
        "paragraphs": [
          "Weddings, galas, corporate conferences, product launches and concerts are the centre's regular work, with smaller rooms for meetings and private dinners."
        ]
      },
      {
        "heading": "Facilities & good to know",
        "paragraphs": [
          "Stage, podium, projector, screen, microphones and built-in speakers are included for the two main halls, with tables, chairs, wheelchair access and parking with traffic and security officers. Events end by 11pm and refundable caution fees apply — confirm the current rate card with the venue."
        ]
      }
    ]
  },
  {
    "id": 103,
    "slug": "eko-convention-centre",
    "name": "Eko Convention Centre",
    "city": "Lagos",
    "area": "Victoria Island",
    "capacity": 6000,
    "rating": 0,
    "reviewsCount": 0,
    "pricePerDay": 0,
    "image": "/images/halls/eko-convention-centre.jpg",
    "facilities": [
      "Divisible main hall",
      "Built-in sound system",
      "Professional lighting",
      "Roll-away stage",
      "Grand Ballroom",
      "13 meeting rooms"
    ],
    "description": "A very large multipurpose conference, banquet and exhibition centre inside Eko Hotels & Suites, Victoria Island, divisible for smaller events, with a separate ballroom and 13 meeting rooms.",
    "verificationStatus": "unclaimed",
    "address": "Plot 1415 Adetokunbo Ademola Street, Victoria Island, Lagos",
    "phone": "+234 909 277 2700",
    "email": "banquet@ekohotels.com",
    "website": "https://www.ekohotels.com/eko-convention-center.php",
    "metaTitle": "Eko Convention Centre, Victoria Island | RoomFinder",
    "metaDescription": "Eko Convention Centre at Eko Hotels, Victoria Island, Lagos: up to 3,000 for dinner or conference events and 6,000 for concerts.",
    "priceNote": "Price on request — confirm current rates with the venue.",
    "guide": [
      {
        "heading": "Where it is",
        "paragraphs": [
          "The convention centre is part of the Eko Hotels & Suites complex on Adetokunbo Ademola Street, Victoria Island, so guests can stay on site and the Island's offices are minutes away."
        ]
      },
      {
        "heading": "The hall & capacity",
        "paragraphs": [
          "Eko Hotels states the centre holds up to 3,000 guests for dinner and conference events and up to 6,000 for concerts, across about 5,151 square metres that divide into five sections, with space for 270 exhibition booths. The separate Grand Ballroom seats 350 for dinner."
        ]
      },
      {
        "heading": "Events it suits",
        "paragraphs": [
          "Large conferences, exhibitions, award ceremonies, concerts and big weddings are its stock in trade, with meeting rooms for breakouts and smaller gatherings."
        ]
      },
      {
        "heading": "Facilities & good to know",
        "paragraphs": [
          "Built-in sound, professional lighting and a roll-away carpeted stage come with the hall, and 13 meeting rooms carry their own audio-visual equipment. This is a directory listing: confirm rates and availability with the hotel's banquet team."
        ]
      }
    ]
  },
  {
    "id": 104,
    "slug": "muson-centre",
    "name": "MUSON Centre",
    "city": "Lagos",
    "area": "Onikan, Lagos Island",
    "capacity": 1000,
    "rating": 0,
    "reviewsCount": 0,
    "pricePerDay": 0,
    "image": "/images/halls/muson-centre.jpg",
    "facilities": [
      "Shell Zenith Bank Hall",
      "Agip Recital Hall",
      "School of Music on site",
      "Orchestra and choir home"
    ],
    "description": "A long-established Onikan arts centre run by the Musical Society of Nigeria, with a main multipurpose hall and a recital hall used for concerts, AGMs, conferences and ceremonies.",
    "verificationStatus": "unclaimed",
    "address": "8/9 Marina Road, Onikan, Lagos",
    "phone": "+234 807 760 7675",
    "website": "https://muson.org/",
    "metaTitle": "MUSON Centre, Onikan — Event Hall | RoomFinder",
    "metaDescription": "MUSON Centre on Marina Road, Onikan, Lagos: Shell Zenith Bank Hall for about 1,000 guests plus the Agip Recital Hall for concerts and ceremonies.",
    "priceNote": "Price on request — confirm current rates with the venue.",
    "guide": [
      {
        "heading": "Where it is",
        "paragraphs": [
          "The MUSON Centre stands on Marina Road in Onikan, Lagos Island, near the National Museum and the Island's government and business district."
        ]
      },
      {
        "heading": "The hall & capacity",
        "paragraphs": [
          "The centre's halls are the multipurpose Shell Zenith Bank Hall — reported to hold about 1,000 guests — and the smaller Agip Recital Hall, alongside the Musical Society of Nigeria's School of Music. The venue does not publish capacities on its site, so confirm the setup for your event with the centre."
        ]
      },
      {
        "heading": "Events it suits",
        "paragraphs": [
          "Classical concerts are its home ground, but the halls also host AGMs, conferences, award ceremonies, lectures and private celebrations."
        ]
      },
      {
        "heading": "Facilities & good to know",
        "paragraphs": [
          "As the home of the MUSON orchestra, choir and music school, the centre suits events that want a serious stage and a cultural address. This is a directory listing: confirm capacity, rates and availability with the venue."
        ]
      }
    ]
  },
  {
    "id": 105,
    "slug": "classique-events-place",
    "name": "Classique Events Place",
    "city": "Lagos",
    "area": "Oregun, Ikeja",
    "capacity": 1200,
    "rating": 0,
    "reviewsCount": 0,
    "pricePerDay": 0,
    "image": "/images/halls/classique-events-place.jpg",
    "facilities": [
      "Air-conditioned halls",
      "Theatrical lighting",
      "Audio/video multimedia",
      "LED screens",
      "Changing rooms and VIP lounges",
      "On-site parking"
    ],
    "description": "An Ikeja events and conference venue on Kudirat Abiola Way, Oregun, with several air-conditioned halls, built-in lighting and multimedia for weddings, corporate events and banquets.",
    "verificationStatus": "unclaimed",
    "address": "7A Kudirat Abiola Way, Oregun, Ikeja, Lagos",
    "phone": "+234 818 515 0080",
    "email": "info@classique.ng",
    "website": "https://classique.ng/",
    "metaTitle": "Classique Events Place, Ikeja — Event Hall | RoomFinder",
    "metaDescription": "Classique Events Place, Oregun, Ikeja, Lagos: air-conditioned halls for up to 1,200 guests with theatrical lighting, LED screens and parking.",
    "priceNote": "Price on request — confirm current rates with the venue.",
    "guide": [
      {
        "heading": "Where it is",
        "paragraphs": [
          "Classique Events Place is on Kudirat Abiola Way in Oregun, Ikeja — mainland Lagos, handy for Ikeja GRA, Maryland and guests coming from the airport side of the city."
        ]
      },
      {
        "heading": "The hall & capacity",
        "paragraphs": [
          "The venue states its halls accommodate up to 1,200 guests on a 1.5-acre property, across named halls including Topaz, Pearl, Jade and Emerald, so smaller events can take one hall and large ones the full space."
        ]
      },
      {
        "heading": "Events it suits",
        "paragraphs": [
          "Weddings, corporate conferences, banquets, exhibitions and church programmes are its regular bookings."
        ]
      },
      {
        "heading": "Facilities & good to know",
        "paragraphs": [
          "Halls are fully air-conditioned with theatrical lighting, full audio and video multimedia, LED screens and plasma displays; Citadel halls add changing rooms and VIP lounges, and parking is on site. This is a directory listing: confirm rates and availability with the venue."
        ]
      }
    ]
  },
{
  "id": 106,
  "slug": "balmoral-convention-centre",
  "name": "Balmoral Convention Centre",
  "city": "Lagos",
  "area": "Victoria Island",
  "capacity": 4000,
  "rating": 0,
  "reviewsCount": 0,
  "pricePerDay": 0,
  "image": "/images/halls/balmoral-convention-centre.jpg",
  "facilities": [
    "Secured parking",
    "Security",
    "Changing rooms",
    "Sound, lighting and screens via technical partners",
    "Hotel rooms on site"
  ],
  "description": "A very large convention centre on the Federal Palace Hotel premises on Ahmadu Bello Way, Victoria Island, expandable for conferences, exhibitions, banquets and concerts.",
  "verificationStatus": "unclaimed",
  "address": "6-8 Ahmadu Bello Way, Victoria Island, Lagos",
  "phone": "+234 700 700 6000",
  "website": "https://balmoral.com.ng/why-us/balmoral-convention-centre-vi/",
  "metaTitle": "Balmoral Convention Centre, Victoria Island | RoomFinder",
  "metaDescription": "Balmoral Convention Centre at Federal Palace, Victoria Island, Lagos: up to 4,000 theatre-style or 2,500 banquet depending on floor plan.",
  "priceNote": "Price on request — confirm current rates with the venue.",
  "guide": [
    {
      "heading": "Where it is",
      "paragraphs": [
        "The centre sits on the Federal Palace Hotel premises at 6-8 Ahmadu Bello Way, Victoria Island, in the heart of the Island's hotel and office district."
      ]
    },
    {
      "heading": "The hall & capacity",
      "paragraphs": [
        "The venue's own page gives floor-plan-dependent capacities: theatre 3,500 to 4,000, hollow square 2,000 to 2,800, and banquet or cocktail 1,500 to 2,500, across about 2,100 square metres expandable to 5,000."
      ]
    },
    {
      "heading": "Events it suits",
      "paragraphs": [
        "Large conferences, exhibitions, award nights, banquets and concerts are its regular work, with hotel rooms on the same premises for out-of-town guests."
      ]
    },
    {
      "heading": "Facilities & good to know",
      "paragraphs": [
        "Secured parking, security, changing rooms and technical partners for sound, lighting and screens are listed by the venue. This is a directory listing: confirm rates and availability with the venue."
      ]
    }
  ]
},
{
  "id": 107,
  "slug": "harbour-point",
  "name": "Harbour Point",
  "city": "Lagos",
  "area": "Victoria Island",
  "capacity": 1200,
  "rating": 0,
  "reviewsCount": 0,
  "pricePerDay": 0,
  "image": "/images/halls/harbour-point.jpg",
  "facilities": [
    "Fully air-conditioned",
    "Changing rooms",
    "Four caterer serveries",
    "Multimedia facilities",
    "Enclosed parking for 500+ cars",
    "Three standby generators"
  ],
  "description": "A waterfront events venue on Wilmot Point Road, Victoria Island, run by Eventful Nigeria, with a main hall for banquets and conferences plus board and seminar rooms.",
  "verificationStatus": "unclaimed",
  "address": "4 Wilmot Point Road, off Ahmadu Bello Way, Victoria Island, Lagos",
  "website": "https://eventfulnigeria.com/harbour-point/",
  "metaTitle": "Harbour Point, Victoria Island — Event Hall | RoomFinder",
  "metaDescription": "Harbour Point, Wilmot Point Road, Victoria Island, Lagos: main hall for 1,000 banquet or 1,200 theatre-style, with parking for 500+ cars.",
  "priceNote": "Price on request — confirm current rates with the venue.",
  "imageMissing": true,
  "guide": [
    {
      "heading": "Where it is",
      "paragraphs": [
        "Harbour Point is on Wilmot Point Road off Ahmadu Bello Way, Victoria Island, close to the Island's hotels and the Lekki corridor."
      ]
    },
    {
      "heading": "The hall & capacity",
      "paragraphs": [
        "Operator Eventful Nigeria lists the main hall at 1,000 guests banquet-style or 1,200 theatre-style, alongside smaller board and seminar rooms."
      ]
    },
    {
      "heading": "Events it suits",
      "paragraphs": [
        "Weddings, corporate conferences, exhibitions and private celebrations suit the main hall, with the smaller rooms for meetings and breakouts."
      ]
    },
    {
      "heading": "Facilities & good to know",
      "paragraphs": [
        "The operator lists full air-conditioning, changing rooms, four caterer serveries, multimedia facilities, enclosed parking for over 500 cars, three standby generators and security. This is a directory listing: confirm rates and availability with the venue."
      ]
    }
  ]
},
{
  "id": 108,
  "slug": "the-lekki-coliseum",
  "name": "The Lekki Coliseum",
  "city": "Lagos",
  "area": "Lekki Phase 1",
  "capacity": 1800,
  "rating": 0,
  "reviewsCount": 0,
  "pricePerDay": 0,
  "image": "/images/halls/the-lekki-coliseum.jpg",
  "facilities": [
    "Imperial Hall with mezzanine",
    "Skyview rooftop",
    "Conference rooms",
    "Parking for 500 cars",
    "44-room hotel on site",
    "Cinema and pool"
  ],
  "description": "A Lekki Phase 1 events complex off Admiralty Way with the Imperial Hall, a rooftop space and conference rooms, plus a hotel, cinema and pool on site.",
  "verificationStatus": "unclaimed",
  "address": "Plot 14 Providence Street, off Admiralty Way, Lekki Phase 1, Lagos",
  "phone": "+234 701 278 4393",
  "email": "sales@thelekkicoliseum.com",
  "website": "https://thelekkicoliseum.com/",
  "metaTitle": "The Lekki Coliseum, Lekki Phase 1 — Event Hall | RoomFinder",
  "metaDescription": "The Lekki Coliseum, Lekki Phase 1, Lagos: Imperial Hall for 1,200 banquet or 1,800 theatre-style, rooftop for 250, parking for 500 cars.",
  "priceNote": "Price on request — confirm current rates with the venue.",
  "guide": [
    {
      "heading": "Where it is",
      "paragraphs": [
        "The Lekki Coliseum is on Providence Street off Admiralty Way in Lekki Phase 1, handy for Lekki and Ikoyi guests."
      ]
    },
    {
      "heading": "The hall & capacity",
      "paragraphs": [
        "Its own site lists the Imperial Hall at 1,200 banquet or 1,800 theatre-style plus a 200-guest mezzanine, the Skyview rooftop at 250 banquet, and conference rooms for 50 to 150."
      ]
    },
    {
      "heading": "Events it suits",
      "paragraphs": [
        "Weddings, conferences, concerts and corporate celebrations fit the Imperial Hall, with the rooftop for smaller receptions and the conference rooms for meetings."
      ]
    },
    {
      "heading": "Facilities & good to know",
      "paragraphs": [
        "Parking for 500 cars, a 44-room hotel, cinema and pool are on site. This is a directory listing: confirm hall rates and availability with the venue — room rates on its site are for the hotel, not the hall."
      ]
    }
  ]
},
{
  "id": 109,
  "slug": "sheba-centre",
  "name": "Sheba Centre",
  "city": "Lagos",
  "area": "Maryland, Ikeja",
  "capacity": 1000,
  "rating": 0,
  "reviewsCount": 0,
  "pricePerDay": 0,
  "image": "/images/halls/sheba-centre.jpg",
  "facilities": [
    "Marquee hall",
    "Conference and training room",
    "Parking",
    "CCTV and security",
    "Green photo area",
    "Children's play garden"
  ],
  "description": "A Maryland, Ikeja events centre on Mobolaji Bank Anthony Way with a 1,000-seater marquee and a smaller conference and training room.",
  "verificationStatus": "unclaimed",
  "address": "20 Mobolaji Bank Anthony Way, Maryland, Ikeja, Lagos",
  "metaTitle": "Sheba Centre, Maryland Ikeja — Event Hall | RoomFinder",
  "metaDescription": "Sheba Centre, Maryland, Ikeja, Lagos: 1,000-seater marquee (800 banquet) plus a 100-seater conference room, parking and a green photo area.",
  "priceNote": "Price on request — confirm current rates with the venue.",
  "imageMissing": true,
  "guide": [
    {
      "heading": "Where it is",
      "paragraphs": [
        "Sheba Centre is at 20 Mobolaji Bank Anthony Way in Maryland, Ikeja — mainland Lagos, on the airport-to-Ikeja corridor."
      ]
    },
    {
      "heading": "The hall & capacity",
      "paragraphs": [
        "The centre describes a 1,000-seater marquee — reported at 800 banquet-style — plus a 100-seater conference and training room."
      ]
    },
    {
      "heading": "Events it suits",
      "paragraphs": [
        "Weddings, church programmes, conferences and training sessions are its regular bookings."
      ]
    },
    {
      "heading": "Facilities & good to know",
      "paragraphs": [
        "Parking, CCTV, security, a green photo area and a children's play garden are listed by the centre. This is a directory listing: confirm rates and availability with the venue."
      ]
    }
  ]
},
{
  "id": 110,
  "slug": "the-monarch-event-centre",
  "name": "The Monarch Event Centre",
  "city": "Lagos",
  "area": "Ikate Elegushi, Lekki",
  "capacity": 1500,
  "rating": 0,
  "reviewsCount": 0,
  "pricePerDay": 0,
  "image": "/images/halls/the-monarch-event-centre.jpg",
  "facilities": [
    "Six halls",
    "Throne Room main hall",
    "Rooftop space",
    "Cathedral ceremony area",
    "Smaller private rooms"
  ],
  "description": "A multi-hall events centre at Ikate Elegushi on the Lekki-Epe Expressway, with a large Throne Room, rooftop and smaller rooms for weddings and corporate events.",
  "verificationStatus": "unclaimed",
  "address": "Ikate Elegushi, Lekki-Epe Expressway, Lekki, Lagos",
  "metaTitle": "The Monarch Event Centre, Lekki — Event Hall | RoomFinder",
  "metaDescription": "The Monarch Event Centre, Ikate Elegushi, Lekki, Lagos: six halls including the Throne Room for a reported 1,500+ guests and a rooftop space.",
  "priceNote": "Price on request — confirm current rates with the venue.",
  "imageMissing": true,
  "guide": [
    {
      "heading": "Where it is",
      "paragraphs": [
        "The Monarch Event Centre is at Ikate Elegushi on the Lekki-Epe Expressway, serving Lekki, Ajah and Sangotedo guests."
      ]
    },
    {
      "heading": "The hall & capacity",
      "paragraphs": [
        "Reports put the Throne Room at over 1,500 guests, with the Throne Mini at 350 to 400, a Deluxe room around 200 banquet, a rooftop at 120 to 150 banquet and a Noble Room for 50 to 70 — confirm the setup for your event with the venue, as it does not publish capacities on a live site."
      ]
    },
    {
      "heading": "Events it suits",
      "paragraphs": [
        "Weddings and corporate celebrations across several hall sizes are its regular work, including a cathedral-style ceremony area."
      ]
    },
    {
      "heading": "Facilities & good to know",
      "paragraphs": [
        "Six spaces let smaller events take one room while large ones use the Throne Room. This is a directory listing: confirm capacity, rates and availability with the venue."
      ]
    }
  ]
}
];

export function getRealHallBySlug(slug: string): Hall | undefined {
  return realHalls.find((h) => h.slug === slug);
}
