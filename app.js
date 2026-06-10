/**
 * LEGENDARY LINEUP BUILDER - ZOBRMAN LEAGUE EDITION
 * Core Single-Page Application Reactive State Engine
 * Written in Pure ES6+ Vanilla JavaScript.
 */

// ==========================================
// 1. LEGENDARY PLAYER DATABASE
// ==========================================
const PLAYER_DATABASE = [
    // --- GOALKEEPERS (GK) ---
    { id: "yashin_moscow", baseName: "Lev Yashin", name: "Lev Yashin (Dynamo Moscow)", era: "Dynamo Moscow", pos: "GK", rating: 95 },
    { id: "buffon_parma", baseName: "Gianluigi Buffon", name: "Gianluigi Buffon (Parma)", era: "Parma", pos: "GK", rating: 86 },
    { id: "buffon_juve", baseName: "Gianluigi Buffon", name: "Gianluigi Buffon (Juventus)", era: "Juventus", pos: "GK", rating: 94 },
    { id: "buffon_psg", baseName: "Gianluigi Buffon", name: "Gianluigi Buffon (PSG)", era: "PSG", pos: "GK", rating: 85 },
    { id: "casillas_real", baseName: "Iker Casillas", name: "Iker Casillas (Real Madrid)", era: "Real Madrid", pos: "GK", rating: 93 },
    { id: "casillas_porto", baseName: "Iker Casillas", name: "Iker Casillas (Porto)", era: "Porto", pos: "GK", rating: 84 },
    { id: "neuer_schalke", baseName: "Manuel Neuer", name: "Manuel Neuer (Schalke)", era: "Schalke", pos: "GK", rating: 85 },
    { id: "neuer_bayern", baseName: "Manuel Neuer", name: "Manuel Neuer (Bayern Munich)", era: "Bayern Munich", pos: "GK", rating: 94 },
    { id: "schmeichel_utd", baseName: "Peter Schmeichel", name: "Peter Schmeichel (Man United)", era: "Man United", pos: "GK", rating: 93 },
    { id: "sar_ajax", baseName: "Edwin van der Sar", name: "Edwin van der Sar (Ajax)", era: "Ajax", pos: "GK", rating: 88 },
    { id: "sar_utd", baseName: "Edwin van der Sar", name: "Edwin van der Sar (Man United)", era: "Man United", pos: "GK", rating: 91 },
    { id: "kahn_bayern", baseName: "Oliver Kahn", name: "Oliver Kahn (Bayern Munich)", era: "Bayern Munich", pos: "GK", rating: 92 },
    { id: "cech_chelsea", baseName: "Petr Cech", name: "Petr Cech (Chelsea)", era: "Chelsea", pos: "GK", rating: 92 },
    { id: "cech_arsenal", baseName: "Petr Cech", name: "Petr Cech (Arsenal)", era: "Arsenal", pos: "GK", rating: 86 },
    { id: "dida_milan", baseName: "Nelson Dida", name: "Nelson Dida (AC Milan)", era: "AC Milan", pos: "GK", rating: 88 },
    { id: "valdes_barca", baseName: "Victor Valdes", name: "Victor Valdes (Barcelona)", era: "Barcelona", pos: "GK", rating: 87 },
    { id: "alisson_lfc", baseName: "Alisson Becker", name: "Alisson Becker (Liverpool)", era: "Liverpool", pos: "GK", rating: 90 },
    { id: "ederson_city", baseName: "Ederson", name: "Ederson (Man City)", era: "Man City", pos: "GK", rating: 89 },
    { id: "courtois_atletico", baseName: "Thibaut Courtois", name: "Thibaut Courtois (Atletico Madrid)", era: "Atletico Madrid", pos: "GK", rating: 88 },
    { id: "courtois_real", baseName: "Thibaut Courtois", name: "Thibaut Courtois (Real Madrid)", era: "Real Madrid", pos: "GK", rating: 91 },
    { id: "zoff_juve", baseName: "Dino Zoff", name: "Dino Zoff (Juventus)", era: "Juventus", pos: "GK", rating: 90 },
    
    // --- DEFENDERS (DEF) ---
    { id: "maldini_milan", baseName: "Paolo Maldini", name: "Paolo Maldini (AC Milan)", era: "AC Milan", pos: "DEF", rating: 96 },
    { id: "beckenbauer_bayern", baseName: "Franz Beckenbauer", name: "Franz Beckenbauer (Bayern Munich)", era: "Bayern Munich", pos: "DEF", rating: 95 },
    { id: "baresi_milan", baseName: "Franco Baresi", name: "Franco Baresi (AC Milan)", era: "AC Milan", pos: "DEF", rating: 94 },
    { id: "cannavaro_parma", baseName: "Fabio Cannavaro", name: "Fabio Cannavaro (Parma)", era: "Parma", pos: "DEF", rating: 88 },
    { id: "cannavaro_juve", baseName: "Fabio Cannavaro", name: "Fabio Cannavaro (Juventus)", era: "Juventus", pos: "DEF", rating: 92 },
    { id: "cannavaro_real", baseName: "Fabio Cannavaro", name: "Fabio Cannavaro (Real Madrid)", era: "Real Madrid", pos: "DEF", rating: 90 },
    { id: "nesta_lazio", baseName: "Alessandro Nesta", name: "Alessandro Nesta (Lazio)", era: "Lazio", pos: "DEF", rating: 90 },
    { id: "nesta_milan", baseName: "Alessandro Nesta", name: "Alessandro Nesta (AC Milan)", era: "AC Milan", pos: "DEF", rating: 93 },
    { id: "puyol_barca", baseName: "Carles Puyol", name: "Carles Puyol (Barcelona)", era: "Barcelona", pos: "DEF", rating: 92 },
    { id: "ramos_sevilla", baseName: "Sergio Ramos", name: "Sergio Ramos (Sevilla)", era: "Sevilla", pos: "DEF", rating: 83 },
    { id: "ramos_real", baseName: "Sergio Ramos", name: "Sergio Ramos (Real Madrid)", era: "Real Madrid", pos: "DEF", rating: 93 },
    { id: "ramos_psg", baseName: "Sergio Ramos", name: "Sergio Ramos (PSG)", era: "PSG", pos: "DEF", rating: 87 },
    { id: "dijk_celtic", baseName: "Virgil van Dijk", name: "Virgil van Dijk (Celtic)", era: "Celtic", pos: "DEF", rating: 81 },
    { id: "dijk_lfc", baseName: "Virgil van Dijk", name: "Virgil van Dijk (Liverpool)", era: "Liverpool", pos: "DEF", rating: 91 },
    { id: "rcarlos_real", baseName: "Roberto Carlos", name: "Roberto Carlos (Real Madrid)", era: "Real Madrid", pos: "DEF", rating: 92 },
    { id: "cafu_roma", baseName: "Cafu", name: "Cafu (Roma)", era: "Roma", pos: "DEF", rating: 89 },
    { id: "cafu_milan", baseName: "Cafu", name: "Cafu (AC Milan)", era: "AC Milan", pos: "DEF", rating: 91 },
    { id: "zanetti_inter", baseName: "Javier Zanetti", name: "Javier Zanetti (Inter)", era: "Inter", pos: "DEF", rating: 90 },
    { id: "ferdinand_leeds", baseName: "Rio Ferdinand", name: "Rio Ferdinand (Leeds)", era: "Leeds", pos: "DEF", rating: 84 },
    { id: "ferdinand_utd", baseName: "Rio Ferdinand", name: "Rio Ferdinand (Man United)", era: "Man United", pos: "DEF", rating: 91 },
    { id: "terry_chelsea", baseName: "John Terry", name: "John Terry (Chelsea)", era: "Chelsea", pos: "DEF", rating: 90 },
    { id: "vidic_utd", baseName: "Nemanja Vidic", name: "Nemanja Vidic (Man United)", era: "Man United", pos: "DEF", rating: 90 },
    { id: "pique_utd", baseName: "Gerard Pique", name: "Gerard Pique (Man United)", era: "Man United", pos: "DEF", rating: 79 },
    { id: "pique_barca", baseName: "Gerard Pique", name: "Gerard Pique (Barcelona)", era: "Barcelona", pos: "DEF", rating: 90 },
    { id: "lahm_bayern", baseName: "Philipp Lahm", name: "Philipp Lahm (Bayern Munich)", era: "Bayern Munich", pos: "DEF", rating: 91 },
    { id: "marcelo_real", baseName: "Marcelo", name: "Marcelo (Real Madrid)", era: "Real Madrid", pos: "DEF", rating: 90 },
    { id: "alves_sevilla", baseName: "Dani Alves", name: "Dani Alves (Sevilla)", era: "Sevilla", pos: "DEF", rating: 85 },
    { id: "alves_barca", baseName: "Dani Alves", name: "Dani Alves (Barcelona)", era: "Barcelona", pos: "DEF", rating: 92 },
    { id: "alves_juve", baseName: "Dani Alves", name: "Dani Alves (Juventus)", era: "Juventus", pos: "DEF", rating: 87 },
    { id: "thuram_parma", baseName: "Lilian Thuram", name: "Lilian Thuram (Parma)", era: "Parma", pos: "DEF", rating: 88 },
    { id: "thuram_juve", baseName: "Lilian Thuram", name: "Lilian Thuram (Juventus)", era: "Juventus", pos: "DEF", rating: 91 },
    { id: "thuram_barca", baseName: "Lilian Thuram", name: "Lilian Thuram (Barcelona)", era: "Barcelona", pos: "DEF", rating: 85 },
    { id: "stam_psv", baseName: "Jaap Stam", name: "Jaap Stam (PSV)", era: "PSV", pos: "DEF", rating: 84 },
    { id: "stam_utd", baseName: "Jaap Stam", name: "Jaap Stam (Man United)", era: "Man United", pos: "DEF", rating: 90 },
    { id: "stam_lazio", baseName: "Jaap Stam", name: "Jaap Stam (Lazio)", era: "Lazio", pos: "DEF", rating: 87 },
    { id: "kompany_city", baseName: "Vincent Kompany", name: "Vincent Kompany (Man City)", era: "Man City", pos: "DEF", rating: 89 },
    { id: "campbell_spurs", baseName: "Sol Campbell", name: "Sol Campbell (Tottenham)", era: "Tottenham", pos: "DEF", rating: 83 },
    { id: "campbell_arsenal", baseName: "Sol Campbell", name: "Sol Campbell (Arsenal)", era: "Arsenal", pos: "DEF", rating: 90 },
    { id: "cole_arsenal", baseName: "Ashley Cole", name: "Ashley Cole (Arsenal)", era: "Arsenal", pos: "DEF", rating: 88 },
    { id: "cole_chelsea", baseName: "Ashley Cole", name: "Ashley Cole (Chelsea)", era: "Chelsea", pos: "DEF", rating: 90 },
    { id: "evra_monaco", baseName: "Patrice Evra", name: "Patrice Evra (Monaco)", era: "Monaco", pos: "DEF", rating: 82 },
    { id: "evra_utd", baseName: "Patrice Evra", name: "Patrice Evra (Man United)", era: "Man United", pos: "DEF", rating: 88 },
    { id: "neville_utd", baseName: "Gary Neville", name: "Gary Neville (Man United)", era: "Man United", pos: "DEF", rating: 86 },
    { id: "silva_milan", baseName: "Thiago Silva", name: "Thiago Silva (AC Milan)", era: "AC Milan", pos: "DEF", rating: 90 },
    { id: "silva_psg", baseName: "Thiago Silva", name: "Thiago Silva (PSG)", era: "PSG", pos: "DEF", rating: 91 },
    { id: "silva_chelsea", baseName: "Thiago Silva", name: "Thiago Silva (Chelsea)", era: "Chelsea", pos: "DEF", rating: 88 },
    { id: "chiellini_juve", baseName: "Giorgio Chiellini", name: "Giorgio Chiellini (Juventus)", era: "Juventus", pos: "DEF", rating: 89 },
    
    // --- MIDFIELDERS (MID) ---
    { id: "zidane_juve", baseName: "Zinedine Zidane", name: "Zinedine Zidane (Juventus)", era: "Juventus", pos: "MID", rating: 92 },
    { id: "zidane_real", baseName: "Zinedine Zidane", name: "Zinedine Zidane (Real Madrid)", era: "Real Madrid", pos: "MID", rating: 94 },
    { id: "pirlo_milan", baseName: "Andrea Pirlo", name: "Andrea Pirlo (AC Milan)", era: "AC Milan", pos: "MID", rating: 91 },
    { id: "pirlo_juve", baseName: "Andrea Pirlo", name: "Andrea Pirlo (Juventus)", era: "Juventus", pos: "MID", rating: 92 },
    { id: "xavi_barca", baseName: "Xavi Hernandez", name: "Xavi Hernandez (Barcelona)", era: "Barcelona", pos: "MID", rating: 93 },
    { id: "iniesta_barca", baseName: "Andres Iniesta", name: "Andres Iniesta (Barcelona)", era: "Barcelona", pos: "MID", rating: 93 },
    { id: "modric_spurs", baseName: "Luka Modric", name: "Luka Modric (Tottenham)", era: "Tottenham", pos: "MID", rating: 85 },
    { id: "modric_real", baseName: "Luka Modric", name: "Luka Modric (Real Madrid)", era: "Real Madrid", pos: "MID", rating: 93 },
    { id: "kroos_bayern", baseName: "Toni Kroos", name: "Toni Kroos (Bayern Munich)", era: "Bayern Munich", pos: "MID", rating: 87 },
    { id: "kroos_real", baseName: "Toni Kroos", name: "Toni Kroos (Real Madrid)", era: "Real Madrid", pos: "MID", rating: 92 },
    { id: "gerrard_lfc", baseName: "Steven Gerrard", name: "Steven Gerrard (Liverpool)", era: "Liverpool", pos: "MID", rating: 92 },
    { id: "lampard_west", baseName: "Frank Lampard", name: "Frank Lampard (West Ham)", era: "West Ham", pos: "MID", rating: 81 },
    { id: "lampard_chelsea", baseName: "Frank Lampard", name: "Frank Lampard (Chelsea)", era: "Chelsea", pos: "MID", rating: 91 },
    { id: "scholes_utd", baseName: "Paul Scholes", name: "Paul Scholes (Man United)", era: "Man United", pos: "MID", rating: 90 },
    { id: "keane_forest", baseName: "Roy Keane", name: "Roy Keane (Nottingham Forest)", era: "Nottingham Forest", pos: "MID", rating: 82 },
    { id: "keane_utd", baseName: "Roy Keane", name: "Roy Keane (Man United)", era: "Man United", pos: "MID", rating: 90 },
    { id: "vieira_arsenal", baseName: "Patrick Vieira", name: "Patrick Vieira (Arsenal)", era: "Arsenal", pos: "MID", rating: 91 },
    { id: "vieira_juve", baseName: "Patrick Vieira", name: "Patrick Vieira (Juventus)", era: "Juventus", pos: "MID", rating: 88 },
    { id: "vieira_inter", baseName: "Patrick Vieira", name: "Patrick Vieira (Inter)", era: "Inter", pos: "MID", rating: 87 },
    { id: "makelele_real", baseName: "Claude Makelele", name: "Claude Makelele (Real Madrid)", era: "Real Madrid", pos: "MID", rating: 88 },
    { id: "makelele_chelsea", baseName: "Claude Makelele", name: "Claude Makelele (Chelsea)", era: "Chelsea", pos: "MID", rating: 90 },
    { id: "kaka_milan", baseName: "Kaka", name: "Kaka (AC Milan)", era: "AC Milan", pos: "MID", rating: 93 },
    { id: "kaka_real", baseName: "Kaka", name: "Kaka (Real Madrid)", era: "Real Madrid", pos: "MID", rating: 88 },
    { id: "maradona_boca", baseName: "Diego Maradona", name: "Diego Maradona (Boca Juniors)", era: "Boca Juniors", pos: "MID", rating: 90 },
    { id: "maradona_barca", baseName: "Diego Maradona", name: "Diego Maradona (Barcelona)", era: "Barcelona", pos: "MID", rating: 92 },
    { id: "maradona_napoli", baseName: "Diego Maradona", name: "Diego Maradona (Napoli)", era: "Napoli", pos: "MID", rating: 97 },
    { id: "platini_juve", baseName: "Michel Platini", name: "Michel Platini (Juventus)", era: "Juventus", pos: "MID", rating: 94 },
    { id: "matthaus_bayern", baseName: "Lothar Matthäus", name: "Lothar Matthäus (Bayern Munich)", era: "Bayern Munich", pos: "MID", rating: 92 },
    { id: "matthaus_inter", baseName: "Lothar Matthäus", name: "Lothar Matthäus (Inter)", era: "Inter", pos: "MID", rating: 93 },
    { id: "beckham_utd", baseName: "David Beckham", name: "David Beckham (Man United)", era: "Man United", pos: "MID", rating: 90 },
    { id: "beckham_real", baseName: "David Beckham", name: "David Beckham (Real Madrid)", era: "Real Madrid", pos: "MID", rating: 88 },
    { id: "ballack_leverkusen", baseName: "Michael Ballack", name: "Michael Ballack (Leverkusen)", era: "Leverkusen", pos: "MID", rating: 86 },
    { id: "ballack_bayern", baseName: "Michael Ballack", name: "Michael Ballack (Bayern Munich)", era: "Bayern Munich", pos: "MID", rating: 90 },
    { id: "ballack_chelsea", baseName: "Michael Ballack", name: "Michael Ballack (Chelsea)", era: "Chelsea", pos: "MID", rating: 88 },
    { id: "seedorf_ajax", baseName: "Clarence Seedorf", name: "Clarence Seedorf (Ajax)", era: "Ajax", pos: "MID", rating: 86 },
    { id: "seedorf_real", baseName: "Clarence Seedorf", name: "Clarence Seedorf (Real Madrid)", era: "Real Madrid", pos: "MID", rating: 88 },
    { id: "seedorf_milan", baseName: "Clarence Seedorf", name: "Clarence Seedorf (AC Milan)", era: "AC Milan", pos: "MID", rating: 91 },
    { id: "deco_porto", baseName: "Deco", name: "Deco (Porto)", era: "Porto", pos: "MID", rating: 89 },
    { id: "deco_barca", baseName: "Deco", name: "Deco (Barcelona)", era: "Barcelona", pos: "MID", rating: 90 },
    { id: "deco_chelsea", baseName: "Deco", name: "Deco (Chelsea)", era: "Chelsea", pos: "MID", rating: 85 },
    { id: "fabregas_arsenal", baseName: "Cesc Fabregas", name: "Cesc Fabregas (Arsenal)", era: "Arsenal", pos: "MID", rating: 90 },
    { id: "fabregas_barca", baseName: "Cesc Fabregas", name: "Cesc Fabregas (Barcelona)", era: "Barcelona", pos: "MID", rating: 89 },
    { id: "fabregas_chelsea", baseName: "Cesc Fabregas", name: "Cesc Fabregas (Chelsea)", era: "Chelsea", pos: "MID", rating: 88 },
    { id: "busquets_barca", baseName: "Sergio Busquets", name: "Sergio Busquets (Barcelona)", era: "Barcelona", pos: "MID", rating: 90 },
    { id: "alonso_lfc", baseName: "Xabi Alonso", name: "Xabi Alonso (Liverpool)", era: "Liverpool", pos: "MID", rating: 88 },
    { id: "alonso_real", baseName: "Xabi Alonso", name: "Xabi Alonso (Real Madrid)", era: "Real Madrid", pos: "MID", rating: 90 },
    { id: "alonso_bayern", baseName: "Xabi Alonso", name: "Xabi Alonso (Bayern Munich)", era: "Bayern Munich", pos: "MID", rating: 87 },
    { id: "schweinsteiger_bayern", baseName: "Bastian Schweinsteiger", name: "Bastian Schweinsteiger (Bayern Munich)", era: "Bayern Munich", pos: "MID", rating: 90 },
    { id: "giggs_utd", baseName: "Ryan Giggs", name: "Ryan Giggs (Man United)", era: "Man United", pos: "MID", rating: 90 },
    { id: "nedved_lazio", baseName: "Pavel Nedved", name: "Pavel Nedved (Lazio)", era: "Lazio", pos: "MID", rating: 88 },
    { id: "nedved_juve", baseName: "Pavel Nedved", name: "Pavel Nedved (Juventus)", era: "Juventus", pos: "MID", rating: 91 },
    { id: "figo_barca", baseName: "Luis Figo", name: "Luis Figo (Barcelona)", era: "Barcelona", pos: "MID", rating: 91 },
    { id: "figo_real", baseName: "Luis Figo", name: "Luis Figo (Real Madrid)", era: "Real Madrid", pos: "MID", rating: 92 },
    { id: "figo_inter", baseName: "Luis Figo", name: "Luis Figo (Inter)", era: "Inter", pos: "MID", rating: 86 },
    { id: "debruyne_wolfs", baseName: "Kevin De Bruyne", name: "Kevin De Bruyne (Wolfsburg)", era: "Wolfsburg", pos: "MID", rating: 85 },
    { id: "debruyne_city", baseName: "Kevin De Bruyne", name: "Kevin De Bruyne (Man City)", era: "Man City", pos: "MID", rating: 93 },
    { id: "kante_leicester", baseName: "N'Golo Kante", name: "N'Golo Kante (Leicester)", era: "Leicester", pos: "MID", rating: 86 },
    { id: "kante_chelsea", baseName: "N'Golo Kante", name: "N'Golo Kante (Chelsea)", era: "Chelsea", pos: "MID", rating: 90 },
    { id: "gullit_psv", baseName: "Ruud Gullit", name: "Ruud Gullit (PSV)", era: "PSV", pos: "MID", rating: 89 },
    { id: "gullit_milan", baseName: "Ruud Gullit", name: "Ruud Gullit (AC Milan)", era: "AC Milan", pos: "MID", rating: 93 },

    // --- ATTACKERS (ATT) ---
    { id: "messi_barca", baseName: "Lionel Messi", name: "Lionel Messi (Barcelona)", era: "Barcelona", pos: "ATT", rating: 97 },
    { id: "messi_psg", baseName: "Lionel Messi", name: "Lionel Messi (PSG)", era: "PSG", pos: "ATT", rating: 91 },
    { id: "messi_miami", baseName: "Lionel Messi", name: "Lionel Messi (Inter Miami)", era: "Inter Miami", pos: "ATT", rating: 86 },
    { id: "ronaldo_utd", baseName: "Cristiano Ronaldo", name: "Cristiano Ronaldo (Man United)", era: "Man United", pos: "ATT", rating: 91 },
    { id: "ronaldo_real", baseName: "Cristiano Ronaldo", name: "Cristiano Ronaldo (Real Madrid)", era: "Real Madrid", pos: "ATT", rating: 96 },
    { id: "ronaldo_juve", baseName: "Cristiano Ronaldo", name: "Cristiano Ronaldo (Juventus)", era: "Juventus", pos: "ATT", rating: 92 },
    { id: "neymar_barca", baseName: "Neymar", name: "Neymar (Barcelona)", era: "Barcelona", pos: "ATT", rating: 92 },
    { id: "neymar_psg", baseName: "Neymar", name: "Neymar (PSG)", era: "PSG", pos: "ATT", rating: 90 },
    { id: "neymar_santos", baseName: "Neymar", name: "Neymar (Santos)", era: "Santos", pos: "ATT", rating: 86 },
    { id: "ronaldo_nazario_barca", baseName: "Ronaldo Nazario", name: "Ronaldo Nazario (Barcelona)", era: "Barcelona", pos: "ATT", rating: 95 },
    { id: "ronaldo_nazario_inter", baseName: "Ronaldo Nazario", name: "Ronaldo Nazario (Inter)", era: "Inter", pos: "ATT", rating: 94 },
    { id: "ronaldo_nazario_real", baseName: "Ronaldo Nazario", name: "Ronaldo Nazario (Real Madrid)", era: "Real Madrid", pos: "ATT", rating: 93 },
    { id: "henry_monaco", baseName: "Thierry Henry", name: "Thierry Henry (Monaco)", era: "Monaco", pos: "ATT", rating: 81 },
    { id: "henry_arsenal", baseName: "Thierry Henry", name: "Thierry Henry (Arsenal)", era: "Arsenal", pos: "ATT", rating: 94 },
    { id: "henry_barca", baseName: "Thierry Henry", name: "Thierry Henry (Barcelona)", era: "Barcelona", pos: "ATT", rating: 90 },
    { id: "ibrahimovic_ajax", baseName: "Zlatan Ibrahimovic", name: "Zlatan Ibrahimovic (Ajax)", era: "Ajax", pos: "ATT", rating: 82 },
    { id: "ibrahimovic_inter", baseName: "Zlatan Ibrahimovic", name: "Zlatan Ibrahimovic (Inter)", era: "Inter", pos: "ATT", rating: 90 },
    { id: "ibrahimovic_psg", baseName: "Zlatan Ibrahimovic", name: "Zlatan Ibrahimovic (PSG)", era: "PSG", pos: "ATT", rating: 91 },
    { id: "ibrahimovic_milan", baseName: "Zlatan Ibrahimovic", name: "Zlatan Ibrahimovic (AC Milan)", era: "AC Milan", pos: "ATT", rating: 88 },
    { id: "pele_santos", baseName: "Pele", name: "Pele (Santos)", era: "Santos", pos: "ATT", rating: 97 },
    { id: "cruyff_ajax", baseName: "Johan Cruyff", name: "Johan Cruyff (Ajax)", era: "Ajax", pos: "ATT", rating: 94 },
    { id: "cruyff_barca", baseName: "Johan Cruyff", name: "Johan Cruyff (Barcelona)", era: "Barcelona", pos: "ATT", rating: 93 },
    { id: "basten_ajax", baseName: "Marco van Basten", name: "Marco van Basten (Ajax)", era: "Ajax", pos: "ATT", rating: 90 },
    { id: "basten_milan", baseName: "Marco van Basten", name: "Marco van Basten (AC Milan)", era: "AC Milan", pos: "ATT", rating: 94 },
    { id: "romario_psv", baseName: "Romario", name: "Romario (PSV)", era: "PSV", pos: "ATT", rating: 90 },
    { id: "romario_barca", baseName: "Romario", name: "Romario (Barcelona)", era: "Barcelona", pos: "ATT", rating: 94 },
    { id: "nistelrooy_utd", baseName: "Ruud van Nistelrooy", name: "Ruud van Nistelrooy (Man United)", era: "Man United", pos: "ATT", rating: 91 },
    { id: "nistelrooy_real", baseName: "Ruud van Nistelrooy", name: "Ruud van Nistelrooy (Real Madrid)", era: "Real Madrid", pos: "ATT", rating: 89 },
    { id: "drogba_marseille", baseName: "Didier Drogba", name: "Didier Drogba (Marseille)", era: "Marseille", pos: "ATT", rating: 83 },
    { id: "drogba_chelsea", baseName: "Didier Drogba", name: "Didier Drogba (Chelsea)", era: "Chelsea", pos: "ATT", rating: 91 },
    { id: "etoo_barca", baseName: "Samuel Eto'o", name: "Samuel Eto'o (Barcelona)", era: "Barcelona", pos: "ATT", rating: 92 },
    { id: "etoo_inter", baseName: "Samuel Eto'o", name: "Samuel Eto'o (Inter)", era: "Inter", pos: "ATT", rating: 90 },
    { id: "suarez_lfc", baseName: "Luis Suarez", name: "Luis Suarez (Liverpool)", era: "Liverpool", pos: "ATT", rating: 91 },
    { id: "suarez_barca", baseName: "Luis Suarez", name: "Luis Suarez (Barcelona)", era: "Barcelona", pos: "ATT", rating: 93 },
    { id: "benzema_lyon", baseName: "Karim Benzema", name: "Karim Benzema (Lyon)", era: "Lyon", pos: "ATT", rating: 82 },
    { id: "benzema_real", baseName: "Karim Benzema", name: "Karim Benzema (Real Madrid)", era: "Real Madrid", pos: "ATT", rating: 92 },
    { id: "lewandowski_dort", baseName: "Robert Lewandowski", name: "Robert Lewandowski (Dortmund)", era: "Dortmund", pos: "ATT", rating: 88 },
    { id: "lewandowski_bayern", baseName: "Robert Lewandowski", name: "Robert Lewandowski (Bayern Munich)", era: "Bayern Munich", pos: "ATT", rating: 93 },
    { id: "lewandowski_barca", baseName: "Robert Lewandowski", name: "Robert Lewandowski (Barcelona)", era: "Barcelona", pos: "ATT", rating: 89 },
    { id: "rooney_utd", baseName: "Wayne Rooney", name: "Wayne Rooney (Man United)", era: "Man United", pos: "ATT", rating: 91 },
    { id: "delpiero_juve", baseName: "Alessandro Del Piero", name: "Alessandro Del Piero (Juventus)", era: "Juventus", pos: "ATT", rating: 92 },
    { id: "totti_roma", baseName: "Francesco Totti", name: "Francesco Totti (Roma)", era: "Roma", pos: "ATT", rating: 92 },
    { id: "raul_real", baseName: "Raul Gonzalez", name: "Raul Gonzalez (Real Madrid)", era: "Real Madrid", pos: "ATT", rating: 91 },
    { id: "shevchenko_milan", baseName: "Andriy Shevchenko", name: "Andriy Shevchenko (AC Milan)", era: "AC Milan", pos: "ATT", rating: 92 },
    { id: "crespo_parma", baseName: "Hernan Crespo", name: "Hernan Crespo (Parma)", era: "Parma", pos: "ATT", rating: 88 },
    { id: "crespo_lazio", baseName: "Hernan Crespo", name: "Hernan Crespo (Lazio)", era: "Lazio", pos: "ATT", rating: 90 },
    { id: "crespo_chelsea", baseName: "Hernan Crespo", name: "Hernan Crespo (Chelsea)", era: "Chelsea", pos: "ATT", rating: 87 },
    { id: "crespo_inter", baseName: "Hernan Crespo", name: "Hernan Crespo (Inter)", era: "Inter", pos: "ATT", rating: 87 },
    { id: "batistuta_fiorentina", baseName: "Gabriel Batistuta", name: "Gabriel Batistuta (Fiorentina)", era: "Fiorentina", pos: "ATT", rating: 91 },
    { id: "batistuta_roma", baseName: "Gabriel Batistuta", name: "Gabriel Batistuta (Roma)", era: "Roma", pos: "ATT", rating: 90 },
    { id: "aguero_city", baseName: "Sergio Aguero", name: "Sergio Aguero (Man City)", era: "Man City", pos: "ATT", rating: 91 },
    { id: "bale_spurs", baseName: "Gareth Bale", name: "Gareth Bale (Tottenham)", era: "Tottenham", pos: "ATT", rating: 88 },
    { id: "bale_real", baseName: "Gareth Bale", name: "Gareth Bale (Real Madrid)", era: "Real Madrid", pos: "ATT", rating: 91 },
    { id: "robben_bayern", baseName: "Arjen Robben", name: "Arjen Robben (Bayern Munich)", era: "Bayern Munich", pos: "ATT", rating: 91 },
    { id: "ribery_bayern", baseName: "Franck Ribery", name: "Franck Ribery (Bayern Munich)", era: "Bayern Munich", pos: "ATT", rating: 90 },
    { id: "bergkamp_arsenal", baseName: "Dennis Bergkamp", name: "Dennis Bergkamp (Arsenal)", era: "Arsenal", pos: "ATT", rating: 91 },
    { id: "weah_milan", baseName: "George Weah", name: "George Weah (AC Milan)", era: "AC Milan", pos: "ATT", rating: 91 },
    { id: "shearer_newcastle", baseName: "Alan Shearer", name: "Alan Shearer (Newcastle)", era: "Newcastle", pos: "ATT", rating: 91 },
    { id: "baggio_juve", baseName: "Roberto Baggio", name: "Roberto Baggio (Juventus)", era: "Juventus", pos: "ATT", rating: 93 },
    { id: "haaland_city", baseName: "Erling Haaland", name: "Erling Haaland (Man City)", era: "Man City", pos: "ATT", rating: 91 },
    { id: "mbappe_psg", baseName: "Kylian Mbappe", name: "Kylian Mbappe (PSG)", era: "PSG", pos: "ATT", rating: 91 },
    { id: "mbappe_real", baseName: "Kylian Mbappe", name: "Kylian Mbappe (Real Madrid)", era: "Real Madrid", pos: "ATT", rating: 92 }
];

// Default Manager Names for Setup Panel
const DEFAULT_NAMES = ["Alex", "Zobrman", "Beatrix", "Cesar", "Drake", "Eliza", "Fiona", "Gaston"];

// ==========================================
// 2. CENTRAL MONOLITHIC GAME STATE
// ==========================================
const GameState = {
    // Current application view mode
    phase: "setup", // "setup", "draft", "tactics", "matchday", "stats"

    // Configuration Settings
    config: {
        numManagers: 4,
        chaosLevel: 25, // 0 - 100
        isNoMercy: false
    },

    // Managers Data
    managers: [], 
    /*
      {
         id: 0,
         name: "Manager Name",
         draftFormation: "4-4-2", // chosen on configuration
         roster: [], // list of drafted players (max 16)
         starters: [], // 11 players selected for starters
         bench: [], // 5 players selected for bench
         tactics: {
             formation: "4-4-2",
             style: "Tiki-Taka",
             captainId: null,
             penaltyId: null,
             freekickId: null
         },
         clubEraCounts: {} // tracks Cap limit (max 2 per club/era)
      }
    */

    // Drafting State variables
    draft: {
        round: 1,
        pick: 1, // 1-indexed overall pick counter
        currentManagerIdx: 0,
        countdown: 60,
        timerId: null,
        searchQuery: "",
        selectedPositionFilter: "ALL"
    },

    // Tactics locking phase state variables
    tacticsSetup: {
        currentManagerIdx: 0,
        revealed: false
    },

    // Match engine schedule and simulator state
    fixtures: [], // Round robin fixtures (grouped by round)
    currentMatchweek: 0, // 0-indexed round index
    activeSimulatingMatch: null, // details of the match currently playing text commentaries
    simIntervalId: null, // commentary interval tracker
    
    // Aggregated statistics for tables
    standings: {}, // map of managerId -> { pld, w, d, l, gf, ga, gd, pts }
    playerStats: {} // map of playerId -> { goals, assists, motm, baseName, name, club, managerName }
};

// ==========================================
// 3. CORE REACTIVITY LAYER: RENDERING ROUTINES
// ==========================================

/**
 * Transition between SPA screens and synchronize active state classes.
 */
function switchPhase(targetPhase) {
    GameState.phase = targetPhase;

    // Remove active class from all panels and navigation buttons
    document.querySelectorAll(".view-panel").forEach(panel => panel.classList.remove("active"));
    document.querySelectorAll(".nav-tab").forEach(tab => tab.classList.remove("active"));

    // Enable navigation button corresponding to unlocked tabs
    updateNavigationState();

    // Show active panel
    const activePanel = document.getElementById(`view-${targetPhase}`);
    if (activePanel) {
        activePanel.classList.add("active");
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Handle initialization actions per phase
    if (targetPhase === "setup") {
        renderSetupView();
    } else if (targetPhase === "draft") {
        startDraftTimer();
        renderDraftView();
    } else if (targetPhase === "tactics") {
        renderTacticsGate();
    } else if (targetPhase === "matchday") {
        renderMatchdayView();
    } else if (targetPhase === "stats") {
        renderStatsView();
    }
}

/**
 * Configure tabs accessibility depending on progress state.
 */
function updateNavigationState() {
    const navSetup = document.getElementById("nav-setup");
    const navDraft = document.getElementById("nav-draft");
    const navTactics = document.getElementById("nav-tactics");
    const navMatchday = document.getElementById("nav-matchday");
    const navStats = document.getElementById("nav-stats");

    navSetup.disabled = (GameState.phase !== "setup");
    navDraft.disabled = (GameState.managers.length === 0 || GameState.phase === "setup");
    
    // Tactics unlocked once draft is complete (pick count > total picks)
    const totalPicks = GameState.config.numManagers * 16;
    const isDraftFinished = GameState.draft.pick > totalPicks;
    navTactics.disabled = !isDraftFinished;

    // Matchday and Stats Hub unlocked once all tactics are locked in
    const areTacticsLocked = isDraftFinished && GameState.fixtures.length > 0;
    navMatchday.disabled = !areTacticsLocked;
    navStats.disabled = !areTacticsLocked;

    // Highlight current active tab
    const currentTab = document.getElementById(`nav-${GameState.phase}`);
    if (currentTab) {
        currentTab.classList.add("active");
    }
}

// ==========================================
// 4. SCREEN 1: TOURNAMENT SETUP ENGINE
// ==========================================
function renderSetupView() {
    const countSelect = document.getElementById("setup-managers-count");
    const slider = document.getElementById("setup-chaos-slider");
    const chaosVal = document.getElementById("chaos-val");
    
    // Read config levels
    GameState.config.numManagers = parseInt(countSelect.value, 10);
    const sliderValue = parseInt(slider.value, 10);
    GameState.config.chaosLevel = sliderValue;
    GameState.config.isNoMercy = sliderValue >= 50;

    chaosVal.textContent = GameState.config.isNoMercy ? `No-Mercy (${sliderValue}%)` : `Normal (${sliderValue}%)`;
    chaosVal.style.color = GameState.config.isNoMercy ? "var(--accent-red)" : "var(--accent-green)";

    // Render registered managers list inputs
    const inputsContainer = document.getElementById("managers-inputs-container");
    inputsContainer.innerHTML = "";
    
    for (let i = 0; i < GameState.config.numManagers; i++) {
        const row = document.createElement("div");
        row.className = "manager-setup-row";
        row.innerHTML = `
            <h4>Manager #${i + 1}</h4>
            <div class="form-group">
                <label for="mgr-name-${i}">Manager Name</label>
                <input type="text" id="mgr-name-${i}" class="form-control" value="${DEFAULT_NAMES[i] || `Manager ${i+1}`}">
            </div>
            <div class="form-group">
                <label for="mgr-form-${i}">Core Strategy Target</label>
                <select id="mgr-form-${i}" class="form-control">
                    <option value="4-4-2" ${i%5===0 ? 'selected':''}>4-4-2 (Standard/Balanced)</option>
                    <option value="4-3-3" ${i%5===1 ? 'selected':''}>4-3-3 (Attack Wingers)</option>
                    <option value="3-5-2" ${i%5===2 ? 'selected':''}>3-5-2 (Midfield Engine)</option>
                    <option value="4-2-3-1" ${i%5===3 ? 'selected':''}>4-2-3-1 (Tactical Flex)</option>
                    <option value="4-1-2-3" ${i%5===4 ? 'selected':''}>4-1-2-3 (Aggressive tiki-taka)</option>
                </select>
            </div>
        `;
        inputsContainer.appendChild(row);
    }
}

// Bind Configuration Screen Listeners
document.getElementById("setup-managers-count").addEventListener("change", renderSetupView);
document.getElementById("setup-chaos-slider").addEventListener("input", renderSetupView);
document.getElementById("btn-start-draft").addEventListener("click", () => {
    // Collect settings data
    const numManagers = GameState.config.numManagers;
    const managers = [];

    for (let i = 0; i < numManagers; i++) {
        const nameInput = document.getElementById(`mgr-name-${i}`);
        const formationSelect = document.getElementById(`mgr-form-${i}`);
        managers.push({
            id: i,
            name: nameInput.value.trim() || `Manager ${i + 1}`,
            draftFormation: formationSelect.value,
            roster: [],
            starters: [],
            bench: [],
            tactics: {
                formation: formationSelect.value,
                style: "Tiki-Taka",
                captainId: null,
                penaltyId: null,
                freekickId: null
            },
            clubEraCounts: {}
        });
    }

    // Assign to GameState
    GameState.managers = managers;
    GameState.draft.pick = 1;
    GameState.draft.round = 1;
    GameState.draft.currentManagerIdx = 0;

    // Reset fixtures and stats
    GameState.fixtures = [];
    GameState.currentMatchweek = 0;
    GameState.standings = {};
    GameState.playerStats = {};
    
    // Switch Screen to Draft Engine
    switchPhase("draft");
});

// ==========================================
// 5. SCREEN 2: TURN-BASED SNAKE DRAFT LOGIC
// ==========================================

/**
 * Initialize draft ticker clock interval.
 */
function startDraftTimer() {
    clearInterval(GameState.draft.timerId);
    GameState.draft.countdown = 60;
    updateTimerUI();

    GameState.draft.timerId = setInterval(() => {
        GameState.draft.countdown--;
        if (GameState.draft.countdown <= 0) {
            // Auto draft pick trigger
            clearInterval(GameState.draft.timerId);
            triggerAutoPick();
        } else {
            updateTimerUI();
        }
    }, 1000);
}

/**
 * Synchronize visual SVG progress clock and timer labels.
 */
function updateTimerUI() {
    const timerText = document.getElementById("timer-text");
    const timerProgress = document.getElementById("timer-progress");
    
    timerText.textContent = GameState.draft.countdown;

    // Calculate Dashoffset: total dasharray is 283 (which matches circle circumference)
    const progressOffset = ((60 - GameState.draft.countdown) / 60) * 283;
    timerProgress.style.strokeDashoffset = progressOffset;

    // Add alarm color under 10 seconds
    if (GameState.draft.countdown <= 10) {
        timerProgress.classList.add("warning");
        timerText.style.color = "var(--accent-red)";
    } else {
        timerProgress.classList.remove("warning");
        timerText.style.color = "var(--accent-green)";
    }
}

/**
 * Retrieve manager needs list and positions limit counts.
 */
function getPositionNeedsText(manager) {
    const counts = { GK: 0, DEF: 0, MID: 0, ATT: 0 };
    manager.roster.forEach(p => counts[p.pos]++);

    // Get max limits based on formation
    const limits = getPositionLimitsForFormation(manager.draftFormation);
    
    return `Needs: GK (${limits.GK - counts.GK}), DEF (${limits.DEF - counts.DEF}), MID (${limits.MID - counts.MID}), ATT (${limits.ATT - counts.ATT})`;
}

/**
 * Return absolute limits of positions matching specific rosters.
 */
function getPositionLimitsForFormation(formation) {
    const limits = { GK: 2, DEF: 6, MID: 5, ATT: 3 }; // 4-4-2 default
    if (formation === "4-3-3" || formation === "4-1-2-3") {
        limits.DEF = 6; limits.MID = 4; limits.ATT = 4;
    } else if (formation === "3-5-2") {
        limits.DEF = 5; limits.MID = 6; limits.ATT = 3;
    } else if (formation === "4-2-3-1") {
        limits.DEF = 6; limits.MID = 6; limits.ATT = 2;
    }
    return limits;
}

/**
 * Perform automated picking if manager runs out of time.
 */
function triggerAutoPick() {
    const manager = GameState.managers[GameState.draft.currentManagerIdx];
    
    // Find all valid selectable players for this manager
    const availablePlayers = PLAYER_DATABASE.filter(player => {
        return isPlayerDraftable(player, manager);
    });

    if (availablePlayers.length > 0) {
        // Pick a random player from valid list
        const randomIdx = Math.floor(Math.random() * availablePlayers.length);
        const playerSelected = availablePlayers[randomIdx];
        draftPlayer(playerSelected.id);
        
        showToastAlert(`Time's up! Auto-drafted ${playerSelected.name} for ${manager.name}!`);
    } else {
        // Absolutely fallback (should not occur since database has enough players)
        showToastAlert("Critical Error: No valid players available!");
        advanceDraftTurn();
    }
}

/**
 * Evaluate drafting constraints (Neymar Clause, Team Cap, and Position limits).
 */
function isPlayerDraftable(player, manager) {
    // 1. Check if already drafted globally
    const isAlreadyDrafted = GameState.managers.some(m => m.roster.some(p => p.id === player.id));
    if (isAlreadyDrafted) return false;

    // 2. Neymar Clause: check if another club iteration of this base player is drafted
    const isNeymarDisabled = GameState.managers.some(m => m.roster.some(p => p.baseName === player.baseName));
    if (isNeymarDisabled) return false;

    // 3. Team Cap: no more than 2 players from the same club era team
    const clubCount = manager.roster.filter(p => p.era === player.era).length;
    if (clubCount >= 2) return false;

    // 4. Check position cap limits based on formation
    const posLimits = getPositionLimitsForFormation(manager.draftFormation);
    const currentPosCount = manager.roster.filter(p => p.pos === player.pos).length;
    if (currentPosCount >= posLimits[player.pos]) return false;

    return true;
}

/**
 * Drafts the selected player into the active manager's roster.
 */
function draftPlayer(playerId) {
    const managerIdx = GameState.draft.currentManagerIdx;
    const manager = GameState.managers[managerIdx];
    const player = PLAYER_DATABASE.find(p => p.id === playerId);

    if (!player || !isPlayerDraftable(player, manager)) return;

    // Add to manager roster
    manager.roster.push(player);

    // Save in club tracking count
    if (!manager.clubEraCounts[player.era]) {
        manager.clubEraCounts[player.era] = 0;
    }
    manager.clubEraCounts[player.era]++;

    // Toast alerts on good pick
    if (player.rating >= 93) {
        showToastAlert(`🔥 STAR PICK! ${manager.name} drafts ${player.name}!`);
    }

    // Advance to next draft round/turn
    advanceDraftTurn();
}

/**
 * Advance turns following Snake path: M1 -> M2 -> M3 -> M4 -> M4 -> M3 -> M2 -> M1.
 */
function advanceDraftTurn() {
    const totalManagers = GameState.config.numManagers;
    const totalPicks = totalManagers * 16;
    
    GameState.draft.pick++;

    if (GameState.draft.pick > totalPicks) {
        // Draft Phase Complete! Move to Tactics phase.
        clearInterval(GameState.draft.timerId);
        initializeDefaultTacticsDistribution();
        switchPhase("tactics");
        return;
    }

    // Recalculate round and active manager index for snake draft
    const round = Math.ceil(GameState.draft.pick / totalManagers);
    const idxInRound = (GameState.draft.pick - 1) % totalManagers;
    const isEvenRound = (round % 2 === 0);

    GameState.draft.round = round;
    GameState.draft.currentManagerIdx = isEvenRound ? (totalManagers - 1 - idxInRound) : idxInRound;

    // Reset clock timer and redraw screen
    startDraftTimer();
    renderDraftView();
}

/**
 * Distribute drafted rosters into starters and sub benches by default ratings.
 */
function initializeDefaultTacticsDistribution() {
    GameState.managers.forEach(mgr => {
        const roster = [...mgr.roster];
        
        // Group players by position
        const gks = roster.filter(p => p.pos === "GK").sort((a,b) => b.rating - a.rating);
        const defs = roster.filter(p => p.pos === "DEF").sort((a,b) => b.rating - a.rating);
        const mids = roster.filter(p => p.pos === "MID").sort((a,b) => b.rating - a.rating);
        const atts = roster.filter(p => p.pos === "ATT").sort((a,b) => b.rating - a.rating);

        // Get limits of starters for active formation
        let reqStarters = { GK: 1, DEF: 4, MID: 4, ATT: 2 }; // 4-4-2 defaults
        const form = mgr.draftFormation;
        if (form === "4-3-3" || form === "4-1-2-3") {
            reqStarters.DEF = 4; reqStarters.MID = 3; reqStarters.ATT = 3;
        } else if (form === "3-5-2") {
            reqStarters.DEF = 3; reqStarters.MID = 5; reqStarters.ATT = 2;
        } else if (form === "4-2-3-1") {
            reqStarters.DEF = 4; reqStarters.MID = 5; reqStarters.ATT = 1;
        }

        // Starters: take top rated players according to position limits
        const starters = [
            ...gks.slice(0, reqStarters.GK),
            ...defs.slice(0, reqStarters.DEF),
            ...mids.slice(0, reqStarters.MID),
            ...atts.slice(0, reqStarters.ATT)
        ];

        // Subs bench: strictly the remaining players (1 GK, 2 DEF, 1 MID, 1 ATT)
        const bench = [
            ...gks.slice(reqStarters.GK),
            ...defs.slice(reqStarters.DEF),
            ...mids.slice(reqStarters.MID),
            ...atts.slice(reqStarters.ATT)
        ];

        mgr.starters = starters;
        mgr.bench = bench;
        mgr.tactics = {
            formation: form,
            style: "Tiki-Taka",
            captainId: starters[0]?.id || roster[0]?.id,
            penaltyId: starters[0]?.id || roster[0]?.id,
            freekickId: starters[0]?.id || roster[0]?.id
        };
    });
}

/**
 * Render components inside the draft view: board, pool list, filter criteria, and slots.
 */
function renderDraftView() {
    const roundNum = document.getElementById("draft-round-num");
    const pickNum = document.getElementById("draft-pick-num");
    const currentManagerName = document.getElementById("current-manager-name");
    const managerDraftNeeds = document.getElementById("manager-draft-needs");
    
    const totalManagers = GameState.config.numManagers;
    roundNum.textContent = `${GameState.draft.round} / 16`;
    pickNum.textContent = GameState.draft.pick;

    const currentManager = GameState.managers[GameState.draft.currentManagerIdx];
    currentManagerName.textContent = currentManager.name;
    managerDraftNeeds.textContent = getPositionNeedsText(currentManager);

    // Draw snake draft queue feed
    renderDraftQueueFeed(totalManagers);

    // Draw pool table matching query and position filters
    renderPlayerPoolTable(currentManager);

    // Draw roster slots for currently picking manager
    renderRosterSlots(currentManager);
}

/**
 * Draw the horizontal queue feed bar at the bottom.
 */
function renderDraftQueueFeed(totalManagers) {
    const queueContainer = document.getElementById("draft-queue-container");
    queueContainer.innerHTML = "";

    // Show 6 items in queue around current pick
    const currentPickIdx = GameState.draft.pick;
    
    for (let p = currentPickIdx; p < currentPickIdx + 6; p++) {
        const totalPicks = totalManagers * 16;
        if (p > totalPicks) break;

        const round = Math.ceil(p / totalManagers);
        const idxInRound = (p - 1) % totalManagers;
        const isEvenRound = (round % 2 === 0);
        const managerIdx = isEvenRound ? (totalManagers - 1 - idxInRound) : idxInRound;
        const managerObj = GameState.managers[managerIdx];

        const item = document.createElement("div");
        item.className = `draft-queue-item ${p === currentPickIdx ? 'active' : 'upcoming'}`;
        item.innerHTML = `
            <span class="draft-queue-num">PICK ${p}</span>
            <span class="draft-queue-name">${managerObj.name}</span>
        `;
        queueContainer.appendChild(item);
    }
}

/**
 * Draw player pool body table rows, disabling unavailable players.
 */
function renderPlayerPoolTable(manager) {
    const body = document.getElementById("player-pool-body");
    body.innerHTML = "";

    // Search filter parameters
    const query = GameState.draft.searchQuery.toLowerCase();
    const posFilter = GameState.draft.selectedPositionFilter;

    const filteredPool = PLAYER_DATABASE.filter(player => {
        const matchesQuery = player.name.toLowerCase().includes(query) || player.era.toLowerCase().includes(query);
        const matchesPos = (posFilter === "ALL" || player.pos === posFilter);
        return matchesQuery && matchesPos;
    });

    // Sort: highest rating first
    filteredPool.sort((a, b) => b.rating - a.rating);

    filteredPool.forEach(player => {
        // Constraints validation
        const isDraftable = isPlayerDraftable(player, manager);
        const isAlreadySelected = GameState.managers.some(m => m.roster.some(p => p.id === player.id));
        const isNeymarLocked = !isAlreadySelected && GameState.managers.some(m => m.roster.some(p => p.baseName === player.baseName));
        
        let statusText = "";
        let rowClass = "";

        if (isAlreadySelected) {
            rowClass = "disabled";
            const owner = GameState.managers.find(m => m.roster.some(p => p.id === player.id));
            statusText = `Drafted by ${owner.name}`;
        } else if (isNeymarLocked) {
            rowClass = "disabled";
            statusText = "Blocked (Neymar Clause)";
        } else if (!isDraftable) {
            // Check why it is not draftable
            const posLimits = getPositionLimitsForFormation(manager.draftFormation);
            const currentPosCount = manager.roster.filter(p => p.pos === player.pos).length;
            const clubCount = manager.roster.filter(p => p.era === player.era).length;

            if (currentPosCount >= posLimits[player.pos]) {
                statusText = `Position Full`;
            } else if (clubCount >= 2) {
                statusText = `Club Era Cap (2/2)`;
            } else {
                statusText = "Unavailable";
            }
        }

        const tr = document.createElement("tr");
        if (rowClass) tr.className = rowClass;

        tr.innerHTML = `
            <td>
                <div class="player-info-cell">
                    <span class="player-name-cell">${player.baseName}</span>
                    ${statusText ? `<span class="text-muted text-danger font-size-xs">${statusText}</span>` : ""}
                </div>
            </td>
            <td><span class="text-muted">${player.era}</span></td>
            <td><span class="badge-position pos-${player.pos.toLowerCase()}">${player.pos}</span></td>
            <td><strong>${player.rating}</strong></td>
            <td>
                ${!rowClass ? `<button class="btn btn-sm btn-primary btn-draft-action" data-id="${player.id}">Draft</button>` : ""}
            </td>
        `;
        body.appendChild(tr);
    });

    // Add buttons click handlers
    body.querySelectorAll(".btn-draft-action").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const pid = e.target.getAttribute("data-id");
            draftPlayer(pid);
        });
    });
}

/**
 * Render visual cards indicating manager roster filling status.
 */
function renderRosterSlots(manager) {
    const container = document.getElementById("draft-roster-slots");
    container.innerHTML = "";

    const posLimits = getPositionLimitsForFormation(manager.draftFormation);
    const roster = manager.roster;

    // Flatten positions required
    const positionsList = [];
    ["GK", "DEF", "MID", "ATT"].forEach(pos => {
        for (let i = 0; i < posLimits[pos]; i++) {
            positionsList.push({ pos, index: i });
        }
    });

    // Roster count by position
    const posCounts = { GK: 0, DEF: 0, MID: 0, ATT: 0 };

    positionsList.forEach(slot => {
        const matchingPlayers = roster.filter(p => p.pos === slot.pos);
        const player = matchingPlayers[slot.index];

        const item = document.createElement("div");
        item.className = `roster-slot-item ${player ? 'filled' : 'empty'}`;

        if (player) {
            item.innerHTML = `
                <div class="roster-slot-meta">
                    <span class="badge-position pos-${player.pos.toLowerCase()} roster-slot-pos">${player.pos}</span>
                    <div>
                        <span class="roster-slot-player-name">${player.baseName}</span>
                        <span class="roster-slot-club">${player.era}</span>
                    </div>
                </div>
                <span class="roster-slot-rating">${player.rating}</span>
            `;
        } else {
            item.innerHTML = `
                <div class="roster-slot-meta">
                    <span class="badge-position pos-${slot.pos.toLowerCase()} roster-slot-pos text-muted">${slot.pos}</span>
                    <span class="text-muted">Empty Slot</span>
                </div>
                <span class="text-muted">-</span>
            `;
        }
        container.appendChild(item);
    });
}

// Search and filter event bindings for draft pool
document.getElementById("draft-search").addEventListener("input", (e) => {
    GameState.draft.searchQuery = e.target.value;
    const currentM = GameState.managers[GameState.draft.currentManagerIdx];
    renderPlayerPoolTable(currentM);
});

document.querySelectorAll(".btn-filter").forEach(btn => {
    btn.addEventListener("click", (e) => {
        document.querySelectorAll(".btn-filter").forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        GameState.draft.selectedPositionFilter = e.target.getAttribute("data-pos");
        
        const currentM = GameState.managers[GameState.draft.currentManagerIdx];
        renderPlayerPoolTable(currentM);
    });
});

// ==========================================
// 6. SCREEN 3: SECURE TACTICS SUBMISSION (PASS-AND-PLAY)
// ==========================================

/**
 * Displays password / check point barrier prior to showing tactical dropdown forms.
 */
function renderTacticsGate() {
    const currentMIdx = GameState.tacticsSetup.currentManagerIdx;
    const manager = GameState.managers[currentMIdx];

    document.getElementById("tactics-gate").classList.remove("hidden");
    document.getElementById("tactics-panel").classList.add("hidden");
    document.getElementById("tactics-gate-manager-name").textContent = manager.name;
}

// Reveal tactical controls lock gate button event
document.getElementById("btn-reveal-tactics").addEventListener("click", () => {
    document.getElementById("tactics-gate").classList.add("hidden");
    document.getElementById("tactics-panel").classList.remove("hidden");
    
    const currentMIdx = GameState.tacticsSetup.currentManagerIdx;
    const manager = GameState.managers[currentMIdx];
    
    // Draw Tactics configuration forms
    renderTacticsConfigurations(manager);
});

/**
 * Validate active rosters against chosen formation dropdown logic.
 */
function validateFormationForRoster(roster, formation) {
    let reqStarters = { GK: 1, DEF: 0, MID: 0, ATT: 0 };
    if (formation === "4-3-3") { reqStarters.DEF = 4; reqStarters.MID = 3; reqStarters.ATT = 3; }
    else if (formation === "4-4-2") { reqStarters.DEF = 4; reqStarters.MID = 4; reqStarters.ATT = 2; }
    else if (formation === "3-5-2") { reqStarters.DEF = 3; reqStarters.MID = 5; reqStarters.ATT = 2; }
    else if (formation === "4-2-3-1") { reqStarters.DEF = 4; reqStarters.MID = 5; reqStarters.ATT = 1; }
    else if (formation === "4-1-2-3") { reqStarters.DEF = 4; reqStarters.MID = 3; reqStarters.ATT = 3; }

    const rosterCounts = { GK: 0, DEF: 0, MID: 0, ATT: 0 };
    roster.forEach(p => rosterCounts[p.pos]++);

    // Sub bench is strictly: 1 GK, 2 DEF, 1 MID, 1 ATT
    // Therefore, total drafted roster must contain (starters + bench)
    return (
        rosterCounts.GK === reqStarters.GK + 1 &&
        rosterCounts.DEF === reqStarters.DEF + 2 &&
        rosterCounts.MID === reqStarters.MID + 1 &&
        rosterCounts.ATT === reqStarters.ATT + 1
    );
}

/**
 * Auto fill dropdown options based on the designated manager's squad.
 */
function renderTacticsConfigurations(manager) {
    document.getElementById("tactics-manager-title").textContent = `${manager.name}'s Squad`;
    
    const formSelect = document.getElementById("tactics-formation");
    const styleSelect = document.getElementById("tactics-style");
    const captSelect = document.getElementById("tactics-captain");
    const penSelect = document.getElementById("tactics-penalty");
    const fkSelect = document.getElementById("tactics-freekick");

    // Prepopulate dropdown selections
    formSelect.value = manager.tactics.formation;
    styleSelect.value = manager.tactics.style;

    // Roster lists selectors
    captSelect.innerHTML = "";
    penSelect.innerHTML = "";
    fkSelect.innerHTML = "";

    // Sort players alphabetically to easily search
    const sortedRoster = [...manager.roster].sort((a,b) => a.baseName.localeCompare(b.baseName));

    sortedRoster.forEach(player => {
        const optionHTML = `<option value="${player.id}">${player.baseName} (${player.pos} - ${player.rating})</option>`;
        captSelect.insertAdjacentHTML("beforeend", optionHTML);
        penSelect.insertAdjacentHTML("beforeend", optionHTML);
        fkSelect.insertAdjacentHTML("beforeend", optionHTML);
    });

    // Match defaults
    captSelect.value = manager.tactics.captainId || manager.starters[0]?.id;
    penSelect.value = manager.tactics.penaltyId || manager.starters[0]?.id;
    fkSelect.value = manager.tactics.freekickId || manager.starters[0]?.id;

    // Render roster starters & substitutes lists
    renderTacticsRosterVisuals(manager);

    // Bind formation change validator
    const warning = document.getElementById("formation-warning");
    const lockBtn = document.getElementById("btn-lock-tactics");

    const validateActiveFormation = () => {
        const isSupported = validateFormationForRoster(manager.roster, formSelect.value);
        if (isSupported) {
            warning.classList.add("hidden");
            lockBtn.disabled = false;
        } else {
            warning.classList.remove("hidden");
            lockBtn.disabled = true;
        }
    };

    // Run first verification check
    validateActiveFormation();

    formSelect.onchange = () => {
        validateActiveFormation();
        if (validateFormationForRoster(manager.roster, formSelect.value)) {
            // Recalculate starters & subs mapping dynamically if updated
            manager.tactics.formation = formSelect.value;
            redistributeStartersAndSubs(manager);
            renderTacticsRosterVisuals(manager);
        }
    };
}

/**
 * Updates manager starters list according to formation selection.
 */
function redistributeStartersAndSubs(manager) {
    const roster = [...manager.roster];
    const form = manager.tactics.formation;

    // Group players by position sorted by rating
    const gks = roster.filter(p => p.pos === "GK").sort((a,b) => b.rating - a.rating);
    const defs = roster.filter(p => p.pos === "DEF").sort((a,b) => b.rating - a.rating);
    const mids = roster.filter(p => p.pos === "MID").sort((a,b) => b.rating - a.rating);
    const atts = roster.filter(p => p.pos === "ATT").sort((a,b) => b.rating - a.rating);

    let reqStarters = { GK: 1, DEF: 4, MID: 4, ATT: 2 };
    if (form === "4-3-3" || form === "4-1-2-3") {
        reqStarters.DEF = 4; reqStarters.MID = 3; reqStarters.ATT = 4; // wait, let's verify positions!
        // wait! 4-3-3 is 4 DEF, 3 MID, 3 ATT. Let's fix that!
        reqStarters.DEF = 4; reqStarters.MID = 3; reqStarters.ATT = 3;
    } else if (form === "3-5-2") {
        reqStarters.DEF = 3; reqStarters.MID = 5; reqStarters.ATT = 2;
    } else if (form === "4-2-3-1") {
        reqStarters.DEF = 4; reqStarters.MID = 5; reqStarters.ATT = 1;
    } else if (form === "4-1-2-3") {
        reqStarters.DEF = 4; reqStarters.MID = 3; reqStarters.ATT = 3; // 4-1-2-3 is also 4-3-3 structure
    }

    manager.starters = [
        ...gks.slice(0, reqStarters.GK),
        ...defs.slice(0, reqStarters.DEF),
        ...mids.slice(0, reqStarters.MID),
        ...atts.slice(0, reqStarters.ATT)
    ];

    manager.bench = [
        ...gks.slice(reqStarters.GK),
        ...defs.slice(reqStarters.DEF),
        ...mids.slice(reqStarters.MID),
        ...atts.slice(reqStarters.ATT)
    ];
}

/**
 * Display squad cards on tactics panels.
 */
function renderTacticsRosterVisuals(manager) {
    const startersContainer = document.getElementById("tactics-starters-grid");
    const subsContainer = document.getElementById("tactics-subs-grid");

    startersContainer.innerHTML = "";
    subsContainer.innerHTML = "";

    // Show Starters
    manager.starters.forEach(player => {
        const card = document.createElement("div");
        card.className = "tactics-player-card";
        card.innerHTML = `
            <span class="badge-position pos-${player.pos.toLowerCase()}">${player.pos}</span>
            <span class="tactics-player-name">${player.baseName}</span>
            <span class="tactics-player-club">${player.era}</span>
            <span class="tactics-player-rating">${player.rating}</span>
        `;
        startersContainer.appendChild(card);
    });

    // Show Substitutes
    manager.bench.forEach(player => {
        const card = document.createElement("div");
        card.className = "tactics-player-card";
        card.innerHTML = `
            <span class="badge-position pos-${player.pos.toLowerCase()}">${player.pos}</span>
            <span class="tactics-player-name">${player.baseName}</span>
            <span class="tactics-player-club">${player.era}</span>
            <span class="tactics-player-rating">${player.rating}</span>
        `;
        subsContainer.appendChild(card);
    });
}

// Lock in current manager's tactics and proceed to next manager
document.getElementById("btn-lock-tactics").addEventListener("click", () => {
    const currentMIdx = GameState.tacticsSetup.currentManagerIdx;
    const manager = GameState.managers[currentMIdx];

    // Save choices
    manager.tactics.formation = document.getElementById("tactics-formation").value;
    manager.tactics.style = document.getElementById("tactics-style").value;
    manager.tactics.captainId = document.getElementById("tactics-captain").value;
    manager.tactics.penaltyId = document.getElementById("tactics-penalty").value;
    manager.tactics.freekickId = document.getElementById("tactics-freekick").value;

    // Mark active status of all players to fit
    manager.roster.forEach(player => {
        player.status = { type: "fit", remainingWeeks: 0, description: "" };
    });

    // Advance locks count
    GameState.tacticsSetup.currentManagerIdx++;

    if (GameState.tacticsSetup.currentManagerIdx >= GameState.config.numManagers) {
        // All tactics locked in! Build fixture schedule and move to Matchday
        const schedulerFixtures = generateDoubleRoundRobinFixtures(GameState.managers);
        GameState.fixtures = schedulerFixtures;
        GameState.currentMatchweek = 0;

        // Initialize standings stats table maps
        GameState.managers.forEach(m => {
            GameState.standings[m.id] = { pld: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 };
        });

        switchPhase("matchday");
        showToastAlert("🏆 Season Schedule Compiled! Let the Matches Begin!");
    } else {
        renderTacticsGate();
    }
});

/**
 * Generate Home-and-Away double round-robin league schedule using the Circle Method.
 */
function generateDoubleRoundRobinFixtures(managers) {
    let list = [...managers];
    let n = list.length;
    let hasBye = n % 2 !== 0;
    
    if (hasBye) {
        list.push({ id: -99, name: "BYE", isBye: true });
        n++;
    }

    const roundCount = n - 1;
    const matchesPerRound = n / 2;
    const fixturesLeg1 = [];

    for (let r = 0; r < roundCount; r++) {
        const roundMatches = [];
        for (let m = 0; m < matchesPerRound; m++) {
            const home = list[m];
            const away = list[n - 1 - m];
            
            // Skip matches containing BYEs
            if (home.isBye || away.isBye) continue;

            roundMatches.push({
                homeId: home.id,
                awayId: away.id,
                played: false,
                homeScore: 0,
                awayScore: 0,
                events: []
            });
        }
        fixturesLeg1.push(roundMatches);

        // Rotate list entries (leaving first element fixed)
        const last = list.pop();
        list.splice(1, 0, last);
    }

    // Clone matches and swap Home/Away teams for Second Leg
    const fixturesLeg2 = fixturesLeg1.map(round => {
        return round.map(match => ({
            homeId: match.awayId,
            awayId: match.homeId,
            played: false,
            homeScore: 0,
            awayScore: 0,
            events: []
        }));
    });

    return [...fixturesLeg1, ...fixturesLeg2];
}

// ==========================================
// 7. SCREEN 4: MATCH ENGINE & SIMULATION
// ==========================================

/**
 * Renders fixtures listings and swapper for the active matchweek.
 */
function renderMatchdayView() {
    const title = document.getElementById("matchweek-title");
    const totalMatchweeks = GameState.fixtures.length;
    title.textContent = `Matchweek ${GameState.currentMatchweek + 1} / ${totalMatchweeks}`;

    // Load active fixtures
    const fixturesList = document.getElementById("fixtures-list");
    fixturesList.innerHTML = "";

    const activeRound = GameState.fixtures[GameState.currentMatchweek];
    let allPlayed = true;

    activeRound.forEach((match, idx) => {
        const homeM = GameState.managers.find(m => m.id === match.homeId);
        const awayM = GameState.managers.find(m => m.id === match.awayId);

        if (!match.played) {
            allPlayed = false;
        }

        const card = document.createElement("div");
        card.className = `match-card ${match.played ? 'played' : 'active'}`;
        card.innerHTML = `
            <span class="match-card-team home">${homeM.name}</span>
            <div class="match-card-score-area">
                <span class="match-card-score">${match.played ? match.homeScore : '-'}</span>
                <span class="match-status-label">${match.played ? 'FT' : 'VS'}</span>
                <span class="match-card-score">${match.played ? match.awayScore : '-'}</span>
            </div>
            <span class="match-card-team away">${awayM.name}</span>
            ${!match.played ? `<button class="btn btn-sm btn-primary btn-sim-match" data-idx="${idx}">Simulate</button>` : ""}
        `;
        fixturesList.appendChild(card);
    });

    // Show/Hide "Advance Next Week" button
    const nextBtn = document.getElementById("btn-next-week");
    if (allPlayed) {
        nextBtn.classList.remove("hidden");
    } else {
        nextBtn.classList.add("hidden");
    }

    // Populate manager selector inside Squad Swapper
    const swapperSelector = document.getElementById("squad-manager-selector");
    
    // Maintain swapper selected manager
    if (swapperSelector.innerHTML === "") {
        GameState.selectedSwapManagerIdx = 0;
        GameState.managers.forEach((m, idx) => {
            const option = `<option value="${idx}">${m.name}</option>`;
            swapperSelector.insertAdjacentHTML("beforeend", option);
        });
    }

    renderSquadSwapperRoster();
}

/**
 * Advances to next matchweek, resetting player injury week countdowns.
 */
document.getElementById("btn-next-week").addEventListener("click", () => {
    // Tally injury week countdown timers
    GameState.managers.forEach(mgr => {
        mgr.roster.forEach(player => {
            if (player.status && player.status.remainingWeeks > 0) {
                player.status.remainingWeeks--;
                if (player.status.remainingWeeks === 0) {
                    player.status.type = "fit";
                    player.status.description = "";
                    showToastAlert(`💪 Roster Update: ${player.baseName} has recovered from injury!`);
                }
            }
        });
    });

    GameState.currentMatchweek++;
    
    if (GameState.currentMatchweek >= GameState.fixtures.length) {
        // Season complete! Auto navigate to Stats View
        showToastAlert("🏆 The league has officially completed! Review final stats and winners.");
        switchPhase("stats");
    } else {
        renderMatchdayView();
    }
});

// Bind select change inside swapper
document.getElementById("squad-manager-selector").addEventListener("change", (e) => {
    GameState.selectedSwapManagerIdx = parseInt(e.target.value, 10);
    GameState.selectedSwapPlayerId = null;
    renderSquadSwapperRoster();
});

/**
 * Render swapper rosters, marking injured/suspended players in red.
 */
function renderSquadSwapperRoster() {
    const manager = GameState.managers[GameState.selectedSwapManagerIdx];
    const startersContainer = document.getElementById("swap-starters-list");
    const subsContainer = document.getElementById("swap-subs-list");

    startersContainer.innerHTML = "";
    subsContainer.innerHTML = "";

    // Helper to render player swapper item
    const createSwapperRow = (player, isStarter) => {
        const item = document.createElement("div");
        
        let statusBadge = "";
        let itemClass = "swap-player-item";
        
        if (player.status && player.status.type === "injured" && player.status.remainingWeeks > 0) {
            itemClass += " injured";
            statusBadge = `<span class="status-badge badge-injured">INJ (${player.status.remainingWeeks}W)</span>`;
        } else if (player.status && player.status.type === "suspended" && player.status.remainingWeeks > 0) {
            itemClass += " suspended";
            statusBadge = `<span class="status-badge badge-suspended">SUSP</span>`;
        }

        if (GameState.selectedSwapPlayerId === player.id) {
            itemClass += " selected";
        }

        item.className = itemClass;
        item.setAttribute("data-id", player.id);
        item.innerHTML = `
            <div class="swap-player-info">
                <span class="badge-position pos-${player.pos.toLowerCase()}">${player.pos}</span>
                <div class="swap-player-meta">
                    <span class="swap-player-name">${player.baseName}</span>
                    <span class="swap-player-club text-muted">${player.era} ${player.status?.description ? `— [${player.status.description}]` : ''}</span>
                </div>
            </div>
            <div class="swap-player-rating-area">
                <span class="swap-player-rating">${player.rating}</span>
                ${statusBadge}
            </div>
        `;
        
        item.addEventListener("click", () => handleSwapperClick(player.id, isStarter));
        return item;
    };

    manager.starters.forEach(p => startersContainer.appendChild(createSwapperRow(p, true)));
    manager.bench.forEach(p => subsContainer.appendChild(createSwapperRow(p, false)));
}

/**
 * Process selection click inside swapper, allowing only same-position swaps to preserve formation integrity.
 */
function handleSwapperClick(playerId, isStarter) {
    const manager = GameState.managers[GameState.selectedSwapManagerIdx];

    if (!GameState.selectedSwapPlayerId) {
        // Select first player
        GameState.selectedSwapPlayerId = playerId;
        renderSquadSwapperRoster();
    } else {
        // Select second player and perform swap checks
        const p1Id = GameState.selectedSwapPlayerId;
        const p2Id = playerId;

        GameState.selectedSwapPlayerId = null; // reset selection

        if (p1Id === p2Id) {
            renderSquadSwapperRoster();
            return;
        }

        // Get player objects from roster
        const p1 = manager.roster.find(p => p.id === p1Id);
        const p2 = manager.roster.find(p => p.id === p2Id);

        // Validation rule: must be same positions
        if (p1.pos !== p2.pos) {
            showToastAlert("❌ You can only swap players of the SAME POSITION to maintain tactical formation!");
            renderSquadSwapperRoster();
            return;
        }

        // Execute Swap inside Starters & Bench arrays
        let idx1 = manager.starters.findIndex(p => p.id === p1Id);
        let inStarters1 = idx1 !== -1;
        let idx2 = manager.starters.findIndex(p => p.id === p2Id);
        let inStarters2 = idx2 !== -1;

        if (inStarters1 && inStarters2) {
            // Swap starters with starters
            const temp = manager.starters[idx1];
            manager.starters[idx1] = manager.starters[idx2];
            manager.starters[idx2] = temp;
        } else if (!inStarters1 && !inStarters2) {
            // Swap bench with bench
            const idxBench1 = manager.bench.findIndex(p => p.id === p1Id);
            const idxBench2 = manager.bench.findIndex(p => p.id === p2Id);
            const temp = manager.bench[idxBench1];
            manager.bench[idxBench1] = manager.bench[idxBench2];
            manager.bench[idxBench2] = temp;
        } else {
            // Swap starter with bench player
            if (inStarters1) {
                const idxBench = manager.bench.findIndex(p => p.id === p2Id);
                manager.starters[idx1] = p2;
                manager.bench[idxBench] = p1;
            } else {
                const idxBench = manager.bench.findIndex(p => p.id === p1Id);
                manager.starters[idx2] = p1;
                manager.bench[idxBench] = p2;
            }
        }

        showToastAlert(`🔄 Swapped ${p1.baseName} and ${p2.baseName} successfully!`);
        renderSquadSwapperRoster();
    }
}

// Bind Simulation button delegates inside fixtures
document.getElementById("fixtures-list").addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-sim-match")) {
        const matchIdx = parseInt(e.target.getAttribute("data-idx"), 10);
        initializeMatchSimulation(matchIdx);
    }
});

// ==========================================
// 8. SIMULATION COMMENTARY GENERATION ENGINE
// ==========================================

/**
 * Pre-calculates events, injuries, and goalscorers before running the ticker playback.
 */
function initializeMatchSimulation(matchIdx) {
    const round = GameState.fixtures[GameState.currentMatchweek];
    const match = round[matchIdx];

    const homeM = GameState.managers.find(m => m.id === match.homeId);
    const awayM = GameState.managers.find(m => m.id === match.awayId);

    // Verify squad eligibility (check for injured/suspended players in starters)
    const homeInvalid = homeM.starters.filter(p => p.status && p.status.remainingWeeks > 0);
    const awayInvalid = awayM.starters.filter(p => p.status && p.status.remainingWeeks > 0);

    if (homeInvalid.length > 0) {
        showToastAlert(`❌ Cannot Simulate! ${homeM.name} has unavailable players in the starters (e.g. ${homeInvalid[0].baseName}). Swap them out first!`);
        return;
    }
    if (awayInvalid.length > 0) {
        showToastAlert(`❌ Cannot Simulate! ${awayM.name} has unavailable players in the starters (e.g. ${awayInvalid[0].baseName}). Swap them out first!`);
        return;
    }

    // Switch screen view elements
    document.getElementById("live-simulation-screen").classList.remove("hidden");
    
    document.getElementById("live-home-name").textContent = homeM.name;
    document.getElementById("live-home-tactics").textContent = `${homeM.tactics.style} (${homeM.tactics.formation})`;
    document.getElementById("live-away-name").textContent = awayM.name;
    document.getElementById("live-away-tactics").textContent = `${awayM.tactics.style} (${awayM.tactics.formation})`;

    document.getElementById("live-home-score").textContent = "0";
    document.getElementById("live-away-score").textContent = "0";
    document.getElementById("live-match-minute").textContent = "0'";
    document.getElementById("live-match-progress").style.width = "0%";
    
    const commentaryFeed = document.getElementById("live-commentary-feed");
    commentaryFeed.innerHTML = `<div class="commentary-event"><span class="commentary-min">0'</span><span class="commentary-txt">Teams are out on the pitch. The referee blows the whistle! Kick-off!</span></div>`;

    // Pre-calculate match events
    precalculateMatchData(match, homeM, awayM);

    // Playback loop
    let currentEventIdx = 0;
    let currentSimMinute = 0;

    GameState.activeSimulatingMatch = {
        match: match,
        simMinute: 0,
        eventIdx: 0,
        homeName: homeM.name,
        awayName: awayM.name
    };

    clearInterval(GameState.simIntervalId);
    
    GameState.simIntervalId = setInterval(() => {
        currentSimMinute += 3; // step 3 minutes per tick
        if (currentSimMinute > 90) {
            finishActiveMatchSimulation();
            return;
        }

        document.getElementById("live-match-minute").textContent = `${currentSimMinute}'`;
        document.getElementById("live-match-progress").style.width = `${(currentSimMinute / 90) * 100}%`;

        // Check if there are any events at this minute
        const events = match.events.filter(ev => ev.minute > currentSimMinute - 3 && ev.minute <= currentSimMinute);
        
        events.forEach(ev => {
            appendCommentaryEvent(ev);
            document.getElementById("live-home-score").textContent = ev.homeScore;
            document.getElementById("live-away-score").textContent = ev.awayScore;
        });

        commentaryFeed.scrollTop = commentaryFeed.scrollHeight;
    }, 300); // 300ms per 3-minute tick
}

/**
 * Append commentary row to DOM list.
 */
function appendCommentaryEvent(ev) {
    const feed = document.getElementById("live-commentary-feed");
    const div = document.createElement("div");
    
    let eventClass = "commentary-event";
    if (ev.type === "goal") eventClass += " goal";
    else if (ev.type === "card") eventClass += " card";
    else if (ev.type === "red-card") eventClass += " red-card";
    else if (ev.type === "injury") eventClass += " injury";

    div.className = eventClass;
    div.innerHTML = `
        <span class="commentary-min">${ev.minute}'</span>
        <span class="commentary-txt">${ev.text}</span>
    `;
    feed.appendChild(div);
}

/**
 * Terminate current playbacks and render absolute scores.
 */
function finishActiveMatchSimulation() {
    clearInterval(GameState.simIntervalId);
    
    const active = GameState.activeSimulatingMatch;
    if (!active) return;

    const match = active.match;
    match.played = true;

    // Output all remaining commentary logs
    const remainingEvents = match.events.filter(ev => ev.minute > active.simMinute);
    remainingEvents.forEach(ev => appendCommentaryEvent(ev));

    // Display final score
    document.getElementById("live-home-score").textContent = match.homeScore;
    document.getElementById("live-away-score").textContent = match.awayScore;
    document.getElementById("live-match-minute").textContent = "90'";
    document.getElementById("live-match-progress").style.width = "100%";

    const feed = document.getElementById("live-commentary-feed");
    const ftDiv = document.createElement("div");
    ftDiv.className = "commentary-event";
    ftDiv.innerHTML = `<span class="commentary-min">90'</span><span class="commentary-txt"><strong>FULL TIME!</strong> Referee blows the whistle. Final score is ${active.homeName} ${match.homeScore} - ${match.awayScore} ${active.awayName}.</span>`;
    feed.appendChild(ftDiv);
    feed.scrollTop = feed.scrollHeight;

    // Save records to Standings table and individual ratings lists
    updateTournamentStatsAfterMatch(match);

    GameState.activeSimulatingMatch = null;
    
    // Refresh fixtures views
    renderMatchdayView();
}

// Skip simulator playback to full time
document.getElementById("btn-skip-match").addEventListener("click", () => {
    finishActiveMatchSimulation();
});

/**
 * Simulate all matches inside matchweek at once.
 */
document.getElementById("btn-auto-solve").addEventListener("click", () => {
    const activeRound = GameState.fixtures[GameState.currentMatchweek];
    
    activeRound.forEach((match, idx) => {
        if (!match.played) {
            const homeM = GameState.managers.find(m => m.id === match.homeId);
            const awayM = GameState.managers.find(m => m.id === match.awayId);

            // Double check squad requirements prior to sim
            const homeInvalid = homeM.starters.filter(p => p.status && p.status.remainingWeeks > 0);
            const awayInvalid = awayM.starters.filter(p => p.status && p.status.remainingWeeks > 0);

            if (homeInvalid.length === 0 && awayInvalid.length === 0) {
                precalculateMatchData(match, homeM, awayM);
                match.played = true;
                updateTournamentStatsAfterMatch(match);
            }
        }
    });

    renderMatchdayView();
    showToastAlert("Simulated all remaining match fixtures for this week!");
});

// ==========================================
// 9. MATCH ENGINE GRAPHIC COMMENTARY GENERATION LOGIC
// ==========================================

/**
 * Calculate tactical modifiers, rating advantages, goal events, card bookings, and injuries.
 */
function precalculateMatchData(match, home, away) {
    match.events = [];
    let homeScore = 0;
    let awayScore = 0;

    const isNoMercy = GameState.config.isNoMercy;

    // 1. Calculate Average Rating Advantages
    const homeRating = home.starters.reduce((acc, p) => acc + p.rating, 0) / 11;
    const awayRating = away.starters.reduce((acc, p) => acc + p.rating, 0) / 11;

    let homeModifier = 1.0 + 0.05; // Home field advantage
    let awayModifier = 1.0;

    homeModifier += (homeRating - awayRating) * 0.015;
    awayModifier += (awayRating - homeRating) * 0.015;

    // 2. Tactics Counter Matrix Analysis
    const homeStyle = home.tactics.style;
    const awayStyle = away.tactics.style;

    if (homeStyle === "Gegenpressing" && awayStyle === "Tiki-Taka") { homeModifier += 0.15; awayModifier -= 0.1; }
    else if (homeStyle === "Tiki-Taka" && awayStyle === "Park the Bus") { homeModifier += 0.15; awayModifier -= 0.1; }
    else if (homeStyle === "Counter-Attack" && awayStyle === "Gegenpressing") { homeModifier += 0.15; awayModifier -= 0.1; }
    else if (homeStyle === "Park the Bus" && awayStyle === "Counter-Attack") { homeModifier += 0.15; awayModifier -= 0.1; }

    // Reverse clashing rules
    if (awayStyle === "Gegenpressing" && homeStyle === "Tiki-Taka") { awayModifier += 0.15; homeModifier -= 0.1; }
    else if (awayStyle === "Tiki-Taka" && homeStyle === "Park the Bus") { awayModifier += 0.15; homeModifier -= 0.1; }
    else if (awayStyle === "Counter-Attack" && homeStyle === "Gegenpressing") { awayModifier += 0.15; homeModifier -= 0.1; }
    else if (awayStyle === "Park the Bus" && homeStyle === "Counter-Attack") { awayModifier += 0.15; homeModifier -= 0.1; }

    // 3. Determine Number of Chance Attacks based on Chaos Levels
    const baseChances = isNoMercy ? 14 : 7;
    const totalChances = baseChances + Math.floor(Math.random() * 5); // randomize

    const chanceMinutes = [];
    while (chanceMinutes.length < totalChances) {
        const min = 1 + Math.floor(Math.random() * 88);
        if (!chanceMinutes.includes(min)) chanceMinutes.push(min);
    }
    chanceMinutes.sort((a,b) => a-b);

    // 4. Run Loop simulating chance events
    chanceMinutes.forEach(minute => {
        // Decide which team is attacking based on probability modifiers
        const homeProb = homeModifier / (homeModifier + awayModifier);
        const isHomeAttacking = Math.random() < homeProb;

        const attackingTeam = isHomeAttacking ? home : away;
        const defendingTeam = isHomeAttacking ? away : home;

        const attackerMod = isHomeAttacking ? homeModifier : awayModifier;
        
        // Randomize Event outcomes
        const eventRoll = Math.random();

        if (eventRoll < 0.35) {
            // GOAL SCORING CHANCE SUCCESS
            const goalscorers = attackingTeam.starters.filter(p => p.pos === "ATT" || p.pos === "MID");
            if (goalscorers.length === 0) return;
            const scorer = goalscorers[Math.floor(Math.random() * goalscorers.length)];

            // Assist roll
            const passers = attackingTeam.starters.filter(p => p.id !== scorer.id);
            const assister = Math.random() < 0.7 && passers.length > 0 ? passers[Math.floor(Math.random() * passers.length)] : null;

            if (isHomeAttacking) homeScore++; else awayScore++;

            const comment = getGoalCommentary(scorer, assister, attackingTeam.name, minute);
            
            match.events.push({
                minute: minute,
                type: "goal",
                text: comment,
                homeScore: homeScore,
                awayScore: awayScore,
                playerId: scorer.id,
                assisterId: assister ? assister.id : null
            });

        } else if (eventRoll < 0.6) {
            // MISSED CHANCE BLOCK / SAVE
            const att = attackingTeam.starters.filter(p => p.pos === "ATT" || p.pos === "MID");
            const defGK = defendingTeam.starters.find(p => p.pos === "GK") || defendingTeam.starters[0];
            const shooter = att[Math.floor(Math.random() * att.length)];
            
            const comment = getMissedCommentary(shooter, defGK, attackingTeam.name, minute);
            match.events.push({
                minute: minute,
                type: "chance",
                text: comment,
                homeScore: homeScore,
                awayScore: awayScore
            });

        } else if (eventRoll < 0.8) {
            // FOUL / BOOKING (YELLOW OR RED)
            const defense = defendingTeam.starters.filter(p => p.pos === "DEF" || p.pos === "MID");
            if (defense.length === 0) return;
            const fouler = defense[Math.floor(Math.random() * defense.length)];

            // Check card severity
            const cardRoll = Math.random();
            const redCardThreshold = isNoMercy ? 0.25 : 0.05; // Straight red probability

            if (cardRoll < redCardThreshold) {
                // Straight RED Card suspension!
                fouler.status = {
                    type: "suspended",
                    remainingWeeks: 1,
                    description: "Straight Red Card"
                };

                const comment = `🟥 <strong>RED CARD!</strong> A reckless studs-up challenge by ${fouler.baseName} (${defendingTeam.name}). The referee shows no mercy! Straight red card!`;
                match.events.push({
                    minute: minute,
                    type: "red-card",
                    text: comment,
                    homeScore: homeScore,
                    awayScore: awayScore
                });
            } else {
                // Yellow Card
                const comment = `🟨 <strong>Yellow Card.</strong> Tactical foul by ${fouler.baseName} (${defendingTeam.name}) to stop a dangerous attack.`;
                match.events.push({
                    minute: minute,
                    type: "card",
                    text: comment,
                    homeScore: homeScore,
                    awayScore: awayScore
                });
            }

        } else {
            // INJURY EVENT OCCURRENCE
            const allPitchPlayers = [...attackingTeam.starters, ...defendingTeam.starters];
            const victim = allPitchPlayers[Math.floor(Math.random() * allPitchPlayers.length)];
            const victimTeam = attackingTeam.starters.includes(victim) ? attackingTeam : defendingTeam;

            // Generate injury details
            const duration = isNoMercy ? 1 + Math.floor(Math.random() * 4) : 1;
            const desc = getRandomInjuryDescription(isNoMercy);

            victim.status = {
                type: "injured",
                remainingWeeks: duration,
                description: `${desc} (${duration}W)`
            };

            const comment = `🏥 <strong>INJURY ALERT!</strong> ${victim.baseName} (${victimTeam.name}) goes down clutching their leg. Described as: <strong>${desc}</strong>! Sidelined for ${duration} matchweeks.`;
            match.events.push({
                minute: minute,
                type: "injury",
                text: comment,
                homeScore: homeScore,
                awayScore: awayScore
            });
        }
    });

    // Save final scores
    match.homeScore = homeScore;
    match.awayScore = awayScore;
}

/**
 * Return randomized brutal or standard injuries names.
 */
function getRandomInjuryDescription(isNoMercy) {
    const standard = ["Bruised Shin", "Tired Calf", "Slight Hamstring Strain", "Sprained Ankle", "Dead Leg"];
    const brutal = ["Fractured Ribs", "Explosive Hamstring Tear", "Dislocated Shoulder", "Shattered Kneecap", "Ruptured Achilles", "Broken Collarbone"];
    
    const pool = isNoMercy ? brutal : standard;
    return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * Insert customized text blocks if stars like Messi, Ronaldo, Neymar are goalscorers.
 */
function getGoalCommentary(scorer, assister, teamName, min) {
    const name = scorer.baseName;
    const assistText = assister ? ` assisted by a brilliant cross from ${assister.baseName}` : "";

    if (name === "Lionel Messi") {
        return `⚽ <strong>GOAL!</strong> Lionel Messi cuts inside from the right, weaves through three defenders, and curls a magical strike into the top corner! Incredible! (${teamName})`;
    } else if (name === "Cristiano Ronaldo") {
        return `⚽ <strong>GOAL!</strong> Cristiano Ronaldo rises above the defense, hangs in the air, and thunderbolts a header into the net! SIIIUUU! (${teamName})`;
    } else if (name === "Neymar") {
        return `⚽ <strong>GOAL!</strong> Neymar dances past the goalkeeper with a quick flick of the ankles and taps it into the empty net. Beautiful flair! (${teamName})`;
    } else if (name === "Zlatan Ibrahimovic") {
        return `⚽ <strong>GOAL!</strong> Zlatan Ibrahimovic launches an acrobatic overhead bicycle kick from 25 yards out! Only Zlatan does this! (${teamName})`;
    } else if (name === "Ronaldinho") {
        return `⚽ <strong>GOAL!</strong> Ronaldinho performs a mesmerizing elastico to beat his marker, then dinks the keeper with absolute ease! (${teamName})`;
    } else if (name === "Zinedine Zidane") {
        return `⚽ <strong>GOAL!</strong> Zinedine Zidane strikes a majestic first-time volley from the edge of the penalty box! Majestic! (${teamName})`;
    }

    // Default template goals
    const templates = [
        `⚽ <strong>GOAL!</strong> ${name} finishes cleanly into the bottom corner${assistText}! (${teamName})`,
        `⚽ <strong>GOAL!</strong> A powerful rocket strike by ${name} from outside the box leaves the goalkeeper helpless${assistText}! (${teamName})`,
        `⚽ <strong>GOAL!</strong> ${name} taps it in from close range after a rebound from the post${assistText}! (${teamName})`
    ];

    return templates[Math.floor(Math.random() * templates.length)];
}

/**
 * Custom commentary for missed chances.
 */
function getMissedCommentary(shooter, keeper, teamName, min) {
    const name = shooter.baseName;
    const gkName = keeper.baseName;

    if (name === "Lionel Messi") {
        return `🧤 <strong>Chance!</strong> Lionel Messi tries a delicate chip, but ${gkName} makes a acrobatic fingertip save!`;
    } else if (name === "Cristiano Ronaldo") {
        return `🧤 <strong>Chance!</strong> Cristiano Ronaldo fires a trademark knuckleball free-kick, but it hits the crossbar!`;
    }

    const templates = [
        `❌ <strong>Miss!</strong> ${name} (${teamName}) shoots from distance but the ball flies wide.`,
        `🧤 <strong>Saved!</strong> Great save by ${gkName}! He blocks a fierce shot from ${name}.`,
        `❌ <strong>Chance!</strong> ${name} goes one-on-one but chips it over the crossbar.`
    ];
    return templates[Math.floor(Math.random() * templates.length)];
}

// ==========================================
// 10. STATISTICS HUB & RECALCULATE LEAGUE STANDINGS
// ==========================================

/**
 * Aggregates match logs and recalculates standings table values.
 */
function updateTournamentStatsAfterMatch(match) {
    const homeId = match.homeId;
    const awayId = match.awayId;
    const hs = match.homeScore;
    const as = match.awayScore;

    // Update matches played
    GameState.standings[homeId].pld++;
    GameState.standings[awayId].pld++;

    // Goals For and Against
    GameState.standings[homeId].gf += hs;
    GameState.standings[homeId].ga += as;
    GameState.standings[awayId].gf += as;
    GameState.standings[awayId].ga += hs;

    // Goal Differences
    GameState.standings[homeId].gd = GameState.standings[homeId].gf - GameState.standings[homeId].ga;
    GameState.standings[awayId].gd = GameState.standings[awayId].gf - GameState.standings[awayId].ga;

    // Wins, Draws, Losses, Points
    if (hs > as) {
        GameState.standings[homeId].w++;
        GameState.standings[homeId].pts += 3;
        GameState.standings[awayId].l++;
    } else if (hs < as) {
        GameState.standings[awayId].w++;
        GameState.standings[awayId].pts += 3;
        GameState.standings[homeId].l++;
    } else {
        GameState.standings[homeId].d++;
        GameState.standings[homeId].pts += 1;
        GameState.standings[awayId].d++;
        GameState.standings[awayId].pts += 1;
    }

    // Individual goalscorers and assisters statistics
    const homeManager = GameState.managers.find(m => m.id === homeId);
    const awayManager = GameState.managers.find(m => m.id === awayId);

    // Track ratings to designate Man of the Match (MOTM)
    let playersPerformance = []; // list of { id, ratingModifier }

    match.events.forEach(ev => {
        if (ev.type === "goal") {
            // Goalscorer point
            incrementPlayerStat(ev.playerId, "goals", homeManager, awayManager);
            playersPerformance.push({ id: ev.playerId, pts: 4 });

            if (ev.assisterId) {
                // Assister point
                incrementPlayerStat(ev.assisterId, "assists", homeManager, awayManager);
                playersPerformance.push({ id: ev.assisterId, pts: 2 });
            }
        }
    });

    // Designate MOTM: default to highest rated starter of winning team or just randomize
    let motmId = null;
    if (playersPerformance.length > 0) {
        // Find player with highest event performance
        const tallies = {};
        playersPerformance.forEach(p => {
            tallies[p.id] = (tallies[p.id] || 0) + p.pts;
        });

        let max = -1;
        for (let pid in tallies) {
            if (tallies[pid] > max) {
                max = tallies[pid];
                motmId = pid;
            }
        }
    }

    if (!motmId) {
        // Fallback to highest rated starting player of winning team or home team if draw
        const winningTeam = hs > as ? homeManager : (as > hs ? awayManager : homeManager);
        motmId = winningTeam.starters.sort((a,b) => b.rating - a.rating)[0].id;
    }

    incrementPlayerStat(motmId, "motm", homeManager, awayManager);
}

/**
 * Increment statistic count helper.
 */
function incrementPlayerStat(playerId, statKey, homeM, awayM) {
    if (!GameState.playerStats[playerId]) {
        // Find player details in roster
        let playerObj = null;
        let managerName = "";

        const allManagers = [homeM, awayM];
        allManagers.forEach(m => {
            const found = m.roster.find(p => p.id === playerId);
            if (found) {
                playerObj = found;
                managerName = m.name;
            }
        });

        if (!playerObj) return; // safety

        GameState.playerStats[playerId] = {
            id: playerId,
            baseName: playerObj.baseName,
            name: playerObj.name,
            club: playerObj.era,
            managerName: managerName,
            goals: 0,
            assists: 0,
            motm: 0
        };
    }

    GameState.playerStats[playerId][statKey]++;
}

/**
 * Render standings league table and top individual leaderboards.
 */
function renderStatsView() {
    const standingsBody = document.getElementById("standings-body");
    standingsBody.innerHTML = "";

    // Sort standings: Points > Goal Difference > Goals For
    const standingsRows = GameState.managers.map(m => {
        const stats = GameState.standings[m.id];
        return {
            managerId: m.id,
            name: m.name,
            ...stats
        };
    });

    standingsRows.sort((a, b) => {
        if (b.pts !== a.pts) return b.pts - a.pts;
        if (b.gd !== a.gd) return b.gd - a.gd;
        return b.gf - a.gf;
    });

    standingsRows.forEach((row, idx) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${idx + 1}</strong></td>
            <td><strong>${row.name}</strong></td>
            <td class="text-center">${row.pld}</td>
            <td class="text-center">${row.w}</td>
            <td class="text-center">${row.d}</td>
            <td class="text-center">${row.l}</td>
            <td class="text-center">${row.gf}</td>
            <td class="text-center">${row.ga}</td>
            <td class="text-center">${row.gd}</td>
            <td class="text-center"><strong>${row.pts}</strong></td>
        `;
        standingsBody.appendChild(tr);
    });

    // Draw Leaderboards
    renderIndividualLeaderboards();
}

/**
 * Render lists of top 5 scorers, creators, and MVP players.
 */
function renderIndividualLeaderboards() {
    const goalsList = document.getElementById("leaderboard-goals");
    const assistsList = document.getElementById("leaderboard-assists");
    const mvpList = document.getElementById("leaderboard-mvp");

    goalsList.innerHTML = "";
    assistsList.innerHTML = "";
    mvpList.innerHTML = "";

    const allStats = Object.values(GameState.playerStats);

    // 1. Golden Boot (Goals)
    const topGoals = [...allStats].filter(p => p.goals > 0).sort((a,b) => b.goals - a.goals || b.goals - a.goals).slice(0, 5);
    populateLeaderboardDOM(goalsList, topGoals, "goals", "Goals");

    // 2. Playmaker Award (Assists)
    const topAssists = [...allStats].filter(p => p.assists > 0).sort((a,b) => b.assists - a.assists).slice(0, 5);
    populateLeaderboardDOM(assistsList, topAssists, "assists", "Assists");

    // 3. League MVP (MOTM awards)
    const topMVP = [...allStats].filter(p => p.motm > 0).sort((a,b) => b.motm - a.motm).slice(0, 5);
    populateLeaderboardDOM(mvpList, topMVP, "motm", "MOTM");
}

/**
 * Populate list helper.
 */
function populateLeaderboardDOM(container, data, key, label) {
    if (data.length === 0) {
        container.innerHTML = `<li class="text-muted text-center py-2">No stats recorded yet.</li>`;
        return;
    }

    data.forEach((p, idx) => {
        const li = document.createElement("li");
        li.className = "leaderboard-item";
        li.innerHTML = `
            <div class="leaderboard-player-info">
                <span class="leaderboard-rank">#${idx + 1}</span>
                <div>
                    <span class="leaderboard-player-name">${p.baseName}</span>
                    <span class="leaderboard-player-sub">${p.club} — [${p.managerName}]</span>
                </div>
            </div>
            <span class="leaderboard-stat-val">${p[key]} ${label}</span>
        `;
        container.appendChild(li);
    });
}

// ==========================================
// 11. GENERAL UTILITY UTILS
// ==========================================

/**
 * Display toast popup alerts that slide in and auto fade out.
 */
function showToastAlert(msg) {
    const toast = document.getElementById("notification-toast");
    toast.textContent = msg;
    toast.classList.remove("hidden");

    // Clear previous timeouts if click quickly
    if (window.toastTimeout) {
        clearTimeout(window.toastTimeout);
    }

    window.toastTimeout = setTimeout(() => {
        toast.classList.add("hidden");
    }, 4000);
}

// Bind Navigation Bar tabs to toggle stats & fixtures freely during match weeks
document.getElementById("nav-setup").addEventListener("click", () => switchPhase("setup"));
document.getElementById("nav-draft").addEventListener("click", () => switchPhase("draft"));
document.getElementById("nav-tactics").addEventListener("click", () => switchPhase("tactics"));
document.getElementById("nav-matchday").addEventListener("click", () => switchPhase("matchday"));
document.getElementById("nav-stats").addEventListener("click", () => switchPhase("stats"));

// ==========================================
// 12. INITIALIZATION ON PAGE LOAD
// ==========================================
window.addEventListener("DOMContentLoaded", () => {
    // Initial Render of Configuration Screen
    switchPhase("setup");
});
