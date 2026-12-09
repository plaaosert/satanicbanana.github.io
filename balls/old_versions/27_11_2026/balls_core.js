game_id = "balls";

const FILES_PREFIX = "../../";

const GAME_VERSION = "27/11/2026";

const AILMENT_CHARS = "➴☣♨";

const layer_names = [
    "front",
    "debug_front",
    "text_main",
    "debug_back",
    "ui1",
    "ui2",
    "ui3",
    "ui4",
    "fg1",
    "fg2_raster",
    "fg2",
    "fg3",
    "bg1",
    "bg2",
    "bg3"
]

let imgs = {};

const local = window.location.href.startsWith("file://") || window.location.href.startsWith("http://localhost");
const alternate_stats_rendering_mode = true;
const show_playingaround_warning = false;

const prerender_canvas = document.getElementById("hidden-prerender-canvas");
const prerender_ctx = prerender_canvas.getContext("2d");

const PARTICLE_SIZE_MULTIPLIER = 16;

const COMBO_TIMEOUT = 2.5;
const COMBO_LERP_IN_TIME = 0.2;
const COMBO_LERP_OUT_TIME = 0.2;
const COMBO_STARTOUT_TIME = COMBO_TIMEOUT - COMBO_LERP_OUT_TIME;

const COMBO_TIER_REQ = 8;

const COMBO_HITCOUNT_PULSE_TIME = 0.5;
const COMBO_HITCOUNT_PULSE_SIZE = 0.75;

const CANVAS_FONTS = "MS Gothic, terminus, Roboto Mono, monospace";
const sizedown_lookup = {
    20: 18,
    18: 16,
    16: 14,
    14: 12,
    12: 10,
    10: 9,
    9: 8,
    8: 7,
    7: 6,
    6: 5,
    5: 4
}

let num_textures_loaded = 0;
let num_textures_needed = 0;

let superlazy_audios_awaited = 0;
let user_skipped_superlazy_pause = false;

const make_damage_numbers = true;

let camera_position_target = null;
let camera_position_lerp_intens = 1;

let camera_zoom_target = null;
let camera_zoom_lerp_intens = 1;

let camera_operation_timeout_max = 0.001;
let camera_operation_timeout = 0;

let last_death_sound_cooldown = 0;

let rotdeg = 45;
let scaleamt = 1;

let materials2sprites = {
    "neutral": ["Neutral", "wht", "#ccc"],
    "blue": ["Starmetal", "material_blue", "#9bf"],
    "green": ["Fluorite", "material_green", "#7d7"],
    "red": ["Cinnabar", "material_red", "#f88"],
    "white": ["Radiance", "material_white", "#ff0"],
}

let materials2descs = {
    "neutral": "Neutral. This is only an alignment (not a material).",
    "blue": `Used for defensive and speed-based upgrades. ${materials2sprites.blue[0]}-aligned balls are enterprising and logical, but can be callous and unempathetic.`,
    "green": `Used for upgrades concerned with scaling, growth or reactivity. ${materials2sprites.green[0]}-aligned balls believe in growth and nature but can be traditionalist and stubborn.`,
    "red": `Used for damage upgrades, and often as a supplementary material for upgrades with tradeoffs or downsides. ${materials2sprites.red[0]}-aligned balls are free and uninhibited but can be selfish and amoral.`,
    "white": `Used for rare, unique upgrades. ${materials2sprites.white[0]}-aligned balls are unique, often undefinable by traditional value sets.`,
}

let ending_game = false;
let mysterious_powers_enabled = false;
let current_mysterious_power = {name: null, power: 5};

let STARTING_HP = 100;
let stored_starting_hp = null;

let default_ball_radius = 512;

let run_function_on_match_end = null;

const MACINTOSH_COMETS_START_DELAY = 2;
let macintosh_comets_timer = MACINTOSH_COMETS_START_DELAY;
let macintosh_comets_delays = [3.4, 12.4];

const MACINTOSH_STAR_START_DELAY = 0;
let macintosh_star_timer = MACINTOSH_STAR_START_DELAY
let macintosh_star_delays = [0.05, 0.2];
let macintosh_star_counts = [0, 4];

let fully_loaded = false;

let ending_game_timer_max = 200;
let ending_game_timer = ending_game_timer_max;
let triggered_game_end_mus = false;

let cutscene_time_stop_dur = 0;

const BALL_RENDERING_METHODS = {
    VECTOR: "VECTOR",
    RASTER: "RASTER",
    AERO: "AERO",
}

const BALL_RENDERING_METHODS_INFO = {
    [BALL_RENDERING_METHODS.VECTOR]: {
        desc: "Default, fastest rendering mode."
    },

    [BALL_RENDERING_METHODS.RASTER]: {
        desc: "You shouldn't use this.",
        disabled: true
    },

    [BALL_RENDERING_METHODS.AERO]: {
        desc: "More advanced shading that supports non-flat ball colours."
    }
}

const AERO_LIGHTING_CONFIGS = {
    SIMPLE: "SIMPLE",
    VISTA: "VISTA",
    NEON: "NEON",
    SPOTLIGHT: "SPOTLIGHT",
    JELLY: "JELLY",
}

const AERO_LIGHTING_CONFIGS_INFO = {
    [AERO_LIGHTING_CONFIGS.SIMPLE]: {
        desc: "Single light source with simple shading.",
    },

    [AERO_LIGHTING_CONFIGS.VISTA]: {
        desc: "Shading with multiple light sources to emulate the Aero style.",
    },

    [AERO_LIGHTING_CONFIGS.NEON]: {
        desc: "Incomplete!",
        disabled: true
    },

    [AERO_LIGHTING_CONFIGS.SPOTLIGHT]: {
        desc: "Two opposite auroras on the corners with slightly offset global lighting.",
    },

    [AERO_LIGHTING_CONFIGS.JELLY]: {
        desc: "Semitransparent bouncy jelly.",
    },
}

const AERO_BACKGROUNDS = {
    NONE: "NONE",
    // RENDERED: "RENDERED",
    VISTA: "VISTA",
    PARALLAX_GRID: "PARALLAX_GRID",
    MACINTOSH: "MACINTOSH",
    ALIEN_PLANET: "ALIEN_PLANET",
}

const AERO_BACKGROUNDS_INFO = {
    [AERO_BACKGROUNDS.NONE]: {
        desc: "No background.",
    },

    // [AERO_BACKGROUNDS.RENDERED]: {
    //     desc: "A simple cube-like render.",
    // },

    [AERO_BACKGROUNDS.VISTA]: {
        desc: "An edited version of a Vista-style wallpaper: https://www.reddit.com/r/FrutigerAero/comments/1eqwt3s/windows_vistainspired_wallpapers_i_made_in_about/",
    },

    [AERO_BACKGROUNDS.PARALLAX_GRID]: {
        desc: "A slowly moving parallax grid.",
    },

    [AERO_BACKGROUNDS.MACINTOSH]: {
        desc: "Adapted from the classic album art of Macintosh Plus - Floral Shoppe.",
    },

    [AERO_BACKGROUNDS.ALIEN_PLANET]: {
        desc: "An alien landscape. Well, more like a colour shifted Earth landscape from https://commons.wikimedia.org/wiki/File:Parque_nacional_serra_da_capivara-THIAGO_CAMPI-03.jpg, but close enough.",
    },
}

let render_data = {};

let BALL_RENDERING_METHOD = BALL_RENDERING_METHODS.VECTOR;
let AERO_LIGHTING_CONFIG = AERO_LIGHTING_CONFIGS.VISTA;
let AERO_BACKGROUND = AERO_BACKGROUNDS.NONE;
let pixelate_canvas = true;
let show_combo_info = true;
let pixelate_combo_counter = false;
let center_combo_hitcount = false;

const BALL_STATS_DISPLAY_LEVELS = {
    FULL: "FULL",
    REDUCED: "REDUCED",
    NONE: "NONE",
}

let ball_stats_display_level = BALL_STATS_DISPLAY_LEVELS.FULL;
let ball_bonuses_display_level = BALL_STATS_DISPLAY_LEVELS.FULL;
let hide_watermark = false;
let draw_ball_hp = true;

let extend_end_for_vote = false;

let old_graphics_options = {
    BALL_RENDERING_METHOD: BALL_RENDERING_METHOD,
    AERO_LIGHTING_CONFIG: AERO_LIGHTING_CONFIG,
    AERO_BACKGROUND: AERO_BACKGROUND,
    pixelate_canvas: pixelate_canvas,
}

let bg_changed = true;
let switched_to_endgame_col = false;
let need_stwp_recache = false;

let BALL_DESC_BORDER_SIZE = BALL_RENDERING_METHOD == BALL_RENDERING_METHODS.AERO ? 2 : 1;

let view_offset = new Vector2(0, 0);
let zoom_level = 1;

let scaling = {};

scaling.screen_scaling_factor = 1;
scaling.true_zoom_level = 1;
scaling.stwp = v => Vector2.zero;
scaling.wtsp = v => Vector2.zero;

function get_wtsp_stwp(on_board=null, override_canvas_width=null) {
    let b = on_board ?? board;

    let t_screen_scaling_factor = (override_canvas_width ?? canvas_width) / b.size.x;
    let t_true_zoom_level = zoom_level * t_screen_scaling_factor;

    let t_wtsp = vec => vec.add(view_offset).mul(t_true_zoom_level);
    let t_stwp = vec => vec.div(t_true_zoom_level).sub(view_offset);

    let obj = {
        screen_scaling_factor: t_screen_scaling_factor,
        true_zoom_level: t_true_zoom_level,
        wtsp: t_wtsp,
        stwp: t_stwp,
    }

    if (on_board) {
        return obj;
    } else {
        scaling = obj;
    }
}

// TODO - need to fix collision weirdness when hitting sides of lines
const CAMERA_MODES = {
    STATIC: "STATIC",
    BR_FOLLOW: "BR_FOLLOW",
}

let camera_mode = CAMERA_MODES.STATIC;
let camera_data = {};

const map_configs = {
    "S": {
        id: "S",
        name: "Standard",
        desc: "A map with no features that (at zoom level 1) is the exact size of the canvas.",
        gravity: new Vector2(0, 9810),
        size: 512 * 16,
        extra_walls: board => null,
        
        // objects are generalised ball-like objects that optionally have collision,
        // but do not interact with weapons
        // they still run weaponsteps, but collision isn't checked with them
        // they are usually, but may not be, kinematic
        extra_objects: board => null,

        extra_balls: board => null,

        initial_zoom_level: 1,
        camera_mode: CAMERA_MODES.STATIC,
    },

    "SUL": {
        id: "SUL",
        name: "Standard - Ultimates",
        desc: "Same as Standard but with ultimates enabled.",
        gravity: new Vector2(0, 9810),
        size: 512 * 16,
        extra_walls: board => null,
        
        // objects are generalised ball-like objects that optionally have collision,
        // but do not interact with weapons
        // they still run weaponsteps, but collision isn't checked with them
        // they are usually, but may not be, kinematic
        extra_objects: board => null,

        extra_balls: board => null,

        initial_zoom_level: 1,
        camera_mode: CAMERA_MODES.STATIC,

        ultimates_enabled: true
    },

    "SNG": {
        id: "SNG",
        name: "Standard - No Gravity",
        desc: "A map with no features that (at zoom level 1) is the exact size of the canvas. Has no gravity.",
        gravity: new Vector2(0, 0),
        size: 512 * 16,
        extra_walls: board => null,
        
        // objects are generalised ball-like objects that optionally have collision,
        // but do not interact with weapons
        // they still run weaponsteps, but collision isn't checked with them
        // they are usually, but may not be, kinematic
        extra_objects: board => null,

        extra_balls: board => null,

        initial_zoom_level: 1,
        camera_mode: CAMERA_MODES.STATIC,
    },

    "S_BO3": {
        id: "S_BO3",
        name: "Standard (2-Life Knockout)",
        desc: "Same as Standard, plus each ball set to have 2 lives (to produce a Best of 3 in a 1v1)",
        gravity: new Vector2(0, 9810),
        size: 512 * 16,
        extra_walls: board => null,
        
        // objects are generalised ball-like objects that optionally have collision,
        // but do not interact with weapons
        // they still run weaponsteps, but collision isn't checked with them
        // they are usually, but may not be, kinematic
        extra_objects: board => null,

        extra_balls: board => null,

        initial_zoom_level: 1,
        camera_mode: CAMERA_MODES.STATIC,

        ball_lives: 2,
    },

    "SUL_BO3": {
        id: "SUL_BO3",
        name: "Standard - Ultimates (2-Life Knockout)",
        desc: "Same as Standard but with ultimates enabled, and each ball set to have 2 lives (to produce a Best of 3 in a 1v1)",
        gravity: new Vector2(0, 9810),
        size: 512 * 16,
        extra_walls: board => null,
        
        // objects are generalised ball-like objects that optionally have collision,
        // but do not interact with weapons
        // they still run weaponsteps, but collision isn't checked with them
        // they are usually, but may not be, kinematic
        extra_objects: board => null,

        extra_balls: board => null,

        initial_zoom_level: 1,
        camera_mode: CAMERA_MODES.STATIC,

        ultimates_enabled: true,
        ball_lives: 2,
    },

    "BR1": {
        id: "BR1",
        name: "Battle Royale 1",
        desc: "A large map designed for 16+ balls that contains hazards and has no gravity.",
        gravity: new Vector2(0, 9810),
        size: 512 * 16 * 4,
        extra_walls: board => null,
        
        // objects are generalised ball-like objects that optionally have collision,
        // but do not interact with weapons
        // they still run weaponsteps, but collision isn't checked with them
        // they are usually, but may not be, kinematic
        extra_objects: board => {
            board.spawn_object(new BaseObject(
                board, 256, new Colour(128, 128, 128, 255)
            ), new Vector2(3000, 3000))
        },

        extra_balls: board => null,

        initial_zoom_level: 4,
        camera_mode: CAMERA_MODES.BR_FOLLOW,
    },
}

/*
board => {
    return [{
            // ax + by + c = 0
            id: 2,

            a: 1,
            b: 0,
            c: (-board.size.x / 2) - 512,

            lbx: null,
            ubx: null,
            lby: (board.size.y / 2) - 512,
            uby: (board.size.y / 2) + 512,

            projectile_solid: true,
        },

        {
            // ax + by + c = 0
            id: 2,

            a: 1,
            b: 0,
            c: (-board.size.x / 2) + 512,

            lbx: null,
            ubx: null,
            lby: (board.size.y / 2) - 512,
            uby: (board.size.y / 2) + 512,

            projectile_solid: true,
        },

        {
            // ax + by + c = 0
            id: 2,

            a: 0,
            b: 1,
            c: (-board.size.y / 2) - 512,

            lbx: (board.size.x / 2) - 512,
            ubx: (board.size.x / 2) + 512,
            lby: null,
            uby: null,

            projectile_solid: true,
        },

        {
            // ax + by + c = 0
            id: 2,

            a: 0,
            b: 1,
            c: (-board.size.y / 2) + 512,

            lbx: (board.size.x / 2) - 512,
            ubx: (board.size.x / 2) + 512,
            lby: null,
            uby: null,

            projectile_solid: true,
        }
    ]
}
*/

const DEFAULT_POWERUPS_FREQUENCY = [10, 20];

const entity_sprites = new Map([
    ["aero", 1, "icons/"],
    ["unknown", 1, "icons/"],
    ["black", 1, "etc/"],

    // Vista - https://www.reddit.com/r/FrutigerAero/comments/1eqwt3s/windows_vistainspired_wallpapers_i_made_in_about/
    ["vista", 1, "etc/"],
    ["jellybg", 1, "etc/"],
    ["jelly_projectile", 9, "etc/jelly/"],
    ["jellysplatter1", 5, "etc/jelly/"],
    ["jellysplatter2", 5, "etc/jelly/"],
    ["jellysplatter3", 5, "etc/jelly/"],
    ["jellysplatter4", 5, "etc/jelly/"],
    ["jelly_explosion_1", 7, "etc/jelly/"],
    ["jelly_explosion_2", 7, "etc/jelly/"],
    ["jelly_explosion_3", 7, "etc/jelly/"],
    ["jelly_explosion_4", 7, "etc/jelly/"],

    ["macintosh2", 1, "etc/"],
    ["comet1", 12, "etc/macintosh/"],
    ["comet_trail", 1, "etc/macintosh/"],
    ["macintosh_star", 1, "etc/macintosh"],

    // entries
    ["entry_impact", 16, "entries/impact/"],
    ["entry_teleport", 16, "entries/teleport/"],
    ["entry_wizard_circle", 16, "entries/wizard_circle/"],
    ["entry_smokebomb", 16, "entries/smokebomb/"],
    ["entry_snipe", 16, "entries/snipe/"],
    ["entry_load", 16, "entries/load/"],
    ["entry_rift_front", 16, "rift/front/"],
    ["entry_rift_back", 16, "rift/back/"],
    ["entry_translocator", 14, "entries/translocator/"],
    ["entry_bolt", 13, "entries/bolt/"],

    // powerups
    ["powerup_empty", 1, "powerups/"],
    ["powerup_coin_blast", 1, "powerups/"],
    ["powerup_enhancement", 1, "powerups/"],
    ["powerup_enhancement_star", 1, "powerups/"],

    ["powerup_gift", 1, "powerups/"],
    ["powerup_heal", 1, "powerups/"],
    ["powerup_rock", 1, "powerups/"],
    ["rock", 1, "etc/"],

    ["powerup_clone", 1, "powerups/"],

    ["powerup_burst_white", 1, "powerups/bursts/"],
    ["powerup_burst_gold", 1, "powerups/bursts/"],
    ["powerup_burst_pink", 1, "powerups/bursts/"],
    ["powerup_burst_red", 1, "powerups/bursts/"],
    ["powerup_burst_green", 1, "powerups/bursts/"],
    ["powerup_burst_rock", 1, "powerups/bursts/"],
    ["powerup_burst_cyan", 1, "powerups/bursts/"],

    // effects
    ["parry", 9, "etc/parry/"],
    
    ["yomi_parry", 9, "etc/yomi_parry/"],  // redrawn, based on Your Only Move is Hustle

    ["hit", 6, "etc/hit/"],
    ["hit_fire", 5, "etc/hit_fire/"],

    ["rupture", 1, "etc/"],
    ["poison", 1, "etc/"],
    ["burn", 1, "etc/"],
    ["point", 1, "etc/"],
    
    ["railgun_point", 1, "etc/"],

    // weapons
    ["unarmed_comet_form", 4, "weapon/unarmed/comet/"],
    ["unarmed_comet_remain", 3, "weapon/unarmed/comet/"],
    ["unarmed_comet_impact", 8, "weapon/unarmed/comet/"],
    ["unarmed_glitch", 8, "weapon/unarmed/glitch1/"],
    ["unarmed_execute", 14, "weapon/unarmed/execute/"],
    ["unarmed_execute_bg", 1, "weapon/unarmed/execute/"],
    ["unarmed_execute_bg2", 1, "weapon/unarmed/execute/"],

    ["SORD", 1, "weapon/"],
    ["SORD2", 1, "weapon/"],
    ["SORD_lightning", 1, "weapon/"],
    ["SORD_berserk", 1, "weapon/"],
    ["SORD_faithful", 1, "weapon/"],
    ["SORD_ram", 1, "weapon/"],

    ["hamer", 1, "weapon/"],
    ["hamer2", 1, "weapon/"],
    ["hamer_squeaky", 1, "weapon/"],
    ["hamer_mogul", 1, "weapon/"],
    ["money_particle", 10, "money/"],
    ["money_particle_r", 10, "money_r/"],

    // Deltarune (Chapter 4) - Hammer of Justice / Rude Buster
    ["hoj_orb", 5, "etc/hoj_orb/"],
    ["hoj_dash", 5, "etc/hoj_orb/"],

    ["dagger", 1, "weapon/"],
    ["pellet", 1, "weapon/"],
    ["bow", 1, "weapon/"],
    ["arrow", 1, "weapon/"],
    ["bow_crossbow", 1, "weapon/"],
    ["arrow_crossbow", 1, "weapon/"],
    
    ["gun", 1, "weapon/"],

    ["railgun", 1, "weapon/"],
    ["railgun2", 1, "weapon/"],
    ["railgun_chicken", 1, "weapon/"],
    ["railgun_soaker", 1, "weapon/"],

    ["needle", 1, "weapon/"],
    
    ["coin_weapon", 1, "weapon/"],
    ["coin", 5, "weapon/"],

    ["potion1", 1, "weapon/"],
    ["potion1_weapon", 1, "weapon/"],
    ["puddle1", 1, "weapon/"],
    ["potion2", 1, "weapon/"],
    ["potion2_weapon", 1, "weapon/"],
    ["puddle2", 1, "weapon/"],
    ["potion3", 1, "weapon/"],
    ["potion3_weapon", 1, "weapon/"],
    ["puddle3", 1, "weapon/"],
    ["potion4", 1, "weapon/"],
    ["potion4_weapon", 1, "weapon/"],
    ["puddle4", 1, "weapon/"],

    ["potion1_ornate", 1, "weapon/"],
    ["potion1_weapon_ornate", 1, "weapon/"],
    ["potion2_ornate", 1, "weapon/"],
    ["potion2_weapon_ornate", 1, "weapon/"],
    ["potion3_ornate", 1, "weapon/"],
    ["potion3_weapon_ornate", 1, "weapon/"],
    ["potion4_ornate", 1, "weapon/"],
    ["potion4_weapon_ornate", 1, "weapon/"],

    ["grenade", 1, "weapon/"],
    ["grenade_weapon", 1, "weapon/"],

    ["grenade_blao", 1, "weapon/"],
    ["grenade_weapon_blao", 1, "weapon/"],
    ["explosion_bulao_3", 13, "explosion_bulao_3/"],

    ["grenade_bao", 1, "weapon/"],
    ["grenade_weapon_bao", 1, "weapon/"],
    ["explosion_bao", 13, "explosion_bao/"],

    ["grenade_bomb", 1, "weapon/"],
    ["grenade_weapon_bomb", 1, "weapon/"],

    ["holy_hand_grenade", 1, "weapon/"],
    ["holy_hand_grenade_enter", 7, "weapon/holy_hand_grenade/"],
    ["holy_hand_grenade_end", 6, "weapon/holy_hand_grenade/"],
    ["holy_hand_grenade_main", 18, "weapon/holy_hand_grenade/"],
    ["holy_hand_grenade_whiteout", 6, "weapon/holy_hand_grenade/"],

    ["glass1", 1, "weapon/"],
    ["glass2", 1, "weapon/"],
    ["glass3", 1, "weapon/"],
    ["glass4", 1, "weapon/"],
    ["glass5", 1, "weapon/"],
    ["glass_angry", 1, "weapon/"],
    ["glass_shard", 1, "weapon/"],

    ["glass_paper", 1, "weapon/"],
    ["glass_angry_paper", 1, "weapon/"],
    ["glass_shard_paper", 1, "weapon/"],

    ["glass_chainsaw", 1, "weapon/"],
    ["glass_angry_chainsaw", 1, "weapon/"],
    ["glass_shard_chainsaw", 1, "weapon/"],

    ["hand_neutral", 1, "weapon/hands/"],
    ["hand_open", 1, "weapon/hands/"],
    ["hand_grab", 1, "weapon/hands/"],
    ["hand_block", 1, "weapon/hands/"],
    ["hand_punch", 1, "weapon/hands/"],
    ["hand_tired", 1, "weapon/hands/"],

    ["hand_neutral_r", 1, "weapon/hands/"],
    ["hand_open_r", 1, "weapon/hands/"],
    ["hand_grab_r", 1, "weapon/hands/"],
    ["hand_block_r", 1, "weapon/hands/"],
    ["hand_punch_r", 1, "weapon/hands/"],
    ["hand_tired_r", 1, "weapon/hands/"],

    ["FLIPS_YOU_OFF", 1, "weapon/hands/"],

    ["hand_punch_particles", 7, "weapon/hands/hand_punch_particles/"],

    ["chakram", 1, "weapon/"],
    ["chakram_weapon", 1, "weapon/"],
    ["chakram_projectile", 1, "weapon/"],

    ["chakram_fidget", 1, "weapon/"],
    ["chakram_weapon_fidget", 1, "weapon/"],
    ["chakram_projectile_fidget", 1, "weapon/"],

    ["wand_black", 1, "weapon/"],
    ["wand_cyan", 1, "weapon/"],
    ["wand_green", 1, "weapon/"],
    ["wand_magenta", 1, "weapon/"],
    ["wand_red", 1, "weapon/"],
    ["wand_white", 1, "weapon/"],

    ["wand_black_whimsy", 1, "weapon/"],
    ["wand_cyan_whimsy", 1, "weapon/"],
    ["wand_green_whimsy", 1, "weapon/"],
    ["wand_magenta_whimsy", 1, "weapon/"],
    ["wand_red_whimsy", 1, "weapon/"],
    ["wand_white_whimsy", 1, "weapon/"],

    ["wand_black_brush", 1, "weapon/"],
    ["wand_cyan_brush", 1, "weapon/"],
    ["wand_green_brush", 1, "weapon/"],
    ["wand_magenta_brush", 1, "weapon/"],
    ["wand_red_brush", 1, "weapon/"],
    ["wand_white_brush", 1, "weapon/"],

    ["wand_fireball", 1, "weapon/"],
    ["wand_icicle", 1, "weapon/"],
    ["wand_poison_barb", 1, "weapon/"],
    ["super_orb", 1, "weapon/"],

    ["axe", 1, "weapon/"],
    ["axe_projectile", 1, "weapon/"],
    ["axe_scythe", 1, "weapon/"],
    ["axe_ancient", 1, "weapon/"],

    ["shotgun", 1, "weapon/"],
    ["shotgun_ult_subbullet", 1, "weapon/"],
    ["shotgun_ult_bullet", 1, "weapon/"],
    ["shotgun_ult_explosion", 14, "etc/shotgun_ult_explosion/"],
    ["shotgun_projectile", 1, "weapon/"],

    ["spear", 1, "weapon/"],
    ["spear_projectile", 1, "weapon/"],

    ["rosary", 1, "weapon/"],
    ["rosary_halo", 1, "weapon/"],
    ["healing_burst", 11, "healing_burst/"],
    ["magicbullet", 11, "additional2/mahou/"],
    ["rosary_glitch_portal", 17, "weapon/rosary_glitch_portal/"],

    ["fishing_rod", 1, "weapon/"],
    ["fishing_rod_thrown", 1, "weapon/"],
    ["fishing_rod_hook", 1, "weapon/"],
    ["fishing_rod_club", 1, "weapon/"],
    ["fishingrod_reel", 62, "weapon/fishingrod_reel/"],

    // Fish
    ["anomalocaris", 1, "fish/"],
    ["breadpuff", 1, "fish/"],
    ["depthfish", 1, "fish/"],
    ["eyeball", 1, "fish/"],
    ["generic_fish", 1, "fish/"],
    ["gold_koi", 1, "fish/"],
    ["goldfish_cracker", 1, "fish/"],
    ["koi", 1, "fish/"],
    ["limetail", 1, "fish/"],
    ["lumpfish", 1, "fish/"],
    ["mana_guppy", 1, "fish/"],
    ["marlin", 1, "fish/"],
    ["mechafish", 1, "fish/"],
    ["salmon", 1, "fish/"],
    ["shaded_eel", 1, "fish/"],
    ["snorbler", 1, "fish/"],
    ["spikefin", 1, "fish/"],
    ["tiny_fish", 1, "fish/"],
    ["weird_eel", 1, "fish/"],

    ["frying_pan", 1, "weapon/"],
    ["frying_pan_r", 1, "weapon/"],

    ["frying_pan_golden", 1, "weapon/"],
    ["frying_pan_r_golden", 1, "weapon/"],

    // FOODS...
    ["apple", 1, "weapon/frying_pan/"],
    ["avocado", 1, "weapon/frying_pan/"],
    ["bacon", 1, "weapon/frying_pan/"],
    ["banana", 1, "weapon/frying_pan/"],
    ["burger", 1, "weapon/frying_pan/"],
    ["carrot", 1, "weapon/frying_pan/"],
    ["celery", 1, "weapon/frying_pan/"],
    ["coconut", 1, "weapon/frying_pan/"],
    ["cucumber", 1, "weapon/frying_pan/"],
    ["dubious delicacy", 1, "weapon/frying_pan/"],
    ["egg", 1, "weapon/frying_pan/"],
    ["goldfish", 1, "weapon/frying_pan/"],
    ["ice cube", 1, "weapon/frying_pan/"],
    ["loaf", 1, "weapon/frying_pan/"],
    ["meat", 1, "weapon/frying_pan/"],
    ["mushroom", 1, "weapon/frying_pan/"],
    ["pancakes", 1, "weapon/frying_pan/"],
    ["pepper", 1, "weapon/frying_pan/"],
    ["soup", 1, "weapon/frying_pan/"],
    ["sushi", 1, "weapon/frying_pan/"],

    ["apple_golden", 1, "weapon/frying_pan/golden/"],
    ["avocado_golden", 1, "weapon/frying_pan/golden/"],
    ["bacon_golden", 1, "weapon/frying_pan/golden/"],
    ["banana_golden", 1, "weapon/frying_pan/golden/"],
    ["burger_golden", 1, "weapon/frying_pan/golden/"],
    ["carrot_golden", 1, "weapon/frying_pan/golden/"],
    ["celery_golden", 1, "weapon/frying_pan/golden/"],
    ["coconut_golden", 1, "weapon/frying_pan/golden/"],
    ["cucumber_golden", 1, "weapon/frying_pan/golden/"],
    ["dubious delicacy_golden", 1, "weapon/frying_pan/golden/"],
    ["egg_golden", 1, "weapon/frying_pan/golden/"],
    ["goldfish_golden", 1, "weapon/frying_pan/golden/"],
    ["ice cube_golden", 1, "weapon/frying_pan/golden/"],
    ["loaf_golden", 1, "weapon/frying_pan/golden/"],
    ["meat_golden", 1, "weapon/frying_pan/golden/"],
    ["mushroom_golden", 1, "weapon/frying_pan/golden/"],
    ["pancakes_golden", 1, "weapon/frying_pan/golden/"],
    ["pepper_golden", 1, "weapon/frying_pan/golden/"],
    ["soup_golden", 1, "weapon/frying_pan/golden/"],
    ["sushi_golden", 1, "weapon/frying_pan/golden/"],

    ["deck", 1, "weapon/"],
    ["deck_r", 1, "weapon/"],
    ["playingcard", 56, "cards/"],  // https://drawsgood.itch.io/8bit-deck-card-assets
    ["playingcard_glow", 5, "cards/effects/glow/"],
    ["cards_straightflush_strike", 7, "cards/effects/straightflush_strike/"],

    ["translocator", 1, "weapon/"],
    ["translocator_weapon", 1, "weapon/"],
    ["knife", 1, "weapon/"],
    ["knife_weapon", 1, "weapon/"],

    ["teleport_enter", 13, "teleport/enter/"],
    ["teleport_exit", 7, "teleport/exit/"],

    ["spiritflame", 5, "energyball/spiritflame/"],
    ["spiritflame_c", 5, "energyball/spiritflame/"],
    ["spiritflame_cr", 5, "energyball/spiritflame/"],
    
    ["blackflash", 14, "energyball/blackflash/"],
    
    ["blackflash_h", 14, "energyball/blackflash/alt/"],
    ["blackflash_v", 14, "energyball/blackflash/alt/"],
    ["blackflash_hv", 14, "energyball/blackflash/alt/"],

    ["blue", 1, "energyball/blue/"],
    ["red", 1, "energyball/red/"],
    ["purple", 12, "energyball/purple/"],
    ["purple_static", 1, "energyball/purple/"],
    ["purple_trail", 5, "energyball/purple/"],

    ["drill", 1, "weapon/"],
    
    ["drilldash1", 1, "weapon/"],
    ["drilldash2", 1, "weapon/"],
    ["drilldash3", 1, "weapon/"],

    ["drill_rock", 6, "rocks/"],
    ["drill_mound", 4, "drill_mound/"],
    ["drill_mound_form", 4, "drill_mound/form/"],

    ["drill_squash1", 1, "weapon/"],
    ["drill_squash2", 1, "weapon/"],
    ["drill_squash3", 1, "weapon/"],

    ["wrench", 1, "weapon/"],

    ["wrench_turret_gun1", 1, "weapon/"],
    ["wrench_turret_gun2", 1, "weapon/"],
    ["wrench_turret_gun3", 1, "weapon/"],
    ["wrench_turret_gun4", 1, "weapon/"],
    ["wrench_turret_gun5", 1, "weapon/"],

    ["shiv", 1, "weapon/"],

    ["cutlass", 1, "weapon/"],

    ["laserpointer", 1, "weapon/"],

    ["flintlock", 1, "weapon/"],

    ["torch", 1, "weapon/"],

    ["flamethrower", 1, "weapon/"],
    ["flamethrower_charge", 5, "weapon/flamethrower/"],
    ["flamethrower_fireball", 6, "weapon/flamethrower/"],
    ["flamethrower_flame", 7, "weapon/flamethrower/"],

    ["fire_blast", 6, "fire_blast/"],

    ["ball_lightning", 1, "weapon/"],
    ["ball_lightning_explosion", 9, "weapon/ball_lightning/"],

    ["khopesh", 1, "weapon/"],

    ["ballball_red", 1, "weapon/ballball/"],
    ["ballball_yellow", 1, "weapon/ballball/"],
    ["ballball_green", 1, "weapon/ballball/"],
    ["ballball_blue", 1, "weapon/ballball/"],
    ["ballball_orange", 1, "weapon/ballball/"],
    ["ballball_dgreen", 1, "weapon/ballball/"],
    ["ballball_seagreen", 1, "weapon/ballball/"],
    ["ballball_magenta", 1, "weapon/ballball/"],
    ["ballball_violet", 1, "weapon/ballball/"],
    ["ballball_pink", 1, "weapon/ballball/"],

    ["explosion", 16, "explosion/"],  // Game Maker Classic

    ["lightning", 7, "lightning/"],

    ["explosion_grenade", 16, "explosion_grenade/"],  // Game Maker Classic

    ["explosion3", 8, "explosion3/"],  // Sonic Rush Adventure

    ["explosion_small", 10, "explosion_small/"],  // Sonic Rush Adventure

    ["superflash1", 7, "superflash/"],
    ["superflash2", 9, "superflash/"],
    ["superflash3", 6, "superflash/"],

    ["ult_flash", 6, "etc/ult_flash/"],
    ["ult_point", 1, "etc/ult_flash/"],

    // Additionals
    ["LONGSORD", 1, "weapon/additional/"],
    ["LONGSORD_tentacle", 1, "weapon/additional/"],

    ["stick", 1, "weapon/additional/"],
    ["lansator_de_rachete", 1, "weapon/additional/"],
    ["rachete", 1, "weapon/additional/"],
    ["shield", 1, "weapon/additional/"],
    ["skong_thread_storm", 9, "etc/skong_thread_storm/"],
    ["spike", 1, "weapon/additional/"],
    ["bullet", 1, "weapon/"],
    ["shotgun-magnum", 1, "weapon/"],

    ["lemon", 1, "weapon/additional/"],

    // Irregular
    ["lead_uue", 1, "weapon/"],
    ["lead_uue_open", 1, "weapon/"],
    ["uue", 1, "weapon/"],
    ["uue_glow", 1, "weapon/"],
    ["uue_glow2", 1, "weapon/"],
    ["rain", 1, "etc/"],

    // Etc
    ["festive red hat", 1, "etc/"],
    ["berserker_shockwave", 13, "etc/berserker_shockwave/"],
].map((v, i) => {
    let ts = [];

    if (v[1] > 1) {
        for (let i=0; i<v[1]; i++) {
            let t = new Image(128, 128);
            t.src = `${FILES_PREFIX}img/${v[2]}${v[0]}_${i.toString().padStart(3, "0")}.png`;
            t.style.imageRendering = "pixelated";

            num_textures_needed++;

            if (true) {
                let e = false;
                t.addEventListener("error", function() {
                    if (!e) {
                        console.log(`[IMG LOAD] Error when loading img ${v[0]} frame ${i}! Replacing with unknown.png`);
                        t.src = `${FILES_PREFIX}img/icons/unknown.png`;
                        e = true;
                    }
                })
            }

            ts.push(t);
        }
    } else {
        let t = new Image(128, 128);
        t.src = `${FILES_PREFIX}img/${v[2]}/${v[0]}.png`;
        t.style.imageRendering = "pixelated";

        num_textures_needed++;
        if (true) {
            let e = false;
            t.addEventListener("error", function() {
                if (!e) {
                    console.log(`[IMG LOAD] Error when loading img ${v[0]}! Replacing with unknown.png`);
                    t.src = `${FILES_PREFIX}img/icons/unknown.png`;
                    e = true;
                }
            })
        }

        ts.push(t);
    }

    return [v[0], ts]
}));

let fps_current = 0;

let layers = {};
let keys_down = {};

let drag_start_pos = null;

let lmb_down = false;
let rmb_down = false;

let canvas_width = 0;
let canvas_height = 0;

let canvas_x = 0;
let canvas_y = 0;

let mouse_position = new Vector2(0, 0);
let game_position = new Vector2(0, 0);

let screen_to_game_scaling_factor = 1;

const PHYS_GRANULARITY = 2;
const COLL_GRANULARITY = PHYS_GRANULARITY / 2;  // COLL_GRANULARITY => do collision checks every N physics steps
const COLLS_PER_FRAME = PHYS_GRANULARITY / COLL_GRANULARITY;
const DEFAULT_BALL_RESTITUTION = 1;
const DEFAULT_BALL_FRICTION = 1;

const BASE_HITSTOP_TIME = 0.15;
const HITSTOP_DELTATIME_PENALTY = 0.001;
const BALL_INVULN_DURATION = 0.1;

let last_frame_times = [];
let render_durations = [];
let calc_durations = [];
let wait_durations = [];
let time_deltas = [];

let last_calc_time = Date.now();
let last_frame_time = Date.now();
let framecount = 0;

let audio = new Map();
let audio_context = new AudioContext();

let thud_cooldown = 0;

// reduce the volume
let gain_node = audio_context.createGain();
gain_node.connect(audio_context.destination);
let gain = 0.1;
gain_node.gain.setValueAtTime(gain, audio_context.currentTime);

let audio_playing = [];
let music_audio = null;

let match_cancel_enqueued = false;

function reset_audio_buffer() {
    audio_context.close();
    audio_context = new AudioContext();

    // reduce the volume
    gain_node = audio_context.createGain();
    gain_node.connect(audio_context.destination);
    gain = 0.1;
    gain_node.gain.setValueAtTime(gain, audio_context.currentTime);

    audio_playing = [];
    music_audio = null;
}

async function load_audio_item(path, lazy=false) {
    return await load_audio_from_url(`https://plaao.net/balls/${path}`, lazy);
}

async function decode_audio(array_buffer) {
    let res = await audio_context.decodeAudioData(array_buffer);
    return res;
}

async function load_audio_from_url(path, lazy=false, super_lazy=false) {
    if (super_lazy) {
        return path;
    } else {
        let resp = await fetch(`${path}`);
        let array_buffer = await resp.arrayBuffer();
        if (lazy) {
            return array_buffer;
        } else {
            let audio_buffer = await decode_audio(array_buffer);

            return audio_buffer;
        }
    }
}

let audios_list = [
    // Mine
    ["blinkin", "snd/blinkin.mp3"],
    ["blinkout", "snd/blinkout.mp3"],

    ["dink3", "snd/dink3.mp3"],
    ["unarmed_aura", "snd/unarmed_aura.mp3"],
    ["unarmed_aura_2", "snd/unarmed_aura_2.mp3"],
    
    // ultrakill
    ["parry", 'snd/parry.mp3'],
    ["parry2", 'snd/parry2.mp3'],
    // https://pixabay.com/sound-effects/punch-04-383965/
    ["impact", 'snd/impact.mp3'],
    ["impact_heavy", 'snd/impact_heavy.mp3'],
    // https://pixabay.com/sound-effects/stick-hitting-a-dreadlock-small-thud-83297/
    ["thud", "snd/thudFIXED.mp3"],
    // highly edited https://pixabay.com/sound-effects/household-lid-03-83411/
    ["thud_jelly", "snd/thud_jelly.mp3"],
    // https://pixabay.com/sound-effects/film-special-effects-jelly-mangling-on-plate-76035/
    ["jelly_mangle_1", "snd/jelly_mangle_1.mp3"],
    ["jelly_mangle_2", "snd/jelly_mangle_2.mp3"],
    ["jelly_mangle_3", "snd/jelly_mangle_3.mp3"],
    // https://youtu.be/KUOfNtoJyLw
    ["jelly_splat_1", "snd/jelly_splat_1.mp3"],
    ["jelly_splat_2", "snd/jelly_splat_2.mp3"],
    ["jelly_splat_3", "snd/jelly_splat_3.mp3"],
    // game maker classic
    ["explosion", "snd/explosion.mp3"],
    ["explosion_reversed", "snd/explosion_reversed.mp3"],
    // https://pixabay.com/sound-effects/explosion-312361/
    ["explosion2", "snd/explosion2.mp3"],
    // dragon ball z
    ["strongpunch", "snd/strongpunch.wav"],
    ["birds_chirping", "snd/birds_chirping.wav"],
    ["teleport2", "snd/teleport2.wav"],
    ["land", "snd/land.mp3"],
    ["wallhit", "snd/wallhit.wav"],
    ["airrecover_2", "snd/airrecover_2.wav"],
    ["shenron_eye_glow", "snd/shenron_eye_glow.mp3"],
    ["db_flying", "snd/db_flying.wav"],
    ["mase_charge", "snd/mase_charge.wav"],
    ["kiblast", "snd/kiblast.wav"],
    ["disc_fire", "snd/disc_fire.wav"],
    ["eyebeam_fire", "snd/eyebeam_fire.wav"],
    ["jump", "snd/jump.wav"],
    ["earthquake", "snd/earthquake.mp3"],
    // dragon ball z (explosion.wav)
    ["wall_smash", "snd/wall_smash.mp3"],
    // johnny test
    ["whipcrack", "snd/whipcrack.mp3"],
    // vine thud
    ["vine_thud", "snd/vine_thud.mp3"],
    // guilty gear: strive (ADV_057.ogg)
    ["grab", "snd/grab.mp3"],
    // heat haze shadow 2nd from tekken 7
    ["unarmed_theme", "https://scrimblo.foundation/uploads/heat_haze_shadow.mp3", "Heat Haze Shadow 2nd", "Tekken 7", true, true],
    // UNIVERSAL COLAPSE by DM DOKURO
    ["dog_theme", "https://scrimblo.foundation/uploads/dog_theme.mp3", "UNIVERSAL COLLAPSE", "DM DOKURO", true, true],
    // berserk (2016)
    ["CLANG", "snd/CLANG.mp3"],
    // edited versions of the originals
    ["impact_shitty", 'snd/impact_shitty.mp3'],
    ["parry_shitty", 'snd/parry_shitty.mp3'],
    // edited from https://www.youtube.com/watch?v=lMQGioXwbnI
    ["chicken", 'snd/chicken.mp3'],
    // https://pixabay.com/sound-effects/retro-hurt-1-236672/
    ["impact_8bit", 'snd/impact_8bit.mp3'],
    ["impact_heavy_8bit", 'snd/impact_heavy_8bit.mp3'],
    // https://freesound.org/people/Breviceps/sounds/468443/
    ["impact_squeak", 'snd/impact_squeak.mp3'],
    ["squeak", 'snd/squeak.mp3'],
    
    // i have no idea (ask vitawrap)
    ["impact_paper", 'snd/impact_paper.mp3'],
    
    // https://pixabay.com/sound-effects/bow-release-85040/
    ["bow1", 'snd/bow1.mp3'],
    ["bow2", 'snd/bow2.mp3'],

    // https://www.youtube.com/watch?v=oZK79uueLqk
    ["gun1", 'snd/gun1.mp3'],
    ["gun2", 'snd/gun2.mp3'],
    ["gun3", 'snd/gun3.mp3'],

    // Unknown
    ["reload_gun", "snd/reload_gun.mp3"],

    // https://www.youtube.com/watch?v=fzKjWrFEVBs
    ["gun_super", 'snd/gun_super.mp3'],

    // https://pixabay.com/sound-effects/coin-flip-shimmer-85750/
    ["coin", 'snd/coin.mp3'],

    // https://pixabay.com/sound-effects/glass-bottle-breaking-351297/
    ["bottle_smash", 'snd/bottle_smash.mp3'],

    // https://pixabay.com/sound-effects/bottle-pop-45531/
    ["bottle_pop", 'snd/bottle_pop.mp3'],

    // Pokemon Rumble (Wii)
    ["SE-COUNTDOWN", 'snd/SE-COUNTDOWN.wav'],
    ["battle_royale_gong", 'snd/battle_royale_gong.mp3'],

    // https://pixabay.com/sound-effects/shotgun-146188/
    ["shotgun", "snd/shotgun.mp3"],
    ["shotgun1", "snd/shotgun.mp3"],
    ["shotgun2", "snd/shotgun2.mp3"],
    ["shotgun3", "snd/shotgun3.mp3"],

    // Hollow Knight (Hornet)
    ["hornet_gitgud", "snd/hornet_gitgud.mp3"],
    ["hornet_edino", "snd/hornet_edino.mp3"],
    ["hornet_shaw", "snd/hornet_shaw.mp3"],

    // https://freesound.org/people/alkanetexe/sounds/170598/
    ["sword_schwing", "snd/sword_schwing.mp3"],

    // https://www.myinstants.com/en/instant/slot-machine-44998/
    ["WINNER", "snd/WINNER.mp3"],

    // The Legend of Zelda: A Link to the Past -- zol.wav
    ["zol", "snd/zol.wav"],

    // Final Fantasy 6
    ["BlueMagic", "snd/00BlueMagic.wav"],
    ["EsperRoar", "snd/6CEsperRoar.wav"],
    ["evoke", "snd/1CIdk.wav"],
    ["evokefail", "snd/97Bark.wav"],

    // Persona 2: Innocent Sin Portable
    ["slot_win", "snd/SE_SLOT_00008.wav"],

    // Wario Land 4
    ["FullHealthItemA", "snd/FullHealthItem_A.wav"],

    // Minecraft
    ["fishrod_cast", "snd/fishrod_cast.mp3"],
    ["fishrod_reelin", "snd/fishrod_reelin.mp3"],

    // TF2 - Frying Pan
    ["frying_pan0", "snd/melee_frying_pan_01.wav"],
    ["frying_pan1", "snd/melee_frying_pan_02.wav"],
    ["frying_pan2", "snd/melee_frying_pan_03.wav"],
    ["frying_pan3", "snd/melee_frying_pan_04.wav"],

    ["frying_pan_parry0", "snd/pan_impact_world1.wav"],
    ["frying_pan_parry1", "snd/pan_impact_world2.wav"],
    ["frying_pan_parry2", "snd/pan_impact_world3.wav"],

    // TF2 - Saxxy
    ["turntogold", "snd/saxxy_impact_gen_03.wav"],

    // i have NO idea
    ["munch", "snd/munch.mp3"],

    ["static", "snd/static.mp3"],  // https://pixabay.com/sound-effects/technology-fuzzy-powerdown-27852/
    ["poweroff", "snd/poweroff.mp3"],  // https://pixabay.com/sound-effects/film-special-effects-power-off-96139/

    // https://pixabay.com/sound-effects/film-special-effects-card-mixing-48088/
    ["card1", "snd/card1.mp3"],
    ["card2", "snd/card2.mp3"],
    ["card3", "snd/card3.mp3"],
    ["card4", "snd/card4.mp3"],
    ["card5", "snd/card5.mp3"],
    ["card6", "snd/card6.mp3"],
    ["card7", "snd/card7.mp3"],

    // http://pixabay.com/sound-effects/film-special-effects-card-shuffle-94662/
    ["cardshuffle", "snd/cardshuffle.mp3"],

    // Edited together: "ice rod" [Link to the Past - SNES], "X Fade In" + "Misc. dash, jump, move" [Mega Man X - SNES]
    ["translocator", "snd/translocator.mp3"],
    ["translocator2", "snd/translocator2.mp3"],

    // Edited together: "54Idk" + "A3Zap" [Final Fantasy 6 - SNES]
    ["translocator_dodge", "snd/translocator_dodge.mp3"],

    ["translocator_glitch", "snd/translocator_glitch.mp3"],

    // Edited:
    // https://pixabay.com/sound-effects/city-demolition-excavator-with-wrecking-ball-22250/
    // https://pixabay.com/sound-effects/film-special-effects-drill-sound-effect-429794/
    // https://pixabay.com/sound-effects/film-special-effects-drill-200178/
    ["drill_dash", "snd/drill_dash.mp3"],
    ["drill_burrow", "snd/drill_burrow.mp3"],

    // Edited: https://pixabay.com/sound-effects/film-special-effects-ratchet-62675/
    ["wrench_build", "snd/wrench_build.mp3"],
    ["wrench_upgrade", "snd/wrench_upgrade.mp3?v=02"],

    // Edited: 
    // https://pixabay.com/sound-effects/film-special-effects-metal-clang-284809/
    // https://pixabay.com/sound-effects/film-special-effects-metal-clink-415813/
    ["wrench_metal", "snd/wrench_metal.mp3"],

    // Meme
    ["cat-laugh", "snd/cat-laugh-meme-1.mp3"],

    // https://soundeffect-lab.info/sound/battle/
    ["big_punch", "snd/big_punch.mp3"],
    ["slow_motion_stop", "snd/slow_motion_stop.mp3"],
    ["special_move_hit", "snd/special_move_hit.mp3"],
    // Edited version of 剣で斬る1 from this page
    ["spear_summon", "snd/spear_summon.mp3"],

    // https://pixabay.com/sound-effects/nature-earth-rumble-6953/
    ["earthquake2", "snd/earthquake2.mp3"],

    // Yoshimasa Terui (Jujutsu Kaisen)
    ["delirious", "https://scrimblo.foundation/uploads/delirious.mp3", "Delirious", "Yoshimasa Terui (Jujutsu Kaisen)"],
    ["if_i_am_with_you", "https://scrimblo.foundation/uploads/if_i_am_with_you.mp3", "If I Am With You", "Yoshimasa Terui (Jujutsu Kaisen)"],

    // A3Zap [FF6 - SNES] + 59greenCherry [FF6 - SNES]
    ["powerup_clone", "snd/powerup_clone.mp3"],

    ["noise", "snd/noise.mp3"],

    // https://soundeffect-lab.info/sound/battle/battle1.html
    // Slightly edited "Gravity Magic 2"
    ["gravity_magic_2", "snd/gravity_magic_2.mp3"],
    // "Explosion 1"
    ["explosion_1", "snd/explosion_1.mp3"],
    // "Lightning 2" [slightly edited] and "Lightning 4"
    ["lightningbolt2", "snd/lightningbolt2.mp3"],
    ["lightningbolt4", "snd/lightningbolt4.mp3"],
    // "Tighten 2" and "Dark magic"
    ["darkmagic", "snd/darkmagic.mp3"],
    ["tighten2", "snd/tighten2.mp3"],
    // "Fire Magic" 1 and 2
    ["firemagic1", "snd/firemagic1.mp3"],
    ["firemagic2", "snd/firemagic2.mp3"],
    
    // Super Smash Bros. Ultimate: se_item_genesis_genesis.wav + se_item_smashball.wav
    ["ultimate_activate", "snd/ultimate_activate.mp3"],

    // Dragon Ball Z
    ["aura_power_fluxing", "snd/aura_power_fluxing.mp3"],
    ["aura_power_fluxing2", "snd/aura_power_fluxing2.mp3"],

    // https://soundeffect-lab.info/sound/battle/battle2.html
    ["huge_explosion", "snd/huge_explosion.mp3"],
    ["holy1", "snd/holy1.mp3"],
    ["holy2", "snd/holy2.mp3"],
    ["bloodyhit1", "snd/bloodyhit1.mp3"],
    ["bloodyhit2", "snd/bloodyhit2.mp3"],

    // CS:GO / CS2
    ["flash-bang-sfx", "snd/flash-bang-sfx.mp3"],

    // https://pixabay.com/sound-effects/film-special-effects-heartbeat-loud-242421/
    ["heartbeat", "snd/heartbeat.mp3"],

    // Jet Set Radio (Orchestra hit)
    ["jsr_hit_1", "snd/jsr_hit_1.mp3"],
    ["jsr_hit_2", "snd/jsr_hit_2.mp3"],
    ["jsr_hit_3", "snd/jsr_hit_3.mp3"],
    ["jsr_hit_4", "snd/jsr_hit_4.mp3"],
    ["jsr_hit_5", "snd/jsr_hit_5.mp3"],
    ["jsr_hit_6", "snd/jsr_hit_6.mp3"],

    // https://pixabay.com/sound-effects/film-special-effects-coins-jingling-energetically-275749/
    ["coin_jingle_1", "snd/coin_jingle_1.mp3"],
    ["coin_jingle_2", "snd/coin_jingle_2.mp3"],
    ["coin_jingle_3", "snd/coin_jingle_3.mp3"],

    // Tada (logoff sound) - Microsoft Windows
    ["tada", "snd/tada.mp3"],

    // Cirqus Voltaire (Bally / Williams)
    ["cirqus_01", "snd/cirqus_01.wav"],
    ["cirqus_02", "snd/cirqus_02.wav"],
    ["cirqus_03", "snd/cirqus_03.wav"],
    ["cirqus_victory_mini", "snd/cv_sfx_018.wav"],
    ["cirqus_victory_mega", "snd/cv_sfx_027.wav"],

    // CS:GO (CS2)
    ["bomb_beep", "snd/bomb_beep.mp3"],

    // https://pixabay.com/sound-effects/nature-rain-sound-188158/
    ["rain", "snd/rain.mp3"],
]

// buh
for (let i=1; i<=11; i++) {
    // console.log(`snd/buh/buh${i}.mp3`);
    audios_list.push([`buh${i}`, `snd/buh/buh${i}.mp3`]);
}

audios_list.push([`buh1_alt`, `snd/buh/buh1_alt.mp3`]);

let titles = [
    "",
    "Sunrise", "Winter Morning", "Summer Rain", "Amazon Queen",
    "Waterfall", "Blossom Time", "Starlight", "Dolphin Play",
    "Underwater Sun", "Ice Tower", "Voyage", "Chronologica",
    "Alice"
]

let allowed_2048_songs = [
    1, 2, 3, 4, 
    5, 6,
    10
]

let titles2 = [
    "Track 5", "Track 7", "Track 9", "Track 11"
]

let dnb_info = [
    ["rollcage_track3.mp3?v=01", "Track 3", "Rollcage -- Martin Sommerville", 0.1],
    ["ut99_foregone_destruction_cut.mp3?v=00", "Foregone Destruction", "Unreal Tournament -- Michiel van den Bos", 0.125],
    ["wipeout3_icaras_dj_sasha_cut.mp3?v=00", "Icaras", "Wipeout 3 -- DJ Sasha", 0.075],
    ["devil_dice_liquid_the_blue.mp3?v=00", "Liquid the Blue", "XI (Devil Dice) -- Kemmei Adachi", 0.1],
    ["tetris_splash_insanely_fast.mp3?v=02", "Insanely Fast", "Tetris Splash -- Brian DiLucente", 0.1],
]

if (new URLSearchParams(window.location.search).get("nomusic") !== "true") {
    // upusen https://upusen.bandcamp.com/
    audios_list.push(   
        ["upusen_1", "https://scrimblo.foundation/uploads/upusen_icy.mp3", "Icy", "upusen", true, true],
        ["upusen_2", "https://scrimblo.foundation/uploads/upusen_2.mp3", "Wednesday Is Almost Friday", "upusen", true, true],
        ["upusen_3", "https://scrimblo.foundation/uploads/upusen_mountainCUT.mp3", "mountain", "upusen", true, true],
    );
    
    allowed_2048_songs.forEach(i => {
        audios_list.push([`2048_${i}`, `https://scrimblo.foundation/uploads/2048_${i}.mp3`, titles[i], "2048 (3DS) -- Zbigniew Siatecki", true, true]);
    })

    // for (let i=1; i<=13; i++) {
    //     audios_list.push([`2048_${i}`, `https://scrimblo.foundation/uploads/2048_${i}.mp3`, titles[i], "2048 (3DS) -- Zbigniew Siatecki", true]);
    // }

    for (let i=1; i<=4; i++) {
        audios_list.push([`mm_${i}`, `https://scrimblo.foundation/uploads/mm_${i}.mp3`, titles2[i-1], "Mechanic Master (DS)", true, true]);
        // Deliberately not lazy
        audios_list.push([`mm_${i}e`, `https://scrimblo.foundation/uploads/mm_${i}e.mp3`, titles2[i-1] + " (Win)", "Mechanic Master (DS)"]);
    }

    for (let i=0; i<5; i++) {
        audios_list.push(
            [
                `dnb_${i}`,
                `https://scrimblo.foundation/uploads/${dnb_info[i][0]}`,
                dnb_info[i][1],
                dnb_info[i][2],
                true, true
            ]
        );
    }

    for (let i=0; i<4; i++) {
        audios_list.push(   
            [
                `bust_a_move_${1 + i}`,
                `https://scrimblo.foundation/uploads/bust_a_move_${1 + i}.mp3?v=03`,
                `Round ${2 + i}`, "Bust-a-Move DS (DS)", true, true
            ],
        );
    }
}

if (new URLSearchParams(window.location.search).get("mahjongmusic") !== "true") {
    // MAHJONG BANGERS
    // https://downloads.khinsider.com/game-soundtracks/album/simple-ds-series-vol.-01-the-mahjong-nintendo-ds
    audios_list.push(
        ["mahjong_04", "https://scrimblo.foundation/uploads/simple_mahjong_04.mp3", "Track 4", "Simple DS Series Vol. 01: The Mahjong"],
        ["mahjong_win", "https://scrimblo.foundation/uploads/simple_mahjong_jingle_win.mp3", "Jingle #2", "Simple DS Series Vol. 01: The Mahjong"],
        ["mahjong_lose", "https://scrimblo.foundation/uploads/simple_mahjong_jingle_lose.mp3", "Jingle #7", "Simple DS Series Vol. 01: The Mahjong"],
    )
}

if (new URLSearchParams(window.location.search).get("noaudio") == "true") {
    audios_list = [];
}

let audios_required = audios_list.length;
let audios_loaded = 0;

async function load_audio() {
    audios_list.forEach(async snd => {
        await load_single_audio(snd);
    })
}

async function load_single_audio(snd, bypass_lazy=false, bypass_superlazy=false) {
    if (snd[1].startsWith("https://")) {
        audio.set(snd[0], [await load_audio_from_url(snd[1], snd[4] && !bypass_lazy, snd[5] && !bypass_superlazy), snd[2], snd[3], snd[4], snd[5]])
    } else {
        audio.set(snd[0], [await load_audio_item(snd[1], snd[4] && !bypass_lazy, snd[5] && !bypass_superlazy), snd[2], snd[3], snd[4], snd[5]])
    }
}

async function prepare_lazy_audio(name) {
    let audio_content = audio.get(name);
    if (!audio_content || !audio_content[3]) {
        // not lazy, just return
        return;
    }

    let jobs_created = 0;
    if (audio_content[4]) {
        // SUPERLAZY. This means that the audio hasn't even been downloaded yet.
        // Therefore, we need to await it and tick up the superlazy meter.
        jobs_created++;
        superlazy_audios_awaited++;
        user_skipped_superlazy_pause = false;
        document.querySelector("#game_superlazyload_popup .num-left").textContent = `(${superlazy_audios_awaited} left)`;

        audio_content[4] = false;
        await load_single_audio([name, ...audio_content]);

        // Re-get audio now it's been lazily loaded, ready to be un-lazily inflated.
        audio_content = audio.get(name);
    }

    let buffer = await decode_audio(audio_content[0])

    // update to buffer and set to non-lazy
    audio_content[0] = buffer;
    audio_content[3] = false;

    superlazy_audios_awaited -= jobs_created;
    if (jobs_created > 0) {
        if (superlazy_audios_awaited <= 0)
            document.querySelector("#game_superlazyload_popup").classList.add("nodisplay");

        document.querySelector("#game_superlazyload_popup .num-left").textContent = `(${superlazy_audios_awaited} left)`;
    }

    return audio_content;
}

function stop_music() {
    if (music_audio && music_audio[0]) {
        music_audio[0].source.stop();
    }

    document.querySelector("#loading_prompt").classList.add("hidden")
}

async function play_music(name, gain=null, restart_audio_tracking=true) {
    stop_music();

    if (muted)
        return;

    if (restart_audio_tracking) {
        music_start_time = audio_context.currentTime;
    } else {
        // Check if it's the same song. If it is, just ignore this call.
        if (music_audio[0] == name)
            return;
    }

    // When switching music, start at the music_start_time minus current audiocontext time.
    // This allows for hotswapping audio tracks.
    let played_music = await play_audio(name, gain, null, audio_context.currentTime - music_start_time);
    if (played_music !== null) {
        played_music.obj.source.loop = true;

        music_audio = [played_music.obj, audio.get(name)[1], audio.get(name)[2], name];

        document.querySelector("#loading_prompt").textContent = `♪ - ${music_audio[1]} - ${music_audio[2]}`
        document.querySelector("#loading_prompt").classList.remove("hidden");
    }
}

function play_audio_data(buffer_content, gain=null, time_limit_inconsistent_use_sparingly=null, start_offset=0) {
    let source = audio_context.createBufferSource();

    source.buffer = buffer_content;

    let mod_node = gain_node;

    if (gain) {
        let new_gain_node = audio_context.createGain();
        new_gain_node.connect(audio_context.destination);
        new_gain_node.gain.setValueAtTime(gain, audio_context.currentTime);

        mod_node = new_gain_node;
    }

    source.connect(mod_node);

    let obj = {source: source, ended: false};
    source.addEventListener("ended", () => obj.ended = true);
    audio_playing.push(obj);

    if (time_limit_inconsistent_use_sparingly) {
        setTimeout(_ => {
            source.stop();
        }, time_limit_inconsistent_use_sparingly * 1000);
    }

    source.start(0, start_offset % source.buffer.duration);

    return {idx: audio_playing.length - 1, obj: obj};
}

async function play_audio(name, gain=null, time_limit_inconsistent_use_sparingly=null, start_offset=0) {
    // this may end up needing to fetch the audio data if it isn't preloaded
    // in that case, finish loading and set up the promise to play once decoded
    if (muted)
        return;
    
    if (gain !== null && gain <= 0)
        return

    let audio_content = audio.get(name);
    if (audio_content) {
        // this could either be a full source or base response
        let data = null;
        if (audio_content[3]) {
            // lazy and not loaded; load it now
            audio_content = await prepare_lazy_audio(name);
        }

        if (!audio_content[3]) {
            data = play_audio_data(audio_content[0], gain, time_limit_inconsistent_use_sparingly, start_offset);
        } else {
            // for some reason it didn't load. log and don't play
            console.log(`Audio ${name} didn't load on demand for some reason`);
        }

        return data;
    } else {
        // Tried to play a nonexistent sound. Print to console and return null
        console.log(`Tried to play nonexistent sound ${name}!`);
        return null;
    }

    // console.log(`played sound ${name}`);
}

function fade_out_audio(source, initial_gain, over_time) {
    // we need to disconect the source from its original gain node and substitute our own
    source.disconnect(0);

    let new_gain_node = audio_context.createGain();
    new_gain_node.gain.setValueAtTime(initial_gain, audio_context.currentTime);

    new_gain_node.gain.linearRampToValueAtTime(0, audio_context.currentTime + over_time);

    new_gain_node.connect(audio_context.destination);

    source.connect(new_gain_node);
}

function point_collides_line(pos, radius, line) {
    // a line is given mathematically as ax+by+c=0, with optional limits of x and/or y
    // we naively get the distance and treat the line as fully 2d (so it cannot collide on the side).
    // the only two cases we care about is "in front" and "behind" the line

    // check coordinate bounds
    // it's out of bounds if its position minus radius is > greater bound or position plus radius < lower bound
    if (line.lbx && pos.x + radius < line.lbx) {
        return false;
    }

    if (line.lby && pos.y + radius < line.lby) {
        return false;
    }

    if (line.ubx && pos.x - radius > line.ubx) {
        return false;
    }

    if (line.uby && pos.y - radius > line.uby) {
        return false;
    }

    // https://en.wikipedia.org/wiki/Distance_from_a_point_to_a_line
    let a = line.a;
    let b = line.b;
    let c = line.c;
    let distance = Math.abs(pos.x * a + pos.y * b + c) / Math.sqrt(a*a + b*b);

    // if (this.position.y >= 145 && line.id == 1) {
    //     //debugger;
    // }

    // if (distance < this.radius) {
    //     // console.log("collision: distance", distance, "with line ID", line.id);
    // }

    return distance < radius;  
}

const PARTICLE_TYPE = {
    NORMAL: 0,
    TEXT: 1,
    LINE: 2,
    BALL: 3,
}

class Particle {
    static id_inc = 0;

    constructor(position, rotation_angle, size, sprites, frame_speed, duration, looping, delay=0, render_behind=false) {
        this.set_pos(position);
        this.rotation_angle = rotation_angle;
        this.size = size * PARTICLE_SIZE_MULTIPLIER;
        this.sprites = sprites;
        this.frame_speed = frame_speed;
        this.duration = duration;
        this.looping = looping;

        this.lifetime = 0;
        this.framecount = sprites.length;
        this.cur_frame = 0;

        this.delay = delay;

        this.render_behind = render_behind;

        this.unarmed_cinematic_played = false;
        this.opacity = 1;

        this.hide = false;

        this.typ = PARTICLE_TYPE.NORMAL;

        // time_locked particles will pause alongside other gameobjects
        // when any form of time stop happens (e.g. cutscene time stop)
        this.time_locked = true;

        /** @type {[ParticleComponent]} */
        this.components = [];

        // If true, particle uses screen coordinates.
        // There! Now sizing is *your* problem!
        this.screen_space = false;
    }

    expire() {
        this.lifetime = Number.POSITIVE_INFINITY;
    }

    /** @param {ParticleComponent} component  */
    add_component(component) {
        component.on_add(this);
        this.components.push(component);

        return this;
    }

    set_pos(to) {
        this.position = to;
    }

    pass_time_components(time_delta) {
        this.components.forEach(c => c.pass_time(this, time_delta));
    }

    pass_time(time_delta) {
        if (this.delay >= 0) {
            this.delay -= time_delta;
            if (this.delay < 0) {
                this.lifetime += -this.delay;
            }

            return false;
        }

        this.lifetime += time_delta;
        this.cur_frame = Math.floor(this.lifetime * this.frame_speed)
        if (this.looping) {
            this.cur_frame = this.cur_frame % this.framecount;
        }

        return true;
    }
}

class ParticleComponent {
    static id_inc = 0;

    constructor(board) {
        this.id = ParticleComponent.id_inc;
        ParticleComponent.id_inc++;

        this.board = board;

        this.independent_random = get_seeded_randomiser(this.board.random_seed + this.id);
    }

    on_add(particle) {
        // blank
    }

    pass_time(particle, time_delta) {
        // blank
    }
}

class MovingParticleComponent extends ParticleComponent {
    constructor(board, velocity) {
        super(board);
        this.velocity = velocity;
    }

    pass_time(particle, time_delta) {
        particle.position = particle.position.add(this.velocity.mul(time_delta));
    }
}

class GravityParticleComponent extends ParticleComponent {
    constructor(board, movingparticlecomponent, gravity) {
        super(board);
        this.movingparticlecomponent = movingparticlecomponent;
        this.gravity = gravity;
    }

    pass_time(particle, time_delta) {
        this.movingparticlecomponent.velocity = this.movingparticlecomponent.velocity.add(
            this.gravity.mul(time_delta)
        );
    }
}

class AirDragParticleComponent extends ParticleComponent {
    constructor(board, movingparticlecomponent, drag_amt) {
        super(board);
        this.movingparticlecomponent = movingparticlecomponent;
        this.drag_amt = drag_amt;
    }

    pass_time(particle, time_delta) {
        this.movingparticlecomponent.velocity = this.movingparticlecomponent.velocity.mul(
            1 - Math.pow(this.drag_amt, time_delta * 100)
        );
    }
}

class SizeLerpParticleComponent extends ParticleComponent {
    constructor(board, lerp_amt, size_to) {
        super(board);
        this.lerp_amt = lerp_amt;
        this.size_to = size_to * PARTICLE_SIZE_MULTIPLIER;
    }

    pass_time(particle, time_delta) {
        particle.size = lerp(particle.size, this.size_to, 1 - Math.pow(this.lerp_amt, time_delta * 100));
    }
}

class RotatingParticleComponent extends ParticleComponent {
    constructor(board, speed) {
        super(board);
        this.speed = speed;
    }

    pass_time(particle, time_delta) {
        particle.rotation_angle += (this.speed * time_delta);
    }
}

class SpriteTrailParticleComponent extends ParticleComponent {
    constructor(board, lifetime_start=0, initial_opacity=1, pow=1, duration=0.5, freq=0.02) {
        super(board);

        this.lifetime_start = lifetime_start;
        this.initial_opacity = initial_opacity;
        this.pow = pow;

        this.trail_duration = duration;

        this.freq_max = freq;
        this.freq = this.freq_max;
    }

    pass_time(particle, time_delta) {
        this.freq -= time_delta;
        while (this.freq <= 0) {
            this.freq += this.freq_max;

            let newpart = new Particle(
                particle.position, particle.rotation_angle,
                particle.size / PARTICLE_SIZE_MULTIPLIER,
                particle.sprites, 0, this.trail_duration,
                true
            );

            newpart.add_component(new FadeOutParticleComponent(
                this.board, this.lifetime_start, this.initial_opacity, this.pow
            ));

            newpart.add_component(new FrameControlParticleComponent(
                this.board, particle.cur_frame
            ));

            newpart.time_locked = particle.time_locked;
            newpart.render_behind = particle.render_behind;
            newpart.alternative_layer = particle.alternative_layer;

            this.board.spawn_particle(newpart, particle.position);
        }
    }
}

class FrameControlParticleComponent extends ParticleComponent {
    constructor(board, initial_frame=0) {
        super(board);
        this.frame = initial_frame;
    }

    pass_time(particle, time_delta) {
        particle.cur_frame = this.frame;
    }
}

class EndCapParticleComponent extends ParticleComponent {
    constructor(board) {
        super(board);
    }

    pass_time(particle, time_delta) {
        particle.cur_frame = Math.min(particle.framecount-1, particle.cur_frame);
    }
}

class FadeInParticleComponent extends ParticleComponent {
    constructor(board, lifetime_end=0, initial_opacity=1, pow=1) {
        super(board);

        this.pow = pow;
        this.initial_opacity = initial_opacity;
        this.lifetime_end = lifetime_end;
    }

    pass_time(particle, time_delta) {
        if (this.lifetime_end && particle.lifetime > this.lifetime_end)
            return;

        let operant_duration = this.lifetime_end ? this.lifetime_end : particle.duration;
        let effective_lifetime = particle.lifetime;

        let prop = Math.max(0, Math.min(1, effective_lifetime / operant_duration));

        particle.opacity = this.initial_opacity * Math.pow(prop, this.pow);
    }
}

class FadeOutParticleComponent extends ParticleComponent {
    constructor(board, lifetime_start=0, initial_opacity=1, pow=1) {
        super(board);

        this.pow = pow;
        this.initial_opacity = initial_opacity;
        this.lifetime_start = lifetime_start;
    }

    pass_time(particle, time_delta) {
        if (particle.lifetime < this.lifetime_start)
            return;

        let operant_duration = particle.duration - this.lifetime_start;
        let effective_lifetime = particle.lifetime - this.lifetime_start;

        let prop = 1 - Math.max(0, Math.min(1, effective_lifetime / operant_duration));

        particle.opacity = this.initial_opacity * Math.pow(prop, this.pow);
    }
}

class LerpInParticleComponent extends ParticleComponent {
    constructor(board, lifetime_end=0, initial_position, final_position, pow=1) {
        super(board);

        this.pow = pow;

        this.initial_position = initial_position;
        this.final_position = final_position;

        this.lifetime_end = lifetime_end;
    }

    pass_time(particle, time_delta) {
        if (this.lifetime_end && particle.lifetime > this.lifetime_end)
            return;

        let operant_duration = this.lifetime_end ? this.lifetime_end : particle.duration;
        let effective_lifetime = particle.lifetime;

        let prop = Math.max(0, Math.min(1, effective_lifetime / operant_duration));

        particle.position = this.initial_position.lerp(this.final_position, Math.pow(prop, this.pow));
    }
}

class LerpOutParticleComponent extends ParticleComponent {
    constructor(board, lifetime_start=0, initial_position, final_position, pow=1) {
        super(board);

        this.pow = pow;
        
        this.initial_position = initial_position;
        this.final_position = final_position;

        this.lifetime_start = lifetime_start;
    }

    pass_time(particle, time_delta) {
        if (particle.lifetime < this.lifetime_start)
            return;

        let operant_duration = particle.duration - this.lifetime_start;
        let effective_lifetime = particle.lifetime - this.lifetime_start;

        let prop = 1 - Math.max(0, Math.min(1, effective_lifetime / operant_duration));

        particle.position = this.initial_position.lerp(this.final_position, Math.pow(prop, this.pow));
    }
}

class OverlayBallParticleComponent extends ParticleComponent {
    constructor(board, linked_ball, match_hide_state=true) {
        super(board);

        this.linked_ball = linked_ball;
        this.match_hide_state = match_hide_state;
    }

    pass_time(particle, time_delta) {
        particle.position = this.linked_ball.position;
        if (this.match_hide_state) {
            particle.hide = !this.linked_ball.display;
        }

        if (this.linked_ball.hp <= 0) {
            particle.duration = 0;
        }
    }
}

class LightningBallParticleComponent extends ParticleComponent {
    constructor(board) {
        super(board);

        this.rotate_delay = 0;
        this.size_change_delay = 0;
    
        this.particle_base_size = 0;
    }

    on_add(particle) {
        this.particle_base_size = particle.size;
    }

    pass_time(particle, time_delta) {
        this.rotate_delay -= time_delta;
        if (this.rotate_delay <= 0) {
            this.rotate_delay = Math.pow(random_float(0, 1, this.independent_random), 3) * 0.15;
            particle.rotation_angle = deg2rad(random_int(0, 360, this.independent_random) * 1);
        }

        this.size_change_delay -= time_delta;
        if (this.size_change_delay <= 0) {
            this.size_change_delay = Math.pow(random_float(0, 1, this.independent_random), 3) * 0.2;
            particle.size = this.particle_base_size * random_float(1, 1.075, this.independent_random);
        }
    }
}

class MovingParticle extends Particle {
    constructor(position, rotation_angle, size, sprites, frame_speed, duration, looping, velocity, delay=0, render_behind=false) {
        super(position, rotation_angle, size, sprites, frame_speed, duration, looping, delay, render_behind)
    
        this.velocity = velocity;
    }

    pass_time(time_delta) {
        let result = super.pass_time(time_delta);
        if (result) {
            this.position = this.position.add(this.velocity.mul(time_delta));
        }
        
        return result;
    }
}

class MacintoshCometParticle extends MovingParticle {
    constructor(position, rotation_angle, size, sprites, frame_speed, duration, looping, velocity, board, delay=0, render_behind=false) {
        super(position, rotation_angle, size, sprites, frame_speed, duration, looping, velocity, delay, render_behind);

        this.board = board;

        this.subparticle_delay_max = 0.15;
        this.subparticle_delay = 0;

        this.render_behind = true;

        this.opacity = 0.75;
    }

    pass_time(time_delta) {
        let result = super.pass_time(time_delta);
        if (result) {
            this.subparticle_delay -= time_delta;
            if (this.subparticle_delay < 0) {
                this.subparticle_delay += this.subparticle_delay_max;

                let p = new AilmentParticle(
                    this.position, 0, this.size / PARTICLE_SIZE_MULTIPLIER,
                    entity_sprites.get("comet_trail"), 0.5
                );

                p.render_behind = true;
                p.opacity = 0.75;

                this.board.spawn_particle(p, this.position);
            }
        }
        
        return result;
    }
}

class DrillRockParticle extends MovingParticle {
    constructor(position, rotation_angle, size, sprites, frame_speed, duration, looping, velocity, board, gravity, delay=0, render_behind=false) {
        super(position, rotation_angle, size, sprites, frame_speed, duration, looping, velocity, delay, render_behind);

        this.board = board;
        this.gravity = gravity;

        this.bouncemax = 3;
    }

    pass_time(time_delta) {
        let result = super.pass_time(time_delta);
        if (result) {
            this.velocity = this.velocity.add(this.gravity.mul(time_delta));

            if (this.bouncemax > 0 && this.position > this.board.size.y) {
                this.velocity = new Vector2(this.velocity.x, this.velocity.y * 0.8);
                this.position.y = this.board.size.y - 1;
                this.bouncemax--;
            }
        }
        
        return result;
    }
}

class MovingFrictionParticle extends MovingParticle {
    constructor(position, rotation_angle, size, sprites, frame_speed, duration, looping, velocity, friction, delay=0, render_behind=false) {
        super(position, rotation_angle, size, sprites, frame_speed, duration, looping, velocity, delay, render_behind)
    
        this.velocity = velocity;
        this.friction = friction;
    }

    pass_time(time_delta) {
        let result = super.pass_time(time_delta);
        if (result) {
            // friction force is the same direction (signs) as velocity
            // and maximum of velocity
            let friction_force = this.velocity.normalize().mul(-1 * this.friction * time_delta);
            if (friction_force.sqr_magnitude() > this.velocity.sqr_magnitude()) {
                friction_force = this.velocity.mul(-1);
            }

            this.velocity = this.velocity.add(friction_force);
        }
        
        return result;
    }
}

class MovingFrictionTrailParticle extends MovingFrictionParticle {
    constructor(position, rotation_angle, size, sprites, frame_speed, duration, looping, velocity, friction, trail_col, trail_dur, board, delay=0, render_behind=false) {
        super(position, rotation_angle, size, sprites, frame_speed, duration, looping, velocity, friction, delay, render_behind);

        this.trail_col = trail_col;
        this.trail_dur = trail_dur;
        this.last_pos = position;
        this.last_last_pos = position;

        this.trail_cooldown_max = 0.001;
        this.trail_cooldown = this.trail_cooldown_max;

        this.board = board;
    }

    pass_time(time_delta) {
        let result = super.pass_time(time_delta);

        if (result) {
            this.trail_cooldown -= time_delta;
            if (this.trail_cooldown <= 0) {
                this.trail_cooldown = this.trail_cooldown_max;

                this.board.spawn_particle(new FadingLineParticle(
                    this.last_last_pos, this.position, this.size / 1,
                    this.trail_col, 0.25, 0, true
                ), this.last_last_pos)
            }

            this.last_last_pos = this.last_pos;
            this.last_pos = this.position;
        }

        return result;
    }
}

class MovingFrictionGravityTrailParticle extends MovingFrictionTrailParticle {
    constructor(position, rotation_angle, size, sprites, frame_speed, duration, looping, velocity, friction, trail_col, trail_dur, board, gravity, delay=0, render_behind=false) {
        super(position, rotation_angle, size, sprites, frame_speed, duration, looping, velocity, friction, trail_col, trail_dur, board, delay, render_behind);

        this.gravity = gravity;
    }

    pass_time(time_delta) {
        let result = super.pass_time(time_delta);

        if (result) {
            this.velocity = this.velocity.add(this.gravity.mul(time_delta));
        }
    }
}

class EnergyBurstParticle extends MovingParticle {
    constructor(position, size, sprites, frame_speed, duration, looping, velocity_mag, friction, linked_ball, trail_col, granularity, speed_mul, delay=0, render_behind=false) {
        super(position, 0, size, sprites, frame_speed, duration, looping, random_on_circle(velocity_mag), delay, render_behind)
    
        this.trail_col = trail_col;

        this.friction = friction;
        this.linked_ball = linked_ball;

        this.trail_cooldown_max = 0.0001;
        this.trail_cooldown = this.trail_cooldown_max;

        this.last_pos = position;
        this.last_last_pos = position;

        this.granularity = granularity;
        this.speed_mul = speed_mul;

        this.time_locked = true;
    }

    pass_time(time_delta) {
        let times = this.granularity;
        let speed_mul = this.speed_mul;
        let time_delta_section = speed_mul * (time_delta / times);
        let last_result = true;

        for (let i=0; i<times; i++) {
            let result = super.pass_time(time_delta_section);
            if (result) {
                // check if should destroy
                if (this.position.sqr_distance(this.linked_ball.position) < Math.pow(this.linked_ball.radius * 0.9, 2)) {
                    this.lifetime = 9999;
                }
            }

            if (result) {
                this.trail_cooldown -= time_delta_section;
                if (this.trail_cooldown <= 0) {
                    this.trail_cooldown = this.trail_cooldown_max;

                    this.linked_ball.board.spawn_particle(new FadingLineParticle(
                        this.last_last_pos, this.position, this.size / 1,
                        this.trail_col, 0.25, 0, true
                    ), this.last_last_pos).time_locked = this.time_locked;
                }

                // friction force is the same direction (signs) as velocity
                // and maximum of velocity
                let friction_force = this.velocity.normalize().mul(-1 * this.friction * time_delta_section);
                if (friction_force.sqr_magnitude() > this.velocity.sqr_magnitude()) {
                    friction_force = this.velocity.mul(-1);
                }

                this.velocity = this.velocity.add(friction_force);

                // then apply force towards linked ball
                let propel_vector = this.linked_ball.position.sub(this.position).normalize();
                this.velocity = this.velocity.add(propel_vector.mul(200000 * time_delta_section));

                this.last_last_pos = this.last_pos;
                this.last_pos = this.position;
            }
            
            last_result = result;
        }

        return last_result;
    }
}

class AilmentParticle extends Particle {
    // gets bigger then smaller instead of changing frames
    constructor(position, rotation_angle, size, sprites, duration) {
        super(position, rotation_angle, size, sprites, 0, duration, false);
        
        this.base_size = this.size;
        this.get_current_size();

        this.render_behind = true;
    }

    get_current_size() {
        let proportion = this.lifetime / this.duration;
        // let siz = 1 - (2 * Math.abs(proportion - 0.5));
        let siz = 1 - proportion;

        this.size = Math.max(0, siz) * this.base_size;
    }

    pass_time(time_delta) {
        if (this.delay >= 0) {
            this.delay -= time_delta;
            if (this.delay < 0) {
                this.lifetime += -this.delay;
            }

            return false;
        }

        this.lifetime += time_delta;
        this.cur_frame = 0;
        this.get_current_size();

        return true;
    }
}

class PersistentParticle extends Particle {
    // identical except caps on last frame
    pass_time(time_delta) {
        if (this.delay >= 0) {
            this.delay -= time_delta;
            if (this.delay < 0) {
                this.lifetime += -this.delay;
            }

            return false;
        }

        this.lifetime += time_delta;
        this.cur_frame = Math.floor(this.lifetime * this.frame_speed)
        if (this.looping) {
            this.cur_frame = this.cur_frame % this.framecount;
        }
        this.cur_frame = Math.min(this.framecount-1, this.cur_frame);
        return true;
    }
}

class TextParticle extends Particle {
    constructor(position, size, text, col, board, text_size, duration) {
        super(position, 0, size, [text], 0, duration, false);

        this.board = board;

        this.base_col = col;
        this.text_col = col;
        this.text_border_col = this.base_col.lerp(Colour.black, 0.6);
        this.text_border_size = 1;

        this.text_size = text_size;
        this.text_modifiers = "";

        this.typ = PARTICLE_TYPE.TEXT;
    }
}

class FadingTextParticle extends Particle {
    constructor(position, size, text, col, board, text_size, duration) {
        super(position, 0, size, [text], 0, duration, false);

        this.board = board;

        this.base_col = col;
        this.text_col = col;
        this.text_border_col = this.base_col.lerp(Colour.black, 0.6);

        this.text_size = text_size;
        this.text_modifiers = "";

        this.duration = duration;

        this.typ = PARTICLE_TYPE.TEXT;
    }

    pass_time(time_delta) {
        this.lifetime += time_delta;
        
        this.opacity = 1 - (this.lifetime / this.duration);
        
        return true;
    }
}

class FollowingTextParticle extends TextParticle {
    constructor(position, size, text, col, board, text_size, duration, follow_target) {
        super(position, size, text, col, board, text_size, duration);

        this.follow_target = follow_target;
        this.offset = this.position.sub(this.follow_target.position);
    }

    pass_time(time_delta) {
        let result = super.pass_time(time_delta);
        if (result) {
            this.position = this.follow_target.position.add(this.offset);
        }

        return result;
    }
}

class ShakingComponent extends ParticleComponent {
    // set fix_offset to true for particles that don't manage their own position
    constructor(board, magnitude, frequency, fix_offset=false, magnitude_gain_over_time=0) {
        super(board);

        this.magnitude = magnitude;
        this.magnitude_gain_over_time = magnitude_gain_over_time;
        this.offset = null;

        this.shake_timeout = 0;
        this.shake_max = frequency;

        this.fix_offset = fix_offset;
        this.setpos = Vector2.zero;
    }

    on_add(particle) {
        if (this.fix_offset) {
            this.offset = particle.position;
        }
    }

    pass_time(particle, time_delta) {
        this.shake_timeout -= time_delta;
        this.magnitude += this.magnitude_gain_over_time * time_delta;
        while (this.shake_timeout <= 0) {
            this.shake_timeout += this.shake_max;

            this.setpos = random_on_circle(this.magnitude, this.independent_random)
        }

        particle.position = (this.offset ?? particle.position).add(this.setpos);
    }
}

class FadingFollowingTextParticle extends FadingTextParticle {
    constructor(position, size, text, col, board, text_size, duration, follow_target) {
        super(position, size, text, col, board, text_size, duration);

        this.follow_target = follow_target;
        this.offset = this.position.sub(this.follow_target.position);
    }

    pass_time(time_delta) {
        let result = super.pass_time(time_delta);
        if (result) {
            this.position = this.follow_target.position.add(this.offset);
        }

        return result;
    }
}

class DamageNumberParticle extends Particle {
    constructor(position, size, number, col, inertia_force, board, text_size) {
        super(position, 0, size, [number], 0, 2, false);

        this.base_col = col;
        this.text_col = col;
        this.text_border_col = this.base_col.lerp(Colour.black, 0.6);

        this.text_size = text_size;
        this.text_modifiers = "";

        this.velocity = inertia_force.mul(0.2);
        this.velocity = this.velocity.add(random_on_circle(1000, board.random).add(new Vector2(0, random_float(-2000, -3000, board.random))));
        this.gravity = board.gravity.mul(0.5);
        
        this.flash_period = 0.1;

        this.typ = PARTICLE_TYPE.TEXT;
    }

    pass_time(time_delta) {
        this.lifetime += time_delta;
        
        this.position = this.position.add(this.velocity.mul(time_delta));
        this.velocity = this.velocity.add(this.gravity.mul(time_delta));

        let lifetime_mod = this.lifetime % this.flash_period;
        if (lifetime_mod > this.flash_period/2) {
            this.text_col = this.base_col;
        } else {
            this.text_col = Colour.white.lerp(this.base_col, this.lifetime / this.duration);
        }

        return true;
    }
}

class HammerMogulMoneyParticle extends Particle {
    constructor(position, size, velocity, board) {
        super(position, 0, size, [], 0, 30, false);

        this.velocity = velocity;
        this.flipped = this.velocity.x > 0;
        this.suffix = this.flipped ? "_r" : "";

        this.sprite_list = entity_sprites.get("money_particle" + this.suffix);

        this.sprites = [this.sprite_list[0]];
        this.framecount = 1;

        this.gravity = board.gravity.mul(0.5);
        this.friction = 3500;
        this.max_downward_speed = 1200;

        this.fall_breakpoints = [
            -3000, -1200, 0, 400, 700
        ]

        this.in_starting_anim = true;
        this.frame_granular = 0;

        this.render_behind = true;
    }

    pass_time(time_delta) {
        this.lifetime += time_delta;
        
        this.position = this.position.add(this.velocity.mul(time_delta));
        this.velocity = this.velocity.add(this.gravity.mul(time_delta));
        this.velocity.y = Math.sign(this.velocity.y) * Math.max(0, Math.abs(this.velocity.y) - (this.friction * time_delta));
    
        this.velocity.y = Math.min(this.velocity.y, this.max_downward_speed);

        if (this.in_starting_anim) {
            let sprite_n = 0;
            for (let i=0; i<this.fall_breakpoints.length; i++) {
                if (this.velocity.y > this.fall_breakpoints[i]) {
                    sprite_n++;
                } else {
                    break;
                }
            }
            if (sprite_n >= 5) {
                this.in_starting_anim = false;
            }

            this.sprites = [this.sprite_list[sprite_n]];
        } else {
            // animate it moving from left to right
            this.frame_granular += time_delta * 3.5;
            
            this.frame_granular = this.frame_granular % 8;

            let frame_actual = 4 - Math.abs(Math.floor(this.frame_granular) - 4);

            this.sprites = [this.sprite_list[5 + frame_actual]];
        }

        return true;
    }
}

class BallParticle extends Particle {
    constructor(position, duration, colour, radius, opacity, aero_canvases, delay=0) {
        super(position, 0, 1, [null], 0, duration, false, delay, false);

        this.colour = colour;
        this.radius = radius;
        this.opacity = opacity;
        this.original_opacity = opacity;
        this.aero_canvases = aero_canvases;

        this.typ = PARTICLE_TYPE.BALL;
    }
}

class FadingBallParticle extends BallParticle {
    constructor(position, duration, colour, radius, opacity, aero_canvases, delay=0) {
        super(position, duration, colour, radius, opacity, aero_canvases, delay);
    }

    get_current_opacity() {
        let proportion = this.lifetime / this.duration;
        let opac = 1 - proportion;

        this.opacity = Math.max(0, opac) * this.original_opacity;
    }

    pass_time(time_delta) {
        let result = super.pass_time(time_delta);
        if (result) {
            this.get_current_opacity();
        }

        return result;
    }
}

class SqrFadingBallParticle extends FadingBallParticle {
    constructor(position, duration, colour, radius, opacity, aero_canvases, delay=0) {
        super(position, duration, colour, radius, opacity, aero_canvases, delay);
    }

    get_current_opacity() {
        let proportion = this.lifetime / this.duration;
        let opac = 1 - proportion;

        this.opacity = Math.max(0, Math.pow(opac, 2)) * this.original_opacity;
    }
}

class MovingSqrFadingBallParticle extends SqrFadingBallParticle {
    constructor(position, duration, colour, radius, opacity, aero_canvases, velocity, delay=0) {
        super(position, duration, colour, radius, opacity, aero_canvases, delay);
    
        this.velocity = velocity;
    }
    
    pass_time(time_delta) {
        let result = super.pass_time(time_delta);
        if (result) {
            this.get_current_opacity();

            this.set_pos(this.position.add(this.velocity.mul(time_delta)));
        }

        return result;
    }
}

class MovingFrictionSqrFadingBallParticle extends SqrFadingBallParticle {
    constructor(position, duration, colour, radius, opacity, aero_canvases, velocity, friction, delay=0) {
        super(position, duration, colour, radius, opacity, aero_canvases, delay);
    
        this.velocity = velocity;
        this.friction = friction;
    }
    
    pass_time(time_delta) {
        let result = super.pass_time(time_delta);
        if (result) {
            this.get_current_opacity();

            this.set_pos(this.position.add(this.velocity.mul(time_delta)));
        
            let friction_force = this.velocity.normalize().mul(-1 * this.friction * time_delta);
            if (friction_force.sqr_magnitude() > this.velocity.sqr_magnitude()) {
                friction_force = this.velocity.mul(-1);
            }

            this.velocity = this.velocity.add(friction_force);
        }

        return result;
    }
}

class MovingFrictionFadingBallParticle extends FadingBallParticle {
    constructor(position, duration, colour, radius, opacity, aero_canvases, velocity, friction, delay=0) {
        super(position, duration, colour, radius, opacity, aero_canvases, delay);
    
        this.velocity = velocity;
        this.friction = friction;
    }
    
    pass_time(time_delta) {
        let result = super.pass_time(time_delta);
        if (result) {
            this.get_current_opacity();

            this.set_pos(this.position.add(this.velocity.mul(time_delta)));
        
            let friction_force = this.velocity.normalize().mul(-1 * this.friction * time_delta);
            if (friction_force.sqr_magnitude() > this.velocity.sqr_magnitude()) {
                friction_force = this.velocity.mul(-1);
            }

            this.velocity = this.velocity.add(friction_force);
        }

        return result;
    }
}

class LineParticle extends Particle {
    constructor(position, target_position, width, colour, duration, delay=0, render_behind=false) {
        super(position, 0, width, [null], 0, duration, false, delay, render_behind);

        /** @type {Vector2} */
        this.target_position = target_position;

        /** @type {Colour} */
        this.colour = colour;

        this.typ = PARTICLE_TYPE.LINE;
    }

    pass_time(time_delta) {
        let result = super.pass_time(time_delta);
        if (result) {
            // effectively disable cur_frame
            this.cur_frame = 0;
        }

        return result;
    }
}

class FadingLineParticle extends LineParticle {
    constructor(position, target_position, width, colour, duration, delay=0, render_behind=false) {
        super(position, target_position, width, colour, duration, delay, render_behind);
    
        this.base_width = width;
        this.get_current_width()
    }

    get_current_width() {
        let proportion = this.lifetime / this.duration;
        // let siz = 1 - (2 * Math.abs(proportion - 0.5));
        let siz = 1 - proportion;

        this.size = Math.max(0, siz) * this.base_width;
    }

    pass_time(time_delta) {
        let result = super.pass_time(time_delta);
        if (result) {
            this.get_current_width();
        }

        return result;
    }
}

class FollowParticle extends Particle {
    constructor(position, rotation_angle, size, sprites, frame_speed, duration, looping, target, delay=0, render_behind=false) {
        super(position, rotation_angle, size, sprites, frame_speed, duration, looping, delay, render_behind);

        this.target = target;
    }

    pass_time(time_delta) {
        let result = super.pass_time(time_delta);
        if (result) {
            this.position = this.target.position;

            if (this.target instanceof WeaponBall && this.target.hp <= 0) {
                this.lifetime = Number.POSITIVE_INFINITY;
            } else if (this.target instanceof Projectile && !this.target.active) {
                this.lifetime = Number.POSITIVE_INFINITY;
            }
        }
        
        return result;
    }
}

class OrbitingParticle extends Particle {
    constructor(position, rotation_angle, size, sprites, frame_speed, duration, looping, orbit_target, orbit_speed, orbit_distance_factor, orbit_offset, delay=0, render_behind=false) {
        super(position, rotation_angle, size, sprites, frame_speed, duration, looping, delay, render_behind);

        this.orbit_target = orbit_target;
        this.orbit_speed = orbit_speed;
        this.orbit_distance_factor = orbit_distance_factor;
        this.orbit_offset = orbit_offset;
    }

    pass_time(time_delta) {
        let result = super.pass_time(time_delta);
        if (result) {
            let amt = this.orbit_speed * this.lifetime;
            this.position = this.orbit_target.position.add(
                new Vector2(1, 0).mul(
                    this.orbit_target.radius * this.orbit_distance_factor
                ).rotate(amt - this.orbit_offset)
            )

            if (this.orbit_target instanceof WeaponBall && this.orbit_target.hp <= 0) {
                this.lifetime = Number.POSITIVE_INFINITY;
            }
        }
        
        return result;
    }
}

class JellyExplosionParticle extends Particle {
    constructor(board, position, size, col, main_explosion) {
        let dur = main_explosion ? 4.5 : 2;

        super(
            position, 0, size,
            entity_sprites.get("jelly_explosion_1"),
            12, dur, false,
        );

        this.opacity = 0.8;

        let hsv = rgbToHsv(...col.data);
        let initial_hue = 0.292;
        let initial_sat = 0.80;
        let initial_val = 0.73;

        let f_hue = (hsv[0] - initial_hue) * 360;
        let f_sat = hsv[1] / initial_sat;
        let f_val = hsv[2] / initial_val;
        this.filter = `hue-rotate(${Math.round(f_hue)}deg) saturate(${f_sat.toFixed(3)}) brightness(${f_val.toFixed(3)})`;
    
        this.add_component(
            new EndCapParticleComponent(board)
        );

        this.add_component(
            new FadeOutParticleComponent(board, dur - 1.5, this.opacity)
        )
    }
}

class JellyBallParticle extends Particle {
    constructor(
        position, rotation_angle, size, col,
        velocity, z_velocity
    ) {
        super(
            position, rotation_angle, size,
            entity_sprites.get("jelly_projectile"),
            0, Number.POSITIVE_INFINITY, true,
            0, true
        );
    
        this.z_velocity = z_velocity;
        this.z_pos = 10;
        this.velocity = velocity;

        this.z_gravity = 98.1 * 2;

        this.friction_step_delay_max = 0.01;
        this.friction_step_delay = 0;

        this.original_size = this.size;
        this.size = this.original_size * (Math.max(1, this.z_pos * 0.1));

        this.opacity = 0.85;

        let hsv = rgbToHsv(...col.data);
        let initial_hue = 0.292;
        let initial_sat = 0.80;
        let initial_val = 0.73;

        let f_hue = (hsv[0] - initial_hue) * 360;
        let f_sat = hsv[1] / initial_sat;
        let f_val = hsv[2] / initial_val;
        this.filter = `hue-rotate(${Math.round(f_hue)}deg) saturate(${f_sat.toFixed(3)}) brightness(${f_val.toFixed(3)})`;
    
        this.random = null;
    }

    pass_time(time_delta) {
        let result = super.pass_time(time_delta);
        if (!result) {
            return result;
        }

        this.position = this.position.add(this.velocity.mul(time_delta));

        this.friction_step_delay -= time_delta;
        while (this.friction_step_delay <= 0) {
            this.friction_step_delay += this.friction_step_delay_max;
            this.velocity = this.velocity.mul(0.98);
        }

        this.z_pos += this.z_velocity * time_delta;
        this.z_velocity -= this.z_gravity * time_delta;
        if (this.z_pos < 10) {
            // spawn a splatter
            this.expire();

            let lt = random_float(1, 3, this.random);
            let initial_opacity = random_float(0.4, 0.65, this.random);
            let siz = (this.size / PARTICLE_SIZE_MULTIPLIER) * (4 + random_float(-1, 1, this.random));
            let pos = this.position.add(Vector2.forward.rotate(this.rotation_angle).mul(siz * 48 * PARTICLE_SIZE_MULTIPLIER));

            play_audio(`jelly_splat_${random_int(1, 4, this.random)}`, 0.06);
            let part = this.board.spawn_particle(
                new Particle(
                    pos, this.rotation_angle,
                    siz, entity_sprites.get(`jellysplatter${random_int(1, 5, this.random)}`),
                    20, lt, false
                ), pos
            ).add_component(
                new EndCapParticleComponent(this.board)
            ).add_component(
                new FadeOutParticleComponent(
                    this.board, lt - 0.5, initial_opacity, 2
                )
            );

            part.opacity = initial_opacity;
            part.render_behind = true;
            part.filter = this.filter;
        }

        this.size = this.original_size * (Math.max(1, this.z_pos * 0.1));

        this.cur_frame = Math.min(this.framecount-1, Math.round(this.velocity.magnitude() * 0.001));
        // console.log(this.cur_frame);
        
        return result;
    }
}

function do_jelly_weapon_hit(board, victim, other, impact_position, weapon_index, result) {
    if (!victim.display)
        return;
    
    // Impact particles from spinning weapons mostly go to the direction
    // that the weapon is spinning.
    // Some might go straight backwards though (like unarmed).
    let angle_modifier = other.get_jelly_particle_direction_angle(weapon_index);
    let angle_old = ((other.weapon_rotation_history[weapon_index]?.last_angle ?? 0) % (Math.PI * 2)) + (Math.PI * 2);
    let angle_new = ((other.weapon_data[weapon_index]?.angle ?? 0) % (Math.PI * 2)) + (Math.PI * 2);
    let angle_diff = angle_new - angle_old;

    if (Math.sign(angle_diff) < 0) {
        angle_modifier *= -1;
    }

    angle_modifier += (other.weapon_data[weapon_index]?.angle) ?? 0;

    spawn_jelly_hit_particles(
        board,
        victim, impact_position,
        result.dmg, angle_modifier,
        false
    );
}

function do_jelly_projectile_hit(board, victim, projectile, impact_position, result) {
    if (!victim.display)
        return;
    
    let angle_modifier = 0;
    if (projectile instanceof HitscanProjectile) {
        angle_modifier = projectile.target_position.sub(projectile.position).angle();
    } else {
        let diff = projectile.position.sub(projectile.last_position);
        if (diff.sqr_magnitude() <= 0.05) {
            angle_modifier = impact_position.sub(projectile.position).angle();
        } else {
            angle_modifier = diff.angle();
        }
    }

    spawn_jelly_hit_particles(
        board,
        victim, impact_position,
        result.dmg, angle_modifier,
        false
    );
}

function do_jelly_explosion(board, victim) {
    if (AERO_LIGHTING_CONFIG != AERO_LIGHTING_CONFIGS.JELLY || !victim.jiggling_enabled())
        return;

    let times = Math.ceil(victim.radius / 96);
    for (let i=0; i<times; i++) {
        spawn_jelly_hit_particles(
            board,
            victim, victim.position,
            random_float(1, 2, victim.independent_random) * (victim.radius / 256),
            random_float(0, Math.PI * 2, victim.independent_random),
            false
        );
    }
}

function make_generic_splat(board, victim, dmg) {
    if (AERO_LIGHTING_CONFIG != AERO_LIGHTING_CONFIGS.JELLY || !victim.jiggling_enabled())
        return;

    let times = 1 + Math.ceil(dmg / 5);
    for (let i=0; i<times; i++) {
        spawn_jelly_hit_particles(
            board,
            victim, victim.position,
            random_float(1, 2, victim.independent_random) * Math.ceil(dmg / 10),
            random_float(0, Math.PI * 2, victim.independent_random),
            false
        );
    }
}

function spawn_jelly_hit_particles(board, ball, pos, dmg, impact_angle_modifier, is_from_projectile) {
    // Spawn one for every 5 damage
    let amt_per_particle = 5;
    let partsmax = 25;
    let base_particles = 1;

    // If dmg is < 1, the chance of making a particle at all is dmg
    if (dmg <= 1) {
        base_particles = 0;
        if (ball.independent_random() > dmg)
            return;
    } else {
        if (ball.independent_random() < 0.25) {
            base_particles += 1;
        }

        if (ball.independent_random() < 0.25) {
            base_particles -= 1;
        } 
    }

    let last_angle = 0;
    for (let i=-(amt_per_particle * base_particles); i<dmg; i+=amt_per_particle) {
        play_audio(`jelly_mangle_${random_int(1, 4, ball.independent_random)}`, 0.06);
        
        let speed = dmg * 5000 * random_float(0.25, 0.5, ball.independent_random);
        speed += random_float(4000, 6000, ball.independent_random);

        let angle = deg2rad(random_float(-25, 25, ball.independent_random)) + impact_angle_modifier;
        let vel = new Vector2(speed, 0).rotate(angle);
        last_angle = angle;

        let part = board.spawn_particle(new JellyBallParticle(
            pos, angle, random_float(0.2, 0.3, ball.independent_random),
            ball.get_current_col(),
            vel, random_float(0, 30, ball.independent_random)
        ), pos);

        part.board = board;
        part.random = ball.independent_random;

        partsmax--;
        if (partsmax <= 0)
            return;
    }

    ball.add_jiggle_force(
        (25 + dmg) * ball.jiggle_dmg_force_mult,
        last_angle + deg2rad(90 + random_float(-25, 25, ball.independent_random))
    )
}

class Timer {
    static id_inc = 0;

    constructor(func, trigger_time, repeat=false) {
        this.id = Timer.id_inc;
        Timer.id_inc++;
        
        this.func = func;
        this.trigger_time = trigger_time;
        this.original_trigger_time = trigger_time;
        this.repeat = repeat;
    }

    reset() {
        this.trigger_time = this.original_trigger_time;
    }
}

class Board {
    constructor(size) {
        this.stepped_physics = false;

        this.size = size;
        this.projectile_delete_bounds = [
            -this.size.x * 0.5,
            this.size.x * 1.5,
            -this.size.y * 0.5,
            this.size.y * 1.5
        ]

        this.duration = 0;
        this.duration_plus_cutscenes = 0;

        this.balls = [];
        this.projectiles = [];
        this.particles = [];

        this.timers = [];
        this.cutscene_timers = [];

        this.objects = [];

        this.lines = [
            // corner walls
            {
                // ax + by + c = 0
                id: 0,
                a: 1, b: 0, c: 0,
                lbx: null, ubx: null, lby: 0, uby: this.size.y,
                projectile_solid: false,
            },

            {
                // ax + by + c = 0
                id: 0,
                a: 1, b: 0, c: -this.size.x,
                lbx: null, ubx: null, lby: 0, uby: this.size.y,
                projectile_solid: false,
            },

            {
                // ax + by + c = 0
                id: 1,
                a: 0, b: 1, c: 0,
                lbx: 0, ubx: this.size.x, lby: null, uby: null,
                projectile_solid: false,
            },

            {
                // ax + by + c = 0
                id: 1,
                a: 0, b: 1, c: -this.size.y,
                lbx: 0, ubx: this.size.x, lby: null, uby: null,
                projectile_solid: false,
            },
        ]

        this.projectile_solid_lines = this.lines.filter(l => l.projectile_solid);

        // this.gravity = new Vector2(0, 0);
        this.gravity = new Vector2(0, 9810);

        this.hitstop_time = 0;

        this.played_whipcrack = false;

        this.forced_time_deltas = 0;
        this.expected_fps = 0;

        this.random = null;
        this.random_seed = null;

        this.starting_balls = null;
        this.starting_ball_classes = null;
        this.starting_levels = null;
        this.starting_players = null;
        this.starting_positions = null;
        this.starting_skins = null;
        this.starting_cols = null;

        this.map_config = null;

        this.tension_loss_from_parry_time = 1  // for each second since last parry
        this.tension_loss_from_hit_time = 0.5  // for each second since last hit
        this.tension_loss_from_total_hp = 0.01 // for each point of hp remaining
        this.tension_gain_from_missing_hp = 0.003 // for each missing point of hp
        this.tension_gain_per_damage = 1 // on hit, per hp lost by either ball
        this.tension_gain_per_damage_multiplier_for_missing_hp = 3; // multiply by up to X for mising hp
        this.tension_gain_per_damage_multiplier_for_hp_difference = 3;
        this.tension_projectile_parry_time_per_damage = 10; // recover 1/16 of parry time per damage of projectile

        this.tension = 0;
        this.time_since_parry = 0;
        this.time_since_hit = 0;

        this.powerups_enabled = false;
        this.powerups_pool = DEFAULT_POWERUPS_POOL;
        this.powerups_frequency = DEFAULT_POWERUPS_FREQUENCY;
        this.powerups_timeout = DEFAULT_POWERUPS_FREQUENCY[0] * 0.25;
        this.powerups_last_delay = this.powerups_timeout;
        this.powerups_last_spawned = null;
        this.powerups_next = null;

        this.max_game_duration = default_max_game_duration;

        this.starting_system_energy = 0;
        this.attempt_energy_conservation = true;
        this.energy_conservation_aggression = 0.5;

        this.achievements = {
            started: true
        };

        this.local_id_inc = -1;

        this.ultimates_enabled = false;
        this.ultimates_paused = false;
        this.ultimate_global_cooldown_max = 2;
        this.ultimate_global_cooldown = 0;

        this.combos = {};

        this.max_lives = 1;
        this.lives = {};
    }

    setup_lives(amt) {
        this.max_lives = amt;
        this.starting_players.forEach(p => this.lives[p.id] = amt);
    }

    trigger_ultimates_cooldown() {
        this.ultimate_global_cooldown = this.ultimate_global_cooldown_max;
    }

    get_local_id() {
        this.local_id_inc++;
        return this.local_id_inc;
    }
    
    calculate_system_energy() {
        return ([...this.balls, ...this.objects]).filter(ball => !ball.skip_physics && ball.moves).reduce((t, ball) => {
            let kinetic_energy = 0.5 * ball.mass * ball.velocity.sqr_magnitude();

            let height = this.size.y - ball.position.y;
            let gravitational_energy = ball.mass * this.gravity.y * height;

            return t + kinetic_energy + gravitational_energy;
        }, 0)
    }

    get_combo_data(by) {
        while (!by.show_stats && by.parent) {
            // Try to find the highest parent to give the combo to
            by = by.parent;
        }

        let combo_entry = this.combos[by.id];
        if (this.duration - combo_entry?.last_hit > COMBO_TIMEOUT) {
            combo_entry = null;
        }

        if (!combo_entry) {
            combo_entry = {
                ballid: by.id,
                hits: 0,
                damage: 0,
                ailment: {
                    rupture: 0,
                    poison: 0,
                    burn: 0,
                },
                start_time: this.duration,
                last_hit: this.duration,
                last_real_hit: this.duration,
                last_tier_up: this.duration,
                tier: 0,
            };
        }

        return combo_entry;
    }

    add_combo_hit(by) {
        let combo_entry = this.get_combo_data(by);

        let prev_combo_tier = Math.floor(combo_entry.hits / COMBO_TIER_REQ);
        combo_entry.hits++;
        let new_combo_tier = Math.floor(combo_entry.hits / COMBO_TIER_REQ);
        if (new_combo_tier > prev_combo_tier && new_combo_tier <= 6) {
            play_audio(`jsr_hit_${new_combo_tier}`, 0.22);
            play_audio("zol", 0.22);
            combo_entry.last_tier_up = this.duration;
            combo_entry.tier = new_combo_tier;
        }

        combo_entry.last_hit = this.duration;
        combo_entry.last_real_hit = this.duration;

        this.combos[combo_entry.ballid] = combo_entry;
    }

    add_combo_damage(by, amt) {
        let combo_entry = this.get_combo_data(by);

        combo_entry.damage += amt;
        combo_entry.last_hit = this.duration;

        this.combos[combo_entry.ballid] = combo_entry;
    }

    add_combo_ailment(by, typ, amt) {
        let combo_entry = this.get_combo_data(by);

        combo_entry.ailment[typ] += amt;
        combo_entry.last_hit = this.duration;

        this.combos[combo_entry.ballid] = combo_entry;
    }

    register_hit(by, on) {
        this.add_combo_hit(by);
        this.time_since_hit = 0;
    }

    register_parry(by, on) {
        this.time_since_parry = 0;
    }

    register_projectile_parry(by, on, projectile) {
        let dmg = projectile.damage ?? 1;

        this.time_since_parry -= this.time_since_parry * Math.min(1, dmg / this.tension_projectile_parry_time_per_damage);
    }

    register_hp_loss(by, on, amt) {
        if (!on.show_stats) {
            return; // dont care about adds
        }

        this.add_combo_damage(by, amt);

        let proportion_missing = 1 - (on.hp / on.max_hp);
        let proportion_other = proportion_missing;
        if (by?.hp) {
            proportion_other = 1 - (by.hp / by.max_hp);
        }

        // get the difference between proportions and add it to the multiplier
        let proportion_difference = proportion_missing - proportion_other;
        
        let multiplier = proportion_missing * this.tension_gain_per_damage_multiplier_for_missing_hp;
        multiplier -= proportion_difference * this.tension_gain_per_damage_multiplier_for_hp_difference;
        
        let tension_to_add = this.tension_gain_per_damage * multiplier * amt;
        
        this.tension += tension_to_add;

        // do damage numbers
        if (make_damage_numbers && by instanceof Ball && amt > 0.15 && on.show_stats) {
            let size = 14;
            if (amt >= 8) {
                size = 16;
                if (amt >= 16) {
                    size = 18;
                    if (amt >= 32) {
                        size = 20;
                    }
                }
            }

            let part = null;
            if (on.id == by.id) {
                // self-damage
                part = new DamageNumberParticle(
                    on.position, 1, `✶ ${(-amt).toFixed(1)}`, on.get_current_desc_col(), on.velocity, this, size
                );
            } else {
                part = new DamageNumberParticle(
                    on.position, 1, (-amt).toFixed(1), on.get_current_desc_col(), on.velocity, this, size
                );
            }

            this.spawn_particle(part, on.position);
        }
    }

    register_hp_gain(by, on, amt) {
        if (!on.show_stats) {
            return; // dont care about adds
        }

        // do damage numbers
        // show all healing because it's rarer
        if (make_damage_numbers && by instanceof Ball && amt > 0.15) {
            let size = 14;
            if (amt >= 8) {
                size = 16;
                if (amt >= 16) {
                    size = 18;
                    if (amt >= 32) {
                        size = 20;
                    }
                }
            }

            let part = null;
            part = new DamageNumberParticle(
                on.position, 1, `❤ ${(amt).toFixed(1)}`, on.get_current_desc_col(), on.velocity, this, size
            );

            this.spawn_particle(part, on.position);
        }
    }

    register_rupture(by, on, amt) {
        this.add_combo_ailment(by, "rupture", amt);

        if (make_damage_numbers && by instanceof Ball && amt > 0.15 && on.show_stats) {
            let size = 14;
            if (amt >= 8) {
                size = 16;
                if (amt >= 16) {
                    size = 18;
                    if (amt >= 32) {
                        size = 20;
                    }
                }
            }

            let part = new DamageNumberParticle(
                on.position, 1, `${AILMENT_CHARS[0]} ${amt.toFixed(1)}`, on.get_current_desc_col(), on.velocity, this, size
            );

            this.spawn_particle(part, on.position);
        }
    }

    register_poison(by, on, amt, dur) {
        this.add_combo_ailment(by, "poison", amt);

        if (make_damage_numbers && by instanceof Ball && amt > 0.15 && dur > 0.15 && on.show_stats) {
            let size = 14;
            let final_amt = amt * dur;
            if (final_amt >= 8) {
                size = 16;
                if (final_amt >= 16) {
                    size = 18;
                    if (final_amt >= 32) {
                        size = 20;
                    }
                }
            }

            let part = new DamageNumberParticle(
                on.position, 1, `${AILMENT_CHARS[1]} ${amt.toFixed(1)} | ${dur.toFixed(1)}s`, on.get_current_desc_col(), on.velocity, this, size
            );

            this.spawn_particle(part, on.position);
        }
    }

    register_burn(by, on, amt) {
        this.add_combo_ailment(by, "burn", amt);

        if (make_damage_numbers && by instanceof Ball && amt > 0.15 && on.show_stats) {
            let size = 14;
            if (amt >= 1) {
                size = 16;
                if (amt >= 2) {
                    size = 18;
                    if (amt >= 4) {
                        size = 20;
                    }
                }
            }

            let part = new DamageNumberParticle(
                on.position, 1, `${AILMENT_CHARS[2]} ${Number(amt.toFixed(2))}`, on.get_current_desc_col(), on.velocity, this, size
            );

            this.spawn_particle(part, on.position);
        }
    }

    set_random_seed(seed) {
        this.random_seed = seed;
        this.random = get_seeded_randomiser(seed);
    }

    set_timer(timer) {
        let index = get_sorted_index_with_property(this.timers, timer.trigger_time, "trigger_time");

        this.timers.splice(index, 0, timer);
    }

    set_cutscene_timer(timer) {
        let index = get_sorted_index_with_property(this.cutscene_timers, timer.trigger_time, "trigger_time");

        this.cutscene_timers.splice(index, 0, timer);
    }

    in_bounds(pos) {
        return (
            pos.x >= 0 &&
            pos.x < this.size.x &&
            pos.y >= 0 &&
            pos.y < this.size.y)
    }

    in_bounds_with_radius(pos, radius) {
        return (
            (pos.x - radius) >= 0 &&
            (pos.x + radius) < this.size.x &&
            (pos.y - radius) >= 0 &&
            (pos.y + radius) < this.size.y)
    }

    remaining_players() {
        let balls_ids = this.balls.filter((t, i) => t.show_stats).map(ball => ball.player.id);
        let players = this.balls.filter((t, i) => t.show_stats).filter((t, i) => balls_ids.indexOf(t.player.id) === i).map(b => b.player);
        return players;
    }

    get_player_ball(player) {
        return this.balls.find(ball => ball.player.id === player.id);
    }

    get_all_player_balls(player) {
        return this.balls.filter(ball => ball.player.id === player.id);
    }

    spawn_particle(particle, position) {
        particle.set_pos(position);
        this.particles.push(particle);

        return particle;
    }

    spawn_projectile(projectile, position) {
        projectile.set_pos(position);
        this.projectiles.push(projectile);

        projectile.board = this;

        return projectile;
    }

    spawn_ball(ball, position) {
        ball.set_pos(position);
        this.balls.push(ball);

        ball.board = this;

        ball.late_setup();

        return ball;
    }

    spawn_object(object, position) {
        object.set_pos(position);
        this.objects.push(object);

        object.board = this;

        object.late_setup();

        return object;
    }

    remove_ball(ball) {
        this.balls.splice(
            this.balls.findIndex(b => b.id == ball.id), 1
        )
    }

    tension_step(time_delta) {
        this.tension -= this.tension_loss_from_parry_time * this.time_since_parry * time_delta;
        this.tension -= this.tension_loss_from_hit_time * this.time_since_hit * time_delta;
        
        let relevant_balls = this.balls.filter(ball => ball.show_stats);
        let total_ball_hp = relevant_balls.reduce((p, c) => {
            return p + c.hp
        }, 0); // only counting balls that matter
        this.tension -= total_ball_hp * this.tension_loss_from_total_hp * time_delta;

        let total_missing_hp = relevant_balls.reduce((p, c) => {
            return p + (c.max_hp - c.hp)
        }, 0); // only counting balls that matter
        this.tension += total_missing_hp * this.tension_gain_from_missing_hp * time_delta;

        this.time_since_parry += time_delta;
        this.time_since_hit += time_delta;
    }

    powerups_step(time_delta) {
        if (!this.powerups_enabled)
            return;

        this.powerups_timeout -= time_delta;
        if (this.powerups_timeout <= 0) {
            this.powerups_timeout = random_float(...this.powerups_frequency, this.random);
            this.powerups_last_delay = this.powerups_timeout;

            let powerup_proto = this.powerups_next;
            this.powerups_next = null;
            this.powerups_last_spawned = powerup_proto;

            let powerup = new powerup_proto(this, 512, 2/3);
            this.spawn_ball(powerup, new Vector2(this.size.x / 2, this.size.y + 1000));
        }

        if (!this.powerups_next) {
            let powerup_proto = null;
            while (!powerup_proto || powerup_proto.name == this.powerups_last_spawned?.name) {
                powerup_proto = weighted_seeded_random_from_arr(this.powerups_pool, this.random)[1];
            }

            this.powerups_next = powerup_proto;
        }
    }

    // if cutscenes=true, step only cutscene timers. else, step both cutscene and non-cutscene timers.
    timers_step(time_delta, cutscenes=false) {
        let timers_list = this.timers;
        let set_timer_fn = "set_timer";

        if (cutscenes) {
            timers_list = this.cutscene_timers;
            set_timer_fn = "set_cutscene_timer";
        } else {
            this.timers_step(time_delta, true);
        }

        timers_list.forEach(timer => timer.trigger_time -= time_delta);
        /*
        if (timers_list.length > 0) {
            console.log(`${timers_list.length} timers left`);
        }
        */
        while (timers_list[0]?.trigger_time <= 0) {
            // remove, then re-add if repeat
            let trigger = timers_list.shift();
            
            // console.log(`Triggering timer ID ${trigger.id}`);

            let result = trigger.func(this);

            if (trigger.repeat && result) {
                trigger.reset();
                this[set_timer_fn](trigger);
            }
        }
    }

    particles_step(time_delta, time_stop_active=false) {
        if (this.hitstop_time > 0) {
            time_delta *= Number.EPSILON;
        }

        this.particles.forEach(particle => {
            if (time_stop_active && particle.time_locked)
                return;

            particle.pass_time(time_delta / 1000);
            particle.pass_time_components(time_delta / 1000);
        });
        
        this.particles = this.particles.filter(particle => {
            // looping particles never hit the framecount bound so out-of-range frame is valid to check deletion
            return particle.lifetime < particle.duration && particle.cur_frame < particle.framecount;
        })
    }

    physics_step(time_delta) {
        this.stepped_physics = true;
        this.ultimate_global_cooldown -= time_delta;

        this.hitstop_time -= time_delta;
        if (this.hitstop_time > 0) {
            time_delta *= 0;
            return;
        }

        // then, apply gravity to balls
        // NOTE -- this is regenerated multiple times,
        // because the list of balls might change throughout
        // (e.g. due to ball weaponsteps).
        // so if you're editing this, make sure you replace all
        // assignments in the function
        let objs = ([...this.balls, ...this.objects]);

        objs.forEach(ball => {
            if (ball.skip_physics || !ball.affected_by_gravity)
                return;  // skip_physics balls should completely stop

            if (!ball.at_rest) {
                let time_delta_factor = 1;
                if (ball.hitstop > 0) {
                    time_delta_factor *= HITSTOP_DELTATIME_PENALTY;
                }

                ball.add_impulse(this.gravity.mul(time_delta * time_delta_factor).mul(ball.mass));
            }
        })

        // make the balls move
        objs.forEach(ball => {
            if (ball.skip_physics || !ball.moves)
                return;  // skip_physics balls should completely stop

            ball.physics_step(this, time_delta);
        })

        // make the projectiles move
        this.projectiles.forEach(projectile => {
            projectile.update_last_position();
            projectile.physics_step(time_delta);

            this.projectile_solid_lines.forEach(line => {
                let pos = projectile.collides_line(line)
                if (pos) {
                    projectile.collide_wall(pos);
                    // TODO -- need to disable hitscan projectiles for one physics tick,
                    // then enable them after we confirm it's been sliced by this function
                    // also cannibalise the code from hit detection to make the hitscan stop positions
                    // more accurate
                    // this can't be done until a balance update
                }
            })
        })

        // clean up any inactive / OOB ones
        this.projectiles = this.projectiles.filter(projectile => {
            if (!projectile.active ||
                (projectile instanceof HitscanProjectile && projectile.lifetime >= projectile.duration) ||
                projectile.position.x < this.projectile_delete_bounds[0] ||
                projectile.position.x > this.projectile_delete_bounds[1] ||
                projectile.position.y < this.projectile_delete_bounds[2] ||
                projectile.position.y > this.projectile_delete_bounds[3]
            ) {
                return false;
            }

            return true;
        })

        // any air drag?

        // check for all collisions. for each collision, calculate
        let collisions = [];
        let collisions_found = new Set();

        let sthis = this;
        
        // regenerate objs because something above may change it
        objs = ([...this.balls, ...this.objects]);

        objs.forEach(ball1 => {
            objs.forEach(ball2 => {
                if (ball1.skip_physics || ball2.skip_physics)
                    return;  // skip_physics balls should completely stop

                if (!ball1.collision || !ball2.collision) {
                    return;
                }

                if (ball1.ignore_ball_collisions || ball2.ignore_ball_collisions) {
                    return;
                }

                if (ball1.id == ball2.id) {
                    return;
                }

                if (ball1.collides(ball2)) {
                    let coll_id = ball1.id + "," + ball2.id;
                    let coll_id2 = ball2.id + "," + ball1.id;

                    if (!collisions_found.has(coll_id) && !collisions_found.has(coll_id2)) {
                        collisions.push({first: ball1, second: ball2});

                        collisions_found.add(coll_id);
                        collisions_found.add(coll_id2);
                    }
                }
            })
        })

        collisions.forEach(coll => {
            coll.first.resolve_collision(sthis, coll.second);

            coll.first.collide_ball(coll.second);
            coll.second.collide_ball(coll.first);

            if (thud_cooldown < 0) {
                play_thud();
                thud_cooldown += 0.3;
            }
        })

        // regenerate objs because something above may change it
        objs = ([...this.balls, ...this.objects]);

        // check wall and ground bounces
        objs.forEach(ball => {
            if (ball.skip_physics || ball.ignore_bounds_checking || !ball.collision)
                return;  // skip_physics balls should completely stop
            /*
            ball.check_ground_bounce(sthis);
            ball.check_ceiling_bounce(sthis);
            ball.check_sides_bounce(sthis);
            */
            sthis.lines.forEach(line => {
                if (ball.collides_line(line)) {
                    ball.resolve_line_collision(sthis, line);
                    
                    ball.collide_wall();
                    ball.dispatch_event("collide_wall", [line]);

                    if (thud_cooldown < 0) {
                        play_thud();
                        thud_cooldown += 0.3;
                    }
                }
            })
        })

        thud_cooldown -= time_delta;

        // regenerate objs because something above may change it
        objs = ([...this.balls, ...this.objects]);

        // force everything back in bounds
        objs.forEach(ball => {
            if (ball.skip_physics || ball.ignore_bounds_checking)
                return;  // skip_physics balls should completely stop

            ball.position.x = Math.max(ball.radius, Math.min(this.size.x - ball.radius, ball.position.x));
            ball.position.y = Math.max(ball.radius, Math.min(this.size.y - ball.radius, ball.position.y));
            ball.position.compat_round();
        });

        this.duration += time_delta;
        this.duration_plus_cutscenes += time_delta;
    }
}

class Ball {
    static id_inc = 0;

    constructor(board, mass, radius, colour, bounce_factor, friction_factor) {
        this.id = Ball.id_inc;
        Ball.id_inc++;
        
        /** @type {Board} */
        this.board = board;

        this.position = new Vector2(0, 0);
        this.mass = mass; // g
        this.radius = radius;  // m

        this.colour = colour;

        this.bounce_factor = bounce_factor ? bounce_factor : DEFAULT_BALL_RESTITUTION;  // [0.0, 1.0]
        this.friction_factor = friction_factor ? friction_factor : DEFAULT_BALL_FRICTION; // [0.0, 1.0]

        this.velocity = new Vector2(0, 0);  // m/s
        this.acceleration = new Vector2(0, 0);

        this.rest_counter = 0;
        this.at_rest = false;
        this.rest_threshold = PHYS_GRANULARITY * 64;

        this.last_pos = new Vector2(0, 0);

        this.skip_physics = false;
        this.collision = true;
        this.ignore_ball_collisions = false;
        this.affected_by_gravity = true;
        this.moves = true;
        this.ignore_normal_movement = false;

        this.spawned_index = -1;
    }

    set_pos(to) {
        this.position = to;
        this.position.compat_round();
        
        return this;
    }

    add_pos(by, ignore_rest) {
        this.set_pos(this.position.add(by));
    }

    disable_rest() {
        // this.at_rest = false;
        // this.rest_counter = 0;
    }

    add_impulse(force) {  // g-m/s
        // p=mv
        // dv = I/m
        this.add_velocity(force.div(this.mass));
    }

    set_velocity(vel) {
        this.velocity = vel;
        this.velocity.compat_round();
    }

    add_velocity(vel, ignore_rest) {
        this.set_velocity(this.velocity.add(vel));
    }

    physics_step(time_delta) {
        this.add_pos(this.velocity.mul(time_delta), true);

        this.last_pos = this.position;
    }

    collides_line(line) {
        return point_collides_line(this.position, this.radius, line);
    }

    resolve_line_collision(board, line) {
        // console.log("collided");

        // https://stackoverflow.com/questions/573084/how-to-calculate-bounce-angle
        // need the surface normal vector of the line. then, split the velocity into parallel and perpendicular components
        let normal_vec = new Vector2(line.a, line.b).normalize();

        // u is perpendicular to the line (so is the part we reverse, affected by restitution), w is parallel (affected by friction)
        let u = normal_vec.mul(this.velocity.dot(normal_vec))
        let w = this.velocity.sub(u);

        let new_velocity = u.mul(-this.bounce_factor).add(w.mul(this.friction_factor));

        /*
        // need to get the incidence angle, then it's just year 11 mechanics
        // incidence angle should just be the direction of motion; we then rotate that angle around the line's angle
        // (angle mod is 180-line_angle, direction of mod is based on whether the angle of approach is > 180 (-1) or not (1))
        let incidence_angle = this.velocity.angle();

        let line_vector = new Vector2(line.b, line.a); // y=mx; x=1; y=m
        let line_angle = line_vector.angle();

        let angle_mod = Math.PI - line_angle;
        let angle_mod_sign = line_vector.angle_between(this.velocity) < Math.PI ? -1 : 1;

        let result_angle = incidence_angle + (angle_mod * angle_mod_sign);

        // console.log(line_vector, incidence_angle / Math.PI * 180, line_angle / Math.PI * 180, angle_mod / Math.PI * 180);
        // console.log(`incidence: ${incidence_angle / Math.PI * 180}  rebound: ${result_angle / Math.PI * 180}`);
        */

        // roll back position to the point at which it would intersect the line
        let a = line.a;
        let b = line.b;
        let c = line.c;
        let distance = Math.abs(this.position.x * a + this.position.y * b + c) / Math.sqrt(a*a + b*b);

        let rollback_distance = this.radius - distance;

        // console.log("original pos", this.position);

        this.add_pos(this.velocity.normalize().mul(-rollback_distance));

        if (board.attempt_energy_conservation) {
            let nrg = board.calculate_system_energy();
            let prop = 1 - (nrg / board.starting_system_energy);
            if (prop > 0) {
                new_velocity = new_velocity.mul(
                    1 + (prop * board.energy_conservation_aggression)
                );
            }
        }

        // update velocity
        this.set_velocity(new_velocity);

        // console.log("rollback pos", this.position);

        // add the rollback amount with the new velocity (this essentially simulates the time between steps if we're catching up with an object "stuck" in a line)
        // this.add_pos(this.velocity.mul(-rollback_distance));

        // console.log("final pos", this.position);

        // let distance_after_rollback = Math.abs(this.position.x * a + this.position.y * b + c) / Math.sqrt(a*a + b*b);
        // console.log(`distance before rollback: ${distance} | after rollback: ${distance_after_rollback}`);
        // console.log("velocity:", this.velocity);
    }

    collides(other) {
        let radius_sum = this.radius + other.radius;
        let radius_sum_sqr = compat_pow(radius_sum, 2);

        return other.position.sqr_distance(this.position) <= radius_sum_sqr;
    }

    resolve_collision(board, other, apply_push=true) {
        // need to push the balls apart after a collision
        let delta = this.position.sub(other.position);
        let dlen = delta.magnitude();

        if (dlen == 0) {
            this.add_pos(new Vector2((this.board.random() * 0.0001) - 0.00005, (this.board.random() * 0.0001) - 0.00005))
            return;
        }

        let mtd = delta.mul(
            ((this.radius + other.radius) - dlen) / dlen
        );

        let mtd_normalized = mtd.normalize();

        // get the inverse masses
        let inverse_mass_this = 1 / this.mass;
        let inverse_mass_other = 1 / other.mass;
        let inverse_mass_sum = inverse_mass_this + inverse_mass_other;

        // push/pull apart based on mass so that they're "rolled back" to the collision position
        if (apply_push) {
            this.set_pos(this.position.add(mtd.mul(inverse_mass_this / inverse_mass_sum)));
            other.set_pos(other.position.sub(mtd.mul(inverse_mass_other / inverse_mass_sum)));
        }

        // find the impact speed
        let impact_vector = this.velocity.sub(other.velocity);
        let vn = impact_vector.dot(mtd_normalized);

        if (vn > 0) {
            // intersecting but moving away from each other already, so don't need to do anything
            return;
        }

        // calculate impulse
        let impulse_magnitude_this = (-(1 + this.bounce_factor) * vn) / inverse_mass_sum;
        let impulse_magnitude_other = ((1 + other.bounce_factor) * vn) / inverse_mass_sum;

        let impulse_this = mtd_normalized.mul(impulse_magnitude_this);
        let impulse_other = mtd_normalized.mul(impulse_magnitude_other);

        if (board.attempt_energy_conservation) {
            let nrg = board.calculate_system_energy();
            let prop = 1 - (nrg / board.starting_system_energy);
            if (prop > 0) {
                impulse_this = impulse_this.mul(1 + (this.mass * prop * board.energy_conservation_aggression * 0.5));
                impulse_other = impulse_other.mul(1 + (this.mass * prop * board.energy_conservation_aggression * 0.5));
            }
        }

        // apply change to momentum
        this.add_impulse(impulse_this);
        other.add_impulse(impulse_other);

        if (this.jiggling_enabled()) {
            this.add_jiggle_force(
                impulse_this.magnitude() * this.jiggle_ball_force_mult,
                impulse_this.angle() - deg2rad(90)
            );
        }

        if (other.jiggling_enabled()) {
            other.add_jiggle_force(
                impulse_other.magnitude() * other.jiggle_ball_force_mult,
                impulse_other.angle() - deg2rad(90)
            );
        }
    }
}

function get_canvases() {
    layer_names.forEach(layer => {
        let c = document.getElementById("game-canvas-" + layer);

        layers[layer] = {
            canvas: c,
            ctx: c.getContext("2d")
        }
    });

    aux_canvas = document.querySelector("#aux-canvas-1");
    aux_canvas_ctx = aux_canvas.getContext("2d");
}

function handle_resize(event) {
    // 8 for topbar, 16 for bottombar, 8 for top span item
    let canvas_smallest = Math.min(vh(100 - 8 - 8 - 16, true), vw(100) - 128);

    // size on a 1920x1080p monitor on chrome because my
    // personal experience is more important than all of yalls.
    // i would apologise but im not sorry
    canvas_base_size = 625;

    const DPR = window.devicePixelRatio ?? 1;

    canvas_height = canvas_base_size;
    canvas_width = canvas_base_size;

    Object.keys(layers).forEach(k => {
        let canvas = layers[k].canvas;
        let ctx = layers[k].ctx;

        canvas.style.width = canvas_smallest + "px";
        canvas.style.height = canvas_smallest + "px";
    
        // might work, might not
        if (false) {
            ctx.canvas.width = canvas_width * DPR;
            ctx.canvas.height = canvas_height * DPR;
            ctx.scale(DPR, DPR);
        } else {
            ctx.canvas.width = canvas_width;
            ctx.canvas.height = canvas_height;
        }

        ctx.imageSmoothingEnabled = false;
    
        if (vw(100) % 1 == 0) {
            canvas.style.marginLeft = "0px";
        } else {
            canvas.style.marginLeft = "0.5px";
        }

        // canvas.style.left = Math.round((vw(100) - canvas_width) / 2) + "px";
        // canvas.style.top = (64 + Math.round((vh(100) - canvas_height) / 2)) + "px";
    
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    
        var rect = canvas.getBoundingClientRect();
        canvas_x = rect.x;
        canvas_y = rect.y;
    })

    document.querySelectorAll(".behind-canvases").forEach(elem => { if (!elem.classList.contains("popup")) { elem.style.width = canvas_smallest + "px" } else { elem.style.setProperty("--siz", canvas_smallest + "px") } });
    document.querySelectorAll(".behind-canvases").forEach(elem => { if (!elem.classList.contains("popup")) { elem.style.height = canvas_smallest + "px" } else { elem.style.setProperty("--siz", canvas_smallest + "px") } });

    document.querySelector(".everything-subcontainer").style.height = canvas_smallest + "px";

    layers.bg3.ctx.fillStyle = game_normal_col;
    layers.bg3.ctx.fillRect(0, 0, canvas_width, canvas_height);

    render_watermark();

    // show the big scary blocker screen if viewport is bad
    if (true || is_valid_viewport()) {
        document.querySelector("#desktop_mode_prompt").classList.add("nodisplay");
    } else {
        document.querySelector("#desktop_mode_prompt").classList.remove("nodisplay");
    }

    if (alternate_stats_rendering_mode) {
        aux_canvas.style.height = "256px";
        aux_canvas.style.width = "516px";
        aux_canvas.height = 256;
        aux_canvas.width = 516;

        aux_canvas.style.display = "";
    }

    bg_changed = true;
    need_stwp_recache = true;

    //get_wtsp_stwp();

    // layers.bg2.ctx.drawImage(
    //     document.getElementById("map-clean"), 0, 0, canvas_width, canvas_height
    // )
}

function play_thud() {
    let audname = "thud";
    if (AERO_LIGHTING_CONFIG == AERO_LIGHTING_CONFIGS.JELLY) {
        audname = "thud_jelly";
    }

    play_audio(audname);
}

function render_powerup_info(board) {
    // Piggybacks on combo display, so don't clear ui4 here
    if (!show_combo_info) {
        layers.ui4.ctx.clearRect(0, 0, canvas_width, canvas_height);
    }

    if (ball_bonuses_display_level == BALL_STATS_DISPLAY_LEVELS.NONE) {
        return;
    }

    let last_powerup = board.powerups_last_spawned;

    let yoffset = 0;
    if (AERO_BACKGROUND == AERO_BACKGROUNDS.PARALLAX_GRID && local && show_playingaround_warning) {
        yoffset += 48;
    }

    write_pp_bordered_text(
        layers.ui4.ctx,
        `Last bonus:`,
        20, 32 + yoffset,
        "white",
        CANVAS_FONTS, 20, false, 2, "black"
    );

    let col = last_powerup?.burst_line_col?.lerp(Colour.white, 0.5).css() ?? "#888";
    let subcol = last_powerup?.burst_line_col?.css() ?? "#555";

    write_pp_bordered_text(
        layers.ui4.ctx,
        `${last_powerup?.title ?? "None"}`,
        20, 32 + yoffset + 22,
        col,
        CANVAS_FONTS, 16, false, 2, "black"
    );

    write_pp_bordered_text(
        layers.ui4.ctx,
        `${last_powerup?.desc ?? "-"}`,
        20, 32 + yoffset + 20 + 20,
        subcol,
        CANVAS_FONTS, 12, false, 2, "black"
    );

    write_pp_bordered_text(
        layers.ui4.ctx,
        `Next: ${(board.powerups_timeout.toFixed(1) + "s").padEnd(5)} [${"=".repeat(Math.ceil(24 * board.powerups_timeout / board.powerups_last_delay)).padEnd(24)}]`,
        20, 32 + yoffset + 20 + 20 + 32,
        "#ccc",
        CANVAS_FONTS, 12, false, 2, "black"
    );

    if (board.powerups_next) {
        write_pp_bordered_text(
            layers.ui4.ctx,
            `${board.powerups_next.title}`,
            20, 32 + yoffset + 20 + 20 + 32 + 16,
            board.powerups_next.burst_line_col.css(),
            CANVAS_FONTS, 12, false, 2, "black"
        );
    }
}

/**
 * 
 * @param {Board} board 
 */
function render_combo_info(board) {
    if (!show_combo_info)
        return;

    layers.ui4.ctx.clearRect(0, 0, canvas_width, canvas_height);

    // Location of combo visualiser is the display order L/R/L/R
    // Ignore non-show_stats balls

    let combo_balls = board.balls.filter(b => b.show_stats).map(b => {
        return [
            b,
            board.combos[b.id],
        ]
    }).sort(b => b.spawned_index);

    let yper = 128;
    if (center_combo_hitcount) {
        yper += 32;
    }

    let yoffset = 96;
    if (AERO_BACKGROUND == AERO_BACKGROUNDS.PARALLAX_GRID && local && show_playingaround_warning) {
        yoffset += 48;
    }

    if (board.powerups_enabled) {
        yoffset += 128;
    }

    let pixelfont = pixelate_combo_counter;
    let font = CANVAS_FONTS;
    if (pixelfont) {
        font = "fixedsys, " + CANVAS_FONTS;;
        yoffset -= 16;
    }

    combo_balls.forEach(bd => {
        let ball = bd[0];
        let combo_data = bd[1];
        if (!combo_data)
            return;

        if (board.duration > combo_data.last_hit + COMBO_TIMEOUT)
            return;

        let x = ball.spawned_index % 2;
        let y = Math.floor(ball.spawned_index / 2);

        let ypos = yoffset + (y * yper);

        // If start_time < COMBO_LERP_IN_TIME, lerp from outside to in
        // If last_hit > COMBO_TIMEOUT - COMBO_LERP_OUT_TIME, lerp from inside to out
        let xbase = x == 0 ? 0 : canvas_width;
        let xoff = 80;

        let lerp_amt = 1;
        let time_since_hit = board.duration - combo_data.last_hit;
        let time_since_real_hit = board.duration - combo_data.last_real_hit;
        let time_since_start = board.duration - combo_data.start_time;
        if (time_since_start < COMBO_LERP_IN_TIME) {
            lerp_amt = time_since_start / COMBO_LERP_IN_TIME;
        } else if (time_since_hit > COMBO_STARTOUT_TIME) {
            let timeleft = time_since_hit - COMBO_STARTOUT_TIME;
            lerp_amt = 1 - (timeleft / COMBO_LERP_OUT_TIME);
        }

        let xpos = xbase + ((xoff * (x == 0 ? 1 : -1)) * lerp_amt);

        let hits_size = 96;
        let original_hits_size = hits_size;

        let sizemul_factor = 1 - (Math.min(time_since_real_hit, COMBO_HITCOUNT_PULSE_TIME) / COMBO_HITCOUNT_PULSE_TIME); 
        hits_size_mul = 1 + (COMBO_HITCOUNT_PULSE_SIZE * Math.pow(sizemul_factor, 2));
        hits_size *= hits_size_mul;

        let original_alpha = layers.ui4.ctx.globalAlpha;
        layers.ui4.ctx.globalAlpha = lerp_amt;

        /*

        Combo levels:
        0 - nothing
        1 - flash white on the moment of hit (all levels have this effect)
        2 - lerp bordercol to closer to ball colour
        3 - "HITS" shakes
        4 - "HITS" shakes more
        5 - "HITS" waves up and down instead of shaking
        6 - rainbow colour

        */

        let basecol = ball.get_current_desc_col();
        let bordercol = ball.get_current_border_col();

        let time_since_tier_up = board.duration - combo_data.last_tier_up;

        let additional_off = center_combo_hitcount ? 32 : 0;

        if (combo_data.tier >= 2) {
            bordercol = bordercol.lerp(basecol, 0.35);
        }

        if (combo_data.tier >= 6) {
            let hsv_basecol = rgbToHsv(basecol.r, basecol.g, basecol.b);
            let newcol = new Colour(...hsvToRgb(
                (hsv_basecol[0] + (board.duration * 0.5)) % 256,
                hsv_basecol[1], hsv_basecol[2]
            ));

            basecol = newcol;

            ypos += (Math.sin((board.duration * 2) + ball.spawned_index) * 10)
        }

        if (combo_data.tier > 0 && combo_data.tier < 6) {
            basecol = basecol.lerp(Colour.white, 1 * (1 - (Math.min(time_since_tier_up, 1.25) / 1.25)));
            bordercol = bordercol.lerp(Colour.white, 0.8 * (1 - (Math.min(time_since_tier_up, 1.25) / 1.25)));
        }

        write_pp_bordered_text(
            layers.ui4.ctx, `${combo_data.hits}`,
            xpos, ypos + (original_hits_size * hits_size_mul * 0.25), basecol.css(),
            font, hits_size, center_combo_hitcount, 2,
            bordercol.css(), null, false,
            x == 1
        );

        if (combo_data.tier >= 3) {
            let t = Math.floor(board.duration * 30);
            let rand = get_seeded_randomiser(`${ball.spawned_index}:${t}`);
            
            let st = combo_data.hits == 1 ? "hit" : "hits";
            let sx = 12 * st.length * 0.5;
            for (let i=0; i<st.length; i++) {
                let off = random_on_circle(random_float(0, combo_data.tier >= 4 ? 3 : 2, rand), rand);
                if (combo_data.tier >= 5) {
                    off = new Vector2(
                        0, -4 + (Math.sin((board.duration * 3) + ball.spawned_index + i) * 5)
                    );
                }

                write_pp_bordered_text(
                    layers.ui4.ctx, st[i],
                    xpos - sx + ((i+0.5) * 12) + off.x, ypos + 16 + additional_off + off.y, basecol.css(),
                    font, 24, true, 3,
                    bordercol.css(),
                );
            }
        } else {
            write_pp_bordered_text(
                layers.ui4.ctx, combo_data.hits == 1 ? "hit" : "hits",
                xpos, ypos + 16 + additional_off, basecol.css(),
                font, 24, true, 2,
                bordercol.css(),
            );
        }

        let hit_timeleft = COMBO_TIMEOUT - time_since_hit;
        let barsize = 24;
        let solidbars = Math.floor((barsize * hit_timeleft) / COMBO_TIMEOUT);
        let emptybars = barsize - solidbars;
        let text = "";
        if (x == 1)
            text = `${" ".repeat(emptybars)}${"█".repeat(solidbars)}`;
        else
            text = `${"█".repeat(solidbars)}${" ".repeat(emptybars)}`;

        if (center_combo_hitcount) {
            text = "█".repeat(solidbars);
        }

        write_pp_bordered_text(
            layers.ui4.ctx, text,
            xpos - (-(center_combo_hitcount ? 0 : 4) * (x == 0 ? 1 : -1)), ypos + 32 + additional_off, basecol.css(),
            font, 8, true, 2,
            bordercol.css()
        );

        write_pp_bordered_text(
            layers.ui4.ctx, `✷ ${combo_data.damage.toFixed(0)}`,
            xpos, ypos + 48 + additional_off, basecol.css(),
            font, 16, true, 1,
            bordercol.css(),
        );

        for (let i=0; i<3; i++) {
            let key = ["rupture", "poison", "burn"][i];
            let amt = combo_data.ailment[key] ?? 0;
            if (!(amt > 0))
                continue;

            let ailment_xoff = 44 * (i - 1);
        
            write_pp_bordered_text(
                layers.ui4.ctx, `${AILMENT_CHARS[i]} ${amt.toFixed(1)}`,
                xpos + ailment_xoff, ypos + 64 + additional_off, basecol.css(),
                font, 12, true, 1,
                bordercol.css(),
            );
        }

        // for (let i=0; i<4; i++) {
        //     let hits_xoff = 0;
        //     let hits_yoff = -20 * (i - 1);

        //     write_pp_bordered_text(
        //         layers.ui4.ctx, "STIH"[i],
        //         xpos + hits_xoff, ypos + hits_yoff, ball.get_current_desc_col().css(),
        //         font, 20, true, 2,
        //         bordercol.css(),
        //     );
        // }

        layers.ui4.ctx.globalAlpha = original_alpha;
    })
}

function render_watermark() {
    layers.front.ctx.clearRect(0, 0, canvas_width, canvas_height);

    if (hide_watermark)
        return;

    if (new_year) {
        layers.front.ctx.globalAlpha = Math.max(0, 0.66 - ((board?.duration ?? 0) * 2));
        write_text(
            layers.front.ctx,
            `HAPPY NEW YEAR 2026 !!`,
            canvas_width / 2, canvas_height / 2,
            "#d8f", CANVAS_FONTS, 48, true
        )
    }
    
    layers.front.ctx.globalAlpha = 0.66;
    write_pp_bordered_text(
        layers.front.ctx,
        `available for free at ${BASE_URL} :)`,
        20, canvas_height - 20 - 20,
        "white", CANVAS_FONTS, 20, false, 2, "black"
    );
    write_pp_bordered_text(
        layers.front.ctx,
        `also now on discord! join at ${BASE_URL}/discord`,
        20, canvas_height - 20,
        "#8df", CANVAS_FONTS, 16, false, 2, "black"
    )
    layers.front.ctx.globalAlpha = 1;
}

function render_just_playing_around_warning() {
    write_pp_bordered_text(
        layers.front.ctx,
        `let me know what you think about this theme!`,
        20, 40,
        "white", CANVAS_FONTS, 20, false, 2, "black"
    );
}

function render_mysterious_powers(board) {
    layers.ui1.ctx.clearRect(0, canvas_height - 200, canvas_width, 200);

    layers.ui1.ctx.globalAlpha = 1;
    write_text(
        layers.ui1.ctx,
        `Mysterious powers are enabled.`,
        20, canvas_height - 20 - 30 - 20 - 20 - 20,
        "#98f", CANVAS_FONTS, 16
    );

    write_text(
        layers.ui1.ctx,
        `Activate a power by clicking. Arrow keys to switch powers and change strength.`,
        20, canvas_height - 20 - 30 - 20 - 20,
        "#98f", CANVAS_FONTS, 14
    );

    let m_data = MYSTERIOUS_POWER_INFO[current_mysterious_power.name];

    write_text(
        layers.ui1.ctx,
        `>> ${m_data.name.padEnd(16)} | Power: ${current_mysterious_power.power.toFixed(0).padEnd(3)} | ${m_data.desc_fn(board, current_mysterious_power.power)}`,
        20, canvas_height - 20 - 30 - 20,
        "#dcf", CANVAS_FONTS, 16
    );
    layers.ui1.ctx.globalAlpha = 1;

    let part = new AilmentParticle(game_position, 0, 1.5, entity_sprites.get("point"), 0.3);
    board.spawn_particle(part, game_position);
}

function render_diagnostics(board) {
    layers.debug_front.ctx.clearRect(0, 0, canvas_width, canvas_height);

    let avg_frame_time = last_frame_times.reduce((a, b) => a + b, 0) / last_frame_times.length;
    let fps = 1000/avg_frame_time;

    let offset = board?.powerups_enabled ? 144 : 0;

    write_text(
        layers.debug_front.ctx, `fps: ${Math.round(fps)}`, 10, offset + 16, "#fff", CANVAS_FONTS, 9
    )

    let frame_times_raw = [render_durations, calc_durations, wait_durations].map(arr => {
        return (Math.round(100 * (arr.reduce((a,b) => a+b, 0) / (arr.length+Number.EPSILON))) / 100);
    })

    let frame_time_splits = frame_times_raw.map(t => {
        return t.toString().padEnd(6);
    })

    write_text(
        layers.debug_front.ctx, `frame spread:`, 10, offset + 28, "#fff", CANVAS_FONTS, 9
    )

    let total_bar_length = 48;
    let total_time = frame_times_raw[0] + frame_times_raw[1] + frame_times_raw[2]
    let bars = [
        Math.max(0, Math.ceil(total_bar_length * (frame_times_raw[0] / total_time))),
        Math.max(0, Math.ceil(total_bar_length * (frame_times_raw[1] / total_time))),
        Math.max(0, Math.ceil(total_bar_length * (frame_times_raw[2] / total_time)))
    ]

    write_text(
        layers.debug_front.ctx, frame_time_splits[0] + "draw" + " " + "#".repeat(bars[0]), 10, offset + 28+12, "#0f0", CANVAS_FONTS, 9
    )

    write_text(
        layers.debug_front.ctx, frame_time_splits[1] + "calc" + " " + "#".repeat(bars[1]), 10, offset + 28+12+12, "#f00", CANVAS_FONTS, 9
    )

    write_text(
        layers.debug_front.ctx, frame_time_splits[2] + "wait" + " " + "#".repeat(bars[2]), 10, offset + 28+12+12+12, "#666", CANVAS_FONTS, 9
    )

    if (!board)
        return;

    let nrg = board.calculate_system_energy();
    let snrg = board.starting_system_energy;
    write_text(
        layers.debug_front.ctx, `system energy | ${Math.round(nrg)} | ${Math.round(snrg)}`, 10, offset + 28+12+12+12+24, "white", CANVAS_FONTS, 9
    )
    write_text(
        layers.debug_front.ctx, `[${("#".repeat(Math.min(64, Math.round(64 * nrg/snrg)))).padEnd(64)}]`, 10, offset + 28+12+12+12+24+12, "white", CANVAS_FONTS, 9
    )

    let board_d_y = offset + 28+12+12+12+24+12+24;

    board.balls.forEach((ball, index) => {
        let t = board_d_y + (36 * index);
        write_text(
            layers.debug_front.ctx, `ball ${index} invuln | ` + "#".repeat(Math.max(0, Math.floor(Math.min(128, ball.invuln_duration * 200)))), 10, t, ball.invuln_duration > 0 ? ball.get_current_desc_col().css() : "gray", CANVAS_FONTS, 9
        )

        write_text(
            layers.debug_front.ctx, `      hitstop | ` + "#".repeat(Math.max(0, Math.floor(Math.min(128, ball.hitstop * 200)))), 10, t + 12, ball.hitstop > 0 ? ball.get_current_desc_col().css() : "gray", CANVAS_FONTS, 9
        )
    });
}

function render_victory(board, time_until_end) {
    if (!render_victory_enabled) {
        return;
    }

    layers.ui1.ctx.clearRect(0, 0, canvas_width, canvas_height-200);

    let ctx = layers.ui1.ctx;

    let t = (5000 - time_until_end) / 1000;
    let rps = board.remaining_players();
    let b = null;
    if (rps.length >= 1) {
        bs = board.get_all_player_balls(rps[0]).filter(ball => ball.show_stats);
        b = bs[0];
    }

    if (!b) {
        // draw
        if (t > 0.5) {
            write_pp_bordered_text(ctx, "DRAW", canvas_width/2, 256, "white", CANVAS_FONTS, 128, true, 2, "black");
        }
    } else {
        if (t > 0.5) {
            write_pp_bordered_text(ctx, "VICTORY", canvas_width/2, 256, "white", CANVAS_FONTS, 128, true, 2, "black");
        }

        if (t > 0.75) {
            if (b instanceof HandBall) {
                // special stupid behaviour for this thing in specific
                if (!board.played_whipcrack) {
                    b.skip_physics = true;
                    b.weapon_data = [];

                    let part_pos = b.position.add(new Vector2(
                        b.radius * 1,
                        b.radius * 0.9
                    ));

                    let part = new Particle(part_pos, 0, 1, entity_sprites.get("FLIPS_YOU_OFF"), 0, 100);
                    board.spawn_particle(part, part_pos);

                    play_audio("whipcrack");
                    board.played_whipcrack = true;
                }
            }

            write_pp_bordered_text(ctx, `${b.name}${bs.length > 1 ? ` +${bs.length-1}`: ""}`, canvas_width/2, 256 + 72, b.get_current_col().css(), CANVAS_FONTS, 72, true, 2, "black");
        }

        if (t > 1) {
            let quote = b.quote.split("\n");
            quote.forEach((q, i) => {
                write_pp_bordered_text(
                    ctx, (i == 0 ? "\"" : "") + q + (i >= quote.length-1 ? "\"" : ""),
                    canvas_width/2, 256 + 72 + 36 + (16 * i),
                    b.get_current_desc_col().css(), CANVAS_FONTS, 16, true, 2, "black"
                )
            });
        }
    }
}

function render_game(board, time_delta, collision_boxes=false, velocity_lines=false, background_tint=null) {
    layers.fg1.ctx.clearRect(0, 0, canvas_width, canvas_height);
    layers.fg3.ctx.clearRect(0, 0, canvas_width, canvas_height);

    layers.text_main.ctx.clearRect(0, 0, canvas_width, canvas_height);

    layers.bg1.ctx.clearRect(0, 0, canvas_width, canvas_height);
    layers.bg2.ctx.clearRect(0, 0, canvas_width, canvas_height);
    if (bg_changed) {
        bg_changed = false;
        layers.bg3.ctx.fillStyle = "black";
        layers.bg3.ctx.fillRect(0, 0, canvas_width, canvas_height);

        if (AERO_BACKGROUND != AERO_BACKGROUNDS.NONE) {
            if (/* AERO_BACKGROUND == AERO_BACKGROUNDS.RENDERED */ false) {
                // Sent to hell (GONE)
                let imagedata = layers.bg3.ctx.getImageData(0, 0, canvas_width, canvas_height);

                let floor_col = new Colour(96, 96, 96, 255);
                let wall_col = new Colour(60, 60, 60, 255);
                let ceiling_col = new Colour(90, 90, 90, 255);
                let back_col = new Colour(72, 72, 72, 255);

                let tint_to = game_normal_col;
                if (background_tint) {
                    tint_to = background_tint;
                }

                floor_col = floor_col.lerp(tint_to, 0.5);
                wall_col = wall_col.lerp(tint_to, 0.5);
                ceiling_col = ceiling_col.lerp(tint_to, 0.5);
                back_col = back_col.lerp(tint_to, 0.5);

                let back_size = canvas_width / 5;
                let back_size_mults = [1, 1];

                let center = canvas_width / 2;

                for (let x=0; x<canvas_width; x++) {
                    for (let y=0; y<canvas_height; y++) {
                        let xt = x - center;
                        let yt = y - center;
                        let vs = [Math.abs(xt) * back_size_mults[0], Math.abs(yt) * back_size_mults[1]];

                        xt *= back_size_mults[0];
                        yt *= back_size_mults[1];

                        let col = back_col;
                        if (vs[0] > back_size || vs[1] > back_size) {
                            // if abs(y) > abs(x), floor or ceiling, else wall
                            if (Math.abs(yt) > Math.abs(xt)) {
                                if (yt > 0) {
                                    col = floor_col;
                                } else {
                                    col = ceiling_col;
                                }
                            } else {
                                col = wall_col;
                            }
                        }

                        let idx = ((y * canvas_height) + x) * 4;
                        for (let c=0; c<4; c++) {
                            imagedata.data[idx+c] = col.data[c];
                        }
                    }
                }

                layers.bg3.ctx.putImageData(imagedata, 0, 0);
            } else if (AERO_BACKGROUND == AERO_BACKGROUNDS.VISTA) {
                let spos = scaling.wtsp(new Vector2(4096, 4096))

                write_rotated_image(
                    layers.bg3.canvas, layers.bg3.ctx,
                    spos.x, spos.y, entity_sprites.get("vista")[0],
                    canvas_width * zoom_level, canvas_height * zoom_level, 0
                )
            } else if (AERO_BACKGROUND == AERO_BACKGROUNDS.MACINTOSH) {
                let spos = scaling.wtsp(new Vector2(4096, 4096));

                write_rotated_image(
                    layers.bg3.canvas, layers.bg3.ctx,
                    spos.x, spos.y,
                    entity_sprites.get("macintosh2")[0],
                    canvas_width * zoom_level, canvas_height * zoom_level, 0
                )
            } else if (AERO_BACKGROUND == AERO_BACKGROUNDS.ALIEN_PLANET) {
                let spos = scaling.wtsp(new Vector2(4096, 4096));

                write_rotated_image(
                    layers.bg3.canvas, layers.bg3.ctx,
                    spos.x, spos.y,
                    entity_sprites.get("jellybg")[0],
                    canvas_width * zoom_level, canvas_height * zoom_level, 0
                )
            } else if (AERO_BACKGROUND == AERO_BACKGROUNDS.PARALLAX_GRID) {
                if (background_tint) {
                    layers.bg3.ctx.fillStyle = background_tint.lerp(Colour.cyan, 0.01).css();
                    layers.bg3.ctx.fillRect(0, 0, canvas_width, canvas_height);
                } else {
                    layers.bg3.ctx.fillStyle = game_normal_col.lerp(Colour.cyan, 0.01).css();
                    layers.bg3.ctx.fillRect(0, 0, canvas_width, canvas_height);
                }

                let grids = 2;
                for (let i=grids-1; i>=0; i--) {
                    let grid_pos = render_data[`grid${i}`] ?? Vector2.zero;
                    let grid_velocity = render_data[`grid${i}velocity`] ?? [
                        new Vector2(-40, -40),
                        new Vector2(16, 20),
                        new Vector2(1, 1),
                    ][i];
                    let grid_colour = [Colour.green.lerp(Colour.black, 0.7), Colour.green.lerp(Colour.cyan, 0.5).lerp(Colour.black, 0.85), Colour.white][i];
                    let grid_freq = 128 + (i * 16)
                    let grid_size = 2;

                    // grid is real simple. it's got a colour and a frequency
                    // start at the lowest x value, increment by freq until > canvas size
                    // then repeat for y
                    /** @type {CanvasRenderingContext2D} */
                    let ctx = layers.bg3.ctx;

                    ctx.lineWidth = grid_size;
                    ctx.strokeStyle = grid_colour.css();

                    ctx.beginPath();

                    let posx = grid_pos.x - canvas_width;
                    while (posx < canvas_width) {
                        ctx.moveTo(posx, 0);
                        ctx.lineTo(posx, canvas_height);

                        posx += grid_freq;
                    }

                    let posy = grid_pos.y - canvas_width;
                    while (posy < canvas_width) {
                        ctx.moveTo(0, posy);
                        ctx.lineTo(canvas_width, posy);

                        posy += grid_freq;
                    }

                    ctx.stroke();
                    ctx.closePath();

                    render_data[`grid${i}`] = new Vector2(
                        (grid_pos.x + (grid_velocity.x * (time_delta / (1000 * 2)))) % grid_freq,
                        (grid_pos.y + (grid_velocity.y * (time_delta / (1000 * 2)))) % grid_freq,
                    );
                }

                bg_changed = true;
            }
        } else {
            if (background_tint) {
                layers.bg3.ctx.fillStyle = background_tint.css();
                layers.bg3.ctx.fillRect(0, 0, canvas_width, canvas_height);
            } else {
                layers.bg3.ctx.fillStyle = game_normal_col.css();
                layers.bg3.ctx.fillRect(0, 0, canvas_width, canvas_height);
            }
        }
    }

    if (true) {
        layers.debug_back.ctx.clearRect(0, 0, canvas_width, canvas_height);
    }

    let layer = layers.fg2;
    if (BALL_RENDERING_METHOD != BALL_RENDERING_METHODS.VECTOR) {
        // layer = layers.fg2_raster;
        // layer.ctx.clearRect(0, 0, canvas_width, canvas_height);
    }

    layers.fg2.ctx.clearRect(0, 0, canvas_width, canvas_height);

    let layer_normal = layers.fg2;

    let ctx = layer.ctx;
    let ctx_normal = layers.fg2.ctx;

    // keep?
    let w = 25 * scaling.screen_scaling_factor;

    // test code
    /*
    if (true) {
        let cl = layers.debug_front;
        let canvas = cl.canvas;
        let ctx = cl.ctx;

        let id = ctx.getImageData(0, 0, canvas_width, canvas_height);

        for (let x=0; x<canvas_width; x++) {
            for (let y=0; y<canvas_height; y++) {
                let idx = ((y * canvas_height) + x) * 4;
                let pos = stwp(new Vector2(x, y));

                let lowest_dist = board.projectiles.reduce((p, proj) => {
                    let dist = proj.position.sqr_distance(pos);
                    if (dist < p[1]) {
                        return [proj, dist];
                    }

                    return p;
                }, [null, Number.POSITIVE_INFINITY]);

                let r = 256;
                
                let col = new Colour(0, 0, 0, 0);

                if (lowest_dist[0] && lowest_dist[1] <= (r*r)) {
                    let real_dist = Math.sqrt(lowest_dist[1]) / r;

                    // let's say col is cyan at 0-0.9, blended at 0.9-0.925 and black at greater
                    let lerp_amt = Math.max(0, Math.min(1, 5 * (real_dist - 0.7)));

                    col = Colour.cyan.lerp(Colour.white, lerp_amt);
                }

                for (let c=0; c<4; c++) {
                    id.data[idx+c] = col.data[c];
                }
            }
        }

        layers.debug_front.ctx.putImageData(id, 0, 0);
    }
    */

    let balls_to_render = [...board.objects, ...board.balls];

    // board collision lines
    if (true) {
        board.lines.forEach(line => {
            let col = Colour.white;
            if (collision_boxes)
                col = line.projectile_solid ? Colour.red : Colour.green;

            // line vector is simply (-b,a)
            // then find a point on the line to start from,
            // and add 10000 / -10000 on each side
            // then limit by lbxy/ubxy
            let line_point = new Vector2(
                (line.a * -line.c) / (Math.pow(line.a, 2) + Math.pow(line.b, 2)),
                (line.b * -line.c) / (Math.pow(line.a, 2) + Math.pow(line.b, 2)),
            );
            let line_vector_normalised = new Vector2(-line.b, line.a);
        
            let amt_lb_x = 0;
            let amt_lb_y = 0;
            let amt_ub_x = 1000000;
            let amt_ub_y = 1000000;

            if (line.lbx)
                amt_lb_x = (line_point.x - line.lbx) / line_vector_normalised.x;
            
            if (line.lby)
                amt_lb_y = (line_point.y - line.lby) / line_vector_normalised.y;

            if (line.ubx)
                amt_ub_x = (line.ubx - line_point.x) / line_vector_normalised.x;

            if (line.uby)
                amt_ub_y = (line.uby - line_point.y) / line_vector_normalised.y;

            let point1 = scaling.wtsp(line_point.sub(line_vector_normalised.mul(Math.min(amt_lb_x, amt_lb_y))));
            let point2 = scaling.wtsp(line_point.add(line_vector_normalised.mul(Math.min(amt_ub_x, amt_ub_y))));

            layers.debug_back.ctx.beginPath();
            layers.debug_back.ctx.moveTo(point1.x, point1.y);
            layers.debug_back.ctx.lineTo(point2.x, point2.y);
            layers.debug_back.ctx.lineWidth = 2;
            layers.debug_back.ctx.strokeStyle = col.css();
            layers.debug_back.ctx.stroke();
            layers.debug_back.ctx.closePath();
        })
    }

    // particles
    board.particles.forEach(particle => {
        if (particle.delay > 0 || particle.hide) {
            return;
        }

        let particle_screen_pos = particle.screen_space ? particle.position : scaling.wtsp(particle.position);

        let siz = particle.screen_space ? particle.size : (particle.size * scaling.true_zoom_level * 128);

        particle_screen_pos = particle_screen_pos.add(new Vector2(-siz, -siz).mul(0));

        let sprite = particle.sprites[particle.cur_frame];

        let canvas_entry = particle.render_behind ? layers.bg2 : layers.fg1;
        if (particle.alternative_layer) {
            canvas_entry = layers[particle.alternative_layer];
        }

        /** @type {CanvasRenderingContext2D} */
        let ctx = canvas_entry.ctx;

        let old_alpha = ctx.globalAlpha;
        let old_filter = ctx.filter;

        if (particle.opacity != 1)
            ctx.globalAlpha = particle.opacity ?? 1;

        if (particle.filter)
            ctx.filter = particle.filter ?? "";

        if (particle.typ == PARTICLE_TYPE.TEXT) {
            write_pp_bordered_text(
                ctx, sprite,
                particle_screen_pos.x, particle_screen_pos.y,
                particle.text_col.css(), CANVAS_FONTS, (particle.text_size * particle.size) / PARTICLE_SIZE_MULTIPLIER,
                true, particle.text_border_size ?? 1, particle.text_border_col.css(), particle.text_modifiers,
                particle.shortcut_pp_text ?? false
            );
        } else if (particle.typ == PARTICLE_TYPE.LINE) {
            let particle_end_pos = particle.screen_space ? particle.target_position : scaling.wtsp(particle.target_position);

            ctx.lineWidth = particle.size * zoom_level;
            ctx.strokeStyle = particle.colour.css();

            ctx.beginPath();
            ctx.moveTo(particle_screen_pos.x, particle_screen_pos.y);
            ctx.lineTo(particle_end_pos.x, particle_end_pos.y);
            ctx.stroke();
            ctx.closePath();
        } else if (particle.typ == PARTICLE_TYPE.BALL) {
            balls_to_render.unshift({
                position: particle.position,
                display: true,
                get_current_col: () => particle.colour,
                radius: particle.radius,
                aero_canvases: particle.aero_canvases,
                hp: null,
                weapon_data: [],
                opacity: particle.opacity,
                filter: particle.filter,
            })
        } else {
            write_rotated_image(
                canvas_entry.canvas, ctx,
                particle_screen_pos.x, particle_screen_pos.y,
                sprite,
                siz, siz, particle.rotation_angle
            );
        }

        if (particle.opacity != 1)
            ctx.globalAlpha = old_alpha;

        if (particle.filter)
            ctx.filter = old_filter;
    })

    // then the projectiles. put them on fg3, same as weapons
    board.projectiles.forEach(projectile => {
        if (!projectile.active || (projectile.render_delay && projectile.lifetime < projectile.render_delay)) {
            return;
        }

        let proj_layer = projectile.alternative_layer ? layers[projectile.alternative_layer] : layers.fg3;

        if (projectile.sprite != "HITSCAN") {
            let projectile_screen_pos = scaling.wtsp(projectile.position)

            let siz = projectile.size * scaling.true_zoom_level * 128;

            write_rotated_image(
                proj_layer.canvas, proj_layer.ctx,
                projectile_screen_pos.x, projectile_screen_pos.y,
                projectile.sprite instanceof Image ? projectile.sprite : entity_sprites.get(projectile.sprite)[0],
                siz, siz, projectile.direction_angle
            );
        } else {
            // draw a line from position to target with given width
            // and colour
            let projectile_screen_start_pos = scaling.wtsp(projectile.position);

            let projectile_screen_end_pos = scaling.wtsp(projectile.target_position);

            let projectile_lifetime_proportion = (projectile.lifetime - projectile.render_delay) / (projectile.duration - projectile.render_delay);
            // every line can be 1000 segments. start the line at 1000 * proportion segments down
            // then scale the rest from 0% up to 100% at the end

            proj_layer.ctx.strokeStyle = projectile.sprite_colour;

            let segments = 100;
            let line_start_point = 0;
            let max_width = projectile.get_width();
            let remaining_line_segs = segments - line_start_point;
            let initial_pos = projectile_screen_start_pos.lerp(projectile_screen_end_pos, line_start_point / segments);
            let last_pos = initial_pos;
            let last_last_pos = last_pos;

            for (let i=line_start_point+1; i<segments; i++) {
                let pos = projectile_screen_start_pos.lerp(projectile_screen_end_pos, i / segments);

                let w_factor = (i - line_start_point) / remaining_line_segs; // 0.8
                let w_reduction_factor = 1 - w_factor; // 0.2
                let scaled_w_reduction_factor = w_reduction_factor * projectile_lifetime_proportion; // 0.1
                w_factor = 1 - scaled_w_reduction_factor // 0.9

                if (w_factor <= 0) {
                    continue;
                }

                if (projectile.ignore_smoothing) {
                    w_factor = 1;
                }

                proj_layer.ctx.lineWidth = w_factor * max_width * PROJ_SIZE_MULTIPLIER * scaling.true_zoom_level;

                proj_layer.ctx.beginPath();
                proj_layer.ctx.moveTo(last_last_pos.x, last_last_pos.y);
                proj_layer.ctx.lineTo(pos.x, pos.y);
                proj_layer.ctx.stroke();
                proj_layer.ctx.closePath();

                last_last_pos = last_pos;
                last_pos = pos;
            }
        }

        if (collision_boxes) {
            // render the collision boxes on debug_back as green circles
            // collision boxes are based on the original 128x128 sizing
            // so get the offset, then add the collision pos offset, then draw that
            let hitboxes = projectile.get_hitboxes_offsets();
            hitboxes.forEach((hitbox_offset, index) => {
                let hitbox = projectile.hitboxes[index];

                let hitbox_screen_pos = scaling.wtsp(projectile.position.add(hitbox_offset));
                let w2 = w / 8;

                layers.debug_back.ctx.beginPath();
                layers.debug_back.ctx.arc(
                    hitbox_screen_pos.x, hitbox_screen_pos.y, 
                    Math.max(0, (hitbox.radius * projectile.size * scaling.true_zoom_level) - (w2/2)),
                    0, 2 * Math.PI, false
                );
                layers.debug_back.ctx.fillStyle = new Colour(255, 255, 0, 128).css();
                layers.debug_back.ctx.fill();
                layers.debug_back.ctx.lineWidth = w2;
                layers.debug_back.ctx.strokeStyle = new Colour(255, 255, 0, 255).css();
                layers.debug_back.ctx.stroke();
                layers.debug_back.ctx.closePath();
            })
        }
    });

    // then the balls and weapons
    balls_to_render.forEach(ball => {
        let ball_pos = ball.position;

        if (ball.display) {
            render_canvas_ball(
                layer.canvas, ctx, layers.fg3.ctx, layers.debug_back.ctx,
                ball,
                ball_pos,
                ball.hp !== null && ball.display_hp && draw_ball_hp,
                collision_boxes
            )
        }
    })
}

function render_canvas_ball(canvas, ctx, weapon_layer_ctx, debug_layer_ctx, ball, ball_pos, render_hp=true, render_collision_boxes=false, scaling_override=null) {
    // set up aero cache if needed
    let old_scaling = scaling;
    if (scaling_override) {
        scaling = scaling_override;
    }

    if (ball.needs_aero_setup) {
        ball.setup_aero_light_lookup_table();
        ball.needs_aero_setup = false;
    }

    let w = 25 * scaling.screen_scaling_factor;

    let original_alpha = ctx.globalAlpha;
    ctx.globalAlpha = ball.opacity;

    let ball_screen_pos = scaling.wtsp(ball_pos);

    let ball_canvas_idx = 0;
    let ball_col = ball.get_current_col();
    if (ball.invuln_duration > 0 && ball.last_hit == 0) {
        ball_col = ball_col.lerp(Colour.black, 0.75);
        ball_canvas_idx = 1;
    }

    let old_filter = ctx.filter;
    if (ball.filter)
        ctx.filter = ball.filter;

    switch (BALL_RENDERING_METHOD) {
        case BALL_RENDERING_METHODS.VECTOR: {
            ctx.beginPath();
            ctx.arc(ball_screen_pos.x, ball_screen_pos.y, Math.max(0, (ball.radius * scaling.true_zoom_level) - (w/2)), 0, 2 * Math.PI, false);
            
            ctx.fillStyle = ball_col.css();
            ctx.fill();
            ctx.lineWidth = w;
            ctx.strokeStyle = ball_col.lerp(Colour.white, 0.75).css();
            ctx.stroke();

            break;
        }

        case BALL_RENDERING_METHODS.AERO: {
            if (ball.aero_canvases) {
                if (true) {
                    // This is the jiggly rendering method
                    let draw_pos = scaling.wtsp(ball_pos);

                    let ball_wh = new Vector2(
                        Math.round(ball.aero_canvases[ball_canvas_idx].width / 2),
                        Math.round(ball.aero_canvases[ball_canvas_idx].height / 2)
                    );

                    ctx.translate(draw_pos.x, draw_pos.y);

                    let transformations = [];
                    let total_angle = 0;
                    let current_angle = 0;

                    ball.jiggle_forces?.forEach(f => {
                        let angle_to_rotate = f.angle - current_angle;
                        current_angle = (current_angle + angle_to_rotate) % deg2rad(360);
                        transformations.unshift({
                            angle: angle_to_rotate,
                            position: f.position,
                        });

                        total_angle += angle_to_rotate;

                        ctx.rotate(angle_to_rotate);
                        ctx.translate(0, (f.position-1) * ball_wh.y * 0.5);
                        ctx.scale(f.position, 1);
                    });

                    write_rotated_image(
                        null, ctx, 0, 0,
                        ball.aero_canvases[ball_canvas_idx],
                        ball.aero_canvases[ball_canvas_idx].width,
                        ball.aero_canvases[ball_canvas_idx].height,
                        -total_angle
                    )

                    transformations.forEach(t => {
                        ctx.scale(1 / t.position, 1);
                        ctx.translate(0, -(t.position-1) * ball_wh.y * 0.5);
                        ctx.rotate(-t.angle);
                    })

                    ctx.translate(-draw_pos.x, -draw_pos.y);
                } else {
                    // This is the default
                    let draw_pos = scaling.wtsp(ball_pos.sub(new Vector2(ball.radius, ball.radius)));
                    ctx.drawImage(
                        ball.aero_canvases[ball_canvas_idx],
                        draw_pos.x, draw_pos.y
                    )
                }

                if (render_hp) {
                    let hp = Math.max(0, ball.hp);

                    let original_text_alpha = ctx.globalAlpha;
                    ctx.globalAlpha = ball.opacity;

                    ctx.fillStyle = "white";
                    ctx.font = `22px ${CANVAS_FONTS}`;
                    ctx.textAlign = "center";
                    ctx.textBaseline = "middle";
                    ctx.fillText(Math.ceil(hp), ball_screen_pos.x-1.5, ball_screen_pos.y-1.5);
                    ctx.fillText(Math.ceil(hp), ball_screen_pos.x+1.5, ball_screen_pos.y-1.5);
                    ctx.fillText(Math.ceil(hp), ball_screen_pos.x-1.5, ball_screen_pos.y+1.5);
                    ctx.fillText(Math.ceil(hp), ball_screen_pos.x+1.5, ball_screen_pos.y+1.5);
                
                    ctx.globalAlpha = original_text_alpha;
                }
            }

            break;
        }
    }

    if (render_hp) {
        let hp = Math.max(0, ball.hp);

        ctx.fillStyle = "black";
        ctx.font = `22px ${CANVAS_FONTS}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(Math.ceil(hp), ball_screen_pos.x-0.5, ball_screen_pos.y-0.5);
        ctx.fillText(Math.ceil(hp), ball_screen_pos.x+0.5, ball_screen_pos.y-0.5);
        ctx.fillText(Math.ceil(hp), ball_screen_pos.x-0.5, ball_screen_pos.y+0.5);
        ctx.fillText(Math.ceil(hp), ball_screen_pos.x+0.5, ball_screen_pos.y+0.5);
    }

    // now draw the weapons
    // weapon needs to be drawn at an offset from the ball (radius to the right)
    // with that offset rotated by the angle as well
    if (!ball.hide_weapon_rendering) {
        ball.weapon_data.forEach((weapon, index) => {
            if (weapon.size_multiplier <= 0 || !weapon.display) {
                return;
            }

            let offset = ball.get_weapon_offset(index);

            let siz = weapon.size_multiplier * scaling.true_zoom_level * 128;
            let pos = scaling.wtsp(ball_pos.add(offset));

            let original_weapon_alpha = weapon_layer_ctx.globalAlpha;
            weapon_layer_ctx.globalAlpha = ball.opacity * (ball.weapon_opacity ?? 1);

            if (weapon.sprite) {
                write_rotated_image(layers.fg3.canvas, weapon_layer_ctx, pos.x, pos.y, entity_sprites.get(weapon.sprite)[weapon.frame], siz, siz, weapon.angle);
            }

            if (render_collision_boxes) {
                // render the collision boxes on debug_back as green circles
                // collision boxes are based on the original 128x128 sizing
                // so get the offset, then add the collision pos offset, then draw that
                let hitboxes_offsets = ball.get_hitboxes_offsets(index);
                weapon.hitboxes.forEach((hitbox, index) => {
                    let hitbox_offset = offset.add(hitboxes_offsets[index]);

                    let hitbox_screen_pos = scaling.wtsp(ball_pos.add(hitbox_offset));
                    let w2 = w / 8;

                    debug_layer_ctx.beginPath();
                    debug_layer_ctx.arc(
                        hitbox_screen_pos.x, hitbox_screen_pos.y, 
                        Math.max(0, (hitbox.radius * weapon.size_multiplier * scaling.true_zoom_level) - (w2/2)),
                        0, 2 * Math.PI, false
                    );
                    debug_layer_ctx.fillStyle = new Colour(0, 255, 0, 128).css();
                    debug_layer_ctx.fill();
                    debug_layer_ctx.lineWidth = w2;
                    debug_layer_ctx.strokeStyle = new Colour(0, 255, 0, 255).css();
                    debug_layer_ctx.stroke();
                    debug_layer_ctx.closePath();
                })
            }

            weapon_layer_ctx.globalAlpha = original_weapon_alpha;
        })
    }

    ctx.globalAlpha = original_alpha;
    scaling = old_scaling;

    if (ball.filter)
        ctx.filter = old_filter;
}

function render_descriptions(board) {
    if (ball_stats_display_level == BALL_STATS_DISPLAY_LEVELS.NONE) {
        return;
    }

    let layouts = [];
    let reduced = ball_stats_display_level == BALL_STATS_DISPLAY_LEVELS.REDUCED;

    if (reduced) {
        layouts = []
        for (let i=0; i<16; i++) {
            let layout = []
            for (let j=0; j<i+1; j++) {
                layout.push([canvas_width - 256, 28 + (40 * j)]);
            }

            layouts.push(layout);
        }

        /*
        layouts = [
            [[canvas_width - 256, 28]],
            [[canvas_width - 256, 28], [canvas_width - 256, 28 + 40]],
            [[canvas_width - 256, 28], [canvas_width - 256, 28 + 40], [canvas_width - 256, 28 + 40 + 40]],
            [[canvas_width - 256, 28], [canvas_width - 256, 28 + 40], [canvas_width - 256, 28 + 40 + 40], [canvas_width - 256, 28 + 40 + 40 + 40]],
        ]
        */
    } else {
        layouts = [
            [[canvas_width - 256, 28]],
            [[canvas_width - 256, 28], [canvas_width - 256, 28 + 144]],
            [[canvas_width - 256, 28], [canvas_width - 256, 28 + 144], [canvas_width - 256, 28 + 144 + 144]],
            [[canvas_width - 256, 28], [canvas_width - 256, 28 + 144], [canvas_width - 256, 28 + 144 + 144], [canvas_width - 256, 28 + 144 + 144 + 144]],
        ]
    }

    let canvas = layers.ui2.canvas;
    let ctx = layers.ui2.ctx;

    layers.ui2.ctx.clearRect(0, 0, canvas_width, canvas_height);

    let filtered_balls = board.balls.filter(ball => ball.show_stats);
    // if local, we want to keep the balls' places in the stats
    if (alternate_stats_rendering_mode) {
        let filtered_balls_len = board.balls.reduce((p, c) => {
            return Math.max(p, c.show_stats ? c.spawned_index : -1)
        }, 0) + 1;

        filtered_balls = [];
        for (let i=0; i<filtered_balls_len; i++) {
            filtered_balls.push(board.balls.find(b => b.spawned_index == i));
        }
    }

    // if running local rendering, override those layouts
    if (alternate_stats_rendering_mode) {
        let offset = 240;
        let cw = aux_canvas.width;
        let xs = 16;
        let ys = 28;
        if (reduced || board.balls.some(b => b.spawned_index >= 2)) {
            reduced = true;

            offset = 216;
            let ystep = 92 + 8;
            layouts = [
                [[xs, ys]],
                [[xs, ys], [cw - offset, ys]],
                [[xs, ys], [cw - offset, ys], [xs, ys + ystep]],
                [[xs, ys], [cw - offset, ys], [xs, ys + ystep], [cw - offset, ys + ystep]],
            ]

            for (let n=4; n<24; n++) {
                layouts[n] = [];
                ystep = 26;
                for (let i=0; i<12; i++) {
                    layouts[n].push(
                        [xs, ys + (ystep * i)],
                        [cw - offset, ys + (ystep * i)],
                    )
                }
            }
        } else {
            layouts = [
                [[xs, ys]],
                [[xs, ys], [cw - offset, ys]],
            ]
        }

        canvas = aux_canvas;
        ctx = aux_canvas_ctx;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    let layout = layouts[filtered_balls.length-1];
    
    let sizedown = alternate_stats_rendering_mode;

    if (layout) {
        filtered_balls.forEach((ball, index) => {
            if (!ball)
                return;

            let l_base = layout[index];

            if (!l_base)
                return;

            let l = [
                Math.round(l_base[0] + ball.desc_shake_offset[0]),
                Math.round(l_base[1] + ball.desc_shake_offset[1]),
            ]

            if (AERO_BACKGROUND == AERO_BACKGROUNDS.PARALLAX_GRID && local && show_playingaround_warning) {
                l[1] += 48;
            }
                
            let ball_col = ball.get_current_desc_col().css();
            let ball_border_col = ball.get_current_border_col().css();

            write_pp_bordered_text(
                ctx,
                `${ball.name}  LV ${ball instanceof UnarmedBall ? "???" : ball.level+1}`.padEnd(18) + `| HP: ${Math.ceil(ball.hp)}`,
                l[0], l[1], ball_col, CANVAS_FONTS, sizedown ? 14 : 16,
                false, BALL_DESC_BORDER_SIZE, ball_border_col
            )

            let hp = Math.max(0, Math.min(ball.max_hp, ball.hp));
            let hp_ailments = ball.get_ailment_hp_loss();
            // we want to write first the healthy hp, then the poison hp, then the rupture hp
            // #####===:::
            
            let max_segments = 46;
            let chars = "#<=: ";

            // step 1: get the health vs empty
            // - always round health up and empty down
            let hp_bar_filled_segs = Math.ceil((ball.hp / ball.max_hp) * max_segments);
            let hp_bar_empty_segs = max_segments - hp_bar_filled_segs;

            // step 2: get the unaffected health vs affected
            // - always round affected health up
            let total_ailment = hp_ailments.rupture + hp_ailments.poison + hp_ailments.burn;
            let unailed_hp = Math.max(0, hp - total_ailment);
            let hp_bar_unaffected_segs = Math.floor((unailed_hp / hp) * hp_bar_filled_segs);
            let hp_bar_affected_segs = hp_bar_filled_segs - hp_bar_unaffected_segs;

            // step 3: split the affected health 
            // order is rupture, poison, burn
            // same deal as the other steps, burn should take the final remainder
            let hp_bar_rupture_segs = Math.floor((hp_ailments.rupture / total_ailment) * hp_bar_affected_segs);
            let hp_bar_nonrupture_segs = hp_bar_affected_segs - hp_bar_rupture_segs;

            // 3.b (poison, burn)
            let hp_bar_poison_segs = Math.ceil((hp_ailments.poison / total_ailment) * hp_bar_nonrupture_segs);
            let hp_bar_burn_segs = hp_bar_nonrupture_segs - hp_bar_poison_segs;

            let segs = [
                hp_bar_unaffected_segs, hp_bar_rupture_segs, hp_bar_poison_segs, hp_bar_burn_segs, hp_bar_empty_segs
            ];

            let str = "";
            segs.forEach((seg, i) => {
                str += chars[i].repeat(seg);
            })

            write_pp_bordered_text(
                ctx,
                `[${str}]`,
                l[0], l[1] + 12, ball_col, CANVAS_FONTS, sizedown ? 8 : 9,
                false, BALL_DESC_BORDER_SIZE, ball_border_col
            )
            
            if (ball.poison_duration > 0) {
                write_pp_bordered_text(
                    ctx,
                    `${AILMENT_CHARS[1]} ${ball.poison_intensity.toFixed(2).padEnd(5)} | ${ball.poison_duration.toFixed(1)}s`,
                    l[0], l[1] + 12 + 12, ball_col, CANVAS_FONTS, sizedown ? 10 : 12,
                    false, BALL_DESC_BORDER_SIZE, ball_border_col
                )
            }

            if (ball.rupture_intensity >= 0.01) {
                write_pp_bordered_text(
                    ctx,
                    `${AILMENT_CHARS[0]} ${ball.rupture_intensity.toFixed(2).padEnd(5)}`,
                    l[0] + 106, l[1] + 12 + 12, ball_col, CANVAS_FONTS, sizedown ? 10 : 12,
                    false, BALL_DESC_BORDER_SIZE, ball_border_col
                )
            }

            if (ball.burn_intensity >= 0.01) {
                write_pp_bordered_text(
                    ctx,
                    `${AILMENT_CHARS[2]} ${ball.burn_intensity.toFixed(2).padEnd(5)}`,
                    l[0] + 160, l[1] + 12 + 12, ball_col, CANVAS_FONTS, sizedown ? 10 : 12,
                    false, BALL_DESC_BORDER_SIZE, ball_border_col
                )
            }

            // ultimate charge
            if (ball.has_an_ultimate()) {
                let ult_charge_str = "-".repeat(
                    Math.floor(
                        (Math.min(
                            ball.ult_cost,
                            ball.ult_current_charge
                        ) / ball.ult_cost) * max_segments
                    )
                )

                write_pp_bordered_text(
                    ctx,
                    ` ${ult_charge_str} `,
                    l[0], l[1] + 6, ball.get_current_desc_col().lerp(Colour.yellow, 0.8).css(), CANVAS_FONTS, sizedown ? 8 : 9,
                    false, BALL_DESC_BORDER_SIZE, ball_border_col
                )
            }

            if (!reduced)
                ball.render_stats(canvas, ctx, l[0], l[1] + 12 + 12 + 16, sizedown);

            if (reduced && alternate_stats_rendering_mode) {
                ball.render_reduced_stats(canvas, ctx, l[0], l[1] + 12 + 12 + 16, sizedown);
            }
        })

        if (alternate_stats_rendering_mode && filtered_balls.length == 2) {
            // Experimental ult explainer text below while ball is ulting
            if (cutscene_time_stop_dur > 0) {
                // Ball which has the highest ult cooldown is ulting
                let ulting_ball = board.balls.reduce((p, ball) => {
                    if (ball.has_an_ultimate() && ball.ult_charge_cooldown > p[1]) {
                        return [ball, ball.ult_charge_cooldown];
                    }

                    return p;
                }, [null, 0])[0];

                if (ulting_ball) {
                    let l_base = layout[ulting_ball.spawned_index];

                    if (!l_base)
                        return;

                    let l = [
                        Math.round(l_base[0] + ulting_ball.desc_shake_offset[0]),
                        Math.round(l_base[1] + ulting_ball.desc_shake_offset[1]),
                    ];

                    ctx.fillStyle = ulting_ball.get_current_desc_col().css();
                    ctx.fillRect(
                        l[0], l[1] + 128 - 12,
                        200, 60 + 12
                    );

                    ctx.fillStyle = ulting_ball.get_current_border_col().css();
                    ctx.fillRect(
                        l[0] + 1, l[1] + 129 - 12,
                        198, 58 + 12
                    );

                    let lines = wrap_canvas_lines(
                        ctx, ulting_ball.ult_description,
                        192 - 8 - 2
                    );
                    
                    lines.forEach((line, i) => {
                        write_pp_bordered_text(
                            ctx,
                            line,
                            l[0] + 8,
                            l[1] + 140 - 12 + (i * (sizedown ? 10 : 12)), ulting_ball.get_current_desc_col().css(),
                            CANVAS_FONTS, sizedown ? 10 : 12,
                            false, BALL_DESC_BORDER_SIZE, ulting_ball.get_current_border_col().css()
                        )
                    });
                }
            }
        }
    }
}

function render_opening(board, time_delta) {
    layers.ui2.ctx.clearRect(0, 0, canvas_width, canvas_height);

    let t_raw = starting_fullpause_timeout - fullpause_timeout;

    // wait for 0.5 seconds to allow me to start recording
    let t = t_raw - 0.5;

    if (!opening_state.sound) {
        opening_state.sound = null;
    }

    if (t >= -100 && !opening_state.sound) {
        // opening_state.sound = audio_playing[play_audio("birds_chirping")];
    }

    // add opening animations 100ms apart; remember we need to manually step particles
    if (!opening_state.balls) {
        opening_state.balls = 0;
    }

    if (!opening_state.particles) {
        opening_state.particles = [];
    }

    if (!opening_state.balls_anim_snd) {
        opening_state.balls_anim_snd = [];
    }

    let balls_num = board.balls.length;
    if (opening_state.balls < balls_num) {
        let req = opening_state.balls * (1.5 / balls_num);
        if (t > req) {
            let ball = board.balls[opening_state.balls]
            let pos = ball.position.add(
                new Vector2(0, -ball.radius / 3)
            ).add(ball.entry_animation_offset.mul(ball.radius));
            let part = new PersistentParticle(
                pos, 0,
                2.5 * board.balls[opening_state.balls].entry_animation_size_mult,
                entity_sprites.get("entry_" + board.balls[opening_state.balls].entry_animation),
                18 * board.balls[opening_state.balls].entry_animation_speed_mult, 100, false
            );
            board.spawn_particle(part, pos);
            opening_state.particles.push(part);

            if (opening_state.balls == 0 && opening_state.sound) {
                opening_state.sound.source.stop();
            }

            opening_state.balls++;
            opening_state.balls_anim_snd.push(0);
        }
    }

    board.particles_step(time_delta);
    
    // for each particle with frame 8+, start showing the respective ball
    opening_state.particles.forEach((p, i) => {
        let cur_anim_snd = opening_state.balls_anim_snd[i];
        let frame = board.balls[i].entry_animation_keyframes[cur_anim_snd];
        while (frame && p.cur_frame >= frame.frame) {
            if (frame.snd) {
                play_audio(frame.snd, frame.gain ?? 0.02);
            }

            if (frame.display !== undefined) {
                board.balls[i].display = frame.display;
            }

            if (frame.part_back) {
                let pos = board.balls[i].position.add(
                    board.balls[i].entry_animation_offset.mul(board.balls[i].radius)
                )
                let part = new PersistentParticle(
                    pos, 0, 2.5,
                    entity_sprites.get(frame.part_back),
                    18, 100, false, null, true
                );

                board.spawn_particle(part, pos);
            }

            if (frame.pos_offset) {
                board.balls[i].position = board.balls[i].position.add(frame.pos_offset);
            }

            if (frame.weaponsiz) {
                board.balls[i].weapon_data.forEach(w => w.size_multiplier *= frame.weaponsiz);
                board.balls[i].cache_weapon_offsets();
                board.balls[i].cache_hitboxes_offsets();
            }

            opening_state.balls_anim_snd[i]++;
            cur_anim_snd = opening_state.balls_anim_snd[i];
            frame = board.balls[i].entry_animation_keyframes[cur_anim_snd];
        }
    });

    let ball_stagger = 1.5;
    let base_delay = 0.4;

    board.balls.forEach((ball, i) => {
        let req = base_delay + 0.25 + (i * (ball_stagger / balls_num));

        if (t > req) {
            let pos = scaling.wtsp(ball.position.add(
                new Vector2(0, ball.radius * 1.75)
            )).add(
                new Vector2(0, 44)
            );

            write_pp_bordered_text(
                layers.ui2.ctx,
                ball.tags.filter(tag => TAGS_INFO[tag].display_ingame).map(tag => TAGS_INFO[tag].name).join(" | "),
                pos.x, pos.y,
                "#bbb",
                CANVAS_FONTS, 12, true,
                3, ball.get_current_border_col().css()
            )

            layers.ui2.ctx.beginPath();

            let start_pos = scaling.wtsp(ball.position.add(ball.velocity.normalize().mul(ball.radius * 1.5)));
            let end_pos = scaling.wtsp(ball.position.add(ball.velocity.normalize().mul(ball.radius * (1.5 + (ball.velocity.magnitude() / 3500)))));

            let dir = end_pos.sub(start_pos).normalize();

            let arr1 = start_pos.add(dir.rotate(Math.PI * 0.25).mul(-16));
            let arr2 = start_pos.add(dir.rotate(Math.PI * -0.25).mul(-16));

            layers.ui2.ctx.moveTo(start_pos.x, start_pos.y);
            // layers.ui2.ctx.moveTo(end_pos.x, end_pos.y);

            layers.ui2.ctx.lineTo(arr1.x, arr1.y);
            layers.ui2.ctx.moveTo(start_pos.x, start_pos.y);
            layers.ui2.ctx.lineTo(arr2.x, arr2.y);

            layers.ui2.ctx.strokeStyle = ball.get_current_border_col().css();
            layers.ui2.ctx.lineWidth = 8;
            layers.ui2.ctx.stroke();

            layers.ui2.ctx.strokeStyle = "white";
            layers.ui2.ctx.lineWidth = 2;
            layers.ui2.ctx.stroke();

            layers.ui2.ctx.closePath();
        }
    });

    board.balls.forEach((ball, i) => {
        let req = base_delay + 0 + (i * (ball_stagger / balls_num));

        if (t > req) {
            let pos = scaling.wtsp(ball.position.add(
                new Vector2(0, ball.radius * 1.75)
            ));

            let name = ball.name;
            if (ball.level >= AWAKEN_LEVEL) {
                name = `* Awakened ${name} *`
            }

            write_pp_bordered_text(
                layers.ui2.ctx,
                name,
                pos.x, pos.y,
                ball.get_current_desc_col().css(),
                CANVAS_FONTS, 24, true,
                3, ball.get_current_border_col().css()
            )
        }
    })

    board.balls.forEach((ball, i) => {
        let req = base_delay + 0.125 + (i * (ball_stagger / balls_num));

        if (t > req) {
            let pos = scaling.wtsp(ball.position.add(
                new Vector2(0, ball.radius * 1.75)
            )).add(
                new Vector2(0, 24)
            );

            write_pp_bordered_text(
                layers.ui2.ctx,
                ball.category,
                pos.x - 64, pos.y,
                CATEGORIES_INFO[ball.category].col.css(),
                CANVAS_FONTS, 18, true,
                3, ball.get_current_border_col().css()
            )

            write_pp_bordered_text(
                layers.ui2.ctx,
                "|",
                pos.x, pos.y,
                "white",
                CANVAS_FONTS, 18, true,
                3, ball.get_current_border_col().css()
            )

            write_pp_bordered_text(
                layers.ui2.ctx,
                "Tier: ",
                pos.x + 48, pos.y,
                "white",
                CANVAS_FONTS, 18, true,
                3, ball.get_current_border_col().css()
            )

            write_pp_bordered_text(
                layers.ui2.ctx,
                TIERS_INFO[ball.tier].name,
                pos.x + 48 + 24, pos.y,
                TIERS_INFO[ball.tier].col.css(),
                CANVAS_FONTS, 18, false,
                3, ball.get_current_border_col().css()
            )
        }
    })

    let base_req = 2.5;
    if (opening_state.cnt === undefined) {
        opening_state.cnt = -1;
    }

    if (t > base_req) {
        let local_t = t - base_req;
        let pos = new Vector2(canvas_height / 2, (canvas_width / 2));

        let speed = 1;
        let cnt = Math.floor(local_t / speed);
        if (cnt < 3) {
            let num = 3 - cnt;
            let left = local_t - (cnt * speed);

            write_pp_bordered_text(
                layers.ui2.ctx,
                num,
                pos.x, pos.y,
                "white",
                CANVAS_FONTS, 128, true,
                4, "#444"
            )
            
            let bar_len = 48;
            let proportion = (speed - left) / speed;
            proportion = Math.pow(proportion, 1.75);
            write_pp_bordered_text(
                layers.ui2.ctx,
                `${"█".repeat(Math.round(proportion * bar_len))}${" ".repeat(Math.round((1 - proportion) * bar_len))}`,
                pos.x, pos.y + 32,
                "white",
                CANVAS_FONTS, 6, true,
                2, "#444"
            )
        }

        if (opening_state.cnt != cnt) {
            opening_state.cnt = cnt;
            if (cnt >= 3) {
                // nothing
            } else {
                play_audio("SE-COUNTDOWN");
            }
        }
    }
}

let switching_music = false;
let fn_on_next_gametick = null;
function play_appropriate_music(board, start=true, just_prepare=false, seed_append="") {
    if (!board.balls.some(b => b.START_MUSIC) && !skip_starting_music) {
        stop_music();
        if (switching_music) {
            let fn = () => {
                if (switching_music) {
                    setTimeout(fn)
                    return;
                }

                play_appropriate_music(board, start);
            };
            setTimeout(fn, 50);
            return;
        }

        switching_music = true;

        let fn = just_prepare ? prepare_lazy_audio : play_music;
        let gain = 0.1;
        let name = "";

        if (AERO_BACKGROUND == AERO_BACKGROUNDS.MACINTOSH) {
            let gains = [0.2, 0.1, 0.16];
            let index = random_int(0, gains.length, get_seeded_randomiser(board.random_seed+1 + seed_append));

            name = `upusen_${index+1}`
            gain = gains[index];
        } else if (AERO_BACKGROUND == AERO_BACKGROUNDS.ALIEN_PLANET) {
            let gains = [0.05, 0.05, 0.07, 0.07];
            let index = random_int(0, gains.length, get_seeded_randomiser(board.random_seed + seed_append));
            
            name = `bust_a_move_${index+1}`;
            gain = gains[index];
        } else if (AERO_BACKGROUND == AERO_BACKGROUNDS.VISTA) {
            let gains = [0.2, 0.15, 0.11, 0.125];
            let index = random_int(0, gains.length, get_seeded_randomiser(board.random_seed + seed_append));

            name = `mm_${index+1}`;
            gain = gains[index];
        } else if (AERO_BACKGROUND == AERO_BACKGROUNDS.PARALLAX_GRID) {
            let idx = random_int(0, dnb_info.length, get_seeded_randomiser(board.random_seed + seed_append));

            name = `dnb_${idx}`;
            gain = dnb_info[idx][3];
        } else {
            name = `2048_${seeded_random_from_array(
                allowed_2048_songs,
                get_seeded_randomiser(board.random_seed + seed_append)
            )}`;

            gain = 0.2;
        }

        if (name) {
            fn_on_next_gametick = () => {
                fn(name, gain, start);
                switching_music = false;
            };
        }
    }
}

function render_postopening(board) {
    layers.ui3.ctx.clearRect(0, 0, canvas_width, canvas_height);

    let t = board.duration;

    let maxt = 0.75;

    if (opening_state.cnt !== null) {
        if (starting_fullpause_timeout > 0) {
            play_audio("battle_royale_gong");
        }

        play_appropriate_music(board);

        opening_state.cnt = null;

        board.balls.forEach(b => b.display = true);
    }

    if (t < maxt && starting_fullpause_timeout > 0) {
        let pos = new Vector2(canvas_height / 2, (canvas_width / 2));

        let freq = 1000000;
        let half_freq = freq / 2;
        let opacity = Math.abs((t % freq) - half_freq) * (1 / half_freq);

        let displacement_max = 0;
        let prop = t / maxt;
        let displacement = (1 - Math.pow(1 - prop, 1.5)) * displacement_max;

        let penalty = (1 - Math.pow(1 - prop, 1.5));

        let opac = opacity - penalty;
        layers.ui3.ctx.globalAlpha = Math.max(0, opac);
        write_pp_bordered_text(
            layers.ui3.ctx,
            "FIGHT",
            pos.x - displacement, pos.y,
            Colour.white.css(),
            CANVAS_FONTS, 128, true,
            4, (new Colour(68, 68, 68, 255)).css(),
        )

        write_pp_bordered_text(
            layers.ui3.ctx,
            "FIGHT",
            pos.x + displacement, pos.y,
            Colour.white.css(),
            CANVAS_FONTS, 128, true,
            4, (new Colour(68, 68, 68, 255)).css(),
        )

        let bar_len = 128;
        write_pp_bordered_text(
            layers.ui3.ctx,
            `${"█".repeat(Math.round(opac * bar_len))}${" ".repeat(Math.round((1 - opac) * bar_len))}`,
            pos.x, pos.y + 32,
            "white",
            CANVAS_FONTS, 6, true,
            2, "#444"
        )

        layers.ui3.ctx.globalAlpha = 1;
    }
}

/**
 * @param {Board} board 
 */
function create_end_round_particles(board, not_losing_player) {
    // losing_player might be null
    // player display format is 2 per row
    let format_x_offset = 64;
    let format_y_offset = 128;

    let collected_players = [];
    board.starting_players.forEach(p => {
        if (!collected_players.find(p2 => p.id == p2.id))
            collected_players.push(p);
    })

    let ypos = Math.round((canvas_height / 2) + -format_y_offset * ((Math.floor(board.starting_players.length / 2) - 1) * 0.5));

    let total_duration = 4.5;
    let first_expl = true;

    for (let i=0; i<collected_players.length; i++) {
        let player = collected_players[i];
        let dir_sign = i % 2 == 0 ? -1 : 1;
        let xpos = Math.round((canvas_width / 2) + (format_x_offset * dir_sign));

        let lives_spacing = 48;
        // Icon should be the icon of the first player ball for that player
        let representative_ball = board.starting_ball_classes[
            board.starting_players.findIndex(pl => pl.id == player.id)
        ];
        let representative_col = board.starting_cols[
            board.starting_players.findIndex(pl => pl.id == player.id)
        ];
        let icon = entity_sprites.get(`icon_${representative_ball.ball_name.toLowerCase()}`);
        if (!icon) {
            icon = entity_sprites.get("unknown");
        }

        let txt = "";
        let player_balls = [];
        board.starting_players.forEach((p, index) => {
            if (p.id == player.id)
                player_balls.push(board.starting_ball_classes[index])
        });

        if (player_balls[0])
            txt += player_balls[0].ball_name;

        if (player_balls[1])
            txt += ` +${player_balls.length-1}`;

        function make_sp_text(txtsize, txt, dir_sign, ypos_plus=0) {
            let txt_pos_mod = 0;
            if (dir_sign == -1) {
                txt_pos_mod = -txt.length * (txtsize / 2) * 0.5;
                txt_pos_mod += (txtsize / 1);
            } else {
                txt_pos_mod = txt.length * (txtsize / 2) * 0.5;
                txt_pos_mod -= (txtsize / 1);
            }

            let pos = new Vector2(xpos + txt_pos_mod, ypos - 32 + ypos_plus);
            let sp = board.spawn_particle(new TextParticle(
                pos, 1, txt, Colour.from_array(representative_col),
                board, txtsize, total_duration
            ), pos);
            sp.add_component(new FadeOutParticleComponent(
                board, total_duration - 0.5, 1
            )).add_component(new FadeInParticleComponent(
                board, 0.25, 1
            ))
            sp.screen_space = true;
        }

        make_sp_text(22, txt, dir_sign);

        let n = board.lives[player.id];
        if (player.id != not_losing_player?.id)
            n++;

        make_sp_text(22, "____".repeat(n), dir_sign, 4);

        for (let lc=0; lc<board.lives[player.id]; lc++) {
            let xt = xpos + (lives_spacing * lc * dir_sign);
            let sp = board.spawn_particle(new Particle(
                new Vector2(xt, ypos), 0, 2,
                icon, 0, total_duration, true
            ), new Vector2(xt, ypos));
            sp.add_component(new FadeOutParticleComponent(
                board, total_duration - 0.5, 1
            )).add_component(new FadeInParticleComponent(
                board, 0.25, 1
            ))
            sp.screen_space = true;
        }

        if (not_losing_player && player.id != not_losing_player?.id && board.lives[player.id] >= 0) {
            // it lost a life, so display it here but with shakingcomponent
            let xt = xpos + (lives_spacing * (board.lives[player.id]) * dir_sign);
            let sp = board.spawn_particle(new Particle(
                new Vector2(xt, ypos), 0, 2,
                icon, 0, total_duration - 2, true
            ), new Vector2(xt, ypos));
            sp.screen_space = true;
            sp.add_component(new FadeInParticleComponent(
                board, 0.25, 1
            )).add_component(new ShakingComponent(
                board, 0, 0.01, true, 4
            ));

            let yp = ypos + 0;
            board.set_timer(new Timer(_ => {
                let p = new Vector2(xt + 16, yp - 16);
                let sp = board.spawn_particle(new Particle(
                    p, 0, 8,
                    entity_sprites.get("explosion"), 12, 10, false
                ), p);
                sp.screen_space = true;
            }, total_duration - 2.5));

            if (first_expl) {
                board.set_timer(new Timer(_ => {
                    play_audio("explosion", 0.08);
                }, total_duration - 2.5));
                first_expl = false;
            }
        }

        if (i % 2 == 1) {
            ypos += format_y_offset;
        }
    }
}

function make_default_player(pid) {
    return {
        id: pid,
        stats: {
            damage_bonus: 1,
            defense_bonus: 1,
            ailment_resistance: 1,

            timespeed_mult: 1,
        }
    }
}

let old_camera_target = null;
let old_zoom_target = null;

function set_camera_targets(pos, zoom, pos_intens, zoom_intens) {
    if (!old_camera_target) {
        old_camera_target = camera_position_target;
    }

    if (!old_zoom_target) {
        old_zoom_target = camera_zoom_target;
    }

    camera_zoom_target = zoom;
    camera_position_target = pos;

    camera_zoom_lerp_intens = zoom_intens;
    camera_position_lerp_intens = pos_intens;
}

function fix_camera_targets() {
    old_camera_target = camera_position_target;
    old_zoom_target = camera_zoom_target;
}

function reset_camera_targets() {
    camera_zoom_target = old_zoom_target;
    camera_position_target = old_camera_target;
}

let last_frame = Date.now();

let colliding_parries = new Set();
let colliding_proj2projs = new Set();

const default_max_game_duration = 300;
const default_board_size = 512 * 16;
let BOARD_SIZE = default_board_size;

let game_normal_col = new Colour(8, 8, 8, 255);
let game_end_col = new Colour(36, 0, 0, 255);

let game_speed_mult = 1;
let game_paused = false;
let game_subticks = 0;  // for fixed-time

// if fps is at least this much different from the expected,
// start applying correction
let game_fps_threshold = 5;
let game_fps_catchup_modifier = 1;

let total_steps = 0;

let starting_fullpause_timeout = 0;
let fullpause_timeout = 0;
let opening_state = {};

let last_frame_start = 0;
let music_start_time = 0;

function game_loop() {
    if (!user_skipped_superlazy_pause && superlazy_audios_awaited > 0) {
        if (!user_skipped_superlazy_pause && board) {
            document.getElementById("game_superlazyload_popup").classList.remove("nodisplay");
        }

        last_frame_start = Date.now();

        // We're waiting for superlazy audio loading, so don't continue the game loop until they're done
        window.requestAnimationFrame(game_loop);
        return;
    }

    if (fn_on_next_gametick) {
        fn_on_next_gametick();
        fn_on_next_gametick = null;
    }

    framecount++;

    // discard any frames 50ms or longer for fps calcs (likely anomalous)
    let filtered_frame_times = last_frame_times.filter(f => f < 50);
    let avg_frame_time = filtered_frame_times.reduce((a, b) => a + b, 0) / filtered_frame_times.length;
    fps_current = 1000/avg_frame_time;

    let frame_start_time = Date.now();

    if (match_cancel_enqueued) {
        match_cancel_enqueued = false;
        exit_battle(false);
    }

    if (board && render) {
        if (need_stwp_recache) {
            get_wtsp_stwp();
            if (BALL_RENDERING_METHOD != BALL_RENDERING_METHODS.VECTOR) {
                board.balls.forEach(ball => ball.setup_aero_light_lookup_table());
            }

            need_stwp_recache = false;
            bg_changed = true;
        }

        if (board.duration > board.max_game_duration && !switched_to_endgame_col) {
            switched_to_endgame_col = true;
            bg_changed = true;
            render_game(board, (frame_start_time - last_frame_start), keys_down["KeyQ"], false, game_end_col);
        } else {
            render_game(board, (frame_start_time - last_frame_start), keys_down["KeyQ"], false);
        }

        if (fullpause_timeout > 0) {
            render_opening(board, (frame_start_time - last_frame_start));
        } else {
            render_postopening(board);
            render_descriptions(board);
            
            if (mysterious_powers_enabled)
                render_mysterious_powers(board);

            if (new_year)
                render_watermark();  // new year uses watermark code to fade it so need to rerun it during games
        }

        render_combo_info(board);
        if (board.powerups_enabled)
            render_powerup_info(board);

        if (AERO_BACKGROUND == AERO_BACKGROUNDS.PARALLAX_GRID && local && show_playingaround_warning)
            render_just_playing_around_warning();
    }
    
    // render_diagnostics(board);
    
    let render_end_time = Date.now();

    let calc_start_time = Date.now();
    let delta_time = calc_start_time - last_calc_time;
    last_calc_time = calc_start_time;

    // clean up old audio
    audio_playing = audio_playing.filter(audio => !audio.ended);
    
    if (board) {
        last_death_sound_cooldown -= delta_time / 1000;

        let game_delta_time = delta_time;
        let speed_mult = game_speed_mult;
        game_fps_catchup_modifier = 1;

        if (game_paused) {
            speed_mult *= 0;
        }

        fullpause_timeout -= delta_time / 1000;
        if (fullpause_timeout > 0) {
            speed_mult *= 0;
        }

        if (board.forced_time_deltas == 0) {
            // delta_time can be maximum 50ms when running realtime
            game_delta_time = Math.min(game_delta_time, 50);
        } else {
            // if forced, set to forced
            game_delta_time = board.forced_time_deltas;

            // now let's calculate our catchup modifier if needed
            // and add it to speed_mult
            let expected_fps = board.expected_fps;
            let expected_fps_diff = Math.abs(expected_fps - fps_current);
            if (expected_fps_diff > game_fps_threshold) {
                // we need to multiply the game speed so that it reaches the threshold
                // e.g. expected 144fps, running 60fps => run 144/60 = 2.4x faster
                game_fps_catchup_modifier = expected_fps / fps_current;

                speed_mult *= game_fps_catchup_modifier;
            }
        }

        let temporary_modifiers = 1;
        if (keys_down["KeyE"]) {
            speed_mult /= 8;
            temporary_modifiers /= 8;
        }

        if (keys_down["KeyF"]) {
            speed_mult *= 8;
            temporary_modifiers *= 8;
        }

        if (keys_down["KeyR"] ^ searching) {
            speed_mult *= 512;
            temporary_modifiers *= 512;
        }

        update_sim_speed_display(temporary_modifiers);

        let phys_gran = PHYS_GRANULARITY;
        let coll_gran = COLL_GRANULARITY;
        let cps = COLLS_PER_FRAME;

        // realtime does things differently (interpolates frames),
        // fixed-time doesn't have that luxury
        let num_repeats = 1;

        if (board.forced_time_deltas == 0) {
            phys_gran *= speed_mult;
            game_delta_time *= speed_mult;

            cps = phys_gran / coll_gran;
        } else {
            game_subticks += speed_mult;
            num_repeats = Math.floor(game_subticks);
            game_subticks -= num_repeats;
        }

        // the "for" component only comes into effect when we're fixed-time
        for (let tick_repeats=0; tick_repeats<num_repeats; tick_repeats++) {
            // debugger;
            total_steps++;

            // COLL_GRANULARITY => do collision checks every N physics steps
            let times = phys_gran;

            // if cutscene time stop is enabled, skip this completely
            // and trigger an alternative timer step for only cutscene timers
            let time_stopped = false;
            if (cutscene_time_stop_dur > 0) {
                cutscene_time_stop_dur -= game_delta_time / 1000;
                times = 0;
                time_stopped = true;

                if (board)
                    board.timers_step(game_delta_time / 1000, true)
                
                if (board)
                    board.duration_plus_cutscenes += game_delta_time / 1000;
            }

            for (let i=0; i<times; i++) {
                board.physics_step(game_delta_time / (1000 * phys_gran));

                if ((i+1) % coll_gran == 0) {
                    let coll_game_delta_time = game_delta_time / (1000 * cps);

                    // if multiple weapons collide, the first one takes priority
                    let hitstop = 0;

                    // tension
                    board.tension_step(coll_game_delta_time);

                    // powerups (test code for the moment)
                    if (board.powerups_enabled) {
                        board.powerups_step(coll_game_delta_time);
                    }

                    // triggers
                    board.timers_step(coll_game_delta_time);

                    // projectile weaponsteps
                    board.projectiles.forEach(projectile => {
                        projectile.weapon_step(board, coll_game_delta_time)
                    })

                    // parrying (weapon on weapon)
                    colliding_parries.clear();
                    board.balls.forEach(ball => {
                        if (ball.skip_physics || !ball.collision)
                            return;  // skip_physics balls should completely stop

                        if (ball.invuln_duration <= 0) {
                            board.balls.forEach(other => {
                                if (other.skip_physics || !other.collision)
                                    return;  // skip_physics balls should completely stop

                                if (colliding_parries.has((ball.id * 10000000) + other.id) || ball.allied_with(other)) {
                                    return;
                                }

                                if (ball.id != other.id) {
                                    let colliding_pairs = ball.check_weapon_to_weapon_hit_from(other);

                                    if (colliding_pairs.length > 0) {
                                        colliding_parries.add((ball.id * 10000000) + other.id);
                                        colliding_parries.add((other.id * 10000000) + ball.id);

                                        let colliding_pair = colliding_pairs[0];

                                        let source_index = colliding_pair[0];
                                        let other_index = colliding_pair[1];

                                        let source_weapon = ball.weapon_data[source_index];
                                        let other_weapon = other.weapon_data[other_index];

                                        // 
                                        //  ## Particle effects and hit position calculation
                                        //
                                        let source_hitbox_position = colliding_pair[2][0];
                                        let other_hitbox_position = colliding_pair[2][1];

                                        let source_coll_index = colliding_pair[3][0];
                                        let other_coll_index = colliding_pair[3][1];

                                        // impact position is:
                                        // source position + (difference vector * size proportion * distance proportion)
                                        let source_hitbox = source_weapon.hitboxes[source_coll_index];
                                        let other_hitbox = other_weapon.hitboxes[other_coll_index];

                                        let total_hitbox_size = (source_hitbox.radius * source_weapon.size_multiplier) + (other_hitbox.radius * other_weapon.size_multiplier);
                                        let hitbox_distance = source_hitbox_position.distance(other_hitbox_position);

                                        let distance_proportion = hitbox_distance / total_hitbox_size;
                                        let size_proportion = (source_hitbox.radius * source_weapon.size_multiplier) / total_hitbox_size;

                                        let difference_vector = other_hitbox_position.sub(source_hitbox_position);
                                        let impact_position = source_hitbox_position.add(difference_vector.mul(distance_proportion * size_proportion));

                                        let parry_particle = "parry";
                                        if (ball.custom_parry_particle) {
                                            parry_particle = ball.custom_parry_particle;
                                        } else if (other.custom_parry_particle) {
                                            parry_particle = other.custom_parry_particle;
                                        }

                                        let particle = new Particle(
                                            impact_position, (ball.position.sub(other.position)).angle() - (Math.PI * 0.5), 2,
                                            entity_sprites.get(parry_particle), 30, 4, false
                                        )

                                        board.spawn_particle(particle, impact_position);

                                        //
                                        // Rest of logic
                                        //
                                        
                                        // parry causes an explosive force of the balls away from each other
                                        // plus the directions of the weapons reverse
                                        ball.reverse_weapon(source_index);
                                        other.reverse_weapon(other_index);

                                        ball.parry_weapon(source_index, other, other_index);
                                        other.parry_weapon(other_index, ball, source_index);

                                        let diff_vec = other.position.sub(ball.position).normalize();

                                        // we're going to get the magnitude of the directions, *0.25,
                                        // add *0.75 of the difference vector, and remultiply
                                        let share = 0.75;

                                        let ball_diff_add = diff_vec.mul(-share);
                                        let other_diff_add = ball_diff_add.mul(-1);

                                        let ball_mag = ball.velocity.magnitude();
                                        let other_mag = other.velocity.magnitude();

                                        if (ball_mag != 0) {
                                            let new_ball_velocity = ball.velocity.div(ball_mag).mul(1 - share).add(ball_diff_add).normalize().mul(ball_mag)
                                            ball.set_velocity(new_ball_velocity);

                                            if (ball.jiggling_enabled()) {
                                                ball.add_jiggle_force(
                                                    ball_mag * ball.jiggle_parry_force_mult,
                                                    new_ball_velocity.angle() - deg2rad(90)
                                                );
                                            }
                                        }

                                        if (other_mag != 0) {
                                            let new_other_velocity = other.velocity.div(other_mag).mul(1 - share).add(other_diff_add).normalize().mul(other_mag)
                                            other.set_velocity(new_other_velocity);

                                            if (other.jiggling_enabled()) {
                                                other.add_jiggle_force(
                                                    other_mag * other.jiggle_parry_force_mult,
                                                    new_other_velocity.angle() - deg2rad(90)
                                                );
                                            }
                                        }

                                        ball.last_hit = 1;
                                        other.last_hit = 1;

                                        ball.apply_invuln(BALL_INVULN_DURATION);
                                        other.apply_invuln(BALL_INVULN_DURATION);

                                        // if either ball has a custom parry sound, use that - if both do, use the first
                                        if (ball.custom_parry_sound || other.custom_parry_sound) {
                                            let snd = ball.custom_parry_sound || other.custom_parry_sound;
                                            let gain_mul = (ball.parry_gain_mul || other.parry_gain_mul) || null;
                                            if (snd) {
                                                play_audio(snd, gain_mul);
                                            }
                                        } else {
                                            play_audio("parry", 0.07);
                                        }
                                    }
                                }
                            });
                        }
                    })

                    // projectile parrying (weapon on projectile)
                    board.balls.forEach(ball => {
                        if (ball.skip_physics || !ball.collision)
                            return;  // skip_physics balls should completely stop

                        // don't check our own team's projectiles
                        let projectiles = board.projectiles.filter(projectile => 
                            projectile.can_hit_ball(ball, true)
                        );
                        
                        let intersecting_projectiles = ball.check_weapon_to_projectiles_hits(projectiles);

                        let play_parried_audio = false;
                        intersecting_projectiles.forEach(projectile_data => {
                            let projectile = projectile_data[1];
                            let parry_weapon_index = projectile_data[0];

                            if (!projectile.parriable) {
                                return;
                            }

                            // if the projectile is hitscan AND colliding with both the ball and the weapon,
                            // only parry it if the closest weapon hitbox is closer to the origin than the ball
                            if (projectile instanceof HitscanProjectile) {
                                let ball_hit_by_projectile = ball.check_projectiles_hit_from([projectile]);
                                if (ball_hit_by_projectile.length > 0) {
                                    // get a list of the weapon's hitboxes
                                    let source_weapon = ball.weapon_data[parry_weapon_index];

                                    let weapon_offset = ball.get_weapon_offset(parry_weapon_index);
                                    let hitboxes_offsets = ball.get_hitboxes_offsets(parry_weapon_index);

                                    let closest_weapon_hitbox_dist = Number.POSITIVE_INFINITY;
                                    hitboxes_offsets.forEach((offset, index) => {
                                        let hitbox_pos = ball.position.add(weapon_offset).add(offset);
                                        let hitbox_dist = hitbox_pos.sqr_distance(projectile.position);

                                        // we also need to take into account hitbox radius (take away hitbox square radius from dist)
                                        closest_weapon_hitbox_dist = Math.min(closest_weapon_hitbox_dist, hitbox_dist - compat_pow(source_weapon.hitboxes[index].radius, 2));
                                    })

                                    // now compare. we only parry if closest_weapon_hitbox_dist is smaller
                                    let ball_dist = ball.position.sqr_distance(projectile.position);

                                    if (ball_dist < closest_weapon_hitbox_dist) {
                                        return;
                                    }
                                }
                            }

                            // 
                            //  ## Particle effects and hit position calculation
                            //
                            let ball_hitbox_position = projectile_data[2][0];
                            let proj_hitbox_position = projectile_data[2][1];

                            let ball_coll_index = projectile_data[3][0];
                            let proj_coll_index = projectile_data[3][1];

                            let ball_weapon_data = ball.weapon_data[parry_weapon_index];

                            // impact position is:
                            // source position + (difference vector * size proportion * distance proportion)
                            let ball_hitbox = ball_weapon_data.hitboxes[ball_coll_index];
                            let proj_hitbox = projectile.hitboxes[proj_coll_index];

                            // there is a very low chance that multiple projectiles will hit a breaking potion in the same frame.
                            // this will crash if we don't protect here against it
                            // OR FOOD PROJECTILES
                            if (ball_hitbox && proj_hitbox) {
                                let total_hitbox_size = (ball_hitbox.radius * ball_weapon_data.size_multiplier) + (proj_hitbox.radius * projectile.size);
                                let hitbox_distance = ball_hitbox_position.distance(proj_hitbox_position);

                                let distance_proportion = hitbox_distance / total_hitbox_size;
                                let size_proportion = (ball_hitbox.radius * ball_weapon_data.size_multiplier) / total_hitbox_size;

                                let difference_vector = proj_hitbox_position.sub(ball_hitbox_position);
                                let impact_position = ball_hitbox_position.add(difference_vector.mul(distance_proportion * size_proportion));

                                let parry_particle = "parry";
                                if (ball.custom_parry_particle) {
                                    parry_particle = ball.custom_parry_particle;
                                }

                                let particle = new Particle(
                                    impact_position, (ball.position.sub(projectile.position)).angle() - (Math.PI * 0.5), 2,
                                    entity_sprites.get(parry_particle), 30, 4, false
                                )

                                board.spawn_particle(particle, impact_position);
                            }

                            //
                            // Rest of logic
                            //

                            if (ball.invuln_duration <= 0 && projectile.play_parried_audio) {
                                play_parried_audio = true;
                            }

                            // board will clean it up
                            projectile.get_parried(ball);

                            ball.reverse_weapon(parry_weapon_index);
                            ball.parry_projectile(parry_weapon_index, projectile);
                            
                            projectile.source.get_projectile_parried(ball, projectile);

                            // we actually move the ball in the direction the projectile was travelling
                            let diff_vec = projectile.direction;

                            // we're going to get the magnitude of the directions, *0.25,
                            // add *0.25 of the difference vector, and remultiply
                            let share = 0.25;

                            let ball_diff_add = diff_vec.mul(share);
                            let ball_mag = ball.velocity.magnitude();

                            if (ball_mag != 0) {
                                new_ball_velocity = ball.velocity.div(ball_mag).mul(1 - share).add(ball_diff_add).normalize().mul(ball_mag);
                                ball.set_velocity(new_ball_velocity);

                                if (ball.jiggling_enabled()) {
                                    ball.add_jiggle_force(
                                        ball_mag * ball.jiggle_parry_force_mult,
                                        new_ball_velocity.angle() - deg2rad(90)
                                    );
                                }
                            }
                            
                            ball.last_hit = 1;
                            
                            ball.apply_invuln(BALL_INVULN_DURATION * 0.5);
                        })

                        if (play_parried_audio) {
                            if (ball.custom_projectile_parry_sound) {
                                play_audio(ball.custom_projectile_parry_sound);
                            } else {
                                play_audio("parry2", 0.07);
                            }
                        }
                    });

                    let impact_sounds = 0;

                    // hitting (weapon on ball)
                    board.balls.forEach(ball => {
                        if (ball.skip_physics || !ball.collision)
                            return;  // skip_physics balls should completely stop

                        if (ball.invuln_duration <= 0 && ball.gets_hit) {
                            // OK to check for hits (not in invuln window)
                            board.balls.forEach(other => {
                                if (other.skip_physics || !other.collision || !other.can_hit)
                                    return;  // skip_physics balls should completely stop

                                // make sure we don't check collisions with our own team
                                if (!ball.allied_with(other)) {
                                    let colliding_weapons = ball.check_weapons_hit_from(other);
                                    let should_hit = colliding_weapons.length > 0;
                                    // now ask the ball if i should hit it
                                    should_hit = should_hit && ball.try_get_hit(other);

                                    if (should_hit) {
                                        let weapon_index = colliding_weapons[0][0];  // ignore all others
                                        let other_weapon = other.weapon_data[weapon_index];

                                        // 
                                        //  ## Particle effects and hit position calculation
                                        //
                                        let other_hitbox_position = colliding_weapons[0][1];

                                        let other_coll_index = colliding_weapons[0][2];

                                        // impact position is:
                                        // source position + (difference vector * size proportion * distance proportion)
                                        let other_hitbox = other_weapon.hitboxes[other_coll_index];

                                        let total_hitbox_size = (ball.radius) + (other_hitbox.radius * other_weapon.size_multiplier);
                                        let hitbox_distance = ball.position.distance(other_hitbox_position);

                                        let distance_proportion = hitbox_distance / total_hitbox_size;
                                        let size_proportion = (ball.radius) / total_hitbox_size;

                                        let difference_vector = other_hitbox_position.sub(ball.position);
                                        let impact_position = ball.position.add(difference_vector.mul(distance_proportion * size_proportion));

                                        let particle = new Particle(
                                            impact_position, 0, 2,
                                            entity_sprites.get("hit"), 16, 4, false
                                        )

                                        board.spawn_particle(particle, impact_position);

                                        //
                                        // Rest of logic
                                        //

                                        ball.last_hit = 0;
                                        let result = other.hit_other(ball, weapon_index);
                                        ball.last_damage_source = other;
                                        
                                        if (!result.snd) {
                                            if (impact_sounds < 4) {
                                                if (result.dmg >= 8) {
                                                    impact_sounds++;
                                                    play_audio("impact_heavy", 0.09);
                                                } else {
                                                    impact_sounds++;
                                                    play_audio("impact", 0.09);
                                                }
                                            }
                                        } else {
                                            // always play special impact sounds
                                            impact_sounds++;
                                            play_audio(result.snd, result.gain);
                                        }

                                        // Jiggle
                                        if (ball.jiggling_enabled()) {
                                            do_jelly_weapon_hit(board, ball, other, impact_position, weapon_index, result);
                                        }

                                        // TODO - need to at this point do accounting on damage taken/dealt,
                                        // and end the game / remove balls if they die

                                        hitstop = Math.max(hitstop, result.hitstop ?? 0);
                                    }
                                }
                            })
                        }
                    })

                    // projectile hitting (projectile on ball)
                    board.balls.forEach(ball => {
                        if (ball.skip_physics || !ball.collision || !ball.gets_hit)
                            return;  // skip_physics balls should completely stop

                        if (ball.invuln_duration <= 0) {
                            // don't check our own projectiles
                            let projectiles = board.projectiles.filter(projectile => 
                                projectile.can_hit_ball(ball)
                            );

                            let intersecting_projectiles = ball.check_projectiles_hit_from(projectiles);
                            
                            // same rules as normal thing except we go through the get_hit_by for projectiles instead
                            // and delete the projectile
                            intersecting_projectiles.forEach(projectile_data => {
                                if (this.invuln_duration > 0) {
                                    // LOL this is broken... TODO remove in next balance patch
                                    return;  // don't care if now invuln
                                }

                                let projectile = projectile_data[0];
                                
                                if (!ball.try_get_hit_by_projectile(projectile)) {
                                    return;
                                }

                                let impact_position = null;
                                if (!projectile.no_hit_particles) {
                                    // 
                                    //  ## Particle effects and hit position calculation
                                    //
                                    let proj_hitbox_position = projectile_data[1];

                                    let proj_coll_index = projectile_data[2]

                                    // impact position is:
                                    // source position + (difference vector * size proportion * distance proportion)
                                    let proj_hitbox = projectile.hitboxes[proj_coll_index];

                                    let total_hitbox_size = (ball.radius) + (proj_hitbox.radius * projectile.size);
                                    let hitbox_distance = ball.position.distance(proj_hitbox_position);

                                    let distance_proportion = hitbox_distance / total_hitbox_size;
                                    let size_proportion = (ball.radius) / total_hitbox_size;

                                    let difference_vector = proj_hitbox_position.sub(ball.position);
                                    impact_position = ball.position.add(difference_vector.mul(distance_proportion * size_proportion));

                                    let particle = new Particle(
                                        impact_position, 0, 2 * (projectile.hit_particles_override_sizemul ?? 1),
                                        entity_sprites.get(projectile.hit_particles_override ?? "hit"),
                                        16, 4, false
                                    )

                                    board.spawn_particle(particle, impact_position);
                                }

                                //
                                // Rest of logic
                                //

                                ball.last_hit = 0;
                                let result = projectile.source.hit_other_with_projectile(ball, projectile);
                                projectile.hit_ball(ball, coll_game_delta_time);
                                ball.last_damage_source = projectile.source;

                                if (!result.mute) {
                                    if (!result.snd) {
                                        if (impact_sounds < 4) {
                                            if (result.dmg >= 8) {
                                                impact_sounds++;
                                                play_audio("impact_heavy", 0.09);
                                            } else {
                                                impact_sounds++;
                                                play_audio("impact", 0.09);
                                            }
                                        }
                                    } else {
                                        // always play special impact sounds
                                        impact_sounds++;
                                        play_audio(result.snd, result.gain);
                                    }
                                }

                                // Jiggle
                                if (impact_position && ball.jiggling_enabled()) {
                                    do_jelly_projectile_hit(board, ball, projectile, impact_position, result);
                                }

                                hitstop = Math.max(hitstop, result.hitstop ?? 0);
                            });
                        }
                    })

                    // projectile collisions (projectile on projectile)
                    colliding_proj2projs.clear()
                    board.projectiles.forEach(projectile => {
                        if (!projectile.active || !projectile.collides_other_projectiles) 
                            return;

                        let projectiles_in_scope = board.projectiles.filter(other => 
                            projectile.can_hit_projectile(other)
                        );

                        let projectiles_colliding = projectile.check_projectiles_colliding(projectiles_in_scope);
                        projectiles_colliding = projectiles_colliding.filter(proj => !colliding_proj2projs.has(proj.id + (1000000 * projectile.id)))

                        projectiles_colliding.forEach(proj_data => {
                            let proj = proj_data[0];

                            let proj_hitboxes = structuredClone(proj.hitboxes);
                            let projectile_hitboxes = structuredClone(projectile.hitboxes);

                            if (proj.parriable) {
                                projectile.hit_other_projectile(proj);
                            }
                            if (projectile.parriable) {
                                proj.hit_other_projectile(projectile);
                            }
                            colliding_proj2projs.add(proj.id + (1000000 * projectile.id));

                            // if either projectile was active and now isn't, play a thud and show the particle effect
                            // Also do this if either set of hitboxes is now blank
                            if ((!proj.active || !projectile.active) && !(proj_hitboxes.length == 0 || projectile_hitboxes == 0)) {
                                // 
                                //  ## Particle effects and hit position calculation
                                //
                                let projectile_hitbox_position = proj_data[1][0];
                                let proj_hitbox_position = proj_data[1][1];

                                let projectile_coll_index = proj_data[2][0];
                                let proj_coll_index = proj_data[2][1];

                                // impact position is:
                                // source position + (difference vector * size proportion * distance proportion)
                                let projectile_hitbox = projectile_hitboxes[projectile_coll_index];
                                let proj_hitbox = proj_hitboxes[proj_coll_index];

                                let total_hitbox_size = (projectile_hitbox.radius * projectile.size) + (proj_hitbox.radius * proj.size);
                                let hitbox_distance = projectile_hitbox_position.distance(proj_hitbox_position);

                                let distance_proportion = hitbox_distance / total_hitbox_size;
                                let size_proportion = (projectile_hitbox.radius * projectile.size) / total_hitbox_size;

                                let difference_vector = proj_hitbox_position.sub(projectile_hitbox_position);
                                let impact_position = projectile_hitbox_position.add(difference_vector.mul(distance_proportion * size_proportion));

                                let particle = new Particle(
                                    impact_position, (proj.position.sub(projectile.position)).angle() - (Math.PI * 0.5), 2,
                                    entity_sprites.get("parry"), 30, 4, false
                                )

                                board.spawn_particle(particle, impact_position);

                                //
                                // Rest of logic
                                //

                                play_thud();
                            }
                        });
                    })

                    // if the board duration is past the max duration, deal 5dps to all balls
                    if (board.duration > board.max_game_duration) {
                        board.balls.forEach(ball => ball.lose_hp(25 * coll_game_delta_time, "endgame"));
                    }

                    // cull any dead balls
                    board.balls = board.balls.filter(ball => {
                        // keep skip_physics balls around
                        if (ball.skip_physics) {
                            return true
                        }

                        if (ball.hp > 0) {
                            return true;
                        } else {
                            let result = ball.die();
                            if (ball.linked_hat_particle) {
                                ball.linked_hat_particle.lifetime = 999999999;
                            }

                            if (!result.skip_default_explosion) {
                                do_jelly_explosion(board, ball);
                                ball.do_default_explosion();
                            }

                            return false;
                        }
                    });

                    // board.hitstop_time = Math.max(hitstop, board.hitstop_time);
                }
            }

            if (board)
                board.particles_step(game_delta_time, time_stopped);
            
            // mysterious powers
            // ....
            if (board && lmb_down) {
                if (mysterious_powers_enabled) {
                    let m_info = MYSTERIOUS_POWER_INFO[current_mysterious_power.name];
                    let power = current_mysterious_power.power;

                    m_info.effect_hold(board, power, game_position, game_delta_time);
                }
            }
            // ....

            // macintosh aesthetic comets
            if (board && AERO_BACKGROUND == AERO_BACKGROUNDS.MACINTOSH) {
                macintosh_comets_timer -= game_delta_time / 1000;
                if (macintosh_comets_timer <= 0) {
                    let local_random = get_seeded_randomiser(board.duration.toString());
                    
                    macintosh_comets_timer += random_float(...macintosh_comets_delays, local_random);

                    // spawn a comet
                    let pos = new Vector2(board.size.x * -0.1, random_float(0.08, 0.7, local_random) * board.size.y)
                    let vel = new Vector2(random_float(1250, 2250, local_random), 0);

                    board.spawn_particle(new MacintoshCometParticle(
                        pos, 0, random_float(0.9, 1.8, local_random), entity_sprites.get("comet1"),
                        9, 15, true, vel, board
                    ), pos);
                }

                macintosh_star_timer -= game_delta_time / 1000;
                while (macintosh_star_timer <= 0) {
                    let local_random = get_seeded_randomiser(board.duration.toString());

                    macintosh_star_timer += random_float(...macintosh_star_delays, local_random);

                    let cnt = random_int(...macintosh_star_counts, local_random);
                    for (let i=0; i<cnt; i++) {
                        let pos = new Vector2(
                            random_float(0, 1, local_random) * board.size.x,
                            random_float(0, 0.75, local_random) * board.size.y
                        );

                        let part = board.spawn_particle(new AilmentParticle(
                            pos, 0, random_float(0.5, 1, local_random),
                            entity_sprites.get("macintosh_star"),
                            random_float(2, 6, local_random)
                        ), pos)

                        part.render_behind = true;
                        part.opacity = random_float(0.7, 1, local_random);
                    }
                }
            }

            ending_game = false;
            if (board?.remaining_players().length <= 1) {
                board.ultimates_paused = true;

                if (ending_game_timer <= 0) {
                    // this means if _max is >0, there will always be at least one frame of "grace period"
                    if (music_audio && music_audio[3] && !triggered_game_end_mus) {
                        if (do_roguelike_postgame && roguelike_failed) {
                            stop_music();

                            board.set_cutscene_timer(new Timer(b => {
                                play_audio("sp_lose1", 0.2);
                            }, 0.5));

                            board.set_cutscene_timer(new Timer(b => {
                                play_music("upusen_daydream_drive_cut", 0.15)
                            }, 5));
                        } else {
                            if (music_audio[3].startsWith("mm_")) {
                                let maud = music_audio[3];

                                // stop_music();
                                let gains = [0.2, 0.15, 0.11, 0.125];
                                let musicid = Number.parseInt(maud[3])-1;
                                fade_out_audio(music_audio[0].source, gains[musicid], 0.3);

                                board.set_cutscene_timer(new Timer(b => {
                                    play_audio(maud + "e", gains[musicid] + 0.05);
                                }, 0.6))
                            } else if (do_roguelike_postgame && !triggered_game_end_mus) {
                                play_audio("mahjong_jingle_win");

                                stop_music();
                            }
                        }
                    }
                    
                    ending_game = true;
                    triggered_game_end_mus = true;
                }

                if (cutscene_time_stop_dur <= 0)
                    ending_game_timer -= game_delta_time;
            } else {
                if (board)
                    board.ultimates_paused = false;
                
                ending_game_timer = ending_game_timer_max;
            }

            // Lives. Ignore this if board's life count is <= 1.
            if (ending_game && board?.max_lives > 1) {
                if (board.respawn_cinematic) {
                    // just pass
                    ending_game = false;
                } else {
                    let remaining_players = board?.remaining_players();
                    let restarting = true;
                    if (remaining_players.length == 1) {
                        Object.keys(board.lives).forEach(k => {
                            if (k != remaining_players[0]?.id) {
                                board.lives[k]--;
                            }
                        })
                        
                        if (Object.keys(board.lives).every(k => {
                            return board.lives[k] <= 0 || k == remaining_players[0]?.id
                        })) {
                            restarting = false;
                        }
                    } else {
                        // it's 0 - draw
                    }

                    if (restarting) {
                        board.set_timer(new Timer(_ => {
                            let destroyed_balls = [];
                            board.balls.forEach(b => {
                                // board.spawn_particle(new Particle(
                                //     b.position, 0, 1 * (b.radius / 512), entity_sprites.get("explosion_small"), 12, 3, false
                                // ), b.position);

                                destroyed_balls.push(b);
                            })

                            board.balls = [];
                            
                            let cols_objs = board.starting_cols.map(cd => Colour.from_array(cd));
                            let balls = spawn_game_balls(
                                board,
                                board.starting_ball_classes,
                                cols_objs,
                                board.starting_players,
                                board.starting_levels,
                                board.starting_positions,
                                board.starting_skins,
                                false
                            ).balls;

                            balls.forEach(b => {
                                b.skip_physics = true;
                            });

                            board.set_timer(new Timer(_ => {
                                balls.forEach(b => {
                                    b.display = true;
                                    board.spawn_particle(new Particle(
                                        b.position, 0, 1 * (b.radius / 512),
                                        entity_sprites.get("explosion_small"), 12, 3, false
                                    ), b.position);
                                });
                            }, 0.125));

                            board.set_timer(new Timer(_ => {
                                balls.forEach(b => {
                                    b.skip_physics = false;
                                    b.add_velocity(
                                        random_on_circle(
                                            random_float(512 * 5, 512 * 10, board.random),
                                            board.random
                                        )
                                    )
                                });

                                // Duration and duration_plus_cutscenes are not reset.
                                // This is intentional, because in this case the time limit
                                // applies for the whole match.
                                // The reset is designed to be a reasonably complete,
                                // but not fully complete, reset.
                                // Timers aren't reset. My advice? Don't have timers that run forever! Idiot!
                                board.projectiles = [];
                                board.particles = [];
                                play_audio("battle_royale_gong");
                                if (music_audio[3].startsWith("mm_")) {
                                    play_appropriate_music(board, true, false, board.duration);
                                }

                                board.respawn_cinematic = false;
                                triggered_game_end_mus = false;
                            }, 1.1));

                            destroyed_balls.forEach((db, index) => {
                                let target_new_ball = board.balls.find(ball => ball.spawned_index == db.spawned_index);

                                if (target_new_ball) {
                                    for (let i=0; i<16; i++) {
                                        board.spawn_particle(new EnergyBurstParticle(
                                            db.position, 0.6, entity_sprites.get("railgun_point"),
                                            0, 16, true,
                                            25000, 120000,
                                            target_new_ball,
                                            db.colour,
                                            4, 2, 0, true
                                        ), db.position)
                                    }
                                }
                            });
                        }, 6));
                    } else {
                        board.set_timer(new Timer(_ => {
                            board.respawn_cinematic = false;
                            board.max_lives = 0;
                            // stop_music();
                            // play_audio("cirqus_victory_mega");
                        }, 5));
                    }

                    board.set_timer(new Timer(_ => {
                        let sp = board.spawn_particle(new Particle(
                            new Vector2(canvas_width / 2, canvas_height / 2), 0, canvas_width * 2,
                            entity_sprites.get("black"), 0, 5, true
                        ), new Vector2(canvas_width / 2, canvas_height / 2));
                        sp.add_component(new FadeOutParticleComponent(
                            board, 5 - 0.5, 0.75
                        )).add_component(new FadeInParticleComponent(
                            board, 0.25, 0.75
                        ));
                        sp.screen_space = true;
                    }, 0.7));

                    board.set_timer(new Timer(_ => {
                        create_end_round_particles(board, remaining_players[0]);
                    }, 1.2));

                    board.balls.forEach(b => {
                        b.takes_damage = false;
                    });
                    
                    ending_game = false;
                    board.respawn_cinematic = true;
                }
            }

            if (ending_game) {
                let players = board.remaining_players();
                if (players.length > 0) {
                    board.get_all_player_balls(players[0]).forEach(ball => ball.takes_damage = false);

                    board.balls.forEach(ball => {
                        if (ball.player.id != players[0].id) {
                            ball.hp = 0;
                        }
                    })
                }

                if (window.location.href.startsWith("file://") && extend_end_for_vote) {
                    muted = match_end_timeout < 14000;
                }

                match_end_timeout -= game_delta_time;
                board.attempt_energy_conservation = false;
                
                if (searching) {
                    match_end_timeout -= game_delta_time * 10;
                }

                // "animation"
                render_victory(board, match_end_timeout);

                let threshold = 0;
                if (do_roguelike_postgame) {
                    threshold = 1750;
                }

                if (match_end_timeout <= threshold) {
                    if (!muted && !roguelike_failed) {
                        reset_audio_buffer();
                    
                        document.querySelector("#loading_prompt").classList.add("hidden");
                    }

                    if (board.remaining_players().length == 1 && winrate_tracking) {
                        searched_games++;
                        let winning_balls = board.get_all_player_balls(board.remaining_players()[0]).filter(ball => ball.show_stats);
                        if (winning_balls.length >= 1) {
                            let winning_ball = winning_balls[0];
                            let winning_ball_class = selectable_balls_for_random.find(t => winning_ball instanceof t);

                            let losing_balls = start_balls.filter(b => b.name != winning_ball_class.name);
                            
                            if (losing_balls.length >= 1) {
                                let winning_ball_index = selectable_balls_for_random.findIndex(t => winning_ball instanceof t);
                                let losing_ball_index = selectable_balls_for_random.findIndex(t => losing_balls[0].name == t.name);
                                
                                win_matrix[winning_ball_index][losing_ball_index] += 1;
                            }

                            if (readable_table) {
                                displayelement.textContent = (" ".repeat(12) + selectable_balls_for_random.map(t => t.name.padEnd(12)).join("") + "\n" + win_matrix.map((a, i) => `${selectable_balls_for_random[i].name.padEnd(12)}` + a.map((b, j) => `${b === 0 ? "-" : b}`.padEnd(12)).join("")).join("\n"));
                            } else {
                                displayelement.textContent = (win_matrix.map(t => t.map(v => v == 0 ? "-" : v).join("\t")).join("\n"));
                            }

                            // to get wins of ball, get row
                            // to get losses, get col
                            let html = "";
                            selectable_balls_for_random.forEach((classobj, index) => {
                                let wins = win_matrix[index].reduce((p,c) => p+c, 0);
                                let losses = win_matrix.map(t => t[index]).reduce((p,c) => p+c, 0);;
                                let total = wins + losses;
                                let winrate = wins / total;

                                let lerp_to = winrate > 0.5 ? Colour.blue : Colour.red;
                                let lerp_amt = Math.min(1, Math.max(Math.abs(winrate-0.5)-0.02, 0) * 20);

                                let remarks = "";
                                if (index == 0) {
                                    remarks = `               ${searched_games.toLocaleString()} total games`
                                }

                                if (index == 2) {
                                    remarks = `               ~${Math.round(searched_games / selectable_balls_for_random.length).toLocaleString()} per ball`
                                }

                                html += `${classobj.name.padEnd(24)}${wins.toFixed(0).padStart(4)} / ${total.toFixed(0).padEnd(8)}<span style="background-color: ${Colour.dgreen.lerp(lerp_to, lerp_amt).css()}">${isNaN(winrate) ? "   -   " : ((winrate * 100).toFixed(2)+"%").padEnd(8)}</span><span>${remarks}</span><br>`;
                            });

                            document.querySelector("#game_winrates").innerHTML = html;

                            let html2 = "";

                            selectable_balls_for_random.forEach((class1, index1) => {
                                selectable_balls_for_random.forEach((class2, index2) => {
                                    // class1 wr vs class2
                                    let wins = win_matrix[index1][index2];
                                    let losses = win_matrix[index2][index1];
                                    let total = wins + losses;
                                    let winrate = wins / total;

                                    let lerp_to = winrate > 0.5 ? Colour.blue : Colour.red;
                                    let lerp_amt = Math.min(1, Math.max(Math.abs(winrate-0.5)-0.1, 0) * 5);

                                    html2 += `<span style="background-color: ${Colour.dgreen.lerp(lerp_to, lerp_amt).css()}"> ${isNaN(winrate) ? "   -   " : ((winrate * 100).toFixed(2)+"%").padEnd(7)}</span>`;
                                })

                                html2 += "<br>";
                            });

                            document.querySelector("#game_winrates_split").innerHTML = html2;
                        }
                    }
                    
                    exit_battle(true);
                    break;
                }
            }
        }

        if (board) {
            switch (camera_mode) {
                case CAMERA_MODES.BR_FOLLOW: {
                    let c_random = camera_data.c_random ?? get_seeded_randomiser(board.random_seed);
                    let follow_target = camera_data.follow_target ?? 0;
                    let follow_timeout = camera_data.follow_timeout ?? random_float(6000, 14000, c_random);
                    follow_timeout -= delta_time;
                    if (follow_timeout < 0) {
                        follow_timeout = random_float(6000, 14000, c_random);
                        follow_target = (follow_target + 1) % board.balls.length;
                        while (!(board.balls[follow_target] && board.balls[follow_target].show_stats)) {
                            follow_target = (follow_target + 1) % board.balls.length;
                        }
                    }

                    view_offset = view_offset.lerp(
                        board.balls[follow_target].position.mul(-1).add(board.size.mul(0.5 / zoom_level)),
                        1 - Math.pow(0.01, delta_time / 1000)
                    );

                    camera_data.c_random = c_random;
                    camera_data.follow_target = follow_target;
                    camera_data.follow_timeout = follow_timeout;

                    break;
                }
            }

            camera_operation_timeout -= (delta_time / 1000);
            if (camera_operation_timeout <= 0) {
                camera_operation_timeout += camera_operation_timeout_max;

                if (camera_zoom_target) {
                    let old_zoom = zoom_level;
                    zoom_level = lerp(zoom_level, camera_zoom_target, 1 - Math.pow(
                        camera_zoom_lerp_intens, delta_time / 1000
                    ));

                    if (Math.abs(old_zoom - zoom_level) / old_zoom > 0.0001) {
                        need_stwp_recache = true;
                    }
                }

                if (camera_position_target) {
                    // lerp target is in worldspace, view_offset is in screenspace
                    let ss_target = camera_position_target.mul(-1).add(board.size.mul(0.5 / zoom_level));

                    view_offset = view_offset.lerp(
                        ss_target,
                        1 - Math.pow(camera_position_lerp_intens, delta_time / 1000)
                    );

                    bg_changed = true;
                }
            }
        }
    }

    // gambling :3
    if (screen_open == "gambling") {
        gambling_money_display = lerp(gambling_money_display, gambling_money, 1 - Math.pow(0.01, delta_time / 1000))
        if (Math.abs(gambling_money_display - gambling_money) < 0.5) {
            gambling_money_display = gambling_money;
        }
        update_gambling_money();
    }

    let calc_end_time = Date.now();

    time_deltas.push(delta_time);
    time_deltas = time_deltas.slice(-120);

    render_durations.push(render_end_time - frame_start_time);
    render_durations = render_durations.slice(-120);

    calc_durations.push(calc_end_time - render_end_time);
    calc_durations = calc_durations.slice(-120);

    let frame_end_time = Date.now();
    let time_since_last_frame = frame_end_time - last_frame_time;
    last_frame_time = frame_end_time;
    last_frame_start = frame_start_time;

    last_frame_times.push(time_since_last_frame);
    last_frame_times = last_frame_times.slice(-120);

    // next frame should arrive (1000/fps) ms later, so get the time left and compare it with the end time
    let expected_next_frame = frame_start_time + (1000/fps_current);
    let time_to_wait = Math.max(0, expected_next_frame-last_frame_time);

    wait_durations.push(time_to_wait);
    wait_durations = wait_durations.slice(-120);

    window.requestAnimationFrame(game_loop);
}
