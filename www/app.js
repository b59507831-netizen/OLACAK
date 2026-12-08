const $=id=>document.getElementById(id);
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SEED='concrete_white:d9dcdc concrete_grey:7f8283 concrete_dark_grey:3d4044 concrete_black:161619 concrete_red:a02722 concrete_orange:e06100 concrete_yellow:f1af15 concrete_green:5e7c16 concrete_dark_green:495b24 concrete_cyan:157788 concrete_blue:2c2e8f concrete_violet:64209c concrete_magenta:a9309f concrete_pink:d5658f concrete_brown:603c20 stone:7d7d7d stonebrick:767676 cobble:838383 amethyst_block:9b6fc4 calcite_block:e0e0d8 basalt_block:4a4a4e pine:c4a56a birch:d4c08c acacia:b0572f jungle_wood:6f4d2f jungle_tree:43301c birch_tree:d9d3bd coalblock:222226 sand:dbcf9e sandstone:d2c58b snow:f5fafa ice:9bc3f0 packedice:7fa7e0 obsidian:1f1630 steelblock:c9ccd0 diamondblock:6ee7e0 cracked_white:dcdcd2 carved_dark_green:2f5a3a glass_magenta:d060c8 lightstone_gray_off:cfcfcf stair_concrete_concrete_violet:64209c slab_concrete_concrete_violet:64209c ladder:a8793a chest:8a5a2b';
/* ====== BURAYA YENİ BLOKLARI EKLE ======
   Biçim: blok_adi=renkhex  (boşlukla ayır). Renk yazmazsan adından otomatik bulunur.
   Örnek: SEED_EXTRA="concrete_lime=70b919 gold_block=f9d23c quartz_block"  */
const SEED_EXTRA="quartz=ebe5de quartz_block_pink=e1abba quartz_block_yellow=eecd84 quartz_block_green=acb684 quartz_block_violet=ae8cc0 quartz_block_black=8b8885 quartz_block_blue=9593ba quartz_block_grey=bab8b5 apple=9c7a4a junglewood=6f4d2f cherry_blossom=e3b5ad glowstone=d8a95e stonebrickcracked=6e6e6e amethyst_lamp_off=8a62b8 sandstonebrick=d0c386 cherry_blossom_tree=4a2f3a quartz_pillar_pink=dea9b6 quartz_pillar_yellow=ebca7f quartz_pillar_green=a9b380 quartz_pillar_violet=ac8abc quartz_pillar_black=888581 quartz_pillar_blue=9290b6 quartz_pillar_grey=b8b6b1 quartz_pillar=e6e0d6 quartz_chiseled_pink=dda7b4 quartz_chiseled_grey=b6b4af quartz_chiseled_violet=aa88ba quartz_chiseled_blue=918eb4 quartz_chiseled_black=87837f quartz_chiseled=e3ddd3 quartz_chiseled_green=a7b17e quartz_chiseled_yellow=e9c87e brick_light=b4665a brick_dark=7a3a32 brick_color=a05a4a brick=96534a stair_concrete_concrete_red=a02722 stair_concrete_concrete_blue=2c2e8f stair_concrete_concrete_green=5e7c16 stair_concrete_concrete_dark_green=495b24 stair_concrete_concrete_yellow=f1af15 stair_concrete_concrete_pink=d5658f stair_concrete_concrete_dark_grey=3d4044 stair_concrete_concrete_grey=7f8283 stair_concrete_concrete_orange=e06100 stair_concrete_concrete_magenta=a9309f stair_concrete_concrete_cyan=157788 stair_concrete_concrete_brown=603c20 stair_concrete_concrete_white=d9dcdc stair_concrete_concrete_black=161619 slab_concrete_concrete_red=a02722 slab_concrete_concrete_blue=2c2e8f slab_concrete_concrete_green=5e7c16 slab_concrete_concrete_dark_green=495b24 slab_concrete_concrete_yellow=f1af15 slab_concrete_concrete_pink=d5658f slab_concrete_concrete_dark_grey=3d4044 slab_concrete_concrete_grey=7f8283 slab_concrete_concrete_orange=e06100 slab_concrete_concrete_magenta=a9309f slab_concrete_concrete_cyan=157788 slab_concrete_concrete_brown=603c20 slab_concrete_concrete_white=d9dcdc slab_concrete_concrete_black=161619 glass_red=bc6864 glass_blue=6b6db1 glass_pink=e293b1 glass_green=8ea35c glass_yellow=f5c75b glass_dark_green=808c66 glass_cyan=5ba0ac glass_grey=a5a8a8 glass_dark_grey=77797c glass_violet=9263ba glass_orange=e9904c glass_brown=907663 glass_black=5c5c5e glass_white=e4e6e6 glass=cfe8f0 lightstone_red_off=b3524e lightstone_blue_off=5658a5 lightstone_green_off=7e9645 lightstone_yellow_off=f4bf44 lightstone_grey_off=999b9c lightstone_dark_grey_off=646669 lightstone_black_off=454547 lightstone_white_off=e1e3e3 lightstone_pink_off=dd84a5 lightstone_brown_off=80634d lightstone_cyan_off=4492a0 lightstone_dark_green_off=6d7c50 lightstone_magenta_off=ba59b2 lightstone_orange_off=e68133 lightstone_violet_off=834db0 carved_cyan=126574 carved_black=131315 carved_white=b8bbbb carved_blue=25277a carved_pink=b5567a carved_violet=551b85 carved_magenta=902987 carved_dark_grey=34363a carved_green=506913 carved_grey=6c6e6f carved_yellow=cd9512 carved_orange=be5200 carved_brown=52331b carved_red=88211d sandstonecarved=cfc17f sandstonesmooth=dacd96 redsand=be6621 redsandstone=b4622a redsandstonesmooth=bd6a2c redsandstonecarved=ae5f2a brick_snow_inv=e8eeee cobble_inv=838383 sandstone_inv=d2c58b button_stone_off=7d7d7d lantern_with_handle_off=4a4a4a gravel_path=8a8683 cobble_path=757575 wood_pedestal=a67c52 stone_pedestal=8d8d8d moss_block=596d2d flower_bush_leaves=5b9a45 bar_flat=9a9a9a cave_vine_var_1=6b8e23 vine=3e7a2a ladder_ice=a5c8f0 ladder_pine_wood=b0683c grill_bar=6b6b6b blue_tile=3a6fb0 white_blue_tile=9fc3e6 white_tile=e6e9ea apiary=c9a227 composter:barrel=6f4e2a campfire=8a4b1c chain_steel=8f969c chain_gold=d4af37 chain_copper=b87333 hopper=4a4a4a gate_pine_wood=b0683c gate_birch_wood=d6c28a gate_wood=9c8049 fence_ice=a5c8f0 fence_pine_wood=b0683c fence_birch_wood=d6c28a empty=bfbfbf lightstone_off=a8a07a glueblock=cfd48e slimeblock=6fbf4a ancient_portalstone=4a3a6a stripped_wood:apple=b08c5a stripped_wood:junglewood=86603c bamboo_wood=d1b85a dirt_with_swamp_grass=56602f workbench_pine_wood=a96f3f workbench_acacia_wood=a8512f workbench_birch_wood=c9b56f workbench=8f6a3a hardened_clay:white=d1b2a1 hardened_clay:black=251710 hardened_clay:blue=4a3b5b hardened_clay:red=8f3d2e hardened_clay:green=4c532a hardened_clay:yellow=ba8523 hardened_clay:orange=a15325 hardened_clay:pink=a14e4e hardened_clay:magenta=95586c mushroom_caves:dirt=5a4636 dirt_with_grass=6a7f3a leaves=3b7a2e smoother_basalt=4a4a52 autumn:acacia_bush_leaves=b86a22 autumn:acacia_leaves=c27a2e apple_leaves=4f8a35 autumn:birch_leaves=d9b23a autumn:dirt_with_grass=8b7a2b palm_leaves=4c9a3c palm_tree=9a7d52 honeycomb_block=e8a83a acacia_bush_leaves=6a8a3a default:acacia_leaves=7a9a3c acacia_tree=6a5849 default:birch_leaves=7fa845 default:acacia_wood=a8512f birck_snow=e8eeee dirt_with_dry_grass=a29a52 mossycobble=6f7f62 pine_tree=4b3621 jungleleaves=2f7a1f pine_needles=2d5a35 pine_bush_needles=3a6a3d mandarin_bush_leaves=6a8f2a dragonhide_block_fire_green=2f6a3a dragonhide_block_fire_red=9a2a22 dragonhide_block_ice_light=a9d7e8 dragonhide_block_ice_silvver=c0c8d0 dragonhide_block_ice_slate=5c6b78 dragonhide_block_ice_white=e6f0f5 dragonhide_block_fire=8f3322 dragonhide_block_ice=7aaed0 dragonhide_block_fire_gold=c9a227 dragonhide_block_fire_brown=6a3a22 dragonhide_block_black=1c1c20 stonebrickmossy=6f7f60 stonebrickcarved=7a7a7a cracked_red=8d221e cracked_blue=27287e cracked_green=536d13 cracked_dark_green=405020 cracked_grey=707273 cracked_dark_grey=36383c cracked_black=131316 cracked_brown=54351c cracked_pink=bb597e cracked_yellow=d49a12 cracked_orange=c55500 cracked_magenta=952a8c cracked_violet=581c89 watermelon_fruit=5a8a3a pumpkin_fruit=d9781e straw=d9b84a stone_scorched=3f3a38 stone_frozen=9fc0d0 dragonstone_bricks_ice=6fa0c8 dragonstone_bricks_fire=8f3a24 terracotta_violet=764656 terracotta_black=251710 terracotta_white=d1b2a1 terracotta_blue=4a3b5b terracotta_red=8f3d2e terracotta_pink=a14e4e terracotta_magenta=95586c terracotta_green=677535 terracotta_grey=876b62 terracotta_yellow=ba8523 terracotta_dark_grey=392923 terracotta_dark_green=4c532a terracotta_orange=a15325 terracotta_brown=4d3323 wool:white=e9e9e9 wool:grey=8f8f8f wool:dark_grey=474747 wool:black=1d1d1d wool:violet=7a2fb0 wool:blue=2b3fb0 wool:cyan=2fb0b0 wool:dark_green=2a7a2a wool:green=6fd02a wool:yellow=f2dc2f wool:brown=6b3d1b wool:orange=f08a23 wool:red=c62d2d wool:magenta=cf32a8 wool:pink=f2a0b6 dirt=866043 brick_color_inv=b5654a obsidian_inv=15121f ladder_birch_wood=d4c08c ladder_wood=a8793a gate_acacia_wood=b0572f gate_cherry_blossom_wood=e3b5ad gate_ice=a5d8f3 fence_jungle_wood=6f4d2f trapdoor=9c7a4a trapdoor_jungle_wood=6f4d2f trapdoor_gold=f9d23c trapdoor_steel=b8bcc0 trapdoor_copper=c8704a pane_blue_flat=4f7fe0 icicle_1=cfe9f5 colored_fire:cyan=3fd0e0 colored_fire:yellow=f2d03a colored_fire:red=d83a2a colored_fire:blue=3a4be0 colored_fire:violet=9a3ae0 colored_fire:black=1c1c24 colored_fire:magenta=cf32a8 barrel:barrel=8b6a3e stand=777777 fence_acacia_wood=b0572f ancient_portalstone=1c1a2b bluestoneblock=2433a8 button_stone_off=8a8a8a hardened_clay=9a5e42 hardened_clay:green=6c7a2c hardened_clay:pink=b5647a hardened_clay:white=d0cbc4 terracotta_pink=d02a9a terracotta_orange=d9772b terracotta_blue=2f5fc8 terracotta_white=e8e4d4 terracotta_green=3fb52a terracotta_black=17151c terracotta_dark_grey=3a3a3e cracked_grey=7d7873 cracked_dark_grey=45434a cracked_brown=5a3f2e cracked_white=c4c2bd carved_red=b0302a carved_green=6c7a22 carved_magenta=b0507e carved_black=22202a quartz_brick=e8e3da quartz_brick_grey=bab8b5 quartz_chiseled_blue=b5c8ea quartz_chiseled_green=b2d6ae quartz_chiseled_pink=eebdc4 quartz_pillar_black=34322f quartz_pillar_grey=bab8b5 workbench_cherry_blossom_wood=d9a78e workbench_birch_wood=cfb98a wool:blue=2f3fb5 wool:yellow=f2c82f bamboo_wood=c8a24a mud=3a2a20 spiral=3a5f7a grid=3a7a8a vessels=8a6a40 dirt_with_pink_grass=8a6a50 default:dirt=866043 cherry_blossom_leaves=ecc2d6 glowing_mushroom_skirt=e8e8e8 aquarium_empty=9a9a9a straw=d8a830 wood_planks_frozen=9aa0a8 stone_bricks_scorched=2a2a2e soil_frozen=34383f dragonstone_bricks_ice=2a2c34 dragonstone_block_fire=3a2418 bone_pile_scorched=26242a stonebrick=8a8a8a stonebrickmossy=7a8a6a copperblock=c8683a stone_with_coal=858585 glass_red=a03a3f glass_pink=e8a0c0 glass_blue=3a4fb0 glass_cyan=3fb0c0 mandarin_bush_leaves=3a6a2a packedice=a8c8f0 pine_tree=4a3a28 leaves=3f6a2a emeraldblock=2fc34a coalblock=1a1a1e cactus=3a7a30 brick_snow=e8eef0 brick_color=a06a4a default:birch_wood=d4c08c concrete_yellow=f2d02a concrete_grey=808080 concrete_dark_green=1a5a1a concrete_black=18181c cement_white=d0d0d0 cement_pink=e83a9a cement_grey=7a7a7a cement_cyan=26b0c0 cement_black=1a1a1e slimeblock=b07ac0 palm_leaves=3f7a2a brass_block=c8a43a autumn:birch_leaves=8a7a2a autumn:acacia_bush_leaves=a02a2a calcite_brick=e0d8c0 basalt_brick=22222a amethyst_brick=7a3ac8 advanced_workbench=6a7a8a cement_blue=2f4fc0 cement_brown=6b4a2e cement_dark_green=1f5a22 cement_dark_grey=4a4a4f cement_green=4aa83a cement_magenta=c03aa8 cement_orange=e07a1f cement_red=c0302a cement_violet=7a3ab8 cement_yellow=f0d030 cracked_cyan=3ca4b0 hardened_clay:brown=67462d hardened_clay:cyan=33929a hardened_clay:dark_green=2e5224 hardened_clay:dark_grey=4e4646 hardened_clay:grey=7e7672 hardened_clay:violet=723a94 terracotta_cyan=229ead quartz_brick_black=99999b quartz_brick_blue=a1b0e3 quartz_brick_brown=bcaea1 quartz_brick_cyan=9ddbe3 quartz_brick_dark_green=9ab59c quartz_brick_dark_grey=aeaeb0 quartz_brick_green=aed8a6 quartz_brick_magenta=e3a6d8 quartz_brick_orange=f1c39a quartz_brick_pink=f6c5d8 quartz_brick_red=e3a29f quartz_brick_violet=c3a6df quartz_brick_white=f5f5f5 quartz_brick_yellow=f8eaa2 quartz_chiseled_brown=bcaea1 quartz_chiseled_cyan=9ddbe3 quartz_chiseled_dark_green=9ab59c quartz_chiseled_dark_grey=aeaeb0 quartz_chiseled_magenta=e3a6d8 quartz_chiseled_orange=f1c39a quartz_chiseled_red=e3a29f quartz_chiseled_white=f5f5f5 quartz_pillar_brown=b5a496 quartz_pillar_cyan=92d8e0 quartz_pillar_dark_green=8fac90 quartz_pillar_dark_grey=a4a4a7 quartz_pillar_magenta=e09cd4 quartz_pillar_orange=f0bc8f quartz_pillar_red=e09894 quartz_pillar_white=f4f4f4 quartz_block_brown=bcaea1 quartz_block_cyan=9ddbe3 quartz_block_dark_green=9ab59c quartz_block_dark_grey=aeaeb0 quartz_block_magenta=e3a6d8 quartz_block_orange=f1c39a quartz_block_red=e3a29f quartz_block_white=f5f5f5 colored_fire:brown=6b4a2e colored_fire:dark_green=1f5a22 colored_fire:dark_grey=4a4a4f colored_fire:green=4aa83a colored_fire:grey=8a8a8a colored_fire:orange=e07a1f colored_fire:pink=eb7fa8 colored_fire:white=e8e8e8 pane_black_flat=606063 pane_brown_flat=97806d pane_cyan_flat=67c8d3 pane_dark_green_flat=628c64 pane_dark_grey_flat=808084 pane_green_flat=80c275 pane_grey_flat=adadad pane_magenta_flat=d375c2 pane_orange_flat=e9a262 pane_pink_flat=f1a5c2 pane_red_flat=d36e6a pane_violet_flat=a275cd pane_white_flat=efefef pane_yellow_flat=f4de6e ladder_acacia_wood=b0572f ladder_cherry_blossom_wood=e3b5ad ladder_copper=c8704a ladder_steel=b8bcc0 fence_cherry_blossom_wood=e3b5ad fence_wood=9c7a4a gate_jungle_wood=6f4d2f trapdoor_acacia_wood=b0572f trapdoor_birch_wood=d4c08c trapdoor_cherry_blossom_wood=e3b5ad trapdoor_pine_wood=c4a56a trapdoor_grill=8a8a8a door_gold=f9d23c door_steel=b8bcc0 bar_copper_flat=c8704a basalt_brick_wall_inv=22222a calcite_brick_wall_inv=e0d8c0 brick_dark_inv=6b3a2e brick_light_inv=c08a6a brick_inv=a05a40 mossycobble_inv=6a8a5a ice_inv=a5d8f3 redsandstone_inv=b5603a button_wood_off=9c7a4a chains:chain_steel=8a8e94 default:chest=a8793a treasure_chest=c8a43a digilines:chest=7a7a82 beehive_wild=d8a830 steel_furnace=6a6e74 observer_off=6a6a6a sticky_block_all=7ac040 stand_pine_wood=c4a56a mushroom_caves=6a4a6a cement_block=8a8a8a concrete_block=808080 stone_with_copper=9a8a7a stone_with_diamond=7ad8e0 stone_with_emerald=4ad06a stone_with_gold=d8c050 stone_with_iron=a89a8a stone_with_bluestone=4a5ad0 stone_with_charoite=8a4ab0 quartz_ore=d8d0c8 stone_bricks=7a7a7a stone_bricks_frozen=8a9aa8 bone_pile_frozen=9aa8b0 log_frozen=6a7a8a log_scorched=2a221e soil_scorched=2a2420 wood_planks=9c7a4a wood_planks_scorched=3a2a22 dragonstone_block_ice=2a2c34 blueberry_bush_leaves=3a5a7a pink_bush_leaves=d88aa8 bush_leaves=3a6a2a dirt_with_snow=e8eef0 default:stone=808080 default:pine_wood=c4a56a pine_wood=c4a56a cherry_blossom_wood=e3b5ad glowing_mushroom_stem=e8e8e8 draconic_forge_fire=a03a1a";
const SEEDV=8;
const COLORFIX={pine:'#c4a56a',apple:'#9c7a4a',junglewood:'#6f4d2f',jungle_wood:'#6f4d2f','stripped_wood:apple':'#b08c5a','stripped_wood:junglewood':'#86603c',acacia:'#b0572f',birch:'#d4c08c'};
const WRD=w=>new RegExp('(?:^|[^a-z])(?:'+w+')(?:[^a-z]|$)');
const GW=[[WRD('dark_gray'),'3d4044'],[WRD('light_gray|silver'),'9d9d97'],[WRD('gray'),'7f8283'],[WRD('dark_green'),'495b24'],[WRD('dark_blue|navy'),'1f2a6b'],[WRD('light_blue|sky|aqua'),'3ab3da'],[WRD('lime'),'70b919'],[WRD('white'),'d9dcdc'],[WRD('black'),'161619'],[WRD('magenta'),'a9309f'],[WRD('violet'),'64209c'],[WRD('purple'),'792aac'],[WRD('pink'),'d5658f'],[WRD('orange'),'e06100'],[WRD('yellow'),'f1af15'],[WRD('gold'),'f9d23c'],[WRD('green'),'5e7c16'],[WRD('cyan|teal'),'157788'],[WRD('blue'),'2c2e8f'],[WRD('brown'),'603c20'],[WRD('red'),'a02722'],[WRD('tan|beige|cream'),'d6c28a']];
function hsl2hex(h,s,l){s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return'#'+[f(0),f(8),f(4)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('')}
function guessColor(name){const n=String(name||'').toLowerCase().replace('minecraft:','').replace(/grey/g,'gray').trim();
if(!n)return'#808080';
for(const[r,h]of GW)if(r.test(n))return'#'+h;
try{const h=mcColor(n);if(h)return h}catch(e){}
let x=0;for(const ch of n)x=(x*31+ch.charCodeAt(0))>>>0;return hsl2hex(x%360,55,50)}

const seed=()=>{const o=[],hv=new Set(),hx=c=>/^[0-9a-f]{6}$/i.test(c||''),add=(n,c)=>{if(!n||hv.has(n))return;hv.add(n);o.push({n,c:hx(c)?'#'+c:guessColor(n),on:1})};
SEED.split(/\s+/).forEach(t=>{if(t){const[n,c]=t.split(':');add(n,c)}});
SEED_EXTRA.split(/\s+/).forEach(t=>{if(t){const i=t.lastIndexOf('=');add(i>0?t.slice(0,i):t,i>0?t.slice(i+1):'')}});return o};
let BL=LS.get('wb_blocks',null);if(!BL){BL=seed();LS.set('wb_blocks',BL);LS.set('wb_seedv',SEEDV)}
if(LS.get('wb_seedv',0)<SEEDV){const h=new Set(BL.map(b=>b.n));seed().forEach(b=>{if(!h.has(b.n)){h.add(b.n);BL.push(b)}});BL.forEach(b=>{if(COLORFIX[b.n])b.c=COLORFIX[b.n]});LS.set('wb_blocks',BL);LS.set('wb_seedv',SEEDV)}
const kind=n=>/^(stair|slab|ladder|gate|fence|trapdoor|door|pane|icicle|button|colored_fire|barrel|apiary|stand|chains|chain|beehive|treasure_chest)(_|:|$)/.test(n)||/_(inv|flat|pedestal)$/.test(n)||/chest$/.test(n)?'o':'b';
const colOf=n=>(BL.find(b=>b.n==n)||{}).c||'#999999';
const toks=v=>String(v||'').toLowerCase().split(/\s+/).filter(Boolean);
const hit=(n,tk)=>tk.every(k=>n.toLowerCase().includes(k));
const sv=()=>{LS.set('wb_blocks',BL);rbl()};
function rbl(noPq){const tk=toks($('bq').value);let h='',c=0;
BL.forEach((b,i)=>{if(tk.length&&!hit(b.n,tk))return;c++;h+=`<tr><td><input type="color" value="${b.c}" data-c="${i}"></td><td>${esc(b.n)}${kind(b.n)=='o'?' <span class="m">(özel)</span>':''}</td><td><label><input type="checkbox" data-o="${i}" ${b.on?'checked':''}> aktif</label></td><td><button data-d="${i}">Sil</button></td></tr>`});
$('bt').innerHTML=h||'<tr><td class="m">Bu aramada blok yok.</td></tr>';$('bcn').textContent=c+' / '+BL.length+' blok';
$('dl').innerHTML=BL.map(b=>`<option value="${esc(b.n)}">`).join('');if(!noPq)rpq()}
$('bq').oninput=()=>rbl(true);
$('bt').onchange=e=>{const t=e.target;if(t.dataset.c!=null)BL[t.dataset.c].c=t.value;if(t.dataset.o!=null)BL[t.dataset.o].on=t.checked?1:0;LS.set('wb_blocks',BL);rpq()};
$('bt').onclick=e=>{const i=e.target.dataset.d;if(i!=null&&confirm(BL[i].n+' silinsin mi?')){BL.splice(i,1);sv()}};
let bcT=false;$('bc').oninput=()=>{bcT=true};$('bn').oninput=()=>{if(!bcT)$('bc').value=guessColor($('bn').value)};
$('ba').onclick=()=>{const n=$('bn').value.trim().toLowerCase().replace(/\s+/g,'_');if(!n)return;const c=bcT?$('bc').value:guessColor(n);const i=BL.findIndex(b=>b.n==n);if(i>=0)BL.splice(i,1);BL.unshift({n,c,on:1});$('bn').value='';bcT=false;$('bc').value='#808080';sv()};
$('bs').onclick=()=>{const h=new Set(BL.map(b=>b.n));seed().forEach(b=>{if(!h.has(b.n)){h.add(b.n);BL.push(b)}});sv()};
$('be').onclick=()=>$('bx').value=JSON.stringify(BL);
$('bi').onclick=()=>{try{JSON.parse($('bx').value).forEach(b=>{if(!b.n)return;const i=BL.findIndex(x=>x.n==b.n);if(i>=0)BL.splice(i,1);BL.unshift({n:b.n,c:b.c||guessColor(b.n),on:b.on===0?0:1})});sv()}catch(e){alert('JSON okunamadı')}};
/* damlalık: resimden renk al */
(function(){const ec=$('ec'),x=ec.getContext('2d',{willReadFrequently:true});
$('ef').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{const k=Math.min(1,640/im.width);ec.width=Math.round(im.width*k);ec.height=Math.round(im.height*k);x.drawImage(im,0,0,ec.width,ec.height);ec.hidden=false;$('eh').textContent='Resme dokun.'};im.src=URL.createObjectURL(f)};
ec.onpointerup=e=>{const r=ec.getBoundingClientRect(),px=Math.round((e.clientX-r.left)*ec.width/r.width),py=Math.round((e.clientY-r.top)*ec.height/r.height);
const d=x.getImageData(Math.max(0,px-2),Math.max(0,py-2),5,5).data;let R=0,G=0,B=0,n=0;for(let i=0;i<d.length;i+=4){R+=d[i];G+=d[i+1];B+=d[i+2];n++}
const h='#'+[R,G,B].map(v=>Math.round(v/n).toString(16).padStart(2,'0')).join('');$('bc').value=h;bcT=true;$('eh').textContent='Seçilen renk: '+h+' → yukarıya yazıldı. Blok adını yazıp "Ekle / Güncelle"ye bas.'}})();
/* 2D sekmesi: aranabilir blok listesi */
function rpq(){const tk=toks($('pq').value);let h='',c=0,tot=0;
BL.forEach((b,i)=>{if(kind(b.n)!='b')return;tot++;if(tk.length&&!hit(b.n,tk))return;c++;if(c>250)return;h+=`<tr><td><input type="checkbox" data-p="${i}" ${b.on?'checked':''}></td><td><span class="sw" style="background:${b.c}"></span></td><td>${esc(b.n)}</td></tr>`});
$('pqt').innerHTML=h||'<tr><td class="m">Bu aramada blok yok.</td></tr>';rpc(c>250?' · ilk 250 gösteriliyor, aramayı daralt':'')}
function rpc(x){const a=BL.filter(b=>b.on&&kind(b.n)=='b').length;$('pqc').textContent='Resimde kullanılacak aktif blok: '+a+(x||'')}
$('pq').oninput=rpq;
$('pqt').onchange=e=>{const i=e.target.dataset.p;if(i!=null){BL[i].on=e.target.checked?1:0;LS.set('wb_blocks',BL);rbl(true);rpc()}};
const vis2=()=>{const tk=toks($('pq').value);return BL.filter(b=>kind(b.n)=='b'&&(!tk.length||hit(b.n,tk)))};
$('pq1').onclick=()=>{vis2().forEach(b=>b.on=1);sv()};
$('pq0').onclick=()=>{vis2().forEach(b=>b.on=0);sv()};
$('pqo').onclick=()=>{const v=new Set(vis2());BL.forEach(b=>{if(kind(b.n)=='b')b.on=v.has(b)?1:0});sv()};
rbl();
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#tabs button').forEach(x=>x.classList.add('off'));b.classList.remove('off');['tb','tp','ts','tc','tw'].forEach(t=>$(t).hidden=t!=b.dataset.t)});
/* blok seçici (arama pencereli) */
let pkRes=null;
function pickBlock(o){return new Promise(res=>{pkRes=res;const q=$('pkq'),l=$('pkl');$('pkt').textContent=o.title||'Blok seç';$('pkm').hidden=false;q.value='';
const items=(o.extra||[]).concat(o.list.map(n=>[n,n]));
const draw=()=>{const tk=toks(q.value);let c=0,h='';for(const[v,t]of items){if(tk.length&&!hit(t,tk))continue;if(++c>300)break;const col=(v=='auto'||v=='skip')?'transparent':colOf(v);h+=`<div class="pi${v==o.current?' cur':''}" data-v="${esc(v)}"><span class="sw" style="background:${col}"></span>${esc(t)}</div>`}l.innerHTML=h||'<div class="m" style="padding:8px">Sonuç yok. Bloklar sekmesinde ekleyebilirsin.</div>'};
q.oninput=draw;draw();l.scrollTop=0;setTimeout(()=>q.focus(),50)})}
function pkClose(v){$('pkm').hidden=true;const r=pkRes;pkRes=null;if(r)r(v)}
$('pkl').onclick=e=>{const d=e.target.closest('.pi');if(d)pkClose(d.dataset.v)};
$('pkx').onclick=()=>pkClose(null);$('pkm').onclick=e=>{if(e.target==$('pkm'))pkClose(null)};

// viewer
const cv=$('cv'),st=$('st');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true}),S=new THREE.Scene(),C=new THREE.PerspectiveCamera(50,1,.05,100000);
S.add(new THREE.AmbientLight(0xffffff,.7));const Ld=new THREE.DirectionalLight(0xffffff,.8);Ld.position.set(-30,80,-40);S.add(Ld);
let T=new THREE.Vector3(),Dd=60,yaw=.4,pit=.3,mesh=null,HM=null;
function cam(){C.position.set(T.x+Dd*Math.sin(yaw)*Math.cos(pit),T.y+Dd*Math.sin(pit),T.z-Dd*Math.cos(yaw)*Math.cos(pit));C.near=Math.max(.02,Dd*.02);C.far=Math.max(5000,Dd*100);C.updateProjectionMatrix();C.lookAt(T);R.render(S,C)}
function rs(){R.setSize(cv.clientWidth,cv.clientHeight,false);C.aspect=cv.clientWidth/cv.clientHeight;C.updateProjectionMatrix();cam()}
addEventListener('resize',rs);
const P=new Map(),clz=v=>Math.min(20000,Math.max(.3,v));
function panBy(dx,dy){C.updateMatrixWorld(true);const k=2*Dd*Math.tan(C.fov*Math.PI/360)/Math.max(1,cv.clientHeight),r=new THREE.Vector3().setFromMatrixColumn(C.matrixWorld,0),u=new THREE.Vector3().setFromMatrixColumn(C.matrixWorld,1);T.addScaledVector(r,-dx*k).addScaledVector(u,dy*k)}
cv.onpointerdown=e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY])};
cv.onpointerup=cv.onpointercancel=e=>{P.delete(e.pointerId)};
cv.oncontextmenu=e=>e.preventDefault();
cv.onpointermove=e=>{const o=P.get(e.pointerId);if(!o)return;
if(P.size==1){const dx=e.clientX-o[0],dy=e.clientY-o[1];if((e.buttons&2)||e.shiftKey)panBy(dx,dy);else{yaw-=dx*.008;pit=Math.max(-1.5,Math.min(1.5,pit+dy*.008))}P.set(e.pointerId,[e.clientX,e.clientY])}
else if(P.size==2){const a0=[...P.values()];P.set(e.pointerId,[e.clientX,e.clientY]);const a1=[...P.values()],md=a=>[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2],ds=a=>Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]),m0=md(a0),m1=md(a1),d0=ds(a0),d1=ds(a1);
if(d0>5&&d1>5)Dd=clz(Dd*d0/d1);panBy(m1[0]-m0[0],m1[1]-m0[1])}
else P.set(e.pointerId,[e.clientX,e.clientY]);
cam()};
cv.onwheel=e=>{e.preventDefault();Dd=clz(Dd*Math.exp(e.deltaY*.0015));cam()};
$('vr').onclick=()=>{if(!HM)return;T.copy(HM.T);Dd=HM.Dd;yaw=HM.yaw;pit=HM.pit;cam()};

/* ---- çıktı: parçalar, ön izleme ---- */
let CH=[],shown=0;const PG=20;
const prg=$('prg');
function setP(f,m){if(m)st.textContent=m+(f>=0&&f<1?' %'+Math.round(f*100):'');prg.hidden=!(f>=0&&f<1);prg.value=f}
function showMore(){const out=$('out');for(let i=shown;i<Math.min(CH.length,shown+PG);i++){const t=CH[i],d=document.createElement('div');d.className='ch';
d.innerHTML=`<div class="sp"><b>Parça ${i+1}/${CH.length} (${t.length} karakter)</b><button>Kopyala</button></div><textarea readonly></textarea>`;d.querySelector('textarea').value=t;
d.querySelector('button').onclick=async e=>{const ta=d.querySelector('textarea');try{await navigator.clipboard.writeText(t)}catch(_){ta.select();document.execCommand('copy')}e.target.textContent='Kopyalandı';setTimeout(()=>e.target.textContent='Kopyala',1500)};out.appendChild(d)}
shown=Math.min(CH.length,shown+PG);const mo=$('more');mo.innerHTML='';
if(shown<CH.length){const b=document.createElement('button');b.textContent='Sonraki '+Math.min(PG,CH.length-shown)+' parçayı göster ('+shown+'/'+CH.length+')';b.onclick=showMore;mo.appendChild(b)}}
function finishPacked(res,v){CH=res.chunks;
if(mesh){S.remove(mesh);mesh.geometry.dispose();mesh.material.dispose();mesh=null}
const n=res.cidx.length,bxs=res.boxes,cl=res.cols.map(h=>new THREE.Color(h));
mesh=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshLambertMaterial(),Math.max(1,n));
const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),p=new THREE.Vector3(),s=new THREE.Vector3();
for(let i=0;i<n;i++){const b=i*6;p.set(-bxs[b],bxs[b+1],bxs[b+2]);s.set(bxs[b+3]*.998,bxs[b+4]*.998,bxs[b+5]*.998);M.compose(p,Q,s);mesh.setMatrixAt(i,M);mesh.setColorAt(i,cl[res.cidx[i]]||cl[0]||new THREE.Color('#999'))}
mesh.count=n;mesh.frustumCulled=false;S.add(mesh);
const[W,H,L]=res.stats.dims,mx=[W,H,L];T.set(-mx[0]/2,mx[1]/2,mx[2]/2);Dd=Math.max(...mx)*1.3+6;yaw=v==2?.5:0;pit=v==1?1.2:v==2?.3:.05;HM={T:T.clone(),Dd,yaw,pit};cam();
const x=res.stats,chars=CH.reduce((a,c)=>a+c.length,0);
st.textContent=`${x.nCmd} komut · ${CH.length} parça · ${chars} karakter · ${W}×${H}×${L} blok`+(x.nShapes?` · ${x.nShapes} şekil komutu`:'')+(x.skipped?` · atlanan ${x.skipped} blok`:'')+` · ${(x.ms/1000).toFixed(1)} sn`+(x.previewCut?' · ön izleme sadeleştirildi (komutlar eksiksiz)':'');
$('out').innerHTML='';shown=0;showMore()}
/* ---- çalıştırıcı: büyük işleri arka planda (Web Worker) yapar, olmazsa sayfada parça parça ---- */
let CORE_SRC=null;fetch('js/core.js').then(r=>r.text()).then(t=>{CORE_SRC=t}).catch(()=>{});
let WK=null,WKtried=false,reqId=0;const pend=new Map();
function worker(){if(WKtried)return WK;if(!CORE_SRC)return null;WKtried=true;
try{const src=CORE_SRC+`
self.onmessage=async e=>{const m=e.data,pp=(f,t)=>self.postMessage({id:m.id,t:'p',f:f,m:t});try{let r;
if(m.cmd=='parse')r=await CORE.parse(m.buf,m.name,m.ms,pp);else r=await CORE.build(m.RS,m.o,pp,m.src);
self.postMessage({id:m.id,t:'r',r:r})}catch(err){self.postMessage({id:m.id,t:'e',m:String(err&&err.message||err)})}};`;
const w=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));
w.onmessage=e=>{const m=e.data,p=pend.get(m.id);if(!p)return;if(m.t=='p'){p.onp&&p.onp(m.f,m.m)}else{pend.delete(m.id);m.t=='r'?p.res(m.r):p.rej(new Error(m.m))}};
w.onerror=ev=>{WK=null;const er=new Error('worker');er.wkfail=true;pend.forEach(p=>p.rej(er));pend.clear()};
WK=w}catch(e){WK=null}return WK}
async function call(cmd,pl,onp){const w=worker();
if(w){try{return await new Promise((res,rej)=>{const id=++reqId;pend.set(id,{res,rej,onp});w.postMessage(Object.assign({id,cmd},pl))})}catch(e){if(!(e&&e.wkfail))throw e}}
return cmd=='parse'?CORE.parse(pl.buf,pl.name,pl.ms,onp):CORE.build(pl.RS,pl.o,onp,pl.src)}
const colMap=()=>{const o={};BL.forEach(b=>o[b.n]=b.c);return o};
let busy=false;
async function run(btn,fn){if(busy)return;busy=true;if(btn)btn.disabled=true;try{await fn()}catch(err){prg.hidden=true;const m=String(err&&err.message||err);st.textContent='Hata: '+(/allocation|memory|Array buffer/i.test(m)?'Bellek yetmedi. Daha küçük bir dosya dene.':m)}finally{busy=false;if(btn)btn.disabled=false}}
/* ---- 2D resim ---- */
let IM=null;$('pf').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{IM=im;st.textContent='Resim yüklendi ('+im.width+'×'+im.height+'). Üret\'e basmadan önce aşağıdan kullanılacak blokları seçebilirsin.'};im.src=URL.createObjectURL(f)};
function lab(h){let v=labC.get(h);if(v)return v;const[r,g,b]=rgb(h).map(c=>{c/=255;return c>.04045?Math.pow((c+.055)/1.055,2.4):c/12.92});return lab3(r,g,b,h)}
const labC=new Map();
function lab3(r,g,b,key){let x=(r*.4124+g*.3576+b*.1805)/.95047,y=r*.2126+g*.7152+b*.0722,z=(r*.0193+g*.1192+b*.9505)/1.08883;const f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;x=f(x);y=f(y);z=f(z);const v=[116*y-16,500*(x-y),200*(y-z)];if(key)labC.set(key,v);return v}
const lin=c=>{c/=255;return c>.04045?Math.pow((c+.055)/1.055,2.4):c/12.92};
$('pg').onclick=()=>run($('pg'),async()=>{if(!IM){st.textContent='Önce resim seç.';return}
const act=BL.filter(b=>b.on&&kind(b.n)=='b');if(!act.length){st.textContent='Aktif blok yok. Aşağıdaki listeden blok seç.';return}
const pal=act.map(b=>({n:b.n,l:lab(b.c)})),N=+$('pr').value,land=IM.width>=IM.height,W=land?N:Math.max(1,Math.round(N*IM.width/IM.height)),H=land?Math.max(1,Math.round(N*IM.height/IM.width)):N;
const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=true;x.drawImage(IM,0,0,W,H);const px=x.getImageData(0,0,W,H).data,wall=$('pd').value=='w';
const data=new Uint16Array(W*H),cache=new Map(),used=new Map(),names=[];
for(let r=0;r<H;r++)for(let q=0;q<W;q++){const o=(r*W+q)*4;if(px[o+3]<128)continue;const key=px[o]<<16|px[o+1]<<8|px[o+2];let bi=cache.get(key);
if(bi==null){const L=lab3(lin(px[o]),lin(px[o+1]),lin(px[o+2]));let bd=1e9;bi=0;for(let i=0;i<pal.length;i++){const p=pal[i].l,d=(p[0]-L[0])**2+(p[1]-L[1])**2+(p[2]-L[2])**2;if(d<bd){bd=d;bi=i}}cache.set(key,bi)}
let id=used.get(bi);if(id==null){names.push({Name:pal[bi].n,Properties:{}});id=names.length;used.set(bi,id)}data[(H-1-r)*W+q]=id}
const RS={};names.forEach(q=>RS[q.Name]=q.Name);
const src={size:wall?[W,H,1]:[W,1,H],palette:names,data,cnt:null};
const res=await call('build',{RS,o:{mirror:false,shapes:false,colors:colMap()},src},setP);prg.hidden=true;
if(!res){st.textContent='Resimde uygun piksel yok.';return}finishPacked(res,wall?0:1)});
/* ---- 3D yapı: Minecraft blok adına bakarak eşleme ---- */
const GC={white:'white',orange:'orange',magenta:'magenta',light_blue:'cyan',yellow:'yellow',lime:'green',pink:'pink',gray:'dark_grey',light_gray:'grey',cyan:'cyan',purple:'violet',blue:'blue',brown:'brown',green:'dark_green',red:'red',black:'black'};
const DNAME={oak_planks:'apple',spruce_planks:'pine',birch_planks:'birch',jungle_planks:'junglewood',acacia_planks:'acacia',cherry_planks:'cherry_blossom',bamboo_planks:'bamboo_wood',stone:'stone',dirt:'dirt',coarse_dirt:'dirt',cobblestone:'cobble',stone_bricks:'stonebrick',mossy_stone_bricks:'stonebrickmossy',cracked_stone_bricks:'stonebrickcracked',chiseled_stone_bricks:'stonebrickcarved',mossy_cobblestone:'mossycobble',glowstone:'glowstone',snow_block:'snow',sand:'sand',red_sand:'redsand',sandstone:'sandstone',red_sandstone:'redsandstone',smooth_sandstone:'sandstonesmooth',smooth_red_sandstone:'redsandstonesmooth',chiseled_sandstone:'sandstonecarved',chiseled_red_sandstone:'redsandstonecarved',bricks:'brick',glass:'glass',quartz_block:'quartz',quartz_pillar:'quartz_pillar',chiseled_quartz_block:'quartz_chiseled',hay_block:'straw',honeycomb_block:'honeycomb_block',slime_block:'slimeblock',obsidian:'obsidian',iron_block:'steelblock',melon:'watermelon_fruit',pumpkin:'pumpkin_fruit',grass_block:'dirt_with_grass',moss_block:'moss_block',smooth_basalt:'smoother_basalt',amethyst_block:'amethyst_block',calcite:'calcite_block',coal_block:'coalblock',ice:'ice',packed_ice:'packedice',diamond_block:'diamondblock'};
const FAMRE=/^(light_blue|light_gray|white|orange|magenta|yellow|lime|pink|gray|cyan|purple|blue|brown|green|red|black)_(wool|concrete|terracotta|stained_glass)$/;
function direct(s){let c=DNAME[s];if(!c){const m=s.match(FAMRE);if(m){const g=GC[m[1]];c=m[2]=='wool'?'wool:'+g:m[2]=='concrete'?'concrete_'+g:m[2]=='terracotta'?'terracotta_'+g:'glass_'+g}}
return c&&BL.some(b=>b.n==c&&b.on)?c:null}
const DM={'minecraft:crafting_table':'workbench_birch_wood','minecraft:furnace':'steel_furnace','minecraft:purpur_block':'amethyst_block','minecraft:purpur_pillar':'concrete_violet','minecraft:end_stone_bricks':'sandstone','minecraft:magenta_stained_glass':'glass_magenta','minecraft:end_rod':'lightstone_gray_off','minecraft:obsidian':'obsidian','minecraft:purpur_stairs':'stair_concrete_concrete_violet','minecraft:purpur_slab':'slab_concrete_concrete_violet','minecraft:ladder':'ladder','minecraft:chest':'chest'};
let MP=Object.assign({},DM,LS.get('wb_map',{})),CNT={},HAVE=false;
const CW={light_blue:'3ab3da',light_gray:'8e8e86',white:'e9ecec',orange:'f07613',magenta:'bd44b3',yellow:'f8c627',lime:'70b919',pink:'ed8dac',gray:'3e4447',cyan:'158991',purple:'792aac',blue:'35399d',brown:'724728',green:'546d1b',red:'a12722',black:'141519'};
const CCON={light_blue:'2389c6',light_gray:'7d7d73',white:'cfd5d6',orange:'e06101',magenta:'a9309f',yellow:'f1af15',lime:'5ea918',pink:'d5658f',gray:'36393d',cyan:'157788',purple:'64209c',blue:'2c2e8f',brown:'603c20',green:'495b24',red:'8e2121',black:'080a0f'};
const CTER={light_blue:'706c8a',light_gray:'876b62',white:'d1b2a1',orange:'a15325',magenta:'95586c',yellow:'ba8523',lime:'677535',pink:'a14e4e',gray:'392923',cyan:'575b5b',purple:'764656',blue:'4a3b5b',brown:'4d3323',green:'4c532a',red:'8f3d2e',black:'251710'};
const RL=[[/dark_oak/,'422b14'],[/mangrove/,'763633'],[/spruce/,'725430'],[/birch/,'c0af79'],[/jungle/,'a07351'],[/acacia/,'a85a32'],[/cherry/,'e2b2ac'],[/bamboo/,'c1ad51'],[/crimson/,'653046'],[/warped/,'2b6863'],[/oak/,'a2824e'],[/blackstone/,'2a252c'],[/deepslate/,'4d4d52'],[/end_stone/,'dbdba0'],[/purpur/,'a77ba7'],[/red_sand/,'a95821'],[/sand/,'dbcfa3'],[/quartz/,'ece6df'],[/dark_prismarine/,'345c4c'],[/prismarine/,'5b9a8e'],[/sea_lantern/,'cde7e0'],[/glowstone/,'d8a95e'],[/obsidian/,'15101f'],[/bedrock/,'555555'],[/netherrack/,'6f3030'],[/nether_brick/,'2c161b'],[/soul_/,'51402f'],[/magma/,'8b3a12'],[/basalt/,'4a4a4e'],[/tuff/,'6c6d62'],[/calcite/,'e0e0d8'],[/amethyst/,'9b6fc4'],[/mossy/,'6d8052'],[/cobble/,'7f7f7f'],[/stone_brick/,'7a7a7a'],[/andesite/,'888888'],[/diorite/,'bdbdbd'],[/granite/,'9a6b58'],[/stone/,'7d7d7d'],[/brick/,'96534a'],[/mud/,'3d3a40'],[/clay/,'a0a6b4'],[/terracotta/,'985e43'],[/dirt|farmland|path/,'866043'],[/podzol/,'5b4a2a'],[/grass/,'6a9a3c'],[/moss/,'596d2c'],[/leaves/,'3c8a2a'],[/snow/,'f5fafa'],[/blue_ice/,'74a8f5'],[/packed_ice/,'7fa7e0'],[/ice/,'9bc3f0'],[/gravel/,'837f7e'],[/oxidized/,'52a385'],[/copper/,'c26b4a'],[/netherite/,'3a363b'],[/iron/,'dcdcdc'],[/gold/,'f9d23c'],[/diamond/,'6ee7e0'],[/emerald/,'2ecb5e'],[/lapis/,'1f43a6'],[/redstone/,'a81b0c'],[/coal/,'101010'],[/glass/,'cfe8f0'],[/hay/,'c6a31a'],[/sponge/,'c9c94a'],[/pumpkin/,'c97a1a'],[/bone/,'e8e4d0']];
RL.unshift([/iron_ore/,'a89a8a'],[/copper_ore/,'9a8a7a'],[/gold_ore/,'d8c050'],[/diamond_ore/,'7ad8e0'],[/emerald_ore/,'4ad06a'],[/lapis_ore/,'3a56b0'],[/redstone_ore/,'a83a2a'],[/coal_ore/,'858585'],[/bookshelf/,'a2824e'],[/crafting_table/,'9a6a3a'],[/furnace|smoker|blast_furnace/,'7a7a7a'],[/target/,'d8c8b0'],[/flower_pot/,'9a5a42'],[/lily_pad|vine|sapling|fern/,'3a7a2a'],[/cobweb/,'e8e8e8'],[/poppy/,'c02a2a'],[/dandelion/,'f0d030'],[/honey/,'e0a030'],[/lodestone/,'5a5a62'],[/cherry_leaves/,'f0b4cc'],[/flowering_azalea_leaves/,'7a9a3a'],[/azalea_leaves/,'5a7a2a'],[/dark_oak_leaves/,'2f5a1f'],[/spruce_leaves/,'3f5f3f'],[/birch_leaves/,'7aa050'],[/jungle_leaves/,'3a8a22'],[/acacia_leaves/,'5a8a2a'],[/mangrove_leaves/,'4a7a2a'],[/oak_leaves/,'4a8a30'],[/leaves/,'3c8a2a']);
function mcColor(n){n=n.replace('minecraft:','');const vm=n.match(/^vox:([0-9a-f]{6})$/);if(vm)return'#'+vm[1];if(n.startsWith('obj:'))return'#808080';
if(/wool|concrete|terracotta|glazed|stained|shulker/.test(n)){const k=Object.keys(CW).find(c=>n.includes(c));if(k){const T=/concrete/.test(n)?CCON:/terracotta/.test(n)&&!/glazed/.test(n)?CTER:CW;return'#'+T[k]}}
const r=RL.find(x=>x[0].test(n));return r?'#'+r[1]:null}
const rgb=h=>{h=String(h).replace('#','');return[0,2,4].map(i=>parseInt(h.substr(i,2),16))};
function near(h,l){let b=null,bd=1e9;const a=lab(h);l.forEach(e=>{const c=lab(e.c),d=Math.hypot(a[0]-c[0],a[1]-c[1],a[2]-c[2]);if(d<bd){bd=d;b=e}});return b?[b,bd]:null}
const SKIPALL=/(^air$|cave_air|void_air|barrier|structure_void|^light$|jigsaw|structure_block|command_block|^water$|^lava$|bubble_column|^fire$|moving_piston|piston_head)/;
const FAM=[[/fence_gate/,/^gate_/],[/(_fence|^fence)$/,/^fence_/],[/trapdoor/,/^trapdoor/],[/_door$/,/^door_/],[/(glass_pane|(^|_)pane)$/,/^pane_/],[/iron_bars|_bars$/,/^bar_/],[/_wall$/,/_inv$/],[/(button|pressure_plate)/,/^button_/],[/(^|_)chain$/,/^chain/],[/(torch|lantern|candle|end_rod|campfire|^lamp)/,/lightstone/],[/ladder/,/^ladder/],[/chest/,/chest$/],[/barrel/,/^barrel/],[/icicle|pointed_dripstone/,/^icicle/]];
const famOf=s=>{for(const f of FAM)if(f[0].test(s))return f[1];return null};
const CAT=[[/leaves|azalea$|vine|lily_pad|fern|grass$|seagrass|kelp|sapling|bush/,/(leaves|needles)/],[/(_log|_wood|_stem|_hyphae)$/,/(_tree$|^stripped_wood|^log_)/],[/glass/,/^glass(_|$)/],[/(^|_)ice$/,/ice/],[/_ore$/,/(stone_with|_ore)/]];
const tkn=n=>String(n).toLowerCase().replace('minecraft:','').split(/[_:]/).map(w=>w.replace(/^gray$/,'grey').replace(/^cobblestone$/,'cobble').replace(/s$/,'')).filter(w=>w&&!/^(block|inv|flat|off|on|wood|default)$/.test(w));
function nearN(hx,l,mc){if(!l.length)return null;const a=lab(hx),t=new Set(tkn(mc));let b=null,bd=1e9;for(const e of l){const c=lab(e.c);let d=Math.hypot(a[0]-c[0],a[1]-c[1],a[2]-c[2]),m=0;for(const w of tkn(e.n))if(t.has(w))m++;d-=Math.min(m*12,36);if(e.n==String(mc).replace('minecraft:',''))d-=30;if(d<bd){bd=d;b=e}}return[b,bd]}
const colorWord=s=>{const k=Object.keys(CW).find(c=>s.includes(c));return k?'#'+CW[k]:null};
function resolve(n,sel){if(sel=='skip')return null;if(sel&&sel!='auto')return sel;
let s=n.replace('minecraft:','');if(SKIPALL.test(s))return null;
s=s.replace(/_wall_banner$|_banner$|_carpet$|_bed$/,'_wool');
const act=BL.filter(b=>b.on),full=act.filter(b=>kind(b.n)=='b');
const kd=s.includes('stairs')?'stair_':s.includes('slab')?'slab_':null,fm=kd?null:famOf(s);
const hx=mcColor(s)||colorWord(s)||'#8a8a8a';
if(fm){const r=nearN(hx,act.filter(b=>fm.test(b.n)),s);if(r)return r[0].n}
if(!kd){const d=direct(s);if(d)return d}
if(kd){const sp=nearN(hx,act.filter(b=>b.n.startsWith(kd)),s);if(sp&&sp[1]<=45)return sp[0].n;const f=nearN(hx,full,s);return f?f[0].n:null}
for(const c of CAT)if(c[0].test(s)){const r=nearN(hx,full.filter(b=>c[1].test(b.n)),s);if(r)return r[0].n}
const f=nearN(hx,full,s);return f?f[0].n:null}
const optList=n=>{const s=n.replace('minecraft:',''),kd=s.includes('stairs')?'stair_':s.includes('slab')?'slab_':null,fm=kd?null:famOf(s),fu=BL.filter(b=>kind(b.n)=='b').map(b=>b.n);return kd?BL.filter(b=>b.n.startsWith(kd)).map(b=>b.n).concat(fu):fm?BL.filter(b=>fm.test(b.n)).map(b=>b.n).concat(fu):fu};
const pkLabel=v=>v=='auto'?'Otomatik':v=='skip'?'Atla':v;

function rnt(){$('nt').innerHTML='<tr><td>Minecraft bloğu</td><td>Adet</td><td>Seçim</td><td>Sonuç</td></tr>'+Object.entries(CNT).sort((a,b)=>b[1]-a[1]).map(([n,c])=>{const v=MP[n]||'auto',h=mcColor(n);
return`<tr><td class="bk">${cube(n,h)}<span>${esc(n.replace('minecraft:',''))}</span></td><td>${c}</td><td><button class="pk" data-m="${esc(n)}" data-v="${esc(v)}">${esc(pkLabel(v))} ▾</button></td><td data-r="${esc(n)}"></td></tr>`}).join('');upr()}
function upr(){setTimeout(()=>fillCubes($('nt')),0);document.querySelectorAll('#nt .pk').forEach(e=>{const n=e.dataset.m,r=resolve(n,e.dataset.v),c=e.closest('tr').querySelector('[data-r]');c.innerHTML=r?`<span class="bk">${cube(r,colOf(r))}<span>${esc(r)}</span></span>`:'<i>atlanır</i>'})}
$('nt').onclick=async e=>{const b=e.target.closest('.pk');if(!b)return;const n=b.dataset.m,v=await pickBlock({title:n.replace('minecraft:','')+' için blok seç',list:optList(n),current:b.dataset.v,extra:[['auto','Otomatik (isme ve renge göre)'],['skip','Atla (koyma)']]});
if(v==null)return;MP[n]=v;LS.set('wb_map',MP);b.dataset.v=v;b.textContent=pkLabel(v)+' ▾';upr()};
$('nfull').onchange=upr;
$('tpk').onchange=async e=>{const f=e.target.files[0];if(!f)return;const i=$('tpi');try{i.textContent='Okunuyor…';const m=await readZip(await f.arrayBuffer()),k=Object.keys(m).length;if(!k)throw Error('Blok dokusu bulunamadı');i.textContent=k+' doku çözülüyor…';const c=await useTextures(m);try{await idbSet(m)}catch(_){}i.textContent=c+' blok dokusu yüklendi';fillCubes(document,true)}catch(er){i.textContent='Hata: '+er.message}};
$('tpc').onclick=async()=>{await useTextures({});try{await idbSet({})}catch(_){}$('tpi').textContent='Dokular silindi';fillCubes(document,true)};
idbGet().then(async m=>{if(m&&Object.keys(m).length){const c=await useTextures(m);$('tpi').textContent=c+' blok dokusu yüklü';fillCubes(document,true)}}).catch(()=>{});

$('na').onclick=()=>{Object.keys(CNT).forEach(n=>MP[n]='auto');LS.set('wb_map',MP);rnt()};
$('nf').onchange=e=>run(null,async()=>{const f=e.target.files[0];if(!f)return;HAVE=false;setP(0,'Dosya okunuyor…');await new Promise(r=>setTimeout(r,30));const buf=await f.arrayBuffer();
const r=await call('parse',{buf,name:f.name,ms:+$('ms').value||64},setP);prg.hidden=true;CNT=r.CNT;HAVE=true;rnt();
st.textContent=`Yapı okundu: ${r.size.join('×')} · ${r.total} blok. Seçimleri kontrol edip Üret'e bas.`});
$('ng').onclick=()=>run($('ng'),async()=>{if(!HAVE){st.textContent='Önce yapı dosyası seç.';return}
const RS={};document.querySelectorAll('#nt .pk').forEach(e=>{MP[e.dataset.m]=e.dataset.v;RS[e.dataset.m]=resolve(e.dataset.m,e.dataset.v)});LS.set('wb_map',MP);
setP(0,'Üretiliyor…');const res=await call('build',{RS,o:{shapes:$('nsh').checked,colors:colMap(),cap:400000}},setP);prg.hidden=true;
if(!res){st.textContent='Eşlenmiş blok yok.';return}finishPacked(res,2)});

/* ---- şekiller sekmesi ---- */
const LIM=CORE.LIM;let SH=[];
const scmd=s=>s.k.endsWith('cyl')?`/${s.k} ${s.a} ${s.h} ${s.r} ${s.b}`:s.k.endsWith('pyr')?`/${s.k} ${s.a} ${s.h} ${s.b}`:s.k.endsWith('cube')?`/${s.k} ${s.r} ${s.h} ${s.r} ${s.b}`:`/${s.k} ${s.r} ${s.b}`;
function surf(a){if(a.length<3000)return a;const K=(x,y,z)=>x+','+y+','+z,q=new Set(a.map(p=>K(p[0],p[1],p[2])));
const r=a.filter(p=>!(q.has(K(p[0]+1,p[1],p[2]))&&q.has(K(p[0]-1,p[1],p[2]))&&q.has(K(p[0],p[1]+1,p[2]))&&q.has(K(p[0],p[1]-1,p[2]))&&q.has(K(p[0],p[1],p[2]+1))&&q.has(K(p[0],p[1],p[2]-1))));
return r.length>400000?[]:r}
function rsh(){$('cl').innerHTML=SH.length?SH.map((s,i)=>`<div class="sp"><span>${esc(scmd(s))} <span class="m">konum ${s.o.join(',')}</span></span><button data-x="${i}">Sil</button></div>`).join(''):'<span class="m">Henüz şekil yok.</span>'}
$('cl').onclick=e=>{const i=e.target.dataset.x;if(i!=null){SH.splice(i,1);rsh()}};
$('cadd').onclick=()=>{const k=$('cs').value,r=Math.round(+$('cr').value),h=Math.max(1,Math.round(+$('ch').value)),b=$('cb').value.trim().toLowerCase();
if(!b||r<1){st.textContent='Blok adı ve yarıçap gir.';return}
if(r>LIM[k]){st.textContent='/'+k+' en fazla '+LIM[k]+' olabilir.';return}
SH.push({k,a:$('ca').value,h,r,b,o:['cx','cy','cz'].map(i=>Math.round(+$(i).value)||0)});rsh()};
$('cclr').onclick=()=>{SH=[];rsh()};
$('cgen').onclick=()=>{if(!SH.length){st.textContent='Önce şekil ekle.';return}
const V=SH.map(CORE.shp),mn=[1e9,1e9,1e9];V.forEach((v,j)=>v.forEach(p=>{for(let d=0;d<3;d++)mn[d]=Math.min(mn[d],p[d]+SH[j].o[d])}));
const cols=[],cm=new Map(),bl=[],ci=[],mx=[1,1,1];
SH.forEach((s,j)=>{let k=cm.get(s.b);if(k==null){k=cols.length;cols.push(colOf(s.b));cm.set(s.b,k)}
for(const p of surf(V[j])){const x=p[0]+s.o[0]-mn[0]+.5,y=p[1]+s.o[1]-mn[1]+.5,z=p[2]+s.o[2]-mn[2]+.5;bl.push(x,y,z,1,1,1);ci.push(k);if(x+.5>mx[0])mx[0]=x+.5;if(y+.5>mx[1])mx[1]=y+.5;if(z+.5>mx[2])mx[2]=z+.5}});
const chunks=CORE.chunkItems(SH.map(s=>({t:s.o,line:scmd(s)})));
finishPacked({chunks,boxes:new Float32Array(bl),cidx:Uint16Array.from(ci),cols,stats:{dims:mx.map(Math.ceil),nCmd:SH.length,nShapes:SH.length,skipped:0,ms:0}},2)};
/* ---- indirme: İndirilenler klasörüne, "WD komutu(N).txt" adıyla ---- */
const ab2b64=buf=>{const u=new Uint8Array(buf);let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)};
/* ---- indirme için: parçaları tek kesintisiz, düz komut listesine birleştir (parça başlığı yok, tekrar eden /1 /2 ve geri-kaydırma satırları atılır) ---- */
function joinCmds(chs){const o=[],pos=[0,0,0];
chs.forEach((c,i)=>{let ls=c.split('\n');if(ls.length&&ls[ls.length-1]==='')ls.pop();
if(i>0){let k=0;for(let a=0;a<3;a++)if(pos[a])k++;ls=ls.slice(2+k)}
for(const l of ls){if(!l.length)continue;const m=/^\/shift ([xyz]) (-?\d+)$/.exec(l);if(m)pos['xyz'.indexOf(m[1])]+=+m[2];o.push(l)}});
return o}
async function saveOut(blob,name){const cap=window.Capacitor,pl=cap&&((cap.Plugins&&cap.Plugins.SaveFile)||(cap.isNativePlatform&&cap.isNativePlatform()&&cap.registerPlugin&&cap.registerPlugin('SaveFile'))),nat=cap&&cap.isNativePlatform?cap.isNativePlatform():!!pl;
if(pl&&nat){const r=await pl.begin({name,mime:blob.type||'application/octet-stream'}),SZ=768*1024;
for(let o=0;o<blob.size;o+=SZ){const b=await blob.slice(o,o+SZ).arrayBuffer();await pl.write({id:r.id,data:ab2b64(b)});setP(Math.min(.99,o/blob.size),'Kaydediliyor…')}
const f=await pl.finish({id:r.id});prg.hidden=true;return(f&&f.name)||r.name}
const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);return name}
$('txt').onclick=()=>run($('txt'),async()=>{if(!CH.length){st.textContent='Önce bir yapı üret.';return}
const n=await saveOut(new Blob([joinCmds(CH).join('\n')+'\n'],{type:'text/plain;charset=utf-8'}),'WD komutu.txt');st.textContent='Kaydedildi: '+n+' (İndirilenler)';alert('Kaydedildi:\n'+n+'\n(İndirilenler klasörü)')});
$('pdf').onclick=()=>run($('pdf'),async()=>{if(!CH.length){st.textContent='Önce bir yapı üret.';return}if(!window.jspdf){alert('PDF kütüphanesi yüklenemedi');return}
const ls=joinCmds(CH),LPP=256,per=LPP*200,parts=Math.ceil(ls.length/per);
const names=[];
for(let pt=0;pt<parts;pt++){const d=new window.jspdf.jsPDF({orientation:'landscape',unit:'pt',format:'a4'}),a=pt*per,b=Math.min(ls.length,a+per);let k=a,pg=0;
while(k<b){if(pg)d.addPage();pg++;d.setFont('courier','normal');d.setFontSize(7);
for(let col=0;col<4;col++)for(let row=0;row<64&&k<b;row++)d.text(ls[k++],30+col*196,28+row*8.6);
if(pg%4==0){setP((pt+(k-a)/(b-a))/parts,'PDF hazırlanıyor…');await new Promise(r=>setTimeout(r,0))}}
names.push(await saveOut(d.output('blob'),'WD komutu.pdf'))}
st.textContent='Kaydedildi: '+names.join(', ');alert('Kaydedildi (İndirilenler):\n'+names.join('\n'))});
rsh();rs();

