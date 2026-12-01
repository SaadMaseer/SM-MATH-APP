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
    { id: 'volume', icon: '⬡', tint: '#fff1e5', color: '#d88747', title: 'game_volume', desc: 'game_volume_desc' }
  ];
  document.getElementById('games-grid').innerHTML = games.map((game, index) => `<article class="game-card" style="--game-delay:${index * 55}ms">
    <span class="game-best">${t('best_score')} · ${state.gameBest[game.id] || 0}</span>
    <span class="game-art" style="color:${game.color};background:${game.tint}">${game.icon}</span>
    <h3>${t(game.title)}</h3><p>${t(game.desc)}</p>
    <button class="button button-primary" data-game="${game.id}">${t('play_now')} <span>→</span></button></article>`).join('');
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
  const gameSkills = { story: 'wordProblems', fraction: 'fractions', speed: 'distance', volume: 'volume' };
  const selectedSkill = gameSkills[gameId] || (gameId === 'mix' ? skillInfo[Math.floor(Math.random() * skillInfo.length)].id : 'multiplication');
  startQuiz(selectedSkill, gameId);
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
