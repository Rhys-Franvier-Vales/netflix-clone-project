/* ==========================================================================
   movies.js
   Movie catalogue for the Netflix clone.

   Poster images now come from Picsum (https://picsum.photos) — a free,
   no-signup photo CDN. Each poster URL uses a fixed "seed" (the movie id)
   so the same real photograph always shows for the same movie, but these
   are stock photographs, not the actual studio poster artwork.

   Want the REAL posters for these films instead? Go to themoviedb.org,
   find the movie, right-click its poster → "Copy image address", and paste
   that URL in place of the `poster:` value below for that movie. No other
   code changes needed.
   ========================================================================== */

function poster(seed) {
  // 400x600 real photograph, same seed = same photo every time
  return `https://picsum.photos/seed/${seed}/400/600`;
}

const MOVIES = {
  ryanGosling: [
    { id: "rg1", title: "La La Land", year: 2016, rating: "PG-13", desc: "A jazz pianist and an aspiring actress fall in love while pursuing their dreams in Los Angeles.", poster: "https://media.themoviedb.org/t/p/w600_and_h900_face/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg" },
    { id: "rg2", title: "Drive", year: 2011, rating: "R", desc: "A Hollywood stuntman who moonlights as a getaway driver is drawn into a dangerous heist.", poster: "https://media.themoviedb.org/t/p/w188_and_h282_face/602vevIURmpDfzbnv5Ubi6wIkQm.jpg" },
    { id: "rg3", title: "Blade Runner 2049", year: 2017, rating: "R", desc: "A young blade runner unearths a secret that could plunge what's left of society into chaos.", poster: "https://media.themoviedb.org/t/p/w600_and_h900_face/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg" },
    { id: "rg4", title: "The Notebook", year: 2004, rating: "PG-13", desc: "A poor yet passionate young man falls in love with a rich young woman in the 1940s South.", poster: "https://media.themoviedb.org/t/p/w188_and_h282_face/rNzQyW4f8B8cQeg7Dgj3n6eT5k9.jpg" },
    { id: "rg5", title: "Crazy, Stupid, Love", year: 2011, rating: "PG-13", desc: "A middle-aged husband's life changes dramatically when his wife asks him for a divorce.", poster: "https://media.themoviedb.org/t/p/w188_and_h282_face/p4RafgAPk558muOjnBMHhMArjS2.jpg" },
    { id: "rg6", title: "The Nice Guys", year: 2016, rating: "R", desc: "A private eye and a tough enforcer investigate a missing girl and a porn star's death.", poster: "https://media.themoviedb.org/t/p/w188_and_h282_face/clq4So9spa9cXk3MZy2iMdqkxP2.jpg" },
    { id: "rg7", title: "First Man", year: 2018, rating: "PG-13", desc: "A look at the life of astronaut Neil Armstrong and the mission to land on the moon.", poster: poster("rg7-firstman") },
    { id: "rg8", title: "Barbie", year: 2023, rating: "PG-13", desc: "Barbie and Ken venture from Barbieland into the real world, discovering the joys and perils of humanity.", poster: poster("rg8-barbie") },
  ],
  marvel: [
    { id: "mv1", title: "Avengers: Endgame", year: 2019, rating: "PG-13", desc: "The Avengers assemble once more to reverse Thanos' actions and restore balance to the universe.", poster: "https://media.themoviedb.org/t/p/w188_and_h282_face/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg" },
    { id: "mv2", title: "Iron Man", year: 2008, rating: "PG-13", desc: "Billionaire industrialist Tony Stark builds a suit of armor to save his life and the world.", poster: "https://media.themoviedb.org/t/p/w188_and_h282_face/78lPtwv72eTNqFW9COBYI0dWDJa.jpg" },
    { id: "mv3", title: "Spider-Man: No Way Home", year: 2021, rating: "PG-13", desc: "Peter Parker seeks Doctor Strange's help when his identity is revealed, unleashing the multiverse.", poster: "https://media.themoviedb.org/t/p/w188_and_h282_face/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg" },
    { id: "mv4", title: "Thor: Ragnarok", year: 2017, rating: "PG-13", desc: "Thor must escape the alien planet Sakaar in time to save Asgard from Hela and Ragnarok.", poster: "https://media.themoviedb.org/t/p/w188_and_h282_face/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg" },
    { id: "mv5", title: "Black Panther", year: 2018, rating: "PG-13", desc: "T'Challa returns home to the isolated, technologically advanced African nation of Wakanda.", poster: "https://media.themoviedb.org/t/p/w188_and_h282_face/uxzzxijgPIY7slzFvMotPv8wjKA.jpg" },
    { id: "mv6", title: "Guardians of the Galaxy", year: 2014, rating: "PG-13", desc: "A group of intergalactic misfits must band together to save the galaxy from a fanatical warrior.", poster: "https://media.themoviedb.org/t/p/w188_and_h282_face/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg" },
    { id: "mv7", title: "Doctor Strange", year: 2016, rating: "PG-13", desc: "A brilliant surgeon has his life changed after a car accident robs him of his hands' precision.", poster: poster("mv7-drstrange") },
    { id: "mv8", title: "Captain America: Civil War", year: 2016, rating: "PG-13", desc: "Political interference in the Avengers' activities causes a rift between former allies.", poster: poster("mv8-civilwar") },
  ],
  batman: [
    { id: "bt1", title: "The Dark Knight", year: 2008, rating: "PG-13", desc: "Batman raises the stakes in his war on crime as the Joker throws Gotham into chaos.", poster: "https://media.themoviedb.org/t/p/w188_and_h282_face/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
    { id: "bt2", title: "Batman Begins", year: 2005, rating: "PG-13", desc: "Bruce Wayne is trained by the League of Shadows before becoming Gotham's protector.", poster: "https://media.themoviedb.org/t/p/w188_and_h282_face/sPX89Td70IDDjVr85jdSBb4rWGr.jpg" },
    { id: "bt3", title: "The Batman", year: 2022, rating: "PG-13", desc: "Batman ventures into Gotham's underworld when a sadistic killer leaves a trail of clues.", poster: "https://media.themoviedb.org/t/p/w600_and_h900_face/74xTEgt7R36Fpooo50r9T25onhq.jpg" },
    { id: "bt4", title: "Joker", year: 2019, rating: "R", desc: "A failed comedian is driven insane and turns to a life of crime in Gotham City.", poster: poster("bt4-joker") },
    { id: "bt5", title: "Batman v Superman", year: 2016, rating: "PG-13", desc: "Batman takes on Superman while the world wrestles with what kind of hero it really needs.", poster: "https://media.themoviedb.org/t/p/w188_and_h282_face/5UsK3grJvtQrtzEgqNlDljJW96w.jpg" },
    { id: "bt6", title: "The Dark Knight Rises", year: 2012, rating: "PG-13", desc: "Eight years after the Joker's reign of anarchy, Batman must save Gotham from Bane.", poster: poster("bt6-darkknightrises") },
    { id: "bt7", title: "Justice League", year: 2017, rating: "PG-13", desc: "Batman and Wonder Woman recruit a team of metahumans to save the planet from Steppenwolf.", poster: "https://media.themoviedb.org/t/p/w188_and_h282_face/caIAQIoM9NLZofT8fz8t47W1gYe.jpg" },
    { id: "bt8", title: "Man of Steel", year: 2013, rating: "PG-13", desc: "A young Kal-El must decide whether to embrace his powers to save the world as Superman.", poster: poster("bt8-manofsteel") },
  ],
  trending: [
    { id: "tr1", title: "Stranger Things", year: 2016, rating: "TV-14", desc: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments.", poster: poster("tr1-strangerthings") },
    { id: "tr2", title: "Money Heist", year: 2017, rating: "TV-MA", desc: "An unusual group of robbers attempt to carry out the biggest heist in recorded history.", poster: poster("tr2-moneyheist") },
    { id: "tr3", title: "Squid Game", year: 2021, rating: "TV-MA", desc: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games.", poster: poster("tr3-squidgame") },
    { id: "tr4", title: "Wednesday", year: 2022, rating: "TV-14", desc: "Wednesday Addams navigates her years as a student at Nevermore Academy.", poster: poster("tr4-wednesday") },
    { id: "tr5", title: "Breaking Bad", year: 2008, rating: "TV-MA", desc: "A high school chemistry teacher turns to manufacturing methamphetamine to secure his family's future.", poster: poster("tr5-breakingbad") },
    { id: "tr6", title: "Dark", year: 2017, rating: "TV-MA", desc: "A family saga with a supernatural twist, set in a German town where a child's disappearance exposes secrets.", poster: poster("tr6-dark") },
    { id: "tr7", title: "The Crown", year: 2016, rating: "TV-MA", desc: "Follows the political rivalries and romance of Queen Elizabeth II's reign.", poster: poster("tr7-thecrown") },
    { id: "tr8", title: "Ozark", year: 2017, rating: "TV-MA", desc: "A financial advisor drags his family into a money laundering scheme in the Missouri Ozarks.", poster: poster("tr8-ozark") },
  ],
  popular: [
    { id: "pp1", title: "Extraction", year: 2020, rating: "R", desc: "A black-market mercenary embarks on a deadly mission to rescue a drug lord's kidnapped son.", poster: poster("pp1-extraction") },
    { id: "pp2", title: "Red Notice", year: 2021, rating: "PG-13", desc: "An Interpol agent tracks the world's most wanted art thief across the globe.", poster: poster("pp2-rednotice") },
    { id: "pp3", title: "The Witcher", year: 2019, rating: "TV-MA", desc: "Geralt of Rivia, a mutated monster hunter, struggles to find his place in a world of beasts and men.", poster: poster("pp3-witcher") },
    { id: "pp4", title: "Bridgerton", year: 2020, rating: "TV-MA", desc: "Wealth, lust, and betrayal set against the backdrop of Regency era London high society.", poster: poster("pp4-bridgerton") },
    { id: "pp5", title: "Narcos", year: 2015, rating: "TV-MA", desc: "A chronicled look at the criminal exploits of Colombian drug lord Pablo Escobar.", poster: poster("pp5-narcos") },
    { id: "pp6", title: "Emily in Paris", year: 2020, rating: "TV-MA", desc: "A young American executive is unexpectedly transferred to Paris to provide a French perspective.", poster: poster("pp6-emilyinparis") },
    { id: "pp7", title: "You", year: 2018, rating: "TV-MA", desc: "A dangerously charming, obsessive young man goes to extreme measures to insert himself into the lives of those he desires.", poster: poster("pp7-you") },
    { id: "pp8", title: "The Umbrella Academy", year: 2019, rating: "TV-14", desc: "A dysfunctional family of superheroes reunites to solve their father's mysterious death.", poster: poster("pp8-umbrellaacademy") },
  ],
};

/* Flat list of every movie, useful for search */
const ALL_MOVIES = Object.values(MOVIES).flat();

/* Category display order + friendly titles, used to render rows on Browse */
const CATEGORY_ORDER = [
  { key: "trending", label: "Trending Now" },
  { key: "ryanGosling", label: "Continue Watching" },
  { key: "marvel", label: "Marvel Universe" },
  { key: "batman", label: "DC" },
  { key: "popular", label: "Popular on Netflix" },
];