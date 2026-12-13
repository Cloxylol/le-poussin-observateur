import type { BirdSpecies } from '../features/species/types';
import { isSameText } from '../lib/search';

type SpeciesTuple = [id: string, commonName: string, scientificName: string, family: string, emoji: string];

// Espèces courantes en France métropolitaine, regroupées par milieu.
const SPECIES: SpeciesTuple[] = [
  // Canards, oies, cygnes
  ['cygne-tubercule', 'Cygne tuberculé', 'Cygnus olor', 'Anatidés', '🦢'],
  ['oie-cendree', 'Oie cendrée', 'Anser anser', 'Anatidés', '🦆'],
  ['tadorne-de-belon', 'Tadorne de Belon', 'Tadorna tadorna', 'Anatidés', '🦆'],
  ['canard-colvert', 'Canard colvert', 'Anas platyrhynchos', 'Anatidés', '🦆'],
  ['canard-chipeau', 'Canard chipeau', 'Mareca strepera', 'Anatidés', '🦆'],
  ['canard-souchet', 'Canard souchet', 'Spatula clypeata', 'Anatidés', '🦆'],
  ['sarcelle-d-hiver', "Sarcelle d'hiver", 'Anas crecca', 'Anatidés', '🦆'],
  ['nette-rousse', 'Nette rousse', 'Netta rufina', 'Anatidés', '🦆'],
  ['fuligule-milouin', 'Fuligule milouin', 'Aythya ferina', 'Anatidés', '🦆'],
  ['fuligule-morillon', 'Fuligule morillon', 'Aythya fuligula', 'Anatidés', '🦆'],
  ['harle-bievre', 'Harle bièvre', 'Mergus merganser', 'Anatidés', '🦆'],

  // Grèbes, cormorans
  ['grebe-huppe', 'Grèbe huppé', 'Podiceps cristatus', 'Podicipédidés', '🦆'],
  ['grebe-castagneux', 'Grèbe castagneux', 'Tachybaptus ruficollis', 'Podicipédidés', '🦆'],
  ['grand-cormoran', 'Grand cormoran', 'Phalacrocorax carbo', 'Phalacrocoracidés', '🐦'],

  // Hérons, cigognes, échassiers
  ['heron-cendre', 'Héron cendré', 'Ardea cinerea', 'Ardéidés', '🪶'],
  ['heron-pourpre', 'Héron pourpré', 'Ardea purpurea', 'Ardéidés', '🪶'],
  ['grande-aigrette', 'Grande aigrette', 'Ardea alba', 'Ardéidés', '🪶'],
  ['aigrette-garzette', 'Aigrette garzette', 'Egretta garzetta', 'Ardéidés', '🪶'],
  ['heron-garde-boeufs', 'Héron garde-bœufs', 'Bubulcus ibis', 'Ardéidés', '🪶'],
  ['bihoreau-gris', 'Bihoreau gris', 'Nycticorax nycticorax', 'Ardéidés', '🪶'],
  ['butor-etoile', 'Butor étoilé', 'Botaurus stellaris', 'Ardéidés', '🪶'],
  ['cigogne-blanche', 'Cigogne blanche', 'Ciconia ciconia', 'Ciconiidés', '🪶'],
  ['spatule-blanche', 'Spatule blanche', 'Platalea leucorodia', 'Threskiornithidés', '🪶'],
  ['flamant-rose', 'Flamant rose', 'Phoenicopterus roseus', 'Phoenicoptéridés', '🦩'],
  ['grue-cendree', 'Grue cendrée', 'Grus grus', 'Gruidés', '🪶'],

  // Râles
  ['foulque-macroule', 'Foulque macroule', 'Fulica atra', 'Rallidés', '🦆'],
  ['gallinule-poule-d-eau', "Gallinule poule-d'eau", 'Gallinula chloropus', 'Rallidés', '🦆'],
  ['rale-d-eau', "Râle d'eau", 'Rallus aquaticus', 'Rallidés', '🐦'],

  // Limicoles
  ['echasse-blanche', 'Échasse blanche', 'Himantopus himantopus', 'Récurvirostridés', '🐦'],
  ['avocette-elegante', 'Avocette élégante', 'Recurvirostra avosetta', 'Récurvirostridés', '🐦'],
  ['vanneau-huppe', 'Vanneau huppé', 'Vanellus vanellus', 'Charadriidés', '🐦'],
  ['petit-gravelot', 'Petit gravelot', 'Charadrius dubius', 'Charadriidés', '🐦'],
  ['chevalier-guignette', 'Chevalier guignette', 'Actitis hypoleucos', 'Scolopacidés', '🐦'],
  ['becassine-des-marais', 'Bécassine des marais', 'Gallinago gallinago', 'Scolopacidés', '🐦'],
  ['courlis-cendre', 'Courlis cendré', 'Numenius arquata', 'Scolopacidés', '🐦'],

  // Mouettes, goélands, sternes
  ['mouette-rieuse', 'Mouette rieuse', 'Chroicocephalus ridibundus', 'Laridés', '🐦'],
  ['goeland-leucophee', 'Goéland leucophée', 'Larus michahellis', 'Laridés', '🐦'],
  ['sterne-pierregarin', 'Sterne pierregarin', 'Sterna hirundo', 'Laridés', '🐦'],

  // Rapaces diurnes
  ['milan-noir', 'Milan noir', 'Milvus migrans', 'Accipitridés', '🦅'],
  ['milan-royal', 'Milan royal', 'Milvus milvus', 'Accipitridés', '🦅'],
  ['buse-variable', 'Buse variable', 'Buteo buteo', 'Accipitridés', '🦅'],
  ['bondree-apivore', 'Bondrée apivore', 'Pernis apivorus', 'Accipitridés', '🦅'],
  ['epervier-d-europe', "Épervier d'Europe", 'Accipiter nisus', 'Accipitridés', '🦅'],
  ['autour-des-palombes', 'Autour des palombes', 'Accipiter gentilis', 'Accipitridés', '🦅'],
  ['busard-des-roseaux', 'Busard des roseaux', 'Circus aeruginosus', 'Accipitridés', '🦅'],
  ['circaete-jean-le-blanc', 'Circaète Jean-le-Blanc', 'Circaetus gallicus', 'Accipitridés', '🦅'],
  ['aigle-royal', 'Aigle royal', 'Aquila chrysaetos', 'Accipitridés', '🦅'],
  ['vautour-fauve', 'Vautour fauve', 'Gyps fulvus', 'Accipitridés', '🦅'],
  ['balbuzard-pecheur', 'Balbuzard pêcheur', 'Pandion haliaetus', 'Pandionidés', '🦅'],
  ['faucon-crecerelle', 'Faucon crécerelle', 'Falco tinnunculus', 'Falconidés', '🦅'],
  ['faucon-hobereau', 'Faucon hobereau', 'Falco subbuteo', 'Falconidés', '🦅'],
  ['faucon-pelerin', 'Faucon pèlerin', 'Falco peregrinus', 'Falconidés', '🦅'],

  // Rapaces nocturnes
  ['chouette-hulotte', 'Chouette hulotte', 'Strix aluco', 'Strigidés', '🦉'],
  ['cheveche-d-athena', "Chevêche d'Athéna", 'Athene noctua', 'Strigidés', '🦉'],
  ['hibou-moyen-duc', 'Hibou moyen-duc', 'Asio otus', 'Strigidés', '🦉'],
  ['effraie-des-clochers', 'Effraie des clochers', 'Tyto alba', 'Tytonidés', '🦉'],

  // Gibier, pigeons, coucou
  ['faisan-de-colchide', 'Faisan de Colchide', 'Phasianus colchicus', 'Phasianidés', '🐦'],
  ['perdrix-grise', 'Perdrix grise', 'Perdix perdix', 'Phasianidés', '🐦'],
  ['pigeon-ramier', 'Pigeon ramier', 'Columba palumbus', 'Columbidés', '🕊️'],
  ['tourterelle-turque', 'Tourterelle turque', 'Streptopelia decaocto', 'Columbidés', '🕊️'],
  ['tourterelle-des-bois', 'Tourterelle des bois', 'Streptopelia turtur', 'Columbidés', '🕊️'],
  ['coucou-gris', 'Coucou gris', 'Cuculus canorus', 'Cuculidés', '🐦'],

  // Martinets, martin-pêcheur, guêpier, huppe
  ['martinet-noir', 'Martinet noir', 'Apus apus', 'Apodidés', '🐦'],
  ['martin-pecheur', "Martin-pêcheur d'Europe", 'Alcedo atthis', 'Alcédinidés', '🐟'],
  ['guepier-d-europe', "Guêpier d'Europe", 'Merops apiaster', 'Méropidés', '🐦'],
  ['huppe-fasciee', 'Huppe fasciée', 'Upupa epops', 'Upupidés', '🐦'],

  // Pics
  ['pic-vert', 'Pic vert', 'Picus viridis', 'Picidés', '🐦'],
  ['pic-epeiche', 'Pic épeiche', 'Dendrocopos major', 'Picidés', '🐦'],
  ['pic-epeichette', 'Pic épeichette', 'Dryobates minor', 'Picidés', '🐦'],
  ['pic-noir', 'Pic noir', 'Dryocopus martius', 'Picidés', '🐦'],

  // Alouettes, hirondelles, bergeronnettes
  ['alouette-des-champs', 'Alouette des champs', 'Alauda arvensis', 'Alaudidés', '🐤'],
  ['hirondelle-rustique', 'Hirondelle rustique', 'Hirundo rustica', 'Hirundinidés', '🐦'],
  ['hirondelle-de-fenetre', 'Hirondelle de fenêtre', 'Delichon urbicum', 'Hirundinidés', '🐦'],
  ['hirondelle-de-rivage', 'Hirondelle de rivage', 'Riparia riparia', 'Hirundinidés', '🐦'],
  ['bergeronnette-grise', 'Bergeronnette grise', 'Motacilla alba', 'Motacillidés', '🐦'],
  ['bergeronnette-des-ruisseaux', 'Bergeronnette des ruisseaux', 'Motacilla cinerea', 'Motacillidés', '🐦'],
  ['bergeronnette-printaniere', 'Bergeronnette printanière', 'Motacilla flava', 'Motacillidés', '🐦'],
  ['pipit-farlouse', 'Pipit farlouse', 'Anthus pratensis', 'Motacillidés', '🐤'],

  // Petits passereaux des jardins et des bois
  ['troglodyte-mignon', 'Troglodyte mignon', 'Troglodytes troglodytes', 'Troglodytidés', '🐤'],
  ['accenteur-mouchet', 'Accenteur mouchet', 'Prunella modularis', 'Prunellidés', '🐤'],
  ['cincle-plongeur', 'Cincle plongeur', 'Cinclus cinclus', 'Cinclidés', '🐤'],
  ['rougegorge-familier', 'Rougegorge familier', 'Erithacus rubecula', 'Muscicapidés', '🐤'],
  ['rossignol-philomele', 'Rossignol philomèle', 'Luscinia megarhynchos', 'Muscicapidés', '🐤'],
  ['rougequeue-noir', 'Rougequeue noir', 'Phoenicurus ochruros', 'Muscicapidés', '🐤'],
  ['rougequeue-a-front-blanc', 'Rougequeue à front blanc', 'Phoenicurus phoenicurus', 'Muscicapidés', '🐤'],
  ['tarier-patre', 'Tarier pâtre', 'Saxicola rubicola', 'Muscicapidés', '🐤'],
  ['gobemouche-gris', 'Gobemouche gris', 'Muscicapa striata', 'Muscicapidés', '🐤'],
  ['merle-noir', 'Merle noir', 'Turdus merula', 'Turdidés', '🐦'],
  ['grive-musicienne', 'Grive musicienne', 'Turdus philomelos', 'Turdidés', '🐦'],
  ['grive-draine', 'Grive draine', 'Turdus viscivorus', 'Turdidés', '🐦'],
  ['fauvette-a-tete-noire', 'Fauvette à tête noire', 'Sylvia atricapilla', 'Sylviidés', '🐤'],
  ['fauvette-grisette', 'Fauvette grisette', 'Curruca communis', 'Sylviidés', '🐤'],
  ['rousserolle-effarvatte', 'Rousserolle effarvatte', 'Acrocephalus scirpaceus', 'Acrocéphalidés', '🐤'],
  ['bouscarle-de-cetti', 'Bouscarle de Cetti', 'Cettia cetti', 'Cettiidés', '🐤'],
  ['pouillot-veloce', 'Pouillot véloce', 'Phylloscopus collybita', 'Phylloscopidés', '🐤'],
  ['roitelet-a-triple-bandeau', 'Roitelet à triple bandeau', 'Regulus ignicapilla', 'Régulidés', '🐤'],
  ['panure-a-moustaches', 'Panure à moustaches', 'Panurus biarmicus', 'Panuridés', '🐤'],

  // Mésanges, sittelle, grimpereau
  ['mesange-charbonniere', 'Mésange charbonnière', 'Parus major', 'Paridés', '🐤'],
  ['mesange-bleue', 'Mésange bleue', 'Cyanistes caeruleus', 'Paridés', '🐤'],
  ['mesange-nonnette', 'Mésange nonnette', 'Poecile palustris', 'Paridés', '🐤'],
  ['mesange-huppee', 'Mésange huppée', 'Lophophanes cristatus', 'Paridés', '🐤'],
  ['mesange-a-longue-queue', 'Mésange à longue queue', 'Aegithalos caudatus', 'Aegithalidés', '🐤'],
  ['sittelle-torchepot', 'Sittelle torchepot', 'Sitta europaea', 'Sittidés', '🐤'],
  ['grimpereau-des-jardins', 'Grimpereau des jardins', 'Certhia brachydactyla', 'Certhiidés', '🐤'],

  // Loriot, pie-grièche, corvidés, étourneau
  ['loriot-d-europe', "Loriot d'Europe", 'Oriolus oriolus', 'Oriolidés', '🐦'],
  ['pie-grieche-ecorcheur', 'Pie-grièche écorcheur', 'Lanius collurio', 'Laniidés', '🐦'],
  ['geai-des-chenes', 'Geai des chênes', 'Garrulus glandarius', 'Corvidés', '🐦'],
  ['pie-bavarde', 'Pie bavarde', 'Pica pica', 'Corvidés', '🐦'],
  ['choucas-des-tours', 'Choucas des tours', 'Coloeus monedula', 'Corvidés', '🐦'],
  ['corneille-noire', 'Corneille noire', 'Corvus corone', 'Corvidés', '🐦'],
  ['grand-corbeau', 'Grand corbeau', 'Corvus corax', 'Corvidés', '🐦'],
  ['etourneau-sansonnet', 'Étourneau sansonnet', 'Sturnus vulgaris', 'Sturnidés', '🐦'],

  // Moineaux, fringilles, bruants
  ['moineau-domestique', 'Moineau domestique', 'Passer domesticus', 'Passéridés', '🐤'],
  ['moineau-friquet', 'Moineau friquet', 'Passer montanus', 'Passéridés', '🐤'],
  ['pinson-des-arbres', 'Pinson des arbres', 'Fringilla coelebs', 'Fringillidés', '🐤'],
  ['verdier-d-europe', "Verdier d'Europe", 'Chloris chloris', 'Fringillidés', '🐤'],
  ['chardonneret-elegant', 'Chardonneret élégant', 'Carduelis carduelis', 'Fringillidés', '🐤'],
  ['serin-cini', 'Serin cini', 'Serinus serinus', 'Fringillidés', '🐤'],
  ['bouvreuil-pivoine', 'Bouvreuil pivoine', 'Pyrrhula pyrrhula', 'Fringillidés', '🐤'],
  ['grosbec-casse-noyaux', 'Grosbec casse-noyaux', 'Coccothraustes coccothraustes', 'Fringillidés', '🐤'],
  ['bruant-jaune', 'Bruant jaune', 'Emberiza citrinella', 'Emberizidés', '🐤'],
  ['bruant-zizi', 'Bruant zizi', 'Emberiza cirlus', 'Emberizidés', '🐤'],
  ['bruant-des-roseaux', 'Bruant des roseaux', 'Emberiza schoeniclus', 'Emberizidés', '🐤'],
];

export const INITIAL_BIRD_SPECIES: BirdSpecies[] = SPECIES.map(
  ([id, commonName, scientificName, family, emoji]) => ({ id, commonName, scientificName, family, emoji })
);

/** Retrouve une espèce de la liste par son nom commun, sans tenir compte des accents ni de la casse. */
export function findSpeciesByName(name: string): BirdSpecies | undefined {
  return INITIAL_BIRD_SPECIES.find((s) => isSameText(s.commonName, name));
}
