'use strict';
// All named figures in the supplied three-part manuscript have an encounter below.
const CAST=[
 ['Naga','Journalist and playable guardian. Renamed from Raghava.','naga-portrait',0],['Samanvitha','Archaeologist and playable crystal wielder. Renamed from Hansika. This adaptation keeps her alive.','samanvitha-portrait',0],['Rambabu','Cameraman who preserves the expedition’s evidence.','rambabu-portrait',0],['Rishi','Cortex director, betrayer, and final antagonist.','rishi-portrait',7],['Nandi','Also spelled Nandhi in the manuscript. Temple guardian, ally, and rescuer.','nandi',8],
 ['Shiva','Reveals the danger of the stolen artifacts.','shiva',12],['Vishnu','Explains the Chakra’s role as a protector.','vishnu',16],['Brahma','Appears in the account of the Chakra’s origin.','brahma',16],['Parshurama','Warrior sage whose axe carries a responsibility.','parshurama',9],['Agni','Guides the trial of fire.','agni',13],['Varuna','Guides the trial of water.','varuna',13],['Yama','Offers an alliance in the Underworld.','yama',14],['Vishwakarma','Divine architect of the celestial weapon.','vishwakarma',16],['Shakti','The returning source of divine energy in the epilogue.','shakti',25],['Rama','Naga’s double, ally, corrupted opponent, and redeemed companion.','rama',17],['Ravana','Demon king who challenges the heroes and returns for the Dark Realm battle.','ravana',14],['Andhaka','Demon defeated through the alliance with Rama.','andhaka',19],['Akshay','Ravana’s son and the charging prince of the Dark Realm.','akshay',21],['Indrajit','Ravana’s son, master of illusion.','indrajit',22],['Lilith','Demoness who offers a tempting shortcut through the Abyss.','lilith',15],['Asmodeus','Demon lord guarding Demonbane.','asmodeus',15],
 ['Naga’s mother','Sends Naga to the temple; her memory shapes his vow.','',0],['The editor','Gives Naga his crime-journalism assignment.','',0],['The stranger','Warns Naga that the temple has a purpose for him.','',0],['Village chief','Shelters the expedition and shares the first clue.','',1],['The sage','Teaches the responsibility carried by divine weapons.','',9],['Protective serpent','The golden Naga guardian becomes a guide and companion.','',5]
];
const MYTH_PORTRAITS={Shiva:0,Vishnu:1,Brahma:2,Parshurama:3,Agni:4,Varuna:5,Yama:6,Vishwakarma:7,Shakti:8,Rama:9,Ravana:10,Andhaka:11,Akshay:12,Indrajit:13,Lilith:14,Asmodeus:15};
function chapter(title,place,theme,outfit,relic,intro,mid,end,note){return{title,place,theme,outfit,relic,intro,mid,end,note}}
CHAPTERS[0].intro.unshift(['Naga’s mother','Before your first assignment, visit the temple. Take a quiet moment before the world gets loud.'],['The editor','Six archaeologists are missing in Lanka. You, Samanvitha, and Rambabu will document what happened.']);
CHAPTERS[0].mid.unshift(['The stranger','The stone did not come to you by accident. Learn what it protects before you decide what to seek.']);
CHAPTERS[5].end.unshift(['Protective serpent','I guarded this knowledge before your names were spoken. Carry my seal, and I shall guide your way.']);
CHAPTERS[9].end.unshift(['The sage','The axe was given by Shiva to Parshurama. Power without compassion is only another kind of captivity.'],['Parshurama','Do not mistake my axe for a crown. Take up its duty before you take up its edge.']);
CHAPTERS[11].end=[['Rambabu','The documentary is finished. But Cortex has moved another artifact.'],['Samanvitha','Our quiet afternoon will have to wait. One more map, Naga.'],['Naga','Then one more promise: we finish this together.']];
CHAPTERS.push(
 chapter('The vow beneath Kailash','MOUNT KAILASH · THE SANCTUARY','mountain','winter','A vow beyond vengeance',
 [['Naga','Rishi reached my mother before we could warn her. I keep hearing the last thing she said.'],['Samanvitha','You do not have to carry that grief alone. I am staying.'],['Nandi','Come. Shiva’s sanctuary will shelter you from Rishi’s pursuit.']],
 [['Shiva','Rishi has stolen the axe and seeks Demonbane. His army must not cross into the mortal realm.'],['Naga','Then I will reclaim them. For protection, not revenge.']],
 [['Naga’s mother','Remember who you are when anger tells you to become someone else.'],['Samanvitha','We will make that promise mean something.']],
 'Nandi brings the grieving heroes to Shiva. Naga’s mother appears as a memory, and the quest becomes a vow to protect others.'),
 chapter('The trials of fire and water','THE ELEMENTAL GATES · DAWN','sanctum','ritual','Two elements in balance',
 [['Agni','Courage is not the absence of flame. It is knowing whom your flame protects.'],['Varuna','And strength must learn to flow. Restore both elements; neither can stand alone.']],
 [['Samanvitha','My crystal can carry the water seal. You take the fire gate.'],['Naga','A trial designed for two. I like our chances.']],
 [['Agni','The fire recognizes your purpose.'],['Varuna','Take the blessing of water into the Abyss.']],
 'Agni and Varuna teach complementary powers through a playable sequence of hero-specific elemental seals.'),
 chapter('Yama’s alliance','THE UNDERWORLD · THE BORDER OF REALMS','cave','ritual','An alliance across realms',
 [['Yama','The boundary between life and death is a balance, not a battlefield. A rogue faction threatens both realms.'],['Ravana','Let us see whether these mortals can stand beside the beings they fear.']],
 [['Protective serpent','The Nagas know a safe passage. Free the trapped envoys and follow their lights.'],['Nandi','Not every Rakshasa is your enemy. Judge the choice, not the form.']],
 [['Yama','You have earned the allegiance of the Underworld’s people.'],['Ravana','You have courage. Whether it will save you, we shall learn.']],
 'Yama, Nagas, Rakshasas, and celestial envoys join an alliance after the heroes rescue them from the rogue faction.'),
 chapter('Demonbane in the Abyss','THE ABYSSAL PLANE · BLACK FLAME','ruins','stealth','Demonbane reclaimed',
 [['Lilith','You could leave this pain behind. Give me the map, and I will give you a kingdom.'],['Samanvitha','Every offer in this place seems to cost someone else’s freedom.'],['Naga','Keep your kingdom. We are here for Demonbane.']],
 [['Asmodeus','The forgotten temple answers to me. Your borrowed light will go out here.'],['Naga','Then we will bring our own.']],
 [['Lilith','So you choose the harder road.'],['Samanvitha','We choose our own road.'],['Naga','Demonbane can bind the rift. One artifact is safe again.']],
 'Lilith’s temptation gives way to a battle with Asmodeus. The heroes reclaim Demonbane and seal the Abyssal breach.'),
 chapter('The Astral Citadel','THE CELESTIAL FORGE · STARLIGHT','sanctum','ritual','The Chakra’s true purpose',
 [['Brahma','In the old account, the weapon emerged from sacred fire and the resolve to preserve the world.'],['Vishwakarma','A weapon’s making is only half its story. Its keeper writes the rest.'],['Vishnu','The Sudarshana Chakra protects. It is not a reward for ambition.']],
 [['Samanvitha','Twenty clues became a single constellation. These three mechanisms align its final points.'],['Vishwakarma','Read the geometry of the light. Each mechanism must serve the others.']],
 [['Vishnu','You may carry its light. Let compassion decide where it falls.'],['Naga','Then the innocent will never be its target.']],
 'Brahma, Vishnu, and Vishwakarma appear in a playable celestial mechanism puzzle. Different manuscript accounts of the Chakra’s origin are presented as tales.'),
 chapter('The other chosen one','THE SACRED SUMMIT · MIRROR LIGHT','mountain','winter','A double becomes an ally',
 [['Rama','The altar called me here. You look like me, but that does not make the weapon yours.'],['Naga','I was about to say the same thing.'],['Samanvitha','Perhaps start with questions before the dramatic duel?']],
 [['Rama','If we share a purpose, why are we fighting?'],['Samanvitha','An excellent question. Break the dark seals around him. They are feeding the conflict.']],
 [['Rama','My name is Rama. Whatever brought us together, I will stand with you.'],['Naga','Then let us give destiny a better plan.']],
 'The unnamed doppelgänger from Part II is consolidated with Rama, the later ally, to make the manuscript’s continuity playable.'),
 chapter('A village rises again','THE RUINED VILLAGE · MORNING','dawn','field','Homes before weapons',
 [['Village chief','The next clue is not hidden in a tomb. It is in what we rebuild.'],['Rama','I will keep the road clear. You and Samanvitha can restore the homes.']],
 [['Rambabu','I have filmed wonders. None of them looked quite like a family opening its front door again.'],['Samanvitha','Then keep the camera on them. This is the story.']],
 [['Village chief','Take the next map with our blessing. You remembered the living while searching for the divine.']],
 'The surviving villagers, chief, Rama, and Rambabu take part in rebuilding homes and bridges before the quest resumes.'),
 chapter('Andhaka’s stronghold','THE DEMON REALM · THE SHATTERED GATE','ruins','ritual','The stronghold breaks',
 [['Andhaka','Two chosen warriors, and an archaeologist. How thoughtful of fate to gather my enemies.'],['Rama','We have faced darker doors than yours.'],['Samanvitha','And your shield has very readable inscriptions.']],
 [['Naga','His dark fire reaches in three directions. Dodge the volley, then strike while he recovers.'],['Rama','I will hold the gate. Finish this!']],
 [['Naga','Shiva’s old triumph over Andhaka was never a story about cruelty. It was about ending it.'],['Samanvitha','Then we leave this realm free.']],
 'Rama fights beside the heroes as Andhaka’s spell volleys and recovery windows create a distinct boss encounter.'),
 chapter('Nandi’s rescue','RISHI’S PRISON · THE NIGHT WATCH','temple','stealth','The loyal guardian',
 [['Rishi','Rama trusted me. He will do so again, once the corruption takes hold.'],['Naga','Leave him out of this.'],['Nandi','The fortress was built to hold mortals. Its builders forgot who follows you.']],
 [['Samanvitha','Nandi broke the outer wall. I can unlock these three cells. Keep the guards away from the prisoners.']],
 [['Nandi','Loyalty does not leave a friend behind a locked door.'],['Naga','Then we return the favor for Rama.']],
 'Nandi’s prison rescue becomes an escort objective: free the captives while fighting Cortex guards and preparing to redeem Rama.'),
 chapter('Akshay’s dark reign','THE DARK REALM · THE ASHEN FIELD','ruins','ritual','The charging prince falls',
 [['Akshay','My father’s name is only the beginning of the fear I will leave behind.'],['Samanvitha','He announces every charge. Watch the ground, Naga.'],['Nandi','Let him spend his strength against empty air.']],
 [['Naga','Dodge the charge, turn, and counter. We do not need to match his strength.']],
 [['Akshay','This realm was meant to kneel…'],['Naga','It is done kneeling.']],
 'Akshay, Ravana’s son, uses rapid charging attacks. Dodging and counterattacking replace repeated stationary swings.'),
 chapter('Indrajit’s veil','THE DARK REALM · HALL OF REFLECTIONS','cave','stealth','The illusion is broken',
 [['Indrajit','Which of us is real? Every answer costs you another moment.'],['Samanvitha','His reflections do not cast the same light. Watch the crystal pulse.']],
 [['Naga','The copies fade when struck. The real one keeps his health bar.'],['Nandi','Trust what you have learned together.']],
 [['Indrajit','Impossible. The veil was perfect.'],['Samanvitha','Only until someone looked closely.']],
 'Indrajit surrounds the arena with translucent doubles while the real caster fires spread volleys.'),
 chapter('The demon king’s last stand','RAVANA’S LAIR · THE CRUMBLING REALM','sanctum','ritual','The Dark Realm is freed',
 [['Ravana','You have crossed my sons’ realms and broken their defenses. Now face their king.'],['Naga','We are here to end the war, not inherit it.'],['Samanvitha','Together. Just as we promised.']],
 [['Nandi','The king’s charge grows faster as his strength falls. Keep moving; strike after he passes.']],
 [['Ravana','Even the Dark Realm… changes its course.'],['Naga','Then let it change toward peace.']],
 'Ravana’s charging boss fight concludes the battles against the demon king and his sons, with Nandi supporting the escape.'),
 chapter('Redemption at the turning of time','RISHI’S FORTRESS · THE LAST RIFT','ruins','ritual','Rama returns to the light',
 [['Rishi','Time itself will return this battlefield to me. You cannot win a battle I can repeat.'],['Rama','Naga… I cannot stop the voice. Break the seals!'],['Samanvitha','Then we carry what we learned through every repetition.']],
 [['Shiva','The purpose of power is not vengeance. Restore what corruption has taken.'],['Naga','Rama, hold on. We are not leaving you here.']],
 [['Rama','The darkness is gone. I remember everything.'],['Rishi','All this power… and you use it to save one man?'],['Samanvitha','Yes. That is the part you never understood.']],
 'Rishi’s final shield is disabled through three corruption seals. Rama is redeemed rather than killed, resolving conflicting endings in the manuscript.'),
 chapter('The hidden sanctuaries','THE MORTAL REALM · A NEW ERA','dawn','city','The chosen will return',
 [['Parshurama','The axe has served its duty. Let it rest where ambition cannot find it.'],['Vishnu','The Chakra’s light can sleep without being lost.'],['Shiva','The Trishul returns to the sanctuary. Guard the promise, not the possession.']],
 [['Rambabu','For the record: we are taking a holiday after this.'],['Samanvitha','A quiet afternoon. Naga owes me several.'],['Naga','Every one of them.']],
 [['Shakti','The power returns to its source. When the realms need courage again, the chosen will answer.'],['Nandi','Until then, live well.'],['Samanvitha','Tomorrow can keep its mysteries. Today, we are home.']],
 'The Trishul, Parshu, Demonbane, and Sudarshana Chakra are concealed. Shakti returns to the source as the full cast’s story reaches the shared epilogue.')
);
const nodes=(names,xs=[600,1495,2415])=>names.map((name,i)=>[xs[i],i===0?520:350,name]);
MISSION_CONFIG.push(
 {type:'rescue',goal:'Free three pilgrims from Rishi’s scouts and reach Shiva’s sanctuary.',action:'Pilgrim rescued',nodes:nodes(['Pilgrim of fire','Pilgrim of water','Pilgrim of earth']),enemies:[['guard',1250],['guard',2200]]},
 {type:'seals',goal:'Balance Agni’s fire seals as Naga and Varuna’s water seals as Samanvitha.',action:'Element balanced',nodes:[[600,520,'Fire',0],[1450,520,'Water',1],[2400,520,'Balance',1]],enemies:[['sentinel',1250],['sentinel',2200]]},
 {type:'rescue',goal:'Rescue the Naga, Rakshasa, and celestial envoys to form Yama’s alliance.',action:'Envoy freed',nodes:nodes(['Naga envoy','Rakshasa envoy','Celestial envoy']),enemies:[['demon',1250],['demon',2200]]},
 {type:'boss',goal:'Recover Demonbane by defeating Asmodeus. Dodge his three-spell volleys.',action:'Rift bound',nodes:[],enemies:[['demon',1250],['demon',2200]],boss:'asmodeus',bossName:'ASMODEUS · LORD OF BLACK FLAME'},
 {type:'runes',goal:'Align the celestial forge: creation, craft, then preservation.',action:'Mechanism aligned',symbols:['✧','⚒','◉'],nodes:[[2140,520,'Creation'],[2350,520,'Craft'],[2550,520,'Preservation']],enemies:[['sentinel',1250]]},
 {type:'conduits',goal:'Break the three mirror seals, then defeat the corruption surrounding Rama.',action:'Mirror seal broken',nodes:[[2800,520,'Memory'],[3020,520,'Purpose'],[3250,520,'Unity']],boss:'rama',bossName:'RAMA · THE OTHER CHOSEN ONE'},
 {type:'bridge',goal:'Rebuild three village crossings and restore the road home.',action:'Village crossing rebuilt',nodes:[[500,520,'Family home'],[1450,520,'Village well'],[2400,520,'Temple road']],enemies:[['guard',1250],['guard',2200]]},
 {type:'boss',goal:'Fight Andhaka. Dodge the dark-fire volleys and counter during recovery.',action:'Stronghold freed',nodes:[],enemies:[['demon',1250]],boss:'andhaka',bossName:'ANDHAKA · THE SHADOW OF THE GATE'},
 {type:'rescue',goal:'Follow Nandi’s breach. Free three captives and defeat the prison guards.',action:'Prisoner freed',nodes:nodes(['Cameraman’s cell','Pilgrim’s cell','Archive keeper’s cell']),enemies:[['guard',1250],['guard',2200],['guard',2950]]},
 {type:'boss',goal:'Defeat Akshay: dodge his charge, then strike from behind.',action:'Prince defeated',nodes:[],enemies:[['demon',1250]],boss:'akshay',bossName:'AKSHAY · THE CHARGING PRINCE'},
 {type:'illusion',goal:'Ignore Indrajit’s fading doubles. Attack the real caster between volleys.',action:'Veil broken',nodes:[],enemies:[['demon',1250]],boss:'indrajit',bossName:'INDRAJIT · MASTER OF ILLUSIONS'},
 {type:'boss',goal:'Defeat Ravana. Dodge the long charge and counter while he recovers.',action:'Realm freed',nodes:[],enemies:[['demon',1250],['demon',2200]],boss:'ravana',bossName:'RAVANA · KING OF THE DARK REALM'},
 {type:'conduits',goal:'Break Rishi’s three corruption seals, then defeat him to save Rama.',action:'Corruption seal broken',nodes:[[2800,520,'Past'],[3020,520,'Present'],[3250,520,'Future']],enemies:[['guard',1250],['guard',2200]],boss:'rishi',bossName:'RISHI · THE LAST RIFT'},
 {type:'moments',goal:'Return the three divine weapons to their sanctuaries with E.',action:'Sanctuary sealed',nodes:nodes(['Trishul sanctuary','Parshu sanctuary','Chakra sanctuary']),moments:['The Trishul returns to Shiva’s sanctuary.','Parshurama’s axe is concealed with Demonbane.','Vishnu’s Chakra sleeps. The promise remains.'],enemies:[]}
);

CHAPTERS[0].intro.push(['The stranger','Take this field staff. A press badge alone will not stop the temple’s restless sentinels.']);
CHAPTERS[15].end.push(['Naga','Rishi’s stolen axe was hidden with Demonbane. We have reclaimed both.']);
CHAPTERS[0].mid.unshift(['Expedition record','Six researchers entered the chamber. The guardian woke when we tried to remove the Linga. Tell the next expedition: preserve it where it belongs.']);
MISSION_CONFIG[5].enemies.push(['spider',1450]);
MISSION_CONFIG[12].enemies.push(['wolf',1450]);
MISSION_CONFIG[14].enemies.push(['spider',2400]);
CHAPTERS[15].choice=['Reject Lilith’s bargain','Ask what her power would cost'];
CHAPTERS[15].reply=[['Lilith','Then take the hard road. Asmodeus waits beyond the flame.'],['Lilith','Only the freedom of those who trust you. Is that truly too much?']];
CHAPTERS[17].choice=['Promise to free Rama from the corruption','Ask Rama to fight the darkness with you'];
CHAPTERS[17].reply=[['Naga','I will break those seals. You are not the darkness around you.'],['Rama','Then give me something real to hold on to. Break the mirrors, and I will try.']];
