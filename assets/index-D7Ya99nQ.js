(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e=(e,t,n,r,i,a)=>({id:e,name:t,desc:i,behaviour:n,color:r,damage:10,cooldown:1.2,area:1,speed:14,duration:2,count:1,pierce:0,knock:2,chill:0,explode:0,homing:0,leech:0,dmgPerLevel:.2,cdPerLevel:.03,areaPerLevel:.05,countEvery:3,evoName:``,evoWith:``,evoDamage:1.8,evoArea:1.25,evoCount:1,evoHaste:1.2,...a}),t=[e(`mirage_katana`,`Mirage Katana`,`arc`,`#ff4a6e`,`Sweeping cuts toward the nearest enemy.`,{damage:16,cooldown:.95,area:4.2,knock:4,countEvery:4,evoName:`Thousand-Cut Mirage`,evoWith:`headsman_eye`}),e(`chain_flail`,`Oathbreaker Flail`,`orbit`,`#ff9a3d`,`Iron heads circle you, crushing what they touch.`,{damage:14,cooldown:3.6,area:3.2,speed:3.4,duration:3,count:2,knock:7,evoName:`Worldbreaker Orbit`,evoWith:`ox_plate`}),e(`censer`,`Burning Censer`,`aura`,`#ffd76a`,`Holy smoke scorches everything close to you.`,{damage:6,cooldown:.5,area:3.3,knock:1,countEvery:0,areaPerLevel:.07,evoName:`Walking Cathedral`,evoWith:`leech_root`}),e(`twin_irons`,`Twin Irons`,`projectile`,`#ffe14d`,`Rapid shots at the nearest enemy.`,{damage:10,cooldown:.5,area:.35,speed:26,duration:1,countEvery:2,knock:1,evoName:`Sixfold Verdict`,evoWith:`twin_shadow`}),e(`hexbow`,`Hexbow`,`projectile`,`#9dff6a`,`Heavy arrows that pierce whole ranks.`,{damage:20,cooldown:1.15,area:.5,speed:24,duration:1.4,pierce:5,countEvery:2,evoName:`Eclipse Volley`,evoWith:`slipstream`}),e(`cinder_orb`,`Cinder Orb`,`projectile`,`#ff6a2a`,`Fireballs that burst on impact.`,{damage:20,cooldown:1.4,area:.6,speed:15,duration:1.8,explode:2.6,evoName:`Sunfall Engine`,evoWith:`wide_halo`}),e(`arc_rosary`,`Arc Rosary`,`chain`,`#7cc8ff`,`Lightning leaps from enemy to enemy.`,{damage:15,cooldown:1.1,area:9,count:4,countEvery:1,evoName:`Heaven Short-Circuit`,evoWith:`hourglass`,evoCount:6}),e(`bone_choir`,`Bone Choir`,`summon`,`#e8e0c8`,`Raises skeletons that hunt for you.`,{damage:14,cooldown:.6,area:1.3,speed:9.5,duration:16,count:4,countEvery:2,evoName:`Choir Eternal`,evoWith:`last_candle`,evoCount:3}),e(`ghost_pack`,`Ghost Pack`,`summon`,`#58ffd0`,`Swift spectral wolves tear at the horde.`,{damage:13,cooldown:.6,area:1.2,speed:13,duration:12,count:2,countEvery:3,evoName:`The Moonless Hunt`,evoWith:`courier_wings`,evoCount:3}),e(`halo_lance`,`Halo Lance`,`beam`,`#ff5cf0`,`A cutting beam through everything in line.`,{damage:18,cooldown:1.5,area:.8,speed:13,duration:.3,knock:1,countEvery:3,evoName:`Orbital Litany`,evoWith:`brimstone_heart`}),e(`frost_lotus`,`Frost Lotus`,`nova`,`#a8f0ff`,`A ring of cold that slows what it hits.`,{damage:13,cooldown:2.4,area:4.6,chill:.5,countEvery:0,evoName:`Cocytus Bloom`,evoWith:`second_heart`}),e(`grave_mines`,`Grave Mines`,`mine`,`#c0ff3e`,`Leaves explosives where you walk.`,{damage:30,cooldown:1.9,area:2.6,duration:9,countEvery:3,evoName:`Minefield Gospel`,evoWith:`loaded_dice`}),e(`razor_moon`,`Razor Moon`,`boomerang`,`#ffb0d8`,`A crescent that flies out and returns.`,{damage:14,cooldown:1.6,area:.9,speed:17,duration:1.5,pierce:99,countEvery:3,evoName:`Blood Moon Rising`,evoWith:`slipstream`}),e(`judgement`,`Falling Judgement`,`strike`,`#fff2a0`,`Stars drop on enemies around you.`,{damage:32,cooldown:1.7,area:2,count:2,countEvery:2,evoName:`Choir of Falling Stars`,evoWith:`hungry_crown`,evoCount:3}),e(`black_rain`,`Black Rain`,`zone`,`#8a5cff`,`Pools of corrosion linger underfoot.`,{damage:6,cooldown:2.6,area:2.5,duration:4,countEvery:3,knock:0,evoName:`Black Deluge`,evoWith:`last_candle`}),e(`seeker_spirits`,`Seeker Spirits`,`projectile`,`#7dfcff`,`Lost souls that home in on enemies.`,{damage:13,cooldown:1.3,area:.45,speed:12,duration:3,count:2,homing:5,countEvery:2,evoName:`Seeking Host`,evoWith:`lodestone`}),e(`neon_serpent`,`Neon Serpent`,`arc`,`#38ffb0`,`A long whip that strikes front and back.`,{damage:13,cooldown:1.25,area:6,count:2,countEvery:4,knock:3,evoName:`Leviathan Coil`,evoWith:`wide_halo`}),e(`saw_halo`,`Saw Halo`,`orbit`,`#ff3860`,`Fast blades spin in a wide ring.`,{damage:9,cooldown:4.2,area:4.6,speed:5,duration:2.8,count:3,countEvery:2,knock:2,evoName:`Teeth of Saturn`,evoWith:`twin_shadow`}),e(`red_communion`,`Red Communion`,`aura`,`#d6103c`,`Drains blood from nearby enemies to heal you.`,{damage:4,cooldown:.75,area:2.9,leech:.03,knock:0,countEvery:0,evoName:`The Crimson Mass`,evoWith:`leech_root`}),e(`shatter_ray`,`Shatter Ray`,`beam`,`#6a8cff`,`Prismatic rays fire in several directions.`,{damage:12,cooldown:1.9,area:.6,speed:11,duration:.25,count:2,countEvery:2,evoName:`Prism Execution`,evoWith:`headsman_eye`}),e(`perdition_step`,`Perdition Step`,`zone`,`#ff7a1a`,`Fire burns wherever you have been.`,{damage:5,cooldown:.6,area:1.5,duration:2.6,speed:0,countEvery:0,knock:0,evoName:`Road to Perdition`,evoWith:`courier_wings`}),e(`sentry_idol`,`Sentry Idol`,`summon`,`#ffcf40`,`Plants a shrine gun that shoots for you.`,{damage:9,cooldown:3,area:9,speed:0,duration:9,count:1,countEvery:3,evoName:`Golden Battery`,evoWith:`ferryman_purse`,evoCount:2})],n=e=>e,r=[n({id:`veyra`,name:`Veyra`,title:`The Neon Ronin`,role:`Melee`,cost:0,lore:`She cut her own name off the ledger of the dead. Hell wants it back.`,hp:100,speed:7.4,armor:0,regen:.1,might:0,area:0,haste:0,crit:.1,magnet:0,luck:0,weapon:`mirage_katana`,pool:[`mirage_katana`,`razor_moon`,`neon_serpent`,`shatter_ray`,`perdition_step`,`saw_halo`,`red_communion`,`judgement`],special:{name:`Zero-Frame Draw`,desc:`Dash through the horde, cutting everything in your path.`,kind:`dash`,damage:90,cooldown:9,radius:2.6,count:1,duration:.28},look:{skin:`#f2c9a8`,hair:`#cfc4ea`,cloth:`#2a1840`,trim:`#e0203f`,glow:`#ff4a6e`,hairStyle:`long`,weapon:`katana`,cape:.6,bulk:.9,height:1}}),n({id:`brakk`,name:`Brakk`,title:`The Oathbreaker`,role:`Melee`,cost:0,lore:`He was the jailer of the fifth circle until he read the list of prisoners.`,hp:160,speed:6,armor:2,regen:.3,might:.05,area:0,haste:0,crit:0,magnet:0,luck:0,weapon:`chain_flail`,pool:[`chain_flail`,`saw_halo`,`grave_mines`,`neon_serpent`,`censer`,`frost_lotus`,`perdition_step`,`judgement`],special:{name:`Gatebreaker`,desc:`Slam the ground and throw the horde back.`,kind:`quake`,damage:120,cooldown:14,radius:8,count:1,duration:.4},look:{skin:`#a8705a`,hair:`#ff9a3d`,cloth:`#3a2a2a`,trim:`#8a8f9c`,glow:`#ff9a3d`,hairStyle:`mohawk`,weapon:`flail`,cape:0,bulk:1.5,height:1.15}}),n({id:`calix`,name:`Sister Calix`,title:`The Grave Templar`,role:`Melee`,cost:400,lore:`The church buried her with honours. She was not finished.`,hp:130,speed:6.5,armor:1,regen:.6,might:0,area:.05,haste:0,crit:0,magnet:0,luck:0,weapon:`censer`,pool:[`censer`,`judgement`,`arc_rosary`,`red_communion`,`frost_lotus`,`halo_lance`,`chain_flail`,`seeker_spirits`],special:{name:`Last Sanctuary`,desc:`Consecrate the ground: allies heal and enemies burn.`,kind:`sanctuary`,damage:22,cooldown:20,radius:6,count:1,duration:6},look:{skin:`#e8c4a0`,hair:`#1c1630`,cloth:`#ece4d4`,trim:`#d8a83a`,glow:`#ffd76a`,hairStyle:`halo`,weapon:`censer`,cape:1,bulk:1.1,height:1.02}}),n({id:`nyx`,name:`Nyx Arclight`,title:`The Bounty Saint`,role:`Ranged`,cost:0,lore:`Every demon has a price. She prints the posters herself.`,hp:90,speed:7.6,armor:0,regen:0,might:0,area:0,haste:.05,crit:.05,magnet:0,luck:.1,weapon:`twin_irons`,pool:[`twin_irons`,`grave_mines`,`shatter_ray`,`razor_moon`,`sentry_idol`,`seeker_spirits`,`cinder_orb`,`perdition_step`],special:{name:`Closing Time`,desc:`Spin and empty both irons in every direction.`,kind:`barrage`,damage:26,cooldown:12,radius:14,count:60,duration:1.4},look:{skin:`#d8a078`,hair:`#ff3d7a`,cloth:`#5a2030`,trim:`#ffe14d`,glow:`#ffe14d`,hairStyle:`hat`,weapon:`pistols`,cape:.5,bulk:.9,height:1}}),n({id:`oriel`,name:`Oriel`,title:`The Wingless`,role:`Ranged`,cost:600,lore:`She fell on purpose. Her aim did not.`,hp:85,speed:7.8,armor:0,regen:.1,might:.05,area:0,haste:0,crit:.12,magnet:.2,luck:0,weapon:`hexbow`,pool:[`hexbow`,`seeker_spirits`,`frost_lotus`,`ghost_pack`,`judgement`,`razor_moon`,`arc_rosary`,`black_rain`],special:{name:`Rain of Feathers`,desc:`Call a storm of arrows down around you.`,kind:`strikes`,damage:55,cooldown:14,radius:9,count:22,duration:1.6},look:{skin:`#f6dcc8`,hair:`#9dff6a`,cloth:`#1f4038`,trim:`#e8e0c8`,glow:`#9dff6a`,hairStyle:`bob`,weapon:`bow`,cape:.7,bulk:.8,height:1.05}}),n({id:`ember`,name:`Ember Vale`,title:`The Arsonist Choirgirl`,role:`Magic`,cost:500,lore:`She sang one note too high and the cathedral has been burning since.`,hp:80,speed:7,armor:0,regen:0,might:.12,area:.08,haste:0,crit:0,magnet:0,luck:0,weapon:`cinder_orb`,pool:[`cinder_orb`,`perdition_step`,`judgement`,`censer`,`black_rain`,`grave_mines`,`halo_lance`,`neon_serpent`],special:{name:`Encore`,desc:`Meteors hammer the ground around you.`,kind:`strikes`,damage:110,cooldown:16,radius:10,count:12,duration:2},look:{skin:`#ffd8b8`,hair:`#ff5a2a`,cloth:`#401018`,trim:`#ffb13d`,glow:`#ff6a2a`,hairStyle:`spikes`,weapon:`orb`,cape:.3,bulk:.8,height:.94}}),n({id:`volt`,name:`Sera Volt`,title:`The Storm Medium`,role:`Magic`,cost:900,lore:`The dead call her on dead lines. She answers with the current.`,hp:85,speed:7.2,armor:0,regen:0,might:0,area:0,haste:.12,crit:0,magnet:0,luck:.05,weapon:`arc_rosary`,pool:[`arc_rosary`,`halo_lance`,`frost_lotus`,`shatter_ray`,`seeker_spirits`,`saw_halo`,`sentry_idol`,`judgement`],special:{name:`Blackout`,desc:`Discharge everything: a huge shock that stuns the horde.`,kind:`quake`,damage:95,cooldown:13,radius:11,count:1,duration:1.4},look:{skin:`#e4c8e8`,hair:`#7cc8ff`,cloth:`#1c2a5a`,trim:`#c8d8ff`,glow:`#7cc8ff`,hairStyle:`spikes`,weapon:`staff`,cape:.8,bulk:.8,height:1}}),n({id:`ossian`,name:`Ossian Kane`,title:`The Choirmaster`,role:`Summoner`,cost:700,lore:`He never learned to fight. He learned who had.`,hp:90,speed:6.6,armor:0,regen:.1,might:0,area:0,haste:0,crit:0,magnet:.15,luck:0,weapon:`bone_choir`,pool:[`bone_choir`,`black_rain`,`seeker_spirits`,`red_communion`,`sentry_idol`,`ghost_pack`,`grave_mines`,`frost_lotus`],special:{name:`Standing Ovation`,desc:`Raise a crowd of skeletons for a short time.`,kind:`raise`,damage:20,cooldown:20,radius:6,count:14,duration:9},look:{skin:`#c8c4d8`,hair:`#d8d0e8`,cloth:`#241c34`,trim:`#7a5cb0`,glow:`#c0a0ff`,hairStyle:`hood`,weapon:`scythe`,cape:1,bulk:.9,height:1.1}}),n({id:`lupa`,name:`Lupa`,title:`Mother of the Moonless`,role:`Summoner`,cost:1e3,lore:`The wood of the seventh circle raised her. The wolves only helped.`,hp:110,speed:7.8,armor:0,regen:.3,might:0,area:0,haste:0,crit:.05,magnet:0,luck:0,weapon:`ghost_pack`,pool:[`ghost_pack`,`mirage_katana`,`razor_moon`,`red_communion`,`neon_serpent`,`hexbow`,`frost_lotus`,`perdition_step`],special:{name:`Howl`,desc:`Call a full pack and strike fear into the horde.`,kind:`raise`,damage:26,cooldown:17,radius:5,count:9,duration:8},look:{skin:`#b88868`,hair:`#4a5a68`,cloth:`#2c4a48`,trim:`#58ffd0`,glow:`#58ffd0`,hairStyle:`mane`,weapon:`claws`,cape:.5,bulk:1,height:1.02}}),n({id:`kilo`,name:`Kilo-9`,title:`The Haunted Machine`,role:`Magic`,cost:1200,lore:`A warden drone with nine human souls in its memory. They voted to escape.`,hp:120,speed:6.4,armor:1,regen:0,might:.05,area:0,haste:.03,crit:0,magnet:.1,luck:0,weapon:`halo_lance`,pool:[`halo_lance`,`sentry_idol`,`shatter_ray`,`saw_halo`,`twin_irons`,`arc_rosary`,`cinder_orb`,`grave_mines`],special:{name:`Orbital Prayer`,desc:`Sweep a vast laser in a full circle.`,kind:`laser`,damage:34,cooldown:15,radius:15,count:1,duration:2},look:{skin:`#8a92a8`,hair:`#ff5cf0`,cloth:`#3a4058`,trim:`#c8ccd8`,glow:`#ff5cf0`,hairStyle:`visor`,weapon:`cannon`,cape:0,bulk:1.3,height:1.1}}),n({id:`pike`,name:`Morrow Pike`,title:`The Last Gravedigger`,role:`Ranged`,cost:0,unlock:{feat:`mine`,need:4},lore:`He dug graves for nine circles of the dead. There is one hole he will not fill in.`,hp:125,speed:6.7,armor:1,regen:.2,might:0,area:.08,haste:0,crit:0,magnet:.1,luck:.1,weapon:`grave_mines`,pool:[`grave_mines`,`black_rain`,`bone_choir`,`chain_flail`,`cinder_orb`,`sentry_idol`,`razor_moon`,`frost_lotus`],special:{name:`Open Grave`,desc:`A pit drags the horde in, then slams shut.`,kind:`grave`,damage:170,cooldown:14,radius:8,count:1,duration:1.8},look:{skin:`#c89a7a`,hair:`#6a5a48`,cloth:`#3c3a24`,trim:`#8a6a3a`,glow:`#c0ff3e`,hairStyle:`lamp`,weapon:`shovel`,cape:.4,bulk:1.25,height:1.04}}),n({id:`isaura`,name:`Isaura Wane`,title:`The Held Breath`,role:`Magic`,cost:0,unlock:{feat:`restraint`,need:1},lore:`She drew one breath before the lake froze over. She has been saving it.`,hp:90,speed:7.2,armor:0,regen:.2,might:.05,area:.1,haste:0,crit:0,magnet:0,luck:0,weapon:`frost_lotus`,pool:[`frost_lotus`,`shatter_ray`,`seeker_spirits`,`razor_moon`,`arc_rosary`,`halo_lance`,`black_rain`,`saw_halo`],special:{name:`Whiteout`,desc:`Breathe out a blizzard that slows and shreds the nearest demons.`,kind:`breath`,damage:24,cooldown:13,radius:11,count:1,duration:2.2},look:{skin:`#a4bce0`,hair:`#f4f8ff`,cloth:`#4a6a9a`,trim:`#e8f4ff`,glow:`#a8f0ff`,hairStyle:`crown`,weapon:`fans`,cape:.9,bulk:.8,height:1.06}}),n({id:`hollis`,name:`Hollis Tock`,title:`The Hour Thief`,role:`Summoner`,cost:0,unlock:{feat:`lantern`,need:25},lore:`He stole a single hour from the devil and has been spending it ever since.`,hp:95,speed:7,armor:0,regen:0,might:0,area:0,haste:.08,crit:0,magnet:0,luck:.1,weapon:`sentry_idol`,pool:[`sentry_idol`,`twin_irons`,`saw_halo`,`arc_rosary`,`grave_mines`,`ghost_pack`,`halo_lance`,`hexbow`],special:{name:`Borrowed Hour`,desc:`Time slips: every weapon and shrine gun runs three times as fast.`,kind:`overdrive`,damage:40,cooldown:18,radius:5,count:2,duration:5},look:{skin:`#e8b890`,hair:`#a83a20`,cloth:`#1c4a3c`,trim:`#c88a2a`,glow:`#ffcf40`,hairStyle:`tophat`,weapon:`key`,cape:.55,bulk:.85,height:.98}}),n({id:`carmine`,name:`Carmine Dusk`,title:`The Red Hostess`,role:`Melee`,cost:0,unlock:{feat:`slayer`,need:2e4},lore:`Four hundred guests came to her wedding. She was still thirsty.`,hp:105,speed:7.5,armor:0,regen:0,might:.05,area:0,haste:0,crit:.05,magnet:0,luck:0,weapon:`red_communion`,pool:[`red_communion`,`mirage_katana`,`razor_moon`,`neon_serpent`,`black_rain`,`perdition_step`,`ghost_pack`,`saw_halo`],special:{name:`Last Toast`,desc:`Drink from every demon around you, healing for each one.`,kind:`feast`,damage:30,cooldown:16,radius:7.5,count:12,duration:3},look:{skin:`#f4dcdc`,hair:`#c01030`,cloth:`#1a0c14`,trim:`#e8c0c8`,glow:`#ff2447`,hairStyle:`twin`,weapon:`rapier`,cape:1,bulk:.82,height:1.03}}),n({id:`thorne`,name:`Thorne`,title:`Heir of the Ninth`,role:`Magic`,cost:0,unlock:{feat:`lords`,need:9},lore:`Born to the throne at the bottom of everything. He would rather burn it.`,hp:120,speed:6.9,armor:1,regen:.2,might:.1,area:0,haste:0,crit:.08,magnet:0,luck:0,weapon:`judgement`,pool:[`judgement`,`perdition_step`,`halo_lance`,`mirage_katana`,`chain_flail`,`cinder_orb`,`shatter_ray`,`red_communion`],special:{name:`Royal Sentence`,desc:`The strongest demon near you is struck down, again and again.`,kind:`verdict`,damage:130,cooldown:15,radius:12,count:14,duration:2.4},look:{skin:`#8a7ab0`,hair:`#f0e8d8`,cloth:`#16121e`,trim:`#d8b850`,glow:`#fff2a0`,hairStyle:`horns`,weapon:`greatsword`,cape:.95,bulk:1.2,height:1.14}})],i={imp:[12,6,3.4,.5,1],hound:[10,6,4.9,.55,1],brute:[60,14,2.4,.95,4],wraith:[16,7,3.2,.5,2],eye:[18,7,2.8,.55,2],crawler:[8,5,4.2,.45,1],knight:[30,10,2.9,.6,2],moth:[7,5,4.6,.4,1],toad:[22,9,3,.6,2],urn:[55,8,1.8,.8,5],slug:[34,8,2.6,.65,3],priest:[26,5,2.9,.5,4],mask:[26,8,2.7,.6,3],archer:[18,6,3,.5,3],mortar:[36,8,2.2,.7,3],jester:[20,9,3.9,.5,2]},a=(e,t,n,r,a)=>{let[o,s,c,l,u]=i[n];return{id:e,name:t,shape:n,ai:r,color:a,hp:o,damage:s,speed:c,radius:l,xp:u}},o={leap:{attackEvery:4,attackRange:9,attackDamage:11,maxAlive:12},lob:{attackEvery:4.4,attackRange:14,attackDamage:11,attackCount:1,maxAlive:6},volley:{attackEvery:4.2,attackRange:14,attackDamage:5,attackCount:3,maxAlive:7},nova:{attackEvery:5,attackRange:12,attackDamage:5,attackCount:8,maxAlive:5},trail:{attackEvery:1.6,attackRange:26,attackDamage:3,maxAlive:6},mend:{attackEvery:3.5,attackRange:5,attackDamage:12,maxAlive:4},blink:{attackEvery:5,attackRange:18,maxAlive:8},brood:{attackEvery:6,attackRange:18,attackCount:2,maxAlive:3},snipe:{attackEvery:4.8,attackRange:17,attackDamage:11,maxAlive:4}},s=(e,t,n,r,i,s={})=>({...a(e,t,n,r,i),...o[r],...s}),c=[a(`commuter`,`Hollow Commuter`,`imp`,`chase`,`#6f7fb0`),a(`lantern_moth`,`Lantern Moth`,`moth`,`drift`,`#a8b8e8`),a(`faded_knight`,`Faded Knight`,`knight`,`chase`,`#4a5688`),a(`regret`,`Regret`,`wraith`,`shoot`,`#8fa0d8`),a(`gale_harpy`,`Gale Harpy`,`moth`,`drift`,`#d85a9a`),a(`silk_stalker`,`Silk Stalker`,`crawler`,`chase`,`#a03878`),a(`duelist`,`Heartless Duelist`,`knight`,`charge`,`#8a2a60`),a(`perfume`,`Perfume Wraith`,`wraith`,`shoot`,`#e88ac0`),a(`bloatling`,`Bloatling`,`imp`,`split`,`#7a9a3a`),a(`maw_hound`,`Maw Hound`,`hound`,`chase`,`#5a7a2a`),a(`offal_brute`,`Offal Brute`,`brute`,`burst`,`#8a7a3a`),a(`plague_eye`,`Plague Eye`,`eye`,`shoot`,`#b0c84a`),a(`coin_tick`,`Coin Tick`,`crawler`,`chase`,`#d8a030`),a(`enforcer`,`Gilded Enforcer`,`knight`,`chase`,`#b07a20`),a(`debt_hound`,`Debt Hound`,`hound`,`charge`,`#8a5a18`),a(`vault_golem`,`Vault Golem`,`brute`,`chase`,`#e0b850`),a(`drowner`,`Styx Drowner`,`imp`,`chase`,`#3a7a70`),a(`rage_hound`,`Rage Hound`,`hound`,`charge`,`#c03a30`),a(`berserker`,`Red Berserker`,`brute`,`charge`,`#a02828`),a(`spite_eye`,`Spite Eye`,`eye`,`shoot`,`#e06040`),a(`heretic`,`Ash Heretic`,`imp`,`shoot`,`#a05030`),a(`tomb_wraith`,`Tomb Wraith`,`wraith`,`drift`,`#d87a40`),a(`pyre_knight`,`Pyre Knight`,`knight`,`burst`,`#7a3020`),a(`cinder_moth`,`Cinder Moth`,`moth`,`burst`,`#ff9040`),a(`thorn_crawler`,`Thorn Crawler`,`crawler`,`split`,`#6a2a3a`),a(`raider`,`Centaur Raider`,`hound`,`charge`,`#a03048`),a(`flayed_brute`,`Flayed Brute`,`brute`,`chase`,`#d04050`),a(`blood_eye`,`Blood Eye`,`eye`,`shoot`,`#ff4060`),a(`mimic_clerk`,`Mimic Clerk`,`imp`,`split`,`#6a4aa8`),a(`two_face`,`Two-Faced Wraith`,`wraith`,`shoot`,`#a870e0`),a(`serpent_thief`,`Serpent Thief`,`crawler`,`charge`,`#4a8a6a`),a(`malebranche`,`Hooked Devil`,`moth`,`charge`,`#8040c0`),a(`traitor`,`Frostbitten Traitor`,`imp`,`chase`,`#5a90b8`),a(`ice_hound`,`Rime Hound`,`hound`,`charge`,`#8ac8e8`),a(`glacier_brute`,`Glacier Brute`,`brute`,`burst`,`#4a78a8`),a(`cocytus_eye`,`Cocytus Eye`,`eye`,`shoot`,`#b0e8ff`),s(`turnstile_toad`,`Turnstile Toad`,`toad`,`leap`,`#5a78c8`),s(`curfew_mask`,`Curfew Mask`,`mask`,`nova`,`#b8b0e8`),s(`veil_dancer`,`Veil Dancer`,`jester`,`blink`,`#ff7ac8`),s(`spurned_archer`,`Spurned Archer`,`archer`,`snipe`,`#b04a90`),s(`grease_slug`,`Grease Slug`,`slug`,`trail`,`#a8a040`,{hp:24,maxAlive:4}),s(`stewpot_mother`,`Stewpot Mother`,`urn`,`brood`,`#8a5a30`,{hp:42,maxAlive:2}),s(`coin_slinger`,`Coin Slinger`,`jester`,`volley`,`#f0c040`),s(`bomb_broker`,`Bomb Broker`,`mortar`,`lob`,`#9a7030`),s(`bog_leaper`,`Bog Leaper`,`toad`,`leap`,`#4a9a70`),s(`howling_mask`,`Howling Mask`,`mask`,`nova`,`#e05040`),s(`cremator`,`Cremator`,`mortar`,`lob`,`#c06030`),s(`false_prophet`,`False Prophet`,`priest`,`mend`,`#e8a860`),s(`gore_slug`,`Gore Slug`,`slug`,`trail`,`#b83048`),s(`thorn_marksman`,`Thorn Marksman`,`archer`,`snipe`,`#7a3a48`),s(`vanishing_jester`,`Vanishing Jester`,`jester`,`blink`,`#b070ff`),s(`card_sharp`,`Card Sharp`,`archer`,`volley`,`#5a8ad0`),s(`rime_matron`,`Rime Matron`,`urn`,`brood`,`#80b8d8`),s(`frozen_vicar`,`Frozen Vicar`,`priest`,`mend`,`#c0e0f8`)],l=(e,t,n,r,i,a,o)=>({id:e,name:t,title:n,shape:r,ai:`boss`,color:i,hp:2600+a*500,damage:18+a,speed:2.9+a*.08,radius:2,xp:120,attacks:o,attackEvery:Math.max(1.8,3-a*.12),bulletDamage:10+a,bulletCount:12+a}),u=[l(`charon`,`Charon`,`The Last Conductor`,`wraith`,`#5a6ac0`,0,[`ring`,`summon`]),l(`minos`,`Minos`,`Judge of Storms`,`crawler`,`#d04a90`,1,[`spiral`,`charge`]),l(`cerberus`,`Cerberus`,`The Three-Mouth Engine`,`hound`,`#7a9a30`,2,[`fan`,`charge`,`slam`]),l(`plutus`,`Plutus`,`The Golden Auditor`,`brute`,`#f0b830`,3,[`slam`,`ring`,`summon`]),l(`phlegyas`,`Phlegyas`,`Rower of Rage`,`knight`,`#d03828`,4,[`charge`,`fan`,`slam`]),l(`medusa`,`Medusa`,`Queen of Burning Tombs`,`crawler`,`#e87030`,5,[`spiral`,`fan`,`summon`]),l(`minotaur`,`The Minotaur`,`King of the Abattoir`,`brute`,`#c02840`,6,[`charge`,`slam`,`ring`]),l(`geryon`,`Geryon`,`The Honest Face`,`moth`,`#8a4ad8`,7,[`spiral`,`summon`,`charge`,`fan`]),l(`lucifer`,`Lucifer`,`The Frozen Star`,`knight`,`#80d0ff`,8,[`spiral`,`ring`,`slam`,`summon`,`fan`])],d=[0,1.2,3,4.6,5.6,6.2,6.6,6.4,4.6],f=(e,t)=>({...t,hpMul:+(1+d[e]*.36).toFixed(2),dmgMul:+(1+d[e]*.18).toFixed(2),hpGrow:.42,spawnStart:18+e*2,spawnGrow:26+e*2,seed:101+e*37}),p={heroes:r,weapons:t,enemies:c,bosses:u,worlds:[f(0,{id:`limbo`,name:`Limbo`,sin:`The Unclaimed`,kanji:`辺獄`,blurb:`A city of dead signage where nobody was ever judged.`,terrain:`veil`,terrainName:`The Veil`,terrainDesc:`Enemies wading through fog move at half speed.`,terrainPower:.5,enemies:[`commuter`,`turnstile_toad`,`lantern_moth`,`faded_knight`,`curfew_mask`,`regret`],boss:`charon`,ground:`#23264a`,ground2:`#2f3563`,wall:`#3a3f70`,accent:`#7f9cff`,accent2:`#ff4f9a`,fog:`#1b1d40`,ambient:1,prop:`city`}),f(1,{id:`lust`,name:`Lust`,sin:`The Tempest`,kanji:`色欲`,blurb:`Lovers thrown forever around a storm that will not break.`,terrain:`wind`,terrainName:`Tempest lanes`,terrainDesc:`Gusts drag you along the lane. Ride them or fight them.`,terrainPower:5,enemies:[`gale_harpy`,`veil_dancer`,`silk_stalker`,`duelist`,`spurned_archer`,`perfume`],boss:`minos`,ground:`#3a1a44`,ground2:`#4d2358`,wall:`#6a2c6c`,accent:`#ff5cae`,accent2:`#8a7cff`,fog:`#2c1038`,ambient:1,prop:`pillar`}),f(2,{id:`gluttony`,name:`Gluttony`,sin:`The Rotting Banquet`,kanji:`暴食`,blurb:`The feast ended a thousand years ago. The guests did not leave.`,terrain:`sludge`,terrainName:`Sludge`,terrainDesc:`Slows you and eats at your health.`,terrainPower:3,enemies:[`bloatling`,`grease_slug`,`maw_hound`,`offal_brute`,`stewpot_mother`,`plague_eye`],boss:`cerberus`,ground:`#2c321c`,ground2:`#3b4224`,wall:`#5a4c30`,accent:`#b8e03a`,accent2:`#ff8a3d`,fog:`#1e2614`,ambient:.95,prop:`maw`}),f(3,{id:`greed`,name:`Greed`,sin:`The Mint`,kanji:`強欲`,blurb:`A foundry that melts sinners into coin and pays them in it.`,terrain:`conveyor`,terrainName:`Conveyors`,terrainDesc:`Belts carry everything on them. Enemies here drop more obols.`,terrainPower:4,enemies:[`coin_tick`,`coin_slinger`,`enforcer`,`debt_hound`,`bomb_broker`,`vault_golem`],boss:`plutus`,ground:`#33241c`,ground2:`#443022`,wall:`#7a5524`,accent:`#ffc23d`,accent2:`#ff5a2a`,fog:`#261810`,ambient:1,prop:`furnace`}),f(4,{id:`wrath`,name:`Wrath`,sin:`The Styx`,kanji:`憤怒`,blurb:`The drowned fight on the surface and gurgle hymns below it.`,terrain:`fury`,terrainName:`Styx water`,terrainDesc:`You wade slowly, but deal 35% more damage.`,terrainPower:.35,enemies:[`drowner`,`bog_leaper`,`rage_hound`,`berserker`,`howling_mask`,`spite_eye`],boss:`phlegyas`,ground:`#1e2e32`,ground2:`#283c40`,wall:`#4a3a3a`,accent:`#ff4b3a`,accent2:`#3fe0c8`,fog:`#122024`,ambient:.95,prop:`wreck`}),f(5,{id:`heresy`,name:`Heresy`,sin:`The Burning Tombs`,kanji:`異端`,blurb:`Rows of open graves, each lit from inside.`,terrain:`embers`,terrainName:`Tomb fire`,terrainDesc:`Vents flare on and off. Flames hurt you and the horde alike.`,terrainPower:14,enemies:[`heretic`,`cremator`,`tomb_wraith`,`pyre_knight`,`false_prophet`,`cinder_moth`],boss:`medusa`,ground:`#30201f`,ground2:`#3e2a27`,wall:`#5c4a48`,accent:`#ff7a2a`,accent2:`#ffd23d`,fog:`#221210`,ambient:.95,prop:`tomb`}),f(6,{id:`violence`,name:`Violence`,sin:`The Thornwood`,kanji:`暴力`,blurb:`A forest that bleeds around a river that boils.`,terrain:`blood`,terrainName:`Boiling blood`,terrainDesc:`Burns you and slowly heals the damned.`,terrainPower:6,enemies:[`thorn_crawler`,`gore_slug`,`raider`,`flayed_brute`,`thorn_marksman`,`blood_eye`],boss:`minotaur`,ground:`#2a1a24`,ground2:`#38222e`,wall:`#3a2028`,accent:`#ff2e4e`,accent2:`#ffb0a0`,fog:`#1c0c16`,ambient:.95,prop:`thorn`}),f(7,{id:`fraud`,name:`Fraud`,sin:`The Ten Ditches`,kanji:`欺瞞`,blurb:`Ten rings of walls, and every door lies about where it goes.`,terrain:`portal`,terrainName:`False doors`,terrainDesc:`Step on a door to come out of another one.`,terrainPower:3,enemies:[`mimic_clerk`,`vanishing_jester`,`two_face`,`serpent_thief`,`card_sharp`,`malebranche`],boss:`geryon`,ground:`#221a3c`,ground2:`#2e2450`,wall:`#4c3a80`,accent:`#b05cff`,accent2:`#4dffa8`,fog:`#160f2c`,ambient:1,prop:`mirror`}),f(8,{id:`treachery`,name:`Treachery`,sin:`The Frozen Lake`,kanji:`裏切`,blurb:`The bottom of everything. It is quiet, and it is watching.`,terrain:`ice`,terrainName:`Cocytus ice`,terrainDesc:`You keep sliding in the direction you were moving.`,terrainPower:1.6,enemies:[`traitor`,`rime_matron`,`ice_hound`,`glacier_brute`,`frozen_vicar`,`cocytus_eye`],boss:`lucifer`,ground:`#20344e`,ground2:`#2c4666`,wall:`#5a86ac`,accent:`#8ae8ff`,accent2:`#ff4f7a`,fog:`#14243c`,ambient:1.05,prop:`crystal`})],passives:[{id:`brimstone_heart`,name:`Brimstone Heart`,desc:`More damage`,stat:`might`,per:.1,max:5},{id:`hourglass`,name:`Cracked Hourglass`,desc:`Weapons fire more often`,stat:`haste`,per:.08,max:5},{id:`wide_halo`,name:`Wide Halo`,desc:`Larger attacks`,stat:`area`,per:.1,max:5},{id:`slipstream`,name:`Slipstream`,desc:`Faster projectiles`,stat:`projSpeed`,per:.12,max:5},{id:`last_candle`,name:`The Last Candle`,desc:`Longer-lasting effects`,stat:`duration`,per:.12,max:5},{id:`twin_shadow`,name:`Twin Shadow`,desc:`One more of everything`,stat:`amount`,per:1,max:2},{id:`ox_plate`,name:`Ox-Iron Plate`,desc:`Take less damage per hit`,stat:`armor`,per:1.5,max:5},{id:`second_heart`,name:`Second Heart`,desc:`More health`,stat:`maxHp`,per:.14,max:5},{id:`leech_root`,name:`Leech Root`,desc:`Recover health over time`,stat:`regen`,per:.4,max:5},{id:`courier_wings`,name:`Courier Wings`,desc:`Move faster`,stat:`move`,per:.07,max:5},{id:`lodestone`,name:`Soul Lodestone`,desc:`Collect from further away`,stat:`magnet`,per:.35,max:4},{id:`loaded_dice`,name:`Loaded Dice`,desc:`Better luck with drops and chests`,stat:`luck`,per:.12,max:5},{id:`ferryman_purse`,name:`Ferryman Purse`,desc:`More obols and iron`,stat:`greed`,per:.15,max:5},{id:`hungry_crown`,name:`Hungry Crown`,desc:`More experience`,stat:`growth`,per:.08,max:5},{id:`headsman_eye`,name:`Headsman's Eye`,desc:`More critical hits`,stat:`crit`,per:.07,max:5}],rules:{runMinutes:12,rivalMinutes:6,enemyCap:600,onlineCap:280,eliteEvery:50,ringEvery:95,xpBase:5,xpStep:9,pickTime:12,reviveTime:3,rivalRespawn:5,curseCost:40,curseSize:14,dropObol:.018,dropIron:.02,dropItem:1e-4,dropElite:.12,dropChest:.15,dropHeal:.006,endlessGrow:.12,playerHpScale:.55,contactCooldown:.6,contactGap:.13,chargeSpeed:2.7,newEnemyShare:.4,reviveCost:150,reviveCostMul:2},base:{waveSeconds:22,enemyHp:9,enemyHpGrow:1.1,enemyDamage:.8,enemyDamageGrow:1.09,enemySpeed:2.6,enemyCount:6,enemyCountGrow:.5,obolPerKill:.6,cinderPerKill:2,cinderCost:14,cinderCostMul:1.17,offlineHours:8,offlineRate:.5,minerRate:2.2,minerCost:40,minerCostMul:1.45,pickCost:25,pickCostMul:1.6,glassChance:.06,helpCost:25,forgeIron:60,forgeGlass:2},baseUpgrades:[{id:`damage`,name:`Lantern Flame`,desc:`Damage per bolt`,group:`Attack`,base:6,per:2.5,max:100,cost:20,costMul:1.13,iron:0,unit:``},{id:`rate`,name:`Crank Speed`,desc:`Bolts per second`,group:`Attack`,base:1.1,per:.09,max:60,cost:30,costMul:1.16,iron:0,unit:`/s`},{id:`range`,name:`Long Sight`,desc:`Attack range`,group:`Attack`,base:13,per:.35,max:30,cost:35,costMul:1.18,iron:0,unit:`m`},{id:`multishot`,name:`Split Wick`,desc:`Targets per volley`,group:`Attack`,base:1,per:1,max:6,cost:300,costMul:3,iron:40,unit:``},{id:`crit`,name:`Killing Light`,desc:`Critical chance`,group:`Attack`,base:.05,per:.015,max:40,cost:45,costMul:1.17,iron:0,unit:`%`},{id:`tesla`,name:`Tesla Gargoyles`,desc:`Lightning turrets on the wall`,group:`Attack`,base:0,per:1,max:6,cost:250,costMul:2.2,iron:60,unit:``},{id:`hp`,name:`Black Masonry`,desc:`Tower health`,group:`Defense`,base:100,per:30,max:100,cost:20,costMul:1.13,iron:0,unit:``},{id:`regen`,name:`Mortar Imps`,desc:`Health repaired per second`,group:`Defense`,base:.6,per:.45,max:60,cost:25,costMul:1.15,iron:0,unit:`/s`},{id:`armor`,name:`Iron Cladding`,desc:`Damage blocked per hit`,group:`Defense`,base:0,per:.8,max:60,cost:30,costMul:1.16,iron:5,unit:``},{id:`thorns`,name:`Spike Skirt`,desc:`Damage returned to attackers`,group:`Defense`,base:0,per:4,max:40,cost:40,costMul:1.17,iron:5,unit:``},{id:`frost`,name:`Frost Moat`,desc:`Slows enemies near the wall`,group:`Defense`,base:0,per:.06,max:10,cost:180,costMul:1.6,iron:30,unit:`%`},{id:`tithe`,name:`Tithe Collector`,desc:`Obols from tower kills`,group:`Utility`,base:1,per:.08,max:50,cost:50,costMul:1.18,iron:0,unit:`x`},{id:`cinder`,name:`Cinder Trap`,desc:`Cinders from tower kills`,group:`Utility`,base:1,per:.08,max:50,cost:40,costMul:1.17,iron:0,unit:`x`},{id:`smelter`,name:`Night Smelter`,desc:`Miner output`,group:`Utility`,base:1,per:.12,max:40,cost:60,costMul:1.2,iron:10,unit:`x`},{id:`supply`,name:`Supply Chute`,desc:`Healing sent to your hero every 5 waves`,group:`Utility`,base:10,per:5,max:12,cost:120,costMul:1.5,iron:15,unit:``}],meta:[{id:`m_might`,name:`Pact of Ruin`,desc:`Damage`,stat:`might`,per:.05,max:8,cost:190,costMul:1.7},{id:`m_hp`,name:`Pact of Flesh`,desc:`Health`,stat:`maxHp`,per:.08,max:6,cost:140,costMul:1.7},{id:`m_armor`,name:`Pact of Iron`,desc:`Armor`,stat:`armor`,per:.6,max:5,cost:240,costMul:1.9},{id:`m_haste`,name:`Pact of Hours`,desc:`Attack rate`,stat:`haste`,per:.03,max:5,cost:360,costMul:1.9},{id:`m_area`,name:`Pact of Shadow`,desc:`Attack size`,stat:`area`,per:.05,max:4,cost:290,costMul:1.9},{id:`m_move`,name:`Pact of Flight`,desc:`Move speed`,stat:`move`,per:.04,max:4,cost:220,costMul:1.8},{id:`m_magnet`,name:`Pact of Hunger`,desc:`Pickup range`,stat:`magnet`,per:.2,max:4,cost:140,costMul:1.7},{id:`m_growth`,name:`Pact of Memory`,desc:`Experience`,stat:`growth`,per:.04,max:5,cost:340,costMul:1.9},{id:`m_greed`,name:`Pact of Coin`,desc:`Obols and iron`,stat:`greed`,per:.1,max:6,cost:240,costMul:1.7},{id:`m_luck`,name:`Pact of Chance`,desc:`Luck`,stat:`luck`,per:.08,max:5,cost:260,costMul:1.8},{id:`m_amount`,name:`Pact of Echoes`,desc:`One extra projectile`,stat:`amount`,per:1,max:1,cost:6e3,costMul:1},{id:`m_revive`,name:`Pact of Return`,desc:`Rise again once per run`,stat:`revive`,per:1,max:1,cost:2880,costMul:1}]},m=[`might`,`area`,`projSpeed`,`duration`,`haste`,`amount`,`maxHp`,`regen`,`armor`,`move`,`magnet`,`luck`,`greed`,`growth`,`crit`,`revive`],h=class{s;constructor(e){this.s=e>>>0}next(){this.s=this.s+0x6d2b79f5>>>0;let e=this.s;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e){return Math.floor(this.next()*e)}chance(e){return this.next()<e}pick(e){return e[this.int(e.length)]}};function g(e,t=e.seed,n=96){let r=new h(t),i=new Uint8Array(n*n),a=n/2,o=(e,n,r,i=0)=>function(e,t,n){let r=(e,t)=>{let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x55fdc781);return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296},i=Math.floor(e),a=Math.floor(t),o=e=>e*e*(3-2*e),s=o(e-i),c=o(t-a),l=r(i,a),u=r(i+1,a),d=r(i,a+1),f=r(i+1,a+1);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}(e/r,n/r,t+i);for(let t=0;t<n;t++)for(let r=0;r<n;r++){let s=r-a,c=t-a,l=Math.hypot(s,c),u=Math.atan2(c,s),d=0;switch(e.terrain){case`veil`:{let e=r%14,n=t%12;e<5&&n<4&&o(r-e,t-n,1,5)>.45?d=1:o(r,t,9)>.66&&(d=2);break}case`wind`:{let e=(u/Math.PI*3+l/11+60)%2;e<.42&&l>9?d=2:e>1.15&&e<1.32&&(r+t)%5<2&&l>9&&(d=1);break}case`sludge`:o(r,t,8)>.68?d=2:o(r,t,5,9)>.79&&(d=1);break;case`conveyor`:{let e=t%16;e>=6&&e<9&&l>5?d=2:(e===13||e===14)&&r%12<7&&(d=1);break}case`fury`:{let e=Math.sin(r/9)*9+Math.sin(r/4.3)*3,n=Math.cos(t/10)*10;Math.abs(c-e)<5||Math.abs(s-26-n)<4?d=2:o(r,t,4,3)>.82&&(d=1);break}case`embers`:{let e=r%9,n=t%8;e>2&&e<5&&n>1&&n<6?d=1:(e===7&&n===4||e===0&&n===0)&&(d=2);break}case`blood`:Math.abs(l-27-o(r,t,7)*6)<2.6&&Math.abs(Math.sin(u*3))>.25?d=2:o(r,t,2.6,7)>.8&&l>6&&(d=1);break;case`portal`:l%9<1.3&&l>8&&Math.abs(Math.sin(u*2+Math.floor(l/9)*1.1))>.24&&(d=1);break;case`ice`:o(r,t,13)>.42&&(d=2),o(r,t,2.4,3)>.86&&(d=1)}l<5&&(d=d===1?0:d),(r<1||t<1||r>n-2||t>n-2)&&(d=1),i[t*n+r]=d}let s=new Uint8Array(n*n),c=[Math.floor(a)*n+Math.floor(a)];for(s[c[0]]=1;c.length;){let e=c.pop();for(let t of[1,-1,n,-n]){let n=e+t;!s[n]&&i[n]!==1&&(s[n]=1,c.push(n))}}for(let e=0;e<i.length;e++)s[e]||(i[e]=1);let l=(e,t,o)=>{for(let s=0,c=0;s<e&&c<4e3;c++){let e=3+r.int(n-6),c=3+r.int(n-6),l=c*n+e;i[l]!==0||Math.hypot(e-a,c-a)<o||[1,-1,n,-n].some(e=>i[l+e]===1)||(i[l]=t,s++)}};return l(16,3,8),l(8,4,14),e.terrain===`portal`&&l(14,2,7),{id:`gen-${e.id}`,name:e.name,world:e.id,size:n,tiles:Array.from(i).join(``),spawn:[Math.floor(a),Math.floor(a)]}}function _(e,t){let n=e.worlds.find(e=>e.id===t.world)??e.worlds[0];return{id:t.id,name:t.name,world:n,size:t.size,half:t.size*2/2,tiles:Uint8Array.from(t.tiles,Number),spawn:t.spawn}}var v=(e,t,n)=>{let r=Math.floor((t+e.half)/2),i=Math.floor((n+e.half)/2);return r<0||i<0||r>=e.size||i>=e.size?1:e.tiles[i*e.size+r]},y=(e,t,n)=>[(t+.5)*2-e.half,(n+.5)*2-e.half];function b(e,t,n){if(e.world.terrain===`conveyor`)return[Math.floor((n+e.half)/2/16)%2?1:-1,0];let r=Math.hypot(t,n)||1;return[-n/r,t/r]}var x=[`helm`,`armor`,`gloves`,`boots`,`ring`,`amulet`],S=[`Worn`,`Etched`,`Infernal`,`Relic`],C=[`#c9bfae`,`#6fa8ff`,`#ffb13d`,`#ff4a6e`],w=[[`might`,.03,.09,`Cruel`,`of Ruin`],[`area`,.03,.08,`Looming`,`of Shadows`],[`haste`,.02,.06,`Restless`,`of Hours`],[`maxHp`,.04,.12,`Hale`,`of the Ox`],[`regen`,.1,.4,`Mending`,`of Leeches`],[`armor`,.4,1.4,`Iron`,`of the Wall`],[`move`,.02,.06,`Fleet`,`of Flight`],[`magnet`,.1,.3,`Hungry`,`of Pull`],[`luck`,.04,.12,`Lucky`,`of the Dice`],[`greed`,.05,.15,`Gilded`,`of Coin`],[`growth`,.03,.08,`Wise`,`of Memory`],[`crit`,.02,.06,`Keen`,`of the Axe`],[`duration`,.04,.1,`Lingering`,`of Candles`],[`projSpeed`,.05,.12,`Swift`,`of Arrows`]],T={helm:[`Visor`,`Crown`,`Hood`],armor:[`Longcoat`,`Cuirass`,`Vestment`],gloves:[`Gauntlets`,`Wraps`,`Claws`],boots:[`Greaves`,`Treads`,`Sandals`],ring:[`Band`,`Signet`,`Loop`],amulet:[`Pendant`,`Rosary`,`Locket`]},E=[{name:`The Conductor's Last Cap`,slot:`helm`,stats:[[`haste`,.12],[`move`,.08]]},{name:`Static Halo`,slot:`helm`,stats:[[`area`,.18],[`crit`,.08]]},{name:`Coat of Unpaid Debts`,slot:`armor`,stats:[[`greed`,.4],[`armor`,2]]},{name:`Ribcage of the First Sinner`,slot:`armor`,stats:[[`maxHp`,.35],[`regen`,.8]]},{name:`Left Hand of Judgement`,slot:`gloves`,stats:[[`might`,.2],[`crit`,.08]]},{name:`Pickpocket's Regret`,slot:`gloves`,stats:[[`luck`,.3],[`greed`,.25]]},{name:`Styxwalkers`,slot:`boots`,stats:[[`move`,.16],[`armor`,1]]},{name:`Heels of the Tempest`,slot:`boots`,stats:[[`move`,.1],[`haste`,.08]]},{name:`Ouroboros in Neon`,slot:`ring`,stats:[[`duration`,.25],[`regen`,.6]]},{name:`The Ninth Vow`,slot:`ring`,stats:[[`might`,.14],[`growth`,.12]]},{name:`Moth Locket`,slot:`amulet`,stats:[[`magnet`,.8],[`growth`,.12]]},{name:`Star That Fell Twice`,slot:`amulet`,stats:[[`revive`,1],[`might`,.08]]}],D={rage:{name:`Sigil of Rage`,stat:`might`,value:.05,color:`#ff4a4a`},hours:{name:`Sigil of Hours`,stat:`haste`,value:.03,color:`#7cc8ff`},flesh:{name:`Sigil of Flesh`,stat:`maxHp`,value:.07,color:`#ff9ab0`},iron:{name:`Sigil of Iron`,stat:`armor`,value:.6,color:`#c8ccd8`},wind:{name:`Sigil of Wind`,stat:`move`,value:.03,color:`#9dff6a`},eyes:{name:`Sigil of Eyes`,stat:`crit`,value:.03,color:`#ffe14d`}};function O(e,t,n,r=0){let i=e.next()/(1+n),a=Math.max(r,i<.03?3:i<.15?2:+(i<.5)),o=Math.floor(e.next()*2**32).toString(36)+Math.floor(e.next()*2**32).toString(36),s=e.chance(.35)?1+e.int(a===0?3:2):0;if(a===3){let n=e.pick(E);return{id:o,slot:n.slot,rarity:a,name:n.name,level:t,stats:n.stats.map(e=>[...e]),sockets:Math.min(1,s),sigils:[]}}let c=e.pick(x),l=[...w],u=[],d=``,f=``;for(let n=0;n<1+a+ +(a===2);n++){let r=l.splice(e.int(l.length),1)[0];u.push([r[0],+(e.range(r[1],r[2])*(1+t*.07)).toFixed(3)]),n===0&&(d=r[3]),n===1&&(f=r[4])}return{id:o,slot:c,rarity:a,name:`${d} ${e.pick(T[c])}${f?` `+f:``}`,level:t,stats:u,sockets:s,sigils:[]}}var k=e=>Math.round([8,22,60,180][e.rarity]*(1+e.level*.1));function A(e,t={}){for(let n of e)if(n){for(let[e,r]of n.stats)t[e]=(t[e]??0)+r;for(let e of n.sigils){let n=D[e];n&&(t[n.stat]=(t[n.stat]??0)+n.value)}}return t}var j={might:2.2,area:1.2,projSpeed:1.2,duration:1.2,haste:.9,amount:1,maxHp:2.4,regen:6,armor:16,move:.6,magnet:3,luck:2,greed:2.4,growth:1,crit:.6,revive:2},ee={move(e,t,n){if((e.tick+t.i*2)%4!=0)return;let r=[],i=e.en;e.near(t.x,t.y,8,t=>{r.length<50&&r.push([i.x[t],i.y[t],e.defs[i.type[t]].radius*i.scale[t]])});let a=e.projs.filter(e=>e.owner<0&&Math.hypot(e.x-t.x,e.y-t.y)<7),o=e.zones.filter(e=>e.owner<0&&Math.hypot(e.x-t.x,e.y-t.y)<e.r+4),s=0,c=0,l=0,u=1e9,d=e.mode===`rival`;for(let n of e.pickups){if(n.fly>=0)continue;let e=Math.hypot(n.x-t.x,n.y-t.y),r=e/(n.kind===0?1+Math.min(3,n.v*.2):n.kind===2?t.hp<t.maxHp*.5?8:.4:5);e<26&&r<u&&(u=r,s=n.x,c=n.y,l=1)}if(!l)for(let n of[...e.chests,...e.ores]){let e=Math.hypot(n.x-t.x,n.y-t.y);e<u&&(u=e,s=n.x,c=n.y,l=.8)}if(!d){let n=e.players.find(e=>e!==t&&e.down);if(n)s=n.x,c=n.y,l=2.4;else{let n=e.players.find(e=>!e.bot&&!e.down);n&&Math.hypot(n.x-t.x,n.y-t.y)>11&&(s=n.x,c=n.y,l=1.8)}}let f=Math.hypot(s-t.x,c-t.y)||1,p=[`sludge`,`blood`,`embers`].includes(e.map.world.terrain),m=-1e9,h=0,g=0;for(let n=0;n<=16;n++){let i=n/16*6.283,u=n===16,d=u?0:Math.cos(i),_=u?0:Math.sin(i),y=u?-.4:0;for(let n of[1.2,2.8]){let i=t.x+d*n,s=t.y+_*n,c=v(e.map,i,s);c===1?y-=6:c===2&&p&&(y-=1.5);for(let e of r){let t=Math.max(.15,Math.hypot(e[0]-i,e[1]-s)-e[2]-.4);y-=1.5/(t*t+.25)}for(let e of a)Math.hypot(e.x+e.vx*.25-i,e.y+e.vy*.25-s)<1.6&&(y-=3);for(let e of o)Math.hypot(e.x-i,e.y-s)<e.r+.6&&(y-=5)}l&&(y+=((s-t.x)*d+(c-t.y)*_)/f*l*1.6),(y+=(d*t.fx+_*t.fy)*.3)>m&&(m=y,h=d,g=_)}t.input.mx=h,t.input.my=g;let _=t.hero.special.kind;t.spT<=0&&(r.length>9||t.hp<t.maxHp*.45&&r.length>3||_===`sanctuary`&&t.hp<t.maxHp*.6)&&(t.input.special=!0),d&&t.curse>=e.content.rules.curseCost&&(t.input.curse=!0)},choose(e,t){let n=0,r=-1;return t.pending.forEach((i,a)=>{let o=e.rng.next();i.kind===`weapon`?o+=i.lv>1?2.2+i.lv*.12:t.weapons.length<4?2.4:1:i.kind===`passive`&&(o+=t.weapons.some(t=>e.weapon(t.id).evoWith===i.id)?2.6:[`might`,`haste`,`amount`,`maxHp`,`armor`,`regen`].includes(e.content.passives.find(e=>e.id===i.id).stat)?1.9:.8),o>r&&(r=o,n=a)}),n}},M=1/30,N={soul:0,obol:1,heal:2,magnet:3,bomb:4,chest:5,item:6,iron:7,glass:8},te=class{n=0;cap;id;type;x;y;px;py;hp;maxHp;flash;slow;kx;ky;t;st;vx;vy;tgt;lock;scale;elite;last;orb;atk;flow;src=[];constructor(e){this.cap=e;let t=()=>new Float32Array(e),n=()=>new Int32Array(e);this.id=n(),this.type=n(),this.x=t(),this.y=t(),this.px=t(),this.py=t(),this.hp=t(),this.maxHp=t(),this.flash=t(),this.slow=t(),this.kx=t(),this.ky=t(),this.t=t(),this.st=n(),this.vx=t(),this.vy=t(),this.tgt=n(),this.lock=n(),this.scale=t(),this.elite=n(),this.last=n(),this.orb=t(),this.atk=t(),this.flow=t()}remove(e){let t=--this.n;if(e!==t){for(let n of[this.id,this.type,this.x,this.y,this.px,this.py,this.hp,this.maxHp,this.flash,this.slow,this.kx,this.ky,this.t,this.st,this.vx,this.vy,this.tgt,this.lock,this.scale,this.elite,this.last,this.orb,this.atk,this.flow])n[e]=n[t];this.src[e]=this.src[t]}}},ne=class{content;map;mode;rng;time=0;tick=0;over=null;pauseOnLevel;minutes;cap;players=[];en;projs=[];pickups=[];zones=[];summons=[];fx=[];defs;bossBase;ores=[];chests=[];portals=[];bossId=0;bossStage=0;bossWait=4;kills=0;bossKills=[];uid=1;head;link;dist;queue;spawnAcc=0;nextElite;nextRing;W;constructor(e){this.content=e.content,this.map=e.map,this.mode=e.mode,this.rng=new h(e.seed),this.pauseOnLevel=!!e.pauseOnLevel,this.minutes=e.minutes??(e.mode===`rival`?e.content.rules.rivalMinutes:e.content.rules.runMinutes),this.cap=e.cap??e.content.rules.enemyCap,this.en=new te(this.cap+40),this.defs=[...e.content.enemies,...e.content.bosses],this.bossBase=e.content.enemies.length;let t=e.map.size;this.head=new Int32Array(t*t),this.link=new Int32Array(this.cap+40),this.dist=new Uint16Array(t*t),this.queue=new Int32Array(t*t),this.W=new Map(e.content.weapons.map(e=>[e.id,e])),this.nextElite=e.content.rules.eliteEvery,this.nextRing=e.content.rules.ringEvery,e.map.tiles.forEach((n,r)=>{let[i,a]=y(e.map,r%t,Math.floor(r/t));n===3?this.ores.push({x:i,y:a,cell:r,t:0}):n===4?this.chests.push({x:i,y:a,cell:r}):n===2&&e.map.world.terrain===`portal`&&this.portals.push(r)}),e.players.forEach(e=>this.addPlayer(e)),this.rebuild()}weapon(e){return this.W.get(e)}fxAdd(e,t,n,r={}){this.fx.length<260&&this.fx.push({e,x:t,y:n,...r})}addPlayer(e){let t=this.content.heroes.find(t=>t.id===e.hero)??this.content.heroes[0],n=this.players.length,[r,i]=y(this.map,this.map.spawn[0],this.map.spawn[1]),a=n/4*Math.PI*2,o=r+(n?Math.cos(a)*2:0),s=i+(n?Math.sin(a)*2:0),c={i:n,name:e.name,hero:t,bot:!!e.bot,x:o,y:s,px:o,py:s,vx:0,vy:0,fx:0,fy:1,hp:1,maxHp:1,stats:{},bonus:e.bonus??{},level:1,xp:0,next:this.content.rules.xpBase,weapons:[],passives:{},kills:0,obols:0,iron:0,glass:0,items:[],killer:null,hurtBy:{},spT:0,spOn:0,dashX:0,dashY:0,down:!1,downT:0,revT:0,revives:0,inv:1.5,pending:null,pendT:0,levels:0,rerolls:3,banishes:2,banned:[],score:0,curse:0,input:{mx:0,my:0,special:!1,curse:!1},portT:0,damageDone:0,dmgBy:{},mineT:0,think:0,touch:0,casts:0};return c.weapons.push({id:t.weapon,lv:1,evo:!1,t:.3,on:0,ang:0}),this.players.push(c),this.recalc(c),c.hp=c.maxHp,c.revives=Math.floor(c.stats.revive),c}recalc(e){let t={},n=e.hero;for(let n of m)t[n]=e.bonus[n]??0;t.might+=n.might,t.area+=n.area,t.haste+=n.haste,t.crit+=n.crit,t.armor+=n.armor,t.regen+=n.regen,t.magnet+=n.magnet,t.luck+=n.luck;for(let n of this.content.passives){let r=e.passives[n.id];r&&(t[n.stat]+=n.per*r)}e.stats=t;let r=n.hp*(1+t.maxHp),i=e.maxHp>1?e.hp+Math.max(0,r-e.maxHp):r;e.maxHp=r,e.hp=Math.min(r,i)}power(e,t){let n=this.weapon(t.id),r=t.lv-1,i=e.stats,a=this.map.world.terrain===`fury`&&v(this.map,e.x,e.y)===2?1+this.map.world.terrainPower:1;return{dmg:n.damage*(1+n.dmgPerLevel*r)*(t.evo?n.evoDamage:1)*(1+i.might)*a,cd:n.cooldown*Math.max(.3,1-n.cdPerLevel*r)/(t.evo?n.evoHaste:1)/(1+i.haste),area:n.area*(1+n.areaPerLevel*r)*(t.evo?n.evoArea:1)*(1+i.area),count:n.count+(n.countEvery>0?Math.floor(r/n.countEvery)+(t.evo?n.evoCount:0)+i.amount:0),dur:n.duration*(1+i.duration),speed:n.speed*(1+i.projSpeed)}}rebuild(){let{head:e,link:t,en:n,map:r}=this;e.fill(-1);for(let r=0;r<n.n;r++){let i=this.cell(n.x[r],n.y[r]);t[r]=e[i],e[i]=r}if(this.tick%15==0){let e=this.dist,t=this.queue,n=r.size;e.fill(65535);let i=0,a=0;for(let n of this.players)if(!n.down){let r=this.cell(n.x,n.y);e[r]&&(e[r]=0,t[a++]=r)}for(;i<a;){let o=t[i++],s=e[o]+1;for(let i of[1,-1,n,-n]){let n=o+i;n>=0&&n<e.length&&e[n]>s&&r.tiles[n]!==1&&(e[n]=s,t[a++]=n)}}}}cell(e,t){let n=this.map,r=Math.max(0,Math.min(n.size-1,Math.floor((e+n.half)/2)));return Math.max(0,Math.min(n.size-1,Math.floor((t+n.half)/2)))*n.size+r}near(e,t,n,r){let i=this.map,a=this.en,o=n+2.2,s=Math.max(0,Math.floor((e-o+i.half)/2)),c=Math.min(i.size-1,Math.floor((e+o+i.half)/2)),l=Math.max(0,Math.floor((t-o+i.half)/2)),u=Math.min(i.size-1,Math.floor((t+o+i.half)/2));for(let o=l;o<=u;o++)for(let l=s;l<=c;l++)for(let s=this.head[o*i.size+l];s>=0;s=this.link[s]){if(s>=a.n||a.hp[s]<=0)continue;let i=Math.hypot(a.x[s]-e,a.y[s]-t);i<=n+this.defs[a.type[s]].radius*a.scale[s]&&r(s,i)}}nearest(e,t,n,r){let i=-1,a=1e9;return this.near(e,t,n,(e,t)=>{t<a&&!(r&&r.includes(this.en.id[e]))&&(a=t,i=e)}),i}slide(e,t,n,r){let i=this.map;v(i,e.x+t+Math.sign(t)*r,e.y)!==1&&(e.x+=t),v(i,e.x,e.y+n+Math.sign(n)*r)!==1&&(e.y+=n)}hit(e,t,n,r,i,a,o=0,s=0){let c=this.en;if(c.hp[e]<=0)return;let l=this.players[n],u=!1;l&&this.rng.chance(l.stats.crit)&&(t*=2,u=!0),t*=this.rng.range(.9,1.1),c.hp[e]-=t,c.flash[e]=.1,c.last[e]=n,c.src[e]=r,l&&(l.damageDone+=t,l.dmgBy[r]=(l.dmgBy[r]??0)+t),s>0&&(c.slow[e]=Math.max(c.slow[e],s*3));let d=c.type[e]>=this.bossBase;if(o>0&&!d){let t=c.x[e]-i,n=c.y[e]-a,r=Math.hypot(t,n)||1,s=o*2.2/(c.elite[e]?4:1)/Math.max(.7,this.defs[c.type[e]].radius*1.6);c.kx[e]=t/r*s,c.ky[e]=n/r*s}this.fxAdd(`dmg`,c.x[e],c.y[e],{v:Math.max(1,Math.round(t)),c:+!!u})}burst(e,t,n,r,i,a,o,s=3,c=0,l){if(this.fxAdd(`boom`,e,t,{r:n,c:o}),i<0)for(let i of this.players)Math.hypot(i.x-e,i.y-t)<n+.3&&this.hurt(i,r,l);else this.near(e,t,n,n=>this.hit(n,r,i,a,e,t,s,c))}blame(e,t){let n=this.en;return{id:this.defs[n.type[e]].id,how:t,elite:!!n.elite[e]}}hurt(e,t,n){if(e.inv>0||e.down||this.over)return;let r=Math.max(1,t-e.stats.armor);n&&(e.hurtBy[n.id]=(e.hurtBy[n.id]??0)+Math.min(r,e.hp)),e.hp-=r,this.fxAdd(`hurt`,e.x,e.y,{p:e.i,v:Math.round(r)}),e.hp>0||(e.revives>0?(e.revives--,e.hp=e.maxHp*.5,e.inv=3,this.near(e.x,e.y,7,t=>this.hit(t,60,e.i,`revive`,e.x,e.y,10)),this.fxAdd(`revive`,e.x,e.y,{p:e.i})):(e.hp=0,e.down=!0,e.killer=n?{...n,dmg:Math.round(r)}:null,e.downT=this.mode===`rival`?this.content.rules.rivalRespawn:0,e.revT=0,this.mode===`rival`&&(e.score=Math.floor(e.score*.9)),this.fxAdd(`down`,e.x,e.y,{p:e.i})))}rise(e){return this.over!==`lose`||!e.down?!1:(this.over=null,e.down=!1,e.killer=null,e.revT=0,e.hp=e.maxHp,e.inv=4,this.near(e.x,e.y,10,t=>this.hit(t,120,e.i,`revive`,e.x,e.y,14)),this.fxAdd(`revive`,e.x,e.y,{p:e.i}),!0)}heal(e,t){e.down||(e.hp=Math.min(e.maxHp,e.hp+t))}spawn(e,t,n,r={}){let i=this.en;if(i.n>=i.cap)return-1;let a=i.n++,o=this.defs[e],s=this.map.world,c=this.time/60,l=this.mode===`rival`?1:this.players.length,u=1+c*s.hpGrow+c*c*.05+(this.mode===`endless`&&c>this.minutes?(c-this.minutes)**2*this.content.rules.endlessGrow:0);return i.id[a]=this.uid++,i.type[a]=e,i.x[a]=i.px[a]=t,i.y[a]=i.py[a]=n,i.scale[a]=r.scale??1,i.elite[a]=+!!r.elite,i.hp[a]=i.maxHp[a]=o.hp*s.hpMul*(e>=this.bossBase?1+c*.35:u)*(1+this.content.rules.playerHpScale*(l-1))*(r.hp??1),i.flash[a]=i.slow[a]=i.kx[a]=i.ky[a]=i.vx[a]=i.vy[a]=i.orb[a]=i.atk[a]=i.flow[a]=0,i.st[a]=0,i.t[a]=this.rng.range(1.5,4),i.lock[a]=r.lock??-1,i.tgt[a]=r.lock??0,i.last[a]=-1,i.src[a]=``,a}ringPoint(e,t=24,n=30){for(let r=0;r<14;r++){let r=this.rng.next()*6.283,i=this.rng.range(t,n),a=e.x+Math.cos(r)*i,o=e.y+Math.sin(r)*i;if(v(this.map,a,o)!==1)return[a,o]}return null}arrived(e){let t=this.map.world.enemies.map(e=>this.content.enemies.find(t=>t.id===e)?.maxAlive===void 0),n=Math.max(.5,this.minutes/(2*Math.max(1,t.filter(Boolean).length-1))),r=0,i=0;for(let a of t){if(i&&e<(a?r:r-.5)*n)break;i++,a&&r++}return Math.max(1,i)}pickType(e=!1){let t=this.content,n=this.map.world.enemies,r=this.time/60,i=this.arrived(r),a=this.rng.chance(t.rules.newEnemyShare)?i-1:this.rng.int(i),o=e=>t.enemies.findIndex(t=>t.id===e),s=Math.max(0,o(n[a])),c=t.enemies[s].maxAlive;if(c===void 0)return s;if(!e){let e=0;for(let t=0;t<this.en.n;t++)this.en.type[t]===s&&e++;if(e<c)return s}let l=n.slice(0,i).map(o).filter(e=>e>=0&&t.enemies[e].maxAlive===void 0);return l.length?this.rng.pick(l):s}spawnBoss(e,t=1,n=!1){let r=this.content.bosses.findIndex(t=>t.id===e),i=this.players.filter(e=>!e.down);if(r<0||!i.length)return;let a=this.ringPoint(this.rng.pick(i),13,17)??[0,0],o=this.spawn(this.bossBase+r,a[0],a[1],{hp:t,scale:n?1:.75});o<0||(this.bossId=this.en.id[o],this.fxAdd(`boss`,a[0],a[1],{name:this.content.bosses[r].name,title:n?this.content.bosses[r].title:`An echo rises`}))}director(e){let t=this.players.filter(e=>!e.down),n=this.content.rules,r=this.map.world,i=this.time/60;if(!t.length)return;let a=this.players.length,o=this.mode===`bossrush`,s=Math.min(this.cap,(r.spawnStart+r.spawnGrow*i)*(1+.45*(a-1))*(o?.5:1)*Math.min(1,.4+this.time/100));for(this.spawnAcc=Math.min(30,this.spawnAcc+e*(4+i*7)*(1+.45*(a-1)));this.spawnAcc>=1&&this.en.n<s;){this.spawnAcc--;let e=this.ringPoint(this.rng.pick(t));e&&this.spawn(this.pickType(),e[0],e[1])}if(this.time>=this.nextElite){this.nextElite+=n.eliteEvery;let e=this.ringPoint(this.rng.pick(t),18,22);e&&this.spawn(this.pickType(),e[0],e[1],{hp:11,scale:1.8,elite:!0})}if(this.time>=this.nextRing){this.nextRing+=n.ringEvery;let e=this.rng.pick(t),r=this.pickType(!0),a=22+Math.floor(i*2);this.fxAdd(`horn`,e.x,e.y);for(let t=0;t<a&&this.en.n<this.cap;t++){let n=t/a*6.283,i=e.x+Math.cos(n)*17,o=e.y+Math.sin(n)*17;v(this.map,i,o)!==1&&this.spawn(r,i,o)}}if(o){if(!this.bossId&&(this.bossWait-=e,this.bossWait<=0)){let e=this.content.bosses[this.bossStage];e&&(this.bossWait=7,this.spawnBoss(e.id,.35+this.bossStage*.3,!0),this.bossStage++)}return}if(this.mode===`rival`)return;let c=this.minutes*60/3;this.bossStage<2&&this.time>=c*(this.bossStage+1)?(this.spawnBoss(r.boss,this.bossStage?.5:.22),this.bossStage++):this.bossStage===2&&this.time>=c*3?(this.spawnBoss(r.boss,1.3,!0),this.bossStage=3):this.mode===`endless`&&this.bossStage>=3&&this.time>=c*(this.bossStage+1)&&(this.spawnBoss(this.rng.pick(this.content.bosses).id,1.3+(this.bossStage-2)*.8,!0),this.bossStage++)}drop(e,t,n,r,i){if(e===N.soul&&this.pickups.length>380){let e=this.pickups[this.rng.int(this.pickups.length)];if(e.kind===N.soul){e.v+=r;return}}this.pickups.push({id:this.uid++,x:t,y:n,px:t,py:n,kind:e,v:r,fly:-1,item:i})}die(e){let t=this.en,n=this.content.rules,r=this.defs[t.type[e]],i=t.x[e],a=t.y[e],o=this.players[t.last[e]],s=this.rng,c=1+(o?.stats.luck??0),l=this.map.world.terrain===`conveyor`?1.6:1,u=t.type[e]>=this.bossBase,d=t.scale[e]<.75&&!u;if(this.kills++,o&&(o.kills++,o.score++,this.mode===`rival`&&(o.curse=Math.min(n.curseCost*2,o.curse+1))),this.fxAdd(`kill`,i,a,{t:t.type[e],s:t.scale[e],b:+!!u}),this.drop(N.soul,i,a,(t.elite[e]?12:1)*r.xp),s.chance(n.dropObol*l)&&this.drop(N.obol,i,a,1+s.int(3)),s.chance(n.dropIron)&&this.drop(N.iron,i,a,1+s.int(2)),s.chance(n.dropHeal*c)&&this.drop(N.heal,i,a,25),s.chance(n.dropItem*c)&&this.drop(N.item,i+.5,a,0,this.item(c-1)),s.chance(.0012*c)&&this.drop(s.chance(.6)?N.magnet:N.bomb,i,a,0),t.elite[e]&&(this.drop(N.chest,i,a,0),s.chance(n.dropElite)&&this.drop(N.item,i+1,a,0,this.item(c-1))),r.ai===`split`&&!d&&t.scale[e]<=1)for(let n=0;n<2;n++)this.spawn(t.type[e],i+s.range(-.6,.6),a+s.range(-.6,.6),{hp:.4,scale:.6});if(r.ai===`burst`&&this.zones.push({id:this.uid++,x:i,y:a,r:1.9*t.scale[e],life:0,delay:.7,delay0:.7,tt:0,dmg:r.damage*1.3*this.dmgMul(),owner:-1,color:this.map.world.accent,kind:`strike`,chill:0,src:``,by:this.blame(e,`burst`)}),u&&(this.drop(N.chest,i,a,0),this.drop(N.item,i+1.5,a,0,this.item(c,1)),this.drop(N.glass,i-1.5,a,2+s.int(3)),this.drop(N.obol,i,a+1.5,30),this.drop(N.magnet,i,a-1.5,0),t.id[e]===this.bossId)){this.bossId=0;let n=t.scale[e]>=1;n&&this.bossKills.push(r.id),(this.mode===`descent`&&n||this.mode===`bossrush`&&this.bossStage>=this.content.bosses.length)&&this.end(`win`)}}item(e,t=0){return O(this.rng,this.content.worlds.indexOf(this.map.world)+1+Math.floor(this.time/240),e,t)}dmgMul(){return this.map.world.dmgMul*(1+this.time/60*.06)}end(e){if(!this.over){if(e===`win`)for(let e of this.pickups)e.kind!==N.soul&&this.collect(this.players.find(e=>!e.down&&!e.bot)??this.players[0],e);e===`win`&&(this.pickups=[]),this.over=e,this.fxAdd(e,0,0)}}giveXp(e,t){for(e.xp+=t*(1+e.stats.growth);e.xp>=e.next;){e.xp-=e.next,e.level++,e.levels++;let t=this.content.rules;e.next=Math.floor(t.xpBase+t.xpStep*(e.level-1)+Math.max(0,e.level-20)*9),this.fxAdd(`level`,e.x,e.y,{p:e.i})}}rollChoices(e){let t=[],n=(n,r,i,a)=>{e.banned.includes(r)||t.push({c:{kind:n,id:r,lv:i},w:a})};for(let t of e.weapons)t.lv<8&&n(`weapon`,t.id,t.lv+1,t.id===e.hero.weapon?2.2:1.6);if(e.weapons.length<6)for(let t of e.hero.pool)this.W.has(t)&&!e.weapons.some(e=>e.id===t)&&n(`weapon`,t,1,1);let r=Object.keys(e.passives).length;for(let t of this.content.passives){let i=e.passives[t.id]??0,a=e.weapons.some(e=>this.weapon(e.id).evoWith===t.id);(i?i<t.max:r<6)&&n(`passive`,t.id,i+1,(i?1:.55)*(a&&!i?2:1))}let i=[],a=3+ +!!this.rng.chance(.15+e.stats.luck);for(;i.length<a&&t.length;){let e=this.rng.next()*t.reduce((e,t)=>e+t.w,0),n=0;for(;n<t.length-1&&(e-=t[n].w)>0;)n++;i.push(t.splice(n,1)[0].c)}return i.length||i.push({kind:`obols`,id:`obols`,lv:0},{kind:`heal`,id:`heal`,lv:0}),i}choose(e,t){if(!e.pending||!Number.isInteger(t))return;if(t===-1){e.rerolls>0&&(e.rerolls--,e.pending=this.rollChoices(e));return}if(t<=-10){let n=e.pending[-10-t];n&&e.banishes>0&&(n.kind===`weapon`||n.kind===`passive`)&&n.lv===1&&(e.banishes--,e.banned.push(n.id),e.pending=this.rollChoices(e));return}if(t===-2){e.obols+=3,this.closePick(e);return}let n=e.pending[t];n&&(this.grant(e,n),this.closePick(e))}closePick(e){e.pending=null,e.levels--,e.levels<=0&&(e.levels=0,e.inv=Math.max(e.inv,.5))}grant(e,t){if(t.kind===`weapon`){let n=e.weapons.find(e=>e.id===t.id);n?n.lv=Math.min(8,n.lv+1):this.W.has(t.id)&&e.weapons.push({id:t.id,lv:1,evo:!1,t:.2,on:0,ang:0})}else t.kind===`passive`?(e.passives[t.id]=(e.passives[t.id]??0)+1,this.recalc(e)):t.kind===`obols`?e.obols+=15:this.heal(e,e.maxHp*.3)}openChest(e){let t=[],n=e.weapons.find(t=>!t.evo&&t.lv>=8&&e.passives[this.weapon(t.id).evoWith]);if(n)n.evo=!0,t.push(this.weapon(n.id).evoName);else{let n=this.rng.chance(.06+e.stats.luck*.1)?5:this.rng.chance(.2+e.stats.luck*.2)?3:1;for(let r=0;r<n;r++){let n=[...e.weapons.filter(e=>e.lv<8).map(e=>({kind:`weapon`,id:e.id,lv:e.lv+1})),...this.content.passives.filter(t=>e.passives[t.id]&&e.passives[t.id]<t.max).map(t=>({kind:`passive`,id:t.id,lv:e.passives[t.id]+1}))];if(!n.length){e.obols+=20,t.push(`20 obols`);continue}let r=this.rng.pick(n);this.grant(e,r),t.push((r.kind===`weapon`?this.weapon(r.id).name:this.content.passives.find(e=>e.id===r.id).name)+` `+r.lv)}}e.obols+=10,this.fxAdd(`chest`,e.x,e.y,{p:e.i,got:t,evo:+!!n})}collect(e,t){let n=1+e.stats.greed;switch(t.kind){case N.soul:if(this.mode===`rival`)e.score+=t.v,this.giveXp(e,t.v);else for(let e of this.players)this.giveXp(e,t.v);break;case N.obol:e.obols+=t.v*n;break;case N.iron:e.iron+=t.v*n;break;case N.glass:e.glass+=t.v;break;case N.heal:this.heal(e,t.v);break;case N.magnet:for(let t of this.pickups)t.fly<0&&t.kind!==N.chest&&(t.fly=e.i);break;case N.bomb:this.near(e.x,e.y,22,t=>this.hit(t,this.en.type[t]>=this.bossBase?200:400,e.i,`bomb`,e.x,e.y,4)),this.fxAdd(`boom`,e.x,e.y,{r:12,c:`#fff2a0`});break;case N.chest:this.openChest(e);break;case N.item:t.item&&e.items.push(t.item)}t.kind!==N.chest&&this.fxAdd(`pick`,e.x,e.y,{p:e.i,k:t.kind,n:t.item?.name,q:t.item?.rarity})}step(e=M){if(!this.over){for(let e of this.players)!e.pending&&e.levels>0&&!e.down&&(e.pending=this.rollChoices(e),e.pendT=this.content.rules.pickTime),e.bot&&e.pending&&this.choose(e,ee.choose(this,e));if(!(this.pauseOnLevel&&this.players.some(e=>!e.bot&&e.pending))){this.tick++,this.time+=e,this.rebuild();for(let t of this.players)this.stepPlayer(t,e);this.stepSummons(e),this.stepProjs(e),this.stepZones(e),this.stepEnemies(e),this.stepPickups(e),this.director(e);for(let e=this.en.n-1;e>=0;e--)if(this.en.hp[e]<=0&&(this.die(e),this.en.remove(e),this.over))return;this.mode===`rival`?this.time>=this.minutes*60&&this.end(`win`):this.players.every(e=>e.down)&&this.end(`lose`)}}}stepPlayer(e,t){e.px=e.x,e.py=e.y;let n=this.content.rules,r=this.map.world;if(e.pending&&!this.pauseOnLevel&&(e.pendT-=t)<=0&&this.choose(e,0),e.down){if(this.mode===`rival`){e.downT-=t,e.downT<=0&&(e.down=!1,e.hp=e.maxHp,e.inv=3,this.fxAdd(`revive`,e.x,e.y,{p:e.i}));return}let r=this.players.some(t=>t!==e&&!t.down&&Math.hypot(t.x-e.x,t.y-e.y)<2.4);e.revT=Math.max(0,e.revT+(r?t:-t*.5)),e.revT>=n.reviveTime&&(e.down=!1,e.revT=0,e.hp=e.maxHp*.5,e.inv=2.5,this.fxAdd(`revive`,e.x,e.y,{p:e.i}));return}e.bot&&ee.move(this,e,t),e.inv=Math.max(0,e.inv-t),e.touch=Math.max(0,e.touch-t),e.spT=Math.max(0,e.spT-t),e.portT=Math.max(0,e.portT-t),this.heal(e,e.stats.regen*t);let{mx:i,my:a}=e.input,o=Math.hypot(i,a);if(o>1&&(i/=o,a/=o),o>.1){e.fx=i/Math.min(1,o),e.fy=a/Math.min(1,o);let t=Math.hypot(e.fx,e.fy);e.fx/=t,e.fy/=t}let s=v(this.map,e.x,e.y)===2,c=e.hero.speed*(1+e.stats.move),l=14,u=0,d=0;if(s)switch(r.terrain){case`wind`:case`conveyor`:{let t=b(this.map,e.x,e.y);u=t[0]*r.terrainPower,d=t[1]*r.terrainPower;break}case`sludge`:c*=.62,this.burnFloor(e,r.terrainPower*t);break;case`fury`:c*=.72;break;case`blood`:this.burnFloor(e,r.terrainPower*t);break;case`embers`:this.time%4<1.6&&this.burnFloor(e,r.terrainPower*t);break;case`ice`:l=r.terrainPower;break;case`portal`:if(e.portT<=0&&this.portals.length>1){let t=this.rng.pick(this.portals),[n,i]=y(this.map,t%this.map.size,Math.floor(t/this.map.size));this.fxAdd(`port`,e.x,e.y),e.x=e.px=n,e.y=e.py=i,e.portT=r.terrainPower,e.inv=Math.max(e.inv,.6),this.fxAdd(`port`,n,i)}}let f=1-Math.exp(-l*t);e.vx+=(i*c-e.vx)*f,e.vy+=(a*c-e.vy)*f,e.spOn>0&&(e.spOn-=t,this.specialTick(e,t)),e.dashX||e.dashY?this.slide(e,e.dashX*t,e.dashY*t,.45):this.slide(e,(e.vx+u)*t,(e.vy+d)*t,.45),e.input.special&&(e.input.special=!1,this.special(e)),e.input.curse&&(e.input.curse=!1,this.curse(e));for(let n of e.weapons)this.stepWeapon(e,n,t);let p=!1;for(let n=this.ores.length-1;n>=0;n--){let r=this.ores[n];Math.hypot(r.x-e.x,r.y-e.y)<2.6&&(p=!0,r.t+=t,this.tick%9==0&&this.fxAdd(`dig`,r.x,r.y),r.t>2.2&&(this.map.tiles[r.cell]=0,this.ores.splice(n,1),this.drop(N.iron,r.x,r.y,4+this.rng.int(5)),this.rng.chance(.3)&&this.drop(N.glass,r.x+.8,r.y,1),this.fxAdd(`tile`,r.x,r.y,{cell:r.cell})))}e.mineT=+!!p;for(let t=this.chests.length-1;t>=0;t--){let n=this.chests[t];Math.hypot(n.x-e.x,n.y-e.y)<1.7&&(this.map.tiles[n.cell]=0,this.chests.splice(t,1),this.fxAdd(`tile`,n.x,n.y,{cell:n.cell}),this.drop(N.obol,n.x,n.y,8+this.rng.int(12)),this.rng.chance(this.content.rules.dropChest)?this.drop(N.item,n.x+1,n.y,0,this.item(e.stats.luck)):this.drop(N.heal,n.x+1,n.y,40))}}burnFloor(e,t){if(e.inv>0)return;let n=Math.min(t,Math.max(0,e.hp-1));e.hp-=n,e.hurtBy.floor=(e.hurtBy.floor??0)+n}shoot(e){this.projs.length>700||this.projs.push({id:this.uid++,px:e.x,py:e.y,r:.4,dmg:5,life:2,age:0,pierce:0,owner:-1,kind:0,explode:0,homing:0,back:!1,hits:[],knock:1,chill:0,src:``,...e})}stepWeapon(e,t,n){let r=this.weapon(t.id),i=this.power(e,t),a=this.en,o=this.content.weapons.indexOf(r);if(r.behaviour===`orbit`){if(t.on>0){t.on-=n,t.ang+=n*r.speed*(1+e.stats.projSpeed);for(let n=0;n<i.count;n++){let o=t.ang+n/i.count*6.283,s=e.x+Math.cos(o)*i.area,c=e.y+Math.sin(o)*i.area;this.near(s,c,.75,n=>{a.orb[n]<=0&&(a.orb[n]=.3,this.hit(n,i.dmg,e.i,t.id,e.x,e.y,r.knock,r.chill))})}t.on<=0&&(t.t=Math.max(.2,i.cd-i.dur))}else(t.t-=n)<=0&&(t.on=i.dur);return}if((t.t-=n)>0)return;t.t+=i.cd,t.t<0&&(t.t=i.cd);let s=r.behaviour===`arc`?i.area+2:19,c=[`aura`,`nova`,`mine`,`zone`,`summon`].includes(r.behaviour)?-1:this.nearest(e.x,e.y,s),l=c>=0?Math.atan2(a.y[c]-e.y,a.x[c]-e.x):Math.atan2(e.fy,e.fx),u=(n,a)=>this.shoot({x:e.x,y:e.y,vx:Math.cos(a)*i.speed,vy:Math.sin(a)*i.speed,r:i.area,dmg:i.dmg,life:i.dur,pierce:r.pierce+(t.evo&&r.pierce?6:0),owner:e.i,kind:o,explode:r.explode*(i.area/r.area),homing:r.homing,knock:r.knock,chill:r.chill,src:t.id,...n});switch(r.behaviour){case`arc`:if(c<0){t.t=.12;return}for(let n=0;n<i.count;n++){let o=l+(n%2?Math.PI:0)+Math.floor(n/2)*.7,s=i.count>3?1.5:1.15;this.fxAdd(`arc`,e.x,e.y,{a:o,r:i.area,h:s,c:r.color,p:e.i,d:n*.07}),this.near(e.x,e.y,i.area,n=>{let c=Math.atan2(a.y[n]-e.y,a.x[n]-e.x)-o;c=Math.atan2(Math.sin(c),Math.cos(c)),Math.abs(c)<s&&this.hit(n,i.dmg,e.i,t.id,e.x,e.y,r.knock,r.chill)})}break;case`projectile`:{if(c<0){t.t=.12;return}let n=r.homing?.9:.13;for(let e=0;e<i.count;e++)u({},l+(e-(i.count-1)/2)*n);this.fxAdd(`shot`,e.x,e.y,{p:e.i});break}case`boomerang`:if(c<0){t.t=.12;return}for(let e=0;e<i.count;e++)u({back:!0},l+e/i.count*6.283);this.fxAdd(`shot`,e.x,e.y,{p:e.i});break;case`aura`:{let n=0;this.near(e.x,e.y,i.area,a=>{n++,this.hit(a,i.dmg,e.i,t.id,e.x,e.y,r.knock,r.chill)}),r.leech&&this.heal(e,Math.min(12,n)*i.dmg*r.leech);break}case`nova`:this.fxAdd(`nova`,e.x,e.y,{r:i.area,c:r.color}),this.near(e.x,e.y,i.area,n=>this.hit(n,i.dmg,e.i,t.id,e.x,e.y,r.knock,r.chill));break;case`chain`:{if(c<0){t.t=.12;return}let n=[e.x,e.y],o=[],s=c;for(let c=0;c<i.count&&s>=0;c++){o.push(a.id[s]),n.push(+a.x[s].toFixed(2),+a.y[s].toFixed(2));let c=a.x[s],l=a.y[s];this.hit(s,i.dmg,e.i,t.id,c,l,0,r.chill),s=this.nearest(c,l,i.area*.6,o)}this.fxAdd(`chain`,e.x,e.y,{pts:n,c:r.color});break}case`beam`:{if(c<0){t.t=.12;return}let n=r.speed*(1+e.stats.projSpeed);for(let a=0;a<i.count;a++)this.beam(e,l+a/i.count*6.283,n,i.area,i.dmg,t.id,r.color,r.knock);break}case`mine`:for(let n=0;n<i.count;n++)this.zones.push({id:this.uid++,x:e.x+(n?this.rng.range(-2,2):0),y:e.y+(n?this.rng.range(-2,2):0),r:i.area,life:i.dur,delay:.3,delay0:.3,tt:0,dmg:i.dmg,owner:e.i,color:r.color,kind:`mine`,chill:0,src:t.id});break;case`strike`:for(let n=0;n<i.count;n++){let o=this.randomNear(e,13);if(o<0)break;this.zones.push({id:this.uid++,x:a.x[o],y:a.y[o],r:i.area,life:0,delay:.35+n*.08,delay0:.35,tt:0,dmg:i.dmg,owner:e.i,color:r.color,kind:`strike`,chill:r.chill,src:t.id})}break;case`zone`:for(let n=0;n<i.count;n++){let n=r.speed>0?this.randomNear(e,11):-1;if(r.speed>0&&n<0)break;this.zones.push({id:this.uid++,x:n>=0?a.x[n]:e.x,y:n>=0?a.y[n]:e.y,r:i.area,life:i.dur,delay:0,delay0:0,tt:0,dmg:i.dmg,owner:e.i,color:r.color,kind:`pool`,chill:r.chill,src:t.id})}break;case`summon`:this.summons.filter(n=>n.owner===e.i&&n.src===t.id).length<i.count&&this.raise(e,t.id,i.dmg,r.speed,i.dur,r.speed===0?.55/(1+e.stats.haste):i.cd,r.area,r.color)}}randomNear(e,t){let n=0,r=-1;return this.near(e.x,e.y,t,e=>{this.rng.int(++n)===0&&(r=e)}),r}beam(e,t,n,r,i,a,o,s=0){let c=Math.cos(t),l=Math.sin(t);this.fxAdd(`beam`,e.x,e.y,{a:t,l:n,w:r,c:o}),this.near(e.x+c*n/2,e.y+l*n/2,n/2,t=>{let o=this.en.x[t]-e.x,u=this.en.y[t]-e.y,d=o*c+u*l;d>-.5&&d<n+.5&&Math.abs(o*l-u*c)<r+this.defs[this.en.type[t]].radius*this.en.scale[t]&&this.hit(t,i,e.i,a,e.x,e.y,s)})}raise(e,t,n,r,i,a,o,s){let c=this.rng.next()*6.283,l=this.rng.range(1,2.5),u=e.x+Math.cos(c)*l,d=e.y+Math.sin(c)*l;this.summons.length>160||(this.summons.push({id:this.uid++,x:u,y:d,px:u,py:d,owner:e.i,kind:r===0?`idol`:e.hero.id===`lupa`||t===`ghost_pack`?`wolf`:`bone`,src:t,dmg:n,spd:r,life:i,t:0,cd:a,range:o,ang:c,color:s}),this.fxAdd(`raise`,u,d,{c:s}))}special(e){if(e.spT>0||e.down)return;let t=e.hero.special;e.spT=t.cooldown/(1+e.stats.haste),e.spOn=t.duration,e.think=0,e.casts++;let n=t.damage*(1+e.stats.might)*(1+e.level*.06);if(this.fxAdd(`special`,e.x,e.y,{p:e.i,c:e.hero.look.glow,n:t.name}),t.kind===`dash`&&(e.dashX=e.fx*34,e.dashY=e.fy*34,e.inv=Math.max(e.inv,t.duration+.3)),t.kind===`quake`&&(this.near(e.x,e.y,t.radius,r=>this.hit(r,n,e.i,`special`,e.x,e.y,9,t.duration)),this.fxAdd(`nova`,e.x,e.y,{r:t.radius,c:e.hero.look.glow}),this.fxAdd(`shake`,e.x,e.y)),t.kind===`sanctuary`&&this.zones.push({id:this.uid++,x:e.x,y:e.y,r:t.radius*(1+e.stats.area),life:t.duration,delay:0,delay0:0,tt:0,dmg:n,owner:e.i,color:e.hero.look.glow,kind:`sanct`,chill:.4,src:`special`}),t.kind===`strikes`)for(let r=0;r<t.count;r++){let i=this.randomNear(e,t.radius),a=this.rng.next()*6.283,o=Math.sqrt(this.rng.next())*t.radius,s=i>=0&&r%2?this.en.x[i]:e.x+Math.cos(a)*o,c=i>=0&&r%2?this.en.y[i]:e.y+Math.sin(a)*o,l=.3+r/t.count*t.duration;this.zones.push({id:this.uid++,x:s,y:c,r:2.2,life:0,delay:l,delay0:l,tt:0,dmg:n,owner:e.i,color:e.hero.look.glow,kind:`strike`,chill:0,src:`special`})}if(t.kind===`grave`){let r=this.randomNear(e,9);this.zones.push({id:this.uid++,x:r>=0?this.en.x[r]:e.x,y:r>=0?this.en.y[r]:e.y,r:t.radius*(1+e.stats.area),life:t.duration,delay:0,delay0:0,tt:0,dmg:n,owner:e.i,color:e.hero.look.glow,kind:`grave`,chill:.4,src:`special`})}if(t.kind===`overdrive`&&(this.near(e.x,e.y,t.radius,t=>this.hit(t,n,e.i,`special`,e.x,e.y,6)),this.fxAdd(`nova`,e.x,e.y,{r:t.radius,c:e.hero.look.glow})),t.kind===`raise`)for(let r=0;r<t.count;r++)this.raise(e,`special`,n,e.hero.id===`lupa`?14:9,t.duration,.6,1.3,e.hero.look.glow)}specialTick(e,t){let n=e.hero.special,r=n.damage*(1+e.stats.might)*(1+e.level*.06);if(e.think+=t,n.kind===`dash`&&(this.near(e.x,e.y,n.radius,t=>{this.en.orb[t]<=0&&(this.en.orb[t]=.3,this.hit(t,r,e.i,`special`,e.x,e.y,3))}),this.fxAdd(`trail`,e.x,e.y,{p:e.i,c:e.hero.look.glow}),e.spOn<=0&&(e.dashX=e.dashY=0)),n.kind===`barrage`){let t=n.duration/n.count;for(;e.think>=t;){e.think-=t;let i=this.rng.next()*6.283;this.shoot({x:e.x,y:e.y,vx:Math.cos(i)*24,vy:Math.sin(i)*24,r:.4,dmg:r,life:n.radius/24,pierce:2,owner:e.i,kind:this.content.weapons.findIndex(t=>t.id===e.hero.weapon),src:`special`,knock:2})}}if(n.kind===`breath`&&e.think>=.15){e.think=0;let t=this.en,i=this.nearest(e.x,e.y,n.radius),a=i>=0?Math.atan2(t.y[i]-e.y,t.x[i]-e.x):Math.atan2(e.fy,e.fx);this.fxAdd(`arc`,e.x,e.y,{a,r:n.radius,h:.75,c:e.hero.look.glow,p:e.i,d:0}),this.near(e.x,e.y,n.radius,n=>{let i=Math.atan2(t.y[n]-e.y,t.x[n]-e.x)-a;Math.abs(Math.atan2(Math.sin(i),Math.cos(i)))<.75&&this.hit(n,r,e.i,`special`,e.x,e.y,2,1)})}if(n.kind===`overdrive`){for(let r of e.weapons)this.stepWeapon(e,r,t*n.count);this.tick%12==0&&this.fxAdd(`trail`,e.x,e.y,{p:e.i,c:e.hero.look.glow})}if(n.kind===`feast`&&e.think>=.3){e.think=0;let t=0;this.near(e.x,e.y,n.radius,n=>{t++,this.hit(n,r,e.i,`special`,e.x,e.y)}),this.heal(e,Math.min(n.count,t)*e.maxHp*.004),this.fxAdd(`nova`,e.x,e.y,{r:n.radius,c:e.hero.look.glow})}if(n.kind===`verdict`&&e.think>=n.duration/n.count){e.think=0;let t=this.en,i=-1;if(this.near(e.x,e.y,n.radius,e=>{(i<0||t.hp[e]>t.hp[i])&&(i=e)}),i>=0){let n=t.x[i],a=t.y[i];this.hit(i,r,e.i,`special`,n,a),this.burst(n,a,2,r*.4,e.i,`special`,e.hero.look.glow,3)}}if(n.kind===`laser`&&e.think>=.1){e.think=0;let t=(1-e.spOn/n.duration)*6.283*1.5;this.beam(e,t,n.radius,.9,r,`special`,e.hero.look.glow),this.beam(e,t+Math.PI,n.radius,.9,r,`special`,e.hero.look.glow)}}curse(e){let t=this.content.rules;if(this.mode!==`rival`||e.curse<t.curseCost)return;let n=this.players.filter(t=>t!==e&&!t.down).sort((e,t)=>t.score-e.score)[0];if(!n)return;e.curse-=t.curseCost;let r=this.pickType(!0);for(let e=0;e<t.curseSize;e++){let e=this.ringPoint(n,8,11);e&&this.spawn(r,e[0],e[1],{hp:2,scale:1.15,lock:n.i})}this.fxAdd(`curse`,n.x,n.y,{p:n.i,by:e.name})}stepSummons(e){let t=this.en;for(let n=this.summons.length-1;n>=0;n--){let r=this.summons[n],i=this.players[r.owner];if(r.px=r.x,r.py=r.y,r.life-=e,r.t-=i.spOn>0&&i.hero.special.kind===`overdrive`?e*(1+i.hero.special.count):e,r.life<=0){this.summons.splice(n,1);continue}if(r.kind===`idol`){if(r.t<=0){let e=this.nearest(r.x,r.y,r.range);if(r.t=e<0?.2:r.cd,e>=0){let n=Math.atan2(t.y[e]-r.y,t.x[e]-r.x);r.ang=n,this.shoot({x:r.x,y:r.y,vx:Math.cos(n)*22,vy:Math.sin(n)*22,r:.35,dmg:r.dmg,life:.8,owner:r.owner,kind:this.content.weapons.findIndex(e=>e.id===r.src),src:r.src,pierce:1})}}continue}let a=Math.hypot(i.x-r.x,i.y-r.y);a>26&&(r.x=r.px=i.x,r.y=r.py=i.y);let o=a>13?-1:this.nearest(r.x,r.y,9),s=i.x+Math.cos(r.id)*2.4,c=i.y+Math.sin(r.id)*2.4;if(o>=0){s=t.x[o],c=t.y[o];let e=Math.hypot(s-r.x,c-r.y);if(e<r.range+this.defs[t.type[o]].radius*t.scale[o]&&(r.t<=0&&(r.t=r.cd,this.hit(o,r.dmg,r.owner,r.src,r.x,r.y,2),this.fxAdd(`bite`,s,c,{c:r.color})),e<.7))continue}let l=s-r.x,u=c-r.y,d=Math.hypot(l,u);if(d>.4){r.ang=Math.atan2(u,l);let t=Math.min(d,r.spd*e);this.slide(r,l/d*t,u/d*t,.3)}}}stepProjs(e){let t=this.en;for(let n=this.projs.length-1;n>=0;n--){let r=this.projs[n];r.px=r.x,r.py=r.y,r.age+=e,r.life-=e;let i=r.life<=0,a=this.players[r.owner];if(r.back&&a&&r.age>.55){r.age-e<=.55&&(r.hits.length=0);let t=a.x-r.x,n=a.y-r.y,o=Math.hypot(t,n)||1,s=Math.hypot(r.vx,r.vy);o<1&&(i=!0),r.vx=t/o*s,r.vy=n/o*s,r.life=Math.max(r.life,e*2),r.age>5&&(i=!0)}if(r.homing&&this.tick%2==0){let n=this.nearest(r.x,r.y,11,r.hits);if(n>=0){let i=Math.hypot(r.vx,r.vy),a=Math.atan2(t.y[n]-r.y,t.x[n]-r.x),o=Math.atan2(r.vy,r.vx),s=a-o;s=Math.atan2(Math.sin(s),Math.cos(s));let c=o+Math.max(-1,Math.min(1,s))*Math.min(1,r.homing*e*2);r.vx=Math.cos(c)*i,r.vy=Math.sin(c)*i}}if(r.x+=r.vx*e,r.y+=r.vy*e,!r.back&&!r.homing&&v(this.map,r.x,r.y)===1&&(i=!0),r.owner<0)for(let e of this.players)!e.down&&Math.hypot(e.x-r.x,e.y-r.y)<r.r+.4&&(this.hurt(e,r.dmg,r.by),i=!0);else i||this.near(r.x,r.y,r.r,e=>{i||r.hits.includes(t.id[e])||(r.hits.push(t.id[e]),r.explode?i=!0:(this.hit(e,r.dmg,r.owner,r.src,r.x-r.vx,r.y-r.vy,r.knock,r.chill),r.pierce--<=0&&(i=!0)))});i&&(r.explode&&r.owner>=0&&this.burst(r.x,r.y,r.explode,r.dmg,r.owner,r.src,this.content.weapons[r.kind].color,r.knock,r.chill),this.projs.splice(n,1))}}stepZones(e){for(let t=this.zones.length-1;t>=0;t--){let n=this.zones[t],r=!1;if(n.delay>0)n.delay-=e,n.delay<=0&&n.kind===`strike`&&(this.burst(n.x,n.y,n.r,n.dmg,n.owner,n.src,n.color,3,n.chill,n.by),r=!0);else if(n.kind===`mine`)n.life-=e,(n.life<=0||this.nearest(n.x,n.y,.6)>=0)&&(this.burst(n.x,n.y,n.r,n.dmg,n.owner,n.src,n.color),r=!0);else if(n.kind===`grave`){let t=this.en;n.life-=e,this.near(n.x,n.y,n.r,(e,r)=>{if(t.type[e]>=this.bossBase)return;let i=r>.8?(t.elite[e]?1.2:3.6)/r:0;t.kx[e]=(n.x-t.x[e])*i,t.ky[e]=(n.y-t.y[e])*i,t.slow[e]=Math.max(t.slow[e],n.chill)}),n.life<=0&&(this.burst(n.x,n.y,n.r*.6,n.dmg,n.owner,n.src,n.color,8),this.fxAdd(`shake`,n.x,n.y),r=!0)}else{if(n.life-=e,n.tt-=e,n.tt<=0){if(n.tt=.4,n.owner>=0)this.near(n.x,n.y,n.r,e=>this.hit(e,n.dmg,n.owner,n.src,n.x,n.y,0,n.chill));else for(let e of this.players)Math.hypot(e.x-n.x,e.y-n.y)<n.r+.2&&this.hurt(e,n.dmg,n.by);if(n.kind===`sanct`)for(let e of this.players)Math.hypot(e.x-n.x,e.y-n.y)<n.r&&this.heal(e,e.maxHp*.025)}r=n.life<=0}r&&this.zones.splice(t,1)}}stepPickups(e){for(let t=this.pickups.length-1;t>=0;t--){let n=this.pickups[t];if(n.px=n.x,n.py=n.y,n.fly<0){if((this.tick+n.id)%3==0){for(let e of this.players)if(!e.down&&Math.hypot(e.x-n.x,e.y-n.y)<(n.kind===N.chest?1.4:2.4*(1+e.stats.magnet))){n.fly=e.i;break}}continue}let r=this.players[n.fly];if(r.down){n.fly=-1;continue}let i=r.x-n.x,a=r.y-n.y,o=Math.hypot(i,a),s=19*e;o<=s+.5?(this.pickups.splice(t,1),this.collect(r,n),t=Math.min(t,this.pickups.length)):(n.x+=i/o*s,n.y+=a/o*s)}}enemyShot(e,t,n,r,i,a=8){this.shoot({x:t,y:n,vx:Math.cos(r)*a,vy:Math.sin(r)*a,r:.32,dmg:i*this.dmgMul(),life:5,owner:-1,kind:-1,by:e})}stepEnemies(e){let t=this.en,n=this.content.rules,r=this.map.world,i=this.map.size,a=r.terrain===`embers`&&this.time%4<1.6,o={x:0,y:0},s=Math.exp(-6*e);for(let c=0;c<t.n;c++){if(t.hp[c]<=0)continue;let l=this.defs[t.type[c]],u=l.ai===`boss`,d=l.radius*t.scale[c];if(t.px[c]=t.x[c],t.py[c]=t.y[c],t.lock[c]>=0&&!this.players[t.lock[c]].down)t.tgt[c]=t.lock[c];else if((this.tick+t.id[c])%10==0||this.players[t.tgt[c]].down){let e=1e9;for(let n of this.players)if(!n.down){let r=Math.hypot(n.x-t.x[c],n.y-t.y[c]);r<e&&(e=r,t.tgt[c]=n.i)}}let f=this.players[t.tgt[c]],p=f.x-t.x[c],m=f.y-t.y[c],h=Math.hypot(p,m)||.01,g=p/h,_=m/h,b=l.speed*(t.elite[c]?1.1:1);if(h>42){let e=this.ringPoint(f,u?14:24,u?18:30);e&&(t.x[c]=t.px[c]=e[0],t.y[c]=t.py[c]=e[1]);continue}t.flash[c]=Math.max(0,t.flash[c]-e),t.orb[c]=Math.max(0,t.orb[c]-e),t.atk[c]=Math.max(0,t.atk[c]-e),t.t[c]-=e,t.slow[c]>0&&(t.slow[c]-=e,b*=u?.8:.45);let x=v(this.map,t.x[c],t.y[c]),S=l.ai===`drift`||l.shape===`moth`||l.shape===`mask`;x===2&&(r.terrain===`veil`&&!u?b*=r.terrainPower:r.terrain===`blood`?t.hp[c]=Math.min(t.maxHp[c],t.hp[c]+t.maxHp[c]*.04*e):a&&!S&&!u&&(this.tick+t.id[c])%12==0&&this.hit(c,r.terrainPower,-1,`fire`,t.x[c],t.y[c]));let C=g*b,w=_*b;if(u?[C,w]=this.bossMind(c,l,f,g,_,h,b,e):l.ai===`shoot`?(h<9?(C*=-.35,w*=-.35):h<12&&(C=-_*b*.5,w=g*b*.5),t.t[c]<=0&&(t.t[c]=this.rng.range(3,4.6),h<17&&this.enemyShot(this.blame(c,`shoot`),t.x[c],t.y[c],Math.atan2(m,p),l.damage))):l.ai===`charge`?(t.st[c]===0&&t.t[c]<=0&&h<10&&(t.st[c]=1,t.t[c]=.5,t.vx[c]=g,t.vy[c]=_),t.st[c]===1?(C=w=0,t.t[c]<=0&&(t.st[c]=2,t.t[c]=.55)):t.st[c]===2&&(C=t.vx[c]*b*n.chargeSpeed,w=t.vy[c]*b*n.chargeSpeed,t.t[c]<=0&&(t.st[c]=0,t.t[c]=this.rng.range(3,5)))):l.attackEvery!==void 0&&([C,w]=this.demonMind(c,l,f,g,_,h,b,C,w),t.st[c]===1&&(t.flow[c]=0)),t.flow[c]>0&&!S){t.flow[c]-=e;let n=this.cell(t.x[c],t.y[c]),r=n,a=this.dist[n];for(let e of[1,-1,i,-i]){let t=this.dist[n+e];t!==void 0&&t<a&&(a=t,r=n+e)}if(r!==n){let[e,n]=y(this.map,r%i,Math.floor(r/i)),a=e-t.x[c],o=n-t.y[c],s=Math.hypot(a,o)||1;C=a/s*b,w=o/s*b}}let T=0,E=0,D=0,O=this.cell(t.x[c],t.y[c]);for(let e=this.head[O];e>=0&&D<9;e=this.link[e])if(e!==c&&e<t.n){D++;let n=t.x[c]-t.x[e],r=t.y[c]-t.y[e],i=Math.hypot(n,r),a=d+this.defs[t.type[e]].radius*t.scale[e];if(i<a){let e=(a-i)/a/(i+.05);T+=n*e,E+=r*e}}let k=u?0:5;t.kx[c]*=s,t.ky[c]*=s;let A=(C+T*k+t.kx[c]*3)*e,j=(w+E*k+t.ky[c]*3)*e;if(S||u){let e=this.map.half-2;t.x[c]=Math.max(-e,Math.min(e,t.x[c]+A)),t.y[c]=Math.max(-e,Math.min(e,t.y[c]+j))}else{if(o.x=t.x[c],o.y=t.y[c],x===1)o.x+=A,o.y+=j;else{let e=Math.min(.5,d);this.slide(o,A,j,e),(Math.abs(o.x-t.x[c])<Math.abs(A)*.5||Math.abs(o.y-t.y[c])<Math.abs(j)*.5)&&(t.flow[c]=.9)}t.x[c]=o.x,t.y[c]=o.y}if(t.atk[c]<=0){for(let e of this.players)if(!e.down&&e.touch<=0&&Math.hypot(e.x-t.x[c],e.y-t.y[c])<d+.45){e.touch=n.contactGap,this.hurt(e,l.damage*(t.elite[c]?1.6:1)*this.dmgMul(),this.blame(c,t.st[c]===2&&(u||l.ai===`charge`)?`charge`:t.st[c]===2&&l.ai===`leap`?`leap`:l.ai===`drift`||l.ai===`blink`?l.ai:`touch`)),t.atk[c]=n.contactCooldown;break}}}}demonMind(e,t,n,r,i,a,o,s,c){let l=this.en,u=l.x[e],d=l.y[e],f=t.attackDamage??t.damage,p=Math.max(1,Math.floor(t.attackCount??1)),m=Math.atan2(i,r),h=l.st[e]===0&&l.t[e]<=0&&a<(t.attackRange??10),g=`#ff2e4e`,_=()=>{l.st[e]=0,l.t[e]=t.attackEvery*this.rng.range(.85,1.25)},y=(n,r,i,a)=>this.zones.push({id:this.uid++,x:n,y:r,r:i,life:0,delay:a,delay0:a,tt:0,dmg:f*this.dmgMul(),owner:-1,color:g,kind:`strike`,chill:0,src:``,by:this.blame(e,t.ai)}),b=(e,t)=>a<e?[-r*o*.4,-i*o*.4]:a<t?[-i*o*.5,r*o*.5]:[s,c];switch(t.ai){case`leap`:return h&&(l.st[e]=1,l.t[e]=.6,l.vx[e]=n.x,l.vy[e]=n.y,y(n.x,n.y,1.9,1)),l.st[e]===1?(l.t[e]<=0&&(l.st[e]=2,l.t[e]=.4,l.vx[e]=(l.vx[e]-u)/.4,l.vy[e]=(l.vy[e]-d)/.4),[0,0]):l.st[e]===2?(l.t[e]<=0&&_(),[l.vx[e],l.vy[e]]):[s,c];case`lob`:if(h){_();for(let e=0;e<p;e++){let t=n.x+(e?this.rng.range(-4,4):0),r=n.y+(e?this.rng.range(-4,4):0);y(t,r,2.1,1.2),this.fxAdd(`lob`,u,d,{x2:+t.toFixed(2),y2:+r.toFixed(2),t:1.2,c:g})}}return b(8,12);case`volley`:if(h){_();for(let n=0;n<p;n++)this.enemyShot(this.blame(e,t.ai),u,d,m+(n-(p-1)/2)*.24,f,9)}return b(7,11);case`nova`:if(h&&(l.st[e]=1,l.t[e]=.8,this.fxAdd(`warn`,u,d,{r:2.4,t:.8,c:g})),l.st[e]===1){if(l.t[e]<=0){_();for(let n=0;n<p;n++)this.enemyShot(this.blame(e,t.ai),u,d,m+(n+.5)/p*6.283,f,6.5)}return[0,0]}return[s,c];case`trail`:return h&&(_(),this.zones.push({id:this.uid++,x:u,y:d,r:1.4,life:4.5,delay:0,delay0:0,tt:.4,dmg:f*this.dmgMul(),owner:-1,color:g,kind:`pool`,chill:0,src:``,by:this.blame(e,t.ai)})),[s,c];case`mend`:if(h||l.t[e]<=0&&a<24){_();let n=t.attackRange??6,r=!1;this.near(u,d,n,t=>{t!==e&&l.type[t]<this.bossBase&&l.hp[t]<l.maxHp[t]&&(r=!0,l.hp[t]=Math.min(l.maxHp[t],l.hp[t]+l.maxHp[t]*f*.01))}),r&&this.fxAdd(`mend`,u,d,{r:n})}return b(9,13);case`blink`:if(h&&a>4){let t=Math.atan2(-n.fy,-n.fx);for(let r of[0,.8,-.8,1.6,-1.6]){let i=n.x+Math.cos(t+r)*3.2,a=n.y+Math.sin(t+r)*3.2;if(v(this.map,i,a)!==1)return this.fxAdd(`port`,u,d),l.x[e]=l.px[e]=i,l.y[e]=l.py[e]=a,this.fxAdd(`port`,i,a),l.st[e]=1,l.t[e]=.6,[0,0]}_()}return l.st[e]===1?(l.t[e]<=0&&_(),[0,0]):[s,c];case`brood`:if(h){_();let e=Math.max(0,this.content.enemies.findIndex(e=>e.id===this.map.world.enemies[0]));for(let t=0;t<p&&l.n<this.cap;t++)this.spawn(e,u+this.rng.range(-1,1),d+this.rng.range(-1,1),{hp:.4,scale:.6});this.fxAdd(`hatch`,u,d)}return b(9,13);case`snipe`:return h&&(l.st[e]=1,l.t[e]=.95,l.vx[e]=r,l.vy[e]=i,this.fxAdd(`aim`,u,d,{a:m,l:22,t:.95,c:g})),l.st[e]===1?(l.t[e]<=0&&(_(),this.enemyShot(this.blame(e,t.ai),u,d,Math.atan2(l.vy[e],l.vx[e]),f,26)),[0,0]):b(10,15);default:return[s,c]}}bossMind(e,t,n,r,i,a,o,s){let c=this.en,l=Math.atan2(i,r);if(c.st[e]===1)return c.t[e]<=0&&(c.st[e]=2,c.t[e]=.9,c.vx[e]=r,c.vy[e]=i),[0,0];if(c.st[e]===2)return c.t[e]<=0&&(c.st[e]=0,c.t[e]=t.attackEvery),[c.vx[e]*o*5,c.vy[e]*o*5];if(c.st[e]===3){if(this.tick%4==0)for(let n=0;n<3;n++)this.enemyShot(this.blame(e,`spiral`),c.x[e],c.y[e],this.time*2.4+n*6.283/3,t.bulletDamage,7);return c.t[e]<=0&&(c.st[e]=0,c.t[e]=t.attackEvery),[r*o*.3,i*o*.3]}if(c.t[e]<=0&&a<26){let n=this.rng.pick(t.attacks);if(c.t[e]=t.attackEvery,this.fxAdd(`bossatk`,c.x[e],c.y[e],{k:n}),n===`ring`)for(let n=0;n<t.bulletCount;n++)this.enemyShot(this.blame(e,`ring`),c.x[e],c.y[e],l+n/t.bulletCount*6.283,t.bulletDamage,7);if(n===`fan`)for(let n=-3;n<=3;n++)this.enemyShot(this.blame(e,`fan`),c.x[e],c.y[e],l+n*.17,t.bulletDamage,10);if(n===`spiral`&&(c.st[e]=3,c.t[e]=2),n===`charge`&&(c.st[e]=1,c.t[e]=.7),n===`slam`){for(let n of this.players)if(!n.down)for(let r=0;r<3;r++)this.zones.push({id:this.uid++,x:n.x+(r?this.rng.range(-5,5):0),y:n.y+(r?this.rng.range(-5,5):0),r:3,life:0,delay:1.1+r*.15,delay0:1.1+r*.15,tt:0,dmg:t.damage*1.3*this.dmgMul(),owner:-1,color:`#ff2e4e`,kind:`strike`,chill:0,src:``,by:this.blame(e,`slam`)})}if(n===`summon`){let t=this.pickType(!0);for(let n=0;n<8;n++)this.spawn(t,c.x[e]+this.rng.range(-3,3),c.y[e]+this.rng.range(-3,3))}}return[r*o,i*o]}},re={flame:{name:`Stoke the flame`,desc:`+15% damage`},crank:{name:`Overwind the crank`,desc:`+8% attack speed`},stone:{name:`Patch the stone`,desc:`+15% health, repairs 20%`}},ie=()=>({wave:1,best:1,hp:100,timer:3,cinders:0,temp:{flame:0,crank:0,stone:0},auto:!0,up:{},miners:0,pick:1,depth:1,rocks:[],falls:0}),ae=class{c;s;w;foes=[];events=[];rng;time=0;shot=0;zap=0;uid=1;warned=!1;glassAcc=0;tally={};did(e,t){this.tally[e]=(this.tally[e]??0)+t}constructor(e,t,n,r){this.c=e,this.s=t,this.w=n,this.rng=new h(r),t.rocks.length||this.newRocks()}stat(e){let t=this.c.baseUpgrades.find(t=>t.id===e),n=this.s.temp,r=t.base+t.per*(this.s.up[e]??0);return e===`damage`?r*(1+n.flame*.15):e===`rate`?r*(1+n.crank*.08):e===`hp`?r*(1+n.stone*.15):r}upCost(e){let t=this.c.baseUpgrades.find(t=>t.id===e),n=this.s.up[e]??0;return{obols:Math.floor(t.cost*t.costMul**n),iron:Math.floor(t.iron*(1+n*.35)),maxed:n>=t.max}}buy(e){let t=this.upCost(e);if(t.maxed||this.w.obols<t.obols||this.w.iron<t.iron)return!1;let n=this.stat(`hp`);return this.w.obols-=t.obols,this.w.iron-=t.iron,this.s.up[e]=(this.s.up[e]??0)+1,this.s.hp+=this.stat(`hp`)-n,this.events.push({e:`up`,id:e}),!0}tempCost(e){return Math.floor(this.c.base.cinderCost*this.c.base.cinderCostMul**this.s.temp[e])}buyTemp(e){let t=this.tempCost(e);return this.s.cinders<t?!1:(this.s.cinders-=t,this.s.temp[e]++,this.events.push({e:`boost`,id:e}),e===`stone`&&(this.s.hp=Math.min(this.stat(`hp`),this.s.hp+this.stat(`hp`)*.2)),!0)}minerCost(){return Math.floor(this.c.base.minerCost*this.c.base.minerCostMul**this.s.miners)}pickCost(){return Math.floor(this.c.base.pickCost*this.c.base.pickCostMul**(this.s.pick-1))}hireMiner(){let e=this.minerCost();return this.w.obols<e?!1:(this.w.obols-=e,this.s.miners++,!0)}upgradePick(){let e=this.pickCost();return this.w.iron<e?!1:(this.w.iron-=e,this.s.pick++,!0)}ironPerMinute(){return this.s.miners*this.c.base.minerRate*this.stat(`smelter`)}newRocks(){let e=this.s.depth;this.s.rocks=Array.from({length:40},()=>{let t=this.rng.next(),n=t<this.c.base.glassChance?`glass`:t<.18?`obol`:t<.5?`iron`:`stone`,r=Math.ceil((n===`glass`?6:n===`stone`?2:3)*(1+(e-1)*.35));return{hp:r,max:r,kind:n}})}dig(e){let t=this.s.rocks[e];if(!t||t.hp<=0)return null;if(t.hp-=this.s.pick,t.hp>0)return{};t.hp=0;let n=1+(this.s.depth-1)*.15,r=t.kind===`iron`?{iron:Math.ceil(2*n)}:t.kind===`obol`?{obols:Math.ceil(3*n)}:t.kind===`glass`?{glass:1}:{};for(let e of Object.keys(r))this.w[e]+=r[e];return this.s.rocks.every(e=>e.hp<=0)&&(this.s.depth++,this.newRocks()),r}help(){this.s.hp=Math.min(this.stat(`hp`),this.s.hp+this.stat(`hp`)*.4);for(let e of this.foes)this.damage(e,e.max*.6);this.events.push({e:`blast`,x:0,y:0}),this.warned=!1}offline(e){let t=this.c.base,n=Math.max(0,Math.min(t.offlineHours*60,e/6e4));if(n<1)return{obols:0,iron:0,glass:0,hours:0};let r=(t.enemyCount+t.enemyCountGrow*Math.min(60,this.s.best)*.5)*(60/t.waveSeconds),i={obols:Math.floor(r*t.obolPerKill*this.stat(`tithe`)*t.offlineRate*n*.5),iron:Math.floor(this.ironPerMinute()*t.offlineRate*n),glass:Math.floor(this.s.miners*n/400),hours:n/60};return this.w.obols+=i.obols,this.w.iron+=i.iron,this.w.glass+=i.glass,i}spawnWave(){let e=this.c.base,t=this.s.wave,n=t%10==0,r=Math.min(70,Math.floor(e.enemyCount+e.enemyCountGrow*t)),i=this.c.worlds[Math.floor((t-1)/10)%this.c.worlds.length].enemies.map(e=>this.c.enemies.findIndex(t=>t.id===e));for(let a=0;a<r+ +!!n;a++){let o=n&&a===r,s=this.rng.next()*6.283,c=this.rng.range(24,32),l=Math.cos(s)*c,u=Math.sin(s)*c,d=e.enemyHp*e.enemyHpGrow**(t-1)*(o?14:1);this.foes.push({id:this.uid++,x:l,y:u,px:l,py:u,hp:d,max:d,spd:e.enemySpeed*(o?.6:this.rng.range(.85,1.25)),dmg:e.enemyDamage*e.enemyDamageGrow**(t-1)*(o?5:1),boss:o,t:0,flash:0,type:this.rng.pick(i)})}this.events.push({e:`wave`,v:t})}damage(e,t,n=``){if(!(e.hp<=0)&&(n&&this.did(n,Math.min(t,e.hp)),e.hp-=t,e.flash=.1,e.hp<=0)){let t=e.boss?15:1,n=this.c.base;this.did(`tithe`,n.obolPerKill*(this.stat(`tithe`)-1)*t),this.did(`cinder`,n.cinderPerKill*(this.stat(`cinder`)-1)*t),this.w.obols+=this.c.base.obolPerKill*this.stat(`tithe`)*t,this.s.cinders+=this.c.base.cinderPerKill*this.stat(`cinder`)*t,e.boss&&(this.w.iron+=5+Math.floor(this.s.wave/5)),this.events.push({e:`kill`,x:e.x,y:e.y,k:+!!e.boss})}}step(e){let t=this.s,n=this.c.base;this.time+=e,t.timer-=e,this.events.length>300&&this.events.splice(0,200);let r=this.ironPerMinute()/60*e;this.w.iron+=r,this.did(`smelter`,r*(1-1/this.stat(`smelter`))),this.glassAcc+=r,this.glassAcc>45&&(this.glassAcc=0,this.w.glass++),(t.timer<=0||!this.foes.length&&t.timer>2.5&&this.time>4)&&(this.time>4&&t.timer>0?t.timer=2:(this.spawnWave(),t.timer=n.waveSeconds,t.wave>t.best&&(t.best=t.wave,this.events.push({e:`best`,v:t.wave})),t.wave%5==0&&this.did(`supply`,this.stat(`supply`)),t.wave%5==0&&this.events.push({e:`supply`,v:this.stat(`supply`)}),t.wave++));let i=this.c.baseUpgrades.find(e=>e.id===`range`).base,a=this.stat(`hp`),o=this.stat(`range`),s=this.stat(`frost`),c=this.stat(`armor`),l=this.stat(`thorns`),u=Math.max(0,Math.min(a-t.hp,this.stat(`regen`)*e));this.did(`regen`,u),t.hp=Math.min(a,t.hp+u);for(let n of this.foes){n.px=n.x,n.py=n.y,n.flash=Math.max(0,n.flash-e);let r=Math.hypot(n.x,n.y);if(r>(n.boss?4:3)){s&&r<9&&this.did(`frost`,e);let t=n.spd*(r<9?1-Math.min(.7,s):1)*e;n.x-=n.x/r*t,n.y-=n.y/r*t}else if((n.t-=e)<=0){n.t=1;let e=Math.max(n.dmg*.15,n.dmg-c);t.hp-=e,this.did(`hp`,e),this.did(`armor`,n.dmg-e),this.events.push({e:`bite`,x:n.x,y:n.y,v:e}),l&&(this.events.push({e:`thorn`,x:n.x,y:n.y,v:l}),this.damage(n,l,`thorns`))}}if(this.shot-=e,this.shot<=0){let e=this.foes.filter(e=>e.hp>0&&Math.hypot(e.x,e.y)<o).sort((e,t)=>Math.hypot(e.x,e.y)-Math.hypot(t.x,t.y)).slice(0,Math.floor(this.stat(`multishot`)));e.length&&(this.shot=1/this.stat(`rate`),e.forEach((e,t)=>{let n=this.rng.chance(this.stat(`crit`)),r=this.stat(`damage`)*(n?2.5:1);this.events.push({e:`bolt`,x:e.x,y:e.y,v:r,k:t,crit:n}),this.did(`rate`,1),n&&this.did(`crit`,1),t&&this.did(`multishot`,Math.min(r,e.hp)),Math.hypot(e.x,e.y)>i&&this.did(`range`,1),this.damage(e,r,`damage`)}))}let d=Math.floor(this.stat(`tesla`));if(d&&(this.zap-=e)<=0){this.zap=1.6;for(let e=0;e<d*2;e++){let t=this.rng.pick(this.foes.filter(e=>e.hp>0&&Math.hypot(e.x,e.y)<o+3));if(!t)break;this.events.push({e:`zap`,x:t.x,y:t.y,k:e%d,v:this.stat(`damage`)*.8}),this.damage(t,this.stat(`damage`)*.8,`tesla`)}}if(this.foes=this.foes.filter(e=>e.hp>0),t.auto){let e=[`flame`,`crank`,`stone`].sort((e,t)=>this.tempCost(e)-this.tempCost(t))[0];t.cinders>=this.tempCost(e)&&this.buyTemp(e)}t.hp<a*.35&&!this.warned?(this.warned=!0,this.events.push({e:`low`})):t.hp>a*.7&&(this.warned=!1),t.hp<=0&&(this.events.push({e:`fell`,v:t.wave-1}),t.falls++,t.wave=1,t.temp={flame:0,crank:0,stone:0},t.cinders=0,t.hp=this.stat(`hp`),t.timer=5,this.foes=[],this.warned=!1)}},oe=1e3,se=1001,ce=1002,le=1003,ue=1004,de=1005,fe=1006,pe=1007,me=1008,he=1009,ge=1010,_e=1011,ve=1012,ye=1013,be=1014,xe=1015,Se=1016,Ce=1017,we=1018,Te=1020,Ee=35902,et=35899,tt=1021,nt=1022,rt=1023,it=1026,at=1027,ot=1028,st=1029,ct=1030,lt=1031,ut=1033,dt=33776,P=33777,ft=33778,pt=33779,mt=35840,F=35841,ht=35842,gt=35843,_t=36196,vt=37492,yt=37496,bt=37488,xt=37489,St=37490,Ct=37491,wt=37808,Tt=37809,Et=37810,en=37811,tn=37812,nn=37813,rn=37814,an=37815,on=37816,sn=37817,cn=37818,ln=37819,un=37820,dn=37821,fn=36492,pn=36494,mn=36495,hn=36283,gn=36284,_n=36285,vn=36286,yn=2300,bn=2301,xn=2302,Sn=2303,Cn=2400,wn=2401,Tn=2402,En=3200,er=`srgb`,tr=`srgb-linear`,nr=`linear`,rr=`srgb`,ir=7680,ar=35044,or=35048,sr=2e3;function cr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var lr={};function ur(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function dr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=dr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=dr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function fr(...e){let t=e.join(` `);t in lr||(lr[t]=!0,I(...e))}var pr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},mr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},hr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),gr=Math.PI/180,_r=180/Math.PI;function vr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(hr[e&255]+hr[e>>8&255]+hr[e>>16&255]+hr[e>>24&255]+`-`+hr[t&255]+hr[t>>8&255]+`-`+hr[t>>16&15|64]+hr[t>>24&255]+`-`+hr[n&63|128]+hr[n>>8&255]+`-`+hr[n>>16&255]+hr[n>>24&255]+hr[r&255]+hr[r>>8&255]+hr[r>>16&255]+hr[r>>24&255]).toLowerCase()}function yr(e,t,n){return Math.max(t,Math.min(n,e))}function br(e,t,n){return(1-n)*e+n*t}function xr(e){return 2**Math.floor(Math.log2(e))}function Sr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yr(this.x,e.x,t.x),this.y=yr(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yr(this.x,e,t),this.y=yr(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yr(this.x,e.x,t.x),this.y=yr(this.y,e.y,t.y),this.z=yr(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yr(this.x,e,t),this.y=yr(this.y,e,t),this.z=yr(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wr.copy(this).projectOnVector(e),this.sub(wr)}reflect(e){return this.sub(wr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wr=new z,Tr=new Cr,B=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return fr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Er.makeScale(e,t)),this}rotate(e){return fr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Er.makeRotation(-e)),this}translate(e,t){return fr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Er.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Er=new B,ei=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ti=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ni=function(){let e={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ri(e.r),e.g=ri(e.g),e.b=ri(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ii(e.r),e.g=ii(e.g),e.b=ii(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?nr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[tr]:{primaries:t,whitePoint:r,transfer:nr,toXYZ:ei,fromXYZ:ti,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:er},outputColorSpaceConfig:{drawingBufferColorSpace:er}},[er]:{primaries:t,whitePoint:r,transfer:rr,toXYZ:ei,fromXYZ:ti,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:er}}}),e}();function ri(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ii(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ai,oi=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ai===void 0&&(ai=cr(`canvas`)),ai.width=e.width,ai.height=e.height;let t=ai.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ai}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=cr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ri(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ri(t[e]/255)*255):t[e]=ri(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},si=0,ci=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:si++}),this.uuid=vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(li(r[t].image)):e.push(li(r[t]))}else e=li(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function li(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?oi.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var ui=0,di=new z,fi=class e extends mr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=se,i=se,a=fe,o=me,s=rt,c=he,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ui++}),this.uuid=vr(),this.name=``,this.source=new ci(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(di).x}get height(){return this.source.getSize(di).y}get depth(){return this.source.getSize(di).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oe:e.x-=Math.floor(e.x);break;case se:e.x=e.x<0?0:1;break;case ce:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case oe:e.y-=Math.floor(e.y);break;case se:e.y=e.y<0?0:1;break;case ce:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null,fi.DEFAULT_MAPPING=300,fi.DEFAULT_ANISOTROPY=1;var pi=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yr(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yr(this.x,e.x,t.x),this.y=yr(this.y,e.y,t.y),this.z=yr(this.z,e.z,t.z),this.w=yr(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yr(this.x,e,t),this.y=yr(this.y,e,t),this.z=yr(this.z,e,t),this.w=yr(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mi=class extends mr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pi(0,0,e,t),this.scissorTest=!1,this.viewport=new pi(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new fi({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fe,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ci(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},hi=class extends mi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gi=class extends fi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=le,this.minFilter=le,this.wrapR=se,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_i=class extends fi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=le,this.minFilter=le,this.wrapR=se,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},vi=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/yi.setFromMatrixColumn(e,0).length(),i=1/yi.setFromMatrixColumn(e,1).length(),a=1/yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xi,e,Si)}lookAt(e,t,n){let r=this.elements;return Ti.subVectors(e,t),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),Ci.crossVectors(n,Ti),Ci.lengthSq()===0&&(Math.abs(n.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),Ci.crossVectors(n,Ti)),Ci.normalize(),wi.crossVectors(Ti,Ci),r[0]=Ci.x,r[4]=wi.x,r[8]=Ti.x,r[1]=Ci.y,r[5]=wi.y,r[9]=Ti.y,r[2]=Ci.z,r[6]=wi.z,r[10]=Ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=yi.set(r[0],r[1],r[2]).length(),o=yi.set(r[4],r[5],r[6]).length(),s=yi.set(r[8],r[9],r[10]).length();i<0&&(a=-a),bi.copy(this);let c=1/a,l=1/o,u=1/s;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=l,bi.elements[5]*=l,bi.elements[6]*=l,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,t.setFromRotationMatrix(bi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=sr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=sr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yi=new z,bi=new vi,xi=new z(0,0,0),Si=new z(1,1,1),Ci=new z,wi=new z,Ti=new z,Ei=new vi,ea=new Cr,ta=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(yr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-yr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(yr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-yr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(yr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-yr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ei.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ei,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ea.setFromEuler(this),this.setFromQuaternion(ea,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ta.DEFAULT_ORDER=`XYZ`;var na=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ra=0,ia=new z,aa=new Cr,oa=new vi,sa=new z,ca=new z,la=new z,ua=new Cr,da=new z(1,0,0),fa=new z(0,1,0),pa=new z(0,0,1),ma={type:`added`},ha={type:`removed`},ga={type:`childadded`,child:null},_a={type:`childremoved`,child:null},va=!0,ya=!0,ba=class e extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ra++}),this.uuid=vr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new ta,r=new Cr,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new vi},normalMatrix:{value:new B}}),this.matrix=new vi,this.matrixWorld=new vi,this.matrixAutoUpdate=va,this.matrixWorldAutoUpdate=ya,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(da,e)}rotateY(e){return this.rotateOnAxis(fa,e)}rotateZ(e){return this.rotateOnAxis(pa,e)}translateOnAxis(e,t){return ia.copy(e).applyQuaternion(this.quaternion),this.position.add(ia.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(da,e)}translateY(e){return this.translateOnAxis(fa,e)}translateZ(e){return this.translateOnAxis(pa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sa.copy(e):sa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oa.lookAt(ca,sa,this.up):oa.lookAt(sa,ca,this.up),this.quaternion.setFromRotationMatrix(oa),r&&(oa.extractRotation(r.matrixWorld),aa.setFromRotationMatrix(oa),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?L(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ma),ga.child=e,this.dispatchEvent(ga),ga.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ha),_a.child=e,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oa.multiply(e.parent.matrixWorld)),e.applyMatrix4(oa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ma),ga.child=e,this.dispatchEvent(ga),ga.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,la),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,ua,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),va}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),va=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ya}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ya=e}};ba.DEFAULT_UP=new z(0,1,0);var xa=class extends ba{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Sa={type:`move`},Ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sa)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xa;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wa={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ta={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function eo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=er){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ni.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ni.workingColorSpace){return this.r=e,this.g=t,this.b=n,ni.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ni.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=yr(t,0,1),n=yr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=eo(i,r,e+1/3),this.g=eo(i,r,e),this.b=eo(i,r,e-1/3)}return ni.colorSpaceToWorking(this,r),this}setStyle(e,t=er){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=er){let n=wa[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=er){return ni.workingToColorSpace(to.copy(this),e),Math.round(yr(to.r*255,0,255))*65536+Math.round(yr(to.g*255,0,255))*256+Math.round(yr(to.b*255,0,255))}getHexString(e=er){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ni.workingColorSpace){ni.workingToColorSpace(to.copy(this),t);let n=to.r,r=to.g,i=to.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ni.workingColorSpace){return ni.workingToColorSpace(to.copy(this),t),e.r=to.r,e.g=to.g,e.b=to.b,e}getStyle(e=er){ni.workingToColorSpace(to.copy(this),e);let t=to.r,n=to.g,r=to.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ta),this.setHSL(Ta.h+e,Ta.s+t,Ta.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ta),e.getHSL(Ea),Ta.s===0&&(Ta.h=Ea.h),Ea.s===0&&(Ea.h=Ta.h);let n=br(Ta.h,Ea.h,t),r=br(Ta.s,Ea.s,t),i=br(Ta.l,Ea.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},to=new V;V.NAMES=wa;var no=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new V(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ro=class extends ba{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ta,this.environmentIntensity=1,this.environmentRotation=new ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},io=new z,ao=new z,oo=new z,so=new z,co=new z,lo=new z,uo=new z,fo=new z,po=new z,mo=new z,ho=new pi,go=new pi,_o=new pi,vo=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),io.subVectors(e,t),r.cross(io);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){io.subVectors(r,t),ao.subVectors(n,t),oo.subVectors(e,t);let a=io.dot(io),o=io.dot(ao),s=io.dot(oo),c=ao.dot(ao),l=ao.dot(oo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,so)!==null&&so.x>=0&&so.y>=0&&so.x+so.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,so)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,so.x),s.addScaledVector(a,so.y),s.addScaledVector(o,so.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ho.setScalar(0),go.setScalar(0),_o.setScalar(0),ho.fromBufferAttribute(e,t),go.fromBufferAttribute(e,n),_o.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ho,i.x),a.addScaledVector(go,i.y),a.addScaledVector(_o,i.z),a}static isFrontFacing(e,t,n,r){return io.subVectors(n,t),ao.subVectors(e,t),io.cross(ao).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return io.subVectors(this.c,this.b),ao.subVectors(this.a,this.b),io.cross(ao).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;co.subVectors(r,n),lo.subVectors(i,n),fo.subVectors(e,n);let s=co.dot(fo),c=lo.dot(fo);if(s<=0&&c<=0)return t.copy(n);po.subVectors(e,r);let l=co.dot(po),u=lo.dot(po);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(co,a);mo.subVectors(e,i);let f=co.dot(mo),p=lo.dot(mo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(lo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return uo.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(uo,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(co,a).addScaledVector(lo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yo=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,xo):xo.fromBufferAttribute(r,t),xo.applyMatrix4(e.matrixWorld),this.expandByPoint(xo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),So.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),So.copy(e.boundingBox)),So.applyMatrix4(e.matrixWorld),this.union(So)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,xo),xo.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ns),rs.subVectors(this.max,ns),Co.subVectors(e.a,ns),wo.subVectors(e.b,ns),To.subVectors(e.c,ns),!ss(os,Co,wo,To,rs)))return!1;Eo.subVectors(wo,Co),es.subVectors(To,wo),ts.subVectors(Co,To);let t=[0,-Eo.z,Eo.y,0,-es.z,es.y,0,-ts.z,ts.y,Eo.z,0,-Eo.x,es.z,0,-es.x,ts.z,0,-ts.x,-Eo.y,Eo.x,0,-es.y,es.x,0,-ts.y,ts.x,0];return ss(t,Co,wo,To,rs)?(is.crossVectors(Eo,es),t=[is.x,is.y,is.z],ss(t,Co,wo,To,rs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(bo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bo)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bo=[new z,new z,new z,new z,new z,new z,new z,new z],xo=new z,So=new yo,Co=new z,wo=new z,To=new z,Eo=new z,es=new z,ts=new z,ns=new z,rs=new z,is=new z,as=new z,os=[1,0,0,0,1,0,0,0,1];function ss(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){as.fromArray(e,a);let o=i.x*Math.abs(as.x)+i.y*Math.abs(as.y)+i.z*Math.abs(as.z),s=t.dot(as),c=n.dot(as),l=r.dot(as);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var cs=new z,ls=new R,us=0,ds=class extends mr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:us++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ar,this.updateRanges=[],this.gpuType=xe,this.version=0,this._normalizationScale=e===void 0?void 0:Sr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.applyMatrix3(e),this.setXY(t,ls.x,ls.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cs.fromBufferAttribute(this,t),cs.applyMatrix3(e),this.setXYZ(t,cs.x,cs.y,cs.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cs.fromBufferAttribute(this,t),cs.applyMatrix4(e),this.setXYZ(t,cs.x,cs.y,cs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cs.fromBufferAttribute(this,t),cs.applyNormalMatrix(e),this.setXYZ(t,cs.x,cs.y,cs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cs.fromBufferAttribute(this,t),cs.transformDirection(e),this.setXYZ(t,cs.x,cs.y,cs.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Sr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Sr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},fs=class extends ds{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ps=class extends ds{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ms=class extends ds{constructor(e,t,n){super(new Float32Array(e),t,n)}},hs=new yo,gs=new z,_s=new z,vs=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?hs.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);let t=gs.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(gs,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_s.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(_s)),this.expandByPoint(gs.copy(e.center).sub(_s)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ys=0,bs=new vi,xs=new ba,Ss=new z,Cs=new yo,ws=new yo,Ts=new z,Es=new z,ec=new z,tc=class e extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ys++}),this.uuid=vr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ps:fs)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bs.makeRotationFromQuaternion(e),this.applyMatrix4(bs),this}rotateX(e){return bs.makeRotationX(e),this.applyMatrix4(bs),this}rotateY(e){return bs.makeRotationY(e),this.applyMatrix4(bs),this}rotateZ(e){return bs.makeRotationZ(e),this.applyMatrix4(bs),this}translate(e,t,n){return bs.makeTranslation(e,t,n),this.applyMatrix4(bs),this}scale(e,t,n){return bs.makeScale(e,t,n),this.applyMatrix4(bs),this}lookAt(e){return xs.lookAt(e),xs.updateMatrix(),this.applyMatrix4(xs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ms(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Cs.setFromBufferAttribute(n),this.morphTargetsRelative?(Es.addVectors(this.boundingBox.min,Cs.min),ec.addVectors(this.boundingBox.max,Cs.max),this.boundingBox.expandByPoint(Es),this.boundingBox.expandByPoint(ec)):(this.boundingBox.expandByPoint(Cs.min),this.boundingBox.expandByPoint(Cs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(Cs.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ws.setFromBufferAttribute(n),this.morphTargetsRelative?(Es.addVectors(Cs.min,ws.min),ec.addVectors(Cs.max,ws.max),Cs.expandByPoint(Es),Cs.expandByPoint(ec)):(Cs.expandByPoint(ws.min),Cs.expandByPoint(ws.max))}Cs.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ts.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ts));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ts.fromBufferAttribute(a,t),o&&(Ss.fromBufferAttribute(e,t),Ts.add(Ss)),r=Math.max(r,n.distanceToSquared(Ts))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ds(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ds(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ts.fromBufferAttribute(e,t),Ts.normalize(),e.setXYZ(t,Ts.x,Ts.y,Ts.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ds(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},nc=new z,rc=new z,ic=new B,ac=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=nc.subVectors(n,t).cross(rc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(nc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ic.getNormalMatrix(e),r=this.coplanarPoint(nc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},oc=0,sc=class extends mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oc++}),this.uuid=vr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ac().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},cc=new z,lc=new z,uc=new z,dc=new z,fc=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cc.copy(this.origin).addScaledVector(this.direction,t),cc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){lc.copy(e).add(t).multiplyScalar(.5),uc.copy(t).sub(e).normalize(),dc.copy(this.origin).sub(lc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(uc),o=dc.dot(this.direction),s=-dc.dot(uc),c=dc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(lc).addScaledVector(uc,d),f}intersectSphere(e,t){if(e.radius<0)return null;cc.subVectors(e.center,this.origin);let n=cc.dot(this.direction),r=cc.dot(cc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,cc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,re=T-N*D,ie=E-te*D,ae=O-N*A,oe=k-te*A,se=j-N*M,ce=ee-te*M,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ne*(le*D+ue*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pc=class extends sc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mc=new vi,hc=new fc,gc=new vs,_c=new z,vc=new z,yc=new z,bc=new z,xc=new z,Sc=new z,Cc=new z,wc=new R,Tc=new R,Ec=new R,el=new pi,tl=new pi,nl=new z,rl=new z,il=class extends ba{constructor(e=new tc,t=new pc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){tl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(el.fromBufferAttribute(a[e],t),o?tl.addScaledVector(el,r):tl.addScaledVector(el.sub(n),r))}n.add(tl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(i),hc.copy(e.ray).recast(e.near),gc.containsPoint(hc.origin)===!1&&(hc.intersectSphere(gc,_c)===null||hc.origin.distanceToSquared(_c)>(e.far-e.near)**2)||(mc.copy(i).invert(),hc.copy(e.ray).applyMatrix4(mc),(n.boundingBox===null||hc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,hc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=al(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=al(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=al(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=al(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function al(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,vc),e.getVertexAttribute(`position`,c,yc),e.getVertexAttribute(`position`,l,bc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;rl.copy(s),rl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(rl);return c<n.near||c>n.far?null:{distance:c,point:rl.clone(),object:e}}(e,t,n,r,vc,yc,bc,nl);if(u){let t=new z;vo.getBarycoord(nl,vc,yc,bc,t),i&&(e.getVertexAttribute(`uv`,s,wc),e.getVertexAttribute(`uv`,c,Tc),e.getVertexAttribute(`uv`,l,Ec),u.uv=new R().addScaledVector(wc,t.x).addScaledVector(Tc,t.y).addScaledVector(Ec,t.z)),a&&(e.getVertexAttribute(`uv1`,s,wc),e.getVertexAttribute(`uv1`,c,Tc),e.getVertexAttribute(`uv1`,l,Ec),u.uv1=new R().addScaledVector(wc,t.x).addScaledVector(Tc,t.y).addScaledVector(Ec,t.z)),o&&(e.getVertexAttribute(`normal`,s,xc),e.getVertexAttribute(`normal`,c,Sc),e.getVertexAttribute(`normal`,l,Cc),u.normal=new z().addScaledVector(xc,t.x).addScaledVector(Sc,t.y).addScaledVector(Cc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new z,materialIndex:0};vo.getNormal(vc,yc,bc,n.normal),u.face=n,u.barycoord=t}return u}var ol=class extends fi{constructor(e=null,t=1,n=1,r,i,a,o,s,c=le,l=le,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sl=class extends ds{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cl=new vi,ll=new vi,ul=[],dl=new yo,fl=new vi,pl=new il,ml=new vs,hl=class extends il{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,fl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yo),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cl),dl.copy(e.boundingBox).applyMatrix4(cl),this.boundingBox.union(dl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cl),ml.copy(e.boundingSphere).applyMatrix4(cl),this.boundingSphere.union(ml)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(pl.geometry=this.geometry,pl.material=this.material,pl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(n),e.ray.intersectsSphere(ml)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,cl),ll.multiplyMatrices(n,cl),pl.matrixWorld=ll,pl.raycast(e,ul);for(let e=0,n=ul.length;e<n;e++){let n=ul[e];n.instanceId=i,n.object=this,t.push(n)}ul.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ol(new Float32Array(r*this.count),r,this.count,ot,xe));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gl=new vs,_l=new R(.5,.5),vl=new z,yl=class{constructor(e=new ac,t=new ac,n=new ac,r=new ac,i=new ac,a=new ac){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=sr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gl)}intersectsSprite(e){return gl.center.set(0,0,0),gl.radius=.7071067811865476+_l.distanceTo(e.center),gl.applyMatrix4(e.matrixWorld),this.intersectsSphere(gl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vl.x=r.normal.x>0?e.max.x:e.min.x,vl.y=r.normal.y>0?e.max.y:e.min.y,vl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bl=new vi,xl=class e{constructor(){this.coordinateSystem=sr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];bl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new yl),n[e].setFromProjectionMatrix(bl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new yl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Sl=class extends fi{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cl=class extends fi{constructor(e,t,n=be,r,i,a,o=le,s=le,c,l=it,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ci(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wl=class extends Cl{constructor(e,t=be,n=301,r,i,a=le,o=le,s,c=it){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tl=class extends fi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},El=class e extends tc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ms(c,3)),this.setAttribute(`normal`,new ms(l,3)),this.setAttribute(`uv`,new ms(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},eu=class e extends tc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ms(u,3)),this.setAttribute(`normal`,new ms(d,3)),this.setAttribute(`uv`,new ms(f,2));function _(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tu=class e extends eu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nu=class e extends tc{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new ms(i,3)),this.setAttribute(`normal`,new ms(i.slice(),3)),this.setAttribute(`uv`,new ms(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ru=class e extends nu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},iu=class e extends nu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},au=class e extends nu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ou=class e extends tc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ms(p,3)),this.setAttribute(`normal`,new ms(m,3)),this.setAttribute(`uv`,new ms(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},su=class e extends tc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ms(p,3)),this.setAttribute(`normal`,new ms(m,3)),this.setAttribute(`uv`,new ms(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},cu=class e extends tc{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ms(c,3)),this.setAttribute(`normal`,new ms(l,3)),this.setAttribute(`uv`,new ms(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function lu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(du(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(du(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function uu(e){let t={};for(let n=0;n<e.length;n++){let r=lu(e[n]);for(let e in r)t[e]=r[e]}return t}function du(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function fu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ni.workingColorSpace}var pu={clone:lu,merge:uu},mu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gu=class extends sc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mu,this.fragmentShader=hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new pi().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new vi().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_u=class extends gu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},vu=class extends sc{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new V(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yu=class extends sc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=En,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bu=class extends sc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Su(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Cu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},wu=class extends Cu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cn,endingEnd:Cn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case wn:i=e,o=2*t-n;break;case Tn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case wn:a=e,s=2*n-t;break;case Tn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Tu=class extends Cu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Eu=class extends Cu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ed=class extends Cu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=rd(n,t,g,y,r);i[p]=td(x,o,_,b,m)}return i}};function td(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function nd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function rd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=td(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=nd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var id=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=xu(t,this.TimeBufferType),this.values=xu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xu(e.times,Array),values:xu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Su(e.settings)&&(n.settings={inTangents:xu(e.settings.inTangents,Array),outTangents:xu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ed(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yn:t=this.InterpolantFactoryMethodDiscrete;break;case bn:t=this.InterpolantFactoryMethodLinear;break;case xn:t=this.InterpolantFactoryMethodSmooth;break;case Sn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yn;case this.InterpolantFactoryMethodLinear:return bn;case this.InterpolantFactoryMethodSmooth:return xn;case this.InterpolantFactoryMethodBezier:return Sn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Su(this.settings)&&(ad(this.settings.inTangents,e),ad(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Su(this.settings)&&(od(this.settings.inTangents,e),od(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===xn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Su(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ad(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function od(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}id.prototype.ValueTypeName=``,id.prototype.TimeBufferType=Float32Array,id.prototype.ValueBufferType=Float32Array,id.prototype.DefaultInterpolation=bn;var sd=class extends id{constructor(e,t,n){super(e,t,n)}};sd.prototype.ValueTypeName=`bool`,sd.prototype.ValueBufferType=Array,sd.prototype.DefaultInterpolation=yn,sd.prototype.InterpolantFactoryMethodLinear=void 0,sd.prototype.InterpolantFactoryMethodSmooth=void 0;var cd=class extends id{constructor(e,t,n,r){super(e,t,n,r)}};cd.prototype.ValueTypeName=`color`;var ld=class extends id{constructor(e,t,n,r){super(e,t,n,r)}};ld.prototype.ValueTypeName=`number`;var ud=class extends Cu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Cr.slerpFlat(i,0,a,c-o,a,c,s);return i}},dd=class extends id{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ud(this.times,this.values,this.getValueSize(),e)}};dd.prototype.ValueTypeName=`quaternion`,dd.prototype.InterpolantFactoryMethodSmooth=void 0;var fd=class extends id{constructor(e,t,n){super(e,t,n)}};fd.prototype.ValueTypeName=`string`,fd.prototype.ValueBufferType=Array,fd.prototype.DefaultInterpolation=yn,fd.prototype.InterpolantFactoryMethodLinear=void 0,fd.prototype.InterpolantFactoryMethodSmooth=void 0;var pd=class extends id{constructor(e,t,n,r){super(e,t,n,r)}};pd.prototype.ValueTypeName=`vector`;var md=class extends ba{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hd=class extends md{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ba.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gd=new vi,_d=new z,vd=new z,yd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=he,this.map=null,this.mapPass=null,this.matrix=new vi,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yl,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new pi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_d.setFromMatrixPosition(e.matrixWorld),t.position.copy(_d),vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gd,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bd=new z,xd=new Cr,Sd=new z,Cd=class extends ba{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new vi,this.projectionMatrix=new vi,this.projectionMatrixInverse=new vi,this.coordinateSystem=sr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bd,xd,Sd),Sd.x===1&&Sd.y===1&&Sd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bd,xd,Sd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(bd,xd,Sd),Sd.x===1&&Sd.y===1&&Sd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bd,xd,Sd.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},wd=new z,Td=new R,Ed=new R,ef=class extends Cd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wd.x,wd.y).multiplyScalar(-e/wd.z),wd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wd.x,wd.y).multiplyScalar(-e/wd.z)}getViewSize(e,t){return this.getViewBounds(e,Td,Ed),t.subVectors(Ed,Td)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tf=class extends yd{constructor(){super(new ef(90,1,.5,500)),this.isPointLightShadow=!0}},nf=class extends md{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new tf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rf=class extends Cd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},af=class extends yd{constructor(){super(new rf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},of=class extends md{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ba.DEFAULT_UP),this.updateMatrix(),this.target=new ba,this.shadow=new af}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},sf=-90,cf=1,lf=class extends ba{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ef(sf,cf,e,t);r.layers=this.layers,this.add(r);let i=new ef(sf,cf,e,t);i.layers=this.layers,this.add(i);let a=new ef(sf,cf,e,t);a.layers=this.layers,this.add(a);let o=new ef(sf,cf,e,t);o.layers=this.layers,this.add(o);let s=new ef(sf,cf,e,t);s.layers=this.layers,this.add(s);let c=new ef(sf,cf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},uf=class extends ef{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},df=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ff.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ff(){this._document.hidden===!1&&this.reset()}var pf=RegExp(`[\\[\\]\\.:\\/]`,`g`),mf=`[^\\[\\]\\.:\\/]`,hf=`((?:WC+[\\/:])*)`.replace(`WC`,mf),gf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,mf),_f=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,mf),vf=RegExp(`^`+hf+`([^\\[\\]:\\/]+)?`+gf+_f+`$`),yf=[`material`,`materials`,`bones`,`map`],bf=[`__proto__`,`constructor`,`prototype`],xf=class{constructor(e,t,n){let r=n||Sf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Sf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(pf,``)}static parseTrackName(e){let t=vf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);yf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(bf.includes(r)||bf.includes(n.objectIndex)||bf.includes(i)||bf.includes(a)){L(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){L(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function Cf(e,t,n,r){let i=function(e){switch(e){case he:case ge:return{byteLength:1,components:1};case ve:case _e:case Se:return{byteLength:2,components:1};case Ce:case we:return{byteLength:2,components:4};case be:case ye:case xe:return{byteLength:4,components:1};case Ee:case et:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case tt:return e*t;case ot:case st:return e*t/i.components*i.byteLength;case ct:case lt:return e*t*2/i.components*i.byteLength;case nt:return e*t*3/i.components*i.byteLength;case rt:case ut:return e*t*4/i.components*i.byteLength;case dt:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ft:case pt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case F:case gt:return Math.max(e,16)*Math.max(t,8)/4;case mt:case ht:return Math.max(e,8)*Math.max(t,8)/2;case _t:case vt:case bt:case xt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case yt:case St:case Ct:case wt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Tt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Et:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case en:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case tn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case nn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case rn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case an:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case on:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case sn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case cn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ln:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case un:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case dn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case fn:case pn:case mn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case hn:case gn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case _n:case vn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}Sf.Composite=xf,Sf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Sf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Sf.prototype.GetterByBindingType=[Sf.prototype._getValue_direct,Sf.prototype._getValue_array,Sf.prototype._getValue_arrayElement,Sf.prototype._getValue_toArray],Sf.prototype.SetterByBindingTypeAndVersioning=[[Sf.prototype._setValue_direct,Sf.prototype._setValue_direct_setNeedsUpdate,Sf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Sf.prototype._setValue_array,Sf.prototype._setValue_array_setNeedsUpdate,Sf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Sf.prototype._setValue_arrayElement,Sf.prototype._setValue_arrayElement_setNeedsUpdate,Sf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Sf.prototype._setValue_fromArray,Sf.prototype._setValue_fromArray_setNeedsUpdate,Sf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function wf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Tf(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Ef={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},ep=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Sl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new El(5,5,5),i=new gu({name:`CubemapFromEquirect`,uniforms:lu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new il(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=fe),new lf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},tp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new lf(1,10,null),this._boxMesh=new il(new El(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ap(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ap(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function np(e,t,n){return new ep(e,{minFilter:me,generateMipmaps:t,type:Se,colorSpace:tr,depthBuffer:n})}function rp(e,t,n){return new gu({name:e,uniforms:t,vertexShader:Ef.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ip(e){return rp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ap(e){return rp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var op=256,sp=256,cp=512,lp=class{constructor(e){this._cubeMapGenerator=new tp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(xr(6/i),16),op),o=Math.min(2*a,sp),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=np(a,!1,!1),n.texture.minFilter=fe);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=rp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(xr(n),sp),cp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=np(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},H={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},up={basic:{uniforms:uu([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:Ef.meshbasic_vert,fragmentShader:Ef.meshbasic_frag},lambert:{uniforms:uu([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:Ef.meshlambert_vert,fragmentShader:Ef.meshlambert_frag},phong:{uniforms:uu([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ef.meshphong_vert,fragmentShader:Ef.meshphong_frag},standard:{uniforms:uu([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ef.meshphysical_vert,fragmentShader:Ef.meshphysical_frag},toon:{uniforms:uu([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new V(0)}}]),vertexShader:Ef.meshtoon_vert,fragmentShader:Ef.meshtoon_frag},matcap:{uniforms:uu([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:Ef.meshmatcap_vert,fragmentShader:Ef.meshmatcap_frag},points:{uniforms:uu([H.points,H.fog]),vertexShader:Ef.points_vert,fragmentShader:Ef.points_frag},dashed:{uniforms:uu([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ef.linedashed_vert,fragmentShader:Ef.linedashed_frag},depth:{uniforms:uu([H.common,H.displacementmap]),vertexShader:Ef.depth_vert,fragmentShader:Ef.depth_frag},normal:{uniforms:uu([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:Ef.meshnormal_vert,fragmentShader:Ef.meshnormal_frag},sprite:{uniforms:uu([H.sprite,H.fog]),vertexShader:Ef.sprite_vert,fragmentShader:Ef.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ef.background_vert,fragmentShader:Ef.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:Ef.backgroundCube_vert,fragmentShader:Ef.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ef.cube_vert,fragmentShader:Ef.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ef.equirect_vert,fragmentShader:Ef.equirect_frag},distance:{uniforms:uu([H.common,H.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ef.distance_vert,fragmentShader:Ef.distance_frag},shadow:{uniforms:uu([H.lights,H.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:Ef.shadow_vert,fragmentShader:Ef.shadow_frag}};up.physical={uniforms:uu([up.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:Ef.meshphysical_vert,fragmentShader:Ef.meshphysical_frag};var dp={r:0,b:0,g:0},fp=new vi,pp=new B;pp.set(-1,0,0,0,1,0,0,0,1);function mp(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new lp(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(dp,fu(e)),n.buffers.color.setClear(dp.r,dp.g,dp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new il(new El(1,1,1),new gu({name:`BackgroundCubeMaterial`,uniforms:lu(up.backgroundCube.uniforms),vertexShader:up.backgroundCube.vertexShader,fragmentShader:up.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pp),l.material.toneMapped=ni.getTransfer(i.colorSpace)!==rr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new il(new ou(2,2),new gu({name:`BackgroundMaterial`,uniforms:lu(up.background.uniforms),vertexShader:up.background.vertexShader,fragmentShader:up.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ni.getTransfer(i.colorSpace)!==rr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function hp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function gp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function _p(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function vp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ac,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var yp=256,bp=3,xp=20,Sp=256,Cp=16,wp=3,Tp=new z,Ep=new V,em=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Tp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Ep));let h=new lf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yp,xr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?yp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=np(e,!1,!1),n=Math.log2(e)-bp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=np(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=rp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Cp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-wp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Sp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function tm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new em(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new em(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ep(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function nm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&fr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function rm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ps:fs)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function im(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function am(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function om(e,t,n){let r=new WeakMap,i=new pi;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new gi(h,p,m,u);g.type=xe,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new R(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function sm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var cm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function lm(e,t,n,r,i,a){let o=new hi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new tc;u.setAttribute(`position`,new ms([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ms([0,2,0,0,2,0],2));let d=new _u({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new il(u,d),p=new rf(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new hi(t,n,{type:Se,depthBuffer:!1,stencilBuffer:!1}),c=new hi(t,n,{type:Se,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Cl(t,n),a===!0&&(l.format=at,l.type=Te)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ni.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=cm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var um=new fi,dm=new Cl(1,1),fm=new wl(1),pm=new gi,mm=new _i,hm=new Sl,gm=[],_m=[],vm=new Float32Array(16),ym=new Float32Array(9),bm=new Float32Array(4);function xm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=gm[i];if(a===void 0&&(a=new Float32Array(i),gm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Sm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Cm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function wm(e,t){let n=_m[t];n===void 0&&(n=new Int32Array(t),_m[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Tm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sm(n,t))return;e.uniform2fv(this.addr,t),Cm(n,t)}}function eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Sm(n,t))return;e.uniform3fv(this.addr,t),Cm(n,t)}}function th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sm(n,t))return;e.uniform4fv(this.addr,t),Cm(n,t)}}function nh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Cm(n,t)}else{if(Sm(n,r))return;bm.set(r),e.uniformMatrix2fv(this.addr,!1,bm),Cm(n,r)}}function rh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Cm(n,t)}else{if(Sm(n,r))return;ym.set(r),e.uniformMatrix3fv(this.addr,!1,ym),Cm(n,r)}}function ih(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Cm(n,t)}else{if(Sm(n,r))return;vm.set(r),e.uniformMatrix4fv(this.addr,!1,vm),Cm(n,r)}}function ah(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function oh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sm(n,t))return;e.uniform2iv(this.addr,t),Cm(n,t)}}function sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sm(n,t))return;e.uniform3iv(this.addr,t),Cm(n,t)}}function ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sm(n,t))return;e.uniform4iv(this.addr,t),Cm(n,t)}}function lh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function uh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sm(n,t))return;e.uniform2uiv(this.addr,t),Cm(n,t)}}function dh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sm(n,t))return;e.uniform3uiv(this.addr,t),Cm(n,t)}}function fh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sm(n,t))return;e.uniform4uiv(this.addr,t),Cm(n,t)}}function ph(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function mh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ph(dm):um,n.setTexture2D(t||a,i)}function hh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||mm,i)}function gh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ph(fm):hm,n.setTextureCube(t||a,i)}function _h(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||pm,i)}function vh(e,t){e.uniform1fv(this.addr,t)}function yh(e,t){let n=xm(t,this.size,2);e.uniform2fv(this.addr,n)}function bh(e,t){let n=xm(t,this.size,3);e.uniform3fv(this.addr,n)}function xh(e,t){let n=xm(t,this.size,4);e.uniform4fv(this.addr,n)}function Sh(e,t){let n=xm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ch(e,t){let n=xm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function wh(e,t){let n=xm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Th(e,t){e.uniform1iv(this.addr,t)}function Eh(e,t){e.uniform2iv(this.addr,t)}function eg(e,t){e.uniform3iv(this.addr,t)}function tg(e,t){e.uniform4iv(this.addr,t)}function ng(e,t){e.uniform1uiv(this.addr,t)}function rg(e,t){e.uniform2uiv(this.addr,t)}function ig(e,t){e.uniform3uiv(this.addr,t)}function ag(e,t){e.uniform4uiv(this.addr,t)}function og(e,t,n){let r=this.cache,i=t.length,a=wm(n,i),o;Sm(r,a)||(e.uniform1iv(this.addr,a),Cm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ph(dm):um;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function sg(e,t,n){let r=this.cache,i=t.length,a=wm(n,i);Sm(r,a)||(e.uniform1iv(this.addr,a),Cm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||mm,a[e])}function cg(e,t,n){let r=this.cache,i=t.length,a=wm(n,i),o;Sm(r,a)||(e.uniform1iv(this.addr,a),Cm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ph(fm):hm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function lg(e,t,n){let r=this.cache,i=t.length,a=wm(n,i);Sm(r,a)||(e.uniform1iv(this.addr,a),Cm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||pm,a[e])}var ug=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Tm;case 35664:return Em;case 35665:return eh;case 35666:return th;case 35674:return nh;case 35675:return rh;case 35676:return ih;case 5124:case 35670:return ah;case 35667:case 35671:return oh;case 35668:case 35672:return sh;case 35669:case 35673:return ch;case 5125:return lh;case 36294:return uh;case 36295:return dh;case 36296:return fh;case 35678:case 36198:case 36298:case 36306:case 35682:return mh;case 35679:case 36299:case 36307:return hh;case 35680:case 36300:case 36308:case 36293:return gh;case 36289:case 36303:case 36311:case 36292:return _h}}(t.type)}},dg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return vh;case 35664:return yh;case 35665:return bh;case 35666:return xh;case 35674:return Sh;case 35675:return Ch;case 35676:return wh;case 5124:case 35670:return Th;case 35667:case 35671:return Eh;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return rg;case 36295:return ig;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return lg}}(t.type)}},fg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},pg=/(\w+)(\])?(\[|\.)?/g;function mg(e,t){e.seq.push(t),e.map[t.id]=t}function hg(e,t,n){let r=e.name,i=r.length;for(pg.lastIndex=0;;){let a=pg.exec(r),o=pg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){mg(n,l===void 0?new ug(s,e,t):new dg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new fg(s),mg(n,e)),n=e}}}var gg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);hg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _g(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var vg=37297,yg=0,bg=new B;function xg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var Sg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Cg=new z;function wg(e){return e!==``}function Tg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Eg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e_=/^[ \t]*#include +<([\w\d./]+)>/gm;function t_(e){return e.replace(e_,n_)}function n_(e,t){let n=Ef[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return t_(n)}var r_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i_(e){return e.replace(r_,a_)}function a_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function o_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var s_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},c_={302:`ENVMAP_MODE_REFRACTION`},l_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function u_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return s_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:c_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:l_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(wg).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(wg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(wg).join(`
`)).length>0&&(g+=`
`)):(h=[o_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(wg).join(`
`),g=[o_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ef.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Sg[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ef.colorspace_pars_fragment,function(e,t){let n=function(e){ni._getMatrix(bg,ni.workingColorSpace,e);let t=`mat3( ${bg.elements.map(e=>e.toFixed(4))} )`;switch(ni.getTransfer(e)){case nr:return[t,`LinearTransferOETF`];case rr:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ni.getLuminanceCoefficients(Cg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Cg.x.toFixed(4)}, ${Cg.y.toFixed(4)}, ${Cg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(wg).join(`
`)),o=t_(o),o=Tg(o,n),o=Eg(o,n),s=t_(s),s=Tg(s,n),s=Eg(s,n),o=i_(o),s=i_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=_g(i,i.VERTEX_SHADER,v),x=_g(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=xg(i,b,`vertex`),n=xg(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new gg(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,vg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=yg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var d_=0,f_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new p_(e),t.set(e,n)),n}},p_=class{constructor(e){this.id=d_++,this.code=e,this.usedTimes=0}};function m_(e,t,n,r,i,a){let o=new na,s=new f_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=up[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,dt=!!i.alphaHash,P=!!i.extensions,ft=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,mt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ni.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?pt.length-1:null,envMapSize:ie?pt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:dt,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&ni.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&ni.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:P&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(P&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=up[t];n=pu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new u_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function h_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function g_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function __(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||g_),r.length>1&&r.sort(t||__),i.length>1&&i.sort(t||__)}}}function y_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new v_,e.set(t,[i])):n>=r.length?(i=new v_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function b_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new V};break;case`SpotLight`:n={position:new z,direction:new z,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}var x_=0;function S_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function C_(e){let t=new b_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new vi,o=new vi;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(S_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=x_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function w_(e){let t=new C_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function T_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new w_(e),t.set(n,[a])):r>=i.length?(a=new w_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var E_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,t1=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],n1=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],r1=new vi,i1=new z,a1=new z;function o1(e,t,n){let r=new yl,i=new R,a=new R,o=new pi,s=new yu,c=new bu,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new gu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:E_,fragmentShader:e1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new tc;m.setAttribute(`position`,new ds(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new il(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){I(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new hi(i.x,i.y,{format:ct,type:Se,minFilter:fe,magFilter:fe,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Cl(i.x,i.y,xe),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=it,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=le,d.map.depthTexture.magFilter=le}else l.isPointLight?(d.map=new ep(i.x),d.map.depthTexture=new wl(i.x,be)):(d.map=new hi(i.x,i.y),d.map.depthTexture=new Cl(i.x,i.y,be)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=it,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=fe,d.map.depthTexture.magFilter=fe):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=le,d.map.depthTexture.magFilter=le);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),i1.setFromMatrixPosition(l.matrixWorld),e.position.copy(i1),a1.copy(e.position),a1.add(t1[t]),e.up.copy(n1[t]),e.lookAt(a1),e.updateMatrixWorld(),n.makeTranslation(-i1.x,-i1.y,-i1.z),r1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(r1,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new hi(i.x,i.y,{format:ct,type:Se}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function s1(e,t){let n=new function(){let t=!1,n=new pi,r=null,i=new pi(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new pi().fromArray(te),ie=new pi().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function c1(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new R,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):cr(`canvas`)}function v(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?nr:ni.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function N(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ni.getPrimaries(ni.workingColorSpace),r=o.colorSpace===``?null:ni.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=we(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===at,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Te(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let te={[oe]:e.REPEAT,[se]:e.CLAMP_TO_EDGE,[ce]:e.MIRRORED_REPEAT},ne={[le]:e.NEAREST,[ue]:e.NEAREST_MIPMAP_NEAREST,[de]:e.NEAREST_MIPMAP_LINEAR,[fe]:e.LINEAR,[pe]:e.LINEAR_MIPMAP_NEAREST,[me]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&fr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=le,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ue:le),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ni.getPrimaries(ni.workingColorSpace),r=o.colorSpace===``?null:ni.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=we(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===at,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=Cf(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=Cf(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Te(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Te(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?N(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=Se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ni.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=N,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),_e(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function l1(e,t){return{convert:function(n,r=``){let i,a=ni.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var u1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,f1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gu({vertexShader:u1,fragmentShader:d1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new il(new ou(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},p1=class extends mr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new f1,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new R,C=null,w=null,T=new ef;T.viewport=new pi;let E=new ef;E.viewport=new pi;let D=[T,E],O=new uf,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ca,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ca,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ca,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?at:it,a=_.stencil?Te:be);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new hi(d.textureWidth,d.textureHeight,{format:rt,type:he,depthTexture:new Cl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new hi(f.framebufferWidth,f.framebufferHeight,{format:rt,type:he,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=_r*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new wf;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ef,o.layers.enable(n),o.viewport=new pi,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Tl,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},m1=new vi,h1=new B;h1.set(-1,0,0,0,1,0,0,0,1);function g1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(m1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(h1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,fu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function _1(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var v1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),y1=null,b1=class{constructor(e={}){let{canvas:t=function(){let e=cr(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=he}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ut,lt,st]),g=new Set([he,be,ve,Te,Ce,we]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=er;let j=0,ee=0,M=null,N=-1,te=null,ne=new pi,re=new pi,ie=null,ae=new V(0),oe=0,ce=t.width,le=t.height,ue=1,de=null,pe=null,ge=new pi(0,0,ce,le),_e=new pi(0,0,ce,le),ye=!1,xe=new yl,Ee=new xl,et=!1,tt=!1,nt=new vi,rt=new z,it=new pi,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function dt(){return M===null?ue:1}let P=n;function ft(e,n){return t.getContext(e,n)}let pt,mt,F,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,dn,!1),t.addEventListener(`webglcontextrestored`,fn,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),P===null){let t=`webgl2`;if((P=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ln()}catch(e){throw t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),L(`WebGLRenderer: `+e.message),e}function ln(){pt=new nm(P),pt.init(),on=new l1(P,pt),mt=new _p(P,pt,e,on),F=new s1(P,pt),mt.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),ht=new am(P),gt=new h_,_t=new c1(P,pt,F,gt,mt,on,ht),vt=new tm(T),yt=new Tf(P),sn=new hp(P,yt),bt=new rm(P,yt,ht,sn),xt=new sm(P,bt,yt,sn,ht),nn=new om(P,mt,_t),Et=new vp(gt),St=new m_(T,vt,pt,mt,sn,Et),Ct=new g1(T,gt),wt=new y_,Tt=new T_(pt),tn=new mp(T,vt,F,xt,p,s),en=new o1(T,xt,mt),cn=new _1(P,ht,mt,F),rn=new gp(P,pt,ht),an=new im(P,pt,ht),ht.programs=St.programs,T.capabilities=mt,T.extensions=pt,T.properties=gt,T.renderLists=wt,T.shadowMap=en,T.state=F,T.info=ht}m!==1009&&(w=new lm(m,t.width,t.height,o,r,i));let un=new p1(T,P);function dn(e){e.preventDefault(),ur(`WebGLRenderer: Context Lost.`),E=!0}function fn(){ur(`WebGLRenderer: Context Restored.`),E=!1;let e=ht.autoReset,t=en.enabled,n=en.autoUpdate,r=en.needsUpdate,i=en.type;ln(),ht.autoReset=e,en.enabled=t,en.autoUpdate=n,en.needsUpdate=r,en.type=i}function pn(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=gt.get(e).programs;t!==void 0&&(t.forEach(function(e){St.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&St.releaseShaderCache(e)})(e),gt.remove(e)}(t)}function hn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),et===!0&&Et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.xr=un,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&e!==ue&&(ue=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){un.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*ue,le*ue).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(ge)},this.setViewport=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),F.viewport(ne.copy(ge).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(_e)},this.setScissor=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),F.scissor(re.copy(_e).multiplyScalar(dt()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){F.setScissorTest(ye=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(tn.getClearColor())},this.setClearColor=function(){tn.setClearColor(...arguments)},this.getClearAlpha=function(){return tn.getClearAlpha()},this.setClearAlpha=function(){tn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=tn.getClearColor(),r=tn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),w!==null&&w.dispose(),tn.dispose(),wt.dispose(),Tt.dispose(),_t.dispose(),gt.dispose(),vt.dispose(),xt.dispose(),bt.dispose(),sn.dispose(),cn.dispose(),St.dispose(),un.dispose(),un.removeEventListener(`sessionstart`,_n),un.removeEventListener(`sessionend`,vn),yn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=at);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=at),_t.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ni.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=vt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=gt.get(r),b=x.state.lights;if(et===!0&&(tt===!0||e!==te)){let t=e===te&&r.id===N;Et.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Et.numPlanes||v.numIntersection!==Et.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Tn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=gt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):En(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(k=O=E=!0),r.id!==N&&(N=r.id,O=!0),E||te!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,rt.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,_t),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,_t),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,_t),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,_t)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,_t))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,_t),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,_t),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,_t));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&nn.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(y1===null&&(y1=new ol(v1,16,16,ct,Se),y1.name=`DFG_LUT`,y1.minFilter=fe,y1.magFilter=fe,y1.wrapS=se,y1.wrapT=se,y1.generateMipmaps=!1,y1.needsUpdate=!0),y1)),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&Ct.refreshFogUniforms(j,a),Ct.refreshMaterialUniforms(j,r,ue,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}gg.upload(P,tr(v),j,_t)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(gg.upload(P,tr(v),j,_t),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];cn.update(n,w),cn.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=bt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;sn.setup(i,r,s,n,c);let h,g=rn;if(c!==null&&(h=yt.get(c),(g=an).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*dt()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*dt()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?yt.get(c).bytesPerElement:1,o=gt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Tt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),tt=this.localClippingEnabled,(et=Et.init(this.clippingPlanes,tt))===!0&&Et.setGlobalState(this.clippingPlanes,t),D!==null&&en.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=gt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function _n(){yn.stop()}function vn(){yn.start()}let yn=new wf;function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&it.setFromMatrixPosition(e.matrixWorld).applyMatrix4(nt);let i=xt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,it.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=xt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),it.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),it.copy(e.boundingSphere.center)),it.applyMatrix4(e.matrixWorld).applyMatrix4(nt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,it.z,s,t)}}else a.visible&&b.push(e,i,a,n,it.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),et===!0&&Et.setGlobalState(T.clippingPlanes,n),r&&F.viewport(ne.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new hi(1,1,{generateMipmaps:!0,type:e?Se:he,minFilter:me,samples:Math.max(4,mt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ni.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ot&&tn.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),et===!0&&Et.setGlobalState(T.clippingPlanes,r),Cn(e,n,r),_t.updateMultisampleRenderTarget(a),_t.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(_t.updateMultisampleRenderTarget(a),_t.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=at);let r=gt.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=St.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=St.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=vt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=St.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=St.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Et.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=gg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=gt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e){let t=gt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=mt.textureFormatReadable(e.format),t.__typeReadable=mt.textureTypeReadable(e.type)),t}yn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){gn=e,un.setAnimationLoop(e),e===null?yn.stop():yn.start()},un.addEventListener(`sessionstart`,_n),un.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=un.enabled===!0&&un.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),un.enabled===!0&&un.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(un.cameraAutoUpdate===!0&&un.updateCamera(t),t=un.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Tt.get(e,C.length),x.init(t),x.state.textureUnits=_t.getTextureUnits(),C.push(x),nt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):xe.setFromProjectionMatrix(nt,sr,t.reversedDepth),tt=this.localClippingEnabled,et=Et.init(this.clippingPlanes,tt),b=wt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,un.enabled===!0&&un.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,T.sortObjects)}bn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,pe),(ot=un.enabled===!1||un.isPresenting===!1||un.hasDepthSensing()===!1)&&tn.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),et===!0&&Et.beginShadows();let i=x.state.shadowsArray;if(en.render(i,e,t),et===!0&&Et.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);ot&&tn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(b,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),ot&&tn.render(e),xn(b,e,t)}M!==null&&ee===0&&(_t.updateMultisampleRenderTarget(M),_t.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),sn.resetDefaultState(),N=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],_t.setTextureUnits(x.state.textureUnits),et===!0&&Et.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=gt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),gt.get(e.texture).__webglTexture=t,gt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=gt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=gt.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,F.viewport(ne),F.scissor(re),F.setScissorTest(ie),N=-1;return}if(o.__webglFramebuffer===void 0)_t.setupRenderTarget(e);else if(o.__hasExternalTextures)_t.rebindTextures(e,gt.get(e.texture).__webglTexture,gt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&gt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);_t.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=gt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&_t.useMultisampledRTT(e)===!1?gt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(ge).multiplyScalar(ue).round(),re.copy(_e).multiplyScalar(ue).round(),ie=ye;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ne),F.scissor(re),F.setScissorTest(ie),i){let r=gt.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=gt.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=gt.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}N=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=gt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,on.convert(c),on.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=gt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=rr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,on.convert(u),on.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;_t.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=on.convert(t.format),_=on.convert(t.type),v;t.isData3DTexture?(_t.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(_t.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(_t.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=gt.get(e),r=gt.get(t),h=gt.get(n.__renderTarget),g=gt.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||gt.has(e)){let n=gt.get(e),r=gt.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){gt.get(e).__webglFramebuffer===void 0&&_t.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?_t.setTextureCube(e,0):e.isData3DTexture?_t.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?_t.setTexture2DArray(e,0):_t.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,F.reset(),sn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ni._getDrawingBufferColorSpace(e),t.unpackColorSpace=ni._getUnpackColorSpace()}},x1={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},S1=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},C1=new rf(-1,1,1,-1,0,1),w1=new class extends tc{constructor(){super(),this.setAttribute(`position`,new ms([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new ms([0,2,0,0,2,0],2))}},T1=class{constructor(e){this._mesh=new il(w1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,C1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},E1=class extends S1{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof gu?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pu.clone(e.uniforms),this.material=new gu({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new T1(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},e0=class extends S1{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},t0=class extends S1{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},n0=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new R);this._width=n.width,this._height=n.height,t=new hi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Se}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new E1(x1),this.copyPass.material.blending=0,this.timer=new df}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}e0!==void 0&&(r instanceof e0?n=!0:r instanceof t0&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new R);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},r0=class extends S1{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new V}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},i0={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},a0=class e extends S1{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new R(256,256):new R(e.x,e.y),this.clearColor=new V(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new hi(i,a,{type:Se,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new hi(i,a,{type:Se,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new hi(i,a,{type:Se,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=i0;this.highPassUniforms=pu.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gu({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new R(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pu.clone(x1.uniforms),this.blendMaterial=new gu({uniforms:this.copyUniforms,vertexShader:x1.vertexShader,fragmentShader:x1.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new V,this._oldClearAlpha=1,this._basic=new pc,this._fsQuad=new T1(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new R(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new gu({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new R(.5,.5)},direction:{value:new R(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new gu({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};a0.BlurDirectionX=new R(1,0),a0.BlurDirectionY=new R(0,1);var o0={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},s0=class extends S1{constructor(){super(),this.isOutputPass=!0,this.uniforms=pu.clone(o0.uniforms),this.material=new _u({name:o0.name,uniforms:this.uniforms,vertexShader:o0.vertexShader,fragmentShader:o0.fragmentShader}),this._fsQuad=new T1(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ni.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function c0(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new tc;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=l0(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=l0(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function l0(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?xe:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ds(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var u0=new V;function U(e,t={}){let n=e.index?e.toNonIndexed():e.clone();n.deleteAttribute(`uv`);let r=t.s??1;typeof r==`number`?n.scale(r,r,r):n.scale(...r),t.r&&(n.rotateX(t.r[0]),n.rotateY(t.r[1]),n.rotateZ(t.r[2])),t.p&&n.translate(...t.p);let i=n.attributes.position.count,a=new Float32Array(i*3),o=new Float32Array(i).fill(t.g??0),s=new Float32Array(i).fill(t.w??0);typeof t.c==`string`?u0.set(t.c):u0.setScalar(t.c??1);for(let e=0;e<i;e++)u0.toArray(a,e*3);n.setAttribute(`color`,new ds(a,3)),n.setAttribute(`aGlow`,new ds(o,1)),n.setAttribute(`aSwing`,new ds(s,1));let c=n.attributes.position,l=n.attributes.normal,u=new Map,d=e=>`${c.getX(e).toFixed(3)},${c.getY(e).toFixed(3)},${c.getZ(e).toFixed(3)}`;for(let e=0;e<i;e++){let t=d(e),n=u.get(t)??new z;n.add(new z().fromBufferAttribute(l,e)),u.set(t,n)}let f=new Float32Array(i*3);for(let e=0;e<i;e++)u.get(d(e)).clone().normalize().toArray(f,e*3);return n.setAttribute(`aOut`,new ds(f,3)),n}var d0=e=>c0(e),W=(e=10)=>new su(1,e,Math.max(6,e-3)),G=()=>new El(1,1,1),K=(e=6)=>new tu(1,1,e),q=(e=1,t=1,n=8)=>new eu(e,t,1,n),f0=(e=.2,t=6.283,n=16)=>new cu(1,e,6,n,t),p0=()=>new au(1),m0={imp:()=>[U(W(),{p:[0,.62,0],s:[.36,.42,.3]}),U(W(),{p:[0,1.12,.08],s:.3}),U(K(),{p:[.2,1.42,0],r:[0,0,-.5],s:[.08,.34,.08],c:.4}),U(K(),{p:[-.2,1.42,0],r:[0,0,.5],s:[.08,.34,.08],c:.4}),U(W(6),{p:[.11,1.15,.34],s:[.07,.05,.05],g:1}),U(W(6),{p:[-.11,1.15,.34],s:[.07,.05,.05],g:1}),U(G(),{p:[.4,.68,.18],r:[-.9,0,.2],s:[.13,.5,.13],c:.75,w:1}),U(G(),{p:[-.4,.68,.18],r:[-.9,0,-.2],s:[.13,.5,.13],c:.75,w:-1}),U(G(),{p:[.16,.18,0],s:[.16,.4,.18],c:.55,w:-1}),U(G(),{p:[-.16,.18,0],s:[.16,.4,.18],c:.55,w:1})],hound:()=>[U(W(),{p:[0,.6,-.1],s:[.28,.32,.62]}),U(W(),{p:[0,.82,.56],s:[.22,.22,.3]}),U(G(),{p:[0,.7,.86],s:[.2,.12,.3],c:.6}),U(K(4),{p:[.13,1.08,.5],s:[.08,.26,.08],c:.5}),U(K(4),{p:[-.13,1.08,.5],s:[.08,.26,.08],c:.5}),...[-.4,-.1,.2].map(e=>U(K(4),{p:[0,.98,e],s:[.08,.3,.12],c:.4})),U(W(6),{p:[.13,.88,.78],s:.055,g:1}),U(W(6),{p:[-.13,.88,.78],s:.055,g:1}),...[[.2,.35,1],[-.2,.35,-1],[.2,-.5,-1],[-.2,-.5,1]].map(([e,t,n])=>U(G(),{p:[e,.24,t],s:[.12,.5,.14],c:.6,w:n})),U(K(),{p:[0,.75,-.9],r:[-1.9,0,0],s:[.07,.6,.07],c:.6})],brute:()=>[U(W(),{p:[0,1.05,0],s:[.78,.72,.6]}),U(W(),{p:[0,1.62,.36],s:.32}),U(G(),{p:[0,1.5,.6],s:[.4,.14,.2],c:.5}),U(K(),{p:[.36,1.92,.3],r:[0,0,-.9],s:[.12,.6,.12],c:.35}),U(K(),{p:[-.36,1.92,.3],r:[0,0,.9],s:[.12,.6,.12],c:.35}),U(W(8),{p:[.92,.9,.2],s:[.28,.6,.3],c:.85,w:.7}),U(W(8),{p:[-.92,.9,.2],s:[.28,.6,.3],c:.85,w:-.7}),U(W(8),{p:[.92,.36,.32],s:.3,c:.6,w:.7}),U(W(8),{p:[-.92,.36,.32],s:.3,c:.6,w:-.7}),U(q(),{p:[.36,.28,0],s:[.26,.56,.26],c:.6,w:-.7}),U(q(),{p:[-.36,.28,0],s:[.26,.56,.26],c:.6,w:.7}),U(W(6),{p:[.13,1.68,.64],s:.07,g:1}),U(W(6),{p:[-.13,1.68,.64],s:.07,g:1}),U(p0(),{p:[0,1.1,.58],s:[.16,.24,.1],g:.8})],wraith:()=>[U(K(9),{p:[0,.75,0],s:[.46,1.4,.4]}),U(W(),{p:[0,1.36,.04],s:[.3,.32,.3],c:.8}),U(W(8),{p:[0,1.33,.16],s:[.2,.22,.2],c:.12}),U(W(6),{p:[.08,1.38,.34],s:.05,g:1}),U(W(6),{p:[-.08,1.38,.34],s:.05,g:1}),U(K(5),{p:[.44,.98,.26],r:[1.9,0,.3],s:[.09,.7,.09],c:.7,w:.5}),U(K(5),{p:[-.44,.98,.26],r:[1.9,0,-.3],s:[.09,.7,.09],c:.7,w:-.5})],eye:()=>[U(W(12),{p:[0,1.1,0],s:.48}),U(W(10),{p:[0,1.1,.24],s:.32,c:1.6}),U(W(8),{p:[0,1.1,.46],s:[.17,.19,.12],g:1}),U(W(6),{p:[0,1.1,.57],s:[.05,.14,.03],c:.05}),...[0,1,2,3,4].map(e=>U(K(5),{p:[Math.cos(e*1.257)*.26,.58,Math.sin(e*1.257)*.26],r:[Math.PI,0,0],s:[.08,.56,.08],c:.55,w:e%2?.4:-.4})),U(K(5),{p:[.4,1.5,0],r:[0,0,-.8],s:[.09,.36,.09],c:.45}),U(K(5),{p:[-.4,1.5,0],r:[0,0,.8],s:[.09,.36,.09],c:.45})],crawler:()=>[U(W(),{p:[0,.38,-.12],s:[.4,.28,.5]}),U(W(),{p:[0,.4,.4],s:[.24,.2,.22],c:.75}),...[.05,-.05,.13,-.13].map((e,t)=>U(W(5),{p:[e,.48+(t>1?.05:0),.58],s:.04,g:1})),...[-.4,0,.32].flatMap((e,t)=>[1,-1].map(n=>U(G(),{p:[n*.52,.3,e],r:[0,0,n*-.6],s:[.5,.07,.07],c:.45,w:(t%2?1:-1)*n}))),U(K(5),{p:[0,.72,-.2],s:[.12,.34,.2],c:.5})],knight:()=>[U(q(.36,.28),{p:[0,.86,0],s:[1,.66,.76]}),U(W(8),{p:[0,1.4,0],s:[.25,.3,.26],c:.85}),U(G(),{p:[0,1.4,.2],s:[.3,.06,.12],g:1}),U(K(4),{p:[0,1.82,-.05],s:[.06,.4,.2],c:.5}),U(W(8),{p:[.44,1.12,0],s:[.2,.18,.22],c:.7}),U(W(8),{p:[-.44,1.12,0],s:[.2,.18,.22],c:.7}),U(G(),{p:[.5,.82,.12],s:[.13,.46,.13],c:.6,w:.8}),U(G(),{p:[.52,1,.56],r:[.5,0,0],s:[.07,.1,1.05],c:1.3,w:.8}),U(G(),{p:[-.5,.82,.24],s:[.42,.62,.08],c:.5,w:-.4}),U(G(),{p:[.16,.26,0],s:[.2,.54,.22],c:.5,w:-1}),U(G(),{p:[-.16,.26,0],s:[.2,.54,.22],c:.5,w:1})],moth:()=>[U(W(8),{p:[0,1.2,0],s:[.17,.2,.36]}),U(W(8),{p:[0,1.26,.36],s:.16,c:.8}),U(W(5),{p:[.08,1.3,.48],s:.05,g:1}),U(W(5),{p:[-.08,1.3,.48],s:.05,g:1}),...[1,-1].flatMap(e=>[U(K(3),{p:[e*.5,1.28,-.02],r:[Math.PI/2,0,e*-1.2],s:[.42,.9,.05],c:.7,w:3*e}),U(K(3),{p:[e*.36,1.18,-.34],r:[Math.PI/2,0,e*-2],s:[.28,.6,.05],c:.5,w:3*e})])],toad:()=>[U(W(),{p:[0,.5,-.05],s:[.56,.42,.52]}),U(W(),{p:[0,.66,.4],s:[.44,.26,.3],c:.85}),U(G(),{p:[0,.56,.66],s:[.6,.05,.08],c:.15}),...[1,-1].flatMap(e=>[U(W(8),{p:[e*.27,.96,.32],s:.16,c:.7}),U(W(6),{p:[e*.27,.99,.45],s:.08,g:1}),U(W(8),{p:[e*.55,.36,-.28],s:[.2,.3,.42],c:.65,w:e*.6}),U(G(),{p:[e*.44,.2,.42],s:[.14,.42,.16],c:.55,w:-e})]),...[[.2,-.1],[-.24,-.2],[0,-.38]].map(([e,t])=>U(W(5),{p:[e,.88,t],s:.1,c:1.4}))],urn:()=>[U(W(12),{p:[0,.72,0],s:[.72,.66,.72]}),U(q(.5,.42,12),{p:[0,1.38,0],s:[1,.28,1],c:.7}),U(f0(.16),{p:[0,1.52,0],r:[Math.PI/2,0,0],s:.5,c:.9}),U(W(8),{p:[0,1.5,0],s:[.4,.16,.4],g:.8}),U(W(6),{p:[.18,.86,.66],s:[.1,.13,.06],g:1}),U(W(6),{p:[-.18,.86,.66],s:[.1,.13,.06],g:1}),U(G(),{p:[0,.6,.7],s:[.34,.08,.06],c:.1}),...[1,-1].flatMap(e=>[U(f0(.2),{p:[e*.78,.98,0],s:.24,c:.6}),U(q(),{p:[e*.34,.12,.1],s:[.13,.28,.13],c:.5,w:e*.5})]),U(W(7),{p:[.2,1.72,.05],s:.17,c:1.3,w:.3}),U(W(7),{p:[-.16,1.68,-.1],s:.14,c:1.3,w:-.3})],slug:()=>[U(W(),{p:[0,.34,.2],s:[.4,.34,.5]}),U(W(),{p:[0,.27,-.4],s:[.32,.25,.5],c:.8,w:.2}),U(K(6),{p:[0,.18,-1],r:[-Math.PI/2,0,0],s:[.2,.5,.15],c:.65,w:-.3}),U(W(),{p:[0,.62,.62],s:[.26,.28,.24]}),...[1,-1].flatMap(e=>[U(q(),{p:[e*.13,.98,.7],r:[.25,0,e*-.25],s:[.04,.42,.04],c:.7}),U(W(6),{p:[e*.18,1.2,.76],s:.08,g:1})]),...[.25,-.1,-.45].map((e,t)=>U(W(6),{p:[0,.62-t*.09,e],s:[.2-t*.03,.13,.14],g:.45}))],priest:()=>[U(K(9),{p:[0,.7,0],s:[.44,1.4,.4]}),U(q(.34,.24,8),{p:[0,1.12,0],s:[1,.3,.8],c:.7}),U(W(),{p:[0,1.46,.02],s:.24,c:1.3}),U(K(4),{p:[0,1.88,0],s:[.24,.62,.14],c:.75}),U(G(),{p:[0,1.86,.13],s:[.05,.34,.04],g:1}),U(G(),{p:[0,1.76,.14],s:[.18,.05,.04],g:1}),U(f0(.07),{p:[0,1.5,-.24],s:.42,g:.9}),U(W(5),{p:[.08,1.48,.23],s:.045,g:1}),U(W(5),{p:[-.08,1.48,.23],s:.045,g:1}),U(q(),{p:[.5,.95,.2],s:[.035,1.9,.035],c:.5}),U(W(7),{p:[.5,1.95,.2],s:.13,g:1}),U(G(),{p:[.36,1.06,.14],r:[-.8,0,.3],s:[.13,.44,.13],c:.8,w:.3}),U(G(),{p:[-.38,1.16,.18],r:[-1.6,0,-.3],s:[.13,.46,.13],c:.8,w:.4})],mask:()=>[U(W(12),{p:[0,1.25,0],s:[.54,.7,.2],c:1.2}),U(K(4),{p:[.3,1.94,0],r:[0,0,-.35],s:[.12,.62,.1],c:.5}),U(K(4),{p:[-.3,1.94,0],r:[0,0,.35],s:[.12,.62,.1],c:.5}),U(W(8),{p:[.21,1.42,.16],r:[0,0,.3],s:[.15,.1,.08],g:1}),U(W(8),{p:[-.21,1.42,.16],r:[0,0,-.3],s:[.15,.1,.08],g:1}),U(W(8),{p:[0,.96,.16],s:[.18,.26,.08],g:.8}),U(K(4),{p:[0,1.22,.24],s:[.07,.24,.1],c:.8}),...[0,1,2,3,4].map(e=>U(K(4),{p:[(e-2)*.17,.46+Math.abs(e-2)*.09,-.06],r:[Math.PI,0,(e-2)*.16],s:[.08,.72,.05],c:.45,w:e%2?.5:-.5}))],archer:()=>[U(q(.22,.16),{p:[0,.98,0],s:[1,.7,.8]}),U(W(8),{p:[0,1.52,.02],s:[.2,.24,.22],c:.9}),U(K(6),{p:[0,1.76,-.1],r:[-.5,0,0],s:[.24,.5,.26],c:.5}),U(W(6),{p:[0,1.54,.22],s:[.13,.05,.05],g:1}),...[1,-1].map(e=>U(G(),{p:[e*.13,.34,0],s:[.12,.7,.14],c:.5,w:e})),U(f0(.05,3.3,12),{p:[-.36,1.1,.42],r:[0,Math.PI/2,0],s:[.8,.8,.8],c:.4}),U(G(),{p:[-.36,1.12,.62],s:[.04,.04,1.1],g:.9}),U(G(),{p:[-.32,1.16,.2],r:[-1.5,0,0],s:[.12,.56,.12],c:.75}),U(G(),{p:[.24,1.16,.14],r:[-1.2,0,.7],s:[.12,.5,.12],c:.75})],mortar:()=>[U(W(),{p:[0,.72,0],s:[.52,.5,.48]}),U(W(8),{p:[0,.98,.44],s:.22,c:.85}),U(W(5),{p:[.09,1.02,.62],s:.05,g:1}),U(W(5),{p:[-.09,1.02,.62],s:.05,g:1}),U(q(.34,.26,10),{p:[0,1.3,-.24],r:[.35,0,0],s:[1,.9,1],c:.35}),U(f0(.16),{p:[0,1.7,-.09],r:[Math.PI/2+.35,0,0],s:.33,c:.6}),U(W(8),{p:[0,1.7,-.09],s:.24,g:.9}),...[1,-1].flatMap(e=>[U(q(),{p:[e*.3,.2,0],s:[.17,.42,.17],c:.5,w:e*.8}),U(W(7),{p:[e*.56,.62,.16],s:[.16,.3,.18],c:.7,w:e*-.6})])],jester:()=>[U(q(.2,.3),{p:[0,.84,0],s:[1,.62,.8]}),U(K(8),{p:[0,.62,0],s:[.38,.3,.34],c:.5}),U(W(9),{p:[0,1.36,.02],s:[.25,.27,.24],c:1.7}),U(W(5),{p:[.1,1.39,.23],s:[.06,.08,.04],g:1}),U(W(5),{p:[-.1,1.39,.23],s:[.06,.08,.04],g:1}),U(G(),{p:[0,1.24,.24],s:[.22,.04,.04],c:.1}),...[1,-1].flatMap(e=>[U(K(5),{p:[e*.34,1.66,0],r:[0,0,e*-1.05],s:[.17,.66,.16],c:e>0?.6:1,w:e*.2}),U(W(6),{p:[e*.64,1.82,0],s:.1,g:.9}),U(G(),{p:[e*.38,.96,.16],r:[-.9,0,e*.5],s:[.1,.54,.1],c:e>0?.6:1,w:e}),U(G(),{p:[e*.13,.26,0],s:[.13,.52,.15],c:e>0?1:.6,w:-e})])]},h0=e=>d0(m0[e]()),g0=(e,t,n,r,i,a=.3,o=.12)=>[1,-1].map(s=>U(K(6),{p:[s*e,t,n],r:[0,0,s*-r],s:[o,i,o],c:a})),_0=(e,t,n=0)=>U(f0(.07),{p:[0,e,n],r:[Math.PI/2,0,0],s:t,g:1}),v0=(e,t,n=.4)=>[1,-1].flatMap(r=>[0,1,2].map(i=>U(K(3),{p:[r*(.7+i*.16)*t,e+.4-i*.3,-.35],r:[.2,0,r*(-1-i*.32)],s:[.2,1.25*t,.06],c:n,w:r*.8}))),y0={charon:()=>[U(q(.42,.42,10),{p:[0,1.72,0],s:[1,.12,1],c:.3}),U(q(.28,.32,10),{p:[0,1.86,0],s:[1,.22,1],c:.3}),U(q(),{p:[.66,.95,.3],s:[.04,2,.04],c:.4}),U(p0(),{p:[.66,1.95,.3],s:[.16,.24,.16],g:1})],minos:()=>[U(W(),{p:[0,.95,.2],s:[.3,.5,.26]}),U(W(),{p:[0,1.5,.28],s:.22}),_0(1.86,.34,.28),...g0(.18,1.7,.28,.4,.4),U(f0(.12,5),{p:[0,.6,-.8],s:.55,c:.6})],cerberus:()=>[1,-1].flatMap(e=>[U(W(),{p:[e*.42,.88,.5],s:[.2,.2,.3]}),U(G(),{p:[e*.5,.78,.8],s:[.18,.12,.3],c:.5}),U(W(6),{p:[e*.52,.95,.72],s:.06,g:1}),U(K(4),{p:[e*.5,1.12,.42],s:[.08,.28,.08],c:.5})]).concat([U(f0(.14),{p:[0,.72,.3],s:.42,g:.6})]),plutus:()=>[...[0,1,2,3,4].map(e=>U(K(4),{p:[Math.cos(e*1.257)*.24,2.04,.36+Math.sin(e*1.257)*.24],s:[.08,.32,.08],g:.8})),U(q(1,1,14),{p:[0,1.05,.62],r:[Math.PI/2,0,0],s:[.42,.1,.42],g:.5})],phlegyas:()=>[...g0(.3,1.75,0,.7,.6,.3),U(q(),{p:[.5,1,.3],r:[.5,0,0],s:[.05,2.4,.05],c:.4}),U(G(),{p:[.5,2,.85],r:[.5,0,0],s:[.4,.7,.07],c:1.2}),U(p0(),{p:[0,.95,.3],s:.14,g:1})],medusa:()=>[U(W(),{p:[0,.95,.2],s:[.28,.5,.24],c:1.2}),U(W(),{p:[0,1.5,.28],s:.23,c:1.3}),...Array.from({length:9},(e,t)=>U(K(5),{p:[Math.cos(t*.7)*.34,1.66+t%3*.1,.2+Math.sin(t*.7)*.3],r:[Math.sin(t*.7)*.9,0,-Math.cos(t*.7)*.9],s:[.06,.5,.06],c:.6,w:t%2?.5:-.5})),U(W(6),{p:[.09,1.54,.49],s:.05,g:1}),U(W(6),{p:[-.09,1.54,.49],s:.05,g:1})],minotaur:()=>[...g0(.62,2,.34,.5,.9,1.5,.13),U(q(),{p:[.95,.9,.5],r:[1.1,0,0],s:[.06,1.9,.06],c:.3}),U(q(1,1,5),{p:[.95,1.3,1.3],r:[0,0,Math.PI/2],s:[.46,.08,.46],c:1.4})],geryon:()=>[...v0(1.3,1),U(W(),{p:[0,1.36,.5],s:[.2,.26,.1],c:2}),U(K(6),{p:[0,1,-.9],r:[-1.9,0,0],s:[.12,1.2,.12],c:.6}),U(p0(),{p:[0,1.4,-1.4],s:.14,g:1})],lucifer:()=>[...v0(1.2,1.35,.7),...v0(.8,1,.4),_0(1.95,.42),...g0(.24,1.8,0,.35,.6,1.4),U(p0(),{p:[0,.98,.32],s:[.14,.26,.1],g:1})]},b0=(e,t)=>{let n=d0([...m0[t](),...y0[e]?.()??[]]),r=t===`brute`?2:2.5;return n.scale(r,r,r),n},x0=()=>d0([U(W(7),{p:[0,.14,0],s:[.18,.16,.2],c:1.8}),U(W(5),{p:[.07,.15,.17],s:.045,c:.1}),U(W(5),{p:[-.07,.15,.17],s:.045,c:.1}),U(q(),{p:[.4,.05,.1],r:[Math.PI/2,0,.7],s:[.04,.5,.04],c:1.7}),U(p0(),{p:[-.42,.1,-.2],s:[.2,.13,.17],c:.9})]),S0=()=>d0([U(new ru(1),{p:[0,.35,0],s:[.85,.6,.8],c:`#5a5468`}),U(p0(),{p:[.35,.85,.2],s:[.2,.42,.2],c:`#ffb070`,g:.7}),U(p0(),{p:[-.3,.8,-.1],r:[0,0,.4],s:[.18,.36,.18],c:`#ffb070`,g:.7}),U(p0(),{p:[0,.7,.55],r:[.5,0,0],s:[.16,.3,.16],c:`#ffb070`,g:.7})]),C0=()=>d0([U(G(),{p:[0,.32,0],s:[1.05,.55,.7],c:`#5a2f3c`}),U(q(.5,.5,10),{p:[0,.6,0],r:[0,0,Math.PI/2],s:[.7,1.06,.7],c:`#7a3f48`}),U(G(),{p:[0,.55,.38],s:[.22,.26,.08],c:`#ffd060`,g:.8}),...[.42,-.42].map(e=>U(G(),{p:[e,.42,0],s:[.1,.8,.78],c:`#ffc23d`}))]),w0={damage:[0,5.6,0],rate:[0,2.7,1.95],range:[0,8.2,0],multishot:[2.4,5.3,.1],crit:[0,7.6,.6],tesla:[1.4,1.9,2.4],hp:[0,1.9,1.2],regen:[-1.9,3.5,.8],armor:[.9,3.1,1.4],thorns:[0,.6,3],frost:[0,.2,6.5],tithe:[-3.4,.6,3],cinder:[3.4,.6,3],smelter:[-4.2,1.4,-1.6],supply:[4.2,1.6,-1.6]},T0=e=>{if(!e)return[0,5.6,0];let t=.05+(e-1)*1.047;return[Math.cos(t)*2.4,5.3,Math.sin(t)*2.4]},E0=e=>{let t=1.047+e*1.047;return[Math.cos(t)*2.75,1.05,Math.sin(t)*2.75]},ev=(e=()=>0)=>{let t=[],n=(e,t,n,r=0)=>{for(let i=0;i<e;i++){let a=r+i/e*6.283;n(Math.cos(a)*t,Math.sin(a)*t,Math.PI/2-a,i)}},r=e(`damage`,6),i=e(`hp`,5),a=[`#ffc860`,`#ffd070`,`#ffda80`,`#ffe496`,`#ffedb0`,`#fff4cc`,`#ffffff`][r],o=1+r*.07;t.push(U(q(2.3,2.8,8),{p:[0,.5,0],c:`#3c3658`}),U(q(1.35,1.8,8),{p:[0,2.6,0],s:[1,3.4,1],c:`#574b7c`}),U(q(1.9,1.4,8),{p:[0,4.5,0],s:[1,.5,1],c:`#3c3658`}),U(q(.9,.9,8),{p:[0,5.5,0],s:[o,1.5,o],c:a,g:.75}),U(K(8),{p:[0,6.9,0],s:[1.5*o,1.4,1.5*o],c:`#8a2438`})),n(8,1,(e,n,r,i)=>t.push(U(K(4),{p:[e*1.8,5,n*1.8],s:[.16,.9,.16],c:`#241d3c`}),U(G(),{p:[e*.98*o,5.5,n*.98*o],s:[.12,1.5,.12],c:`#241d3c`}),U(G(),{p:[e*1.62,2+i%3*.6,n*1.62],r:[0,r,0],s:[.25,.6,.06],c:`#ff4f9a`,g:.8}))),r&&n(r*2,1.25*o,(e,n,i,a)=>t.push(U(K(5),{p:[e,5.1+a%2*.12,n],s:[.15,.45+r*.09,.15],c:a%2?`#ff5a10`:`#ff9a20`,g:.45})),.2);let s=e(`range`,4);if(s){t.push(U(q(.07,.1,6),{p:[0,7.6+s*.25,0],s:[1,1+s*.5,1],c:`#c8923c`}));for(let e=0;e<s;e++)t.push(U(f0(.16,6.283,12),{p:[0,7.9+e*.45,0],r:[1.2,.4*e,0],s:.44-e*.05,c:`#c8923c`}),U(W(7),{p:[0,7.9+e*.45,0],s:.2,c:`#20c8b0`,g:.5}))}for(let n=1;n<=e(`multishot`,6);n++){let[e,r,i]=T0(n),a=Math.atan2(e,i);t.push(U(G(),{p:[e*.78,4.75,i*.78],r:[0,a,0],s:[.12,.12,1.3],c:`#241d3c`}),U(q(.26,.2,6),{p:[e,r-.45,i],s:[1,.14,1],c:`#c8923c`}),U(W(8),{p:[e,r,i],s:[.3,.38,.3],c:`#ffb040`,g:.55}),U(K(6),{p:[e,r+.5,i],s:[.34,.28,.34],c:`#8a2438`}))}let c=e(`crit`,4);c&&n(c*2,.95,(e,n)=>t.push(U(p0(),{p:[e,7.05,n],s:[.2,.3,.2],c:`#ffd820`,g:.7})),Math.PI/2);for(let n=0;n<e(`tesla`,6);n++){let[e,r,i]=E0(n),a=Math.atan2(e,i),o=Math.cos(a),s=-Math.sin(a);t.push(U(W(7),{p:[e,r+.3,i],r:[0,a,0],s:[.3,.36,.36],c:`#6b6590`}),U(W(7),{p:[e*1.08,r+.72,i*1.08],s:.24,c:`#7d76a6`}),...[-1,1].map(t=>U(K(4),{p:[e+o*t*.42,r+.65,i+s*t*.42],r:[0,a,0],s:[.3,.8,.08],c:`#4a4570`})),U(q(.05,.05,5),{p:[e,r+1.2,i],s:[1,.7,1],c:`#c8923c`}),U(W(8),{p:[e,r+1.62,i],s:.21,c:`#3aa0ff`,g:.55}))}if(i){n(8,2.05,(e,n,r)=>t.push(U(G(),{p:[e,.9+i*.17,n],r:[0,r,0],s:[.42,.9+i*.34,.75],c:`#2b2644`})),.39);for(let e=0;e<i;e++)t.push(U(q(1.86-e*.09,1.92-e*.09,8),{p:[0,1.35+e*.62,0],s:[1,.16,1],c:`#2b2644`}))}e(`regen`,4)&&(t.push(U(f0(.05,6.283,20),{p:[0,3.35,0],r:[Math.PI/2,0,0],s:[2,2,1.6],c:`#a8743c`})),n(6,1.95,(e,n)=>t.push(U(G(),{p:[e,2.1,n],s:[.08,2.5,.08],c:`#7a5430`})),.1));let l=e(`armor`,24);for(let e=0;e<l;e++){let n=Math.floor(e/8),r=e*3%8/8*6.283+1.57,i=1.6+n*.95,a=1.84-n*.12;t.push(U(G(),{p:[Math.cos(r)*a,i,Math.sin(r)*a],r:[0,Math.PI/2-r,0],s:[.95,.72,.12],c:`#8d9bb8`}),U(G(),{p:[Math.cos(r)*(a+.07),i+.22,Math.sin(r)*(a+.07)],r:[0,Math.PI/2-r,0],s:[.6,.09,.09],c:`#d3dcf0`}))}let u=e(`thorns`,4);u&&n(8+u*3,2.95,(e,n,r)=>t.push(U(K(5),{p:[e,.42,n],r:[1.35,r,0],s:[.14,.7+u*.18,.14],c:`#e6dcf0`})));let d=e(`frost`,5);d&&n(d*5,1,(e,n,r,i)=>{let a=5.2+i*7%5*.75;t.push(U(p0(),{p:[e*a,.18,n*a],r:[.3,r,.2],s:[.16,.42+i%3*.16,.16],c:`#a8ecff`,g:.5}))});let f=e(`tithe`,4),[p,,m]=w0.tithe;f&&(t.push(U(G(),{p:[p,.32,m],r:[0,.6,0],s:[1.1,.6,.75],c:`#5a2f3c`}),U(G(),{p:[p,.66,m],r:[0,.6,0],s:[1.16,.1,.8],c:`#c8923c`}),U(W(8),{p:[p,.72,m],s:[.45,.14+f*.09,.32],c:`#ffb020`,g:.3})),n(f*3,.95,(e,n,r,i)=>t.push(U(q(.17,.17,8),{p:[p+e,.05+i%3*.05,m+n],s:[1,.1+i%3*.1,1],c:`#ffb020`,g:.25}))));let h=e(`cinder`,4),[g,,_]=w0.cinder;h&&(t.push(U(q(.75,.5,8),{p:[g,.3,_],s:[1,.5,1],c:`#3a3550`}),U(W(8),{p:[g,.52,_],s:[.6,.12+h*.08,.6],c:`#ff4a10`,g:.5})),n(4+h*2,.74,(e,n,r)=>t.push(U(K(4),{p:[g+e,.72,_+n],r:[-.35,r,0],s:[.09,.5,.09],c:`#9a94b8`}))));let v=e(`smelter`,4),[y,,b]=w0.smelter;if(v){t.push(U(G(),{p:[y,.7,b],r:[0,.5,0],s:[1.5,1.4,1.3],c:`#4a3a48`}),U(W(8),{p:[y+.38,.6,b+.62],s:[.4,.4,.14],c:`#ff6a10`,g:.5}));for(let e=0;e<v;e++)t.push(U(q(.17,.22,7),{p:[y-.45+e%2*.75,1.9+e*.12,b-.35+Math.floor(e/2)*.6],s:[1,1.2+e*.2,1],c:`#2b2644`}))}let x=e(`supply`,4),[S,,C]=w0.supply;if(x){t.push(U(q(.12,.16,6),{p:[S,1.3,C],s:[1,2.6,1],c:`#7a5430`}),U(G(),{p:[S-.5,2.55,C+.3],r:[0,.5,0],s:[1.7,.14,.14],c:`#7a5430`}));for(let e=0;e<x;e++)t.push(U(G(),{p:[S+.7-e%2*.75,.3+Math.floor(e/2)*.58,C+.75],r:[0,.2*e,0],s:.56,c:`#a8743c`}),U(G(),{p:[S+.7-e%2*.75,.3+Math.floor(e/2)*.58,C+.75],r:[0,.2*e,0],s:[.6,.12,.6],c:`#3fe0c8`,g:.8}))}return d0(t)};function tv(e,t,n){let r=e.look,i=r.bulk,a=new xa,o=new xa;a.add(o);let s=(e,r,i=o)=>{let a=new xa,s=d0(e),c=new il(s,t);return c.castShadow=!0,a.add(c,new il(s,n)),a.position.set(...r),i.add(a),a},c=e=>s([U(q(.13,.1),{p:[0,-.22,0],s:[i,.46,i],c:r.cloth}),U(G(),{p:[0,-.52,.05],s:[.22*i,.22,.36],c:r.trim})],[e*.15*i,.64,0],a),l=[c(1),c(-1)],u=[`calix`,`ossian`,`volt`,`ember`,`isaura`,`carmine`].includes(e.id);s([U(q(.3,.22),{p:[0,.96,0],s:[i,.56,.8*i],c:r.cloth}),U(q(.24,.27),{p:[0,.7,0],s:[i,.12,.85*i],c:r.trim}),U(p0(),{p:[0,1.04,.24*i],s:[.08,.12,.05],c:r.glow,g:.9}),...[1,-1].map(e=>U(W(8),{p:[e*.35*i,1.18,0],s:[.17*i,.14*i,.18*i],c:r.trim})),...u?[U(K(8),{p:[0,.48,0],s:[.46*i,.62,.42*i],c:r.cloth})]:[U(G(),{p:[0,.52,.2*i],s:[.2,.36,.04],c:r.trim})]],[0,0,0]);let d=[U(W(12),{s:[.27,.29,.27],c:r.skin})],f=(e,t)=>d.push(U(e,{c:r.hair,...t}));switch(r.hairStyle!==`visor`&&d.push(...[1,-1].map(e=>U(W(6),{p:[e*.1,0,.25],s:[.05,.075,.03],c:r.glow,g:.8}))),r.hairStyle){case`long`:f(W(10),{p:[0,.08,-.05],s:[.31,.29,.3]}),f(K(6),{p:[0,-.32,-.3],r:[Math.PI+.35,0,0],s:[.24,1.15,.13]}),f(K(4),{p:[.2,0,.18],r:[Math.PI,0,.1],s:[.07,.5,.07]}),f(K(4),{p:[-.2,0,.18],r:[Math.PI,0,-.1],s:[.07,.5,.07]});break;case`spikes`:f(W(10),{p:[0,.09,-.05],s:[.3,.27,.29]});for(let e=0;e<9;e++){let t=e*.72+.4;f(K(4),{p:[Math.cos(t)*.23,.25,-.06+Math.sin(t)*.2],r:[+Math.sin(t),0,+-Math.cos(t)],s:[.1,.52,.1]})}break;case`mohawk`:for(let e=0;e<5;e++)f(K(4),{p:[0,.36-Math.abs(e-1.5)*.05,.2-e*.12],r:[-.3*(e-1),0,0],s:[.07,.42,.13]});f(K(5),{p:[0,-.26,.17],r:[Math.PI,0,0],s:[.15,.3,.1]});break;case`hood`:d.push(U(W(10),{p:[0,.05,-.07],s:[.35,.36,.33],c:r.cloth}),U(K(6),{p:[0,.3,-.24],r:[-1,0,0],s:[.22,.5,.2],c:r.cloth}));break;case`bob`:f(W(10),{p:[0,.03,-.05],s:[.34,.33,.32]}),f(G(),{p:[0,.16,.23],s:[.42,.1,.1]}),f(K(5),{p:[.33,.12,-.1],r:[0,0,-1.2],s:[.06,.42,.1],c:r.trim});break;case`hat`:f(W(10),{p:[0,0,-.07],s:[.31,.32,.3]}),d.push(U(q(1,1,14),{p:[0,.2,0],s:[.58,.05,.52],c:r.cloth}),U(q(.2,.27,10),{p:[0,.36,0],s:[1,.3,1],c:r.cloth}),U(q(.275,.275,10),{p:[0,.26,0],s:[1,.06,1],c:r.glow,g:.6})),f(K(5),{p:[0,-.24,-.25],r:[Math.PI+.2,0,0],s:[.17,.6,.1]});break;case`halo`:d.push(U(W(10),{p:[0,.03,-.08],s:[.33,.35,.3],c:r.cloth}),U(K(6),{p:[0,-.3,-.24],r:[Math.PI,0,0],s:[.3,.6,.12],c:r.cloth}),U(f0(.09,6.283,20),{p:[0,.22,-.32],s:.42,c:r.glow,g:.9}));break;case`visor`:d.push(U(G(),{p:[0,.03,0],s:[.56,.5,.5],c:r.skin}),U(G(),{p:[0,.05,.25],s:[.46,.13,.06],c:r.glow,g:1}),...[1,-1].map(e=>U(K(4),{p:[e*.32,.4,-.05],r:[0,0,e*-.3],s:[.06,.5,.08],c:r.trim})));break;case`mane`:f(W(10),{p:[0,.06,-.08],s:[.34,.32,.32]});for(let e=0;e<7;e++)f(K(4),{p:[(e-3)*.11,-.12-e%2*.12,-.28],r:[Math.PI+.5,0,(e-3)*.12],s:[.1,.6,.1]});d.push(...[1,-1].map(e=>U(K(4),{p:[e*.2,.42,-.02],r:[0,0,e*-.2],s:[.1,.3,.07],c:r.hair})));break;case`lamp`:f(W(10),{p:[0,.02,-.07],s:[.31,.3,.3]}),f(K(6),{p:[0,-.3,.16],r:[Math.PI,0,0],s:[.21,.46,.14]}),d.push(U(W(10),{p:[0,.14,-.02],s:[.36,.28,.36],c:r.trim}),U(q(1,1,14),{p:[0,.12,.05],s:[.44,.05,.46],c:r.trim}),U(q(.12,.15,8),{p:[0,.27,.32],r:[Math.PI/2,0,0],s:[1,.16,1],c:r.cloth}),U(W(8),{p:[0,.27,.41],s:[.12,.12,.06],c:r.glow,g:1}));break;case`crown`:f(W(10),{p:[0,.07,-.05],s:[.32,.29,.31]}),f(K(6),{p:[0,-.42,-.24],r:[Math.PI+.12,0,0],s:[.34,1.25,.14]});for(let e=0;e<7;e++){let t=(e-3)*.42;d.push(U(K(4),{p:[Math.sin(t)*.29,.36+Math.cos(t*1.4)*.12,Math.cos(t)*.12-.06],r:[0,0,-Math.sin(t)*.7],s:[.065,.36+Math.cos(t*1.4)*.26,.065],c:r.glow,g:.7}))}break;case`tophat`:f(W(10),{p:[0,0,-.06],s:[.32,.31,.31]}),f(K(4),{p:[.2,-.13,.2],r:[Math.PI,0,-.5],s:[.07,.3,.07]}),f(K(4),{p:[-.2,-.13,.2],r:[Math.PI,0,.5],s:[.07,.3,.07]}),d.push(U(q(1,1,14),{p:[.03,.22,0],r:[0,0,-.14],s:[.42,.05,.42],c:r.cloth}),U(q(.31,.25,12),{p:[.09,.53,0],r:[0,0,-.14],s:[1,.6,1],c:r.cloth}),U(q(.268,.262,12),{p:[.05,.3,0],r:[0,0,-.14],s:[1,.1,1],c:r.trim}),U(f0(.2),{p:[.1,0,.26],s:.1,c:r.trim}),U(f0(.22),{p:[.1,.5,.29],r:[0,0,0],s:.13,c:r.glow,g:.8}));break;case`twin`:f(W(10),{p:[0,.08,-.05],s:[.32,.29,.31]}),f(G(),{p:[0,.17,.22],s:[.4,.1,.1]});for(let e of[1,-1]){f(W(8),{p:[e*.32,.18,-.06],s:.14});for(let t=0;t<4;t++)f(K(6),{p:[e*(.4+t*.035),.02-t*.2,-.08],r:[Math.PI,0,e*.16],s:[.15-t*.022,.32,.15-t*.022]});d.push(U(p0(),{p:[e*.32,.29,.02],s:[.09,.09,.06],c:r.glow,g:.7}))}break;default:f(W(10),{p:[0,.06,-.05],s:.3}),f(K(5),{p:[0,-.3,-.24],r:[Math.PI+.25,0,0],s:[.26,.8,.12]}),d.push(...g0(.24,.32,0,.6,.4))}let p=s(d,[0,1.52,.02]),m=[U(q(.09,.08),{p:[0,-.2,0],s:[i,.42,i],c:r.cloth}),U(W(7),{p:[0,-.43,.02],s:.1*i,c:r.skin})],h=[],g=[],_=r.trim,v=r.glow;switch(r.weapon){case`katana`:h.push(U(G(),{p:[0,-.42,.95],s:[.05,.1,1.5],c:`#f4f0ff`}),U(G(),{p:[0,-.47,.95],s:[.03,.05,1.5],c:v,g:.9}),U(q(1,1,8),{p:[0,-.42,.18],r:[Math.PI/2,0,0],s:[.12,.05,.12],c:_}));break;case`flail`:h.push(U(q(),{p:[0,-.42,.35],r:[Math.PI/2,0,0],s:[.05,.8,.05],c:`#5a4030`}),U(new iu(1),{p:[0,-.6,1],s:.27,c:_}),...[0,1,2,3].map(e=>U(K(4),{p:[Math.cos(e*1.57)*.3,-.6+Math.sin(e*1.57)*.3,1],r:[0,0,e*1.57-1.57],s:[.07,.2,.07],c:v,g:.5})));break;case`censer`:h.push(U(q(),{p:[0,-.42,.3],s:[.04,1.5,.04],c:_}),U(p0(),{p:[0,.48,.3],s:[.2,.28,.2],c:v,g:.9}),U(f0(.1),{p:[0,.48,.3],s:.3,c:_}));break;case`pistols`:for(let e of[h,g])e.push(U(G(),{p:[0,-.4,.3],s:[.09,.13,.55],c:`#c8ccd8`}),U(G(),{p:[0,-.36,.56],s:[.05,.05,.12],c:v,g:1}));break;case`bow`:g.push(U(f0(.05,3.4,14),{p:[0,-.4,.1],r:[0,-Math.PI/2,0],s:[.8,.8,.8],c:_}),U(G(),{p:[0,.42,.1],s:[.05,.12,.05],c:v,g:1}));break;case`orb`:h.push(U(W(8),{p:[0,-.35,.4],s:.22,c:v,g:1}),U(f0(.08),{p:[0,-.35,.4],r:[1.2,.3,0],s:.34,c:_}));break;case`staff`:h.push(U(q(),{p:[0,-.3,.25],s:[.045,1.9,.045],c:`#4a4a6a`}),U(f0(.1,4.6),{p:[0,.78,.25],s:.24,c:_}),U(p0(),{p:[0,.78,.25],s:.13,c:v,g:1}));break;case`scythe`:h.push(U(q(),{p:[0,-.2,.25],s:[.045,2.1,.045],c:`#3a2c48`}),U(f0(.07,1.9,10),{p:[0,.2,.55],r:[0,Math.PI/2,0],s:[.8,.7,1.4],c:v,g:.6}));break;case`claws`:for(let e of[h,g])for(let t=-1;t<2;t++)e.push(U(K(4),{p:[t*.08,-.45,.32],r:[Math.PI/2,0,0],s:[.04,.55,.04],c:v,g:.7}));break;case`shovel`:h.push(U(q(),{p:[0,-.15,.28],s:[.05,1.9,.05],c:`#7a5030`}),U(G(),{p:[0,-1.08,.28],s:[.26,.06,.06],c:_}),U(G(),{p:[0,.95,.28],s:[.36,.42,.06],c:`#aab0bc`}),U(K(4),{p:[0,1.28,.28],s:[.25,.28,.05],c:`#aab0bc`}),U(G(),{p:[0,1,.32],s:[.05,.42,.04],c:v,g:.8}));break;case`fans`:for(let e of[h,g])for(let t=-2;t<3;t++)e.push(U(K(4),{p:[Math.sin(t*.42)*.36,-.42+Math.cos(t*.42)*.36,.2],r:[0,0,-t*.42],s:[.12,.62,.03],c:t%2?_:v,g:t%2?0:.6}));break;case`key`:h.push(U(q(),{p:[0,-.62,.28],s:[.06,1.25,.06],c:_}),...[1,-1].map(e=>U(f0(.24),{p:[e*.16,.12,.28],s:.17,c:v,g:.35})),U(G(),{p:[.13,-1.14,.28],s:[.24,.09,.07],c:_}),U(G(),{p:[.1,-.96,.28],s:[.18,.08,.07],c:_}));break;case`rapier`:h.push(U(K(4),{p:[0,-.42,1],r:[Math.PI/2,0,0],s:[.045,1.55,.045],c:`#ffe8ec`}),U(f0(.14),{p:[0,-.42,.24],s:.15,c:_}),U(W(6),{p:[0,-.42,.24],s:.07,c:v,g:1})),g.push(U(K(8),{p:[0,-.32,.18],r:[Math.PI,0,0],s:[.12,.2,.12],c:v,g:.6}),U(q(),{p:[0,-.48,.18],s:[.025,.16,.025],c:_}));break;case`greatsword`:h.push(U(G(),{p:[0,.75,.3],s:[.3,1.7,.07],c:`#2a2434`}),U(K(4),{p:[0,1.75,.3],s:[.21,.36,.05],c:`#2a2434`}),U(G(),{p:[0,.75,.3],s:[.08,1.5,.1],c:v,g:.9}),U(G(),{p:[0,-.12,.3],s:[.66,.1,.12],c:_}),U(q(),{p:[0,-.4,.3],s:[.05,.5,.05],c:_}));break;case`cannon`:h.push(U(q(.17,.2,8),{p:[0,-.4,.4],r:[Math.PI/2,0,0],s:[1,.9,1],c:`#59617c`}),U(f0(.2),{p:[0,-.4,.86],s:.15,c:v,g:1}))}let y=[s([...m,...h],[.38*i,1.18,0]),s([...m,...g],[-.38*i,1.18,0])],b=null;return r.cape>0&&(b=s([U(K(5),{p:[0,-.5*r.cape-.1,-.05],s:[.46*i,.75+r.cape*.55,.09],c:r.cloth}),U(G(),{p:[0,-.95*r.cape-.18,-.07],s:[.8*i,.05,.06],c:r.glow,g:.5})],[0,1.26,-.2])),a.scale.setScalar(1.32*r.height),{root:a,legs:l,arms:y,cape:b,body:o,head:p}}var nv=(()=>{let e=new ol(new Uint8Array([70,70,150,255]),4,1,ot);return e.minFilter=e.magFilter=le,e.needsUpdate=!0,e})(),rv={uTime:{value:0},uGlow:{value:new V(`#7f9cff`)},uRim:{value:new V(`#ff4f9a`)}},iv=`
attribute float aGlow; attribute float aSwing; attribute vec3 aOut;
#ifdef USE_INSTANCING
attribute vec3 aInst;
#endif
uniform float uTime; varying float vGlow; varying float vFlash; varying float vCold;`,av=`
vGlow = aGlow; vFlash = 0.0; vCold = 0.0;
#ifdef USE_INSTANCING
 #ifdef CROWD
  float ph = aInst.x; transformed.z += sin(uTime * 9.0 + ph) * aSwing * 0.2 * step(abs(aSwing), 2.0); transformed.y += abs(sin(uTime * 9.0 + ph)) * 0.09 + (abs(aSwing) > 2.0 ? sin(uTime * 17.0 + ph) * abs(position.x) * 0.7 : 0.0);
 #endif
 vFlash = aInst.y; vCold = aInst.z;
#endif`;function ov(e={}){let t=new vu({vertexColors:!0,gradientMap:nv});e.crowd&&(t.defines={...t.defines,CROWD:1}),t.onBeforeCompile=t=>{t.uniforms.uTime=rv.uTime,t.uniforms.uGlow=e.glow??rv.uGlow,t.uniforms.uRim=rv.uRim,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>`+iv).replace(`#include <begin_vertex>`,`#include <begin_vertex>`+av),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uGlow; uniform vec3 uRim; varying float vGlow; varying float vFlash; varying float vCold;`).replace(`#include <emissivemap_fragment>`,`vec3 gc = ${e.glowFromColor?`diffuseColor.rgb`:`uGlow`}; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.45,0.8,1.0), vCold * 0.55); float rim = smoothstep(0.62, 0.7, 1.0 - max(dot(normalize(vViewPosition), normal), 0.0)); totalEmissiveRadiance += gc * vGlow * 0.95 + uRim * rim * 0.32 * (1.0 - vGlow) + vec3(1.0, 0.95, 0.9) * vFlash * 0.6;`)};{let e=t.onBeforeCompile;t.onBeforeCompile=(n,r)=>{e.call(t,n,r),n.fragmentShader=n.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight = mix(min(outgoingLight, vec3(0.8)), outgoingLight, step(0.5, vGlow));
#include <opaque_fragment>`)}}return t.customProgramCacheKey=()=>`toon${+!!e.crowd}${+!!e.glowFromColor}`,t}function sv(e=.045,t=!1){let n=new pc({color:`#0a0514`,side:1});return t&&(n.defines={...n.defines,CROWD:1}),n.onBeforeCompile=t=>{t.uniforms.uTime=rv.uTime,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>`+iv).replace(`#include <begin_vertex>`,`#include <begin_vertex>${av}
 transformed += aOut * ${e.toFixed(3)};`)},n.customProgramCacheKey=()=>`ink${e}${+!!t}`,n}var cv=`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ return vn(p)*0.55 + vn(p*2.1+7.0)*0.3 + vn(p*4.3+3.0)*0.15; }`,lv=[`veil`,`wind`,`sludge`,`conveyor`,`fury`,`embers`,`blood`,`portal`,`ice`],uv={uniforms:{tDiffuse:{value:null},uTime:rv.uTime,uTape:{value:1},uHurt:{value:0},uDim:{value:1}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uTape, uHurt, uDim; varying vec2 vUv; float h(vec2 p){ return fract(sin(dot(p, vec2(12.98,78.23)))*43758.5); }
  void main(){ vec2 q = vUv - 0.5; float d = dot(q,q); vec2 o = q*d*0.012*uTape; vec3 c = vec3(texture2D(tDiffuse, vUv+o).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv-o).b);
  c *= 1.0 - d*0.85; c += (h(gl_FragCoord.xy + fract(uTime)*91.0)-0.5)*0.035*uTape; c *= 1.0 - 0.035*uTape*step(0.5, fract(gl_FragCoord.y*0.25)); c = mix(c, vec3(0.9,0.05,0.2), uHurt*smoothstep(0.1,0.5,d)); gl_FragColor = vec4(c*uDim, 1.0); }`},dv=new vi,fv=new Cr,pv=new z,mv=new z,hv=new ta,gv=new V,_v=new z(0,1,0),vv=34,yv=[`#3fe0c8`,`#ffc23d`,`#ff4a6e`,`#c08aff`,`#fff2a0`,`#ffc23d`,`#6fa8ff`,`#ff9a5c`,`#8ae8ff`],bv=(e,t,n)=>{let r=t-e;return r=Math.atan2(Math.sin(r),Math.cos(r)),e+r*n},xv=class{mesh;ink;inst;n=0;max;constructor(e,t,n,r,i,a=!0){this.max=r;let o=t.clone();this.inst=new sl(new Float32Array(r*3),3),this.inst.setUsage(or),o.setAttribute(`aInst`,this.inst),this.mesh=new hl(o,n,r),this.mesh.setColorAt(0,gv.set(`#fff`)),this.mesh.instanceMatrix.setUsage(or),this.mesh.frustumCulled=!1,this.mesh.castShadow=a,this.mesh.count=0,e.add(this.mesh),this.ink=i?new hl(o,i,r):null,this.ink&&(this.ink.instanceMatrix=this.mesh.instanceMatrix,this.ink.frustumCulled=!1,e.add(this.ink))}add(e,t,n,r,i,a,o=0,s=0,c=0,l=0){this.n>=this.max||(fv.setFromEuler(hv.set(l,r,0,`YXZ`)),this.mesh.setMatrixAt(this.n,dv.compose(pv.set(e,t,n),fv,mv.setScalar(i))),this.mesh.setColorAt(this.n,a),this.inst.setXYZ(this.n++,o,s,c))}flush(){this.mesh.count=this.n,this.mesh.visible=this.n>0,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0,this.inst.needsUpdate=!0,this.ink&&(this.ink.count=this.n,this.ink.visible=this.n>0),this.n=0}dispose(e){e.remove(this.mesh),this.ink&&e.remove(this.ink),this.mesh.geometry.dispose(),this.mesh.dispose()}},Sv=`#ffffff`,Cv=class{gl;scene=new ro;cam=new ef(30,1,1,160);composer;bloom;final;canvas;over;quality=1;shakeOn=!0;numbers=!0;sun;sky;lantern;pool=[];ground=null;tileTex=null;map=null;crowds=new Map;bosses=new Map;props=[];decor;ores;chests;idol;wolves;bones;bolts;moons;foes;gems;coins;boxes;bits;decals;dN=0;dCol;dDat;live=[];sparks=[];pops=[];rigs=new Map;heroMat=ov({glowFromColor:!0});heroInk=sv(.03);crowdMat=ov({crowd:!0});crowdInk=sv(.045,!0);wallMat=ov();wallInk=sv(.05);ghostMat=ov({crowd:!0,glowFromColor:!0});tower;crank;built=``;crankN=-1;tInk=sv(.08);cInk=sv(.04);cold=0;focus=``;close=!1;preview=``;inset={right:0,bottom:0};eye=[0,32,27,0,1,1,38];snap=!0;reach=13;region=[1e9,1e9];shake=0;look=new z;mode=`game`;colors=new Map;t=0;hurt=0;w=1;h=1;wallC=new V;fps=60;constructor(e,t){this.canvas=e,this.over=t.getContext(`2d`),this.gl=new b1({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=1,this.gl.toneMapping=7,this.gl.toneMappingExposure=1.12;let n=this.scene;this.sky=new hd(`#b8b0ff`,`#40204a`,1.5),this.sun=new of(`#cfd4ff`,2.1),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let r=this.sun.shadow.camera;r.left=r.bottom=-28,r.right=r.top=28,r.near=1,r.far=80,this.sun.shadow.bias=-.002,this.sun.shadow.normalBias=.05,this.lantern=new nf(`#ffd9a0`,16,17,1.5),n.add(this.sky,this.sun,this.sun.target,this.lantern);for(let e=0;e<5;e++){let e=new nf(`#fff`,0,17,1.6);n.add(e),this.pool.push({l:e,t:1,d:1,p:0})}let i=new au(1),a=e=>{let t=e.attributes.position.count;return e.setAttribute(`color`,new ds(new Float32Array(t*3).fill(1),3)),e.setAttribute(`aGlow`,new ds(new Float32Array(t).fill(.75),1)),e.setAttribute(`aSwing`,new ds(new Float32Array(t),1)),e.setAttribute(`aOut`,e.attributes.normal.clone()),e},o=ov({glowFromColor:!0}),s=sv(.06),c=(e,t,r,i=null,a=!1)=>new xv(n,e,t,r,i,a);this.decor=c(x0(),this.wallMat,500,null),this.ores=c(S0(),o,40,this.wallInk,!0),this.chests=c(C0(),o,40,this.wallInk,!0),this.idol=c(d0([U(q(.3,.42,6),{p:[0,.3,0],s:[1,.6,1],c:.5}),U(W(8),{p:[0,.86,0],s:.32}),U(q(1,1,6),{p:[0,.86,.4],r:[Math.PI/2,0,0],s:[.08,.5,.08],c:.4}),U(W(6),{p:[0,.98,.26],s:.08,g:1}),_0(1.3,.24)]),this.ghostMat,30,this.crowdInk,!0),this.wolves=c(h0(`hound`),this.ghostMat,160,this.crowdInk),this.bones=c(h0(`imp`),this.ghostMat,160,this.crowdInk),this.bolts=c(a(i.clone().scale(.6,.6,1.9)),o,700),this.moons=c(a(new cu(1,.28,5,12,3.6).rotateX(Math.PI/2)),o,160,s),this.foes=c(a(new su(1,14,10)),o,500,sv(.28)),this.gems=c(a(i.clone().scale(.7,1.1,.7)),o,480,s),this.coins=c(a(new eu(1,1,.3,10).rotateX(Math.PI/2)),o,160,s),this.boxes=c(C0(),o,40,this.wallInk,!0),this.bits=c(a(i.clone()),o,900);let l=new ou(1,1);this.dCol=new sl(new Float32Array(1260),3),this.dDat=new sl(new Float32Array(1680),4),l.setAttribute(`aCol`,this.dCol),l.setAttribute(`aDat`,this.dDat),this.decals=new hl(l,new gu({transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,side:2,uniforms:{uTime:rv.uTime},vertexShader:`attribute vec3 aCol; attribute vec4 aDat; varying vec2 vP; varying vec3 vC; varying vec4 vD; void main(){ vP = position.xy*2.0; vC = aCol; vD = aDat; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position,1.0); }`,fragmentShader:`uniform float uTime; varying vec2 vP; varying vec3 vC; varying vec4 vD;${cv}
    void main(){ float r = length(vP), a = atan(vP.y, vP.x), p = vD.y, k = 0.0; vec3 c = vC; int ty = int(vD.x + 0.5);
      if (ty == 0) { if (r > 1.0) discard; float f = fbm(vP*3.0 + vec2(uTime*0.5, vD.w)); k = (0.16 + 0.22*step(0.5, f) + 0.7*smoothstep(0.07,0.0,abs(r-0.94)))*p; }
      else if (ty == 1) { if (r > 1.0) discard; k = 0.75*smoothstep(0.05,0.0,abs(r-0.96)) + 0.36*step(r, p) + 0.1; }
      else if (ty == 2) { float e = 1.0 - (1.0-p)*(1.0-p); k = (smoothstep(0.16,0.0,abs(r-e*0.92)) + 0.25*step(r,e*0.92))*(1.0-p)*1.2; }
      else if (ty == 3) { float sweep = smoothstep(-vD.z, vD.z, a) ; float inA = step(abs(a), vD.z); float th = smoothstep(0.0, 0.5, sweep)*0.42; float band = step(1.0-th, r)*step(r, 0.99); k = inA*band*step(sweep, p*2.4)*(1.0-smoothstep(0.35,1.0,p))*1.5; c = mix(c, vec3(1.0), step(0.93, r)*0.8); }
      else if (ty == 4) { float y = abs(vP.y); k = (smoothstep(1.0,0.2,y)*0.7 + step(y,0.32)*1.6)*(1.0-p); c = mix(c, vec3(1.0), step(y, 0.3)); }
      else if (ty == 5) { if (r > 1.0) discard; float s = step(0.62, fbm(vec2(a*2.0 + uTime*0.6, r*4.0 - uTime*0.9))); k = 0.045 + 0.13*s*r + 0.55*smoothstep(0.03,0.0,abs(r-0.97)); }
      else if (ty == 6) { float z = (vn(vec2(vP.x*5.0 + vD.w*9.0, vD.w + floor(uTime*24.0)))-0.5)*1.5*(1.0-vP.x*vP.x); float y = abs(vP.y - z); k = (smoothstep(0.5,0.0,y)*0.5 + step(y,0.14)*1.6)*(1.0-p); c = mix(c, vec3(1.0), step(y,0.12)); }
      else { k = pow(max(0.0,1.0-r), 2.0)*p; }
      k = min(k, 1.25); gl_FragColor = vec4(c*k, clamp(k*0.62, 0.0, 0.85)); }`}),420),this.decals.frustumCulled=!1,this.decals.renderOrder=5,n.add(this.decals);let u=e=>{let t=new xa,n=new il(new tc,this.heroMat);return n.castShadow=!0,t.add(n,new il(n.geometry,e)),t};this.tower=u(this.tInk),this.crank=u(this.cInk),this.crank.position.set(...w0.rate),this.tower.add(this.crank),this.tower.visible=!1,n.add(this.tower),this.composer=new n0(this.gl,new hi(4,4,{type:Se,samples:4})),this.composer.addPass(new r0(n,this.cam)),this.bloom=new a0(new R(4,4),.34,.45,.9),this.composer.addPass(this.bloom),this.composer.addPass(new s0),this.final=new E1(uv),this.final.uniforms.uTime=rv.uTime,this.composer.addPass(this.final),this.resize(),new ResizeObserver(()=>{(this.canvas.clientWidth!==this.w||this.canvas.clientHeight!==this.h)&&this.resize()}).observe(e)}pace={scale:1,t:0,n:0,before:0,done:!1};adapt(e){let t=this.pace;if(t.done||e>100||(t.t+=e,++t.n<90))return;let n=t.t/t.n;if(t.t=t.n=0,t.before&&n>t.before*.92)t.scale=Math.min(1,t.scale/.8),t.done=!0,this.resize();else if(t.before=0,n>21){if(t.scale<.6){t.done=!0;return}t.before=n,t.scale*=.8,this.resize()}}resize(){let e=this.w=this.canvas.clientWidth||innerWidth,t=this.h=this.canvas.clientHeight||innerHeight,n=Math.min(devicePixelRatio,2)*this.quality*this.pace.scale;this.gl.setPixelRatio(n),this.gl.setSize(e,t,!1),this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.cam.aspect=e/t,this.over.canvas.width=e,this.over.canvas.height=t}setQuality(e){this.pace={scale:1,t:0,n:0,before:0,done:!1},this.quality=e===`low`?.6:e===`medium`?.8:1,this.gl.shadowMap.enabled=e!==`low`,this.bloom.enabled=e!==`low`,this.scene.traverse(e=>{let t=e.material;t&&!Array.isArray(t)&&(t.needsUpdate=!0)}),this.resize()}setTape(e){this.final.uniforms.uTape.value=+!!e}col(e){let t=this.colors.get(e);return t||this.colors.set(e,t=new V(e)),t}setMap(e){if(this.map===e)return;this.map=e;let t=e.world,n=this.scene;this.region=[1e9,1e9],this.live=[],this.sparks=[],this.pops=[],this.ground&&(n.remove(this.ground),this.ground.geometry.dispose(),this.ground.material.dispose(),this.tileTex?.dispose());for(let e of this.props)e.dispose(n);for(let e of this.bosses.values())e.dispose(n);this.bosses.clear();let r=new Uint8Array(e.size**2);for(let t=0;t<r.length;t++)r[t]=e.tiles[t]===2?255:0;let i=new ol(r,e.size,e.size,ot);i.magFilter=i.minFilter=fe,i.unpackAlignment=1,i.needsUpdate=!0,this.tileTex=i,this.ground=new il(new ou(e.half*2+80,e.half*2+80).rotateX(-Math.PI/2),function(e,t,n,r){let i=new vu({gradientMap:nv}),a={uTiles:{value:t},uSize:{value:n},uA:{value:new V(r.a)},uB:{value:new V(r.b)},uG1:{value:new V(r.g1)},uG2:{value:new V(r.g2)},uTime:rv.uTime},o=lv.indexOf(e),s=[`float f = fbm(w*0.35 + vec2(t*0.25, t*0.1)); col = mix(col, uA*0.34, 0.35 + 0.35*step(0.5,f)); em = uA*0.05*step(0.62,f);`,`vec2 d = normalize(vec2(-w.y, w.x)+0.001); float a = dot(w, d), b = length(w); float s = step(0.86, vn(vec2(a*0.22 - t*2.4, b*2.6))); col = mix(col, uB*0.35, 0.5); em = mix(uA, vec3(1), 0.3)*s*0.5;`,`float f = fbm(w*0.7 + t*0.08); float bub = smoothstep(0.32,0.28,length(fract(w*0.5)-0.5 + 0.2*vec2(sin(t+floor(w.x*0.5)*3.0),0.0)))*step(0.75, h21(floor(w*0.5)+floor(t*0.4))); col = mix(uA*0.22, uA*0.45, step(0.5,f)); em = uA*(0.35*bub + 0.12*step(0.64,f));`,`float dir = mod(floor((w.y + uSize) / 32.0), 2.0)*2.0-1.0; float ch = fract((w.x - dir*t*4.0)*0.35 + abs(fract(w.y*0.1667)-0.5)*-dir*1.2); col = mix(vec3(0.10,0.08,0.09), uA*0.5, step(0.72,ch)); em = uA*0.22*step(0.72,ch);`,`float f = fbm(w*0.5 + vec2(t*0.3, sin(t*0.4)*0.4)); float l = smoothstep(0.03,0.0,abs(f-0.52)); col = mix(uB*0.16, uB*0.3, step(0.5,f)); em = uB*l*0.55 + uA*0.10*step(0.66,f);`,`float on = step(mod(t,4.0),1.6), warn = smoothstep(2.6,4.0,mod(t,4.0)); float f = fbm(w*1.6 - vec2(0.0,t*2.0)); vec2 g = abs(fract(w*0.5)-0.5); col = mix(vec3(0.07,0.04,0.04), uA*0.4, step(0.36,max(g.x,g.y))); em = mix(uA,uB,step(0.55,f))*(on*(0.6+step(0.45,f)) + warn*0.35);`,`float f = fbm(w*0.6 + vec2(t*0.2,-t*0.15)); float bub = smoothstep(0.3,0.24,length(fract(w*0.6)-0.5))*step(0.8,h21(floor(w*0.6)+floor(t*0.9))); col = mix(uA*0.25, uA*0.5, step(0.5,f)); em = uA*(0.10+0.5*bub + 0.25*smoothstep(0.03,0.0,abs(f-0.55)));`,`vec2 q = fract(w*0.5)-0.5; float r = length(q), an = atan(q.y,q.x); float sw = step(0.5,fract(an*0.477 + r*2.2 - t*0.7)); col = mix(vec3(0.02), uA*0.4, sw); em = mix(uA,uB,sw)*(0.35+0.6*smoothstep(0.5,0.3,r));`,`float f = fbm(w*vec2(0.25,0.6)); float cr = smoothstep(0.018,0.0,abs(fbm(w*0.45)-0.5)); float sh = step(0.965, sin((w.x+w.y)*0.32 + f*5.0)); col = mix(uA*0.36, uA*0.52, step(0.52,f)); em = uA*(0.35*cr + 0.16*sh);`][Math.max(0,o)];return i.onBeforeCompile=t=>{Object.assign(t.uniforms,a),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW = (modelMatrix * vec4(position,1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; uniform sampler2D uTiles; uniform float uSize, uTime; uniform vec3 uA, uB, uG1, uG2;${cv}`).replace(`#include <emissivemap_fragment>`,`{ vec2 w = vW.xz; float t = uTime; float n = fbm(w*0.22), n2 = fbm(w*0.9+4.0);
        vec3 col = mix(uG1, uG2, step(0.5, n)); col *= 1.0 - 0.16*step(0.6, n2); col *= 1.0 - 0.4*smoothstep(0.022, 0.0, abs(fbm(w*0.33+9.0)-0.5)); 
        vec2 slab = abs(fract(w*0.25 + 0.03*vec2(n2))-0.5); col *= 1.0 - 0.13*step(0.487, max(slab.x, slab.y)); vec3 em = vec3(0.0);
        vec2 uv = (w + uSize) / (uSize*2.0) + (vec2(vn(w*0.9), vn(w*0.9+50.0))-0.5)*0.010*${e===`conveyor`||e===`embers`||e===`portal`?`0.0`:`1.0`};
        float mk = texture2D(uTiles, uv).r; if (mk > 0.5) { ${s} } else if (mk > 0.36) { col *= 0.42; em = uA*0.05; }
        diffuseColor.rgb = col * 0.74; totalEmissiveRadiance += em * 0.85; }`)},i.customProgramCacheKey=()=>`ground-${e}`,i}(t.terrain,i,e.half,{a:t.accent,b:t.accent2,g1:t.ground,g2:t.ground2})),this.ground.receiveShadow=!0,n.add(this.ground),this.props=[0,1,2].map(e=>new xv(n,function(e,t){let n=[];switch(e){case`city`:{let e=[2.4,3.2,1.7][t];n.push(U(G(),{p:[0,e/2,0],s:[1.98,e,1.98]}),U(G(),{p:[0,e+.08,0],s:[1.7,.16,1.7],c:.6}));for(let r=0;r<4;r++)(r+t)%3&&n.push(U(G(),{p:[-.6+r*.4,e*(.4+(r*7+t)%4*.12),1],s:[.2,.3,.04],g:.7}));t===1&&n.push(U(G(),{p:[1.05,2.1,.7],s:[.1,1.5,.45],g:.9}));break}case`pillar`:{let e=[3.2,1.6,2.5][t];n.push(U(q(.95,1,8),{p:[0,.15,0],s:[1,.3,1],c:.7}),U(q(.55,.66,8),{p:[0,e/2,0],r:[0,t,(t-1)*.06],s:[1,e,1]}),U(f0(.1),{p:[0,e*.55,0],r:[1.4,0,.3],s:.72,g:.8})),t!==1&&n.push(U(G(),{p:[0,e,0],s:[1.6,.28,1.6],c:.8}));break}case`maw`:n.push(U(W(8),{p:[0,.5,0],s:[1.15,[1.1,1.5,.8][t],1.15]}));for(let e=0;e<5;e++)n.push(U(K(5),{p:[Math.cos(e*1.25+t)*.7,1.1,Math.sin(e*1.25+t)*.7],r:[Math.sin(e*1.25+t)*.5,0,-Math.cos(e*1.25+t)*.5],s:[.17,.9,.17],c:2.2}));n.push(U(W(6),{p:[.4,1,.8],s:.2,g:.6}));break;case`furnace`:{let e=[1.8,2.3,1.4][t];n.push(U(G(),{p:[0,e/2,0],s:[2,e,2]}),U(G(),{p:[0,e*.4,1],s:[1.1,.4,.06],g:1}),U(q(.26,.32),{p:[.45,e+.6,-.3],s:[1,1.3,1],c:.6}),U(q(.3,.3),{p:[.45,e+1.2,-.3],s:[1,.12,1],g:.6}));break}case`wreck`:n.push(U(G(),{p:[0,.55,0],r:[.1,t,.16],s:[1.9,1.1,1.5]}));for(let e=0;e<4;e++)n.push(U(G(),{p:[-.7+e*.46,1.3,0],r:[.2*(e-1),0,.3-e*.2],s:[.16,1.9-e%2*.6,.2],c:.7}));n.push(U(p0(),{p:[.2,1.5,.6],s:.16,g:.9}));break;case`tomb`:n.push(U(G(),{p:[0,.4,0],s:[1.96,.8,1.96]}),U(G(),{p:[t*.2-.2,.92,0],r:[0,.1*t,0],s:[1.6,.18,1.8],c:1.3}),U(G(),{p:[0,.8,.99],s:[1.5,.08,.05],g:1})),t===1&&n.push(U(G(),{p:[0,1.6,-.6],s:[.2,1.3,.2],c:.9}),U(G(),{p:[0,1.8,-.6],s:[.8,.2,.2],c:.9}));break;case`thorn`:n.push(U(q(.24,.5,6),{p:[0,1,0],r:[.1,t,.12*(t-1)],s:[1,2,1]}));for(let e=0;e<7;e++){let r=e*2.4+t;n.push(U(K(4),{p:[Math.cos(r)*.55,1+e*.24,Math.sin(r)*.55],r:[Math.sin(r)*1.1,0,-Math.cos(r)*1.1],s:[.13,1.3-e*.08,.13],c:.75}))}n.push(U(W(6),{p:[.12,1.1,.36],s:[.1,.2,.08],g:.9}));break;case`mirror`:{let e=[2.6,3.1,2][t];n.push(U(G(),{p:[0,e/2,0],s:[1.98,e,1.98]}),U(G(),{p:[0,e/2,1],s:[1.3,e*.74,.05],c:1.7}),U(G(),{p:[-.72,e/2,1.02],s:[.07,e*.8,.05],g:1}),U(G(),{p:[.72,e/2,1.02],s:[.07,e*.8,.05],g:1}));break}default:for(let e=0;e<5;e++){let r=e*1.3+t;n.push(U(K(5),{p:[Math.cos(r)*.5*!!e,e?.7:1.3,Math.sin(r)*.5*!!e],r:[Math.sin(r)*.35,r,-Math.cos(r)*.35],s:[e?.36:.56,e?1.5:2.7,e?.36:.56],c:e%2?1.35:1,g:e===3?.45:0}))}}return d0(n)}(t.prop,e),this.wallMat,900,this.wallInk)),this.props.forEach(e=>{e.mesh.receiveShadow=!0}),n.background=new V(t.fog),n.fog=new no(t.fog,44,84),rv.uGlow.value.set(t.accent),rv.uRim.value.set(t.accent2),this.wallC.set(t.wall),this.sky.intensity=1.5*t.ambient,this.sky.color.set(t.accent).lerp(gv.set(`#ffffff`),.6),this.sky.groundColor.set(t.ground2),this.sun.color.set(t.accent).lerp(gv.set(`#ffffff`),.72)}fill(e,t){let n=this.map;if(Math.hypot(this.region[0]-e,this.region[1]-t)<5)return;this.region=[e,t];let r=Math.floor((e+n.half)/2),i=Math.floor((t+n.half)/2);for(let e=i-21;e<=i+21-6;e++)for(let t=r-21;t<=r+21;t++){let r=t<0||e<0||t>=n.size||e>=n.size?1:n.tiles[e*n.size+t],[i,a]=y(n,t,e),o=Math.abs(Math.imul(t*73856093^e*19349663,83492791))%1e3;if(r===1){gv.copy(this.wallC).multiplyScalar(.85+o%30/100);let e=[`city`,`mirror`,`tomb`,`furnace`].includes(n.world.prop);this.props[o%3].add(i,0,a,e?0:o,e?1:.9+o%20/100,gv)}else r===3?this.ores.add(i,0,a,o,1,this.col(`#ffffff`)):r===4?this.chests.add(i,0,a,.3,1.15,this.col(`#ffffff`)):r===0&&o<45&&this.decor.add(i,0,a,o,.8+o/80,gv.copy(this.wallC).multiplyScalar(1.3))}this.props.forEach(e=>e.flush()),this.decor.flush(),this.ores.flush(),this.chests.flush()}decal(e,t,n,r,i,a,o,s,c,l,u=0){if(this.dN>=420)return;fv.setFromEuler(hv.set(-Math.PI/2,0,-o,`YXZ`)),this.decals.setMatrixAt(this.dN,dv.compose(pv.set(t,n,r),fv,mv.set(i,a,1)));let d=this.col(l);this.dCol.setXYZ(this.dN,d.r,d.g,d.b),this.dDat.setXYZW(this.dN++,e,s,c,u)}add(e,t,n,r){this.live.length<260&&this.live.push({t:0,d:.3,type:e,x:t,y:n,h:.12,sx:1,sz:1,a:0,param:0,c:`#fff`,seed:Math.random()*9,...r})}flash(e,t,n,r=160,i=.35){let a=this.pool.reduce((e,t)=>e.t/e.d>t.t/t.d?e:t);a.l.color.set(n),a.l.position.set(e,2.5,t),a.p=r*.16,a.d=i,a.t=0}spray(e,t,n,r,i=5,a=.13,o=.8){let s=this.col(r);for(let r=0;r<n&&this.sparks.length<880;r++){let n=Math.random()*6.283,r=i*(.3+Math.random()*.7);this.sparks.push({x:e,y:o,z:t,vx:Math.cos(n)*r,vy:2+Math.random()*i*.8,vz:Math.sin(n)*r,t:0,d:.35+Math.random()*.4,s:a,c:s})}}line(e,t,n,r,i,a,o,s,c=.9){this.add(a,(e+n)/2,(t+r)/2,{h:c,sx:Math.hypot(n-e,r-t),sz:i,a:Math.atan2(r-t,n-e),c:o,d:s})}effects(e,t){let n=t.players[t.me];for(let r of e){let e=r.c,i=r.x,a=r.y;switch(r.e){case`dmg`:this.numbers&&this.pops.length<90&&this.pops.push({x:i+Math.random()-.5,y:1.6,z:a,t:0,text:String(r.v),crit:r.c,mine:0});break;case`hurt`:r.p===t.me&&(this.hurt=Math.min(.75,this.hurt+.3),this.bump(.25)),this.pops.push({x:i,y:2,z:a,t:0,text:`-`+r.v,crit:0,mine:1});break;case`arc`:this.add(3,i,a,{h:.9,sx:r.r*2,sz:r.r*2,a:r.a,param:r.h,c:e,d:.26,t:-r.d});break;case`nova`:this.add(2,i,a,{sx:r.r*2.1,sz:r.r*2.1,c:e,d:.5}),this.flash(i,a,e,120);break;case`boom`:this.add(2,i,a,{sx:r.r*2.2,sz:r.r*2.2,c:e,d:.4}),this.add(7,i,a,{sx:r.r*2.6,sz:r.r*2.6,c:e,d:.25,h:.7}),this.spray(i,a,7,e,7),this.flash(i,a,e,130,.3);break;case`beam`:this.line(i,a,i+Math.cos(r.a)*r.l,a+Math.sin(r.a)*r.l,r.w*2.6,4,e,.26);break;case`chain`:{let t=r.pts;for(let n=0;n+3<t.length;n+=2)this.line(t[n],t[n+1],t[n+2],t[n+3],1.5,6,e,.24);this.flash(t[2],t[3],e,70,.2);break}case`kill`:this.spray(i,a,r.b?60:r.s>1.5?18:4,t.map.world.accent,r.b?12:4.5,r.b?.3:.14),r.b&&(this.add(2,i,a,{sx:26,sz:26,c:`#ffffff`,d:.9}),this.flash(i,a,`#ffffff`,500,.9),this.bump(.9));break;case`bite`:this.spray(i,a,2,e,4,.09);break;case`raise`:this.add(2,i,a,{sx:2.6,sz:2.6,c:e,d:.4});break;case`dig`:this.spray(i,a,5,`#ffb070`,5,.12);break;case`tile`:this.region=[1e9,1e9],this.spray(i,a,16,`#ffc23d`,6);break;case`warn`:this.add(1,i,a,{sx:r.r*2,sz:r.r*2,c:e,d:r.t,param:0}),this.flash(i,a,e,90,r.t);break;case`aim`:this.line(i,a,i+Math.cos(r.a)*r.l,a+Math.sin(r.a)*r.l,.5,4,e,r.t,.2);break;case`mend`:this.add(2,i,a,{sx:r.r*2,sz:r.r*2,c:`#7dff9a`,d:.5}),this.spray(i,a,8,`#7dff9a`,5);break;case`hatch`:this.spray(i,a,12,t.map.world.accent,5);break;case`lob`:{let t=r.t,n=r.x2-i,o=r.y2-a;this.sparks.length<880&&this.sparks.push({x:i,y:1.6,z:a,vx:n/t,vy:8*t-1.6/t,vz:o/t,t:0,d:t*1.6,s:.5,c:this.col(e)});break}case`trail`:this.add(7,i,a,{sx:5,sz:5,c:e,d:.35,h:.8});break;case`port`:this.add(2,i,a,{sx:5,sz:5,c:t.map.world.accent,d:.5}),this.spray(i,a,14,t.map.world.accent2,6);break;case`special`:this.add(2,i,a,{sx:9,sz:9,c:e,d:.45}),this.flash(i,a,e,260,.6);break;case`level`:this.add(2,i,a,{sx:8,sz:8,c:`#3fe0c8`,d:.7}),this.spray(i,a,16,`#3fe0c8`,6);break;case`revive`:this.add(2,i,a,{sx:14,sz:14,c:`#fff2a0`,d:.8}),this.flash(i,a,`#fff2a0`,300,.8);break;case`chest`:this.spray(i,a,r.evo?60:26,`#ffc23d`,9,.18),this.flash(i,a,`#ffc23d`,260,.9),r.evo&&this.add(2,i,a,{sx:22,sz:22,c:`#ffc23d`,d:1});break;case`shake`:this.bump(.6);break;case`bossatk`:this.add(2,i,a,{sx:7,sz:7,c:`#ff2e4e`,d:.4}),r.k===`slam`&&n&&this.bump(.35);break;case`boss`:this.flash(i,a,`#ff2e4e`,400,1.4),this.bump(.7);break;case`curse`:this.add(2,i,a,{sx:20,sz:20,c:`#b05cff`,d:.8})}}}bump(e){this.shakeOn&&(this.shake=Math.min(1,Math.max(this.shake,e)))}lv(e,t){let n=e.c.baseUpgrades.find(e=>e.id===t);return this.preview===t?n.max:Math.min(n.max,e.s.up[t]??0)}step(e,t,n){let r=e.c.baseUpgrades.find(e=>e.id===t),i=this.lv(e,t);return i?Math.max(1,Math.round(i/r.max*n)):0}towerEvents(e,t){let n=(e,t,n=0,r=0)=>{this.numbers&&this.mode===`watch`&&this.pops.length<90&&this.pops.push({x:e.x+Math.random()-.5,y:1.6,z:e.y,t:0,text:t,crit:n,mine:r})},r=e=>e<10?e.toFixed(1).replace(`.0`,``):String(Math.round(e)),i=this.step(t,`damage`,6),a=this.step(t,`tithe`,4),o=this.step(t,`cinder`,4);for(let s of e){let e=s.x??0,c=s.y??0;switch(s.e){case`bolt`:{let[t,,a]=T0(s.k??0),o=s.crit?`#ff3b5c`:s.k?`#ffe0a0`:`#ffc860`;this.line(t,a,e,c,(s.crit?2:.9)+i*.16,4,o,s.crit?.3:.2,1.4),this.spray(e,c,s.crit?9:3,o,s.crit?7:4),s.crit&&this.add(2,e,c,{sx:3.6,sz:3.6,c:o,d:.3}),n(s,r(s.v??0),+!!s.crit);break}case`zap`:{let[t,,n]=E0(s.k??0);this.line(t,n,e,c,1.8,6,`#7cc8ff`,.3,1.9),this.spray(e,c,5,`#7cc8ff`,5),this.add(7,t,n,{sx:3,sz:3,c:`#7cc8ff`,d:.3,h:2.4});break}case`kill`:this.spray(e,c,s.k?30:4,`#ff4f9a`,s.k?9:5),a&&this.spray(e,c,a,`#ffc23d`,6,.16),o&&this.spray(e,c,o,`#ff7a2a`,5,.14);break;case`bite`:this.spray(e*.85,c*.85,2,`#8d86b0`,4),this.step(t,`armor`,24)&&this.spray(e*.8,c*.8,2,`#d3dcf0`,6,.09,1.4),(s.v??0)>=1&&n(s,`-`+r(s.v),0,1);break;case`thorn`:this.line(e*.8,c*.8,e*1.15,c*1.15,.8,4,`#f0e6ff`,.2,.6),this.spray(e,c,3,`#f0e6ff`,5,.1);break;case`supply`:{let[e,,t]=w0.supply;this.spray(e,t,26,`#3fe0c8`,11,.2,2),this.add(2,e,t,{sx:7,sz:7,c:`#3fe0c8`,d:.8});break}case`boost`:{let e=s.id===`flame`?`#ff8a30`:s.id===`crank`?`#e0ac54`:`#b9b2d8`,t=s.id===`flame`?5.5:s.id===`crank`?2.7:1;this.spray(0,s.id===`crank`?2.2:0,14,e,6,.16,t),this.add(2,0,0,{sx:9,sz:9,c:e,d:.6});break}case`up`:{let e=w0[s.id];e&&(this.spray(e[0],e[2],24,`#fff2a0`,6,.15,e[1]),this.add(2,e[0],e[2],{sx:6,sz:6,c:`#fff2a0`,d:.6,h:Math.max(.12,e[1]-.6)}));break}case`blast`:this.add(2,0,0,{sx:50,sz:50,c:`#ffc860`,d:1}),this.flash(0,0,`#ffc860`,600,1);break;case`fell`:this.add(2,0,0,{sx:40,sz:40,c:`#ff2e4e`,d:1.2}),this.bump(1)}}}drawTower(e,t){let n=[[`damage`,6],[`hp`,5],[`range`,4],[`multishot`,6],[`crit`,4],[`tesla`,6],[`regen`,4],[`armor`,24],[`thorns`,4],[`frost`,5],[`tithe`,4],[`cinder`,4],[`smelter`,4],[`supply`,4]].map(([t,n])=>this.step(e,t,n)).join(),r=(e,t)=>{e.children[0].geometry.dispose();for(let n of e.children)n instanceof il&&(n.geometry=t)};n!==this.built&&(this.built=n,r(this.tower,ev((t,n)=>this.step(e,t,n))));let i=this.step(e,`rate`,5);i!==this.crankN&&(this.crankN=i,r(this.crank,(e=>d0([U(f0(.14,6.283,18),{s:.6+e*.06,c:`#c8923c`}),U(q(.2,.2,8),{r:[Math.PI/2,0,0],s:[1,.3,1],c:`#ffc860`,g:.6}),...[0,1,2].map(t=>U(G(),{r:[0,0,t*1.047],s:[1.15+e*.12,.09,.09],c:`#c8923c`})),...Array.from({length:6+e*2},(t,n)=>{let r=n/(6+e*2)*6.283,i=.68+e*.07;return U(G(),{p:[Math.cos(r)*i,Math.sin(r)*i,0],r:[0,0,r],s:[.2,.15,.16],c:`#e0ac54`})})]))(i)));let a=this.t,o=t=>{let n=e.c.baseUpgrades.find(e=>e.id===t);return this.preview===t?n.base+n.per*n.max:e.stat(t)};this.crank.rotation.z-=t*o(`rate`)*1.8;let s=o(`frost`);if(this.cold=s,s&&this.decal(0,0,.07,0,18,18,0,.22+s*.7,0,`#7cd8ff`,3),this.mode===`watch`){let t=this.reach=o(`range`);this.decal(1,0,.09,0,t*2,t*2,0,0,0,this.focus===`range`?`#3fe0c8`:`#154a48`);for(let n=0;n<this.step(e,`range`,4);n++){let e=a*.35+n*1.571;this.decal(7,Math.cos(e)*t*.96,.2,Math.sin(e)*t*.96,4,4,0,.8,0,`#3fe0c8`)}}this.decal(7,0,.1,0,9+this.step(e,`damage`,6)*1.6,9+this.step(e,`damage`,6)*1.6,0,.28+Math.sin(a*9)*.04,0,`#ffb040`);let c=this.step(e,`regen`,4),l=e.s.hp<e.stat(`hp`)-.5;if(c){let e=this.crowds.get(`imp`);e||this.crowds.set(`imp`,e=new xv(this.scene,h0(`imp`),this.crowdMat,900,this.crowdInk));for(let n=0;n<c;n++){let r=a*(l?.12:.35)+n/c*6.283+2.6,i=Math.cos(r)*2.05,o=Math.sin(r)*2.05;e.add(i,3.4,o,l?Math.atan2(-i,-o):-r,.62,this.col(`#6fdc9a`),n*9),l&&Math.random()<t*3&&this.spray(i*.95,o*.95,2,`#7dffb0`,3,.1,3.9)}}let u=(n,r,i,a,o)=>{let s=this.step(e,n,4),c=w0[n];s&&Math.random()<t*r*s&&this.spray(c[0],c[2],1,i,2.5,o,a)};u(`smelter`,2.5,`#ff9a50`,2.8,.12),u(`cinder`,2,`#ff6a2a`,.8,.1),e.s.temp.flame&&Math.random()<t*Math.min(12,e.s.temp.flame)&&this.spray(0,0,1,`#ff8a30`,3,.13,6.2)}rig(e,t){let n=this.rigs.get(e);return n||(n={...tv(t,this.heroMat,this.heroInk),yaw:0,sw:0},this.rigs.set(e,n),this.scene.add(n.root)),n}clearRigs(){for(let e of this.rigs.values())this.scene.remove(e.root);this.rigs.clear()}draw(e,t,n){this.setMap(e.map),this.t+=n,rv.uTime.value=e.terrainTime??(e.time||this.t),this.fps=this.fps*.95+1/Math.max(.001,n)*.05;let r=(e,n)=>e+(n-e)*t,i=e.players[e.me]??e.players[0],a=this.t;this.tower.visible=!!e.tower,e.tower?this.drawTower(e.tower,n):this.cold=0;let o=i?r(i.px,i.x):0,s=i?r(i.py,i.y):0;this.fill(o,s),this.camera(o,s,n,i),this.sun.position.set(o-14,34,s-12),this.sun.target.position.set(o,0,s),this.lantern.position.set(o+.8,5,s+1.6),this.lantern.intensity=e.tower?0:16+Math.sin(a*11)*1.3+Math.sin(a*7.3)*1.3;for(let e of this.pool){e.t+=n;let t=Math.max(0,1-e.t/e.d);e.l.intensity=e.p*t*t}if(e.tower&&this.pool[0].t>this.pool[0].d){let t=this.pool[0].l;t.color.set(`#ffc860`),t.position.set(0,7,3),t.intensity=this.mode===`watch`?34+this.step(e.tower,`damage`,6)*5:150}let c=new Set;for(let i of e.players){let o=i.i+i.hero.id;c.add(o);let s=this.rig(o,i.hero),l=r(i.px,i.x),u=r(i.py,i.y),d=Math.hypot(i.x-i.px,i.y-i.py)>.02;s.root.visible=!0,s.root.position.set(l,0,u),s.yaw=bv(s.yaw,Math.atan2(i.fx,i.fy),1-Math.exp(-14*n)),s.root.rotation.set(i.down?-1.45:0,s.yaw,0,`YXZ`),s.sw+=(+!!d-s.sw)*Math.min(1,n*10);let f=Math.sin(a*12)*.75*s.sw;s.legs[0].rotation.x=f,s.legs[1].rotation.x=-f,s.arms[0].rotation.x=-.35-f*.5,s.arms[1].rotation.x=-.25+f*.5,this.mode===`hero`&&(s.arms[0].rotation.x=.55+Math.sin(a*1.8)*.04,s.arms[1].rotation.x=.1,s.yaw=.42),s.body.position.y=Math.abs(Math.cos(a*12))*.07*s.sw+Math.sin(a*2.4)*.015,s.body.rotation.x=.13*s.sw,s.cape&&(s.cape.rotation.x=.16+s.sw*.6+Math.sin(a*6+i.i)*.08),i.inv>0&&!i.down&&this.mode===`game`&&(s.root.visible=Math.floor(a*14)%3!=0),this.mode!==`hero`&&this.decal(1,l,.06,u,1.7,1.7,0,0,0,i.i===e.me?`#3fe0c8`:`#ffb13d`),i.down&&this.decal(1,l,.08,u,4.8,4.8,0,i.revT/e.content.rules.reviveTime,0,`#fff2a0`);for(let n of e.vis(i))if(n.k===`aura`)this.decal(5,l,.1,u,n.r*2,n.r*2,0,1,0,n.c);else for(let e=0;e<n.n;e++){let r=n.a+e/n.n*6.283+(t-1)*n.sp/30,i=l+Math.cos(r)*n.r,o=u+Math.sin(r)*n.r;n.id===`chain_flail`?this.foes.add(i,.9,o,0,.45,this.col(n.c)):this.moons.add(i,.8,o,a*16,.6,this.col(n.c)),this.decal(7,i,.5,o,2.6,2.6,0,.7,0,n.c)}}for(let[e,t]of this.rigs)c.has(e)||(t.root.visible=!1);let l=e.en,u=e.content.enemies;for(let t=0;t<l.n;t++){let n=r(l.px[t],l.x[t]),i=r(l.py[t],l.y[t]);if(Math.abs(n-o)>vv||Math.abs(i-s)>vv)continue;let a=l.type[t],c=e.players.length?e.players.reduce((e,t)=>Math.hypot(e.x-n,e.y-i)<Math.hypot(t.x-n,t.y-i)?e:t):null,d=l.x[t]-l.px[t],f=l.y[t]-l.py[t],p=c?Math.atan2(c.x-n,c.y-i):Math.atan2(d||-n,f||-i),m=+(l.flash[t]>0),h=l.slow[t]>0||this.cold&&Math.hypot(n,i)<9?1:0;if(a>=e.bossBase){let r=this.bosses.get(a),o=e.content.bosses[a-e.bossBase];if(!o)continue;r||(r=new xv(this.scene,b0(o.id,o.shape),this.crowdMat,4,sv(.09,!0)),this.bosses.set(a,r)),r.add(n,0,i,p,l.scale[t],this.col(o.color),0,m*.5,h*.4),this.decal(7,n,.1,i,9,9,0,.5,0,e.map.world.accent);continue}let g=u[a];if(!g)continue;let _=this.crowds.get(g.shape);_||this.crowds.set(g.shape,_=new xv(this.scene,h0(g.shape),this.crowdMat,900,this.crowdInk)),_.add(n,0,i,p,l.scale[t]*(.96+l.id[t]%9/60),this.col(g.color),l.id[t]%63,m,h),l.elite[t]&&this.decal(7,n,.1,i,5.5,5.5,0,.8,0,`#ffb13d`)}this.crowds.forEach(e=>e.flush()),this.bosses.forEach(e=>e.flush());for(let t of e.summons){let e=r(t.px,t.x),n=r(t.py,t.y),i=Math.PI/2-t.ang;(t.kind===`idol`?this.idol:t.kind===`wolf`?this.wolves:this.bones).add(e,0,n,i,t.kind===`idol`?1:.85,this.col(t.color),t.id%63)}for(let t of e.projs){let n=r(t.px,t.x),i=r(t.py,t.y),o=Math.atan2(t.vx,t.vy);if(t.owner<0)this.foes.add(n,.9,i,0,t.r*.95,this.col(`#ff8ac0`)),this.decal(7,n,.15,i,2,2,0,.7,0,`#ff2e6e`);else{let r=e.content.weapons[t.kind],s=r?.color??`#fff`;r?.behaviour===`boomerang`?this.moons.add(n,.9,i,a*18,Math.max(.6,t.r),this.col(s)):this.bolts.add(n,.9,i,o,r?.explode?.55:r?.pierce?.38:.27,this.col(s)),this.decal(7,n,.2,i,2.2,2.2,0,.6,0,s)}}for(let t of e.pickups){let e=r(t.px,t.x),n=r(t.py,t.y);if(Math.abs(e-o)>vv||Math.abs(n-s)>vv)continue;let i=.45+Math.sin(a*4+t.id)*.1,c=this.col(yv[t.kind]);t.kind===5?(this.boxes.add(e,0,n,0,1.2,this.col(`#ffffff`)),this.decal(7,e,.1,n,5,5,0,1,0,`#ffc23d`)):t.kind===1?this.coins.add(e,i,n,a*4+t.id,.25,c):(this.gems.add(e,i,n,a*2+t.id,t.kind===0?.2:.4,c),t.kind&&this.decal(7,e,.1,n,3,3,0,.9,0,yv[t.kind]))}for(let t of e.zones)t.kind===`strike`?t.delay>0&&this.decal(1,t.x,.1,t.y,t.r*2,t.r*2,0,1-t.delay/Math.max(.01,t.delay0),0,t.color):t.kind===`mine`?(this.foes.add(t.x,.25,t.y,0,.3,this.col(t.color)),this.decal(7,t.x,.1,t.y,2.4,2.4,0,.5+Math.sin(a*8)*.4,0,t.color)):this.decal(0,t.x,.09,t.y,t.r*2,t.r*2,0,Math.min(1,t.life*2),0,t.color,t.id%50);this.live=this.live.filter(e=>(e.t+=n)<e.d);for(let e of this.live)e.t>=0&&this.decal(e.type,e.x,e.h,e.y,e.sx,e.sz,e.a,e.type===7?1-e.t/e.d:e.t/e.d,e.param,e.c,e.seed);this.sparks=this.sparks.filter(e=>(e.t+=n)<e.d);for(let e of this.sparks)e.vy-=16*n,e.x+=e.vx*n,e.y=Math.max(.05,e.y+e.vy*n),e.z+=e.vz*n,this.bits.add(e.x,e.y,e.z,e.t*9,e.s*(1-e.t/e.d),e.c);for(let e of[this.idol,this.wolves,this.bones,this.bolts,this.moons,this.foes,this.gems,this.coins,this.boxes,this.bits])e.flush();this.decals.count=this.dN,this.decals.instanceMatrix.needsUpdate=this.dCol.needsUpdate=this.dDat.needsUpdate=!0,this.dN=0,this.hurt=Math.max(0,this.hurt-n*1.6),this.final.uniforms.uHurt.value=Math.max(this.hurt,i&&this.mode===`game`&&i.hp<i.maxHp*.25?.3+Math.sin(a*5)*.12:0),this.composer.render(n),this.overlay(e,n,t)}dim(e){this.final.uniforms.uDim.value=e}camera(e,t,n,r){let i=this.cam,a=this.t,o=this.h>this.w,s=e,c=.6,l=t,u=e,d=27.5,f=t+19,p=o?44:30;if(this.mode===`title`&&(u=e+Math.sin(a*.06)*15,d=9,f=t+17,s=e-(o?0:3.5),c=2.4,p=36),this.mode===`hero`&&(u=e-(o?0:1.7),d=2.4,f=t+8.4,s=e-(o?0:1.5),c=o?.6:1.15,p=28),this.mode===`base`&&(u=o?0:-9,d=32,f=27,s=u,l=o?6:1,c=1,p=o?52:38),this.mode===`watch`){let e=this.close?w0[this.focus]:void 0,t=o?1.25:1,r=this.eye,a=Math.max(1,(this.reach+3)/16),m=e?[e[0]*1.5,e[1]+7*t,e[2]+15.5*t+(e[2]<0?2:0),e[0]*.8,e[1],e[2]*.7,30]:[0,31*a,27*a,0,1,0,o?56:36],h=this.snap?1:1-Math.exp(-5*n);this.snap=!1;for(let e=0;e<7;e++)r[e]+=(m[e]-r[e])*h;[u,d,f,s,c,l,p]=r,i.setViewOffset(this.w,this.h,this.inset.right/2,this.inset.bottom/2,this.w,this.h)}else this.snap=!0,i.view?.enabled&&i.clearViewOffset();this.look.set(s,c,l),this.shake=Math.max(0,this.shake-n*2.2);let m=this.shake**2*1.4;i.position.set(u+Math.sin(a*71)*m,d+Math.sin(a*83)*m,f+Math.sin(a*67)*m),i.up.copy(_v),i.lookAt(this.look),i.fov!==p&&(i.fov=p),i.updateProjectionMatrix(),i.updateMatrixWorld()}project(e,t,n){return pv.set(e,t,n).project(this.cam),[(pv.x*.5+.5)*this.w,(-pv.y*.5+.5)*this.h,Math.abs(pv.x)<1&&Math.abs(pv.y)<1&&pv.z<1]}overlay(e,t,n){let r=this.over,i=this.w,a=this.h;if(r.clearRect(0,0,i,a),this.mode!==`game`&&this.mode!==`watch`){this.pops=[];return}r.textAlign=`center`,r.lineJoin=`round`,r.strokeStyle=`#120b22`,this.pops=this.pops.filter(e=>(e.t+=t)<.65);for(let e of this.pops){let[t,n,i]=this.project(e.x,e.y+e.t*2.2,e.z);i&&(r.globalAlpha=Math.min(1,(.65-e.t)*5),r.font=`${e.crit?700:600} ${e.mine?24:e.crit?26:16}px "Saira Condensed", sans-serif`,r.lineWidth=4,r.strokeText(e.text,t,n),r.fillStyle=e.mine?`#ff4a5e`:e.crit?`#ffb13d`:`#f3e6cf`,r.fillText(e.text,t,n))}if(r.globalAlpha=1,this.mode===`watch`){this.callout(e);return}for(let t of e.players){let i=t.px+(t.x-t.px)*n,a=t.py+(t.y-t.py)*n,[o,s,c]=this.project(i,0,a);if(c){if(!t.down){let e=Math.max(0,t.hp/t.maxHp);r.fillStyle=`#120b22`,r.fillRect(o-25,s+17,50,7),r.fillStyle=e<.3?`#e0203f`:`#3fe0c8`,r.fillRect(o-23,s+19,46*e,3)}if(e.players.length>1&&t.i!==e.me){let[e,n]=this.project(i,2.9,a);r.font=`600 15px "Saira Condensed", sans-serif`,r.lineWidth=4,r.strokeText(t.name,e,n),r.fillStyle=`#ffb13d`,r.fillText(t.name,e,n)}}else this.arrow(o,s,t.down?`#e0203f`:`#ffb13d`)}for(let t of e.pickups)if(t.kind===5){let[e,n,r]=this.project(t.x,0,t.y);r||this.arrow(e,n,Sv)}let o=e.en;for(let t=0;t<o.n;t++)if(o.type[t]>=e.bossBase){let[e,n,r]=this.project(o.x[t],0,o.y[t]);r||this.arrow(e,n,`#ff2e4e`)}}callout(e){let t=w0[this.focus],n=e.content.baseUpgrades.find(e=>e.id===this.focus),r=this.over;if(!t||!n)return;let i=this.focus===`range`&&!this.close?[0,0,this.reach]:t,[a,o,s]=this.project(...i);if(!s)return;let c=this.close?34:15,l=o>(this.h>500?215:120)?-1:1,u=o+l*(c+34),d=c+Math.sin(this.t*5)*3;r.lineWidth=3,r.strokeStyle=`#fff2a0`,r.beginPath(),r.arc(a,o,d,0,7),r.moveTo(a,o+l*d),r.lineTo(a,u-l*4),r.stroke(),r.font=`700 19px "Saira Condensed", sans-serif`,r.strokeStyle=`#120b22`,r.lineWidth=5;let f=u+(l<0?-8:18);r.strokeText(n.name,a,f),r.fillStyle=`#fff2a0`,r.fillText(n.name,a,f)}arrow(e,t,n){let r=this.over,i=this.w,a=this.h,o=e-i/2,s=t-a/2,c=Math.min((i/2-34)/Math.abs(o||1),(a/2-34)/Math.abs(s||1));r.save(),r.translate(i/2+o*c,a/2+s*c),r.rotate(Math.atan2(s,o)),r.beginPath(),r.moveTo(16,0),r.lineTo(-10,-11),r.lineTo(-4,0),r.lineTo(-10,11),r.closePath(),r.lineWidth=5,r.stroke(),r.fillStyle=n,r.fill(),r.restore()}snaps(e,t,n,r){let i={},a=new ro,o=new hi(t,t,{samples:4}),s=new Uint8Array(t*t*4),c=document.createElement(`canvas`),l=c.getContext(`2d`);c.width=c.height=t,o.texture.colorSpace=er;let u=new of(`#fff`,3);u.position.set(2,4,5),a.add(u,new hd(`#c8b8ff`,`#40204a`,1.6));for(let u of e){let e=r(a,u);this.gl.setRenderTarget(o),this.gl.setClearColor(`#000`,0),this.gl.clear(),this.gl.render(a,n),this.gl.readRenderTargetPixels(o,0,0,t,t,s);let d=l.createImageData(t,t);for(let e=0;e<t;e++)d.data.set(s.subarray((t-1-e)*t*4,(t-e)*t*4),e*t*4);l.putImageData(d,0,0),i[u.id]=c.toDataURL(),e()}return this.gl.setRenderTarget(null),o.dispose(),i}portraits(e,t=192){let n=new ef(24,1,.1,50);return n.position.set(1.2,2.2,4.6),n.lookAt(0,1.72,0),this.snaps(e.heroes,t,n,(e,t)=>{let n=tv(t,this.heroMat,this.heroInk);return n.root.rotation.y=.15,n.root.scale.multiplyScalar(1/t.look.height),n.arms[0].rotation.x=.5,e.add(n.root),()=>e.remove(n.root)})}demonPortraits(e,t=128){let n=new ef(26,1,.1,80),r=new Set(e.bosses.map(e=>e.id));return this.snaps([...e.enemies,...e.bosses],t,n,(e,t)=>{let i=r.has(t.id)?b0(t.id,t.shape):h0(t.shape),a=new xv(e,i,this.crowdMat,1,this.crowdInk,!1);i.computeBoundingSphere();let o=i.boundingSphere,s=o.radius*4.1;return n.position.set(o.center.x+s*.35,o.center.y+s*.35,o.center.z+s*.87),n.lookAt(o.center),a.add(0,0,0,0,1,this.col(t.color)),a.flush(),()=>{a.dispose(e),i.dispose()}})}},wv=e=>Math.round(e*100)/100;function Tv(e,t=0){let n=()=>{let n=e.players[t];return{xp:n.xp,nx:n.next,ob:Math.floor(n.obols),ir:Math.floor(n.iron),gl:n.glass,sp:n.spT,cu:n.curse,w:n.weapons.map(e=>[e.id,e.lv,+!!e.evo]),p:n.passives,pend:n.pending,pt:n.pendT,rr:n.rerolls,bn:n.banishes,items:n.items.length,mt:n.mineT,bd:n.banned}};return{content:e.content,map:e.map,mode:e.mode,minutes:e.minutes,me:t,bossBase:e.bossBase,en:e.en,get time(){return e.time},get players(){return e.players},get projs(){return e.projs},get pickups(){return e.pickups},get zones(){return e.zones},get summons(){return e.summons},get you(){return n()},vis:t=>function(e,t){let n=[];if(t.down)return n;for(let r of t.weapons){let i=e.weapon(r.id);if(i.behaviour===`orbit`&&r.on>0){let a=e.power(t,r);n.push({id:r.id,k:`orbit`,r:wv(a.area),n:a.count,a:wv(r.ang),c:i.color,sp:i.speed})}else i.behaviour===`aura`&&n.push({id:r.id,k:`aura`,r:wv(e.power(t,r).area),n:0,a:0,c:i.color,sp:0})}return n}(e,t)}}var Ev=class{content;map;mode;me;time=0;minutes;players=[];en=new te(700);projs=[];pickups=[];zones=[];summons=[];bossBase;you;v=[];at=0;ready=!1;gap=1e3/15;constructor(e,t,n,r){this.content=e,this.map=t,this.mode=n,this.me=r,this.minutes=n===`rival`?e.rules.rivalMinutes:e.rules.runMinutes,this.bossBase=e.enemies.length}vis(e){return this.v[e.i]??[]}alpha(){return Math.min(1.15,(performance.now()-this.at)/this.gap)}push(e){let{head:t,enemies:n,projs:r,picks:i}=function(e){let t=new DataView(e),n=t.getUint32(0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n))),i=4+n,a=t.getUint16(i),o=t.getUint16(i+2),s=t.getUint16(i+4);i+=6;let c=[],l=[],u=[];for(let e=0;e<a;e++,i+=12){let e=t.getUint8(i+9);c.push({id:t.getUint32(i),type:t.getUint8(i+4),x:t.getInt16(i+5)/100,y:t.getInt16(i+7)/100,flash:e&1,slow:e&2?1:0,elite:e&4?1:0,scale:t.getUint8(i+10)/50,hp:t.getUint8(i+11)/255})}for(let e=0;e<o;e++,i+=12)l.push({id:t.getUint32(i),x:t.getInt16(i+4)/100,y:t.getInt16(i+6)/100,kind:t.getUint8(i+8),r:t.getUint8(i+9)/50,a:t.getInt16(i+10)/1e3});for(let e=0;e<s;e++,i+=9)u.push({id:t.getUint32(i),x:t.getInt16(i+4)/100,y:t.getInt16(i+6)/100,kind:t.getUint8(i+8)});return{head:r,enemies:c,projs:l,picks:u}}(e),a=t,o=this.ready?this.alpha():1,s=performance.now(),c=(e,t)=>e+(t-e)*Math.min(1,o);this.ready&&(this.gap=Math.max(40,Math.min(160,this.gap*.9+(s-this.at)*.1))),this.at=s,this.time=a.t,this.you=a.you;let l=(e,t,n)=>{if(!n)return[e,t];let r=c(n.px,n.x),i=c(n.py,n.y);return Math.hypot(r-e,i-t)>6?[e,t]:[r,i]};this.players=a.ps.map(e=>{let[t,n]=l(e.x,e.y,this.players[e.i]);return{i:e.i,name:e.n,hero:this.content.heroes.find(t=>t.id===e.h)??this.content.heroes[0],bot:!!e.b,x:e.x,y:e.y,px:t,py:n,fx:e.fx,fy:e.fy,hp:e.hp,maxHp:e.mh,level:e.lv,kills:e.k,down:!!e.d,revT:e.rv,downT:e.dt,score:e.s,inv:e.iv}}),this.v=a.ps.map(e=>e.vis);let u=this.en,d=new Map;for(let e=0;e<u.n;e++)d.set(u.id[e],{x:u.x[e],y:u.y[e],px:u.px[e],py:u.py[e]});u.n=Math.min(u.cap,n.length);for(let e=0;e<u.n;e++){let t=n[e],[r,i]=l(t.x,t.y,d.get(t.id));u.id[e]=t.id,u.type[e]=t.type,u.x[e]=t.x,u.y[e]=t.y,u.px[e]=r,u.py[e]=i,u.flash[e]=t.flash,u.slow[e]=t.slow,u.elite[e]=t.elite,u.scale[e]=t.scale,u.hp[e]=t.hp,u.maxHp[e]=1}let f=new Map(this.projs.map(e=>[e.id,e])),p=new Map(this.pickups.map(e=>[e.id,e])),m=new Map(this.summons.map(e=>[e.id,e]));this.projs=r.map(e=>{let t=Math.cos(e.a),n=Math.sin(e.a),[r,i]=f.has(e.id)?l(e.x,e.y,f.get(e.id)):[e.x-t*.6,e.y-n*.6];return{...e,px:r,py:i,vx:t,vy:n,owner:e.kind===255?-1:0}}),this.pickups=i.map(e=>{let[t,n]=l(e.x,e.y,p.get(e.id));return{...e,px:t,py:n}}),this.zones=a.z.map(e=>({id:e[0],x:e[1],y:e[2],r:e[3],delay:e[4],delay0:e[5],owner:e[6],color:e[7],kind:e[8],life:e[9]})),this.summons=a.s.map(e=>{let[t,n]=l(e[1],e[2],m.get(e[0]));return{id:e[0],x:e[1],y:e[2],px:t,py:n,ang:e[3],kind:e[4],color:e[5],owner:e[6]}});for(let e of a.fx)e.e===`tile`&&(this.map.tiles[e.cell]=0);return this.ready=!0,a.fx}},ey=48,ty=6,ny=class{keys=new Set;special=!1;curse=!1;onKey=()=>{};touch=null;pad=[];constructor(e){addEventListener(`keydown`,e=>{let t=e.target;t.tagName===`TEXTAREA`&&e.key!==`Escape`||t.tagName===`INPUT`&&t.type===`text`&&e.key!==`Escape`||([`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,` `].includes(e.key)&&(t===document.body||t.id===`gl`)&&e.preventDefault(),e.repeat||(this.keys.add(e.code),this.onKey(e.code,e)))}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>{this.keys.clear(),this.touch=null}),e.addEventListener(`pointerdown`,e=>{e.pointerType===`mouse`||this.touch||(this.touch={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0})}),addEventListener(`pointermove`,e=>{let t=this.touch;if(t&&t.id===e.pointerId){t.dx=e.clientX-t.x,t.dy=e.clientY-t.y;let n=Math.hypot(t.dx,t.dy);if(n>ey){let r=ey/n;t.x=e.clientX-t.dx*r,t.y=e.clientY-t.dy*r,t.dx*=r,t.dy*=r}}});let t=e=>{this.touch?.id===e.pointerId&&(this.touch=null)};addEventListener(`pointerup`,t),addEventListener(`pointercancel`,t)}read(){let e=this.keys,t=(t,n)=>e.has(t)||e.has(n)?1:0,n=t(`KeyD`,`ArrowRight`)-t(`KeyA`,`ArrowLeft`),r=t(`KeyS`,`ArrowDown`)-t(`KeyW`,`ArrowUp`);if(this.touch){let e=Math.hypot(this.touch.dx,this.touch.dy);if(e>ty){let t=Math.min(1,e/(ey*.8));n=this.touch.dx/e*t,r=this.touch.dy/e*t}}let i=navigator.getGamepads?.().find(e=>e);if(i){Math.hypot(i.axes[0],i.axes[1])>.2&&(n=i.axes[0],r=i.axes[1]);let e=[`PadA`,`PadB`,`PadX`,`PadY`,``,``,``,``,``,`PadStart`,``,``,`PadUp`,`PadDown`,`PadLeft`,`PadRight`];i.buttons.forEach((t,n)=>{t.pressed&&!this.pad[n]&&e[n]&&this.onKey(e[n]),this.pad[n]=t.pressed})}let a=Math.hypot(n,r);return a>1?{x:n/a,y:r/a}:{x:n,y:r}}},ry=[[0,2,3,5,7,8,10],[0,1,4,5,7,8,11],[0,1,3,5,6,8,10],[0,2,3,6,7,8,11],[0,1,3,5,7,8,10],[0,1,4,5,7,8,10],[0,2,3,5,6,8,11],[0,2,4,6,7,9,10],[0,2,3,7,8,10,11]],iy=[45,43,40,46,41,44,38,42,36],ay=[104,112,98,118,126,108,122,114,92],oy=[[0,5,3,4],[0,3,5,1],[0,1,0,4],[0,5,6,4],[0,0,5,6],[0,3,1,4],[0,5,1,0],[0,4,2,5],[0,5,3,0]],sy=e=>440*2**((e-69)/12),cy=class{ctx=null;out;mus;fxg;echo;noise;next=0;step=0;last=new Map;world=0;heat=0;vol={master:.8,music:.6,sfx:.7};start(){if(this.ctx){this.ctx.state!==`running`&&this.ctx.resume();return}let e=this.ctx=new AudioContext,t=e.createDynamicsCompressor();this.out=e.createGain(),this.mus=e.createGain(),this.fxg=e.createGain(),this.mus.connect(this.out),this.fxg.connect(this.out),this.out.connect(t),t.connect(e.destination),this.echo=e.createDelay(1),this.echo.delayTime.value=.32;let n=e.createGain();n.gain.value=.34,this.echo.connect(n),n.connect(this.echo),n.connect(this.mus),this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);let r=this.noise.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;this.apply(),this.next=e.currentTime+.1,setInterval(()=>this.schedule(),60)}apply(){if(!this.ctx)return;let e=this.ctx.currentTime;this.out.gain.setTargetAtTime(this.vol.master,e,.05),this.mus.gain.setTargetAtTime(this.vol.music*.5,e,.05),this.fxg.gain.setTargetAtTime(this.vol.sfx*.6,e,.05)}tone(e,t,n,r,i,a={}){let o=this.ctx,s=o.createOscillator(),c=o.createGain();s.type=r,s.frequency.setValueAtTime(e,t),a.to&&s.frequency.exponentialRampToValueAtTime(Math.max(20,a.to),t+n),a.det&&(s.detune.value=a.det),c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(i,t+(a.at??.005)),c.gain.exponentialRampToValueAtTime(1e-4,t+n);let l=s;if(a.lp){let e=o.createBiquadFilter();e.type=`lowpass`,e.frequency.setValueAtTime(a.lp,t),e.frequency.exponentialRampToValueAtTime(Math.max(90,a.lp*.3),t+n),e.Q.value=6,s.connect(e),l=e}return l.connect(c),c.connect(a.dest??this.fxg),s.start(t),s.stop(t+n+.02),c}hiss(e,t,n,r,i=`highpass`,a=this.fxg,o){let s=this.ctx,c=s.createBufferSource(),l=s.createBiquadFilter(),u=s.createGain();c.buffer=this.noise,l.type=i,l.frequency.setValueAtTime(r,e),o&&l.frequency.exponentialRampToValueAtTime(o,e+t),u.gain.setValueAtTime(n,e),u.gain.exponentialRampToValueAtTime(1e-4,e+t),c.connect(l),l.connect(u),u.connect(a),c.start(e,Math.random()*.5),c.stop(e+t+.02)}schedule(){let e=this.ctx;if(e.state===`running`)for(this.next<e.currentTime-.5&&(this.next=e.currentTime+.05);this.next<e.currentTime+.2;){let e=this.world%9,t=ry[e],n=(n,r=0)=>sy(iy[e]+12*(r+Math.floor(n/7))+t[(n%7+7)%7]),r=this.next,i=this.step%16,a=Math.floor(this.step/16),o=oy[e][a%4],s=this.heat,c=this.mus;if(this.tone(n(o+[0,0,7,0,4,0,7,2,0,0,7,0,4,2,7,6][i],0),r,.17,`sawtooth`,.15,{lp:500+s*1500,dest:c}),i===0)for(let t of[0,2,4])this.tone(n(o+t,1),r,60/ay[e]*4.2,`sawtooth`,.032,{lp:900,dest:c,at:.5,det:t*4-4});s>.12&&i%4==0&&this.tone(120,r,.18,`sine`,.55,{to:40,dest:c}),s>.3&&i%8==4&&(this.hiss(r,.2,.26,1500,`bandpass`,c),this.tone(190,r,.1,`triangle`,.2,{to:90,dest:c})),s>.4&&i%2==1&&this.hiss(r,.04,.07,8e3,`highpass`,c),a%8>=4-Math.round(s*4)&&[0,3,6,10,12].includes(i)&&this.tone(n(o+[4,6,7,9,8][(i+a)%5],2),r,.34,`square`,.04,{lp:2600,dest:c}).connect(this.echo),this.next+=60/ay[e]/4,this.step++}}play(e){let t=this.ctx;if(!t||t.state!==`running`)return;let n=t.currentTime,r={hit:.05,kill:.05,pick:.04,shot:.07,arc:.09,beam:.09,chain:.09,boom:.08,bolt:.2}[e]??.02;if(n-(this.last.get(e)??-1)<r)return;this.last.set(e,n);let i=.9+Math.random()*.2;switch(e){case`hit`:this.hiss(n,.04,.09,2500*i,`bandpass`);break;case`kill`:this.tone(220*i,n,.09,`square`,.06,{to:60}),this.hiss(n,.06,.1,900,`lowpass`);break;case`pick`:this.tone(700*i,n,.08,`sine`,.1,{to:1300*i});break;case`coin`:this.tone(990,n,.06,`square`,.05),this.tone(1480,n+.05,.13,`square`,.05);break;case`shot`:this.tone(620*i,n,.08,`square`,.06,{to:160});break;case`arc`:this.hiss(n,.14,.2,700,`bandpass`,this.fxg,3800);break;case`beam`:this.tone(900*i,n,.2,`sawtooth`,.06,{to:220});break;case`chain`:this.hiss(n,.12,.16,3e3,`highpass`),this.tone(1400*i,n,.1,`sawtooth`,.05,{to:300});break;case`boom`:this.hiss(n,.32,.34,700,`lowpass`,this.fxg,80),this.tone(100,n,.28,`sine`,.28,{to:32});break;case`hurt`:this.tone(170,n,.18,`sawtooth`,.24,{to:60}),this.hiss(n,.1,.24,1200,`lowpass`);break;case`level`:[0,4,7,12].forEach((e,t)=>this.tone(sy(69+e),n+t*.06,.26,`triangle`,.16));break;case`chest`:[0,3,7,10,12,15].forEach((e,t)=>this.tone(sy(64+e),n+t*.08,.4,`square`,.07));break;case`evolve`:[0,7,12,16,19,24].forEach((e,t)=>this.tone(sy(57+e),n+t*.1,.9,`sawtooth`,.09,{lp:3e3})),this.hiss(n,1.1,.12,400,`bandpass`,this.fxg,6e3);break;case`special`:this.tone(80,n,.5,`sawtooth`,.22,{to:480,lp:2400}),this.hiss(n,.45,.2,500,`bandpass`,this.fxg,5e3);break;case`boss`:this.tone(55,n,1.7,`sawtooth`,.34,{to:41,lp:700}),this.tone(58,n,1.7,`sawtooth`,.28,{to:43,lp:700});break;case`horn`:this.tone(110,n,1,`sawtooth`,.18,{lp:900,at:.15}),this.tone(116,n,1,`sawtooth`,.14,{lp:900,at:.15});break;case`down`:this.tone(300,n,1.2,`sawtooth`,.22,{to:40,lp:1600});break;case`revive`:[0,7,12].forEach((e,t)=>this.tone(sy(60+e),n+t*.09,.6,`sine`,.2));break;case`ui`:this.tone(520,n,.05,`square`,.05);break;case`buy`:this.tone(420,n,.08,`square`,.07),this.tone(840,n+.06,.14,`square`,.07);break;case`no`:this.tone(150,n,.16,`square`,.08,{to:110});break;case`dig`:this.hiss(n,.06,.24,1800*i,`bandpass`),this.tone(320*i,n,.06,`triangle`,.14,{to:140});break;case`alarm`:[0,.2,.4].forEach(e=>this.tone(740,n+e,.12,`square`,.09))}}},ly=class{ws=null;onMsg=()=>{};onSnap=()=>{};onClose=()=>{};last=``;at=0;open(){return this.close(),new Promise((e,t)=>{let n=new WebSocket(`${location.protocol===`https:`?`wss`:`ws`}://${location.host}/ws`);n.binaryType=`arraybuffer`,this.ws=n;let r=!1;n.onopen=()=>{r=!0,e()},n.onerror=()=>{r||t(Error(`Could not reach the game server. Start it with "npm run dev" or "npm start", then try again.`))},n.onmessage=e=>typeof e.data==`string`?this.onMsg(JSON.parse(e.data)):this.onSnap(e.data),n.onclose=()=>{this.ws===n&&(this.ws=null,r&&this.onClose())}})}send(e){this.ws?.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify(e))}input(e,t,n,r){let i=`${e.toFixed(2)},${t.toFixed(2)}`,a=performance.now();!n&&!r&&(i===this.last&&a-this.at<400||a-this.at<33)||(this.last=i,this.at=a,this.send({t:`input`,x:+e.toFixed(2),y:+t.toFixed(2),s:n,c:r}))}close(){let e=this.ws;this.ws=null,e?.close()}},uy=`underworld-survivors`,dy=uy+`-before`,fy=uy+`-turn`,py=typeof matchMedia<`u`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,my=()=>({v:2,seenIntro:!1,wallet:{obols:0,iron:0,glass:0},heroes:[],hero:`veyra`,circles:1,meta:{},items:[],equipped:{},sigils:{},mastery:{},best:{},runs:0,kills:0,base:ie(),seen:Date.now(),met:[],settings:{master:.8,music:.6,sfx:.7,quality:`high`,tape:!py,shake:!py,numbers:!0,name:`Shade`}}),hy={1:e=>{e.met=p.worlds.slice(0,Math.max(0,Math.floor(Number(e.circles)||1)-1)).flatMap(e=>[...e.enemies.filter(e=>p.enemies.find(t=>t.id===e)?.maxAlive===void 0),e.boss])}},gy=e=>{for(;e.v<2;)hy[e.v]?.(e),e.v++;return e},_y=e=>{try{return localStorage.getItem(e)}catch{return null}},vy=_y(fy),yy=()=>_y(fy)!==vy;function by(){try{let e=JSON.parse(_y(dy)??`null`);return e&&(e.runs>0||e.base.best>1||e.items.length)?gy(e):null}catch{return null}}function xy(e){if(yy())return!1;e.seen=Date.now();try{return localStorage.setItem(uy,JSON.stringify(e)),!0}catch{return!1}}var Sy=()=>{localStorage.removeItem(uy),localStorage.removeItem(dy)},Cy=(e=0)=>Math.min(20,Math.floor(Math.sqrt(e/400))),wy=e=>!!e&&e.cost===0&&!e.unlock,Ty=(e,t,n)=>e.heroes.includes(n)||wy(t.heroes.find(e=>e.id===n));function Ey(e,t,n){let r={};for(let n of t.meta){let t=e.meta[n.id]??0;t&&(r[n.stat]=(r[n.stat]??0)+n.per*t)}let i=Cy(e.mastery[n]);return r.might=(r.might??0)+i*.02,r.maxHp=(r.maxHp??0)+i*.02,A(Object.values(e.equipped).map(t=>e.items.find(e=>e.id===t)),r),function(e){let t={};if(!e||typeof e!=`object`)return t;for(let n of m){let r=e[n];typeof r==`number`&&Number.isFinite(r)&&(t[n]=Math.max(0,Math.min(j[n],n===`amount`||n===`revive`?Math.floor(r):r)))}return t}(r)}function e2(e,t,n){let r=0;e.items.push(...t);let i=new Set(Object.values(e.equipped));for(;e.items.length>80;){let t=e.items.filter(e=>!i.has(e.id)).sort((e,t)=>n(e)-n(t))[0];if(!t)break;r+=n(t),e.items.splice(e.items.indexOf(t),1)}return e.wallet.obols+=r,r}var t2={chase:{name:`Chaser`,does:`Walks straight at you.`,tip:`Keep moving and it never arrives.`},drift:{name:`Drifter`,does:`Floats over walls.`,tip:`Walls will not save you, so use open ground.`},shoot:{name:`Shooter`,does:`Keeps its distance and fires one slow shot.`,tip:`Step sideways.`},charge:{name:`Charger`,does:`Stops, then lunges in a straight line.`,tip:`Move across its path once it stops.`},burst:{name:`Burster`,does:`Explodes a moment after it dies.`,tip:`Leave the red circle.`},split:{name:`Splitter`,does:`Breaks into two small ones when killed.`,tip:`Save wide attacks for the pieces.`},leap:{name:`Leaper`,does:`Crouches, then jumps onto the spot where you stood.`,tip:`Walk out of the red circle before it lands.`},lob:{name:`Bombardier`,does:`Throws bombs over walls at your feet.`,tip:`Keep walking; the circle fills before it blows.`},volley:{name:`Fan shooter`,does:`Fires a spread of shots.`,tip:`Stand back, where the gaps are wider.`},nova:{name:`Ringer`,does:`Stops, glows, then sends shots in every direction.`,tip:`Slip between two shots, or get far away.`},trail:{name:`Fouler`,does:`Leaves burning puddles behind it.`,tip:`Do not lead it in circles around your own escape route.`},mend:{name:`Healer`,does:`Heals every demon near it.`,tip:`Kill it first.`},blink:{name:`Vanisher`,does:`Disappears and steps out right behind you.`,tip:`It pauses when it arrives. Use that moment to turn.`},brood:{name:`Brooder`,does:`Stays back and keeps hatching small demons.`,tip:`Push through to it, or the crowd never ends.`},snipe:{name:`Marksman`,does:`Aims along a red line, then fires a very fast shot.`,tip:`Get off the line before it fires.`},boss:{name:`Lord`,does:``,tip:``}},n2={ring:`a ring of shots`,spiral:`a turning spiral of shots`,charge:`a long charge`,slam:`blasts under your feet`,summon:`calling eight demons`,fan:`a fan of fast shots`};function r2(e){if(e.attackEvery===void 0)return``;let t=e.attackCount??1,n=e.attackDamage??0,r=e.attackEvery;return{mend:`Heals ${n}% every ${r} s`,brood:`Hatches ${t} every ${r} s`,blink:`Every ${r} s`,volley:`${t} shots of ${n} every ${r} s`,nova:`${t} shots of ${n} every ${r} s`,trail:`Puddles of ${n} every ${r} s`}[e.ai]??`${n} damage every ${r} s`}var i2={touch:[`caught you`,`Keep a gap between you and the crowd, and leave before it closes around you.`],drift:[`drifted into you`],shoot:[`shot you`],volley:[`hit you with a spread of shots`],nova:[`hit you with a ring of shots`],snipe:[`hit you with an aimed shot`],charge:[`charged into you`],burst:[`blew up next to you`],leap:[`landed on you`],lob:[`hit you with a bomb`],trail:[`burned you with a puddle`],blink:[`stepped out behind you`],ring:[`hit you with a ring of shots`,`Slip between two shots, or back away to where the gaps are wider.`],spiral:[`hit you with a spiral of shots`,`Back away, where the gaps are wider.`],fan:[`hit you with a fan of fast shots`,`Step sideways as soon as it fires.`],slam:[`blasted the ground under you`,`Keep walking out of the red circles; three come at once.`]},a2=e=>{let[t,n]=i2[e]??i2.touch;return{did:t,tip:n??t2[e]?.tip??i2.touch[1]}};function o2(e,t){let n=e.unlock.need,r=t.worlds[Math.min(n,t.worlds.length)-1].name;switch(e.unlock.feat){case`mine`:return`Dig to depth ${n} in the mine under the Lantern.`;case`lantern`:return`Keep the Lantern burning until wave ${n}.`;case`slayer`:return`Kill ${n.toLocaleString(`en`)} demons in one run.`;case`restraint`:return`Win a Descent ${n>1?`in ${r} or deeper`:`in any circle`} without using your special move.`;case`lords`:return`Kill ${n>=t.bosses.length?`all ${t.bosses.length} lords`:`${n} lords`} in one Boss rush.`}}function s2(e,t){let n=e.unlock.feat;return n===`mine`?t.base.depth:n===`lantern`?t.base.best:null}function c2(e,t,n){let r=t.heroes.filter(r=>r.unlock&&!Ty(e,t,r.id)&&function(e,t,n){let r=e.unlock.need,i=s2(e,t);if(i!==null)return i>=r;if(!n)return!1;switch(e.unlock.feat){case`slayer`:return n.kills>=r;case`restraint`:return n.mode===`descent`&&n.won&&n.circle>=r&&n.casts===0;case`lords`:return n.mode===`bossrush`&&n.lords>=r;default:return!1}}(r,e,n));return e.heroes.push(...r.map(e=>e.id)),r}var l2=`LANTERN.`,u2=1<<20,d2=e=>e&&typeof e==`object`&&!Array.isArray(e)?e:{},f2=e=>Array.isArray(e)?e:[],p2=(e,t,n,r=t)=>typeof e==`number`&&Number.isFinite(e)?Math.max(t,Math.min(n,e)):r,m2=(e,t,n,r=t)=>Math.floor(p2(e,t,n,r)),h2=(e,t,n)=>typeof e==`string`&&e.replace(/[<>\u0000-\u001f]/g,``).trim().slice(0,t)||n,g2=(e,t)=>{let n=d2(e),r={};for(let e of Object.keys(t))if(Object.hasOwn(n,e)){let i=m2(n[e],0,t[e]);i&&(r[e]=i)}return r},_2=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n,16777619);return t>>>0};async function v2(e,t){let n=new Blob([e]).stream().pipeThrough(t).getReader(),r=[],i=0;for(;;){let{done:e,value:t}=await n.read();if(e)break;if((i+=t.length)>u2)throw await n.cancel(),Error(`That code is too large to be a save.`);r.push(t)}let a=new Uint8Array(i),o=0;for(let e of r)a.set(e,o),o+=e.length;return a}var y2=e=>{let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)},b2=e=>Uint8Array.from(atob(e.replace(/-/g,`+`).replace(/_/g,`/`)),e=>e.charCodeAt(0));async function x2(e){let t=Object.fromEntries(e.items.map((e,t)=>[e.id,t])),{rocks:n,...r}=e.base,i=e=>+e.toFixed(2),a={...e,settings:{name:e.settings.name},base:{...r,hp:i(r.hp),timer:i(r.timer),cinders:i(r.cinders)},wallet:{obols:i(e.wallet.obols),iron:i(e.wallet.iron),glass:i(e.wallet.glass)},items:e.items.map(e=>({...e,id:void 0})),equipped:Object.fromEntries(Object.entries(e.equipped).map(([e,n])=>[e,t[n]])),seen:Date.now()},o=new TextEncoder().encode(JSON.stringify(a)),s=0;typeof CompressionStream<`u`&&(o=await v2(o,new CompressionStream(`deflate-raw`)),s=1);let c=new Uint8Array(o.length+5);return c[0]=s,new DataView(c.buffer).setUint32(1,_2(o)),c.set(o,5),l2+y2(c)}async function S2(e,t){let n=e=>/LANTERN\.([A-Za-z0-9_-]+)/.exec(e)?.[1],r=[...new Set([n(e),n(e.replace(/\s+/g,``))])].filter(e=>e!==void 0);if(!r.length)throw Error(`No code found. A code starts with LANTERN and a full stop.`);for(let e of r){let n;try{n=b2(e)}catch{continue}if(n.length<6)continue;let r=n.subarray(5),i;if(new DataView(n.buffer).getUint32(1)===_2(r)){if(n[0]>1)throw Error(`This code comes from a newer version of the game. Refresh this page and try again.`);if(n[0]===1&&typeof DecompressionStream>`u`)throw Error(`This browser is too old to read the code. Update it and try again.`);try{i=d2(JSON.parse(new TextDecoder().decode(n[0]?await v2(r,new DecompressionStream(`deflate-raw`)):r)))}catch{throw Error(`This code is damaged. Make a new one on the other device.`)}if(m2(i.v,0,1e6)>2)throw Error(`This code comes from a newer version of the game. Refresh this page and try again.`);if(m2(i.v,0,1e6)<1)throw Error(`This code is damaged. Make a new one on the other device.`);try{return C2(gy(i),t)}catch{throw Error(`This code is damaged. Make a new one on the other device.`)}}}throw Error(`Part of the code is missing or changed. Copy the whole code and try again.`)}function C2(e,t){let n=d2(e),r=my(),i=d2(n.wallet),a=d2(n.base),o=ie(),s=1e12,c=(e,t)=>Object.fromEntries(e.map(e=>[e.id,t(e)])),l=[],u=new Map;f2(n.items).slice(0,80).forEach((e,t)=>{let n=d2(e),r=n.slot;if(!x.includes(r))return;let i=`t${t.toString(36)}${Math.floor(Math.random()*2**32).toString(36)}`,a=m2(n.sockets,0,3);u.set(t,i),l.push({id:i,slot:r,rarity:m2(n.rarity,0,3),name:h2(n.name,60,`Nameless relic`),level:m2(n.level,0,9999),sockets:a,sigils:((e,t)=>f2(e).filter(e=>typeof e==`string`&&Object.hasOwn(D,e)).slice(0,t))(n.sigils,a),stats:f2(n.stats).slice(0,8).flatMap(e=>{let[t,n]=f2(e);return m.includes(t)?[[t,p2(n,0,50)]]:[]})})});let d={};for(let e of x){let t=d2(n.equipped)[e],r=typeof t==`number`?u.get(t):void 0;r&&l.find(e=>e.id===r).slot===e&&(d[e]=r)}let f=t.heroes.filter(e=>f2(n.heroes).includes(e.id)).map(e=>e.id),p=t.heroes.find(e=>e.id===n.hero&&(wy(e)||f.includes(e.id)))?.id??r.hero,h=d2(a.temp);return{...r,seenIntro:!0,wallet:{obols:p2(i.obols,0,s),iron:p2(i.iron,0,s),glass:p2(i.glass,0,s)},heroes:f,hero:p,circles:m2(n.circles,1,9),meta:g2(n.meta,c(t.meta,e=>e.max)),items:l,equipped:d,sigils:g2(n.sigils,Object.fromEntries(Object.keys(D).map(e=>[e,1e6]))),mastery:g2(n.mastery,c(t.heroes,()=>1e9)),best:Object.fromEntries(t.worlds.flatMap(e=>{let t=p2(d2(n.best)[e.id],0,1e7);return t?[[e.id,t]]:[]})),runs:m2(n.runs,0,1e9),kills:m2(n.kills,0,s),seen:p2(n.seen,0,Date.now(),Date.now()),met:[...t.enemies,...t.bosses].map(e=>e.id).filter(e=>f2(n.met).includes(e)),base:{...o,wave:m2(a.wave,1,1e5),best:m2(a.best,1,1e5),hp:p2(a.hp,0,s,o.hp),timer:p2(a.timer,0,600,o.timer),cinders:p2(a.cinders,0,s),temp:{flame:m2(h.flame,0,1e4),crank:m2(h.crank,0,1e4),stone:m2(h.stone,0,1e4)},auto:a.auto!==!1,up:g2(a.up,c(t.baseUpgrades,e=>e.max)),miners:m2(a.miners,0,1e4),pick:m2(a.pick,1,1e4),depth:m2(a.depth,1,1e4),falls:m2(a.falls,0,1e9)},settings:{...r.settings,name:h2(d2(n.settings).name,16,`Shade`)}}}var w2=e=>e.join(` and `),T2=(e,t)=>t.w.filter(([n,r,i])=>!i&&r>=8&&t.p[e.weapons.find(e=>e.id===n)?.evoWith??``]).map(([e])=>e),E2={arc:`<path d="M4 19C6 8 14 3 21 4c-6 2-11 7-12 15z"/>`,projectile:`<path d="M3 13l10-3-2-5 11 7-11 7 2-5z"/>`,orbit:`<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="19" cy="8" r="3.4"/><circle cx="5" cy="16" r="3.4"/>`,aura:`<circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-dasharray="6 3"/>`,chain:`<path d="M14 1L4 13h6l-3 10L20 9h-7z"/>`,zone:`<ellipse cx="12" cy="17" rx="10" ry="4.5"/><path d="M8 11c0-3 4-3 3-8 4 3 6 5 4 9z"/>`,summon:`<path d="M12 2a8 8 0 0 0-8 8c0 3 1 5 3 6v5h10v-5c2-1 3-3 3-6a8 8 0 0 0-8-8zM9 9a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm6 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/>`,beam:`<path d="M1 10h15l-2-4 9 6-9 6 2-4H1z"/>`,nova:`<path d="M12 1l2.4 7.2L21 5l-3.4 6.4L23 14l-6.600 1.400L17 23l-5-5-5 5 .6-7.600L1 14l5.400-2.600L3 5l6.600 3.200z"/>`,mine:`<circle cx="12" cy="13" r="7"/><path d="M11 1h2v6h-2zM2 12h4v2H2zM18 12h4v2h-4zM4 4l3 3-1.500 1.500-3-3zM20 4l-3 3 1.500 1.500 3-3z"/>`,boomerang:`<path d="M4 20A12 12 0 0 1 20 4 9 9 0 0 0 4 20z"/>`,strike:`<path d="M12 23l-4-9h3L9 1h6l-2 13h3z"/><path d="M3 21h5v2H3zM16 21h5v2h-5z"/>`},e4={might:`<path d="M12 22S2 15 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 7-10 14-10 14z"/>`,haste:`<path d="M5 2h14v4l-5 6 5 6v4H5v-4l5-6-5-6z"/>`,area:`<path d="M2 2h7v3H5v4H2zM22 2h-7v3h4v4h3zM2 22h7v-3H5v-4H2zM22 22h-7v-3h4v-4h3z"/><circle cx="12" cy="12" r="3"/>`,projSpeed:`<path d="M2 6l8 6-8 6zM12 6l9 6-9 6z"/>`,duration:`<path d="M9 9h6v14H9zM12 1c3 3 2 6 0 7-2-1-3-4 0-7z"/>`,amount:`<circle cx="9" cy="8" r="5"/><circle cx="16" cy="15" r="6" opacity=".6"/>`,armor:`<path d="M12 1l9 3v7c0 6-4 10-9 12-5-2-9-6-9-12V4z"/>`,maxHp:`<path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z"/>`,regen:`<path d="M12 1s8 9 8 14a8 8 0 0 1-16 0c0-5 8-14 8-14z"/>`,move:`<path d="M2 14C8 14 12 10 13 3c5 3 9 8 9 14h-9c-5 0-9 0-11-3z"/>`,magnet:`<path d="M4 2h5v10a3 3 0 0 0 6 0V2h5v10a8 8 0 0 1-16 0z"/>`,luck:`<path d="M4 4h16v16H4z"/><g fill="#120b22"><circle cx="8.500" cy="8.500" r="1.800"/><circle cx="15.500" cy="15.500" r="1.800"/><circle cx="12" cy="12" r="1.800"/></g>`,greed:`<circle cx="12" cy="12" r="10"/><path fill="#120b22" d="M9 8h6v8H9z"/>`,growth:`<path d="M2 7l5 5 5-9 5 9 5-5-2 13H4z"/>`,crit:`<path d="M12 5c6 0 10 7 10 7s-4 7-10 7S2 12 2 12s4-7 10-7z"/><circle cx="12" cy="12" r="3.500" fill="#120b22"/>`,revive:`<path d="M12 23V11M12 11C6 11 3 7 3 2c6 0 9 3 9 9zm0 0c6 0 9-4 9-9-6 0-9 3-9 9z" stroke="currentColor" stroke-width="2"/>`},t4={helm:`<path d="M4 21V11a8 8 0 0 1 16 0v10h-6v-7h-4v7z"/>`,armor:`<path d="M7 2l5 3 5-3 5 5-4 4v11H6V11L2 7z"/>`,gloves:`<path d="M6 22V12L3 8l2-2 3 3V3h3v7h1V2h3v8h1V4h3v11l-3 7z"/>`,boots:`<path d="M7 2h7v11l7 4v5H7z"/>`,ring:`<circle cx="12" cy="15" r="7" fill="none" stroke="currentColor" stroke-width="3"/><path d="M8 2h8l2 4-6 4-6-4z"/>`,amulet:`<path d="M4 2c0 9 4 11 8 11s8-2 8-11" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11l5 5-5 7-5-7z"/>`},n4=(e,t)=>`<svg class="ico" viewBox="0 0 24 24" fill="currentColor" style="color:${t}" aria-hidden="true">${e}</svg>`,r4=(e,t)=>n4(E2[e],t),i4=(e,t=`#f3e6cf`)=>n4(e4[e],t),a4=(e,t)=>n4(t4[e],t),o4={small:`<path d="M12 6l4 6-4 6-4-6z"/><path d="M12 6l4 6h-4z" fill="#fff" opacity=".45"/>`,gem:`<path d="M12 1l7 11-7 11-7-11z"/><path d="M12 1l7 11h-7z" fill="#fff" opacity=".45"/>`,coin:`<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="4.500" fill="none" stroke="#120b22" stroke-width="1.500" opacity=".5"/>`,chest:`<path d="M2 11a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v9H2z" fill="#7a3f48"/><path d="M4 6.800h3V20H4zM17 6.800h3V20h-3zM2 11h20v2H2zM10 10h4v5h-4z"/>`,ore:`<path d="M3 20l-1-6 5-5 8-1 6 5 1 7z" fill="#5a5468"/><path d="M8 3l3 6-3 5-3-5zM16 5l2.500 5-2.500 5-2.500-5zM12 11l2 4-2 4-2-4z"/>`,shot:`<circle cx="12" cy="12" r="7"/><circle cx="10" cy="10" r="2.500" fill="#fff" opacity=".6"/>`},s4=(e,t)=>n4(o4[e],t),c4=`#120b22`,l4=`#ff2e4e`,u4=e=>e.toFixed(1),d4=(e,t,n=5.5)=>`<circle cx="${u4(e)}" cy="${u4(t)}" r="${u4(n*1.9)}" fill="${l4}" opacity=".45"/><circle cx="${u4(e)}" cy="${u4(t)}" r="${u4(n)}" fill="#ff8fa8" stroke="${c4}" stroke-width="1.8"/>`,f4=(e,t,n,r=1)=>`<g opacity="${r}"><ellipse cx="${e}" cy="${t}" rx="${n}" ry="${u4(n*.7)}" fill="${l4}" fill-opacity=".4" stroke="${l4}" stroke-width="2.2"/><ellipse cx="${e}" cy="${t}" rx="${u4(n*.5)}" ry="${u4(n*.35)}" fill="${l4}"/></g>`,p4=(e,t,n=1,r=1)=>`<g transform="translate(${u4(e)} ${u4(t)}) scale(${n})" opacity="${r}"><path d="M-9-5-8-14-3-9H3L8-14 9-5Q11 9 0 10-11 9-9-5Z" fill="currentColor" stroke="${c4}" stroke-width="2"/><circle cx="-3.4" cy="-1" r="2" fill="#fff"/><circle cx="3.4" cy="-1" r="2" fill="#fff"/></g>`,m4=(e,t)=>`<ellipse cx="${e}" cy="${t+7}" rx="10" ry="6" fill="#3fe0c8" fill-opacity=".35" stroke="#3fe0c8" stroke-width="2"/><path d="M${e-5} ${t+7}V${t-1}h10v8Z" fill="#f3e6cf"/><circle cx="${e}" cy="${t-5}" r="4.5" fill="#f3e6cf"/>`,h4=(e,t=`#f3e6cf`)=>`<path d="${e}" fill="none" stroke="${t}" stroke-width="2.4" stroke-dasharray="4 4"/>`,g4=e=>`<path d="M${e} 28h12v32h-12Z" fill="#5b3f8c" stroke="${c4}" stroke-width="2"/>`,_4=(e,t,n,r=40,i=32)=>Array.from({length:e},(a,o)=>n(r+Math.cos(o/e*6.283)*t,i+Math.sin(o/e*6.283)*t,o)).join(``),v4=(e,t)=>p4(13,33)+Array.from({length:e},(n,r)=>{let i=(r-(e-1)/2)*t;return d4(13+Math.cos(i)*46,32+Math.sin(i)*46,5)}).join(``),y4=`<path d="M4 24H42M10 33H40M4 42H42" stroke="${l4}" stroke-width="3" opacity=".8"/>`+p4(55,33,1.25),b4={chase:h4(`M26 33H50`)+p4(14,33)+m4(64,32),drift:g4(34)+h4(`M14 26Q40-6 64 24`)+p4(14,34)+p4(40,16,.8,.55)+m4(66,38),shoot:`<path d="M26 32H46" stroke="${l4}" stroke-width="5" opacity=".5"/>`+p4(13,33)+d4(54,32,8),charge:y4,burst:f4(40,34,32)+`<path d="M40 10l5 13 12-7-4 13 15 3-14 6 7 12-14-5-5 12-6-12-13 6 6-13-14-4 14-5-5-12 13 6Z" fill="#ffb13d" stroke="${c4}" stroke-width="2"/>`,split:p4(18,33,1.3,.45)+h4(`M34 28 48 20M34 38 48 46`)+p4(61,18,.8)+p4(61,50,.8),leap:f4(60,44,16)+h4(`M14 30Q38-8 60 38`)+p4(14,42)+p4(38,14,.8,.55),lob:g4(30)+f4(60,46,16)+h4(`M14 28Q36-10 60 38`)+p4(13,42)+`<path d="M46 5l7 7-7 7-7-7Z" fill="#ff8fa8" stroke="${c4}" stroke-width="2"/>`,volley:v4(3,.42),nova:_4(8,24,(e,t)=>d4(e,t,4.6))+p4(40,34,.95),trail:f4(12,40,11,.55)+f4(32,40,12,.8)+f4(53,40,13)+p4(65,30),mend:`<ellipse cx="40" cy="34" rx="36" ry="27" fill="#7dff9a" fill-opacity=".18" stroke="#7dff9a" stroke-width="3"/>`+p4(16,38,.75)+p4(64,38,.75)+p4(40,42)+`<path d="M40 8v16M32 16h16" stroke="#7dff9a" stroke-width="5"/>`,blink:`<g fill="#7a9cff" fill-opacity=".25" stroke="#7a9cff" stroke-width="2.4"><ellipse cx="13" cy="42" rx="11" ry="7"/><ellipse cx="65" cy="42" rx="12" ry="8"/></g>`+p4(13,33,.9,.3)+m4(40,32)+p4(65,32),brood:p4(22,32,1.5)+_4(3,20,(e,t)=>p4(e,t,.62),50,33),snipe:`<path d="M20 32H80" stroke="${l4}" stroke-width="7" opacity=".55"/><path d="M20 32H80" stroke="#fff" stroke-width="2.2"/>`+p4(13,33)+m4(62,31),ring:_4(12,26,(e,t)=>d4(e,t,3.8))+p4(40,34,1.1),spiral:Array.from({length:11},(e,t)=>d4(40+Math.cos(t*.75)*(11+t*1.75),32+Math.sin(t*.75)*(9+t*1.6),3.8)).join(``)+p4(40,33,.7),slam:f4(20,20,14)+f4(60,24,14)+f4(38,48,15),summon:_4(8,25,(e,t)=>p4(e,t,.5))+p4(40,34,1.1),fan:v4(5,.27)},x4=(e,t)=>`<svg class="atk" viewBox="0 0 80 64" style="color:${t}" aria-hidden="true">${b4[e]??``}</svg>`,S4=e=>document.querySelector(e),C4=S4(`#ui`),J=e=>String(e).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),w4=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,Y=e=>e>=1e6?(e/1e6).toFixed(1)+`m`:e>=1e4?(e/1e3).toFixed(1)+`k`:String(Math.floor(e)),X=p,T4=[],E4=matchMedia(`(hover:none) and (pointer:coarse)`).matches,e3=e=>E4?``:` (${e})`;document.documentElement.classList.toggle(`touch`,E4);var Z=function(){let e=my();try{let t=localStorage.getItem(uy);if(!t)return e;let n=gy(JSON.parse(t));return{...e,...n,wallet:{...e.wallet,...n.wallet},base:{...e.base,...n.base},settings:{...e.settings,...n.settings}}}catch{return e}}(),t3=new ly,n3=new cy,Q=function(){try{return new Cv(S4(`#gl`),S4(`#over`))}catch(e){throw C4.innerHTML=`<section class="screen solid"><h2>This browser cannot draw 3D</h2><p>The game needs WebGL 2. Turn on hardware acceleration in your browser settings, or open this page in a current version of Chrome, Edge or Firefox.</p></section>`,e}}(),r3=new ny(S4(`#gl`)),i3=new URLSearchParams(location.search);try{let e=await fetch(`content.json`,{signal:AbortSignal.timeout(4e3)});if(e.ok){let t=await e.json();X=t.content,T4=t.maps}}catch{}var a3=new ae(X,Z.base,Z.wallet,Date.now()%1e9),o3={},s3={descent:{name:`Descent`,desc:`Survive the circle, then kill its lord. Winning opens the next one.`},endless:{name:`Endless`,desc:`No final boss and no mercy. The horde keeps growing until you fall.`},bossrush:{name:`Boss rush`,desc:`All nine lords of hell, one after another.`},rival:{name:`Rival`,desc:`Race AI heroes for souls. Bank kills, then drop a curse on the leader.`}},c3={might:[`Damage`,!0],area:[`Attack size`,!0],projSpeed:[`Projectile speed`,!0],duration:[`Duration`,!0],haste:[`Attack rate`,!0],amount:[`Extra projectiles`,!1],maxHp:[`Health`,!0],regen:[`Healing per second`,!1],armor:[`Armor`,!1],move:[`Move speed`,!0],magnet:[`Pickup range`,!0],luck:[`Luck`,!0],greed:[`Obols and iron`,!0],growth:[`Experience`,!0],crit:[`Critical chance`,!0],revive:[`Revives`,!1]},l3=(e,t)=>`+${c3[e][1]?Math.round(t*100)+`%`:+t.toFixed(1)} ${c3[e][0].toLowerCase()}`,u3={mode:`descent`,world:X.worlds[Math.min(Z.circles,9)-1].id,allies:0,online:!1},$=null,d3,f3=`title`,p3=`title`,m3=`Attack`,h3=`workshop`,g3=``,_3=null,v3=`weapons`,y3=0,b3=0,x3=0,S3=performance.now(),C3=``,w3=null,T3=``,E3={name:``,title:``},e6=null,t6=null,n6=0,r6=!1,i6=(e,t=`var(--amber)`,n=!1,r=2800)=>{let i=document.createElement(`div`);for(i.className=`toast`+(n?` big`:``),i.style.setProperty(`--c`,t),i.textContent=e,S4(`#toasts`).append(i);S4(`#toasts`).children.length>4;)S4(`#toasts`).firstChild.remove();setTimeout(()=>i.remove(),r)},a6=e=>{let t=T4.find(t=>t.id===e.world)??g(X.worlds.find(t=>t.id===e.world)??X.worlds[0]),n=X.heroes.filter(t=>t.id!==e.hero).sort(()=>Math.random()-.5),r=[`Vesper`,`Moth`,`Requiem`];return new ne({content:X,map:_(X,t),mode:e.mode,seed:Math.floor(Math.random()*2**31),pauseOnLevel:!0,minutes:e.minutes,players:[{name:Z.settings.name,hero:e.hero,bot:e.bot,bonus:e.bonus??Ey(Z,X,e.hero)},...n.slice(0,e.allies).map((e,t)=>({name:r[t],hero:e.id,bot:!0,bonus:Ey(Z,X,``)}))]})},o6=(e,t=!1)=>({view:Tv(e),sim:e,net:null,mode:e.mode,world:e.map.world.id,paused:!1,test:t,endT:0,started:!0}),s6=()=>{let e=X.worlds[Math.floor(Math.random()*Z.circles)],t=X.heroes[Math.floor(Math.random()*X.heroes.length)];d3=o6(a6({mode:`endless`,world:e.id,hero:t.id,allies:0,bot:!0,bonus:{maxHp:9,might:.6,regen:5}}));for(let e=0;e<900;e++)d3.sim.step(),d3.sim.fx.length=0},c6=()=>`<div class="wallet"><span><b>${Y(Z.wallet.obols)}</b> obols</span><span><b>${Y(Z.wallet.iron)}</b> iron</span><span><b>${Y(Z.wallet.glass)}</b> hellglass</span></div>`,l6=(e,t=c6())=>`<div class="bar"><button class="btn small" data-act="back">Back</button><h2>${e}</h2><span class="grow"></span>${t}</div>`,u6={damage:[`The lamp burns whiter, grows tongues of fire and throws thicker bolts.`,e=>`${Y(e)} damage from bolts`],rate:[`The brass wheel on the front gains cogs. It turns as fast as the tower fires.`,e=>`${Y(e)} bolts fired`],range:[`The teal ring marks how far bolts reach. A mast of lenses rises above the roof.`,e=>`${Y(e)} hits beyond the starting range`],multishot:[`Each level hangs another lamp on an arm. Each lamp fires its own bolt.`,e=>`${Y(e)} damage from the extra lamps`],crit:[`Burning eyes open on the roof. A thick red bolt is a critical hit for 2.5 times the damage.`,e=>`${Y(e)} critical hits`],tesla:[`Each level adds a gargoyle on the wall. Blue lightning leaps from the one that struck.`,e=>`${Y(e)} damage from lightning`],hp:[`Black buttresses and heavier courses of stone climb the tower.`,e=>`${Y(e)} damage soaked up`],regen:[`Green imps walk the scaffold. When the wall is hurt they stop to hammer it.`,e=>`${Y(e)} health repaired`],armor:[`Steel plates are riveted on, from the bottom up. Sparks fly when they turn a blow.`,e=>`${Y(e)} damage blocked`],thorns:[`A ring of spikes at the foot of the wall. White flashes stab whatever hits it.`,e=>`${Y(e)} damage returned`],frost:[`Ice spreads around the tower. Demons turn pale and slow inside it.`,e=>`${Y(e)} seconds of demons slowed`],tithe:[`A chest beside the tower fills up. Coins burst from every kill.`,e=>`${Y(e)} extra obols`],cinder:[`A bed of embers in iron jaws. Sparks burst from every kill.`,e=>`${Y(e)} extra cinders`],smelter:[`A furnace behind the tower gains chimneys. It speeds up your miners, so it needs at least one.`,e=>`${Y(e)} extra iron`],supply:[`A crane and crates behind the tower. Every fifth wave it launches in a burst of teal and heals you if you are in a solo run.`,e=>`${Y(e)} healing launched`]},d6=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,f6=matchMedia(`(display-mode: standalone)`).matches||navigator.standalone===!0,p6=null;addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),p6=e}),addEventListener(`appinstalled`,()=>{p6=null,i6(`Installed. You can open the game from its own icon.`,`var(--teal)`,!0)}),`serviceWorker`in navigator&&navigator.serviceWorker.register(`./sw.js`).catch(()=>{}),f6&&navigator.storage?.persist?.().catch(()=>{});var m6={code:``,typed:``,error:``,found:null},h6=()=>`<div class="panel"><h3>Load progress here</h3><p>On your other device, open Settings, then Move your progress. ${f6&&d6?`Copy the code there and paste it below. Links open in the browser, not in this app.`:`Send yourself the link and open it here, or paste the code below.`}</p><label for="cd">Code or link</label><textarea id="cd" rows="3" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="LANTERN.">${J(m6.typed)}</textarea><p class="warn" role="alert">${J(m6.error)}</p><div class="bar"><button class="btn go" data-act="readCode">Check code</button></div></div>`,g6=()=>{let e=typeof navigator.share==`function`;return`<div class="panel"><h3>Send progress from here</h3>${m6.code?`<p>This is a copy of your progress right now. Later play is not included, so make a new one each time you switch.</p><div class="bar">${e?`<button class="btn" data-act="shareLink">Share link</button>`:``}<button class="btn" data-act="copyLink">Copy link</button><button class="btn" data-act="copyCode">Copy code</button></div><label for="mine">Your code</label><textarea id="mine" rows="3" readonly spellcheck="false">${m6.code}</textarea><p class="muted">Anyone with the code gets a copy of your progress. They cannot change yours.</p>`:`<p>There is nothing to send yet. Play a run first.</p>`}</div>`};async function _6(){try{m6.code=Z.runs||Z.base.best>1||Z.items.length?await x2(Z):``}catch{m6.code=``}}async function v6(){m6.found=null,m6.error=m6.typed=``,await _6(),ib(`transfer`)}async function y6(e){m6.typed=e,m6.error=``;try{m6.found=await S2(e,X),m6.typed=``}catch(e){m6.found=null,m6.error=e.message}ib(`transfer`)}async function b6(){let e=location.hash;e.startsWith(`#save=`)&&(history.replaceState(null,``,location.pathname+location.search),$||_3?i6(`End this run first, then open the link again.`,`var(--red)`,!0):(await v6(),await y6(e)))}function x6(e){(function(e,t){let n=JSON.stringify({...t,seen:Date.now()});try{return localStorage.setItem(dy,n),localStorage.setItem(uy,JSON.stringify({...e,settings:{...t.settings,name:e.settings.name}})),localStorage.setItem(fy,String(Date.now())),!0}catch{return!1}})(e,Z)?(Eb=!0,location.reload()):i6(`This browser would not save the progress. Nothing was changed.`,`var(--red)`,!0)}async function S6(e,t){try{await navigator.clipboard.writeText(e),i6(t,`var(--teal)`)}catch{let e=S4(`#mine`);(e||=(ib(`transfer`),S4(`#mine`))).focus(),e.select(),i6(`Copying was blocked. The code is selected, so copy it by hand.`,`var(--amber)`,!0)}}var C6=()=>`${location.origin}${location.pathname}#save=${m6.code}`,w6=[`When you died, a clerk stamped your name and pointed down.`,`Nine circles. Nine lords. Nobody has ever filed an appeal.`,`You found a lantern at the gate, still burning. The damned gather around it.`,`So keep it lit. Take a blade. Go down, and make them hear you.`],T6=e=>{let t=X.weapons.find(t=>t.id===e);return`<span title="${J(t.name)}: ${J(t.desc)}">${r4(t.behaviour,t.color)}</span>`},E6=e=>{let t=e.filter(e=>Z.met.includes(e)),n=e.length-t.length,r=t.map(e=>J(X.enemies.find(t=>t.id===e)?.name)).join(`, `);return t.length?n?`${r}, and ${n} not met yet`:r:`${n} demons, none met yet`},eb=null,tb=e=>{if(!e.unlock)return String(e.cost);let t=s2(e,Z);return t===null?`Feat`:`${t}/${e.unlock.need}`};function nb(){let e=c2(Z,X);for(let t of e)i6(`${t.name} joins you`,t.look.glow,!0,6e3);e.length&&(n3.play(`evolve`),Eb||xy(Z),f3===`hero`&&ab())}var rb={intro:()=>`<section class="screen intro"><p>${w6[y3]}</p><div class="bar"><button class="btn go" data-act="introNext" autofocus>${y3<w6.length-1?`Continue`:`Begin`}</button><button class="btn" data-act="introSkip">Skip intro</button><button class="btn" data-act="transfer">I have a code</button></div></section>`,title:()=>`<section class="screen title veil"><h1 class="logo"><span>Underworld</span><span><img src="icons/lantern.svg" alt="" width="312" height="460">Survivors</span></h1><nav class="menu"><button data-act="go" data-v="mode" autofocus>Descend</button><button data-act="go" data-v="base">The Last Lantern</button><button data-act="go" data-v="armory">Armory</button><button data-act="go" data-v="pacts">Pacts</button><button data-act="go" data-v="codex">Codex</button><button data-act="go" data-v="settings">Settings</button></nav></section>`,mode:()=>`<section class="screen solid">${l6(`Choose how to die`)}<div class="body scroll"><div class="modes">${Object.keys(s3).map(e=>`<button class="pick" data-act="mode" data-v="${e}" aria-pressed="${u3.mode===e}"><h3>${s3[e].name}</h3><span>${s3[e].desc}</span></button>`).join(``)}</div><div class="panel bar"><h3>${u3.mode===`rival`?`AI rivals`:`AI allies`}</h3><div class="tabs">${[0,1,2,3].filter(e=>u3.mode!==`rival`||e).map(e=>`<button data-act="allies" data-v="${e}" aria-pressed="${u3.allies===e}">${e||`None`}</button>`).join(``)}</div><span class="muted grow">${u3.mode===`rival`?`Rivals level up, use specials and curse you back.`:`Allies fight beside you and can revive you. More heroes also means a bigger horde.`}</span></div></div><div class="bar foot"><button class="btn go" data-act="go" data-v="circle">Choose a circle</button></div></section>`,circle:()=>{let e=X.worlds.find(e=>e.id===u3.world),t=T4.find(e=>e.id===u3.world),n=e??X.worlds.find(e=>e.id===t?.world)??X.worlds[0],r=X.bosses.find(e=>e.id===n.boss);return`<section class="screen solid">${l6(`Choose a circle`)}<div class="split"><div class="shaft">${X.worlds.map((e,t)=>`<button class="ledge" style="--n:${t};--w:${e.wall};--g:${e.ground};--a:${e.accent}" data-act="world" data-v="${e.id}" aria-pressed="${u3.world===e.id}" ${t<Z.circles?``:`disabled`}><span><b>${J(e.name)}</b><small>${t<Z.circles?J(e.sin):`Sealed`}</small></span><i lang="ja">${J(e.kanji)}</i></button>`).join(``)}</div><div class="facts scroll"><h2>${J(t?.name??n.name)}</h2><p>${J(t?`A custom map set in ${n.name}.`:n.blurb)}</p><dl><dt>${J(n.terrainName)}</dt><dd>${J(n.terrainDesc)}</dd><dt>Lord</dt><dd>${Z.met.includes(r.id)?`${J(r.name)}, ${J(r.title)}`:`Not met yet`}</dd><dt>Horde</dt><dd>${E6(n.enemies)}</dd><dt>Best time</dt><dd>${Z.best[n.id]?w4(Z.best[n.id]):`Not attempted`}</dd></dl>${T4.length?`<h3>Custom maps</h3><div class="tabs">${T4.map(e=>`<button data-act="world" data-v="${J(e.id)}" aria-pressed="${u3.world===e.id}">${J(e.name)}</button>`).join(``)}</div>`:``}</div></div><div class="bar foot"><button class="btn go" data-act="${u3.online?`onlineWorld`:`go`}" data-v="hero">${u3.online?`Use this circle`:`Choose a hero`}</button></div></section>`},hero:()=>{let e=X.heroes.find(e=>e.id===Z.hero),t=X.weapons.find(t=>t.id===e.weapon),n=Ty(Z,X,e.id),r=Cy(Z.mastery[e.id]??0);return`<section class="screen veil pickhero">${l6(`Choose a hero`)}<div class="sheet scroll"><div class="heroes">${X.heroes.map(t=>`<button class="face ${Ty(Z,X,t.id)?``:`locked`}" style="--c:${t.look.glow}" data-act="hero" data-v="${t.id}" aria-pressed="${t.id===e.id}" aria-label="${J(t.name)}"><img src="${o3[t.id]??``}" alt="">${Ty(Z,X,t.id)?``:`<small>${tb(t)}</small>`}</button>`).join(``)}</div><div><h2 style="color:${e.look.glow}">${J(e.name)}</h2><p>${J(e.title)}. ${e.role}.</p></div><p class="muted">${J(e.lore)}</p><div class="kit">${r4(t.behaviour,t.color)}<div><b>${J(t.name)}</b><br>${J(t.desc)}</div></div><div class="kit">${r4(`nova`,e.look.glow)}<div><b>${J(e.special.name)}</b>${e3(`Space`)}<br>${J(e.special.desc)}</div></div><div><p>Can learn</p><div class="pool">${e.pool.map(T6).join(``)}</div></div><p>${e.hp} health, ${e.speed} speed${e.armor?`, ${e.armor} armor`:``}. Mastery ${r}${r?` (+${r*2}% damage and health)`:``}${r<20?`, next at ${Y(400*(r+1)**2)} kills`:``}.</p></div><div class="bar foot start">${n?`<button class="btn go" data-act="${u3.online?`onlineHero`:`start`}">${u3.online?`Use this hero`:`Descend`}</button>`:e.unlock?`<div class="feat" style="--c:${e.look.glow}"><b>Free ${J(e.name)} with a feat</b><span>${J(o2(e,X))}</span>${s2(e,Z)===null?``:`<div class="hp"><i style="width:${s2(e,Z)/e.unlock.need*100}%"></i></div><span>${s2(e,Z)} of ${e.unlock.need} so far</span>`}</div>`:`<button class="btn go" data-act="unlock" ${Z.wallet.obols<e.cost?`disabled`:``}>Free ${J(e.name)} for ${e.cost} obols</button>${Z.wallet.obols<e.cost?`<span class="muted">You need ${Math.ceil(e.cost-Z.wallet.obols)} more.</span>`:``}`}</div></section>`},watch:()=>{let e=X.baseUpgrades.find(e=>e.id===Q.focus)??X.baseUpgrades[0],t=a3.s.up[e.id]??0,n=a3.upCost(e.id),r=t=>e.unit===`%`?Math.round(t*100)+`%`:+t.toFixed(2)+e.unit;return`<section class="screen watch"><div class="bar"><button class="btn small" data-act="back">Back</button><h2>The siege</h2><span class="grow"></span><div id="wal">${c6()}</div></div><div class="siege"><b id="bwave"></b><div class="hp"><i id="whp"></i></div><span id="bhp"></span><span class="muted" id="wfoes"></span></div>
    <div class="panel sheet2"><div class="chips scroll" role="group" aria-label="Upgrades">${X.baseUpgrades.map(t=>`<button data-act="look" data-v="${t.id}" aria-pressed="${t.id===e.id}" class="${a3.s.up[t.id]?``:`none`}">${J(t.name)} <b>${a3.s.up[t.id]??0}</b></button>`).join(``)}</div>
    <div class="about"><p><b>${J(e.desc)}:</b> ${r(e.base+e.per*t)}${n.maxed?` (last level)`:`, next ${r(e.base+e.per*(t+1))}`}</p><p>${u6[e.id]?.[0]??``}${t||Q.preview===e.id?``:` <span class="warn">You do not own this yet.</span>`}</p><p class="muted" id="wdid"></p></div>
    <div class="bar"><button class="btn go small" data-act="up" data-v="${e.id}" data-ob="${n.obols}" data-ir="${n.iron}" ${n.maxed?`disabled data-max`:``}>${n.maxed?`Last level reached`:`${t?`Upgrade`:`Build`} for ${Y(n.obols)} obols${n.iron?`, ${n.iron} iron`:``}`}</button><button class="btn small" data-act="zoom" aria-pressed="${Q.close}">${Q.close?`Whole battle`:`Close up`}</button><button class="btn small" data-act="preview" data-v="${e.id}" aria-pressed="${Q.preview===e.id}">${Q.preview===e.id?`Stop preview`:`Preview last level`}</button></div></div></section>`},base:()=>{let e=a3.s,t=``;return h3===`workshop`&&(t=`<div class="tabs">${[`Attack`,`Defense`,`Utility`].map(e=>`<button data-act="btab" data-v="${e}" aria-pressed="${m3===e}">${e}</button>`).join(``)}</div><div class="list scroll">${X.baseUpgrades.filter(e=>e.group===m3).map(t=>{let n=a3.upCost(t.id),r=e.up[t.id]??0,i=t.base+t.per*r,a=e=>t.unit===`%`?Math.round(e*100)+`%`:+e.toFixed(2)+t.unit;return`<button class="row" data-act="up" data-v="${t.id}" data-ob="${n.obols}" data-ir="${n.iron}" ${n.maxed?`disabled data-max`:``}><div><b>${J(t.name)}</b> ${r}<small>${J(t.desc)}: ${a(i)}${n.maxed?``:` to ${a(i+t.per)}`}</small></div><span class="price">${n.maxed?`Max`:`${Y(n.obols)} obols${n.iron?`<br>${n.iron} iron`:``}`}</span></button>`}).join(``)}</div><div class="panel"><div class="bar"><h3>Cinders: <span id="cind"></span></h3><span class="grow"></span><label class="bar"><input type="checkbox" data-act="auto" ${e.auto?`checked`:``}> Spend automatically</label></div><p class="muted">These boosts last until the tower falls.</p><div class="bar">${Object.keys(re).map(e=>`<button class="btn small" data-act="temp" data-v="${e}" title="${re[e].desc}">${re[e].name} (${a3.tempCost(e)})</button>`).join(``)}</div></div>`),h3===`dig`&&(t=`<div class="panel"><div class="bar"><h3>Depth ${e.depth}</h3><span class="muted grow">${E4?`Tap`:`Click`} rock to break it. Clear the face to dig deeper.</span></div><br><div class="rocks">${e.rocks.map((e,t)=>`<button class="rock ${e.hp>0?e.kind:`gone`}" data-act="dig" data-v="${t}" ${e.hp>0?``:`disabled`} aria-label="${e.hp>0?`${e.kind}, ${e.hp} left`:`cleared`}">${e.hp>0?e.hp:``}</button>`).join(``)}</div></div><div class="list"><button class="row" data-act="pickaxe" data-ir="${a3.pickCost()}"><div><b>Pickaxe ${e.pick}</b><small>Breaks ${e.pick} rock per strike</small></div><span class="price">${Y(a3.pickCost())} iron</span></button><button class="row" data-act="miner" data-ob="${a3.minerCost()}"><div><b>Miners: ${e.miners}</b><small>${a3.ironPerMinute().toFixed(1)} iron per minute, even while the game is closed</small></div><span class="price">${Y(a3.minerCost())} obols</span></button></div>`),h3===`forge`&&(t=`<div class="list"><button class="row" data-act="forge" data-ir="${X.base.forgeIron}" data-gl="${X.base.forgeGlass}"><div><b>Forge an item</b><small>Etched or better. Stronger as you open deeper circles.</small></div><span class="price">${X.base.forgeIron} iron<br>${X.base.forgeGlass} hellglass</span></button><button class="row" data-act="sigil" data-ir="25" data-gl="1"><div><b>Cut a sigil</b><small>A random stone for socketed items</small></div><span class="price">25 iron<br>1 hellglass</span></button></div><div class="panel"><h3>Your sigils</h3>${Object.keys(D).filter(e=>Z.sigils[e]).map(e=>`<p><b style="color:${D[e].color}">${D[e].name}</b> x${Z.sigils[e]}, ${l3(D[e].stat,D[e].value)}</p>`).join(``)||`<p class="muted">None yet. Cut one, then set it into an item with a socket in the Armory.</p>`}</div>`),`<section class="screen veil">${l6(`The Last Lantern`,`<div id="wal">${c6()}</div>`)}<div class="basecol"><div class="panel"><div class="bar"><h3 id="bwave"></h3><span class="grow muted" id="bbest"></span><span id="bhp"></span><button class="btn small" data-act="watch">Watch the siege</button></div></div><div class="tabs">${[[`workshop`,`Workshop`],[`dig`,`Dig site`],[`forge`,`Forge`]].map(([e,t])=>`<button data-act="baseTab" data-v="${e}" aria-pressed="${h3===e}">${t}</button>`).join(``)}</div>${t}</div></section>`},armory:()=>{let e=Z.items.find(e=>e.id===g3),t=new Set(Object.values(Z.equipped)),n=Ey(Z,X,Z.hero);return`<section class="screen solid">${l6(`Armory`)}<div class="gear"><div class="scroll facts">${x.map(e=>{let t=Z.items.find(t=>t.id===Z.equipped[e]);return`<button class="row" data-act="sel" data-v="${t?.id??``}" ${t?``:`disabled`}>${a4(e,t?C[t.rarity]:`#6b5a86`)}<div><b>${t?J(t.name):`No ${e}`}</b></div></button>`}).join(``)}</div><div class="scroll">${Z.items.length?`<div class="bag">${[...Z.items].sort((e,t)=>t.rarity-e.rarity||t.level-e.level).map(e=>`<button class="cell" style="--c:${C[e.rarity]}" data-act="sel" data-v="${e.id}" aria-pressed="${e.id===g3}" aria-label="${J(e.name)}">${a4(e.slot,C[e.rarity])}${t.has(e.id)?`<u>On</u>`:``}</button>`).join(``)}</div>`:`<p class="muted">Your bag is empty. Elites, bosses and chests drop items during a run, or forge one at the Lantern.</p>`}</div><div class="scroll facts">${e?`<div class="panel">${(e=>`<h3 style="color:${C[e.rarity]}">${J(e.name)}</h3><p class="muted">${S[e.rarity]} ${e.slot}, level ${e.level}</p>${e.stats.map(([e,t])=>`<p>${l3(e,t)}</p>`).join(``)}${Array.from({length:e.sockets},(t,n)=>`<p style="color:${D[e.sigils[n]]?.color??`var(--dim)`}">${e.sigils[n]?`${D[e.sigils[n]].name}: ${l3(D[e.sigils[n]].stat,D[e.sigils[n]].value)}`:`Empty socket`}</p>`).join(``)}`)(e)}</div><button class="btn go" data-act="equip" data-v="${e.id}">${t.has(e.id)?`Take off`:`Equip`}</button>${e.sigils.length<e.sockets?Object.keys(D).filter(e=>Z.sigils[e]).map(e=>`<button class="btn small" data-act="socket" data-v="${e}">Set ${D[e].name}</button>`).join(``):``}<button class="btn small" data-act="sell" data-v="${e.id}" ${t.has(e.id)?`disabled`:``}>Sell for ${k(e)} obols</button>`:`<p class="muted">Select an item to see it here.</p>`}<h3>Total bonuses</h3>${Object.keys(n).filter(e=>n[e]).map(e=>`<p>${l3(e,n[e])}</p>`).join(``)||`<p class="muted">None yet.</p>`}${Z.items.some(e=>e.rarity===0&&!t.has(e.id))?`<button class="btn small" data-act="sellWorn">Sell all Worn items</button>`:``}</div></div></section>`},pacts:()=>`<section class="screen solid">${l6(`Pacts`)}<p>Permanent bargains. They apply to every hero, in every mode.</p><div class="list scroll">${X.meta.map(e=>{let t=Z.meta[e.id]??0,n=Math.floor(e.cost*e.costMul**t),r=t>=e.max;return`<button class="row" data-act="pact" data-v="${e.id}" ${r||Z.wallet.obols<n?`disabled`:``}>${i4(e.stat,`#ffb13d`)}<div><b>${J(e.name)}</b> ${t}/${e.max}<small>${t?l3(e.stat,e.per*t):l3(e.stat,e.per)+` per level`}</small></div><span class="price">${r?`Sealed`:Y(n)}</span></button>`}).join(``)}</div></section>`,codex:()=>{let e=``;return v3===`weapons`&&(e=X.weapons.map(e=>`<div class="row">${r4(e.behaviour,e.color)}<div><b>${J(e.name)}</b><small>${J(e.desc)}</small><small style="color:var(--amber)">Evolves into ${J(e.evoName)} with ${J(X.passives.find(t=>t.id===e.evoWith)?.name)}</small></div></div>`).join(``)),v3===`relics`&&(e=X.passives.map(e=>`<div class="row">${i4(e.stat,`#ffb13d`)}<div><b>${J(e.name)}</b><small>${J(e.desc)}. ${l3(e.stat,e.per)} per level, up to ${e.max}.</small></div></div>`).join(``)),v3===`demons`&&(e=function(){let e=eb??=Q.demonPortraits(X),t=new Set(Z.met),n=[...X.enemies,...X.bosses],r=t=>`<img src="${e[t]??``}" alt="">`,i=e=>`${e.filter(e=>t.has(e)).length} of ${e.length} met`,a=(e,t,n=``)=>`<div class="row demon unmet ${n}">${r(e)}<span class="atk">?</span><div><b>Unknown ${t}</b><small>Meet it in a run to reveal it.</small></div></div>`;return`<h3>How demons attack</h3><p class="muted">Red marks on the ground always mean danger. Demons and lords appear here once you have seen them in a run: ${i(n.map(e=>e.id))}.</p>${Object.keys(t2).map(e=>{let n=X.enemies.filter(t=>t.ai===e),i=n.find(e=>t.has(e.id));return i?`<div class="row demon">${r(i.id)}${x4(e,J(i.color))}<div><b>${t2[e].name}</b><small>${t2[e].does}</small><small class="tip">${t2[e].tip}</small></div></div>`:n.length?a(n[0].id,`attack`):``}).join(``)}
    ${X.worlds.map(e=>{let n=X.bosses.find(t=>t.id===e.boss);return`<h3>${J(e.name)} <small class="muted">${i([...e.enemies,n.id])}</small></h3>${e.enemies.map(e=>X.enemies.find(t=>t.id===e)).map(e=>t.has(e.id)?`<div class="row demon">${r(e.id)}${x4(e.ai,J(e.color))}<div><b>${J(e.name)}</b> <span class="tip">${t2[e.ai].name}</span><small>${e.hp} health, ${e.damage} on touch, speed ${e.speed}</small>${r2(e)?`<small>${r2(e)}</small>`:``}</div></div>`:a(e.id,`demon`)).join(``)}${t.has(n.id)?`<div class="row demon lord">${r(n.id)}<div><b>${J(n.name)}</b> <span class="tip">Lord</span><small>${J(n.title)}</small></div><div class="atks">${n.attacks.map(e=>`<figure>${x4(e,J(n.color))}<figcaption>${n2[e]}</figcaption></figure>`).join(``)}</div></div>`:a(n.id,`lord`,`lord`)}`}).join(``)}`}()),v3===`drops`&&(e=function(){let e=e=>J(X.passives.find(t=>t.stat===e)?.name),t=(e,t,n,r,i)=>`<div class="row drop">${e}<div><b>${n}</b> <span style="color:${t}">${r}</span><small>${i}</small></div></div>`,n=(e,n,r,i)=>t(s4(e===N.soul?`small`:e===N.obol?`coin`:`gem`,yv[e]),yv[e],n,r,i),r=yv[N.chest];return`<h3>Dropped by demons</h3><p class="muted">Walk close and drops fly to you. ${e(`magnet`)} widens your reach. You keep obols, iron, hellglass and gear even if you die.</p>${[n(N.soul,`Experience`,`Small teal gem`,`Fills the bar at the top of the screen. A full bar is a level and a new card. Elites give 12 times as much. In Rival mode it is also your score.`),n(N.heal,`Healing`,`Red gem`,`Restores 25 health, or 40 from a chest on the map.`),n(N.obol,`Obols`,`Gold coin`,`Money for heroes, pacts, the Lantern and rising again. ${e(`greed`)} adds more.`),n(N.iron,`Iron`,`Orange gem`,`For the Lantern, the forge and your pickaxe. ${e(`greed`)} adds more.`),n(N.glass,`Hellglass`,`Pale blue gem`,`Rare. Forges gear and cuts sigils. Lords always drop it and ore sometimes does.`),n(N.item,`Gear`,`Blue gem`,`An item to wear from the Armory. The message that pops up is coloured by how rare it is.`),n(N.magnet,`Magnet`,`Purple gem`,`Pulls in every drop on the map except chests. Lords always leave one.`),n(N.bomb,`Bomb`,`Pale yellow gem`,`Blasts every demon around you. Lords take half as much.`)].join(``)}
    <h3>Chests and ore</h3>${[t(s4(`chest`,r),r,`Upgrade chest`,`Glowing chest`,`Dropped by elites and lords. Raises one of your weapons or relics, sometimes three or five, and adds 10 obols. It evolves a level 8 weapon instead if you hold its matching relic. A white diamond marks it on the minimap, and a white arrow points to it when it is off screen.`),t(s4(`chest`,`#b98a3c`),r,`Map chest`,`Chest without a glow`,`Found on the map from the start. Holds obols, plus gear or healing. It does not upgrade weapons. A small white square on the minimap.`),t(s4(`ore`,`#ffb070`),`#ffb070`,`Ore`,`Rock with orange crystals`,`Stand beside it for about two seconds to break it for iron, and sometimes hellglass. An orange square on the minimap.`)].join(``)}
    <h3>Not a drop</h3>${t(s4(`shot`,`#ff8ac0`),`#ff8ac0`,`Demon shot`,`Pink ball`,`Hurts you. Step out of its way.`)}`}()),v3===`how`&&(e=`<div class="panel"><h3>Fighting</h3><p>${E4?`Drag anywhere to move. Weapons fire on their own. Tap the large button for your special; it works while you move.`:`Move with WASD, arrows, a gamepad stick or by dragging. Weapons fire on their own. Space uses your special.`}</p></div><div class="panel"><h3>Evolving</h3><p>Raise a weapon to level 8, hold its matching relic, then open a chest from an elite.</p></div><div class="panel"><h3>Mining</h3><p>Stand beside glowing ore for two seconds to break it.</p></div><div class="panel"><h3>The Lantern</h3><p>It fights while you do. ${E4?`Tap Help`:`Press B`} in a run to spend that run's obols on help.</p></div><div class="panel"><h3>Rival</h3><p>Every kill charges your curse. ${E4?`Tap Curse`:`Press Q`} to drop a horde on the leader.</p></div>`),`<section class="screen solid">${l6(`Codex`)}<div class="tabs">${[[`how`,`How to play`],[`drops`,`Drops`],[`weapons`,`Weapons`],[`relics`,`Relics`],[`demons`,`Demons`]].map(([e,t])=>`<button data-act="codex" data-v="${e}" aria-pressed="${v3===e}">${t}</button>`).join(``)}</div><div class="list scroll">${e}</div></section>`},transfer:()=>{let e=by();return`<section class="screen solid">${l6(`Move your progress`,``)}<div class="scroll move">
    ${m6.found?function(e){let t=(t,n)=>`<tr><th scope="row">${t}</th><td>${n(Z)}</td><td>${n(e)}</td></tr>`;return`<div class="panel"><h3>Replace the progress on this device?</h3><table><thead><tr><td></td><th scope="col">This device</th><th scope="col">The code</th></tr></thead><tbody>${t(`Circle reached`,e=>String(e.circles))}${t(`Runs`,e=>Y(e.runs))}${t(`Demons killed`,e=>Y(e.kills))}${t(`Obols`,e=>Y(e.wallet.obols))}${t(`Heroes`,e=>String(X.heroes.filter(t=>Ty(e,X,t.id)).length))}${t(`Gear`,e=>String(e.items.length))}${t(`Lantern best wave`,e=>String(e.base.best))}</tbody></table><p>The code was made on ${new Date(e.seen).toLocaleString([],{dateStyle:`medium`,timeStyle:`short`})}. Your volume and graphics settings stay as they are. You can undo this afterwards.</p><div class="bar"><button class="btn go" data-act="loadCode">Replace and load</button><button class="btn" data-act="dropCode">Cancel</button></div></div>`}(m6.found):`${m6.code?g6()+h6():h6()+g6()}
    ${e?`<div class="panel"><h3>Undo the last load</h3><p>The progress it replaced is still here: ${e.runs} ${e.runs===1?`run`:`runs`}, circle ${e.circles}, Lantern best wave ${e.base.best}. Undoing swaps the two.</p><div class="bar"><button class="btn" data-act="undoLoad">Bring it back</button></div></div>`:``}`}</div></section>`},install:()=>`<section class="screen solid">${l6(`Install as an app`,``)}<div class="scroll move"><div class="panel">${d6?`<p>The installed game opens full screen from its own icon and works offline.</p><ol class="steps">${m6.code?`<li>The installed game starts with a separate save, so copy your progress first.<div class="bar"><button class="btn go" data-act="copyCode">Copy code</button></div></li>`:``}<li>Open your browser’s share menu and choose <b>Add to Home Screen</b>.</li>${m6.code?`<li>Open the new icon, tap <b>I have a code</b> and paste.</li>`:``}</ol>`:`<p>Open your browser’s menu and choose <b>Install</b> or <b>Add to Home screen</b>. If neither is there, try Chrome or Edge.</p><p>The installed game opens in its own window, works offline and keeps your progress.</p>`}</div></div></section>`,settings:()=>{let e=Z.settings;return`<section class="screen solid">${l6(`Settings`)}<div class="form"><label for="nm">Your name</label><input id="nm" type="text" maxlength="16" data-set="name" value="${J(e.name)}">${[`master`,`music`,`sfx`].map(t=>`<label for="v${t}">${{master:`Overall volume`,music:`Music`,sfx:`Sound effects`}[t]}</label><input id="v${t}" type="range" min="0" max="1" step="0.05" data-set="${t}" value="${e[t]}">`).join(``)}<label for="ql">Graphics</label><select id="ql" data-set="quality">${[`low`,`medium`,`high`].map(t=>`<option value="${t}" ${e.quality===t?`selected`:``}>${t[0].toUpperCase()+t.slice(1)}</option>`).join(``)}</select>${[`tape`,`shake`,`numbers`].map(t=>`<label for="t${t}">${{tape:`Tape grain and lines`,shake:`Screen shake`,numbers:`Damage numbers`}[t]}</label><input id="t${t}" type="checkbox" data-set="${t}" ${e[t]?`checked`:``}>`).join(``)}</div>${$?``:`<div class="bar"><button class="btn small" data-act="transfer">Move your progress</button>${f6?``:`<button class="btn small" data-act="install">Install as an app</button>`}<button class="btn small" data-act="wipe">${r6?`Erase everything? This cannot be undone. Click again to erase.`:`Erase saved progress`}</button></div>`}</section>`},online:()=>{if(!_3)return`<section class="screen solid">${l6(`Play online`,``)}<div class="split"><div class="panel facts"><h3>Host a room</h3><p>You get a four-letter code to share. Up to four heroes.</p><div><button class="btn go" data-act="create">Create room</button></div></div><div class="panel facts"><h3>Join a room</h3><label for="code">Room code</label><input id="code" type="text" maxlength="4" autocomplete="off" style="text-transform:uppercase;font-size:30px;width:6em"><div><button class="btn go" data-act="join">Join room</button></div></div></div><p class="muted">Everyone must open the same server address. You play as ${J(Z.settings.name)} with ${J(X.heroes.find(e=>e.id===Z.hero)?.name)}.</p></section>`;let e=_3,t=X.worlds.find(t=>t.id===e.world)?.name??T4.find(t=>t.id===e.world)?.name??e.world;return`<section class="screen solid">${l6(`Room`,``)}<div class="bar"><span>Room code</span><span class="code">${J(e.code)}</span></div><div class="seats">${Array.from({length:4},(t,n)=>{let r=e.seats[n];return r?`<div class="seat"><img src="${o3[r.hero]??``}" alt=""><b>${J(r.name)}</b>${r.host?` (host)`:``}</div>`:`<div class="seat muted">${n-e.seats.length<e.bots?`AI hero`:`Open seat`}</div>`}).join(``)}</div><div class="bar"><b>${s3[e.mode].name}</b><span>in ${J(t)}</span><button class="btn small" data-act="go" data-v="hero">Change hero</button>${e.host?`<button class="btn small" data-act="go" data-v="circle">Change circle</button>`:``}</div>${e.host?`<div class="bar"><div class="tabs">${Object.keys(s3).map(t=>`<button data-act="cfgMode" data-v="${t}" aria-pressed="${e.mode===t}">${s3[t].name}</button>`).join(``)}</div><span>AI heroes</span><div class="tabs">${[0,1,2,3].map(t=>`<button data-act="cfgBots" data-v="${t}" aria-pressed="${e.bots===t}">${t}</button>`).join(``)}</div></div><div><button class="btn go" data-act="startNet">Start run</button></div>`:`<p class="muted">Waiting for the host to start.</p>`}</section>`},results:()=>{let e=w3,t=Object.entries(e.dmgBy).sort((e,t)=>t[1]-e[1]).slice(0,8),n=t[0]?.[1]??1;return`<section class="screen solid"><h2 style="color:${e.win?`var(--amber)`:`var(--red)`}">${e.title}</h2><p>${e.line}</p>${e.joined.map(e=>`<div class="joined" style="--c:${e.look.glow}"><img src="${o3[e.id]??``}" alt=""><div><b>${J(e.name)} joins you</b><br>${J(o2(e,X))} Done.</div></div>`).join(``)}<div class="split scroll"><div class="facts">${e.killer?yb(e.killer):``}<div class="panel stats"><div><span>Survived</span><b>${w4(e.time)}</b></div><div><span>Level</span><b>${e.level}</b></div><div><span>Kills</span><b>${Y(e.kills)}</b></div><div><span>Obols</span><b>+${Y(e.obols)}</b></div><div><span>Iron</span><b>+${Y(e.iron)}</b></div><div><span>Hellglass</span><b>+${e.glass}</b></div></div>${e.scores?`<div class="board">${e.scores.map(e=>`<div class="${e.me?`me`:``}"><span>${J(e.name)}</span><span>${Y(e.score)}</span></div>`).join(``)}</div>`:``}<h3>Loot</h3>${e.items.map(e=>`<div class="row">${a4(e.slot,C[e.rarity])}<div><b style="color:${C[e.rarity]}">${J(e.name)}</b><small>${e.stats.map(([e,t])=>l3(e,t)).join(`, `)}</small></div></div>`).join(``)||`<p class="muted">Nothing this time. Elites and bosses drop the best items.</p>`}</div><div class="facts"><h3>Damage by weapon</h3>${t.map(([e,t])=>{let r=X.weapons.find(t=>t.id===e);return`<div><div class="bar"><span class="grow">${J(r?.name??{special:`Special`,bomb:`Bomb`,revive:`Revival blast`}[e]??e)}</span><b>${Y(t)}</b></div><div style="height:9px;width:${t/n*100}%;background:${r?.color??`var(--bone)`}"></div></div>`}).join(``)}${function(e,t){let n=Object.entries(e).filter(([,e])=>e>=1).sort((e,t)=>t[1]-e[1]).slice(0,3),r=n[0]?.[1]??1;return n.length?`<h3>What hurt you most</h3>${n.map(([e,n])=>{let i=_b(e);return`<div><div class="bar"><span class="grow">${J(e===`floor`?t:i&&(Z.met.includes(e)||w3?.test)?i.name:`Unknown demon`)}</span><b>${Y(n)}</b></div><div style="height:9px;width:${n/r*100}%;background:var(--red)"></div></div>`}).join(``)}`:``}(e.hurtBy??{},e.floor)}</div></div><div class="bar foot start">${e.online?`<button class="btn go" data-act="toLobby">Return to room</button>`:e.test?`<button class="btn go" data-act="retry">Test again</button>`:`<button class="btn go" data-act="retry">Go again</button><button class="btn" data-act="go" data-v="base">Spend at the Lantern</button>`}<button class="btn" data-act="home">Main menu</button></div></section>`}};function ib(e){let t=e===f3,n=t?[...C4.querySelectorAll(`.scroll,.split,.gear`)].map(e=>[e.scrollTop,e.scrollLeft]):[];e!==f3&&![`results`,`hud`].includes(e)&&(p3={circle:u3.online?`online`:`mode`,hero:u3.online?`online`:`circle`,watch:$?`hud`:`base`,transfer:Z.seenIntro?`settings`:`intro`,install:`settings`}[e]??($?`hud`:`title`)),f3=e,r6=!1;let r=document.activeElement,i=r?.dataset?.act?`[data-act="${r.dataset.act}"]${r.dataset.v?`[data-v="${r.dataset.v}"]`:``}`:``;C4.innerHTML=e===`hud`?gb():rb[e](),C3=T3=``,e!==`hud`&&((i&&C4.querySelector(i)||C4.querySelector(`[autofocus],.btn.go`)||C4.querySelector(`button`))?.focus({preventScroll:!0}),t&&C4.querySelectorAll(`.scroll,.split,.gear`).forEach((e,t)=>{[e.scrollTop,e.scrollLeft]=n[t]??[0,0]})),(e===`base`||e===`watch`)&&(t||(e6=function(e,t){let n=new te(200),r=e.worlds[Math.floor((t.s.wave-1)/10)%9],i=g({...r,terrain:`veil`},5,48);return i.tiles=i.tiles.replace(/[1234]/g,`0`),{content:e,map:_(e,{...i,world:r.id}),mode:`endless`,time:0,minutes:0,me:-1,players:[],projs:[],pickups:[],zones:[],summons:[],bossBase:e.enemies.length,you:{xp:0,nx:1,ob:0,ir:0,gl:0,sp:0,cu:0,w:[],p:{},pend:null,pt:0,rr:0,bn:0,items:0,mt:0,bd:[]},vis:()=>[],tower:t,get en(){n.n=Math.min(200,t.foes.length);for(let e=0;e<n.n;e++){let r=t.foes[e];n.id[e]=r.id,n.type[e]=r.type,n.x[e]=r.x,n.y[e]=r.y,n.px[e]=r.px,n.py[e]=r.py,n.flash[e]=r.flash,n.scale[e]=r.boss?2.4:1,n.elite[e]=+!!r.boss,n.hp[e]=r.hp,n.maxHp[e]=r.max}return n}}}(X,a3)),sb()),e===`watch`?ob():Q.preview=``,e===`hero`&&function(){let e=a6({mode:`descent`,world:X.worlds.some(e=>e.id===u3.world)?u3.world:`limbo`,hero:Z.hero,allies:0});e.players[0].fx=-.15,e.players[0].fy=1,t6=Tv(e),Q.clearRigs()}()}var ab=()=>ib(f3);function ob(){let e=C4.querySelector(`.sheet2`);if(!e)return;let t=e.getBoundingClientRect();Q.inset=t.height>innerHeight*.6&&t.left>innerWidth*.3?{right:innerWidth-t.left,bottom:-40}:{right:0,bottom:innerHeight-t.top-70}}addEventListener(`resize`,()=>{f3===`watch`&&ob()});function sb(){for(let e of C4.querySelectorAll(`[data-ob],[data-ir],[data-gl]`))`max`in e.dataset||(e.disabled=Z.wallet.obols<+(e.dataset.ob??0)||Z.wallet.iron<+(e.dataset.ir??0)||Z.wallet.glass<+(e.dataset.gl??0))}function cb(e){$=e,w3=null,Q.clearRigs(),E3={name:``,title:``},b3=0,r3.special=r3.curse=!1,n3.world=X.worlds.findIndex(t=>t.id===e.world),ib(`hud`);let t=X.worlds.find(t=>t.id===e.world);i6(`${t.name}: ${t.terrainName}. ${t.terrainDesc}`,t.accent,!1,6e3),E4&&Z.runs<3&&i6(`Drag anywhere to move`,`var(--teal)`,!1,6e3),document.activeElement?.blur()}function lb(){u3.online=!1,cb(o6(a6({mode:u3.mode,world:u3.world,hero:Z.hero,allies:u3.allies})))}function ub(e){let t=$,n=t.sim&&!t.test&&!t.offer&&e.over===`lose`?` Rising again costs ${Y(db())} obols, and you had ${Y(fb())}.`:``;$=null,S4(`#toasts`).innerHTML=``;let r=e.scores.find(e=>e.me),i=[...e.scores].sort((e,t)=>t.score-e.score),a=t.mode===`rival`,o=a?i[0]===r:e.over===`win`,s=X.worlds.find(e=>e.id===t.world),c=``,l=[];if(e.over!==`lose`&&(e.killer=null),t.test)c=`Playtest runs do not change your save.`;else{let r=e.killer?.id;r&&_b(r)&&!Z.met.includes(r)&&Z.met.push(r),Z.wallet.obols+=e.obols,Z.wallet.iron+=e.iron,Z.wallet.glass+=e.glass;let i=e2(Z,e.items,k);Z.runs++,Z.kills+=e.kills,Z.mastery[Z.hero]=(Z.mastery[Z.hero]??0)+e.kills,a||(Z.best[s.id]=Math.max(Z.best[s.id]??0,e.time));let u=X.worlds.indexOf(s);o&&t.mode===`descent`&&e.bossKills.includes(s.boss)&&u+1===Z.circles&&Z.circles<9&&(Z.circles++,c=`${X.worlds[u+1].name} is open.`,u3.world=X.worlds[u+1].id),i&&(c+=` Your bag was full, so the weakest items were sold for ${i} obols.`),c+=n,l=c2(Z,X,{mode:t.mode,won:o,circle:u+1,kills:e.kills,lords:e.bossKills.length,casts:e.casts}),xy(Z)}w3={...e,joined:l,win:o,title:a?o?`You took the most souls`:`${J(i[0].name)} wins`:e.over===`win`?t.mode===`bossrush`?`Hell is out of lords`:`${J(s.name)} has no lord now`:e.over?`Dead again`:`You turned back`,line:c,scores:a?i:null,floor:s.terrainName,online:!!t.net,test:t.test},n3.play(o?`evolve`:`down`),ib(`results`)}var db=()=>Math.floor(X.rules.reviveCost*X.rules.reviveCostMul**($?.rises??0)),fb=()=>Z.wallet.obols+Math.floor($?.sim?.players[0].obols??0);function pb(){let e=$.sim,t=e.players[0];ub({over:e.over,items:t.items,obols:Math.floor(t.obols),iron:Math.floor(t.iron),glass:t.glass,kills:t.kills,level:t.level,time:e.time,bossKills:e.bossKills,dmgBy:t.dmgBy,casts:t.casts,killer:t.killer,hurtBy:t.hurtBy,scores:e.players.map(e=>({name:e.name,score:e.score,me:e===t}))})}function mb(){if(!$)return;let e=X.base.helpCost,t=$.sim?.players[0];if(t){if(t.obols<e)return void(i6(`Help costs ${e} obols from this run.`,`var(--red)`),n3.play(`no`));t.obols-=e}else{if(Z.wallet.obols<e)return void i6(`Help costs ${e} stored obols.`,`var(--red)`);Z.wallet.obols-=e}a3.help(),n3.play(`boom`),i6(`Help reached the Lantern`)}function hb(e){$&&($.sim?$.sim.choose($.sim.players[0],e):t3.send({t:`choose`,n:e}),n3.play(`ui`))}function gb(){let e=$.view.players[$.view.me]?.hero??X.heroes.find(e=>e.id===Z.hero);return`<div class="hud"><div class="xp"><i id="xp"></i><b id="lv"></b></div><div class="tl"><div class="slots" id="ws"></div><div class="slots p" id="ps"></div></div><div class="clock" id="ck"></div><div class="boss" id="bs" hidden><span id="bn"></span><div><i id="bh"></i></div></div><div class="tr">${E4?`<button class="pz" data-act="pause" aria-label="Pause"></button>`:``}<div class="counts" id="ct"></div><canvas class="mini" id="mm" width="150" height="150"></canvas><div class="board" id="bd"></div></div><div class="lamp" id="lp"><header><span>The Lantern</span><span id="lw"></span></header><canvas id="lc" width="384" height="168"></canvas><div class="hp"><i id="lh"></i></div><button class="btn small" data-act="help">${E4&&!$.net?`Help`:`Send help${e3(`B`)}`}</button>${$.net?``:`<button class="btn small" data-act="watch">Watch</button>`}</div><div class="br">${$.mode===`rival`?`<button class="sp" id="cu" data-act="curse" style="--c:#b05cff"><span>Curse${E4?``:`<br>Q`}</span></button>`:``}<button class="sp" id="sp" data-act="special" style="--c:${e.look.glow}"><span>${J(e.special.name)}${E4?``:`<br>Space`}</span></button></div>${E4?`<div class="stick" id="st"><i></i></div>`:``}</div><div id="md"></div>`}var _b=e=>X.enemies.find(t=>t.id===e)??X.bosses.find(t=>t.id===e),vb=e=>(eb??=Q.demonPortraits(X))[e]??``;function yb(e,t=!0){let n=_b(e.id),r=a2(e.how);if(!n)return``;let i=`${e.elite?`An elite `:``}${n.name}`;return`<div class="killer">${t?`<img src="${vb(n.id)}" alt="">`:``}${x4(e.how===`touch`?`chase`:e.how,J(n.color))}<div><small>What killed you</small><b>${J(i)} ${r.did} for ${Y(e.dmg)} damage</b><span class="tip">${r.tip}</span></div></div>`}var bb=(e,t,n)=>{let r=``,i=``,a=``,o=`#f3e6cf`;if(e.kind===`weapon`){let t=X.weapons.find(t=>t.id===e.id);r=r4(t.behaviour,t.color),i=t.name,o=t.color;let n=e.lv-1;a=e.lv===1?t.desc:[t.dmgPerLevel?`+${Math.round(t.dmgPerLevel*100)}% damage`:``,t.areaPerLevel?`+${Math.round(t.areaPerLevel*100)}% size`:``,t.countEvery&&Math.floor(n/t.countEvery)>Math.floor((n-1)/t.countEvery)?`one more`:``].filter(Boolean).join(`, `)}else if(e.kind===`passive`){let t=X.passives.find(t=>t.id===e.id);r=i4(t.stat,`#ffb13d`),i=t.name,a=`${t.desc}. ${l3(t.stat,t.per)}`,o=`#ffb13d`}else i=e.kind===`heal`?`Bandages`:`A purse`,a=e.kind===`heal`?`Recover 30% health`:`15 obols`,r=i4(e.kind===`heal`?`maxHp`:`greed`,`#3fe0c8`);let s=function(e,t,n){if(t.kind===`weapon`){let r=e.weapons.find(e=>e.id===t.id),i=e.passives.find(e=>e.id===r?.evoWith);if(!r||!i)return null;let a={weapon:r.id,relic:i.id};return n.p[i.id]?t.lv>=8?{state:`ready`,text:`Ready to evolve. Open an upgrade chest`,...a}:{state:`pair`,text:`Evolves at level 8 with your ${i.name}`,...a}:n.bd?.includes(i.id)?{state:`no`,text:`Cannot evolve: you banished ${i.name}`,...a}:Object.keys(n.p).length>=6?{state:`no`,text:`Cannot evolve: no room for ${i.name}`,...a}:{state:`need`,text:`Needs ${i.name} to evolve`,...a}}if(t.kind!==`passive`||t.lv!==1)return null;let r=n.w.filter(([n,,r])=>!r&&e.weapons.find(e=>e.id===n)?.evoWith===t.id),i=t=>e.weapons.find(e=>e.id===t).name;if(!r.length)return null;let a=r.filter(([,e])=>e>=8),o={weapon:(a[0]??r[0])[0],relic:t.id};return a.length?{state:`ready`,text:`Lets your ${w2(a.map(([e])=>i(e)))} evolve. Open an upgrade chest`,...o}:{state:`pair`,text:`Evolves your ${w2(r.map(([e])=>i(e)))} at level 8`,...o}}(X,e,n),c=s&&X.weapons.find(e=>e.id===s.weapon),l=s&&X.passives.find(e=>e.id===s.relic),u=c&&l?`<i>${e.kind===`weapon`?i4(l.stat,`#ffb13d`):r4(c.behaviour,c.color)}</i>`:``;return`<button class="card ${s?`h-`+s.state:``}" style="--c:${o}" data-act="choose" data-v="${t}">${r}<h3>${J(i)}</h3><span class="muted">${e.lv?e.lv===1?`New`:`Level ${e.lv}`:``}</span><span>${J(a)}</span>${s?`<span class="hint">${u}<span>${J(s.text)}</span></span>`:``}</button>`},xb=null,Sb=null,Cb={arc:`arc`,boom:`boom`,beam:`beam`,chain:`chain`,kill:`kill`,shot:`shot`,nova:`boom`,special:`special`,boss:`boss`,horn:`horn`,dig:`dig`,port:`special`,curse:`horn`};function wb(e,t){Q.effects(e,t);for(let n of e)Cb[n.e]&&n3.play(Cb[n.e]),n.p===t.me&&(n.e===`hurt`&&n3.play(`hurt`),n.e===`level`&&n3.play(`level`),n.e===`down`&&(n3.play(`down`),i6(t.mode===`rival`?`Down. Rising again soon.`:t.players.length>1?`Down. An ally can stand by you to revive you.`:`Down`,`var(--red)`,!0)),n.e===`revive`&&n3.play(`revive`),n.e===`curse`&&i6(`${n.by} cursed you`,`#b05cff`,!0),n.e===`pick`&&(n3.play(n.k===0?`pick`:`coin`),n.n&&i6(String(n.n),C[n.q])),n.e===`chest`&&(n3.play(n.evo?`evolve`:`chest`),i6(n.evo?`Evolved: ${n.got[0]}`:n.got.join(`, `),`var(--amber)`,!!n.evo,4200))),n.e===`boss`&&(E3={name:String(n.name),title:String(n.title)},i6(`${E3.name}. ${E3.title}`,`var(--red)`,!0,4200)),n.e===`horn`&&i6(`They have you surrounded`,`var(--red)`)}var Tb={go:e=>{e===`mode`&&(u3.online=!1),e===`hero`&&!Ty(Z,X,Z.hero)&&(Z.hero=`veyra`),ib(e)},back:()=>{f3===`online`&&_3?(t3.close(),_3=null,u3.online=!1,ab()):ib(f3===`mode`||p3===`title`?`title`:p3)},home:()=>{t3.close(),_3=null,u3.online=!1,s6(),Q.clearRigs(),ib(`title`)},introNext:()=>{++y3>=w6.length?Tb.introSkip(``,C4):ab()},introSkip:()=>{Z.seenIntro=!0,xy(Z),ib(`title`)},mode:e=>{u3.mode=e,e===`rival`&&!u3.allies&&(u3.allies=3),ab()},allies:e=>{u3.allies=+e,ab()},world:e=>{u3.world=e,ab()},hero:e=>{Z.hero=e,ab()},unlock:()=>{let e=X.heroes.find(e=>e.id===Z.hero);!e.unlock&&!Ty(Z,X,e.id)&&Z.wallet.obols>=e.cost&&(Z.wallet.obols-=e.cost,Z.heroes.push(e.id),n3.play(`buy`),xy(Z),ab())},start:lb,retry:()=>i3.has(`playtest`)?o8():lb(),watch:()=>{$?.net||($&&($.paused=!0),Q.focus||=`damage`,ib(`watch`))},look:e=>{Q.focus=e,Q.preview&&=e,ab(),C4.querySelector(`.chips [data-v="${e}"]`)?.scrollIntoView({block:`nearest`,inline:`nearest`})},zoom:()=>{Q.close=!Q.close,ab()},preview:e=>{Q.preview=Q.preview===e?``:e,ab()},rise:function(){let e=$,t=e?.sim?.players[0],n=db();if(!e?.sim||!t||!e.offer||fb()<n||!e.sim.rise(t))return;let r=Math.min(Math.floor(t.obols),n);t.obols-=r,Z.wallet.obols-=n-r,xy(Z),e.rises=(e.rises??0)+1,e.offer=!1,e.endT=0,b3=0,r3.special=r3.curse=!1,S4(`#toasts`).innerHTML=``},end:()=>pb(),pause:()=>{$&&($.paused=!0)},resume:()=>{$&&($.paused=!1)},quit:()=>{$?.net?($=null,Tb.home(``,C4)):pb()},special:()=>{r3.special=!0},curse:()=>{r3.curse=!0},help:mb,choose:e=>hb(+e),banish:()=>{let e=$?.view.you.pend?.findIndex(e=>e.lv===1)??-1;e>=0&&hb(-10-e)},baseTab:e=>{h3=e,ab()},btab:e=>{m3=e,ab()},up:e=>t8(a3.buy(e)),temp:e=>t8(a3.buyTemp(e)),auto:(e,t)=>{a3.s.auto=t.checked},miner:()=>t8(a3.hireMiner()),pickaxe:()=>t8(a3.upgradePick()),dig:e=>{let t=a3.dig(+e);if(!t)return;n3.play(`dig`);let n=Object.entries(t).map(([e,t])=>`+${t} ${e===`glass`?`hellglass`:e}`).join(`, `);n&&i6(n,`var(--amber)`,!1,900),nb(),ab()},forge:()=>{let e=X.base;if(Z.wallet.iron<e.forgeIron||Z.wallet.glass<e.forgeGlass)return;Z.wallet.iron-=e.forgeIron,Z.wallet.glass-=e.forgeGlass;let t=O(new h(crypto.getRandomValues(new Uint32Array(1))[0]),Z.circles+1,.2,1);e2(Z,[t],k),i6(`Forged ${t.name}`,C[t.rarity],!0),t8(!0)},sigil:()=>{if(Z.wallet.iron<25||Z.wallet.glass<1)return;Z.wallet.iron-=25,Z.wallet.glass--;let e=Object.keys(D)[Math.floor(Math.random()*6)];Z.sigils[e]=(Z.sigils[e]??0)+1,i6(`Cut a ${D[e].name}`,D[e].color),t8(!0)},sel:e=>{g3=e,ab()},equip:e=>{let t=Z.items.find(t=>t.id===e);t&&(Z.equipped[t.slot]===e?delete Z.equipped[t.slot]:Z.equipped[t.slot]=e,t8(!0))},socket:e=>{let t=Z.items.find(e=>e.id===g3);!t||t.sigils.length>=t.sockets||!Z.sigils[e]||(Z.sigils[e]--,t.sigils.push(e),t8(!0))},sell:e=>{let t=Z.items.find(t=>t.id===e);t&&!Object.values(Z.equipped).includes(e)&&(Z.items.splice(Z.items.indexOf(t),1),Z.wallet.obols+=k(t),g3=``,t8(!0))},sellWorn:()=>{let e=Object.values(Z.equipped);for(let t of Z.items.filter(t=>t.rarity===0&&!e.includes(t.id)))Z.wallet.obols+=k(t),Z.items.splice(Z.items.indexOf(t),1);g3=``,t8(!0)},install:()=>{$||(p6?(p6.prompt(),p6=null):_6().then(()=>ib(`install`)))},transfer:()=>{$||v6()},readCode:()=>void y6(S4(`#cd`).value),loadCode:()=>{m6.found&&!$&&x6(m6.found)},dropCode:()=>{m6.found=null,ab()},undoLoad:()=>{let e=by();e&&!$&&x6(e)},copyCode:()=>void S6(m6.code,`Code copied`),copyLink:()=>void S6(C6(),`Link copied`),shareLink:()=>{navigator.share({title:`Underworld Survivors progress`,url:C6()}).catch(e=>{e.name!==`AbortError`&&S6(C6(),`Sharing did not work, so the link was copied`)})},pact:e=>{let t=X.meta.find(t=>t.id===e),n=Z.meta[e]??0,r=Math.floor(t.cost*t.costMul**n);n<t.max&&Z.wallet.obols>=r&&(Z.wallet.obols-=r,Z.meta[e]=n+1,t8(!0))},codex:e=>{v3=e,ab()},wipe:()=>{r6?(Eb=!0,Sy(),location.reload()):(ab(),r6=!0,C4.querySelector(`[data-act=wipe]`).textContent=`Erase everything? This cannot be undone. Click again to erase.`)},online:()=>{u3.online=!0,ib(`online`)},create:()=>n8(()=>t3.send({t:`create`,name:Z.settings.name,hero:e8(),bonus:Ey(Z,X,e8()),mode:u3.mode,world:u3.world,bots:0})),join:()=>{let e=S4(`#code`).value.trim();if(e.length!==4)return i6(`A room code has four letters.`,`var(--red)`);n8(()=>t3.send({t:`join`,code:e,name:Z.settings.name,hero:e8(),bonus:Ey(Z,X,e8())}))},cfgMode:e=>t3.send({t:`config`,mode:e}),cfgBots:e=>t3.send({t:`config`,bots:+e}),startNet:()=>t3.send({t:`start`}),onlineWorld:()=>{t3.send({t:`config`,world:u3.world}),ib(`online`)},onlineHero:()=>{t3.send({t:`hero`,hero:Z.hero,bonus:Ey(Z,X,Z.hero)}),ib(`online`)},toLobby:()=>ib(`online`)},Eb=!1,e8=()=>Ty(Z,X,Z.hero)?Z.hero:`veyra`,t8=e=>{n3.play(e?`buy`:`no`),e&&!Eb&&xy(Z),ab()};async function n8(e){try{await t3.open(),e()}catch(e){i6(e.message,`var(--red)`,!1,6e3)}}t3.onMsg=e=>{if(e.t===`error`&&i6(e.msg,`var(--red)`,!1,5e3),e.t===`lobby`&&(_3=e,f3===`online`&&ab()),e.t===`start`){let t=e.content,n=_(t,e.map),r=new Ev(t,n,e.mode,e.me);cb({view:r,sim:null,net:r,mode:e.mode,world:n.world.id,paused:!1,test:!1,endT:0,started:!1})}if(e.t===`end`&&$?.net){let t=$;setTimeout(()=>{$===t&&ub(e)},1400)}},t3.onSnap=e=>{let t=$;if(!t?.net)return;let n=t.net.push(e);t.started=!0,wb(n,t.net)},t3.onClose=()=>{_3=null,u3.online=!1,$?.net?($=null,Tb.home(``,C4)):f3===`online`&&ab(),i6(`Lost the connection to the server.`,`var(--red)`,!0,6e3)},C4.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`);t&&!t.disabled&&(n3.start(),[`choose`,`dig`,`special`].includes(t.dataset.act)||n3.play(`ui`),Tb[t.dataset.act]?.(t.dataset.v??``,t),[`special`,`curse`,`help`].includes(t.dataset.act)&&t.blur())});var r8=()=>{let e=Z.settings;n3.vol={master:e.master,music:e.music,sfx:e.sfx},n3.apply(),Q.setTape(e.tape),Q.shakeOn=e.shake,Q.numbers=e.numbers};C4.addEventListener(`input`,e=>{let t=e.target,n=t.dataset.set;n&&(Z.settings[n]=t.type===`checkbox`?t.checked:t.type===`range`?+t.value:n===`name`?t.value.replace(/[<>]/g,``).slice(0,16)||`Shade`:t.value,r8(),n===`quality`&&Q.setQuality(Z.settings.quality),xy(Z))}),addEventListener(`pointerdown`,()=>n3.start()),C4.addEventListener(`touchstart`,e=>{let t=e.target.closest(`.hud [data-act]`);t&&(e.preventDefault(),Tb[t.dataset.act]?.(t.dataset.v??``,t))},{passive:!1});var i8=e=>{let t=[...C4.querySelectorAll(`button:not(:disabled),input,select`)].filter(e=>e.offsetParent);t[(t.indexOf(document.activeElement)+e+t.length)%t.length]?.focus()};r3.onKey=(e,t)=>{n3.start();let n=$?.view.you,r=$&&!$.paused&&(n?.pend||$.offer);if(r&&n?.pend&&/^Digit[1-4]$/.test(e))return hb(e[5]-1);if(r&&$?.net&&e.startsWith(`Pad`)){let t=[...C4.querySelectorAll(`.modal button:not(:disabled)`)],n=t.indexOf(document.activeElement);if([`PadDown`,`PadRight`,`PadUp`,`PadLeft`].includes(e)){t[n<0?0:(n+(e===`PadDown`||e===`PadRight`?1:-1)+t.length)%t.length]?.focus();return}if(e===`PadA`&&n>=0){t[n].click();return}}if($&&f3===`hud`){if(e===`Escape`||e===`KeyP`||e===`PadStart`){$.paused=!$.paused;return}if(!$.paused&&(!r||$.net)){if(e===`Space`||e===`PadA`){t?.preventDefault(),r3.special=!0;return}(e===`KeyQ`||e===`PadX`)&&(r3.curse=!0),(e===`KeyB`||e===`PadY`)&&mb();return}}else if(e===`Escape`||e===`PadB`){f3===`intro`?Tb.introSkip(``,C4):f3===`results`?Tb.home(``,C4):f3!==`title`&&Tb.back(``,C4);return}e===`PadA`?document.activeElement?.click():e===`PadDown`||e===`PadRight`?i8(1):e===`PadUp`||e===`PadLeft`?i8(-1):t&&e.startsWith(`Arrow`)&&document.activeElement?.type!==`range`&&document.activeElement?.tagName!==`SELECT`&&(t.preventDefault(),i8(e===`ArrowDown`||e===`ArrowRight`?1:-1))},document.addEventListener(`visibilitychange`,()=>{document.hidden?($?.sim&&!$.paused&&($.paused=!0),Eb||xy(Z)):yy()&&!$&&location.reload()}),addEventListener(`hashchange`,()=>void b6()),addEventListener(`pagehide`,()=>{Eb||xy(Z)});var a8=e=>{let t=a3.offline(e);t.obols+t.iron>0&&i6(`While you were gone: ${t.obols} obols, ${t.iron} iron${t.glass?`, ${t.glass} hellglass`:``}`,`var(--amber)`,!1,7e3)};function o8(){let e=i3.get(`playtest`),t=[`descent`,`endless`,`bossrush`,`rival`].find(e=>e===i3.get(`mode`))??`descent`;cb(o6(a6({mode:t,world:e,hero:X.heroes.find(e=>e.id===i3.get(`hero`))?.id??`veyra`,allies:t===`rival`?3:Math.min(3,+(i3.get(`allies`)??0)||0),bonus:{}}),!0))}function s8(e){let t=e-S3;S3=e,t>3e4&&a8(t);let n=Math.min(.1,t/1e3);(function(e){for(x3+=e;x3>=M;)x3-=M,a3.step(M);for(let e of a3.events)if(e.e===`best`&&nb(),e.e===`low`&&$&&(i6(`The Lantern is failing. `+(E4?`Tap Help.`:`Press B to send help.`),`var(--red)`),n3.play(`alarm`)),e.e===`fell`&&($||f3===`base`||f3===`watch`)&&i6(`The Lantern fell on wave ${e.v}. It is being relit.`,`var(--red)`),e.e===`supply`&&$?.sim){let t=$.sim.players[0];t.down||($.sim.heal(t,e.v??0),i6(`The Lantern sent supplies: +${Math.round(e.v??0)} health`,`var(--teal)`))}(f3===`base`||f3===`watch`)&&Q.towerEvents(a3.events,a3),a3.events.length=0;let t=r3.read(),n=$;if(n?.sim){let r=n.sim.players[0];if(!n.paused&&f3===`hud`){for(r.input.mx=t.x,r.input.my=t.y,r3.special&&(r.input.special=!0),r3.curse&&(r.input.curse=!0),b3+=e;b3>=M;)b3-=M,n.sim.step();wb(n.sim.fx.splice(0),n.view),n.sim.over&&!n.offer&&(n.endT+=e)>1.6&&(n.sim.over===`lose`&&!n.test&&fb()>=db()?n.offer=!0:pb())}}else if(n?.net&&n.started)t3.input(n.paused?0:t.x,n.paused?0:t.y,r3.special&&!n.paused,r3.curse&&!n.paused);else if(!n&&f3===`title`||f3===`intro`){for(b3+=e;b3>=M;)b3-=M,d3.sim.step();Q.effects(d3.sim.fx.splice(0),d3.view),d3.sim.over&&s6()}r3.special=r3.curse=!1})(n),function(e){let t=Math.min(1,b3/M);if(Q.dim(1),$&&(f3===`hud`||f3===`settings`))Q.mode=`game`,$.started&&(Q.draw($.view,$.net?$.net.alpha():t,e),f3===`hud`&&function(){let e=S4(`#st`),t=r3.touch;e&&(e.classList.toggle(`on`,!!t),e.style.left=t?t.x+`px`:``,e.style.top=t?t.y+`px`:``,e.firstChild.style.transform=t?`translate(${t.dx}px,${t.dy}px)`:``);let n=$,r=n.view,i=r.you,a=r.players[r.me];if(!i||!a)return;let o=(e,t)=>{let n=S4(e);n&&n.textContent!==t&&(n.textContent=t)};S4(`#xp`).style.width=Math.min(100,i.xp/i.nx*100)+`%`,o(`#lv`,`Level ${a.level}`),o(`#ck`,n.mode===`rival`?w4(Math.max(0,r.minutes*60-r.time)):w4(r.time));let s=JSON.stringify([i.w,i.p]);if(s!==C3){C3=s;let e=T2(X,i);for(let t of e)(n.told??=new Set).has(t)||(n.told.add(t),i6(`${X.weapons.find(e=>e.id===t).name} is ready to evolve. Open an upgrade chest.`,`var(--amber)`,!1,6e3));S4(`#ws`).innerHTML=i.w.map(([t,n,r])=>{let i=X.weapons.find(e=>e.id===t);return`<div class="slot ${r?`evo`:e.includes(t)?`go`:``}">${r4(i.behaviour,i.color)}<em>${r?``:n}</em></div>`}).join(``),S4(`#ps`).innerHTML=Object.entries(i.p).map(([e,t])=>`<div class="slot">${i4(X.passives.find(t=>t.id===e).stat,`#ffb13d`)}<em>${t}</em></div>`).join(``)}let c=`<span>${Y(a.kills)} ${a.kills===1?`kill`:`kills`}</span><span style="color:var(--amber)">${i.ob} obols</span><span style="color:#ff9a5c">${i.ir} iron</span>${i.items?`<span style="color:#6fa8ff">${i.items} ${i.items===1?`item`:`items`}</span>`:``}`;S4(`#ct`).innerHTML!==c&&(S4(`#ct`).innerHTML=c),S4(`#sp`).style.setProperty(`--f`,(1-i.sp/a.hero.special.cooldown)*100+`%`),S4(`#cu`)?.style.setProperty(`--f`,Math.min(100,i.cu/X.rules.curseCost*100)+`%`);let l=-1;for(let e=0;e<r.en.n;e++)r.en.type[e]>=r.bossBase&&(l=e);if(S4(`#bs`).hidden=l<0,l>=0&&(o(`#bn`,X.bosses[r.en.type[l]-r.bossBase]?.name??``),S4(`#bh`).style.width=Math.max(0,r.en.hp[l]/r.en.maxHp[l]*100)+`%`),r.players.length>1){let e=[...r.players].sort((e,t)=>n.mode===`rival`?t.score-e.score:e.i-t.i).map(e=>`<div class="${e.i===r.me?`me`:``}"><span>${J(e.name)}</span><span>${n.mode===`rival`?Y(e.score):e.down?`Down`:Math.ceil(e.hp/e.maxHp*100)+`%`}</span></div>`).join(``);S4(`#bd`).innerHTML!==e&&(S4(`#bd`).innerHTML=e)}o(`#lw`,`Wave ${a3.s.wave-1}`);let u=a3.s.hp/a3.stat(`hp`);S4(`#lh`).style.width=Math.max(0,u*100)+`%`,S4(`#lp`).classList.toggle(`low`,u<.35);let d=S4(`#lc`).getContext(`2d`);d.clearRect(0,0,384,168),d.fillStyle=`#3b1f5e`,d.beginPath(),d.ellipse(192,84,a3.stat(`range`)*6,a3.stat(`range`)*2.9,0,0,7),d.fill(),d.fillStyle=`#ffb13d`,d.fillRect(183,58,18,32);for(let e of a3.foes){d.fillStyle=e.flash>0?`#fff`:`#e0203f`;let t=e.boss?14:6;d.fillRect(192+e.x*6-t/2,84+e.y*2.9-t/2,t,t)}(function(e){let t=S4(`#mm`).getContext(`2d`),n=e.map,r=150/n.size;if(Sb!==n){Sb=n,xb=document.createElement(`canvas`),xb.width=xb.height=n.size;let e=xb.getContext(`2d`);n.tiles.forEach((t,r)=>{(t===1||t===2)&&(e.fillStyle=t===1?n.world.wall:n.world.accent+`66`,e.fillRect(r%n.size,Math.floor(r/n.size),1,1))})}t.clearRect(0,0,150,150),t.imageSmoothingEnabled=!1,t.drawImage(xb,0,0,150,150);let i=(e,i,a,o)=>{t.fillStyle=o,t.fillRect((e+n.half)/2*r-a/2,(i+n.half)/2*r-a/2,a,a)};for(let t=0;t<e.en.n;t++)i(e.en.x[t],e.en.y[t],e.en.type[t]>=e.bossBase?9:e.en.elite[t]?5:2,`#e0203f`);n.tiles.forEach((e,i)=>{if(e>2){let a=e===3?3:4;t.fillStyle=e===3?`#ff9a5c`:Sv,t.fillRect(i%n.size*r-1,Math.floor(i/n.size)*r-1,a,a)}});let a=8+Math.sin(performance.now()/180)*1.5;for(let i of e.pickups)if(i.kind===N.chest){let e=(i.x+n.half)/2*r,o=(i.y+n.half)/2*r;for(let[n,r]of[[a+3,`#120b22`],[a,Sv]])t.fillStyle=r,t.beginPath(),t.moveTo(e,o-n),t.lineTo(e+n,o),t.lineTo(e,o+n),t.lineTo(e-n,o),t.fill()}for(let t of e.players)i(t.x,t.y,6,t.i===e.me?`#3fe0c8`:`#ffb13d`)})(r),function(e){if($.test)return;let t=e.en,n=new Set;for(let r=0;r<t.n;r++){let i=t.type[r];if(n.has(i))continue;let a=(e.content.enemies[i]??e.content.bosses[i-e.bossBase])?.id;!a||Z.met.includes(a)?n.add(i):Q.project(t.x[r],.5,t.y[r])[2]&&(Z.met.push(a),n.add(i))}}(r);let f=S4(`#md`),p=n.paused?`pause`:n.offer?`offer`:i.pend?`p`+JSON.stringify(i.pend)+i.rr+i.bn:``;p!==T3&&(T3=p,n.paused?f.innerHTML=function(e){let t=e.you;return`<div class="modal"><h2>${$.net?`Menu (the run continues)`:`Paused`}</h2><div class="panel facts" style="width:min(560px,92vw)">${t.w.map(([e,n,r])=>{let i=X.weapons.find(t=>t.id===e),a=X.passives.find(e=>e.id===i.evoWith);return`<div class="kit">${r4(i.behaviour,i.color)}<div><b>${J(r?i.evoName:i.name)}</b> ${r?`Evolved`:n}<small class="muted" style="display:block">${r?``:`Needs ${J(a.name)}${t.p[a.id]?` (held)`:``} to evolve`}</small></div></div>`}).join(``)}</div><div class="bar"><button class="btn go" data-act="resume">Resume</button><button class="btn" data-act="go" data-v="settings">Settings</button>${$.net?``:`<button class="btn" data-act="watch">Watch the Lantern</button>`}<button class="btn" data-act="quit">${$.net?`Leave room`:`End run and keep loot`}</button></div></div>`}(r):n.offer?(f.innerHTML=function(e){let t=db(),n=Math.floor($.sim.players[0].obols),r=Math.floor(t*X.rules.reviveCostMul);return`<div class="modal" role="dialog" aria-labelledby="oh"><h2 id="oh">You fell at ${w4(e.time)}</h2>${$.sim.players[0].killer?yb($.sim.players[0].killer,!1):``}<div class="panel facts offer"><p>Buy your way back and carry on with everything you hold. You return at full health and blast back the horde.</p><dl><dt>Price</dt><dd><b>${Y(t)}</b> obols</dd><dt>From this run</dt><dd>${Y(Math.min(n,t))}</dd><dt>From your stores</dt><dd>${Y(t-Math.min(n,t))} of ${Y(Z.wallet.obols)}</dd></dl>${r>t?`<p class="muted">The next return in this run costs ${Y(r)}.</p>`:``}</div><div class="bar"><button class="btn go" data-act="rise">Rise again for ${Y(t)} obols</button><button class="btn" data-act="end">End run</button></div></div>`}(r),document.activeElement?.blur()):i.pend?(f.innerHTML=`<div class="modal ${n.net?`soft`:``}"><h2>Level up</h2><div class="cards">${i.pend.map((e,t)=>bb(e,t,i)).join(``)}</div><div class="bar"><button class="btn small" data-act="choose" data-v="-1" ${i.rr?``:`disabled`}>Reroll (${i.rr})</button><button class="btn small" data-act="banish" ${i.bn?``:`disabled`}>Banish first new card (${i.bn})</button><button class="btn small" data-act="choose" data-v="-2">Skip for 3 obols</button>${n.net?`<span id="pt"></span>`:``}</div></div>`,n.net||f.querySelector(`.card`)?.focus()):f.innerHTML=``),i.pend&&n.net&&!n.paused&&o(`#pt`,`Choosing for you in ${Math.ceil(i.pt)}`)}(),n3.heat=Math.min(1,.25+$.view.en.n/260));else if(f3===`base`&&e6){Q.mode=`base`,Q.draw(e6,x3/M,e);let t=a3.s;S4(`#bwave`).textContent=`Wave ${Math.max(1,t.wave-1)}`,S4(`#bbest`).textContent=`Best ${t.best}`,S4(`#bhp`).textContent=`${Math.ceil(t.hp)} / ${Math.ceil(a3.stat(`hp`))} health`;let n=S4(`#cind`);n&&(n.textContent=Y(t.cinders)),S4(`#wal`).innerHTML=c6(),sb(),n3.heat=.35}else if(f3===`watch`&&e6){Q.mode=`watch`,Q.draw(e6,x3/M,e);let t=a3.s,n=(e,t)=>{let n=S4(e);n&&n.textContent!==t&&(n.textContent=t)};n(`#bwave`,`Wave ${Math.max(1,t.wave-1)}`),n(`#bhp`,`${Math.ceil(t.hp)} / ${Math.ceil(a3.stat(`hp`))}`),n(`#wfoes`,`${a3.foes.length} ${a3.foes.length===1?`demon`:`demons`}`),S4(`#whp`).style.width=Math.max(0,t.hp/a3.stat(`hp`)*100)+`%`,n(`#wdid`,Q.preview?`Preview only: this shows the look of the last level, not its strength.`:`Since you opened the game: ${u6[Q.focus]?.[1](a3.tally[Q.focus]??0)??``}`);let r=c6();S4(`#wal`).innerHTML!==r&&(S4(`#wal`).innerHTML=r),sb(),n3.heat=.35}else f3===`hero`&&t6?(Q.mode=`hero`,Q.draw(t6,1,e),n3.heat=.1):(f3===`title`||f3===`intro`)&&(Q.mode=`title`,Q.draw(d3.view,t,e),n3.heat=.05)}(n),(f3===`watch`||$&&f3===`hud`&&!$.paused)&&Q.adapt(t),(n6+=n)>10&&(n6=0,Eb||xy(Z)),requestAnimationFrame(s8)}Q.setQuality(Z.settings.quality),r8(),o3=Q.portraits(X),s6(),Z.runs+Z.base.best>1&&a8(Date.now()-Z.seen),nb(),i3.has(`playtest`)?o8():(ib(Z.seenIntro?`title`:`intro`),b6()),requestAnimationFrame(s8);