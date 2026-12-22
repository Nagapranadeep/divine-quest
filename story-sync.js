'use strict';
// Scene timing and claims are tied to actual mission state and available equipment.
const StoryRules={shouldMid(){const c=Mission.config;if(!c||!Campaign.ready()||!Mission.tasks.every(t=>t.done))return false;if(c.boss)return c.type==='conduits'||player.x>2680;return Mission.ready()}};
CHAPTERS[0].mid=[['Expedition record','Six researchers entered the chamber. The guardian woke when we tried to remove the Linga. Preserve it where it belongs.'],['Samanvitha','The records explain what happened. We need the photograph, the six-symbol rubbing, and the blue-stone trace.'],['Naga','Evidence first. We will let it tell the story.']];
CHAPTERS[1].mid=[['Samanvitha','We have reached the first villager. Others are still waiting near the flooded steps.'],['Naga','We shelter them together. Nobody gets left behind.']];
CHAPTERS[1].choice=['Give the child our umbrella','Let Samanvitha lead the rescue'];CHAPTERS[1].reply=[['Naga','The child can keep the umbrella. We will guide the others through the rain.'],['Samanvitha','I will find the safest path. Keep those restless spirits away from the villagers.']];
CHAPTERS[2].intro=[['Samanvitha','The bridge is broken, but the three old rope anchors can still hold.'],['Naga','You read the carvings. I will secure the ropes.'],['Samanvitha','One repaired span at a time. Then we cross together.']];
CHAPTERS[4].intro.push(['Samanvitha','Wait. Those lights beyond the fire are moving. A Cortex patrol has followed us.']);CHAPTERS[4].note='The team defends its camp through three patrol waves before Samanvitha reveals that Cortex funded her work.';
CHAPTERS[5].mid=[['Samanvitha','Water, then moon, then serpent. The order is carved above the archive.'],['Naga','The knowledge is meant to be shared. Let us open it without damaging a thing.']];
CHAPTERS[6].note='Six elemental seals respond to the two explorers. Naga restores fire, air, and bull; Samanvitha restores water, earth, and sky.';
CHAPTERS[8].intro=[['Naga','Nandi is protecting a promise. Fighting him will not earn our passage.'],['Samanvitha','Keep your weapons lowered. Dodge his charge, then light the three peace seals.']];MISSION_CONFIG[8].goal='Keep weapons lowered. Dodge Nandi and activate the three peace seals with E.';
CHAPTERS[9].mid=[['Naga','Rishi would turn the axe into a weapon of control.'],['Samanvitha','Then we show its keeper that we understand the duty, not just the power.']];CHAPTERS[9].end.push(['Parshurama','The offerings are restored. Carry the Parshu in defense of the innocent, and return it when its duty is done.']);
CHAPTERS[10].intro=[['Rishi','You crossed a continent to leave the greatest treasure in the world untouched?'],['Naga','We crossed it to make sure you would.'],['Samanvitha','His shield draws power from three conduits. Disable them before we strike.']];CHAPTERS[10].mid=[['Samanvitha','The conduits are down. His shield has broken!'],['Naga','Then we finish this—and leave the Linga where it belongs.']];CHAPTERS[10].end.push(['Samanvitha','The sealed chamber is giving way. Run for the exit!']);
MISSION_CONFIG[18].type='rebuild';MISSION_CONFIG[18].goal='Restore the family home, the village well, and the temple road with E.';MISSION_CONFIG[18].action='Village structure restored';
MISSION_CONFIG[20].clearEnemies=true;
CHAPTERS[8].reply=[['Nandi','Your purpose is clear. Let the three peace seals prove your patience.'],['Samanvitha','We came to understand this place, not own it. Keep our weapons lowered and light the seals.']];
CHAPTERS[24].mid=[['Rama','The corruption is bound to the three seals. Break them before you face Rishi.'],['Samanvitha','And if he turns back time, we keep what we learned. The rift cannot sustain it twice.']];


// Preparation instructions belong before the task; follow-up scenes acknowledge completion.
CHAPTERS[0].mid[1][1]='We recovered the photograph, the six-symbol rubbing, and the blue-stone trace. Together they explain what happened.';
CHAPTERS[1].mid=[['Samanvitha','The child, the elder, and the lantern keeper are all sheltered. Nobody was left behind.'],['Naga','Now we can face the next part of the journey together.']];
CHAPTERS[1].choice=['Leave the child our umbrella','Thank Samanvitha for guiding the rescue'];CHAPTERS[1].reply=[['Naga','Keep the umbrella. We will find our own way through the rain.'],['Samanvitha','We brought everyone to shelter together. That is what matters.']];
CHAPTERS[5].mid=[['Samanvitha','Water, moon, serpent: all three runes are aligned, and the lens is charged. The archive is open.'],['Naga','We can finally read the complete pattern.']];
CHAPTERS[8].mid=[['Nandi','All three peace seals are lit. You have proved your patience. What purpose will you carry forward?']];CHAPTERS[8].reply=[['Nandi','Then carry that promise with you. Your actions have earned passage.'],['Samanvitha','The seals proved our purpose. We will keep protecting this place.']];
CHAPTERS[13].intro.push(['Samanvitha','My crystal carries the water seal. Naga must take the fire gate. Follow each labelled seal and switch with Q.']);
CHAPTERS[13].mid=[['Samanvitha','Every elemental seal is restored. Fire and water are balanced again.'],['Naga','The trial needed both of us. Now the way is open.']];
CHAPTERS[14].intro.push(['Protective serpent','Free all three trapped envoys with E. Their lights mark the passage.']);CHAPTERS[14].mid=[['Protective serpent','All three envoys are free. The Nagas can guide you through the safe passage.'],['Nandi','You judged their choices, not their form.']];
CHAPTERS[16].mid=[['Samanvitha','Creation, craft, preservation: the mechanisms are aligned and the Chakra is recovered.'],['Vishwakarma','You followed the plan. Carry the forged light responsibly.']];
CHAPTERS[17].intro.push(['Samanvitha','Break the three dark seals around Rama before fighting him. They power his shield.']);CHAPTERS[17].mid=[['Rama','The dark seals have broken. I can hear you through the corruption.'],['Samanvitha','His shield is down. We can break the hold on him now.']];
CHAPTERS[20].intro.push(['Samanvitha','Unlock all three cells with E and defeat the guards. Nobody leaves until every prisoner is free.']);CHAPTERS[20].mid=[['Samanvitha','The cells are open, the prisoners are free, and the guards are defeated. We can leave together.']];
CHAPTERS[24].intro.push(['Rama','Break all three seals before facing Rishi. They power his shield.']);CHAPTERS[24].mid=[['Rama','All three seals are broken. Rishi’s shield is gone.'],['Samanvitha','If he turns back time, we keep what we learned. The rift cannot sustain it twice.']];

CHAPTERS[9].intro.push(['The sage','Light the Courage brazier on the first upper ledge, read the Wisdom scroll on the middle terrace, and offer the Compassion lotus on the far terrace. Press E at each.']);
