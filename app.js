const STORAGE_KEY = 'sm-math-progress-v1';

const skillInfo = [
  { id: 'addition', icon: '+', color: '#7658e8', tint: '#f0edff', title: { en: 'Addition', sv: 'Addition', ar: 'الجمع' }, description: { en: 'Add it all up, one step at a time.', sv: 'Lägg ihop allt, ett steg i taget.', ar: 'اجمع الأعداد خطوة بخطوة.' } },
  { id: 'subtraction', icon: '−', color: '#2ca982', tint: '#e5f7ef', title: { en: 'Subtraction', sv: 'Subtraktion', ar: 'الطرح' }, description: { en: 'Take away the mystery of minus.', sv: 'Gör minus enkelt och tydligt.', ar: 'اكتشف سهولة عملية الطرح.' } },
  { id: 'multiplication', icon: '×', color: '#e3a23d', tint: '#fff5df', title: { en: 'Multiplication', sv: 'Multiplikation', ar: 'الضرب' }, description: { en: 'Learn your times tables and beyond.', sv: 'Lär dig gångertabellerna och mer.', ar: 'تعلّم جداول الضرب وأكثر.' } },
  { id: 'division', icon: '÷', color: '#449bd4', tint: '#e8f4fc', title: { en: 'Division', sv: 'Division', ar: 'القسمة' }, description: { en: 'Share fairly and find the answer.', sv: 'Dela rättvist och hitta svaret.', ar: 'اقسم بالتساوي واكتشف الناتج.' } },
  { id: 'longDivision', icon: '⟌', color: '#db718e', tint: '#fff0f3', title: { en: 'Long division', sv: 'Lång division', ar: 'القسمة المطوّلة' }, description: { en: 'Break big divisions into little steps.', sv: 'Dela upp stora tal i små steg.', ar: 'قسّم المسائل الكبيرة إلى خطوات.' } },
  { id: 'fractions', icon: '½', color: '#8a72da', tint: '#f0edff', title: { en: 'Fractions', sv: 'Bråk', ar: 'الكسور' }, description: { en: 'Make sense of parts and wholes.', sv: 'Förstå delar och helheter.', ar: 'افهم الأجزاء والكل.' } },
  { id: 'wordProblems', icon: '↗', color: '#2997a3', tint: '#e5f6f5', title: { en: 'Word problems', sv: 'Textuppgifter', ar: 'المسائل الكلامية' }, description: { en: 'Put math to work in everyday life.', sv: 'Använd matematik i vardagen.', ar: 'استخدم الرياضيات في الحياة اليومية.' } },
  { id: 'distance', icon: '⌁', color: '#5c91d4', tint: '#eaf2ff', title: { en: 'Distance & speed', sv: 'Sträcka och hastighet', ar: 'المسافة والسرعة' }, description: { en: 'Explore how far, how fast, and how long.', sv: 'Utforska hur långt, snabbt och länge.', ar: 'اكتشف المسافة والسرعة والزمن.' } },
  { id: 'volume', icon: '⬡', color: '#d88747', tint: '#fff1e5', title: { en: 'Shapes & volume', sv: 'Former och volym', ar: 'الأشكال والحجم' }, description: { en: 'Discover shapes, space, and volume.', sv: 'Upptäck former, yta och volym.', ar: 'اكتشف الأشكال والمساحة والحجم.' } }
];

const translations = {
  en: {
    workspace: 'WORKSPACE', home: 'Home', practice: 'Practice', games: 'Math games', progress: 'My progress', settings: 'Settings', personal: 'PERSONAL',
    streak: 'Your streak', day: 'day', days: 'days', streak_message: 'Keep it going! A little practice every day adds up.', math_explorer: 'Math explorer',
    learning_space: 'Learning space', your_learning_journey: 'YOUR LEARNING JOURNEY', welcome_back: 'Welcome back', welcome_subtitle: 'Ready to make today a little more brilliant?',
    level: 'Level', daily_challenge: 'YOUR DAILY CHALLENGE', hero_title: 'Small steps.<br>Big brain energy.', hero_description: 'A few minutes of math today gets you one step closer to champion.',
    start_challenge: "Start today's challenge", today: 'today', total_points: 'TOTAL POINTS', stars_earned: 'STARS EARNED', problems_solved: 'PROBLEMS SOLVED', day_streak: 'DAY STREAK',
    pick_up_where: 'PICK UP WHERE YOU LEFT OFF', your_learning_path: 'Your learning path', see_all_skills: 'See all skills', next_milestone: 'NEXT MILESTONE', champion_status: 'Champion status',
    champion_description: 'Earn points as you learn and unlock your Champion title.', math_moment: 'MATH MOMENT', tip_title: 'A little trick for you',
    champion_title_earned: 'Champion title unlocked!',
    accent_color: 'Accent color', reference_library: 'REFERENCE LIBRARY', times_tables: 'Multiplication tables', table_label: 'Table of {number}',
    times_tables_intro: 'Keep every multiplication table close at hand.', show_tables: 'View all tables', hide_tables: 'Hide tables',
    open_workpad: 'Use in-app workpad', share_to_notes: 'Send problem to Notes',
    notes_share_help: 'On phones and tablets, choose a Notes app from the share menu.',
    notes_share_unavailable: 'Sharing is unavailable here. Use the in-app workpad, or copy the problem into Notes manually.',
    notes_share_failed: 'Could not open the share menu. Try the in-app workpad instead.',
    notes_copy_failed: 'Could not copy the problem. Try the in-app workpad instead.',
    problem_copied: 'Problem copied. Open Notes and paste it into a new note.',
    visualize_fraction: 'Visualize this fraction', explore_shape: 'Explore the shape',
    distance_visual_title: 'Trip at a glance', distance_total_label: 'Total distance', distance_time_label: 'Total time', distance_distance_unit: 'km', distance_hour_unit: 'h',
    distance_route_aria: 'The route is split into {time} equal one-hour sections; the distance for each section is unknown.',
    distance_visual_caption: 'Each equal section represents one hour. The distance traveled in one hour is the average speed.',
    long_division_workpad: 'Long division workpad', workpad_tip: 'Write with your finger, mouse, or stylus.', clear_work: 'Clear',
    difficulty_easy: 'EASY', difficulty_medium: 'MEDIUM', difficulty_hard: 'HARD',
    visual_learning: 'VISUAL LEARNING', fraction_visualizer_title: 'See the fraction', got_it: 'Got it',
    fraction_explanation_template: 'First, {total} ÷ {denominator} = {perGroup} in each group. Then {numerator} groups × {perGroup} = {answer}.',
    shape_explorer_title: 'Explore area and volume', cross_section_layer: 'Cross-section layer', drag_to_remove: 'Drop a square here to remove it',
    shape_layer_status: 'Layer {current} of {total} selected. All layers share this cross-section.',
    cross_section_area: 'Cross-section area', number_of_layers: 'Layers', current_volume: 'Current volume', shape_hint_button: 'Show a hint',
    reset_shape: 'Reset shape', shape_area_units: '{count} cm²', shape_volume_units: '{count} cm³',
    shape_hint_text: 'Area is width × height. Volume is the total number of unit squares across all layers. Tap a square to add or remove it; drag one square onto another to move it, or into the tray to remove it.',
    tip_description: 'Multiplying by 9? Multiply by 10, then take away one group.', practice_intro: 'Choose a skill and build your confidence, one question at a time.',
    play_learn: 'PLAY & LEARN', games_intro: 'Mix up your skills, beat your best, and have a little fun.',
    progress_intro: "Every problem you solve is a step forward. Look how far you've come!", skill_breakdown: 'SKILL BREAKDOWN', make_it_yours: 'MAKE IT YOURS',
    settings_intro: 'Set up SM-MATH just the way you like it.', your_profile: 'Your profile', profile_description: 'A few details to make your learning space yours.',
    profile_picture: 'Profile picture', upload_picture: 'Upload a picture from your device', upload: 'Upload', your_name: 'Your name',
    starting_level: 'Starting level', save_changes: 'Save changes', appearance: 'Appearance', appearance_description: 'Choose how SM-MATH looks on this device.',
    light_mode: 'Light mode', dark_mode: 'Dark mode', language: 'Language', language_description: 'Pick the language you want to learn in.',
    local_note: 'Your progress and settings are saved locally on this device.', footer_note: 'A brighter way to build your math skills.',
    check_answer: 'Check answer', need_a_hint: 'Need a hint?', earn_up_to: 'Earn up to', welcome_name: 'What should we call you?', time_left: 'TIME', time_up: 'Time is up! Great effort.', close: 'Close',
    first_visit: 'Welcome to SM-MATH! Choose a starting level to personalize your learning.', saved: 'Your profile is saved!', correct: 'Brilliant! That’s right. +25 XP', incorrect: 'Not quite — give it another try!', hint: 'Hint',
    quiz_title: "Let's warm up!", next_question: 'Next question', finish: 'Finish', quiz_complete: 'Fantastic work!', completed_message: 'You finished this set. Your progress has been saved.',
    champion_unlocked: 'Champion title unlocked! You are a true math champion!', profile_required: 'Add your name in Settings to personalize your profile.',
    game_quick: 'Quick-fire', game_quick_desc: 'How many can you solve before the timer runs out?', game_mix: 'Skill mixer', game_mix_desc: 'A little bit of everything in one fun challenge.',
    game_story: 'Math quest', game_story_desc: 'Solve real-life puzzles about speed, shapes, and more.',
    game_fraction: 'Fraction Frenzy', game_fraction_desc: 'Race through fraction questions before the clock runs out.',
    game_speed: 'Speed Sprint', game_speed_desc: 'Solve distance, time, and speed questions against the clock.',
    game_volume: 'Volume Builder', game_volume_desc: 'Explore shapes and calculate volume in five challenges.',
    game_tetris: 'Math Tetris', game_tetris_desc: 'Stack falling blocks and solve equations to clear rows.',
    game_balloon: 'Balloon Pop Math', game_balloon_desc: 'Pop the rising balloon that carries the right answer.',
    game_duck: 'Math Duck Hunt', game_duck_desc: 'Tap the moving duck with the right answer.',
    game_tennis: 'Table Tennis Math', game_tennis_desc: 'Return the ball by tapping the answer on your side of the table.',
    game_fish: 'Fish Math', game_fish_desc: 'Find and tap the swimming fish that carries the right answer.',
    game_tictactoe: 'Math Tic-Tac-Toe', game_tictactoe_desc: 'Solve a problem to claim a square and beat the computer.',
    game_memory: 'Math Picture Memory', game_memory_desc: 'Solve a problem, then find matching picture pairs.',
    game_brickbreaker: 'Math Brick Breaker', game_brickbreaker_desc: 'Solve equations to launch multi-ball and clear the brick wall.',
    tetris_eyebrow: 'MATH ARCADE', tetris_board_aria: 'Tetris playfield', tetris_answer_aria: 'Your math answer', tetris_controls: 'Game controls',
    tetris_score: 'Score', tetris_lines: 'Lines', tetris_level: 'Level', tetris_best: 'Best',
    tetris_math_challenge: 'Solve to clear a row', tetris_check: 'Check', tetris_hint_button: 'Hint',
    tetris_pause: 'Pause', tetris_resume: 'Resume', tetris_restart: 'Restart', tetris_paused: 'Paused',
    tetris_game_over: 'Game over!', tetris_over_message: 'Your blocks reached the top. Try again!',
    tetris_correct: 'Correct! Math blast cleared a row (+40 points).', tetris_correct_no_row: 'Correct! +40 points. Keep building for a row blast.', tetris_incorrect: 'Not quite — try again!', tetris_enter_answer: 'Enter an answer first.',
    math_hint_add: 'Start with {a} and count on {b}.', math_hint_sub: 'Find the difference between {a} and {b}.',
    math_hint_mul: 'Think of {a} groups of {b}.', math_hint_div: 'How many groups of {b} fit into {a}?',
    tetris_instructions: 'Move and rotate falling blocks. Solve each equation to blast away the lowest row.',
    tetris_key_help: 'Arrow keys move · ↑ rotates · Space drops · P pauses',
    tetris_rotate: 'Rotate block', tetris_left: 'Move left', tetris_down: 'Move down', tetris_right: 'Move right', tetris_drop: 'Drop block',
    arcade_eyebrow: 'MATH ARCADE', arcade_score: 'Score', arcade_time: 'Time', arcade_best: 'Best',
    arcade_question_aria: 'Math question', arcade_choices_aria: 'Choose an answer', arcade_canvas_balloon: 'Tap the balloon with the correct answer.',
    arcade_canvas_duck: 'Tap the duck carrying the correct answer.', arcade_instruction_balloon: 'Work out the equation, then pop the matching balloon as it floats by.',
    arcade_instruction_duck: 'Work out the equation, then tap the duck carrying that answer.',
    arcade_canvas_tennis: 'Tap the table-tennis ball showing the correct answer.',
    arcade_canvas_fish: 'Tap the swimming fish showing the correct answer.',
    arcade_instruction_tennis: 'Solve the equation, then return the ball by tapping the matching answer on the table.',
    arcade_instruction_fish: 'Solve the equation, then tap the fish carrying that answer.',
    arcade_canvas_tictactoe: 'Tic-Tac-Toe board. Solve a math question to choose an empty square.',
    arcade_canvas_memory: 'Picture memory cards. Solve a math question to flip two cards.',
    arcade_canvas_brickbreaker: 'Brick Breaker playfield. Move the paddle and solve equations to launch balls.',
    arcade_instruction_tictactoe: 'Answer each math question to place an X. The computer places O after your turn.',
    arcade_instruction_memory: 'Answer the equation, then flip two cards to find matching pictures.',
    arcade_instruction_brickbreaker: 'Solve each equation to launch three balls. Move the paddle with touch or the arrow keys.',
    arcade_controls_tictactoe: 'Solve the question, then tap or focus an empty square to place your X.',
    arcade_controls_memory: 'Solve the question, then tap two cards. Match every pair of pictures.',
    arcade_controls_brickbreaker: 'Move the paddle with touch or ← →. Solve the equation to launch three balls.',
    ttt_solve_first: 'Solve the question to unlock your next move.',
    ttt_pick_square: 'Correct! Choose an empty square.',
    ttt_win: 'Three in a row! You win!',
    ttt_draw: 'It is a draw!',
    ttt_loss: 'The computer got three in a row.',
    ttt_cell_empty: 'Square {number}, empty',
    ttt_cell_mark: 'Square {number}, {mark}',
    memory_card_hidden: 'Hidden picture card {number}',
    memory_card_revealed: 'Picture card {number}: {picture}',
    memory_match: 'A match! +20 points.',
    memory_miss: 'Not a match. Try to remember the pictures.',
    memory_complete: 'You found every picture pair!',
    memory_solve_first: 'Solve the question to unlock two cards.',
    memory_pick_cards: 'Correct! Pick two picture cards.',
    brick_solve_launch: 'Solve the equation to launch three balls.',
    brick_launched: 'Correct! Multi-ball launched!',
    brick_win: 'Brick wall cleared!',
    arcade_solve_label: 'Find the answer', arcade_correct: 'Correct! +10 points!', arcade_wrong: 'Not that one — try another target.',
    arcade_hint: 'Hint', arcade_pause: 'Pause', arcade_resume: 'Resume', arcade_restart: 'Restart',
    arcade_paused: 'Paused', arcade_game_over: 'Time is up!', arcade_final_score: 'You scored {score} points. Play again?',
    arcade_controls_help: 'Tap a target or choose an answer below. Press 1–4 to answer, P to pause.',
    play_now: 'Play now', best_score: 'BEST',
    solved: 'solved', points: 'points', accuracy: 'Accuracy', title_explorer: 'Math explorer', title_champion: 'Champion',
    level_1: 'Getting started', level_2: 'Finding my flow', level_3: 'Ready for a challenge', level_4: 'Math whiz',
    first_steps: 'YOUR FIRST STEPS', onboarding_title: "Math is a journey. Let's find your starting point.", onboarding_description: 'How are you feeling about math right now?',
    level_1_description: "I'm still learning the basics", level_2_description: "I know some things, let's practice", level_3_description: 'Give me something to think about', level_4_description: "I'm ready for the tricky stuff", lets_go: "Let's get started",
    q_add_hint: 'Try counting on from the bigger number.', q_sub_hint: 'Start with the first number and count backwards.', q_mul_hint: 'Think of this as equal groups.', q_div_hint: 'How many groups of this size fit into the total?',
    q_long_hint: 'Divide one digit at a time, from left to right.', q_fraction_hint: 'Look at how many equal parts are shaded.', q_word_hint: 'Choose the operation that fits the story.', q_distance_hint: 'Speed × time gives you the distance.', q_volume_hint: 'Multiply the length, width, and height.',
    fraction_prompt: 'What is {numerator}/{denominator} of {total}?', long_prompt: 'Use long division: {dividend} ÷ {divisor} = ?', long_hint_template: '{divisor} goes into {prefix} {times} time(s), with {remainder} left. Bring down {nextDigit} to make {next}; divide again.', long_hint_final: '{divisor} goes into {prefix} {times} times. Subtract {product}; the remainder is {remainder}.',
    word_easy_pack: 'A pack has {units} pencils. How many pencils are in {count} packs?',
    word_easy_fruit: 'There are {first} apples and {second} pears. How many fruits are there?',
    word_easy_share: 'Share {total} cookies equally among {groups} friends. How many does each friend get?',
    word_medium_change: 'A ticket costs {price} coins. You buy {count} and pay with {paid}. How much change do you get?',
    word_medium_baker: 'A baker makes {perTray} rolls on each of {trays} trays and sells {sold}. How many rolls remain?',
    word_medium_trip: 'A {distance} km trip is split into {stages} equal stages. How long is each stage (km)?',
    word_hard_school: 'A school packs {perBox} notebooks in each of {boxes} boxes, with {extra} left loose. How many notebooks total?',
    word_hard_team: 'A club shares {total} points equally among {teams} teams. Each team spends {spent}. How many points remain per team?',
    word_hard_theater: 'A theater has {rows} rows with {seats} seats each. {reserved} seats are reserved. How many seats are left?',
    distance_prompt: 'A cyclist rides {distance} km in {time} hours. What is the average speed (km/h)?',
    distance_formula: '{distance} km ÷ {time} h = ? km/h',
    volume_prompt: 'A box is {length} cm × {width} cm × {height} cm. What is its volume (cm³)?',
    daily_complete: 'Daily challenge complete — amazing work!', game_started: 'Game started! Keep solving to beat your best.',
  },
  sv: {
    workspace: 'ARBETSPLATS', home: 'Hem', practice: 'Öva', games: 'Mattespel', progress: 'Mina framsteg', settings: 'Inställningar', personal: 'PERSONLIGT',
    streak: 'Din svit', day: 'dag', days: 'dagar', streak_message: 'Fortsätt så! Lite övning varje dag gör skillnad.', math_explorer: 'Matteutforskare',
    learning_space: 'Lärmiljö', your_learning_journey: 'DIN LÄRERESA', welcome_back: 'Välkommen tillbaka', welcome_subtitle: 'Redo att göra dagen lite mer lysande?',
    level: 'Nivå', daily_challenge: 'DAGENS UTMANING', hero_title: 'Små steg.<br>Stor hjärnkraft.', hero_description: 'Några minuters matte idag tar dig ett steg närmare mästartiteln.',
    start_challenge: 'Starta dagens utmaning', today: 'idag', total_points: 'TOTALA POÄNG', stars_earned: 'INTJÄNADE STJÄRNOR', problems_solved: 'LÖSTA TAL', day_streak: 'DAGAR I RAD',
    pick_up_where: 'FORTSÄTT DÄR DU SLUTADE', your_learning_path: 'Din lärstig', see_all_skills: 'Visa alla färdigheter', next_milestone: 'NÄSTA MÅL', champion_status: 'Mästarstatus',
    champion_description: 'Samla poäng medan du lär dig och lås upp titeln Mästare.', math_moment: 'MATTESTUND', tip_title: 'Ett litet knep',
    champion_title_earned: 'Mästartiteln är upplåst!',
    accent_color: 'Accentfärg', reference_library: 'REFERENSBIBLIOTEK', times_tables: 'Multiplikationstabeller', table_label: '{number}:ans tabell',
    times_tables_intro: 'Ha alla multiplikationstabeller nära till hands.', show_tables: 'Visa alla tabeller', hide_tables: 'Dölj tabeller',
    open_workpad: 'Använd arbetsytan i appen', share_to_notes: 'Skicka uppgiften till Anteckningar',
    notes_share_help: 'På telefoner och surfplattor väljer du en anteckningsapp i delningsmenyn.',
    notes_share_unavailable: 'Delning är inte tillgänglig här. Använd arbetsytan i appen eller kopiera uppgiften till Anteckningar manuellt.',
    notes_share_failed: 'Det gick inte att öppna delningsmenyn. Prova arbetsytan i appen i stället.',
    notes_copy_failed: 'Det gick inte att kopiera uppgiften. Prova arbetsytan i appen i stället.',
    problem_copied: 'Uppgiften har kopierats. Öppna Anteckningar och klistra in den i en ny anteckning.',
    visualize_fraction: 'Visa bråket visuellt', explore_shape: 'Utforska formen',
    distance_visual_title: 'Resan i korthet', distance_total_label: 'Total sträcka', distance_time_label: 'Total tid', distance_distance_unit: 'km', distance_hour_unit: 'h',
    distance_route_aria: 'Resan är uppdelad i {time} lika långa entimmesdelar; sträckan i varje del är okänd.',
    distance_visual_caption: 'Varje lika stor del motsvarar en timme. Sträckan du färdas på en timme är medelhastigheten.',
    long_division_workpad: 'Arbetsyta för lång division', workpad_tip: 'Skriv med fingret, musen eller en penna.', clear_work: 'Rensa',
    difficulty_easy: 'LÄTT', difficulty_medium: 'MEDEL', difficulty_hard: 'SVÅR',
    visual_learning: 'VISUELLT LÄRANDE', fraction_visualizer_title: 'Se bråket', got_it: 'Jag förstår',
    fraction_explanation_template: 'Först: {total} ÷ {denominator} = {perGroup} i varje grupp. Sedan: {numerator} grupper × {perGroup} = {answer}.',
    shape_explorer_title: 'Utforska area och volym', cross_section_layer: 'Tvärsnittslager', drag_to_remove: 'Släpp en ruta här för att ta bort den',
    shape_layer_status: 'Lager {current} av {total} markerat. Alla lager har samma tvärsnitt.',
    cross_section_area: 'Tvärsnittsarea', number_of_layers: 'Lager', current_volume: 'Nuvarande volym', shape_hint_button: 'Visa en ledtråd',
    reset_shape: 'Återställ formen', shape_area_units: '{count} cm²', shape_volume_units: '{count} cm³',
    shape_hint_text: 'Arean är bredd × höjd. Volymen är antalet enhetsrutor i alla lager. Tryck på en ruta för att lägga till eller ta bort den; dra en ruta till en annan för att flytta den eller till brickan för att ta bort den.',
    tip_description: 'Multiplicera med 9? Multiplicera med 10 och ta sedan bort en grupp.', practice_intro: 'Välj en färdighet och bygg självförtroende, en fråga i taget.',
    play_learn: 'SPELA & LÄR', games_intro: 'Blanda färdigheter, slå ditt rekord och ha kul.',
    progress_intro: 'Varje tal du löser är ett steg framåt. Se hur långt du har kommit!', skill_breakdown: 'FÄRDIGHETER', make_it_yours: 'GÖR DET TILL DITT',
    settings_intro: 'Anpassa SM-MATH precis som du vill ha det.', your_profile: 'Din profil', profile_description: 'Några detaljer gör din lärmiljö personlig.',
    profile_picture: 'Profilbild', upload_picture: 'Ladda upp en bild från din enhet', upload: 'Ladda upp', your_name: 'Ditt namn',
    starting_level: 'Startnivå', save_changes: 'Spara ändringar', appearance: 'Utseende', appearance_description: 'Välj hur SM-MATH ska se ut på den här enheten.',
    light_mode: 'Ljust läge', dark_mode: 'Mörkt läge', language: 'Språk', language_description: 'Välj språket du vill lära dig på.',
    local_note: 'Dina framsteg och inställningar sparas lokalt på den här enheten.', footer_note: 'Ett ljusare sätt att utveckla dina mattekunskaper.',
    check_answer: 'Kontrollera svaret', need_a_hint: 'Behöver du en ledtråd?', earn_up_to: 'Tjäna upp till', welcome_name: 'Vad ska vi kalla dig?', time_left: 'TID', time_up: 'Tiden är ute! Bra kämpat.', close: 'Stäng',
    first_visit: 'Välkommen till SM-MATH! Välj en startnivå för att anpassa lärandet.', saved: 'Din profil har sparats!', correct: 'Strålande! Helt rätt. +25 XP', incorrect: 'Inte riktigt — försök igen!', hint: 'Ledtråd',
    quiz_title: 'Dags att värma upp!', next_question: 'Nästa fråga', finish: 'Avsluta', quiz_complete: 'Fantastiskt jobbat!', completed_message: 'Du är klar med omgången. Dina framsteg har sparats.',
    champion_unlocked: 'Du har låst upp mästartiteln! Vilken mattestjärna!', profile_required: 'Lägg till ditt namn i inställningarna för en personlig profil.',
    game_quick: 'Snabbrunda', game_quick_desc: 'Hur många tal hinner du lösa innan tiden går ut?', game_mix: 'Färdighetsmix', game_mix_desc: 'Lite av allt i en rolig utmaning.',
    game_story: 'Matteäventyr', game_story_desc: 'Lös kluriga vardagsproblem om fart, former och mer.',
    game_fraction: 'Bråkjakten', game_fraction_desc: 'Lös bråktal innan tiden tar slut.',
    game_speed: 'Hastighetsjakten', game_speed_desc: 'Träna på sträcka, tid och hastighet mot klockan.',
    game_volume: 'Volymbyggaren', game_volume_desc: 'Utforska former och räkna ut deras volym i fem utmaningar.',
    game_tetris: 'Matte-Tetris', game_tetris_desc: 'Stapla fallande block och lös tal för att rensa rader.',
    game_balloon: 'Ballongmatte', game_balloon_desc: 'Smäll ballongen med rätt svar när den stiger.',
    game_duck: 'Mattejakt på ankor', game_duck_desc: 'Tryck på den rörliga ankan med rätt svar.',
    game_tennis: 'Mattetennis', game_tennis_desc: 'Returnera bollen genom att trycka på rätt svar på bordet.',
    game_fish: 'Fiskmatte', game_fish_desc: 'Hitta och tryck på fisken som visar rätt svar.',
    game_tictactoe: 'Matteluffarschack', game_tictactoe_desc: 'Lös en uppgift, välj en ruta och försök besegra datorn.',
    game_memory: 'Matteminne med bilder', game_memory_desc: 'Lös en uppgift och hitta sedan matchande bildpar.',
    game_brickbreaker: 'Matte-arkanoid', game_brickbreaker_desc: 'Lös tal för att starta flera bollar och slå sönder tegelväggen.',
    tetris_eyebrow: 'MATTEARKAD', tetris_board_aria: 'Tetris-spelplan', tetris_answer_aria: 'Ditt mattesvar', tetris_controls: 'Spelkontroller',
    tetris_score: 'Poäng', tetris_lines: 'Rader', tetris_level: 'Nivå', tetris_best: 'Bästa',
    tetris_math_challenge: 'Lös talet och rensa en rad', tetris_check: 'Kontrollera', tetris_hint_button: 'Ledtråd',
    tetris_pause: 'Pausa', tetris_resume: 'Fortsätt', tetris_restart: 'Börja om', tetris_paused: 'Pausat',
    tetris_game_over: 'Spelet är slut!', tetris_over_message: 'Blocken nådde toppen. Försök igen!',
    tetris_correct: 'Rätt! Mattesmällen rensade en rad (+40 poäng).', tetris_correct_no_row: 'Rätt! +40 poäng. Fortsätt bygga för att spränga en rad.', tetris_incorrect: 'Inte riktigt — försök igen!', tetris_enter_answer: 'Skriv ett svar först.',
    math_hint_add: 'Börja på {a} och räkna vidare {b}.', math_hint_sub: 'Räkna ut skillnaden mellan {a} och {b}.',
    math_hint_mul: 'Tänk dig {a} grupper med {b} i varje.', math_hint_div: 'Hur många grupper med {b} ryms i {a}?',
    tetris_instructions: 'Flytta och rotera fallande block. Lös varje tal för att spränga bort den nedersta raden.',
    tetris_key_help: 'Piltangenter flyttar · ↑ roterar · Mellanslag släpper · P pausar',
    tetris_rotate: 'Rotera block', tetris_left: 'Flytta vänster', tetris_down: 'Flytta nedåt', tetris_right: 'Flytta höger', tetris_drop: 'Släpp block',
    arcade_eyebrow: 'MATTEARKAD', arcade_score: 'Poäng', arcade_time: 'Tid', arcade_best: 'Bästa',
    arcade_question_aria: 'Mattefråga', arcade_choices_aria: 'Välj ett svar', arcade_canvas_balloon: 'Tryck på ballongen med rätt svar.',
    arcade_canvas_duck: 'Tryck på ankan med rätt svar.', arcade_instruction_balloon: 'Räkna ut talet och smäll sedan ballongen med svaret när den flyter förbi.',
    arcade_instruction_duck: 'Räkna ut talet och tryck sedan på ankan med svaret.',
    arcade_canvas_tennis: 'Tryck på bordtennisbollen med rätt svar.',
    arcade_canvas_fish: 'Tryck på den simmande fisken med rätt svar.',
    arcade_instruction_tennis: 'Lös talet och returnera bollen genom att trycka på rätt svar på bordet.',
    arcade_instruction_fish: 'Lös talet och tryck sedan på fisken som visar svaret.',
    arcade_canvas_tictactoe: 'Luffarschack. Lös en mattefråga för att välja en ledig ruta.',
    arcade_canvas_memory: 'Bildminne. Lös en mattefråga för att vända två kort.',
    arcade_canvas_brickbreaker: 'Arkanoid. Flytta plattan och lös tal för att starta bollarna.',
    arcade_instruction_tictactoe: 'Svara rätt för att placera ett X. Datorn placerar ett O efter ditt drag.',
    arcade_instruction_memory: 'Lös talet och vänd sedan två kort för att hitta matchande bilder.',
    arcade_instruction_brickbreaker: 'Lös varje tal för att starta tre bollar. Flytta plattan med pekskärm eller piltangenter.',
    arcade_controls_tictactoe: 'Lös frågan och tryck sedan på en ledig ruta för att placera ditt X.',
    arcade_controls_memory: 'Lös frågan och tryck sedan på två kort. Hitta alla bildpar.',
    arcade_controls_brickbreaker: 'Flytta plattan med pekskärm eller ← →. Lös talet för att starta tre bollar.',
    ttt_solve_first: 'Lös frågan för att låsa upp ditt nästa drag.',
    ttt_pick_square: 'Rätt! Välj en ledig ruta.',
    ttt_win: 'Tre i rad! Du vann!',
    ttt_draw: 'Det blev oavgjort!',
    ttt_loss: 'Datorn fick tre i rad.',
    ttt_cell_empty: 'Ruta {number}, tom',
    ttt_cell_mark: 'Ruta {number}, {mark}',
    memory_card_hidden: 'Dolt bildkort {number}',
    memory_card_revealed: 'Bildkort {number}: {picture}',
    memory_match: 'Ett par! +20 poäng.',
    memory_miss: 'Inget par. Försök minnas bilderna.',
    memory_complete: 'Du hittade alla bildpar!',
    memory_solve_first: 'Lös frågan för att låsa upp två kort.',
    memory_pick_cards: 'Rätt! Välj två bildkort.',
    brick_solve_launch: 'Lös talet för att starta tre bollar.',
    brick_launched: 'Rätt! Flera bollar är i spel!',
    brick_win: 'Tegelväggen är borta!',
    arcade_solve_label: 'Hitta svaret', arcade_correct: 'Rätt! +10 poäng!', arcade_wrong: 'Inte den — prova ett annat mål.',
    arcade_hint: 'Ledtråd', arcade_pause: 'Pausa', arcade_resume: 'Fortsätt', arcade_restart: 'Börja om',
    arcade_paused: 'Pausat', arcade_game_over: 'Tiden är ute!', arcade_final_score: 'Du fick {score} poäng. Spela igen?',
    arcade_controls_help: 'Tryck på ett mål eller välj ett svar nedan. Tryck 1–4 för att svara, P för paus.',
    play_now: 'Spela nu', best_score: 'REKORD',
    solved: 'lösta', points: 'poäng', accuracy: 'Träffsäkerhet', title_explorer: 'Matteutforskare', title_champion: 'Mästare',
    level_1: 'Kom igång', level_2: 'Hitta flytet', level_3: 'Redo för utmaningar', level_4: 'Matteproffs',
    first_steps: 'DINA FÖRSTA STEG', onboarding_title: 'Matte är en resa. Vi hittar din startpunkt.', onboarding_description: 'Hur känns matte för dig just nu?',
    level_1_description: 'Jag håller fortfarande på att lära mig grunderna', level_2_description: 'Jag kan lite, låt oss öva', level_3_description: 'Ge mig något att fundera på', level_4_description: 'Jag är redo för de kluriga talen', lets_go: 'Nu kör vi',
    q_add_hint: 'Prova att räkna vidare från det större talet.', q_sub_hint: 'Börja med det första talet och räkna bakåt.', q_mul_hint: 'Tänk på det som lika stora grupper.', q_div_hint: 'Hur många sådana grupper ryms i summan?',
    q_long_hint: 'Dela en siffra i taget, från vänster till höger.', q_fraction_hint: 'Titta på hur många lika delar som är markerade.', q_word_hint: 'Välj räknesättet som passar berättelsen.', q_distance_hint: 'Hastighet × tid ger sträckan.', q_volume_hint: 'Multiplicera längd, bredd och höjd.',
    fraction_prompt: 'Vad är {numerator}/{denominator} av {total}?', long_prompt: 'Ställ upp divisionen: {dividend} ÷ {divisor} = ?', long_hint_template: '{divisor} går i {prefix} {times} gång(er), med {remainder} kvar. Ta ner {nextDigit} så att det blir {next}; dela igen.', long_hint_final: '{divisor} går i {prefix} {times} gånger. Subtrahera {product}; resten är {remainder}.',
    word_easy_pack: 'Ett paket har {units} pennor. Hur många pennor finns i {count} paket?',
    word_easy_fruit: 'Det finns {first} äpplen och {second} päron. Hur många frukter finns det?',
    word_easy_share: 'Dela {total} kakor lika mellan {groups} vänner. Hur många får varje vän?',
    word_medium_change: 'En biljett kostar {price} kronor. Du köper {count} och betalar med {paid}. Hur mycket får du tillbaka?',
    word_medium_baker: 'En bagare lägger {perTray} bullar på var och en av {trays} plåtar och säljer {sold}. Hur många bullar finns kvar?',
    word_medium_trip: 'En resa på {distance} km delas upp i {stages} lika långa etapper. Hur lång är varje etapp (km)?',
    word_hard_school: 'En skola packar {perBox} skrivböcker i var och en av {boxes} lådor och har {extra} lösa. Hur många skrivböcker finns totalt?',
    word_hard_team: 'En förening delar {total} poäng lika mellan {teams} lag. Varje lag använder {spent}. Hur många poäng har varje lag kvar?',
    word_hard_theater: 'En teater har {rows} rader med {seats} platser på varje. {reserved} platser är reserverade. Hur många platser är lediga?',
    distance_prompt: 'En cyklist cyklar {distance} km på {time} timmar. Vad är medelhastigheten (km/h)?',
    distance_formula: '{distance} km ÷ {time} h = ? km/h',
    volume_prompt: 'En låda är {length} cm × {width} cm × {height} cm. Vad är volymen (cm³)?',
    daily_complete: 'Dagens utmaning klar — fantastiskt jobbat!', game_started: 'Spelet är igång! Lös talen och slå ditt rekord.',
  },
  ar: {
    workspace: 'مساحة العمل', home: 'الرئيسية', practice: 'تدريب', games: 'ألعاب الرياضيات', progress: 'تقدمي', settings: 'الإعدادات', personal: 'شخصي',
    streak: 'أيام متتالية', day: 'يوم', days: 'أيام', streak_message: 'استمر! التدريب قليلاً كل يوم يصنع فرقاً.', math_explorer: 'مستكشف الرياضيات',
    learning_space: 'مساحة التعلم', your_learning_journey: 'رحلتك التعليمية', welcome_back: 'مرحباً بعودتك', welcome_subtitle: 'هل أنت مستعد لجعل يومك أكثر إشراقاً؟',
    level: 'المستوى', daily_challenge: 'تحدي اليوم', hero_title: 'خطوات صغيرة.<br>عقل كبير.', hero_description: 'بضع دقائق من الرياضيات اليوم تقربك خطوة من لقب البطل.',
    start_challenge: 'ابدأ تحدي اليوم', today: 'اليوم', total_points: 'مجموع النقاط', stars_earned: 'النجوم المكتسبة', problems_solved: 'المسائل المحلولة', day_streak: 'أيام متتالية',
    pick_up_where: 'تابع من حيث توقفت', your_learning_path: 'مسارك التعليمي', see_all_skills: 'عرض كل المهارات', next_milestone: 'الإنجاز التالي', champion_status: 'حالة البطل',
    champion_description: 'اجمع النقاط أثناء التعلم وافتح لقب البطل.', math_moment: 'لحظة رياضية', tip_title: 'حيلة صغيرة لك',
    champion_title_earned: 'تم فتح لقب البطل!',
    accent_color: 'اللون المميز', reference_library: 'مكتبة المراجع', times_tables: 'جداول الضرب', table_label: 'جدول العدد {number}',
    times_tables_intro: 'اجعل جميع جداول الضرب في متناولك.', show_tables: 'عرض جميع الجداول', hide_tables: 'إخفاء الجداول',
    open_workpad: 'استخدم مساحة الحل داخل التطبيق', share_to_notes: 'أرسل المسألة إلى الملاحظات',
    notes_share_help: 'على الهاتف أو الجهاز اللوحي، اختر تطبيق الملاحظات من قائمة المشاركة.',
    notes_share_unavailable: 'المشاركة غير متاحة هنا. استخدم مساحة الحل داخل التطبيق أو انسخ المسألة إلى الملاحظات يدوياً.',
    notes_share_failed: 'تعذر فتح قائمة المشاركة. استخدم مساحة الحل داخل التطبيق.',
    notes_copy_failed: 'تعذر نسخ المسألة. استخدم مساحة الحل داخل التطبيق.',
    problem_copied: 'تم نسخ المسألة. افتح الملاحظات والصقها في ملاحظة جديدة.',
    visualize_fraction: 'اعرض الكسر بصرياً', explore_shape: 'استكشف الشكل',
    distance_visual_title: 'ملخص الرحلة', distance_total_label: 'المسافة الكلية', distance_time_label: 'الزمن الكلي', distance_distance_unit: 'كم', distance_hour_unit: 'س',
    distance_route_aria: 'المسار مقسم إلى {time} فترات متساوية مدتها ساعة، والمسافة في كل فترة غير معروفة.',
    distance_visual_caption: 'يمثل كل جزء متساوٍ ساعة واحدة. المسافة المقطوعة في ساعة واحدة هي متوسط السرعة.',
    long_division_workpad: 'مساحة القسمة المطوّلة', workpad_tip: 'اكتب بإصبعك أو الفأرة أو القلم.', clear_work: 'مسح',
    difficulty_easy: 'سهل', difficulty_medium: 'متوسط', difficulty_hard: 'صعب',
    visual_learning: 'تعلّم بصري', fraction_visualizer_title: 'شاهد الكسر', got_it: 'فهمت',
    fraction_explanation_template: 'أولاً: {total} ÷ {denominator} = {perGroup} في كل مجموعة. ثم {numerator} مجموعات × {perGroup} = {answer}.',
    shape_explorer_title: 'استكشف المساحة والحجم', cross_section_layer: 'طبقة المقطع العرضي', drag_to_remove: 'اسحب مربعاً إلى هنا لإزالته',
    shape_layer_status: 'تم تحديد الطبقة {current} من {total}. جميع الطبقات لها المقطع العرضي نفسه.',
    cross_section_area: 'مساحة المقطع العرضي', number_of_layers: 'الطبقات', current_volume: 'الحجم الحالي', shape_hint_button: 'عرض تلميح',
    reset_shape: 'إعادة الشكل', shape_area_units: '{count} سم²', shape_volume_units: '{count} سم³',
    shape_hint_text: 'المساحة تساوي العرض × الارتفاع. الحجم هو مجموع مربعات الوحدات في كل الطبقات. انقر لإضافة مربع أو إزالته، واسحب مربعاً إلى آخر لنقله أو إلى الصينية لإزالته.',
    tip_description: 'الضرب في 9؟ اضرب في 10 ثم اطرح مجموعة واحدة.', practice_intro: 'اختر مهارة وعزز ثقتك بنفسك، سؤالاً تلو الآخر.',
    play_learn: 'العب وتعلّم', games_intro: 'نوّع مهاراتك وتفوّق على أفضل نتيجة واستمتع.',
    progress_intro: 'كل مسألة تحلها هي خطوة للأمام. انظر كم قطعت من الطريق!', skill_breakdown: 'تفصيل المهارات', make_it_yours: 'اجعلها تناسبك',
    settings_intro: 'خصص تطبيق SM-MATH كما تحب.', your_profile: 'ملفك الشخصي', profile_description: 'بعض التفاصيل لجعل مساحة التعلم خاصة بك.',
    profile_picture: 'الصورة الشخصية', upload_picture: 'ارفع صورة من جهازك', upload: 'رفع', your_name: 'اسمك',
    starting_level: 'مستوى البداية', save_changes: 'حفظ التغييرات', appearance: 'المظهر', appearance_description: 'اختر شكل SM-MATH على هذا الجهاز.',
    light_mode: 'الوضع الفاتح', dark_mode: 'الوضع الداكن', language: 'اللغة', language_description: 'اختر اللغة التي تريد التعلم بها.',
    local_note: 'يُحفظ تقدمك وإعداداتك محلياً على هذا الجهاز.', footer_note: 'طريقة أكثر إشراقاً لتطوير مهاراتك الرياضية.',
    check_answer: 'تحقق من الإجابة', need_a_hint: 'هل تحتاج إلى تلميح؟', earn_up_to: 'اكسب حتى', welcome_name: 'ما الاسم الذي نستخدمه؟', time_left: 'الوقت', time_up: 'انتهى الوقت! أحسنت المحاولة.', close: 'إغلاق',
    first_visit: 'مرحباً بك في SM-MATH! اختر مستوى البداية لتخصيص التعلم.', saved: 'تم حفظ ملفك الشخصي!', correct: 'ممتاز! إجابة صحيحة. +25 نقطة', incorrect: 'ليست صحيحة تماماً — حاول مرة أخرى!', hint: 'تلميح',
    quiz_title: 'لنبدأ بالإحماء!', next_question: 'السؤال التالي', finish: 'إنهاء', quiz_complete: 'أحسنت عملاً!', completed_message: 'أنهيت هذه المجموعة. تم حفظ تقدمك.',
    champion_unlocked: 'لقد فتحت لقب البطل! أنت بطل رياضيات حقيقي!', profile_required: 'أضف اسمك في الإعدادات لتخصيص ملفك الشخصي.',
    game_quick: 'تحدي السرعة', game_quick_desc: 'كم مسألة يمكنك حلها قبل انتهاء الوقت؟', game_mix: 'مزيج المهارات', game_mix_desc: 'قليل من كل شيء في تحدٍ ممتع.',
    game_story: 'مغامرة الرياضيات', game_story_desc: 'حل ألغازاً من الحياة اليومية عن السرعة والأشكال وغيرها.',
    game_fraction: 'سباق الكسور', game_fraction_desc: 'حل مسائل الكسور قبل انتهاء الوقت.',
    game_speed: 'سباق السرعة', game_speed_desc: 'حل مسائل المسافة والزمن والسرعة قبل انتهاء الوقت.',
    game_volume: 'باني الحجم', game_volume_desc: 'استكشف الأشكال واحسب أحجامها في خمسة تحديات.',
    game_tetris: 'تتريس الرياضيات', game_tetris_desc: 'رتّب القطع الساقطة وحل المسائل لمسح الصفوف.',
    game_balloon: 'بالونات الرياضيات', game_balloon_desc: 'فرقع البالون الصاعد الذي يحمل الإجابة الصحيحة.',
    game_duck: 'صيد البط الرياضي', game_duck_desc: 'اضغط على البطة المتحركة التي تحمل الإجابة الصحيحة.',
    game_tennis: 'تنس الطاولة الرياضي', game_tennis_desc: 'أعد الكرة بالضغط على الإجابة الصحيحة على الطاولة.',
    game_fish: 'أسماك الرياضيات', game_fish_desc: 'ابحث عن السمكة التي تحمل الإجابة الصحيحة واضغط عليها.',
    game_tictactoe: 'إكس-أو الرياضيات', game_tictactoe_desc: 'حل مسألة واختر مربعاً وحاول هزيمة الحاسوب.',
    game_memory: 'ذاكرة الصور والرياضيات', game_memory_desc: 'حل مسألة ثم اعثر على أزواج الصور المتطابقة.',
    game_brickbreaker: 'كسر الطوب بالرياضيات', game_brickbreaker_desc: 'حل المسائل لإطلاق عدة كرات وتحطيم جدار الطوب.',
    tetris_eyebrow: 'ألعاب الرياضيات', tetris_board_aria: 'لوحة لعبة تتريس', tetris_answer_aria: 'إجابتك الرياضية', tetris_controls: 'عناصر التحكم باللعبة',
    tetris_score: 'النقاط', tetris_lines: 'الصفوف', tetris_level: 'المستوى', tetris_best: 'الأفضل',
    tetris_math_challenge: 'حل المسألة لمسح صف', tetris_check: 'تحقق', tetris_hint_button: 'تلميح',
    tetris_pause: 'إيقاف مؤقت', tetris_resume: 'متابعة', tetris_restart: 'إعادة اللعب', tetris_paused: 'متوقفة مؤقتاً',
    tetris_game_over: 'انتهت اللعبة!', tetris_over_message: 'وصلت القطع إلى الأعلى. حاول مجدداً!',
    tetris_correct: 'إجابة صحيحة! مسح الانفجار الرياضي صفاً (+40 نقطة).', tetris_correct_no_row: 'إجابة صحيحة! +40 نقطة. واصل البناء لتفجير صف.', tetris_incorrect: 'ليست صحيحة تماماً — حاول مجدداً!', tetris_enter_answer: 'أدخل إجابة أولاً.',
    math_hint_add: 'ابدأ من {a} ثم عُدّ للأمام بمقدار {b}.', math_hint_sub: 'أوجد الفرق بين {a} و{b}.',
    math_hint_mul: 'فكر فيها كمجموعات عددها {a} وفي كل مجموعة {b}.', math_hint_div: 'كم مجموعة من {b} تدخل في {a}؟',
    tetris_instructions: 'حرّك القطع الساقطة وأدرها. حل كل مسألة لتفجير الصف السفلي.',
    tetris_key_help: 'الأسهم للتحريك · ↑ للتدوير · المسافة للإسقاط · P للإيقاف',
    tetris_rotate: 'تدوير القطعة', tetris_left: 'تحريك لليسار', tetris_down: 'تحريك للأسفل', tetris_right: 'تحريك لليمين', tetris_drop: 'إسقاط القطعة',
    arcade_eyebrow: 'ألعاب الرياضيات', arcade_score: 'النقاط', arcade_time: 'الوقت', arcade_best: 'الأفضل',
    arcade_question_aria: 'مسألة رياضية', arcade_choices_aria: 'اختر إجابة', arcade_canvas_balloon: 'اضغط على البالون الذي يحمل الإجابة الصحيحة.',
    arcade_canvas_duck: 'اضغط على البطة التي تحمل الإجابة الصحيحة.', arcade_instruction_balloon: 'حل المسألة ثم فرقع البالون الذي يحمل الإجابة عندما يمر.',
    arcade_instruction_duck: 'حل المسألة ثم اضغط على البطة التي تحمل الإجابة.',
    arcade_canvas_tennis: 'اضغط على كرة تنس الطاولة التي تعرض الإجابة الصحيحة.',
    arcade_canvas_fish: 'اضغط على السمكة السابحة التي تعرض الإجابة الصحيحة.',
    arcade_instruction_tennis: 'حل المسألة ثم أعد الكرة بالضغط على الإجابة المطابقة على الطاولة.',
    arcade_instruction_fish: 'حل المسألة ثم اضغط على السمكة التي تحمل الإجابة.',
    arcade_canvas_tictactoe: 'لوحة إكس-أو. حل مسألة رياضية لاختيار مربع فارغ.',
    arcade_canvas_memory: 'بطاقات ذاكرة الصور. حل مسألة لقلب بطاقتين.',
    arcade_canvas_brickbreaker: 'لعبة كسر الطوب. حرّك المضرب وحل المسائل لإطلاق الكرات.',
    arcade_instruction_tictactoe: 'أجب عن كل مسألة لوضع X. يضع الحاسوب O بعد دورك.',
    arcade_instruction_memory: 'حل المسألة ثم اقلب بطاقتين للعثور على صورتين متطابقتين.',
    arcade_instruction_brickbreaker: 'حل كل مسألة لإطلاق ثلاث كرات. حرّك المضرب باللمس أو الأسهم.',
    arcade_controls_tictactoe: 'حل المسألة ثم اضغط على مربع فارغ لوضع X.',
    arcade_controls_memory: 'حل المسألة ثم اضغط على بطاقتين. اعثر على كل الأزواج.',
    arcade_controls_brickbreaker: 'حرّك المضرب باللمس أو ← →. حل المسألة لإطلاق ثلاث كرات.',
    ttt_solve_first: 'حل المسألة لفتح حركتك التالية.',
    ttt_pick_square: 'صحيح! اختر مربعاً فارغاً.',
    ttt_win: 'ثلاثة على التوالي! لقد فزت!',
    ttt_draw: 'تعادل!',
    ttt_loss: 'حصل الحاسوب على ثلاثة على التوالي.',
    ttt_cell_empty: 'المربع {number}، فارغ',
    ttt_cell_mark: 'المربع {number}، {mark}',
    memory_card_hidden: 'بطاقة صورة مخفية رقم {number}',
    memory_card_revealed: 'بطاقة الصورة رقم {number}: {picture}',
    memory_match: 'تطابق! +20 نقطة.',
    memory_miss: 'لا يوجد تطابق. حاول تذكر الصور.',
    memory_complete: 'وجدت كل أزواج الصور!',
    memory_solve_first: 'حل المسألة لفتح بطاقتين.',
    memory_pick_cards: 'صحيح! اختر بطاقتي صور.',
    brick_solve_launch: 'حل المسألة لإطلاق ثلاث كرات.',
    brick_launched: 'إجابة صحيحة! انطلقت الكرات!',
    brick_win: 'تم تحطيم جدار الطوب!',
    arcade_solve_label: 'أوجد الإجابة', arcade_correct: 'إجابة صحيحة! +10 نقاط!', arcade_wrong: 'ليست هذه — جرّب هدفاً آخر.',
    arcade_hint: 'تلميح', arcade_pause: 'إيقاف مؤقت', arcade_resume: 'متابعة', arcade_restart: 'إعادة اللعب',
    arcade_paused: 'متوقفة مؤقتاً', arcade_game_over: 'انتهى الوقت!', arcade_final_score: 'حصلت على {score} نقطة. هل تلعب مجدداً؟',
    arcade_controls_help: 'اضغط على هدف أو اختر إجابة أدناه. اضغط 1–4 للإجابة وP للإيقاف.',
    play_now: 'العب الآن', best_score: 'الأفضل',
    solved: 'مسائل محلولة', points: 'نقطة', accuracy: 'الدقة', title_explorer: 'مستكشف الرياضيات', title_champion: 'بطل',
    level_1: 'البداية', level_2: 'اكتشف أسلوبك', level_3: 'مستعد للتحدي', level_4: 'عبقري رياضيات',
    first_steps: 'خطواتك الأولى', onboarding_title: 'الرياضيات رحلة. لنجد نقطة البداية المناسبة لك.', onboarding_description: 'كيف تشعر تجاه الرياضيات الآن؟',
    level_1_description: 'ما زلت أتعلم الأساسيات', level_2_description: 'أعرف بعض الأشياء، لنتمرن', level_3_description: 'أعطني مسألة للتفكير', level_4_description: 'أنا مستعد للمسائل الصعبة', lets_go: 'هيا نبدأ',
    q_add_hint: 'حاول العد تصاعدياً بدءاً من العدد الأكبر.', q_sub_hint: 'ابدأ بالعدد الأول ثم عد تنازلياً.', q_mul_hint: 'فكر فيها كمجموعات متساوية.', q_div_hint: 'كم مجموعة بهذا الحجم تدخل في المجموع؟',
    q_long_hint: 'اقسم رقماً واحداً في كل مرة، من اليسار إلى اليمين.', q_fraction_hint: 'انظر إلى عدد الأجزاء المتساوية المظللة.', q_word_hint: 'اختر العملية المناسبة للقصة.', q_distance_hint: 'السرعة × الزمن = المسافة.', q_volume_hint: 'اضرب الطول في العرض في الارتفاع.',
    fraction_prompt: 'ما ناتج {numerator}/{denominator} من {total}؟', long_prompt: 'اقسم قسمة مطوّلة: {dividend} ÷ {divisor} = ؟', long_hint_template: 'العدد {divisor} يدخل في {prefix} بمقدار {times} مرة، ويتبقى {remainder}. أنزل الرقم {nextDigit} ليصبح العدد {next}، ثم أكمل القسمة.', long_hint_final: 'العدد {divisor} يدخل في {prefix} بمقدار {times} مرات. اطرح {product}؛ فيتبقى {remainder}.',
    word_easy_pack: 'تحتوي العبوة على {units} أقلام. كم قلماً في {count} عبوات؟',
    word_easy_fruit: 'هناك {first} تفاحات و{second} إجاصات. كم عدد الفواكه؟',
    word_easy_share: 'وزّع {total} قطع حلوى بالتساوي على {groups} أصدقاء. كم قطعة لكل صديق؟',
    word_medium_change: 'ثمن التذكرة {price} قطعة نقدية. اشتريت {count} تذاكر ودفعت {paid}. كم يتبقى لك؟',
    word_medium_baker: 'يضع الخباز {perTray} لفائف في كل صينية من {trays} صوانٍ ويبيع {sold}. كم لفافة تبقى؟',
    word_medium_trip: 'رُحلة طولها {distance} كم مقسمة إلى {stages} مراحل متساوية. ما طول كل مرحلة؟',
    word_hard_school: 'تضع المدرسة {perBox} دفتراً في كل صندوق من {boxes} صناديق، ويتبقى {extra} دفاتر. كم دفتراً بالمجموع؟',
    word_hard_team: 'توزع مجموعة {total} نقطة بالتساوي على {teams} فرق. أنفق كل فريق {spent}. كم نقطة تبقى لكل فريق؟',
    word_hard_theater: 'في المسرح {rows} صفوف، في كل صف {seats} مقاعد. حُجز {reserved} مقعداً. كم مقعداً متاحاً؟',
    distance_prompt: 'قطع راكب دراجة {distance} كم في {time} ساعات. ما متوسط السرعة (كم/ساعة)؟',
    distance_formula: '{distance} كم ÷ {time} س = ؟ كم/س',
    volume_prompt: 'أبعاد صندوق {length} × {width} × {height} سم. ما حجمه (سم³)؟',
    daily_complete: 'أنهيت تحدي اليوم — عمل رائع!', game_started: 'بدأت اللعبة! واصل الحل لتحقق أفضل نتيجة.',
  }
};

const defaultState = {
  name: 'Sam', level: 1, startingLevel: 1, theme: 'light', accent: 'violet', language: 'en', points: 0, stars: 0, solved: 0,
  daily: 0, streak: 0, dailyDate: '', lastPracticeDate: '', avatar: '', skillSolved: {}, gameBest: {}, activeQuiz: null
};

let state = loadState();
let activeSkill = 'addition';
let quiz = null;
let quizTimer = null;
let toastTimer;
let tetris = null;
let tetrisTimer = null;
let arcade = null;
let arcadeFrame = 0;
let arcadePreviousTime = 0;

const TETRIS_COLUMNS = 10;
const TETRIS_ROWS = 20;
const TETRIS_CELL = 25;
const TETRIS_SHAPES = [
  { color: '#47c7d4', cells: [[1, 1, 1, 1]] },
  { color: '#f0b848', cells: [[1, 1], [1, 1]] },
  { color: '#9a7af5', cells: [[0, 1, 0], [1, 1, 1]] },
  { color: '#55bd8b', cells: [[0, 1, 1], [1, 1, 0]] },
  { color: '#ec7187', cells: [[1, 1, 0], [0, 1, 1]] },
  { color: '#568de0', cells: [[1, 0, 0], [1, 1, 1]] },
  { color: '#e88950', cells: [[0, 0, 1], [1, 1, 1]] }
];
const ARCADE_WIDTH = 640;
const ARCADE_HEIGHT = 400;
const ARCADE_COLORS = ['#e86d89', '#397fd1', '#e4a433', '#45a87c'];

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    const restored = { ...defaultState, ...saved, startingLevel: saved.startingLevel || saved.level || 1, skillSolved: saved.skillSolved || {}, gameBest: saved.gameBest || {} };
    if (restored.dailyDate !== todayKey()) {
      restored.daily = 0;
      restored.dailyDate = todayKey();
    }
    return restored;
  } catch (error) {
    console.warn('Could not load saved SM-MATH progress.', error);
    return { ...defaultState, skillSolved: {}, gameBest: {} };
  }
}

function renderTimesTables() {
  const grid = document.getElementById('times-tables-grid');
  if (!grid) return;
  grid.innerHTML = Array.from({ length: 12 }, (_, table) => {
    const number = table + 1;
    const rows = Array.from({ length: 12 }, (_, index) => {
      const factor = index + 1;
      return `<div class="times-table-row"><span>${number} × ${factor}</span><b>${number * factor}</b></div>`;
    }).join('');
    return `<article class="times-table-card"><h3>${formatMessage('table_label', { number })}</h3>${rows}</article>`;
  }).join('');
  updateTimesTableToggle();
}

function updateTimesTableToggle() {
  const grid = document.getElementById('times-tables-grid');
  const button = document.getElementById('toggle-times-tables');
  if (!grid || !button) return;
  const expanded = !grid.hidden;
  button.setAttribute('aria-expanded', String(expanded));
  button.querySelector('span:first-child').textContent = t(expanded ? 'hide_tables' : 'show_tables');
}

function setAccent(accent) {
  const palettes = {
    violet: ['#7658e8', '#6545dc', '#8768ee'],
    blue: ['#4678df', '#3567d0', '#6f96e8'],
    teal: ['#239c91', '#1a877d', '#59b8aa'],
    coral: ['#e57568', '#d66356', '#ed978e']
  };
  const [primary, dark, end] = palettes[accent] || palettes.violet;
  state.accent = palettes[accent] ? accent : 'violet';
  document.body.style.setProperty('--purple', primary);
  document.body.style.setProperty('--purple-dark', dark);
  document.body.style.setProperty('--hero-end', end);
  document.querySelectorAll('[data-accent]').forEach((button) => button.classList.toggle('selected', button.dataset.accent === state.accent));
  saveState();
}

function todayKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn('Could not save SM-MATH progress.', error);
    showToast('Could not save progress on this device.');
  }
}

function persistActiveQuiz() {
  if (!quiz || quiz.completed) return;
  state.activeQuiz = { ...quiz, activeSkill };
  saveState();
}

function t(key) {
  return translations[state.language]?.[key] || translations.en[key] || key;
}

function translatePage() {
  document.documentElement.lang = state.language;
  document.body.dir = state.language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = t(el.dataset.i18n);
    if (value.includes('<br>')) el.innerHTML = value;
    else el.textContent = value;
  });
  updateTetrisLabels();
  if (tetris) updateTetrisUi();
  if (arcade) {
    updateArcadeLabels();
    if (arcade.id === 'tictactoe') renderTicTacToeBoard();
    if (arcade.id === 'memory') renderMemoryBoard();
    updateArcadeUi();
  }
  document.getElementById('language-select').value = state.language;
  document.getElementById('settings-language').value = state.language;
  const activeNav = document.querySelector('.nav-link.active');
  if (activeNav) {
    const label = activeNav.querySelector('[data-i18n]');
    document.getElementById('current-section').textContent = label ? t(label.dataset.i18n) : t('home');
  }
  renderSkills();
  renderTimesTables();
  renderGames();
  renderProgress();
  renderStats();
  if (quiz) updateQuizLabels();
}

function setTheme(theme) {
  state.theme = theme;
  document.body.classList.toggle('dark', theme === 'dark');
  document.getElementById('theme-toggle').textContent = theme === 'dark' ? '☼' : '☾';
  document.querySelectorAll('[data-theme-option]').forEach((button) => button.classList.toggle('selected', button.dataset.themeOption === theme));
  if (arcade) {
    arcade.surface = getComputedStyle(document.body).getPropertyValue('--surface-soft').trim();
    renderArcadeScene();
  }
  saveState();
}

function applyProfile() {
  const name = state.name || 'Sam';
  document.getElementById('welcome-name').textContent = name;
  document.getElementById('sidebar-name').textContent = name;
  document.getElementById('sidebar-avatar').innerHTML = state.avatar ? `<img src="${state.avatar}" alt="">` : name.charAt(0).toUpperCase();
  document.getElementById('top-avatar').innerHTML = state.avatar ? `<img src="${state.avatar}" alt="">` : name.charAt(0).toUpperCase();
  document.getElementById('settings-avatar').innerHTML = state.avatar ? `<img src="${state.avatar}" alt="">` : name.charAt(0).toUpperCase();
  document.getElementById('name-input').value = state.name || '';
  document.getElementById('level-select').value = String(state.startingLevel);
  document.getElementById('level-label').textContent = state.level;
}

function renderStats() {
  document.getElementById('points-total').textContent = state.points;
  document.getElementById('stars-total').textContent = state.stars;
  document.getElementById('solved-total').textContent = state.solved;
  document.getElementById('daily-count').textContent = Math.min(state.daily, 5);
  document.getElementById('daily-progress').style.width = `${Math.min(state.daily, 5) * 20}%`;
  document.getElementById('streak-number').textContent = state.streak;
  document.getElementById('stat-streak').textContent = state.streak;
  document.querySelector('.streak-days [data-i18n="days"]').textContent = state.streak === 1 ? t('day') : t('days');
  document.querySelector('.stat-card:last-child b [data-i18n="days"]').textContent = state.streak === 1 ? t('day') : t('days');
  document.querySelectorAll('.streak-dots i').forEach((dot, index) => dot.classList.toggle('done', index < state.streak % 8 || (state.streak > 0 && state.streak % 8 === 0)));
  document.querySelector('.streak-dots').setAttribute('aria-label', `${state.streak} ${state.streak === 1 ? t('day') : t('days')}`);
  const milestone = Math.min(100, state.points / 5);
  document.getElementById('champion-progress').style.width = `${milestone}%`;
  document.getElementById('champion-points').textContent = `${Math.min(state.points, 500)} / 500 XP`;
  document.getElementById('champion-title').textContent = state.points >= 500 ? t('champion_title_earned') : t('champion_status');
}

function skillCard(skill) {
  const completed = state.skillSolved[skill.id] || 0;
  const progress = Math.min(completed * 10, 100);
  return `<article class="skill-card" role="button" tabindex="0" data-skill="${skill.id}" style="--skill-color:${skill.color}">
    <span class="skill-icon" style="color:${skill.color};background:${skill.tint}">${skill.icon}</span>
    <div class="skill-card-copy"><h3>${skill.title[state.language]}</h3><p>${skill.description[state.language]}</p>
    <div class="skill-meta"><span>${completed} ${t('solved')}</span><span class="skill-progress"><i style="width:${progress}%"></i></span></div></div><span class="skill-arrow">↗</span></article>`;
}

function renderSkills() {
  ['dashboard-skills', 'practice-skills', 'progress-skills'].forEach((id) => {
    const container = document.getElementById(id);
    if (container) container.innerHTML = skillInfo.map(skillCard).join('');
  });
}

function renderGames() {
  const games = [
    { id: 'quick', icon: '⚡', tint: '#fff3d8', color: '#e7a12d', title: 'game_quick', desc: 'game_quick_desc' },
    { id: 'mix', icon: '✳', tint: '#eeeaff', color: '#7658e8', title: 'game_mix', desc: 'game_mix_desc' },
    { id: 'story', icon: '◈', tint: '#e4f7ef', color: '#2ca982', title: 'game_story', desc: 'game_story_desc' },
    { id: 'fraction', icon: '½', tint: '#f0edff', color: '#7658e8', title: 'game_fraction', desc: 'game_fraction_desc' },
    { id: 'speed', icon: '🚴', tint: '#eaf2ff', color: '#5c91d4', title: 'game_speed', desc: 'game_speed_desc' },
    { id: 'volume', icon: '⬡', tint: '#fff1e5', color: '#d88747', title: 'game_volume', desc: 'game_volume_desc' },
    { id: 'tetris', icon: '▦', tint: '#e9f8f7', color: '#269e9a', title: 'game_tetris', desc: 'game_tetris_desc' },
    { id: 'balloon', icon: '🎈', tint: '#fff0f2', color: '#e76683', title: 'game_balloon', desc: 'game_balloon_desc' },
    { id: 'duck', icon: '🦆', tint: '#fff4dc', color: '#d29135', title: 'game_duck', desc: 'game_duck_desc' },
    { id: 'tennis', icon: '🏓', tint: '#e8f5ec', color: '#32966b', title: 'game_tennis', desc: 'game_tennis_desc' },
    { id: 'fish', icon: '🐠', tint: '#e5f5ff', color: '#328bc4', title: 'game_fish', desc: 'game_fish_desc' },
    { id: 'tictactoe', icon: '⭕', tint: '#f0eaff', color: '#8064d8', title: 'game_tictactoe', desc: 'game_tictactoe_desc' },
    { id: 'memory', icon: '🧠', tint: '#e9f4ff', color: '#4e97d1', title: 'game_memory', desc: 'game_memory_desc' },
    { id: 'brickbreaker', icon: '🧱', tint: '#fff0ed', color: '#e55c67', title: 'game_brickbreaker', desc: 'game_brickbreaker_desc' }
  ];
  document.getElementById('games-grid').innerHTML = games.map((game, index) => `<article class="game-card" style="--game-delay:${index * 55}ms">
    <span class="game-best">${t('best_score')} · ${state.gameBest[game.id] || 0}</span>
    <span class="game-art" style="color:${game.color};background:${game.tint}">${game.icon}</span>
    <h3>${t(game.title)}</h3><p>${t(game.desc)}</p>
    <button class="button button-primary" data-game="${game.id}">${t('play_now')} <span>→</span></button></article>`).join('');
}

function updateTetrisLabels() {
  document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
    element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
  });
}

function makeMathQuestion(levelBonus = 0) {
  const difficulty = Math.min(4, state.level + levelBonus);
  const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const operation = randomInt(0, 3);
  let a;
  let b;
  let answer;
  let symbol;
  if (operation === 0) {
    a = randomInt(3, difficulty * 8 + 4);
    b = randomInt(2, difficulty * 6 + 4);
    answer = a + b;
    symbol = '+';
  } else if (operation === 1) {
    a = randomInt(6, difficulty * 12 + 10);
    b = randomInt(2, a);
    answer = a - b;
    symbol = '−';
  } else if (operation === 2) {
    a = randomInt(2, difficulty + 4);
    b = randomInt(2, difficulty + 5);
    answer = a * b;
    symbol = '×';
  } else {
    b = randomInt(2, difficulty + 4);
    answer = randomInt(2, difficulty + 5);
    a = b * answer;
    symbol = '÷';
  }
  return { a, b, answer, symbol, operation };
}

function makeTetrisQuestion() {
  return makeMathQuestion(Math.floor((tetris?.lines || 0) / 8));
}

function updateTetrisQuestion() {
  tetris.question = makeTetrisQuestion();
  document.getElementById('tetris-question').textContent = `${tetris.question.a} ${tetris.question.symbol} ${tetris.question.b} = ?`;
  document.getElementById('tetris-hint').setAttribute('aria-expanded', 'false');
}

function startTetrisGame() {
  clearInterval(tetrisTimer);
  tetris = {
    board: Array.from({ length: TETRIS_ROWS }, () => Array(TETRIS_COLUMNS).fill('')),
    score: 0, lines: 0, level: 1, piece: null, question: null, paused: false, over: false
  };
  document.getElementById('tetris-feedback').textContent = '';
  document.getElementById('tetris-answer').value = '';
  document.getElementById('tetris-hint').setAttribute('aria-expanded', 'false');
  spawnTetrisPiece();
  updateTetrisQuestion();
  updateTetrisUi();
  renderTetrisBoard();
  if (!tetris.over) setTetrisSpeed();
}

function setTetrisSpeed() {
  clearInterval(tetrisTimer);
  tetrisTimer = setInterval(tetrisTick, Math.max(130, 650 - (tetris.level - 1) * 90));
}

function tetrisCollides(cells, offsetX, offsetY) {
  return cells.some((row, y) => row.some((filled, x) => {
    if (!filled) return false;
    const boardX = offsetX + x;
    const boardY = offsetY + y;
    return boardX < 0 || boardX >= TETRIS_COLUMNS || boardY >= TETRIS_ROWS ||
      (boardY >= 0 && tetris.board[boardY][boardX]);
  }));
}

function spawnTetrisPiece() {
  const shape = TETRIS_SHAPES[Math.floor(Math.random() * TETRIS_SHAPES.length)];
  tetris.piece = {
    cells: shape.cells.map((row) => row.slice()),
    color: shape.color,
    x: Math.floor((TETRIS_COLUMNS - shape.cells[0].length) / 2),
    y: 0
  };
  if (tetrisCollides(tetris.piece.cells, tetris.piece.x, tetris.piece.y)) {
    tetris.over = true;
    clearInterval(tetrisTimer);
    updateTetrisUi();
  }
}

function tetrisTick() {
  if (!tetris || tetris.paused || tetris.over) return;
  if (tetrisCollides(tetris.piece.cells, tetris.piece.x, tetris.piece.y + 1)) lockTetrisPiece();
  else tetris.piece.y++;
  renderTetrisBoard();
}

function lockTetrisPiece() {
  tetris.piece.cells.forEach((row, y) => row.forEach((filled, x) => {
    const boardY = tetris.piece.y + y;
    if (filled && boardY >= 0) tetris.board[boardY][tetris.piece.x + x] = tetris.piece.color;
  }));
  let cleared = 0;
  for (let y = TETRIS_ROWS - 1; y >= 0; y--) {
    if (tetris.board[y].every(Boolean)) {
      tetris.board.splice(y, 1);
      tetris.board.unshift(Array(TETRIS_COLUMNS).fill(''));
      cleared++;
    }
  }
  if (cleared) {
    tetris.lines += cleared;
    tetris.score += cleared * 100 * tetris.level;
    const nextLevel = Math.floor(tetris.lines / 5) + 1;
    if (nextLevel !== tetris.level) {
      tetris.level = nextLevel;
      setTetrisSpeed();
    }
    saveTetrisBest();
  }
  spawnTetrisPiece();
  updateTetrisUi();
  renderTetrisBoard();
}

function moveTetrisPiece(dx, dy) {
  if (!tetris || tetris.paused || tetris.over) return;
  if (!tetrisCollides(tetris.piece.cells, tetris.piece.x + dx, tetris.piece.y + dy)) {
    tetris.piece.x += dx;
    tetris.piece.y += dy;
    renderTetrisBoard();
  } else if (dy > 0) {
    lockTetrisPiece();
  }
}

function rotateTetrisPiece() {
  if (!tetris || tetris.paused || tetris.over) return;
  const rotated = tetris.piece.cells[0].map((_, x) =>
    tetris.piece.cells.map((row) => row[x]).reverse()
  );
  for (const shift of [0, -1, 1, -2, 2]) {
    if (!tetrisCollides(rotated, tetris.piece.x + shift, tetris.piece.y)) {
      tetris.piece.cells = rotated;
      tetris.piece.x += shift;
      renderTetrisBoard();
      return;
    }
  }
}

function dropTetrisPiece() {
  if (!tetris || tetris.paused || tetris.over) return;
  while (!tetrisCollides(tetris.piece.cells, tetris.piece.x, tetris.piece.y + 1)) {
    tetris.piece.y++;
  }
  lockTetrisPiece();
}

function saveTetrisBest() {
  state.gameBest.tetris = Math.max(state.gameBest.tetris || 0, tetris.score);
  saveState();
  document.getElementById('tetris-best').textContent = state.gameBest.tetris;
  renderGames();
}

function updateTetrisUi() {
  if (!tetris) return;
  document.getElementById('tetris-score').textContent = tetris.score;
  document.getElementById('tetris-lines').textContent = tetris.lines;
  document.getElementById('tetris-level').textContent = tetris.level;
  document.getElementById('tetris-best').textContent = state.gameBest.tetris || 0;
  document.getElementById('tetris-pause').textContent = t(tetris.paused ? 'tetris_resume' : 'tetris_pause');
  document.getElementById('tetris-pause').disabled = tetris.over;
  const overlay = document.getElementById('tetris-overlay');
  overlay.hidden = !tetris.paused && !tetris.over;
  document.getElementById('tetris-overlay-title').textContent = t(tetris.over ? 'tetris_game_over' : 'tetris_paused');
  document.getElementById('tetris-overlay-message').textContent = t(tetris.over ? 'tetris_over_message' : '');
}

function renderTetrisBoard() {
  const canvas = document.getElementById('tetris-board');
  const context = canvas.getContext('2d');
  if (!context) {
    console.error('Could not render Math Tetris: canvas is unavailable.');
    return;
  }
  const surface = getComputedStyle(document.body).getPropertyValue('--surface-soft').trim() || '#fbfbfe';
  const line = getComputedStyle(document.body).getPropertyValue('--line').trim() || '#ececf3';
  context.fillStyle = surface;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = line;
  context.lineWidth = 1;
  for (let y = 0; y <= TETRIS_ROWS; y++) {
    context.beginPath();
    context.moveTo(0, y * TETRIS_CELL + .5);
    context.lineTo(canvas.width, y * TETRIS_CELL + .5);
    context.stroke();
  }
  for (let x = 0; x <= TETRIS_COLUMNS; x++) {
    context.beginPath();
    context.moveTo(x * TETRIS_CELL + .5, 0);
    context.lineTo(x * TETRIS_CELL + .5, canvas.height);
    context.stroke();
  }
  const drawCell = (x, y, color) => {
    context.fillStyle = color;
    context.fillRect(x * TETRIS_CELL + 1, y * TETRIS_CELL + 1, TETRIS_CELL - 2, TETRIS_CELL - 2);
    context.fillStyle = 'rgba(255,255,255,.2)';
    context.fillRect(x * TETRIS_CELL + 3, y * TETRIS_CELL + 3, TETRIS_CELL - 6, 3);
  };
  tetris.board.forEach((row, y) => row.forEach((color, x) => {
    if (color) drawCell(x, y, color);
  }));
  if (!tetris.over && tetris.piece) {
    tetris.piece.cells.forEach((row, y) => row.forEach((filled, x) => {
      if (filled) drawCell(tetris.piece.x + x, tetris.piece.y + y, tetris.piece.color);
    }));
  }
}

function checkTetrisAnswer() {
  if (!tetris || tetris.over) return;
  const input = document.getElementById('tetris-answer');
  const feedback = document.getElementById('tetris-feedback');
  document.getElementById('tetris-hint').setAttribute('aria-expanded', 'false');
  if (!input.value.trim()) {
    feedback.textContent = t('tetris_enter_answer');
    input.focus();
    return;
  }
  if (Number(input.value) !== tetris.question.answer) {
    feedback.textContent = t('tetris_incorrect');
    input.select();
    return;
  }
  tetris.score += 40;
  let targetRow = -1;
  for (let row = TETRIS_ROWS - 1; row >= 0; row--) {
    if (tetris.board[row].some(Boolean)) {
      targetRow = row;
      break;
    }
  }
  const clearedRow = targetRow >= 0;
  if (clearedRow) {
    tetris.board.splice(targetRow, 1);
    tetris.board.unshift(Array(TETRIS_COLUMNS).fill(''));
  }
  feedback.textContent = t(clearedRow ? 'tetris_correct' : 'tetris_correct_no_row');
  input.value = '';
  updateTetrisQuestion();
  updateTetrisUi();
  renderTetrisBoard();
  saveTetrisBest();
}

function openTetrisGame() {
  document.getElementById('tetris-modal').hidden = false;
  startTetrisGame();
  document.querySelector('.tetris-dialog').focus();
}

function closeTetrisGame() {
  clearInterval(tetrisTimer);
  document.getElementById('tetris-modal').hidden = true;
  tetris = null;
  document.querySelector('[data-game="tetris"]')?.focus();
}

function makeArcadeChoices(answer) {
  const choices = new Set([answer]);
  while (choices.size < 4) {
    const offset = Math.floor(Math.random() * 9) - 4;
    if (offset) choices.add(Math.max(0, answer + offset));
  }
  const shuffled = Array.from(choices);
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function updateArcadeLabels() {
  const gameLabels = {
    balloon: ['game_balloon', 'arcade_instruction_balloon', 'arcade_canvas_balloon'],
    duck: ['game_duck', 'arcade_instruction_duck', 'arcade_canvas_duck'],
    tennis: ['game_tennis', 'arcade_instruction_tennis', 'arcade_canvas_tennis'],
    fish: ['game_fish', 'arcade_instruction_fish', 'arcade_canvas_fish'],
    tictactoe: ['game_tictactoe', 'arcade_instruction_tictactoe', 'arcade_canvas_tictactoe', 'arcade_controls_tictactoe'],
    memory: ['game_memory', 'arcade_instruction_memory', 'arcade_canvas_memory', 'arcade_controls_memory'],
    brickbreaker: ['game_brickbreaker', 'arcade_instruction_brickbreaker', 'arcade_canvas_brickbreaker', 'arcade_controls_brickbreaker']
  }[arcade.id];
  if (!gameLabels) throw new Error(`Unknown arcade game: ${arcade.id}`);
  document.getElementById('arcade-title').textContent = t(gameLabels[0]);
  document.getElementById('arcade-instructions').textContent = t(gameLabels[1]);
  const canvas = document.getElementById('arcade-canvas');
  const ticBoard = document.getElementById('arcade-tic-board');
  const memoryBoard = document.getElementById('arcade-memory-board');
  canvas.hidden = arcade.id === 'tictactoe' || arcade.id === 'memory';
  canvas.dataset.control = arcade.id === 'brickbreaker' ? 'paddle' : '';
  canvas.setAttribute('aria-label', t(gameLabels[2]));
  ticBoard.hidden = arcade.id !== 'tictactoe';
  ticBoard.setAttribute('aria-label', t(gameLabels[2]));
  memoryBoard.hidden = arcade.id !== 'memory';
  memoryBoard.setAttribute('aria-label', t(gameLabels[2]));
  document.getElementById('arcade-controls-help').textContent = t(gameLabels[3] || 'arcade_controls_help');
}

function updateArcadeQuestion() {
  arcade.question = makeMathQuestion(Math.floor(arcade.score / 50));
  arcade.question.choices = makeArcadeChoices(arcade.question.answer);
  document.getElementById('arcade-question').textContent =
    `${arcade.question.a} ${arcade.question.symbol} ${arcade.question.b} = ?`;
  document.getElementById('arcade-answers').innerHTML = arcade.question.choices
    .map((answer) => `<button type="button" data-arcade-answer="${answer}">${answer}</button>`).join('');
  document.getElementById('arcade-feedback').textContent = '';
  if (arcade.id === 'tictactoe') {
    arcade.targets = [];
    renderTicTacToeBoard();
    return;
  }
  if (arcade.id === 'memory') {
    arcade.targets = [];
    renderMemoryBoard();
    return;
  }
  if (arcade.id === 'brickbreaker') {
    arcade.targets = [];
    return;
  }
  let positions;
  if (arcade.id === 'balloon') {
    positions = arcade.question.choices.map((answer, index) => ({
      answer, x: (index + .5) * ARCADE_WIDTH / 4 + (Math.random() * 24 - 12),
      y: ARCADE_HEIGHT - 65 - index * 75, speed: 40 + index * 9, color: ARCADE_COLORS[index]
    }));
  } else if (arcade.id === 'tennis') {
    positions = arcade.question.choices.map((answer, index) => ({
      answer, x: index % 2 ? 540 : 410, y: index < 2 ? 130 : 270,
      baseY: index < 2 ? 130 : 270, color: ARCADE_COLORS[index]
    }));
  } else if (arcade.id === 'fish') {
    positions = arcade.question.choices.map((answer, index) => ({
      answer, x: 110 + index * 140, y: 92 + index * 68, baseY: 92 + index * 68,
      speed: index % 2 ? -42 - index * 7 : 42 + index * 7, color: ARCADE_COLORS[index]
    }));
  } else {
    positions = arcade.question.choices.map((answer, index) => ({
      answer, x: 70 + index * 166, y: 82 + index * 72, baseY: 82 + index * 72,
      speed: (index % 2 ? -1 : 1) * (54 + index * 9), color: ARCADE_COLORS[index]
    }));
  }
  arcade.targets = positions;
}

function renderTicTacToeBoard() {
  const board = document.getElementById('arcade-tic-board');
  board.innerHTML = arcade.board.map((mark, index) => {
    const label = mark
      ? formatMessage('ttt_cell_mark', { number: index + 1, mark })
      : formatMessage('ttt_cell_empty', { number: index + 1 });
    const disabled = arcade.paused || arcade.finished || !arcade.turnUnlocked || Boolean(mark);
    return `<button type="button" data-ttt-cell="${index}" data-mark="${mark || ''}" aria-label="${label}" aria-pressed="${Boolean(mark)}" ${disabled ? 'disabled' : ''}>${mark || ''}</button>`;
  }).join('');
}

function getTicTacToeWinner(board) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  const line = lines.find(([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c]);
  return line ? board[line[0]] : '';
}

function findTicTacToeWinningMove(board, mark) {
  for (let index = 0; index < board.length; index++) {
    if (board[index]) continue;
    const candidate = [...board];
    candidate[index] = mark;
    if (getTicTacToeWinner(candidate) === mark) return index;
  }
  return -1;
}

function chooseTicTacToeComputerMove(board) {
  const win = findTicTacToeWinningMove(board, 'O');
  if (win >= 0) return win;
  const block = findTicTacToeWinningMove(board, 'X');
  if (block >= 0) return block;
  if (!board[4]) return 4;
  const corners = [0, 2, 6, 8].filter((index) => !board[index]);
  const available = board.map((mark, index) => mark ? -1 : index).filter((index) => index >= 0);
  const options = corners.length ? corners : available;
  return options[Math.floor(Math.random() * options.length)];
}

function handleTicTacToeMove(index) {
  if (!arcade || arcade.paused || arcade.finished || !arcade.turnUnlocked || arcade.board[index]) return;
  arcade.board[index] = 'X';
  arcade.turnUnlocked = false;
  renderTicTacToeBoard();
  const winner = getTicTacToeWinner(arcade.board);
  if (winner === 'X') {
    document.getElementById('arcade-feedback').textContent = t('ttt_win');
    finishArcadeGame('ttt_win');
    return;
  }
  if (arcade.board.every(Boolean)) {
    document.getElementById('arcade-feedback').textContent = t('ttt_draw');
    finishArcadeGame('ttt_draw');
    return;
  }

  arcade.board[chooseTicTacToeComputerMove(arcade.board)] = 'O';
  renderTicTacToeBoard();
  const computerWinner = getTicTacToeWinner(arcade.board);
  if (computerWinner === 'O') {
    document.getElementById('arcade-feedback').textContent = t('ttt_loss');
    finishArcadeGame('ttt_loss');
    return;
  }
  if (arcade.board.every(Boolean)) {
    document.getElementById('arcade-feedback').textContent = t('ttt_draw');
    finishArcadeGame('ttt_draw');
    return;
  }
  updateArcadeQuestion();
  document.getElementById('arcade-feedback').textContent = t('ttt_solve_first');
  updateArcadeUi();
}

function makeMemoryDeck() {
  const pictures = ['🍎', '🐢', '🚀', '🐳', '🦊', '🍉'];
  const cards = pictures.flatMap((picture, pair) => [
    { picture, pair, matched: false },
    { picture, pair, matched: false }
  ]);
  for (let index = cards.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [cards[index], cards[randomIndex]] = [cards[randomIndex], cards[index]];
  }
  return cards;
}

function renderMemoryBoard() {
  const board = document.getElementById('arcade-memory-board');
  board.innerHTML = arcade.cards.map((card, index) => {
    const revealed = card.matched || arcade.selectedCards.includes(index);
    const label = revealed
      ? formatMessage('memory_card_revealed', { number: index + 1, picture: card.picture })
      : formatMessage('memory_card_hidden', { number: index + 1 });
    const disabled = arcade.paused || arcade.finished || !arcade.turnUnlocked ||
      arcade.selectedCards.length >= 2 || card.matched;
    return `<button type="button" data-memory-card="${index}" aria-label="${label}" aria-pressed="${revealed}" data-matched="${card.matched}" ${disabled ? 'disabled' : ''}>${revealed ? card.picture : '✦'}</button>`;
  }).join('');
}

function handleMemoryCard(index) {
  const card = arcade?.cards[index];
  if (!card || arcade.paused || arcade.finished || !arcade.turnUnlocked ||
      arcade.selectedCards.length >= 2 || card.matched || arcade.selectedCards.includes(index)) return;
  arcade.selectedCards.push(index);
  renderMemoryBoard();
  document.querySelector(`[data-memory-card="${index}"]`)?.focus();
  if (arcade.selectedCards.length < 2) return;

  const [first, second] = arcade.selectedCards;
  if (arcade.cards[first].pair === arcade.cards[second].pair) {
    arcade.cards[first].matched = true;
    arcade.cards[second].matched = true;
    arcade.selectedCards = [];
    arcade.score += 20;
    saveArcadeBest();
    if (arcade.cards.every((item) => item.matched)) {
      document.getElementById('arcade-feedback').textContent = t('memory_complete');
      renderMemoryBoard();
      finishArcadeGame('memory_complete');
      return;
    }
    arcade.turnUnlocked = false;
    updateArcadeQuestion();
    document.getElementById('arcade-feedback').textContent = t('memory_match');
    updateArcadeUi();
    return;
  }

  arcade.mismatchTime = .85;
  document.getElementById('arcade-feedback').textContent = t('memory_miss');
  updateArcadeUi();
}

function makeBrickWall() {
  const colors = ['#d541e8', '#9d43f5', '#4f68f2', '#32b5ec', '#83df3a', '#ffd13b', '#ff4565'];
  const columns = 11;
  const rows = colors.length;
  const gap = 4;
  const width = (ARCADE_WIDTH - 36 - (columns - 1) * gap) / columns;
  return Array.from({ length: rows * columns }, (_, index) => {
    const row = Math.floor(index / columns);
    const column = index % columns;
    return { x: 18 + column * (width + gap), y: 20 + row * 28, width, height: 24, color: colors[row], active: true };
  });
}

function startArcadeGame(gameId) {
  cancelAnimationFrame(arcadeFrame);
  arcade = {
    id: gameId, score: 0, timeLeft: gameId === 'brickbreaker' ? 90 : 45, paused: false, finished: false,
    question: null, targets: [], animationTime: 0,
    surface: getComputedStyle(document.body).getPropertyValue('--surface-soft').trim()
  };
  if (gameId === 'tictactoe') {
    arcade.board = Array(9).fill('');
    arcade.turnUnlocked = false;
  } else if (gameId === 'memory') {
    arcade.cards = makeMemoryDeck();
    arcade.selectedCards = [];
    arcade.turnUnlocked = false;
    arcade.mismatchTime = 0;
  } else if (gameId === 'brickbreaker') {
    arcade.bricks = makeBrickWall();
    arcade.paddleX = ARCADE_WIDTH / 2;
    arcade.balls = [];
    arcade.ballStuck = true;
  }
  arcadePreviousTime = 0;
  document.getElementById('arcade-modal').hidden = false;
  document.getElementById('arcade-pause').disabled = false;
  document.getElementById('arcade-feedback').textContent = '';
  updateArcadeLabels();
  updateArcadeQuestion();
  if (gameId === 'tictactoe') document.getElementById('arcade-feedback').textContent = t('ttt_solve_first');
  if (gameId === 'memory') document.getElementById('arcade-feedback').textContent = t('memory_solve_first');
  if (gameId === 'brickbreaker') document.getElementById('arcade-feedback').textContent = t('brick_solve_launch');
  updateArcadeUi();
  renderArcadeScene();
  document.querySelector('.arcade-dialog').focus();
  arcadeFrame = requestAnimationFrame(tickArcadeGame);
}

function launchBrickBalls() {
  const y = ARCADE_HEIGHT - 45;
  arcade.balls = [
    { x: arcade.paddleX - 18, y, vx: -85, vy: -235 },
    { x: arcade.paddleX, y, vx: 0, vy: -255 },
    { x: arcade.paddleX + 18, y, vx: 85, vy: -235 }
  ];
  arcade.ballStuck = false;
}

function stepBrickBreaker(delta) {
  if (arcade.ballStuck) return;
  const radius = 7;
  const paddleTop = ARCADE_HEIGHT - 34;
  const paddleHalfWidth = 58;
  arcade.balls.forEach((ball) => {
    ball.x += ball.vx * delta;
    ball.y += ball.vy * delta;
    if (ball.x < radius || ball.x > ARCADE_WIDTH - radius) {
      ball.x = Math.max(radius, Math.min(ARCADE_WIDTH - radius, ball.x));
      ball.vx *= -1;
    }
    if (ball.y < radius) {
      ball.y = radius;
      ball.vy *= -1;
    }
    if (ball.vy > 0 && ball.y + radius >= paddleTop && ball.y - radius <= paddleTop + 12 &&
        Math.abs(ball.x - arcade.paddleX) <= paddleHalfWidth) {
      ball.y = paddleTop - radius;
      ball.vy = -Math.abs(ball.vy);
      ball.vx += ((ball.x - arcade.paddleX) / paddleHalfWidth) * 90;
    }
    for (const brick of arcade.bricks) {
      if (!brick.active) continue;
      if (ball.x + radius < brick.x || ball.x - radius > brick.x + brick.width ||
          ball.y + radius < brick.y || ball.y - radius > brick.y + brick.height) continue;
      brick.active = false;
      ball.vy *= -1;
      arcade.score += 5;
      saveArcadeBest();
      updateArcadeUi();
      break;
    }
  });
  arcade.balls = arcade.balls.filter((ball) => ball.y < ARCADE_HEIGHT + radius);
  if (!arcade.bricks.some((brick) => brick.active)) {
    document.getElementById('arcade-feedback').textContent = t('brick_win');
    finishArcadeGame('brick_win');
    return;
  }
  if (!arcade.balls.length) {
    arcade.ballStuck = true;
    updateArcadeQuestion();
    document.getElementById('arcade-feedback').textContent = t('brick_solve_launch');
    updateArcadeUi();
  }
}

function tickArcadeGame(timestamp) {
  if (!arcade) return;
  const delta = arcadePreviousTime ? Math.min((timestamp - arcadePreviousTime) / 1000, .05) : 0;
  const displayedTime = Math.ceil(arcade.timeLeft);
  arcadePreviousTime = timestamp;
  if (!arcade.paused && !arcade.finished) {
    arcade.timeLeft = Math.max(0, arcade.timeLeft - delta);
    arcade.animationTime += delta;
    if (arcade.id === 'brickbreaker') {
      stepBrickBreaker(delta);
    } else if (arcade.id === 'memory') {
      if (arcade.mismatchTime > 0) {
        arcade.mismatchTime = Math.max(0, arcade.mismatchTime - delta);
        if (arcade.mismatchTime === 0) {
          arcade.selectedCards = [];
          arcade.turnUnlocked = false;
          updateArcadeQuestion();
          document.getElementById('arcade-feedback').textContent = t('memory_solve_first');
          updateArcadeUi();
        }
      }
    } else {
      arcade.targets.forEach((target) => {
        if (arcade.id === 'balloon') {
          target.y -= target.speed * delta;
          if (target.y < -42) target.y = ARCADE_HEIGHT + 35;
        } else if (arcade.id === 'fish') {
          target.x += target.speed * delta;
          if (target.x < 54 || target.x > ARCADE_WIDTH - 54) {
            target.speed *= -1;
            target.x = Math.max(54, Math.min(ARCADE_WIDTH - 54, target.x));
          }
          target.y = target.baseY + Math.sin(arcade.animationTime * 2.4 + target.answer) * 18;
        } else if (arcade.id === 'tennis') {
          target.y = target.baseY + Math.sin(arcade.animationTime * 3 + target.answer) * 9;
        } else {
          target.x += target.speed * delta;
          if (target.x < 45 || target.x > ARCADE_WIDTH - 45) {
            target.speed *= -1;
            target.x = Math.max(45, Math.min(ARCADE_WIDTH - 45, target.x));
          }
        }
      });
    }
    if (arcade.timeLeft <= 0) finishArcadeGame();
  }
  renderArcadeScene();
  if (Math.ceil(arcade.timeLeft) !== displayedTime) updateArcadeUi();
  if (!arcade.finished) arcadeFrame = requestAnimationFrame(tickArcadeGame);
}

function drawArcadeAnswer(context, x, y, answer, background = 'rgba(255,255,255,.94)') {
  const label = String(answer);
  context.font = '700 17px Segoe UI, Arial, sans-serif';
  const width = Math.max(44, context.measureText(label).width + 20);
  context.fillStyle = background;
  context.fillRect(x - width / 2, y - 14, width, 28);
  context.strokeStyle = 'rgba(52,54,76,.18)';
  context.strokeRect(x - width / 2, y - 14, width, 28);
  context.fillStyle = '#292a3c';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(label, x, y + 1);
}

function drawArcadeBalloon(context, target) {
  context.strokeStyle = 'rgba(91,91,112,.58)';
  context.lineWidth = 1.5;
  context.beginPath();
  context.moveTo(target.x, target.y + 31);
  context.quadraticCurveTo(target.x + 5, target.y + 47, target.x - 1, target.y + 60);
  context.stroke();
  context.fillStyle = target.color;
  context.beginPath();
  context.ellipse(target.x, target.y, 26, 33, 0, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.moveTo(target.x - 5, target.y + 29);
  context.lineTo(target.x + 5, target.y + 29);
  context.lineTo(target.x, target.y + 37);
  context.closePath();
  context.fill();
  context.fillStyle = 'rgba(255,255,255,.24)';
  context.beginPath();
  context.ellipse(target.x - 8, target.y - 8, 5, 12, -.3, 0, Math.PI * 2);
  context.fill();
  drawArcadeAnswer(context, target.x, target.y, target.answer, 'rgba(255,255,255,.9)');
}

function drawArcadeDuck(context, target, index) {
  const direction = target.speed >= 0 ? 1 : -1;
  const y = target.baseY + Math.sin(arcade.animationTime * 5 + index) * 7;
  context.save();
  context.translate(target.x, y);
  context.scale(direction, 1);
  context.fillStyle = '#e9b64d';
  context.beginPath();
  context.ellipse(-4, 2, 25, 16, -.1, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#f3cf75';
  context.beginPath();
  context.ellipse(-9, -5, 13, 8 + Math.sin(arcade.animationTime * 11 + index) * 2, -.25, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.ellipse(17, -13, 11, 11, 0, 0, Math.PI * 2);
  context.fill();
  context.fillRect(7, -13, 10, 17);
  context.fillStyle = '#e97946';
  context.beginPath();
  context.moveTo(26, -13);
  context.lineTo(39, -9);
  context.lineTo(26, -5);
  context.closePath();
  context.fill();
  context.fillStyle = '#302b25';
  context.beginPath();
  context.arc(20, -16, 1.7, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = '#a86c33';
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(-10, 16);
  context.lineTo(-12, 21);
  context.lineTo(-18, 21);
  context.moveTo(3, 16);
  context.lineTo(4, 21);
  context.lineTo(10, 21);
  context.stroke();
  context.restore();
  drawArcadeAnswer(context, target.x, y - 42, target.answer);
}

function drawArcadeFish(context, target) {
  const direction = target.speed >= 0 ? 1 : -1;
  context.save();
  context.translate(target.x, target.y);
  context.scale(direction, 1);
  context.fillStyle = target.color;
  context.beginPath();
  context.moveTo(-22, 0);
  context.lineTo(-42, -15);
  context.lineTo(-39, 15);
  context.closePath();
  context.fill();
  context.beginPath();
  context.ellipse(0, 0, 27, 18, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = 'rgba(255,255,255,.34)';
  context.beginPath();
  context.moveTo(-5, -2);
  context.lineTo(5, -18);
  context.lineTo(13, -2);
  context.closePath();
  context.fill();
  context.fillStyle = '#fff';
  context.beginPath();
  context.arc(14, -5, 4, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#253348';
  context.beginPath();
  context.arc(15, -5, 1.8, 0, Math.PI * 2);
  context.fill();
  context.restore();
  drawArcadeAnswer(context, target.x, target.y + 1, target.answer, 'rgba(255,255,255,.92)');
}

function drawArcadeTennis(context) {
  context.fillStyle = '#26875f';
  context.fillRect(22, 28, ARCADE_WIDTH - 44, ARCADE_HEIGHT - 56);
  context.strokeStyle = 'rgba(255,255,255,.82)';
  context.lineWidth = 2;
  context.strokeRect(34, 40, ARCADE_WIDTH - 68, ARCADE_HEIGHT - 80);
  context.setLineDash([6, 5]);
  context.beginPath();
  context.moveTo(320, 40);
  context.lineTo(320, ARCADE_HEIGHT - 40);
  context.stroke();
  context.setLineDash([]);

  const paddleY = arcade.paddleY || 200;
  context.fillStyle = '#f6d46b';
  context.fillRect(62, paddleY - 38, 12, 76);
  context.fillStyle = '#f5f7fb';
  context.fillRect(566, 164 + Math.sin(arcade.animationTime * 3) * 45, 12, 72);
  const ballX = 320 + Math.sin(arcade.animationTime * 2.5) * 100;
  const ballY = 200 + Math.sin(arcade.animationTime * 4) * 72;
  context.fillStyle = '#fff';
  context.beginPath();
  context.arc(ballX, ballY, 8, 0, Math.PI * 2);
  context.fill();

  arcade.targets.forEach((target) => {
    context.fillStyle = 'rgba(255,255,255,.94)';
    context.strokeStyle = target.color;
    context.lineWidth = 4;
    context.beginPath();
    context.arc(target.x, target.y, 34, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.fillStyle = '#253348';
    context.font = '700 19px Segoe UI, Arial, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(String(target.answer), target.x, target.y);
  });
}

function drawArcadeBrickBreaker(context) {
  context.fillStyle = '#172746';
  context.fillRect(0, 0, ARCADE_WIDTH, ARCADE_HEIGHT);
  context.fillStyle = 'rgba(255,255,255,.04)';
  for (let x = 20; x < ARCADE_WIDTH; x += 40) context.fillRect(x, 0, 1, ARCADE_HEIGHT);
  for (let y = 12; y < ARCADE_HEIGHT; y += 40) context.fillRect(0, y, ARCADE_WIDTH, 1);
  arcade.bricks.forEach((brick) => {
    if (!brick.active) return;
    context.fillStyle = brick.color;
    context.shadowColor = brick.color;
    context.shadowBlur = 7;
    context.fillRect(brick.x, brick.y, brick.width, brick.height);
    context.shadowBlur = 0;
  });
  const paddleWidth = 116;
  const paddleX = Math.max(paddleWidth / 2 + 5, Math.min(ARCADE_WIDTH - paddleWidth / 2 - 5, arcade.paddleX));
  const paddleY = ARCADE_HEIGHT - 34;
  context.fillStyle = '#fafff0';
  context.shadowColor = '#c9b8ff';
  context.shadowBlur = 12;
  context.beginPath();
  context.moveTo(paddleX - paddleWidth / 2 + 8, paddleY);
  context.lineTo(paddleX + paddleWidth / 2 - 8, paddleY);
  context.arcTo(paddleX + paddleWidth / 2, paddleY, paddleX + paddleWidth / 2, paddleY + 8, 8);
  context.lineTo(paddleX + paddleWidth / 2, paddleY + 6);
  context.arcTo(paddleX + paddleWidth / 2, paddleY + 14, paddleX + paddleWidth / 2 - 8, paddleY + 14, 8);
  context.lineTo(paddleX - paddleWidth / 2 + 8, paddleY + 14);
  context.arcTo(paddleX - paddleWidth / 2, paddleY + 14, paddleX - paddleWidth / 2, paddleY + 6, 8);
  context.lineTo(paddleX - paddleWidth / 2, paddleY + 8);
  context.arcTo(paddleX - paddleWidth / 2, paddleY, paddleX - paddleWidth / 2 + 8, paddleY, 8);
  context.closePath();
  context.fill();
  context.shadowBlur = 0;

  const balls = arcade.balls.length ? arcade.balls : [{ x: paddleX, y: paddleY - 9 }];
  balls.forEach((ball) => {
    context.fillStyle = 'rgba(202,176,255,.36)';
    context.beginPath();
    context.moveTo(ball.x, ball.y);
    context.lineTo(ball.x - ball.vx * .07, ball.y - ball.vy * .07);
    context.lineTo(ball.x - ball.vx * .07 - 9, ball.y - ball.vy * .07 + 8);
    context.closePath();
    context.fill();
    context.fillStyle = '#fff';
    context.shadowColor = '#c38cff';
    context.shadowBlur = 14;
    context.beginPath();
    context.arc(ball.x, ball.y, 8, 0, Math.PI * 2);
    context.fill();
    context.shadowBlur = 0;
  });
}

function renderArcadeScene() {
  if (!arcade) return;
  if (arcade.id === 'tictactoe' || arcade.id === 'memory') return;
  const canvas = document.getElementById('arcade-canvas');
  const context = canvas.getContext('2d');
  if (!context) {
    console.error('Could not render math arcade game: canvas is unavailable.');
    return;
  }
  context.clearRect(0, 0, ARCADE_WIDTH, ARCADE_HEIGHT);
  context.fillStyle = arcade.surface || '#fbfbfe';
  context.fillRect(0, 0, ARCADE_WIDTH, ARCADE_HEIGHT);
  if (arcade.id === 'tennis') {
    drawArcadeTennis(context);
    return;
  }
  if (arcade.id === 'brickbreaker') {
    drawArcadeBrickBreaker(context);
    return;
  }
  if (arcade.id === 'fish') {
    const water = context.createLinearGradient(0, 0, 0, ARCADE_HEIGHT);
    water.addColorStop(0, '#b9ebf5');
    water.addColorStop(1, '#e3f7ef');
    context.fillStyle = water;
    context.fillRect(0, 0, ARCADE_WIDTH, ARCADE_HEIGHT);
    context.fillStyle = 'rgba(255,255,255,.58)';
    for (let index = 0; index < 12; index++) {
      const x = (index * 67 + 24) % ARCADE_WIDTH;
      const y = ARCADE_HEIGHT - ((arcade.animationTime * 24 + index * 43) % ARCADE_HEIGHT);
      context.beginPath();
      context.arc(x, y, 4 + index % 4, 0, Math.PI * 2);
      context.fill();
    }
    context.fillStyle = 'rgba(46,145,111,.42)';
    for (let x = 12; x < ARCADE_WIDTH; x += 38) {
      context.fillRect(x, ARCADE_HEIGHT - 20 - (x % 3) * 5, 3, 18);
    }
  } else if (arcade.id === 'balloon') {
    context.fillStyle = 'rgba(114,173,222,.13)';
    [[105, 50], [310, 78], [525, 46]].forEach(([x, y]) => {
      context.beginPath();
      context.arc(x, y, 22, 0, Math.PI * 2);
      context.arc(x + 24, y + 5, 17, 0, Math.PI * 2);
      context.arc(x - 20, y + 8, 15, 0, Math.PI * 2);
      context.fill();
    });
  } else {
    context.fillStyle = 'rgba(69,168,124,.2)';
    context.fillRect(0, ARCADE_HEIGHT - 20, ARCADE_WIDTH, 20);
    context.fillStyle = 'rgba(69,168,124,.35)';
    for (let x = 14; x < ARCADE_WIDTH; x += 38) {
      context.fillRect(x, ARCADE_HEIGHT - 33 - (x % 3) * 5, 3, 16);
    }
  }
  arcade.targets.forEach((target, index) => {
    if (arcade.id === 'balloon') drawArcadeBalloon(context, target);
    else if (arcade.id === 'fish') drawArcadeFish(context, target);
    else drawArcadeDuck(context, target, index);
  });
}

function updateArcadeUi() {
  if (!arcade) return;
  document.getElementById('arcade-score').textContent = arcade.score;
  document.getElementById('arcade-time').textContent = Math.ceil(arcade.timeLeft);
  document.getElementById('arcade-best').textContent = state.gameBest[arcade.id] || 0;
  document.getElementById('arcade-pause').textContent = t(arcade.paused ? 'arcade_resume' : 'arcade_pause');
  document.getElementById('arcade-pause').disabled = arcade.finished;
  const answerLocked = arcade.paused || arcade.finished ||
    (arcade.id === 'tictactoe' && arcade.turnUnlocked) ||
    (arcade.id === 'memory' && (arcade.turnUnlocked || arcade.mismatchTime > 0)) ||
    (arcade.id === 'brickbreaker' && !arcade.ballStuck);
  document.querySelectorAll('#arcade-answers button').forEach((button) => {
    button.disabled = answerLocked;
  });
  if (arcade.id === 'tictactoe') {
    document.querySelectorAll('#arcade-tic-board [data-ttt-cell]').forEach((button) => {
      const index = Number(button.dataset.tttCell);
      button.disabled = arcade.paused || arcade.finished || !arcade.turnUnlocked || Boolean(arcade.board[index]);
    });
  }
  if (arcade.id === 'memory') {
    document.querySelectorAll('#arcade-memory-board [data-memory-card]').forEach((button) => {
      const card = arcade.cards[Number(button.dataset.memoryCard)];
      button.disabled = arcade.paused || arcade.finished || !arcade.turnUnlocked ||
        arcade.selectedCards.length >= 2 || card.matched;
    });
  }
  document.getElementById('arcade-hint').disabled = arcade.finished;
  const overlay = document.getElementById('arcade-overlay');
  overlay.hidden = !arcade.paused && !arcade.finished;
  document.getElementById('arcade-overlay-title').textContent = t(arcade.finished
    ? arcade.finishTitleKey || 'arcade_game_over' : 'arcade_paused');
  document.getElementById('arcade-overlay-message').textContent = arcade.finished
    ? formatMessage('arcade_final_score', { score: arcade.score }) : '';
}

function saveArcadeBest() {
  const previousBest = state.gameBest[arcade.id] || 0;
  if (arcade.score <= previousBest) return;
  state.gameBest[arcade.id] = arcade.score;
  saveState();
  renderGames();
}

function handleArcadeChoice(answer) {
  if (!arcade || arcade.paused || arcade.finished) return;
  if ((arcade.id === 'tictactoe' && arcade.turnUnlocked) ||
      (arcade.id === 'memory' && arcade.turnUnlocked) ||
      (arcade.id === 'brickbreaker' && !arcade.ballStuck)) return;
  const feedback = document.getElementById('arcade-feedback');
  if (Number(answer) !== arcade.question.answer) {
    feedback.textContent = t('arcade_wrong');
    return;
  }
  if (arcade.id === 'tictactoe') {
    arcade.score += 5;
    arcade.turnUnlocked = true;
    renderTicTacToeBoard();
    feedback.textContent = t('ttt_pick_square');
    saveArcadeBest();
    updateArcadeUi();
    return;
  }
  if (arcade.id === 'memory') {
    arcade.score += 5;
    arcade.turnUnlocked = true;
    renderMemoryBoard();
    feedback.textContent = t('memory_pick_cards');
    saveArcadeBest();
    updateArcadeUi();
    return;
  }
  if (arcade.id === 'brickbreaker') {
    arcade.score += 10;
    launchBrickBalls();
    feedback.textContent = t('brick_launched');
    saveArcadeBest();
    updateArcadeUi();
    return;
  }
  arcade.score += 10;
  updateArcadeQuestion();
  feedback.textContent = t('arcade_correct');
  saveArcadeBest();
  updateArcadeUi();
}

function finishArcadeGame(titleKey = 'arcade_game_over') {
  if (!arcade || arcade.finished) return;
  arcade.finished = true;
  arcade.finishTitleKey = titleKey;
  saveArcadeBest();
  updateArcadeUi();
}

function closeArcadeGame() {
  const gameId = arcade?.id;
  cancelAnimationFrame(arcadeFrame);
  arcade = null;
  document.getElementById('arcade-modal').hidden = true;
  if (gameId) document.querySelector(`[data-game="${gameId}"]`)?.focus();
}

function renderProgress() {
  const accuracy = state.solved ? `${Math.round(state.stars / state.solved * 100)}%` : '—';
  document.getElementById('progress-overview').innerHTML = `
    <article class="progress-box"><span>${t('total_points')}</span><b>${state.points} <small>${t('points')}</small></b></article>
    <article class="progress-box"><span>${t('problems_solved')}</span><b>${state.solved}</b></article>
    <article class="progress-box"><span>${t('accuracy')}</span><b>${accuracy}</b></article>`;
}

function showPage(page) {
  document.querySelectorAll('.page-view').forEach((view) => view.classList.toggle('active', view.id === `page-${page}`));
  document.querySelectorAll('.nav-link').forEach((link) => link.classList.toggle('active', link.dataset.pageLink === page));
  const activeLink = document.querySelector(`.nav-link[data-page-link="${page}"]`);
  const label = activeLink?.querySelector('[data-i18n]');
  document.getElementById('current-section').textContent = label ? t(label.dataset.i18n) : t('home');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function newQuestion(skillId) {
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const level = state.level;
  switch (skillId) {
    case 'addition': { const a = rand(2, 10 + level * 15), b = rand(2, 8 + level * 12); return { text: `${a} + ${b} = ?`, answer: a + b, hint: 'q_add_hint' }; }
    case 'subtraction': { const a = rand(15, 20 + level * 25), b = rand(2, Math.min(10 + level * 10, a - 1)); return { text: `${a} − ${b} = ?`, answer: a - b, hint: 'q_sub_hint' }; }
    case 'multiplication': { const a = rand(2, 5 + level * 2), b = rand(2, 5 + level * 2); return { text: `${a} × ${b} = ?`, answer: a * b, hint: 'q_mul_hint' }; }
    case 'division': { const b = rand(2, 5 + level * 2), answer = rand(2, 5 + level * 2); return { text: `${b * answer} ÷ ${b} = ?`, answer, hint: 'q_div_hint' }; }
    case 'longDivision': {
      const divisor = rand(2, 4 + level), answer = rand(Math.max(2, Math.ceil(10 / divisor)), 8 + level * 3), dividend = divisor * answer;
      const text = t('long_prompt').replace('{dividend}', dividend).replace('{divisor}', divisor);
      return { text, answer, hintText: longDivisionHint(dividend, divisor), hint: 'q_long_hint' };
    }
    case 'fractions': {
      const denominator = [2, 3, 4, 5, 6, 8, 10][rand(0, 6)];
      const numerator = rand(1, denominator - 1);
      const multiplier = rand(2, 5 + level);
      const total = denominator * multiplier;
      const text = t('fraction_prompt').replace('{numerator}', numerator).replace('{denominator}', denominator).replace('{total}', total);
      return { text, answer: numerator * multiplier, visualization: { numerator, denominator, total, perGroup: multiplier }, hint: 'q_fraction_hint' };
    }
    case 'wordProblems': {
      const difficultyLevel = state.startingLevel;
      const difficulty = difficultyLevel === 1 ? 'difficulty_easy' : difficultyLevel === 2 ? 'difficulty_medium' : 'difficulty_hard';
      const variant = rand(0, 2);
      if (difficultyLevel === 1) {
        if (variant === 0) {
          const units = rand(2, 8), count = rand(2, 5);
          return { text: formatMessage('word_easy_pack', { units, count }), answer: units * count, difficulty, hint: 'q_word_hint' };
        }
        if (variant === 1) {
          const first = rand(3, 18), second = rand(2, 14);
          return { text: formatMessage('word_easy_fruit', { first, second }), answer: first + second, difficulty, hint: 'q_word_hint' };
        }
        const groups = rand(2, 6), each = rand(2, 9), total = groups * each;
        return { text: formatMessage('word_easy_share', { total, groups }), answer: each, difficulty, hint: 'q_word_hint' };
      }
      if (difficultyLevel === 2) {
        if (variant === 0) {
          const price = rand(5, 14), count = rand(2, 5), paid = price * count + rand(5, 20);
          return { text: formatMessage('word_medium_change', { price, count, paid }), answer: paid - price * count, difficulty, hint: 'q_word_hint' };
        }
        if (variant === 1) {
          const perTray = rand(6, 18), trays = rand(3, 7), sold = rand(4, perTray * trays - 1);
          return { text: formatMessage('word_medium_baker', { perTray, trays, sold }), answer: perTray * trays - sold, difficulty, hint: 'q_word_hint' };
        }
        const stages = rand(2, 6), distance = stages * rand(8, 24);
        return { text: formatMessage('word_medium_trip', { distance, stages }), answer: distance / stages, difficulty, hint: 'q_word_hint' };
      }
      if (variant === 0) {
        const perBox = rand(12, 35), boxes = rand(4, 12), extra = rand(2, 19);
        return { text: formatMessage('word_hard_school', { perBox, boxes, extra }), answer: perBox * boxes + extra, difficulty, hint: 'q_word_hint' };
      }
      if (variant === 1) {
        const teams = rand(3, 8), each = rand(18, 60), total = teams * each, spent = rand(3, each - 1);
        return { text: formatMessage('word_hard_team', { total, teams, spent }), answer: each - spent, difficulty, hint: 'q_word_hint' };
      }
      const rows = rand(8, 20), seats = rand(10, 24), reserved = rand(12, rows * seats - 1);
      return { text: formatMessage('word_hard_theater', { rows, seats, reserved }), answer: rows * seats - reserved, difficulty, hint: 'q_word_hint' };
    }
    case 'distance': {
      const speed = rand(3, 8 + level * 2), time = rand(2, 5);
      const distance = speed * time;
      return {
        text: t('distance_prompt').replace('{distance}', distance).replace('{time}', time),
        answer: speed, visualization: { distance, time, speed }, hint: 'q_distance_hint'
      };
    }
    case 'volume': {
      const length = rand(2, 3 + level), width = rand(2, 4), height = rand(2, 5);
      const text = t('volume_prompt').replace('{length}', length).replace('{width}', width).replace('{height}', height);
      return { text, answer: length * width * height, visualization: { length, width, height }, hint: 'q_volume_hint' };
    }
    default: { const a = rand(2, 20), b = rand(2, 15); return { text: `${a} + ${b} = ?`, answer: a + b, hint: 'q_add_hint' }; }
  }
}

function formatMessage(key, values) {
  return Object.entries(values).reduce((message, [name, value]) => message.split(`{${name}}`).join(String(value)), t(key));
}

function longDivisionHint(dividend, divisor) {
  const digits = String(dividend);
  const prefixLength = Number(digits[0]) < divisor ? 2 : 1;
  const prefix = Number(digits.slice(0, prefixLength));
  const nextDigit = digits[prefixLength];
  if (nextDigit === undefined) {
    const times = Math.floor(prefix / divisor);
    const remainder = prefix % divisor;
    return t('long_hint_final')
      .replace('{divisor}', divisor)
      .replace('{prefix}', prefix)
      .replace('{times}', times)
      .replace('{product}', times * divisor)
      .replace('{remainder}', remainder);
  }
  const times = Math.floor(prefix / divisor);
  const remainder = prefix % divisor;
  const next = remainder * 10 + Number(nextDigit);
  return t('long_hint_template')
    .replace('{divisor}', divisor)
    .replace('{prefix}', prefix)
    .replace('{times}', times)
    .replace('{remainder}', remainder)
    .replace('{nextDigit}', nextDigit)
    .replace('{next}', next);
}

function startQuiz(skillId, gameId = '', dailyChallenge = false) {
  clearInterval(quizTimer);
  activeSkill = skillId;
  const timedGame = ['quick', 'fraction', 'speed'].includes(gameId);
  quiz = {
    index: 0, score: 0, correct: 0, skillsSolved: {}, total: timedGame ? 8 : 5,
    gameId, dailyChallenge, completed: false, seconds: timedGame ? 30 : 0, question: newQuestion(skillId)
  };
  document.getElementById('quiz-modal').hidden = false;
  document.getElementById('quiz-feedback').textContent = '';
  document.getElementById('quiz-feedback').className = 'quiz-feedback';
  document.getElementById('quiz-hint').hidden = true;
  updateQuizLabels();
  document.getElementById('answer-input').value = '';
  document.getElementById('answer-input').focus();
  persistActiveQuiz();
  if (quiz.seconds) {
    quizTimer = setInterval(() => {
      if (!quiz || quiz.completed) return;
      quiz.seconds--;
      updateQuizLabels();
      if (quiz.seconds <= 0) finishQuiz(true);
    }, 1000);
  }
}

function updateQuizLabels() {
  const skill = skillInfo.find((item) => item.id === activeSkill) || skillInfo[0];
  document.getElementById('quiz-icon').textContent = skill.icon;
  document.getElementById('quiz-skill-name').textContent = skill.title[state.language].toLocaleUpperCase();
  document.getElementById('quiz-title').textContent = quiz?.completed ? t('quiz_complete') : t('quiz_title');
  const difficulty = document.getElementById('quiz-difficulty');
  difficulty.hidden = !quiz.question.difficulty || quiz.completed;
  difficulty.textContent = quiz.question.difficulty ? t(quiz.question.difficulty) : '';
  document.getElementById('open-workpad').hidden = activeSkill !== 'longDivision' || quiz.completed;
  document.getElementById('share-to-notes').hidden = activeSkill !== 'longDivision' || quiz.completed;
  document.getElementById('notes-share-help').hidden = activeSkill !== 'longDivision' || quiz.completed;
  document.getElementById('open-fraction-visualizer').hidden = activeSkill !== 'fractions' || quiz.completed;
  document.getElementById('open-shape-visualizer').hidden = activeSkill !== 'volume' || quiz.completed;
  document.getElementById('workpad-panel').hidden = activeSkill !== 'longDivision' || !quiz.workpadOpen || quiz.completed;
  if (!document.getElementById('workpad-panel').hidden) requestAnimationFrame(resizeWorkpadCanvas);
  document.getElementById('quiz-step-label').textContent = quiz?.completed
    ? t('finish')
    : `${state.language === 'ar' ? 'السؤال' : state.language === 'sv' ? 'FRÅGA' : 'QUESTION'} ${quiz.index + 1} ${state.language === 'ar' ? 'من' : state.language === 'sv' ? 'AV' : 'OF'} ${quiz.total}`;
  document.getElementById('quiz-score-label').textContent = `✦ ${quiz.score} XP`;
  const timer = document.getElementById('quiz-timer');
  timer.hidden = !quiz.seconds || quiz.completed;
  timer.textContent = `${t('time_left')} ${quiz.seconds}s`;
  document.getElementById('quiz-track-fill').style.width = `${quiz.completed ? 100 : (quiz.index / quiz.total) * 100}%`;
  document.getElementById('question-text').textContent = quiz.completed ? t('completed_message') : quiz.question.text;
  const distanceVisualization = document.getElementById('distance-visualization');
  distanceVisualization.hidden = activeSkill !== 'distance' || quiz.completed;
  if (!distanceVisualization.hidden) renderDistanceVisualization();
  document.getElementById('answer-input').hidden = quiz.completed;
  document.getElementById('check-answer').innerHTML = `<span>${quiz.completed ? t('close') : quiz.lastCorrect ? (quiz.index + 1 >= quiz.total ? t('finish') : t('next_question')) : t('check_answer')}</span><span>→</span>`;
  document.getElementById('hint-button').hidden = quiz.completed;
  document.querySelector('.quiz-reward').hidden = quiz.completed;
}

function checkAnswer() {
  if (!quiz) return;
  const input = document.getElementById('answer-input');
  const feedback = document.getElementById('quiz-feedback');
  if (quiz.completed) {
    document.getElementById('quiz-modal').hidden = true;
    quiz = null;
    return;
  }
  if (quiz.lastCorrect) {
    quiz.index++;
    quiz.lastCorrect = false;
    if (quiz.index >= quiz.total) {
      finishQuiz();
      return;
    }
    if (quiz.gameId === 'mix') activeSkill = skillInfo[Math.floor(Math.random() * skillInfo.length)].id;
    if (activeSkill === 'longDivision') {
      quiz.workpadOpen = false;
      quiz.workpadPaths = [];
    }
    quiz.question = newQuestion(activeSkill);
    quiz.shapeLab = null;
    document.getElementById('shape-modal').hidden = true;
    document.getElementById('shape-hint').hidden = true;
    input.value = '';
    feedback.textContent = '';
    feedback.className = 'quiz-feedback';
    document.getElementById('quiz-hint').hidden = true;
    updateQuizLabels();
    persistActiveQuiz();
    input.focus();
    return;
  }
  if (input.value.trim() === '') {
    feedback.textContent = t('incorrect');
    feedback.className = 'quiz-feedback incorrect';
    input.focus();
    return;
  }
  if (Number(input.value) === quiz.question.answer) {
    quiz.score += 25;
    quiz.correct++;
    quiz.skillsSolved[activeSkill] = (quiz.skillsSolved[activeSkill] || 0) + 1;
    quiz.lastCorrect = true;
    feedback.textContent = t('correct');
    feedback.className = 'quiz-feedback correct';
    document.getElementById('check-answer').innerHTML = `<span>${quiz.index + 1 >= quiz.total ? t('finish') : t('next_question')}</span><span>→</span>`;
    document.getElementById('quiz-score-label').textContent = `✦ ${quiz.score} XP`;
    persistActiveQuiz();
  } else {
    feedback.textContent = t('incorrect');
    feedback.className = 'quiz-feedback incorrect';
    input.select();
  }
}

function finishQuiz(timedOut = false) {
  clearInterval(quizTimer);
  const oldPoints = state.points;
  state.points += quiz.score;
  state.stars += quiz.correct;
  state.solved += quiz.correct;
  const today = todayKey();
  if (state.dailyDate !== today) {
    state.daily = 0;
    state.dailyDate = today;
  }
  if (quiz.dailyChallenge) state.daily += quiz.correct;
  if (quiz.correct > 0 && state.lastPracticeDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    state.streak = state.lastPracticeDate === todayKey(yesterday) ? state.streak + 1 : 1;
    state.lastPracticeDate = today;
  }
  Object.entries(quiz.skillsSolved).forEach(([skill, count]) => {
    state.skillSolved[skill] = (state.skillSolved[skill] || 0) + count;
  });
  state.level = Math.min(4, Math.max(state.level, state.startingLevel + Math.floor(state.points / 500)));
  if (quiz.gameId) state.gameBest[quiz.gameId] = Math.max(state.gameBest[quiz.gameId] || 0, quiz.score);
  quiz.completed = true;
  quiz.lastCorrect = false;
  state.activeQuiz = null;
  saveState();
  renderStats();
  applyProfile();
  renderSkills();
  renderProgress();
  renderGames();
  updateQuizLabels();
  document.getElementById('quiz-feedback').textContent = timedOut ? `${t('time_up')} +${quiz.score} XP` : state.points >= 500 && oldPoints < 500 ? t('champion_unlocked') : `${t('correct').split('.')[0]}! +${quiz.score} XP`;
  document.getElementById('quiz-feedback').className = 'quiz-feedback correct';
}

function showFractionVisualizer() {
  let visualization = quiz.question.visualization;
  if (!visualization) {
    const fraction = quiz.question.text.match(/(\d+)\s*\/\s*(\d+)/);
    const numbers = [...quiz.question.text.matchAll(/\d+/g)].map((match) => Number(match[0]));
    const numerator = fraction ? Number(fraction[1]) : 1;
    const denominator = fraction ? Number(fraction[2]) : 2;
    const total = fraction ? numbers[2] : numbers[0];
    if (!total || total % denominator !== 0) {
      showToast('This saved fraction cannot be visualized.');
      return;
    }
    visualization = { numerator, denominator, total, perGroup: total / denominator };
    quiz.question.visualization = visualization;
    persistActiveQuiz();
  }
  const { numerator, denominator, total, perGroup } = visualization;
  document.getElementById('fraction-problem').textContent = quiz.question.text;
  document.getElementById('fraction-groups').innerHTML = Array.from({ length: denominator }, (_, group) => {
    const units = Array.from({ length: perGroup }, () => '<i></i>').join('');
    return `<div class="fraction-group ${group < numerator ? 'fraction-selected' : ''}"><span class="fraction-group-label">${group + 1}</span><div class="fraction-group-units">${units}</div></div>`;
  }).join('');
  document.getElementById('fraction-equation').textContent = `${numerator}/${denominator} × ${total} = ${quiz.question.answer}`;
  document.getElementById('fraction-explanation').textContent = formatMessage('fraction_explanation_template', {
    total, denominator, perGroup, numerator, answer: quiz.question.answer
  });
  document.getElementById('fraction-modal').hidden = false;
  document.getElementById('fraction-modal-close').focus();
}

function showShapeVisualizer() {
  let visualization = quiz.question.visualization;
  if (!visualization) {
    const dimensions = quiz.question.text.match(/(\d+)\s*cm\s*×\s*(\d+)\s*cm\s*×\s*(\d+)\s*cm/);
    if (!dimensions) {
      showToast('This saved shape problem cannot be visualized.');
      return;
    }
    visualization = { length: Number(dimensions[1]), width: Number(dimensions[2]), height: Number(dimensions[3]) };
    quiz.question.visualization = visualization;
    persistActiveQuiz();
  }
  const { length, width, height } = visualization;
  if (!quiz.shapeLab
      || quiz.shapeLab.questionText !== quiz.question.text
      || quiz.shapeLab.length !== length
      || quiz.shapeLab.width !== width
      || quiz.shapeLab.height !== height
      || !Array.isArray(quiz.shapeLab.cells)
      || quiz.shapeLab.cells.length !== width * height) {
    quiz.shapeLab = {
      questionText: quiz.question.text, length, width, height, activeLayer: 0, cells: Array(width * height).fill(true)
    };
    persistActiveQuiz();
  }
  renderShapeVisualizer();
  document.getElementById('shape-modal').hidden = false;
  document.getElementById('shape-modal-close').focus();
}

function renderShapeVisualizer() {
  const lab = quiz.shapeLab;
  const layerButtons = document.getElementById('shape-layer-buttons');
  layerButtons.innerHTML = Array.from({ length: lab.length }, (_, layer) =>
    `<button class="layer-button ${lab.activeLayer === layer ? 'active' : ''}" data-layer="${layer}" aria-pressed="${lab.activeLayer === layer}">${layer + 1}</button>`
  ).join('');
  const layerStatus = formatMessage('shape_layer_status', { current: lab.activeLayer + 1, total: lab.length });
  document.getElementById('shape-layer-status').textContent = layerStatus;
  const layerStack = document.getElementById('shape-layer-stack');
  layerStack.setAttribute('aria-label', layerStatus);
  layerStack.innerHTML = Array.from({ length: lab.length }, (_, layer) => {
    const cells = lab.cells.map((present) => `<i class="${present ? 'filled' : ''}"></i>`).join('');
    return `<span class="shape-layer-preview ${lab.activeLayer === layer ? 'active' : ''}" aria-hidden="true"><b>${layer + 1}</b><span class="shape-layer-preview-grid" style="grid-template-columns:repeat(${lab.width}, minmax(0, 1fr))">${cells}</span></span>`;
  }).join('');
  const grid = document.getElementById('shape-cross-section');
  grid.style.gridTemplateColumns = `repeat(${lab.width}, minmax(34px, 1fr))`;
  grid.innerHTML = lab.cells.map((present, index) =>
    `<button class="shape-cell ${present ? 'filled' : 'removed'}" data-cell-index="${index}" aria-pressed="${present}" aria-label="${present ? 'Remove' : 'Restore'} unit square ${index + 1}"><span>${present ? '1' : '+'}</span></button>`
  ).join('');
  const area = lab.cells.filter(Boolean).length;
  document.getElementById('shape-problem').textContent = quiz.question.text;
  document.getElementById('shape-area-value').textContent = formatMessage('shape_area_units', { count: area });
  document.getElementById('shape-layer-count').textContent = lab.length;
  document.getElementById('shape-volume-value').textContent = formatMessage('shape_volume_units', { count: area * lab.length });
}

function renderDistanceVisualization() {
  let visualization = quiz.question.visualization;
  if (!visualization) {
    const [distance, time] = [...quiz.question.text.matchAll(/\d+/g)].map((match) => Number(match[0]));
    if (!distance || !time) {
      showToast('This saved distance problem cannot be visualized.');
      return;
    }
    visualization = { distance, time, speed: distance / time };
    quiz.question.visualization = visualization;
    persistActiveQuiz();
  }
  const { distance, time } = visualization;
  document.getElementById('distance-total').textContent = `${distance} ${t('distance_distance_unit')}`;
  document.getElementById('distance-time').textContent = `${time} ${t('distance_hour_unit')}`;
  const segments = document.getElementById('distance-segments');
  segments.style.gridTemplateColumns = `repeat(${time}, minmax(0, 1fr))`;
  segments.innerHTML = Array.from({ length: time }, (_, index) =>
    `<div class="distance-segment"><b>? ${t('distance_distance_unit')}</b><small>${index + 1} ${t('distance_hour_unit')}</small></div>`
  ).join('');
  document.getElementById('distance-equation').textContent = formatMessage('distance_formula', { distance, time });
  document.getElementById('distance-route').setAttribute('aria-label', formatMessage('distance_route_aria', { time }));
}

async function shareLongDivisionProblem() {
  if (!quiz || activeSkill !== 'longDivision') return;
  const problem = quiz.question.text;
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: t('long_division_workpad'), text: problem });
    } catch (error) {
      if (error.name === 'AbortError') return;
      console.error('Could not share the long-division problem.', error);
      showToast(t('notes_share_failed'));
    }
    return;
  }
  if (!navigator.clipboard?.writeText) {
    showToast(t('notes_share_unavailable'));
    return;
  }
  try {
    await navigator.clipboard.writeText(problem);
    showToast(t('problem_copied'));
  } catch (error) {
    console.error('Could not copy the long-division problem.', error);
    showToast(t('notes_copy_failed'));
  }
}

function resizeWorkpadCanvas() {
  const canvas = document.getElementById('workpad-canvas');
  if (!canvas || document.getElementById('workpad-panel').hidden) return;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * ratio);
  canvas.height = Math.round(rect.height * ratio);
  const context = canvas.getContext('2d');
  context.scale(ratio, ratio);
  context.lineWidth = 2.4;
  context.lineCap = 'round';
  context.lineJoin = 'round';
  context.strokeStyle = document.body.classList.contains('dark') ? '#f0eff7' : '#38334d';
  const paths = quiz?.workpadPaths || [];
  paths.forEach((path) => {
    if (!path.length) return;
    context.beginPath();
    context.moveTo(path[0].x * rect.width, path[0].y * rect.height);
    path.slice(1).forEach((point) => context.lineTo(point.x * rect.width, point.y * rect.height));
    context.stroke();
  });
}

function closeToolModal(id) {
  document.getElementById(id).hidden = true;
}

let workpadDrawing = false;
let shapeDrag = null;
let suppressShapeCellClick = false;

document.getElementById('toggle-times-tables').addEventListener('click', () => {
  const grid = document.getElementById('times-tables-grid');
  grid.hidden = !grid.hidden;
  updateTimesTableToggle();
});
document.getElementById('open-workpad').addEventListener('click', () => {
  quiz.workpadOpen = true;
  document.getElementById('workpad-panel').hidden = false;
  requestAnimationFrame(resizeWorkpadCanvas);
  persistActiveQuiz();
});
document.getElementById('share-to-notes').addEventListener('click', shareLongDivisionProblem);
document.getElementById('clear-workpad').addEventListener('click', () => {
  if (!quiz) return;
  quiz.workpadPaths = [];
  resizeWorkpadCanvas();
  persistActiveQuiz();
});
document.getElementById('workpad-canvas').addEventListener('pointerdown', (event) => {
  if (!quiz?.workpadOpen) return;
  event.preventDefault();
  workpadDrawing = true;
  quiz.workpadPaths = quiz.workpadPaths || [];
  quiz.workpadPaths.push([]);
  const rect = event.currentTarget.getBoundingClientRect();
  quiz.workpadPaths[quiz.workpadPaths.length - 1].push({
    x: (event.clientX - rect.left) / rect.width,
    y: (event.clientY - rect.top) / rect.height
  });
  event.currentTarget.setPointerCapture(event.pointerId);
  resizeWorkpadCanvas();
});
document.getElementById('workpad-canvas').addEventListener('pointermove', (event) => {
  if (!workpadDrawing || !quiz) return;
  const canvas = event.currentTarget;
  const rect = canvas.getBoundingClientRect();
  const path = quiz.workpadPaths[quiz.workpadPaths.length - 1];
  path.push({ x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height });
  resizeWorkpadCanvas();
});
document.getElementById('workpad-canvas').addEventListener('pointerup', () => {
  if (!workpadDrawing) return;
  workpadDrawing = false;
  persistActiveQuiz();
});
document.getElementById('workpad-canvas').addEventListener('pointercancel', () => { workpadDrawing = false; });
document.getElementById('open-fraction-visualizer').addEventListener('click', showFractionVisualizer);
document.getElementById('fraction-modal-close').addEventListener('click', () => closeToolModal('fraction-modal'));
document.getElementById('fraction-modal-done').addEventListener('click', () => closeToolModal('fraction-modal'));
document.getElementById('fraction-modal').addEventListener('click', (event) => {
  if (event.target.id === 'fraction-modal') closeToolModal('fraction-modal');
});
document.getElementById('open-shape-visualizer').addEventListener('click', showShapeVisualizer);
document.getElementById('shape-modal-close').addEventListener('click', () => closeToolModal('shape-modal'));
document.getElementById('shape-modal').addEventListener('click', (event) => {
  if (event.target.id === 'shape-modal') closeToolModal('shape-modal');
});
document.getElementById('shape-layer-buttons').addEventListener('click', (event) => {
  const button = event.target.closest('[data-layer]');
  if (!button || !quiz?.shapeLab) return;
  quiz.shapeLab.activeLayer = Number(button.dataset.layer);
  renderShapeVisualizer();
  persistActiveQuiz();
});
document.getElementById('shape-cross-section').addEventListener('click', (event) => {
  if (suppressShapeCellClick) return;
  const cell = event.target.closest('[data-cell-index]');
  if (!cell || !quiz?.shapeLab) return;
  const index = Number(cell.dataset.cellIndex);
  quiz.shapeLab.cells[index] = !quiz.shapeLab.cells[index];
  renderShapeVisualizer();
  persistActiveQuiz();
});
document.getElementById('shape-cross-section').addEventListener('pointerdown', (event) => {
  const cell = event.target.closest('.shape-cell');
  if (!cell || !quiz?.shapeLab) return;
  const index = Number(cell.dataset.cellIndex);
  if (!quiz.shapeLab.cells[index]) return;
  shapeDrag = { index, x: event.clientX, y: event.clientY, moved: false };
});
document.addEventListener('pointermove', (event) => {
  if (shapeDrag && Math.hypot(event.clientX - shapeDrag.x, event.clientY - shapeDrag.y) > 8) shapeDrag.moved = true;
});
document.addEventListener('pointerup', (event) => {
  if (!shapeDrag || !quiz?.shapeLab) {
    shapeDrag = null;
    return;
  }
  if (shapeDrag.moved) {
    const target = document.elementFromPoint(event.clientX, event.clientY);
    const cell = target?.closest('.shape-cell');
    const droppedInTrash = target?.closest('#shape-trash');
    const cells = quiz.shapeLab.cells;
    if (cell && Number(cell.dataset.cellIndex) !== shapeDrag.index && !cells[Number(cell.dataset.cellIndex)]) {
      cells[Number(cell.dataset.cellIndex)] = true;
      cells[shapeDrag.index] = false;
      suppressShapeCellClick = true;
    } else if (droppedInTrash) {
      cells[shapeDrag.index] = false;
      suppressShapeCellClick = true;
    }
    if (suppressShapeCellClick) {
      renderShapeVisualizer();
      persistActiveQuiz();
      setTimeout(() => { suppressShapeCellClick = false; }, 0);
    }
  }
  shapeDrag = null;
});
document.getElementById('shape-hint-button').addEventListener('click', () => {
  const hint = document.getElementById('shape-hint');
  hint.textContent = t('shape_hint_text');
  hint.hidden = !hint.hidden;
});
document.getElementById('shape-reset').addEventListener('click', () => {
  if (!quiz?.shapeLab) return;
  quiz.shapeLab.cells = Array(quiz.shapeLab.width * quiz.shapeLab.height).fill(true);
  quiz.shapeLab.activeLayer = 0;
  document.getElementById('shape-hint').hidden = true;
  renderShapeVisualizer();
  persistActiveQuiz();
});
window.addEventListener('resize', resizeWorkpadCanvas);
window.addEventListener('pointerup', () => { workpadDrawing = false; });

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2600);
}

document.querySelectorAll('[data-page-link]').forEach((link) => link.addEventListener('click', (event) => {
  event.preventDefault();
  showPage(link.dataset.pageLink);
}));
document.querySelectorAll('[data-go]').forEach((button) => button.addEventListener('click', () => showPage(button.dataset.go)));
document.getElementById('dashboard-skills').addEventListener('click', (event) => {
  const card = event.target.closest('[data-skill]');
  if (card) startQuiz(card.dataset.skill);
});
document.getElementById('practice-skills').addEventListener('click', (event) => {
  const card = event.target.closest('[data-skill]');
  if (card) startQuiz(card.dataset.skill);
});
document.getElementById('progress-skills').addEventListener('click', (event) => {
  const card = event.target.closest('[data-skill]');
  if (card) startQuiz(card.dataset.skill);
});
document.querySelectorAll('#dashboard-skills, #practice-skills, #progress-skills').forEach((container) => {
  container.addEventListener('keydown', (event) => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-skill]')) {
      event.preventDefault();
      startQuiz(event.target.dataset.skill);
    }
  });
});
document.getElementById('games-grid').addEventListener('click', (event) => {
  const button = event.target.closest('[data-game]');
  if (!button) return;
  const gameId = button.dataset.game;
  if (gameId === 'tetris') {
    openTetrisGame();
    return;
  }
  if (['balloon', 'duck', 'tennis', 'fish', 'tictactoe', 'memory', 'brickbreaker'].includes(gameId)) {
    startArcadeGame(gameId);
    return;
  }
  const gameSkills = { story: 'wordProblems', fraction: 'fractions', speed: 'distance', volume: 'volume' };
  const selectedSkill = gameSkills[gameId] || (gameId === 'mix' ? skillInfo[Math.floor(Math.random() * skillInfo.length)].id : 'multiplication');
  startQuiz(selectedSkill, gameId);
});
document.getElementById('tetris-close').addEventListener('click', closeTetrisGame);
document.getElementById('tetris-modal').addEventListener('click', (event) => {
  if (event.target.id === 'tetris-modal') closeTetrisGame();
});
document.getElementById('tetris-restart').addEventListener('click', startTetrisGame);
document.getElementById('tetris-pause').addEventListener('click', () => {
  if (!tetris || tetris.over) return;
  tetris.paused = !tetris.paused;
  updateTetrisUi();
});
document.getElementById('tetris-check').addEventListener('click', checkTetrisAnswer);
document.getElementById('tetris-answer').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') checkTetrisAnswer();
});
document.getElementById('tetris-hint').addEventListener('click', () => {
  if (!tetris) return;
  const keys = ['math_hint_add', 'math_hint_sub', 'math_hint_mul', 'math_hint_div'];
  const hint = formatMessage(keys[tetris.question.operation], { a: tetris.question.a, b: tetris.question.b });
  document.getElementById('tetris-feedback').textContent = hint;
  document.getElementById('tetris-hint').setAttribute('aria-expanded', 'true');
});
document.getElementById('tetris-controls').addEventListener('click', (event) => {
  const control = event.target.closest('[data-tetris-control]')?.dataset.tetrisControl;
  if (control === 'left') moveTetrisPiece(-1, 0);
  else if (control === 'right') moveTetrisPiece(1, 0);
  else if (control === 'down') moveTetrisPiece(0, 1);
  else if (control === 'rotate') rotateTetrisPiece();
  else if (control === 'drop') dropTetrisPiece();
});
document.getElementById('arcade-close').addEventListener('click', closeArcadeGame);
document.getElementById('arcade-modal').addEventListener('click', (event) => {
  if (event.target.id === 'arcade-modal') closeArcadeGame();
});
document.getElementById('arcade-restart').addEventListener('click', () => {
  if (arcade) startArcadeGame(arcade.id);
});
document.getElementById('arcade-pause').addEventListener('click', () => {
  if (!arcade || arcade.finished) return;
  arcade.paused = !arcade.paused;
  updateArcadeUi();
});
document.getElementById('arcade-hint').addEventListener('click', () => {
  if (!arcade) return;
  const keys = ['math_hint_add', 'math_hint_sub', 'math_hint_mul', 'math_hint_div'];
  const question = arcade.question;
  document.getElementById('arcade-feedback').textContent = formatMessage(keys[question.operation], {
    a: question.a, b: question.b
  });
});
document.getElementById('arcade-answers').addEventListener('click', (event) => {
  const button = event.target.closest('[data-arcade-answer]');
  if (button) handleArcadeChoice(button.dataset.arcadeAnswer);
});
document.getElementById('arcade-tic-board').addEventListener('click', (event) => {
  const button = event.target.closest('[data-ttt-cell]');
  if (button) handleTicTacToeMove(Number(button.dataset.tttCell));
});
document.getElementById('arcade-memory-board').addEventListener('click', (event) => {
  const button = event.target.closest('[data-memory-card]');
  if (button) handleMemoryCard(Number(button.dataset.memoryCard));
});
document.getElementById('arcade-canvas').addEventListener('pointermove', (event) => {
  if (!arcade || arcade.paused || arcade.finished) return;
  const bounds = event.currentTarget.getBoundingClientRect();
  if (arcade.id === 'tennis') {
    arcade.paddleY = Math.max(78, Math.min(322, (event.clientY - bounds.top) * ARCADE_HEIGHT / bounds.height));
  } else if (arcade.id === 'brickbreaker') {
    arcade.paddleX = Math.max(62, Math.min(ARCADE_WIDTH - 62, (event.clientX - bounds.left) * ARCADE_WIDTH / bounds.width));
  }
});
document.getElementById('arcade-canvas').addEventListener('pointerdown', (event) => {
  if (!arcade || arcade.paused || arcade.finished) return;
  const canvas = event.currentTarget;
  const bounds = canvas.getBoundingClientRect();
  const x = (event.clientX - bounds.left) * ARCADE_WIDTH / bounds.width;
  const y = (event.clientY - bounds.top) * ARCADE_HEIGHT / bounds.height;
  if (arcade.id === 'brickbreaker') {
    event.preventDefault();
    arcade.paddleX = Math.max(62, Math.min(ARCADE_WIDTH - 62, x));
    renderArcadeScene();
    return;
  }
  event.preventDefault();
  const hit = arcade.targets.find((target) => {
    if (arcade.id === 'balloon') return Math.abs(x - target.x) < 29 && Math.abs(y - target.y) < 39;
    const targetY = arcade.id === 'duck' ? target.baseY : target.y;
    const radius = arcade.id === 'tennis' ? 38 : arcade.id === 'fish' ? 52 : 48;
    return Math.hypot(x - target.x, y - targetY) < radius;
  });
  if (hit) handleArcadeChoice(hit.answer);
});
document.getElementById('daily-start').addEventListener('click', () => startQuiz(skillInfo[Math.floor(Math.random() * skillInfo.length)].id, '', true));
document.getElementById('check-answer').addEventListener('click', checkAnswer);
document.getElementById('answer-input').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') checkAnswer();
});
document.getElementById('hint-button').addEventListener('click', () => {
  const hint = document.getElementById('quiz-hint');
  hint.textContent = `${t('hint')}: ${quiz.question.hintText || t(quiz.question.hint)}`;
  hint.hidden = false;
});
document.getElementById('quiz-close').addEventListener('click', () => {
  clearInterval(quizTimer);
  document.getElementById('quiz-modal').hidden = true;
  quiz = null;
});
document.getElementById('quiz-modal').addEventListener('click', (event) => {
  if (event.target.id === 'quiz-modal') {
    clearInterval(quizTimer);
    event.currentTarget.hidden = true;
    quiz = null;
  }
});
document.addEventListener('keydown', (event) => {
  if (!document.getElementById('arcade-modal').hidden) {
    if (event.key === 'Escape') {
      closeArcadeGame();
      return;
    }
    if (event.key.toLowerCase() === 'p') {
      document.getElementById('arcade-pause').click();
      return;
    }
    if (arcade?.id === 'brickbreaker' && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      arcade.paddleX = Math.max(62, Math.min(ARCADE_WIDTH - 62,
        arcade.paddleX + (event.key === 'ArrowLeft' ? -32 : 32)));
      renderArcadeScene();
      return;
    }
    if (/^[1-4]$/.test(event.key)) {
      handleArcadeChoice(arcade.question.choices[Number(event.key) - 1]);
    }
    return;
  }
  if (!document.getElementById('tetris-modal').hidden) {
    if (event.key === 'Escape') {
      closeTetrisGame();
      return;
    }
    if (event.target.id === 'tetris-answer') return;
    const controls = {
      ArrowLeft: () => moveTetrisPiece(-1, 0),
      ArrowRight: () => moveTetrisPiece(1, 0),
      ArrowDown: () => moveTetrisPiece(0, 1),
      ArrowUp: rotateTetrisPiece,
      ' ': dropTetrisPiece,
      p: () => document.getElementById('tetris-pause').click(),
      P: () => document.getElementById('tetris-pause').click()
    };
    if (controls[event.key]) {
      event.preventDefault();
      controls[event.key]();
    }
    return;
  }
  if (event.key === 'Escape') {
    if (!document.getElementById('shape-modal').hidden) closeToolModal('shape-modal');
    else if (!document.getElementById('fraction-modal').hidden) closeToolModal('fraction-modal');
    else {
      clearInterval(quizTimer);
      document.getElementById('quiz-modal').hidden = true;
      quiz = null;
    }
  }
});
document.getElementById('theme-toggle').addEventListener('click', () => setTheme(state.theme === 'dark' ? 'light' : 'dark'));
document.querySelectorAll('[data-theme-option]').forEach((button) => button.addEventListener('click', () => setTheme(button.dataset.themeOption)));
document.querySelectorAll('[data-accent]').forEach((button) => button.addEventListener('click', () => setAccent(button.dataset.accent)));
document.getElementById('language-select').addEventListener('change', (event) => { state.language = event.target.value; saveState(); translatePage(); });
document.getElementById('settings-language').addEventListener('change', (event) => { state.language = event.target.value; saveState(); translatePage(); });
document.getElementById('save-profile').addEventListener('click', () => {
  const newName = document.getElementById('name-input').value.trim();
  if (!newName) {
    document.getElementById('name-input').focus();
    showToast(t('welcome_name'));
    return;
  }
  state.name = newName;
  const startingLevel = Number(document.getElementById('level-select').value);
  if (startingLevel !== state.startingLevel) {
    state.startingLevel = startingLevel;
    state.level = Math.max(state.level, startingLevel);
  }
  applyProfile();
  saveState();
  showToast(t('saved'));
});
document.getElementById('avatar-upload').addEventListener('change', (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    showToast('Please choose an image file.');
    event.target.value = '';
    return;
  }
  if (file.size > 2 * 1024 * 1024) {
    showToast('Please choose an image smaller than 2 MB.');
    event.target.value = '';
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    state.avatar = String(reader.result);
    applyProfile();
    saveState();
  };
  reader.onerror = () => showToast('Could not read that image. Please try another.');
  reader.readAsDataURL(file);
});
document.getElementById('profile-button').addEventListener('click', () => showPage('settings'));
document.getElementById('top-avatar').addEventListener('click', () => showPage('settings'));
document.getElementById('level-button').addEventListener('click', () => showPage('settings'));
document.querySelectorAll('[data-onboarding-level]').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('[data-onboarding-level]').forEach((choice) => {
    const selected = choice === button;
    choice.classList.toggle('selected', selected);
    choice.setAttribute('aria-checked', String(selected));
  });
}));
document.getElementById('onboarding-start').addEventListener('click', () => {
  const name = document.getElementById('onboarding-name').value.trim();
  state.name = name || 'Sam';
  state.level = Number(document.querySelector('[data-onboarding-level].selected')?.dataset.onboardingLevel || 1);
  state.startingLevel = state.level;
  state.onboarded = true;
  applyProfile();
  saveState();
  document.getElementById('onboarding-modal').hidden = true;
});

applyProfile();
setTheme(state.theme);
setAccent(state.accent);
renderStats();
renderSkills();
renderTimesTables();
renderGames();
renderProgress();
translatePage();

if (!state.onboarded) {
  document.getElementById('onboarding-modal').hidden = false;
  setTimeout(() => document.getElementById('onboarding-name').focus(), 100);
} else if (state.activeQuiz && !state.activeQuiz.completed) {
  quiz = state.activeQuiz;
  activeSkill = quiz.activeSkill || 'addition';
  document.getElementById('quiz-modal').hidden = false;
  document.getElementById('quiz-feedback').textContent = '';
  document.getElementById('quiz-feedback').className = 'quiz-feedback';
  document.getElementById('quiz-hint').hidden = true;
  updateQuizLabels();
  if (quiz.workpadOpen) requestAnimationFrame(resizeWorkpadCanvas);
  if (quiz.seconds) {
    quizTimer = setInterval(() => {
      if (!quiz || quiz.completed) return;
      quiz.seconds--;
      updateQuizLabels();
      if (quiz.seconds <= 0) finishQuiz(true);
    }, 1000);
  }
}
