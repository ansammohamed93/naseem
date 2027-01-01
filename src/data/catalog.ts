import type { Aura, Gender, Perfume } from '../types';
import { media } from './mediaManifest';

/**
 * Browse-only catalog ("price on request"). Written from general knowledge, NOT from a
 * supplier feed: verify names and notes before selling. One line per perfume:
 * Name|gender(m/w/u)|family(w=woody f=floral a=amber r=fresh)|top;heart;base
 */
const raw: Record<string, string> = {
'Dior': `Sauvage Elixir|m|a|Cinnamon,Nutmeg;Lavender;Licorice,Sandalwood
Dior Homme Intense|m|w|Lavender;Iris;Cedar,Vetiver
Fahrenheit|m|w|Mandarin;Violet leaf;Leather,Vetiver
Miss Dior|w|f|Mandarin;Rose,Peony;Musk
J'adore|w|f|Pear,Melon;Jasmine,Rose;Musk
Hypnotic Poison|w|a|Almond;Jasmine;Vanilla,Tonka`,
'Chanel': `Bleu de Chanel|m|w|Grapefruit,Lemon;Ginger,Jasmine;Incense,Cedar
Allure Homme Sport|m|r|Orange,Aldehydes;Pepper,Neroli;Tonka,White musk
No 5|w|f|Aldehydes,Neroli;Jasmine,Rose;Sandalwood,Vanilla
Chance Eau Tendre|w|f|Grapefruit,Quince;Jasmine,Hyacinth;Musk,Iris
Coco Noir|w|a|Grapefruit,Bergamot;Rose,Jasmine;Patchouli,Vanilla`,
'Tom Ford': `Tobacco Vanille|u|a|Tobacco leaf,Spices;Vanilla,Cacao;Dried fruit,Woods
Black Orchid|u|a|Truffle,Blackcurrant;Orchid;Patchouli,Vanilla
Ombre Leather|u|w|Cardamom;Leather,Jasmine;Amber,Moss
Lost Cherry|u|a|Cherry,Almond;Rose,Jasmine;Tonka,Peru balsam
Neroli Portofino|u|r|Bergamot,Lemon;Neroli,Orange blossom;Amber
Tuscan Leather|u|w|Raspberry,Saffron;Thyme,Jasmine;Leather,Suede`,
'Creed': `Silver Mountain Water|u|r|Bergamot,Mandarin;Green tea,Blackcurrant;Musk,Sandalwood
Green Irish Tweed|m|r|Lemon,Verbena;Violet leaf;Sandalwood,Ambergris
Millésime Impérial|u|r|Sea salt,Fruits;Iris,Lemon;Musk,Woods
Aventus for Her|w|f|Green apple,Lemon;Rose,Styrax;Musk,Peach`,
'Maison Francis Kurkdjian': `Grand Soir|u|a|Labdanum;Benzoin,Tonka;Amber,Vanilla
Aqua Universalis|u|r|Bergamot,Lemon;Lily of the valley;Musk,Woods
Oud Satin Mood|u|a|Violet;Rose;Oud,Vanilla
Gentle Fluidity Silver|u|r|Juniper,Nutmeg;Coriander;Musk,Amber`,
'Guerlain': `Shalimar|w|a|Bergamot;Iris,Jasmine;Vanilla,Tonka
L'Homme Idéal|m|w|Almond;Rosemary;Leather,Tonka
Mon Guerlain|w|a|Lavender;Jasmine;Vanilla,Sandalwood
La Petite Robe Noire|w|f|Black cherry;Rose;Patchouli,Tonka
Vetiver|m|w|Lemon,Tobacco;Vetiver;Pepper,Tonka
Santal Royal|u|w|Neroli;Rose,Cinnamon;Sandalwood,Oud`,
'Hermès': `Terre d'Hermès|m|w|Orange,Grapefruit;Pepper,Geranium;Vetiver,Cedar
Twilly d'Hermès|w|f|Ginger;Tuberose;Sandalwood
Un Jardin sur le Nil|u|r|Green mango,Grapefruit;Lotus;Incense,Sycamore
H24|m|r|Clary sage;Narcissus;Rosewood
Eau des Merveilles|w|a|Orange,Lemon;Pepper,Amber;Oak,Vetiver`,
'Yves Saint Laurent': `Black Opium|w|a|Pink pepper,Pear;Coffee,Jasmine;Vanilla,Patchouli
Y Eau de Parfum|m|r|Apple,Ginger;Sage,Geranium;Amberwood,Tonka
La Nuit de L'Homme|m|a|Cardamom;Lavender,Cedar;Coumarin,Vetiver
Mon Paris|w|f|Strawberry,Raspberry;Datura,Peony;Patchouli,Musk
Tuxedo|u|a|Violet leaf,Coriander;Rose,Pepper;Patchouli,Ambergris`,
'Giorgio Armani': `Acqua di Giò|m|r|Bergamot,Lime;Marine notes,Jasmine;Cedar,Patchouli
Acqua di Giò Profondo|m|r|Green mandarin,Marine notes;Lavender,Rosemary;Musk,Amber
Stronger With You|m|a|Cardamom,Pink pepper;Sage;Chestnut,Vanilla
Sì|w|f|Blackcurrant;Rose,Freesia;Vanilla,Patchouli
My Way|w|f|Bergamot,Orange blossom;Tuberose,Jasmine;Vanilla,Cedar`,
'Versace': `Eros|m|r|Mint,Green apple;Tonka,Geranium;Vanilla,Cedar
Dylan Blue|m|r|Bergamot,Fig leaf;Pepper,Violet leaf;Musk,Incense
Bright Crystal|w|f|Pomegranate,Yuzu;Peony,Lotus;Musk,Amber`,
'Paco Rabanne': `1 Million|m|a|Blood mandarin,Mint;Cinnamon,Rose;Leather,Amber
Invictus|m|r|Grapefruit,Marine notes;Bay leaf,Jasmine;Guaiac wood,Ambergris
Phantom|m|r|Lemon;Lavender;Vanilla,Woods
Lady Million|w|f|Neroli,Raspberry;Jasmine,Orange blossom;Patchouli,Honey`,
'Jean Paul Gaultier': `Le Male|m|a|Mint,Lavender;Cinnamon,Orange blossom;Vanilla,Tonka
Le Male Elixir|m|a|Lavender,Mint;Vanilla,Benzoin;Honey,Tobacco
Scandal|w|a|Blood orange;Honey;Patchouli`,
'Lancôme': `La Vie Est Belle|w|a|Blackcurrant,Pear;Iris,Jasmine;Praline,Vanilla
Idôle|w|f|Pear,Bergamot;Rose,Jasmine;White musk
Trésor|w|f|Peach,Pineapple;Rose,Iris;Amber,Sandalwood`,
'Gucci': `Bloom|w|f|Rangoon creeper;Tuberose,Jasmine;Orris
Guilty Pour Homme|m|w|Lemon,Lavender;Orange blossom;Cedar,Patchouli
Flora Gorgeous Gardenia|w|f|Pear;Gardenia,Jasmine;Brown sugar,Patchouli`,
'Prada': `L'Homme Prada|m|w|Neroli,Pepper;Iris,Violet;Amber,Cedar
Luna Rossa Carbon|m|r|Bergamot,Pepper;Lavender;Ambroxan,Patchouli
Paradoxe|w|f|Pear,Tangerine;Neroli;Amber,Musk`,
'Valentino': `Born in Roma Donna|w|f|Blackcurrant,Pink pepper;Jasmine;Vanilla,Cashmeran
Born in Roma Uomo|m|w|Violet leaf,Salt;Sage,Ginger;Vetiver`,
'Dolce & Gabbana': `Light Blue|w|r|Lemon,Apple;Bamboo,Jasmine;Cedar,Musk
The One for Men|m|a|Grapefruit,Coriander;Cardamom,Ginger;Tobacco,Amber`,
'Givenchy': `L'Interdit|w|f|Pear,Bergamot;Tuberose,Orange blossom;Patchouli,Vetiver
Gentleman Reserve Privée|m|w|Bergamot;Iris,Chestnut;Whisky accord,Woods`,
'Carolina Herrera': `Good Girl|w|a|Almond,Coffee;Tuberose,Jasmine;Tonka,Cacao
Bad Boy|m|a|Pepper,Bergamot;Sage,Cedar;Tonka,Cacao`,
'Montblanc': `Explorer|m|w|Bergamot,Pink pepper;Vetiver,Leather;Ambroxan,Patchouli
Legend|m|r|Lavender,Pineapple;Geranium,Apple;Oakmoss,Sandalwood`,
'Azzaro': `Wanted|m|w|Lemon,Ginger;Cardamom,Juniper;Tonka,Vetiver
The Most Wanted|m|a|Cardamom;Toffee;Amberwood`,
'Viktor&Rolf': `Flowerbomb|w|f|Bergamot,Tea;Jasmine,Rose;Patchouli,Musk
Spicebomb Extreme|m|a|Black pepper;Cinnamon,Cumin;Tobacco,Vanilla`,
'Mugler': `Angel|w|a|Melon,Bergamot;Honey,Red fruits;Patchouli,Caramel
Alien|w|a|Mandarin;Jasmine sambac;Cashmeran,Amber`,
'Parfums de Marly': `Layton|m|a|Apple,Lavender;Jasmine,Violet;Vanilla,Sandalwood
Herod|m|a|Cinnamon,Pepper;Tobacco,Osmanthus;Vanilla,Musk
Pegasus|m|a|Heliotrope,Cumin;Almond,Jasmine;Vanilla,Sandalwood
Valaya|w|f|Peach,Bergamot;White flowers;Musk,Vanilla`,
'Xerjoff': `Erba Pura|u|r|Orange,Lemon;Fruits;Musk,Amber
Naxos|u|a|Lavender,Citrus;Honey,Cinnamon;Tobacco,Vanilla`,
'Initio': `Oud for Greatness|u|w|Saffron,Nutmeg;Oud,Lavender;Patchouli,Musk
Side Effect|u|a|Rum;Tobacco,Cinnamon;Vanilla,Hedione`,
'Amouage': `Interlude Man|m|a|Oregano,Pepper;Incense,Amber;Leather,Oud
Reflection Man|m|f|Rosemary,Pink pepper;Neroli,Iris;Sandalwood,Cedar
Jubilation XXV|m|a|Orange,Blackberry;Honey,Cinnamon;Oud,Amber`,
'Roja': `Elysium|m|r|Grapefruit,Lemon;Vetiver,Juniper;Ambergris,Leather`,
'Nishane': `Hacivat|u|r|Pineapple,Grapefruit;Cedar,Patchouli;Oakmoss
Ani|u|a|Ginger,Bergamot;Rose;Vanilla,Benzoin`,
'Mancera': `Cedrat Boise|u|w|Lemon,Blackcurrant;Fruits,Patchouli;Cedar,Leather
Red Tobacco|u|a|Cinnamon,Oud;Patchouli,Jasmine;Tobacco,Vanilla`,
'Montale': `Intense Café|u|a|Floral notes;Coffee,Rose;Vanilla,Amber`,
'By Kilian': `Angels' Share|u|a|Cognac;Cinnamon,Tonka;Vanilla,Praline
Good Girl Gone Bad|w|f|Osmanthus;Tuberose,Jasmine;Amber,Cedar`,
'Byredo': `Gypsy Water|u|w|Juniper,Lemon;Incense,Pine;Sandalwood,Vanilla
Mojave Ghost|u|f|Sapodilla,Ambrette;Violet,Sandalwood;Cedar,Musk
Bal d'Afrique|u|w|Marigold,Lemon;Violet,Jasmine;Vetiver,Musk`,
'Diptyque': `Philosykos|u|r|Fig leaf;Fig;Cedar,Woods
Do Son|u|f|Orange blossom;Tuberose;Musk
Tam Dao|u|w|Rose,Myrtle;Sandalwood,Cedar;Spices,Amber`,
'Le Labo': `Another 13|u|r|Pear,Citrus;Ambroxan;Moss,Musk
Rose 31|u|w|Cumin;Rose;Cedar,Vetiver
Thé Noir 29|u|w|Fig,Bergamot;Black tea;Tobacco,Vetiver`,
'Jo Malone': `Wood Sage & Sea Salt|u|r|Ambrette;Sea salt;Sage
English Pear & Freesia|w|f|Pear;Freesia;Patchouli,Amber
Peony & Blush Suede|w|f|Red apple;Peony,Rose;Suede`,
'Maison Margiela': `Jazz Club|u|a|Pink pepper,Lemon;Rum,Clary sage;Tobacco,Vanilla
By the Fireplace|u|a|Clove,Pink pepper;Chestnut;Vanilla,Woods
Lazy Sunday Morning|u|f|Aldehydes,Pear;Lily of the valley;White musk`,
'Penhaligon’s': `Halfeti|u|a|Grapefruit,Saffron;Rose,Nutmeg;Oud,Leather`,
'Acqua di Parma': `Colonia|u|r|Lemon,Orange;Lavender,Rose;Vetiver,Sandalwood`,
'Lattafa': `Khamrah|u|a|Cinnamon,Nutmeg;Dates,Praline;Vanilla,Tonka
Asad|m|a|Black pepper,Tobacco;Coffee,Iris;Vanilla,Amber
Yara|w|f|Orchid,Heliotrope;Tropical fruits;Vanilla,Musk`,
'Armaf': `Club de Nuit Intense Man|m|w|Lemon,Pineapple;Birch,Jasmine;Musk,Ambergris`,
'Rasasi': `Hawas|m|r|Apple,Bergamot;Plum,Cardamom;Ambergris,Driftwood`,
'Ajmal': `Aurum|w|f|Lemon,Raspberry;Gardenia,Rose;Amber,Vanilla`,
'Arabian Oud': `Kalemat|u|a|Blueberry;Rose,Iris;Amber,Musk`,
'Abdul Samad Al Qurashi': `Safari Extreme|u|w|Citrus;Spices;Oud,Amber`,
};

const families: Record<string, { aura: Aura; name: string }> = {
  w: { aura: 'noir', name: 'Woody' },
  f: { aura: 'rose', name: 'Floral' },
  a: { aura: 'amber', name: 'Amber' },
  r: { aura: 'musk', name: 'Fresh' },
};
const genders: Record<string, Gender> = { m: 'men', w: 'women', u: 'unisex' };

export const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const catalogPerfumes: Perfume[] = Object.entries(raw).flatMap(([brand, block]) =>
  block.split('\n').map((line) => {
    const [name, g, f, notes] = line.split('|');
    const [top, heart, base] = notes.split(';').map((x) => x.split(','));
    const { aura } = families[f];
    return { id: slug(`${brand} ${name}`), brand, name, gender: genders[g], aura, notes: { top, heart, base }, sizes: [], image: media.plain[aura] };
  }),
);

export const familyOf = (aura: Aura) => Object.values(families).find((f) => f.aura === aura)!.name;
