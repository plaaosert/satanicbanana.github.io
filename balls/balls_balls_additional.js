class ThirteenLongswordsBall extends WeaponBall {
    static ball_name = "13 Longswords";

    static AVAILABLE_SKINS = [
        "Tentacle"
    ]

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "13 Longswords";
        this.description_brief = "Has 13 longswords that each do 2 damage and are also on fire.";
        this.level_description = "This ball has no levelup effect.";
        this.max_level_description = "This ball has no awakening effect.";
        this.quote = "Thanks to @XxRodxXr for the deranged idea.";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#ab9f9d")

        this.tier = TIERS.S;
        this.category = CATEGORIES.SILLY;
        this.tags = [
            TAGS.MELEE,
            TAGS.DEFENSIVE
        ];

        this.weapon_data = new Array(13).fill("").map(_ => new BallWeapon(1, "LONGSORD", [
            {pos: new Vector2(116, 72), radius: 8},
            {pos: new Vector2(100, 72), radius: 8},
            {pos: new Vector2(80, 74), radius: 8},
            {pos: new Vector2(64, 74), radius: 8},
            {pos: new Vector2(48, 74), radius: 8},
            {pos: new Vector2(32, 72), radius: 8},
            {pos: new Vector2(16, 68), radius: 8},
        ]))

        this.damage_base = 2;
        this.speeds_range = [80, 240];

        this.speeds = new Array(this.weapon_data.length).fill(0).map(_ => random_float(...this.speeds_range, this.board.random));
        
        for (let i=0; i<this.weapon_data.length; i++) {
            if (i % 2 == 1) {
                this.reverse_weapon(i);
            }
        }

        this.explosions_num = 4;
        this.explosions_range_per_sord = [0,4];
        this.explosions_delay_max = 0.02;
        this.explosions_delay = this.explosions_delay_max;
    }

    set_skin(skin_name) {
        super.set_skin(skin_name);

        switch (skin_name) {
            case "Tentacle":
                this.weapon_data.forEach(w => w.sprite += "_tentacle");
                // TODO also make it spawn bubble particles instead of fire
                // TODO add this to all other longsords
                break;
        }
    }

    weapon_step(board, time_delta) {
        // rotate the weapon
        for (let i=0; i<this.weapon_data.length; i++) {
            this.rotate_weapon(i, this.speeds[i] * time_delta);
        }

        this.explosions_delay -= time_delta;
        while (this.explosions_delay < 0) {
            this.explosions_delay += this.explosions_delay_max;

            for (let i=0; i<this.explosions_num; i++) {
                for (let wp=0; wp<this.weapon_data.length; wp++) {
                    let wp_offset = this.get_weapon_offset(wp);
                    let hitboxes = this.get_hitboxes_offsets(wp);

                    let times = random_int(...this.explosions_range_per_sord, this.board.random);
                    for (let n=0; n<times; n++) {
                        let hitbox_index = random_int(0, hitboxes.length, this.board.random);

                        let pos = this.position.add(wp_offset.add(hitboxes[hitbox_index]));
                        this.board.spawn_particle(new Particle(
                            pos, random_float(0, Math.PI * 2, this.board.random), 0.1, entity_sprites.get("explosion"), 24, 3, false, 0, true
                        ), pos);
                    }
                }
            }
        }
    }

    hit_other(other, with_weapon_index) {
        let dmg = this.damage_base;
        let result = super.hit_other(other, with_weapon_index, dmg);

        return result;
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Damage: ${this.damage_base.toFixed(2)}`
        )
        this.write_desc_line(
            `Longswords: ${this.weapon_data.length}`
        )
        this.write_desc_line(
            `Longswords: lit up on fire`
        )
    }
}

class AStickBall extends WeaponBall {
    static ball_name = "A Stick";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "A Stick";
        this.description_brief = "Has a stick that does 75 damage.";
        this.level_description = "This ball has no levelup effect.";
        this.max_level_description = "This ball has no awakening effect.";
        this.quote = "Thanks to @XxRodxXr for the deranged idea.";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#B68E65");

        this.tier = TIERS.S;
        this.category = CATEGORIES.SILLY;
        this.tags = [
            TAGS.MELEE,
            TAGS.OFFENSIVE
        ];

        this.weapon_data = [
            new BallWeapon(1, "stick", [
                {pos: new Vector2(88, 66), radius: 10},
                {pos: new Vector2(68, 74), radius: 10},
                {pos: new Vector2(48, 74), radius: 10},
                {pos: new Vector2(32, 72), radius: 10},
                {pos: new Vector2(16, 68), radius: 10},
            ])
        ];

        this.damage_base = 75
        this.speed = 160;
    }

    weapon_step(board, time_delta) {
        // rotate the weapon
        this.rotate_weapon(0, this.speed * time_delta);
    }

    hit_other(other, with_weapon_index) {
        let dmg = this.damage_base;
        let result = super.hit_other(other, with_weapon_index, dmg);

        result.snd = "strongpunch";

        return result;
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Damage: ${this.damage_base.toFixed(2)}`
        )
        this.write_desc_line(
            `Stick: That's what it is`
        )
    }
}


class ThirteenSticksBall extends WeaponBall {
    static ball_name = "13 Sticks";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "13 Sticks";
        this.description_brief = "Has 13 sticks that do 75 damage.";
        this.level_description = "This ball has no levelup effect.";
        this.max_level_description = "This ball has no awakening effect.";
        this.quote = "You need to think a bit more outside the box to win.";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#986B41");

        this.tier = TIERS.ULTRA;
        this.category = CATEGORIES.SILLY;
        this.tags = [
            TAGS.MELEE,
            TAGS.BALANCED,
        ];

        this.weapon_data = new Array(13).fill("").map(_ => new BallWeapon(1, "stick", [
            {pos: new Vector2(88, 66), radius: 10},
            {pos: new Vector2(68, 74), radius: 10},
            {pos: new Vector2(48, 74), radius: 10},
            {pos: new Vector2(32, 72), radius: 10},
            {pos: new Vector2(16, 68), radius: 10},
        ]))

        this.speeds_range = [60, 160]

        this.speeds = new Array(this.weapon_data.length).fill(0).map(_ => random_float(...this.speeds_range, this.board.random));
        
        for (let i=0; i<this.weapon_data.length; i++) {
            if (i % 2 == 1) {
                this.reverse_weapon(i);
            }
        }

        this.damage_base = 75;
    }

    weapon_step(board, time_delta) {
        // rotate the weapon
        for (let i=0; i<this.weapon_data.length; i++) {
            this.rotate_weapon(i, this.speeds[i] * time_delta);
        }
    }

    hit_other(other, with_weapon_index) {
        let dmg = this.damage_base;
        let result = super.hit_other(other, with_weapon_index, dmg);

        result.snd = "strongpunch";

        return result;
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Damage: ${this.damage_base.toFixed(2)}`
        )
        this.write_desc_line(
            `Sticks: Lots (${this.weapon_data.length} to be exact)`
        )
    }
}


class GreatsordBall extends WeaponBall {
    static ball_name = "GREATSORD";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "GREATSORD";
        this.description_brief = "Has a GREATSORD that does 50 damage.";
        this.level_description = "This ball has no levelup effect.";
        this.max_level_description = "This ball has no awakening effect.";
        this.quote = "Requested by @TheGlimGuy.";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#718691")

        this.tier = TIERS.SPLUS;
        this.category = CATEGORIES.SILLY;
        this.tags = [
            TAGS.MELEE,
            TAGS.OFFENSIVE
        ];

        this.weapon_data = [
            new BallWeapon(2, "SORD_berserk", [
                {pos: new Vector2(100, 58), radius: 12},
                {pos: new Vector2(80, 64), radius: 16},
                {pos: new Vector2(64, 64), radius: 16},
                {pos: new Vector2(48, 64), radius: 16},
                {pos: new Vector2(32, 64), radius: 16},
                {pos: new Vector2(16, 64), radius: 16},
            ])
        ];

        this.damage_base = 50;
        this.speed = 20;
        
        this.custom_parry_sound = "CLANG";
        this.custom_projectile_parry_sound = "CLANG";
    }

    weapon_step(board, time_delta) {
        // rotate the weapon
        this.rotate_weapon(0, this.speed * time_delta);
    }

    hit_other(other, with_weapon_index) {
        let dmg = this.damage_base;
        let result = super.hit_other(other, with_weapon_index, dmg);

        result.snd = "CLANG";

        return result;
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Damage: ${this.damage_base.toFixed(2)}`
        )
        this.write_desc_line(
            `SORD: Great`
        )
    }
}


class ExtralongswordBall extends WeaponBall {
    static ball_name = "Extralongsword";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "Extralongsword";
        this.description_brief = "Has an extralongsword that does 10 damage and is also on fire.";
        this.level_description = "This ball has no levelup effect.";
        this.max_level_description = "This ball has no awakening effect.";
        this.quote = "Suggested by @_Olar_.";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#918171")

        this.tier = TIERS.S;
        this.category = CATEGORIES.SILLY;
        this.tags = [
            TAGS.MELEE,
            TAGS.BALANCED
        ];

        this.weapon_data = new Array(1).fill("").map(_ => new BallWeapon(3, "LONGSORD", [
            {pos: new Vector2(116, 72), radius: 8},
            {pos: new Vector2(100, 72), radius: 8},
            {pos: new Vector2(80, 74), radius: 8},
            {pos: new Vector2(64, 74), radius: 8},
            {pos: new Vector2(48, 74), radius: 8},
            {pos: new Vector2(32, 72), radius: 8},
            {pos: new Vector2(16, 68), radius: 8},
        ]))

        this.damage_base = 10
        this.speeds_range = [160, 160];

        this.speeds = new Array(this.weapon_data.length).fill(0).map(_ => random_float(...this.speeds_range, this.board.random));
        
        for (let i=0; i<this.weapon_data.length; i++) {
            if (i % 2 == 1) {
                this.reverse_weapon(i);
            }
        }

        this.explosions_num = 12;
        this.explosions_range_per_sord = [0,4];
        this.explosions_delay_max = 0.02;
        this.explosions_delay = this.explosions_delay_max;
    }

    weapon_step(board, time_delta) {
        // rotate the weapon
        for (let i=0; i<this.weapon_data.length; i++) {
            this.rotate_weapon(i, this.speeds[i] * time_delta);
        }

        this.explosions_delay -= time_delta;
        while (this.explosions_delay < 0) {
            this.explosions_delay += this.explosions_delay_max;

            for (let i=0; i<this.explosions_num; i++) {
                for (let wp=0; wp<this.weapon_data.length; wp++) {
                    let wp_offset = this.get_weapon_offset(wp);
                    let hitboxes = this.get_hitboxes_offsets(wp);

                    let times = random_int(...this.explosions_range_per_sord, this.board.random);
                    for (let n=0; n<times; n++) {
                        let hitbox_index = random_int(0, hitboxes.length, this.board.random);

                        let maxn = this.weapon_data[wp].hitboxes[hitbox_index].radius * this.weapon_data[wp].size_multiplier;
                        let variance = random_on_circle(random_float(0, maxn, this.board.random), this.board.random);

                        let pos = this.position.add(wp_offset.add(hitboxes[hitbox_index])).add(variance);
                        this.board.spawn_particle(new Particle(
                            pos, random_float(0, Math.PI * 2, this.board.random), 0.1 * (this.weapon_data[wp].size_multiplier / WEAPON_SIZE_MULTIPLIER), entity_sprites.get("explosion"), 24, 3, false, 0, true
                        ), pos);
                    }
                }
            }
        }
    }

    hit_other(other, with_weapon_index) {
        let dmg = this.damage_base;
        let result = super.hit_other(other, with_weapon_index, dmg);

        return result;
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Damage: ${this.damage_base.toFixed(2)}`
        )
        this.write_desc_line(
            `Longswords: 1`
        )
        this.write_desc_line(
            `But also very long`
        )
    }
}


class SuperDummyBall extends WeaponBall {
    // transforms into unarmedball when it takes a hit
    static ball_name = "Super Dummy";
    
    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
        
        this.name = "Super Dummy";
        this.description_brief = "Has no weapons. Starts on 25 HP, gains more max HP per level (+25 per level).";
        this.level_description = "Gains more max HP per level (+25 per level).";
        this.max_level_description = "Constantly heals based on missing HP (max 50%/s)";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.red;

        this.tier = TIERS.DISMAL;
        this.category = CATEGORIES.SILLY;
        this.tags = [

        ];

        this.entry_animation = "load";
        this.entry_animation_offset = ANIMATION_STANDARD_DATA[this.entry_animation].offset;
        this.entry_animation_keyframes = ANIMATION_STANDARD_DATA[this.entry_animation].keyframes;
    
        this.max_hp = 25 + (this.level * 25);
        this.hp = this.max_hp;

        this.heal_speed = 0;
        if (this.level >= AWAKEN_LEVEL) {
            this.heal_speed = 0.5;
        }
    }

    weapon_step(board, time_delta) {
        let heal_speed = this.max_hp * (this.heal_speed * (1 - (this.hp / this.max_hp)));

        this.hp = Math.min(this.max_hp, this.hp + (heal_speed * time_delta));
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Max HP: ${this.max_hp}`
        )
    }
}


class SuperNeedleBall extends NeedleBall {
    static ball_name = "Super Needle";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed, can_clone=true, splitcnt=0) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed, can_clone);

        this.name = "Super Needle";
        this.description_brief = "Same as Needle in every way, but children can copy too.";
        this.level_description = "Increases split chance and reduces HP lost from splitting.";
        this.max_level_description = "Applies poison instead for 1s each. Poison deals the full DOT for its duration and refreshes when stacked.";
        this.quote = "Many thanks for your kind donation! It's always hard getting food\non the table as a mother of six trillion.";
    
        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.splitcnt = splitcnt;
        
        this.category = CATEGORIES.SILLY;
        this.default_colour = this.default_colour.lerp(Colour.black, 0.2);

        this.tier = TIERS.APLUS;
        if (level >= AWAKEN_LEVEL) {
            this.tier = TIERS.S;
        }

        this.set_radius(this.radius * Math.pow(0.75, this.splitcnt));
        this.weapon_data.forEach(w => w.size_multiplier *= Math.pow(0.6, this.splitcnt));
    }

    clone_chance() {
        let c = this.board.random();
        if (this.can_clone && c < this.split_chance) {
            let hp_proportion = Math.floor(this.hp * this.split_ratio);

            if (hp_proportion > 0) {
                let new_ball = new this.constructor(
                    this.board,
                    this.mass, this.radius, this.colour, this.bounce_factor,
                    this.friction_factor, this.player, this.level, this.reversed,
                    true, this.splitcnt + 1
                );

                new_ball.hp = hp_proportion * 4;
                new_ball.apply_invuln(BALL_INVULN_DURATION);

                if (christmas) {
                    let hat_particle = new Particle(new_ball.position, 0, new_ball.radius / this.radius, entity_sprites.get("festive red hat"), 0, 99999, false);
                    board.spawn_particle(hat_particle, new_ball.position);

                    new_ball.linked_hat_particle = hat_particle;
                }

                if (true) {
                    let hp_lost = hp_proportion - (hp_proportion * this.split_hp_save);

                    this.lose_hp(hp_lost, this);
                }

                new_ball.show_stats = false;

                this.board?.spawn_ball(new_ball, this.position);

                new_ball.add_impulse(random_on_circle(random_float(6000, 10000, this.board.random), this.board.random));

                this.children.push(new_ball);
                new_ball.parent = this;
            }
        }
    }
}


class SuperDaggerBall extends WeaponBall {
    static ball_name = "super dagger";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "super dagger";
        this.description_brief = "Same as dagger but with... 67... daggers that all function independently.";
        this.level_description = "Same as dagger.";
        this.max_level_description = "Same as dagger... shudders";
        this.quote = "help.";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#c9776b") // need to inherit dagger

        this.tier = TIERS.SPLUS;
        this.category = CATEGORIES.SILLY;

        this.entry_animation = "teleport";
        this.entry_animation_offset = ANIMATION_STANDARD_DATA[this.entry_animation].offset;
        this.entry_animation_keyframes = ANIMATION_STANDARD_DATA[this.entry_animation].keyframes;

        this.weapon_data = [
            ...new Array(67).fill(0).map(_ => {return new BallWeapon(1, "dagger", [
                {pos: new Vector2(64, 64), radius: 12},
                {pos: new Vector2(48, 68), radius: 12},
                {pos: new Vector2(32, 64), radius: 12},
                {pos: new Vector2(16, 56), radius: 12},
                {pos: new Vector2(0, 48), radius: 12},
            ])})
        ];

        this.firing_offsets = [
            new Vector2(24, 0)
        ]

        this.damage_base = 1;
        this.damages = [
            ...new Array(67).fill(0).map(
                _ => this.damage_base
            )
        ]

        this.speed_range = [240, 480];
        this.speeds_base = [
            ...new Array(67).fill(0).map(
                _ => random_float(...this.speed_range, this.board.random)
            )
        ];

        this.speeds = [
            ...this.speeds_base.map(s => s)
        ];

        this.hit_decays = [
            ...new Array(67).fill(0)
        ];

        this.projectiles_cooldowns = [
            ...new Array(67).fill(0)
        ];
        
        this.projectiles_cooldowns_max = [
            ...new Array(67).fill(0.2)
        ];

        this.proj_damage_base = 1;
        this.proj_speeds = [
            ...new Array(67).fill(0)
        ];

        this.hit_decay_max = 1.5 + (0.025 * this.level);
    }

    weapon_step(board, time_delta) {
        // rotate the weapon
        for (let i=0; i<this.weapon_data.length; i++) {
            this.rotate_weapon(i, this.speeds[i] * time_delta);

            this.hit_decays[i] -= time_delta;
            if (this.hit_decays[i] < 0) {
                this.speeds[i] = lerp(this.speeds[i], this.speeds_base[i], 1 - compat_pow(0.25, time_delta));
                this.damages[i] = lerp(this.damages[i], 1, 1 - compat_pow(0.25, time_delta));
            }

            if (this.level >= AWAKEN_LEVEL) {
                this.projectiles_cooldowns_max[i] = 0.5 / (this.speeds_base[i] / 500);
                this.proj_speeds[i] = 9000 + (100 / this.projectiles_cooldowns_max[i]);

                if (this.speeds_base[i] >= 1000) {
                    this.projectiles_cooldowns[i] -= time_delta;
                    if (this.projectiles_cooldowns[i] <= 0) {
                        this.projectiles_cooldowns[i] = this.projectiles_cooldowns_max[i];

                        let firing_offset = this.firing_offsets[0].mul(this.weapon_data[i].size_multiplier).rotate(this.weapon_data[i].angle);
                        let fire_pos = this.position.add(firing_offset);

                        board.spawn_projectile(
                            new DaggerAwakenProjectile(
                                this.board,
                                this, 0, fire_pos, this.proj_damage_base, 1,
                                new Vector2(1, 0).rotate(this.weapon_data[i].angle),
                                this.proj_speeds[i], this.velocity.mul(0)
                            ), fire_pos
                        )
                    }
                }
            }
        }
    }

    hit_other(other, with_weapon_index) {
        let result = super.hit_other(other, with_weapon_index, this.damages[with_weapon_index]);

        this.speeds[with_weapon_index] *= 2;
        this.damages[with_weapon_index] *= 1.5;

        this.hit_decays[with_weapon_index] = this.hit_decay_max

        return result;
    }

    hit_other_with_projectile(other, with_projectile) {
        let result = super.hit_other_with_projectile(other, with_projectile);

        if (with_projectile.source_weapon_index != 999) {
            this.hitstop = 0;
            other.hitstop = 0;
            other.invuln_duration = 0;
        }

        return result;
    }

    get_projectile_parried(parrier, projectile) {
        parrier.invuln_duration = 0;
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Don't say I never gave you anything.`
        )

        this.write_desc_line(
            `Fastest dagger: ${Math.max(...this.speeds).toFixed(0)}deg/s`
        )
    }
}

class BerserkerBall extends WeaponBall {
    static ball_name = "Berserker";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "Berserker";
        this.description_brief = "@plaaoballsit's passive the lower it gets the more strength and speed it gets // It's ability to down slam create a shockwave in a big radius stunning the opponent for 2 seconds only against the wall or whatever wall to freeze the enemy btw. // The downside it's bigger and easier to hit // Cd 5 sec ig // Base hp 115?";
        this.quote = "Thanks @jaydeniskandar9185.";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#f369fa")

        this.tier = TIERS.DISMAL;
        this.category = CATEGORIES.SILLY;
        this.tags = [
            TAGS.MELEE,
        ];

        this.weapon_data = [

        ];

        this.damage = 1;

        this.speed_cur = 100;

        this.down_slam_cooldown_max = 5;
        this.down_slam_cooldown = this.down_slam_cooldown_max;

        this.slamming = false;

        this.max_hp = 115;
        this.hp = this.max_hp;

        this.set_radius(this.radius * 1.25);
    }

    weapon_step(board, time_delta) {
        this.rotate_weapon(0, this.speed_cur * time_delta);

        this.down_slam_cooldown -= time_delta;
        if (this.down_slam_cooldown <= 0) {
            this.down_slam_cooldown = this.down_slam_cooldown_max;

            console.log("slam time");
            this.slamming = true;

            let particle = new Particle(this.position, Math.PI * 0.5, 1.5 * 1.25, entity_sprites.get("hand_punch_particles"), 16, 0.4, false);
            this.board.spawn_particle(particle, this.position);
        }

        if (this.slamming) {
            this.set_velocity(new Vector2(0, 17500));
        }
    }

    collide_wall() {
        if (this.slamming) {
            this.slamming = false;

            let proj = new BerserkerShockwaveProjectile(
                this.board, this, 0, this.position, 0, 5
            );

            this.board.spawn_projectile(proj, this.position);

            play_audio("wallhit");

            this.apply_hitstop(0.6);
            this.set_velocity(this.velocity.rotate(random_float(-Math.PI*0.5, Math.PI*0.5, this.board.random)));
        }
    }

    hit_other(other, with_weapon_index) {
        let result = super.hit_other(other, with_weapon_index, this.damage);

        return result;
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Down slam cooldown: ${this.down_slam_cooldown.toFixed(1)}s [${"#".repeat(Math.ceil((this.down_slam_cooldown / this.down_slam_cooldown_max) * 12)).padEnd(12)}]`
        )
    }
}


class BigBall extends DummyBall {
    static ball_name = "Big";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "Big";
        this.description_brief = "Add Big Ball. It's Big Ball. Big Ball.";
        this.max_level_description = "Wait... it can't be...";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.quote = "Thanks reft.";
        if (this.level >= AWAKEN_LEVEL) {
            this.quote = "It wasn't."
        }

        this.default_colour = default_cols[0];

        this.tier = TIERS.DISMAL;
        this.category = CATEGORIES.SILLY;
        this.tags = [

        ];

        if (this.level >= AWAKEN_LEVEL) {
            this.tags.push(TAGS.TRANSFORMING);
            this.tier = TIERS.ULTRA;
        }

        this.entry_animation = "load";
        this.entry_animation_offset = ANIMATION_STANDARD_DATA[this.entry_animation].offset;
        this.entry_animation_keyframes = ANIMATION_STANDARD_DATA[this.entry_animation].keyframes;

        this.shake_duration_max = 10.05;
        this.shake_shake_start = 0.5;
        this.shake_music_start = 0.5;
        this.shake_shake_duration = this.shake_duration_max - this.shake_shake_start;
        this.shake_flash_start = 8.75;
        this.shake_flash_duration = this.shake_duration_max - this.shake_flash_start;
        this.shake_current = 0;
        this.shake_intensity_max = 1000;
        this.shake_origin = null;
        this.transforming = false;
        this.done = false;

        this.weapon_data = [

        ];

        this.damage = 1;

        this.speed_cur = 100;

        this.max_hp = 2;
        this.hp = this.max_hp;

        this.set_radius(this.radius * 2);
        
        this.music_theme = "dog_theme";

        prepare_lazy_audio("dog_theme");
    }

    weapon_step(board, time_delta) {
        if (this.transforming && !this.done) {
            this.shake_current += time_delta
            if (this.board.unarmed_cinematic_played) {
                this.shake_current += time_delta * 1000;
            }

            if (!this.played_music && !this.board.unarmed_cinematic_played && this.shake_current >= this.shake_music_start) {
                play_music(this.music_theme);
                this.played_music = true;
            }

            if (this.shake_current <= this.shake_duration_max) {
                this.set_velocity(Vector2.zero);

                this.set_pos(this.shake_origin.add(
                    random_on_circle(
                        lerp(
                            0, 
                            this.shake_intensity_max, 
                            random_float(0, 1, this.independent_random) * (Math.max(0, (this.shake_current - this.shake_shake_start) / this.shake_shake_duration))
                        ),
                        this.board.random
                    )
                ))
                this.set_colour(this.original_colour.lerp(Colour.white, Math.max(0, (this.shake_current - this.shake_flash_start) / this.shake_flash_duration)));
            } else {
                // die unceremoniously!! lol!!!
                this.board.unarmed_cinematic_played = true;
                stop_music();
                play_audio("cat-laugh", 0.05);

                this.hp = 0;
                this.transforming = false;
                this.done = true;
                this.skip_physics = false;
                this.takes_damage = true;

                let b = this.board;
                b.set_timer(new Timer(() => {
                    b.balls.forEach(ball => {
                        ball.skip_physics = false;
                        ball.takes_damage = true;
                    });
                }, 0.1))
            }
        }

        for (let i=0; i<24; i++) {
            if (this.lifetime >= 5 * i) {
                this.board.achievements[`bigball_lifetime_gt_${i*5}s`] = true;
            }
        }
    }

    hit_other(other, with_weapon_index) {
        let result = super.hit_other(other, with_weapon_index, this.damage);

        return result;
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Big`
        )

        if (this.level >= AWAKEN_LEVEL) {
            this.write_desc_line(
                `But wait... it can't be...`, true
            )
        }
    }
}


class ShieldBall extends WeaponBall {
    static ball_name = "Sheld";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "Sheld";
        this.description_brief = "1.sheld ball! reflects all atacks AND have 10% chance to grow";
        this.quote = "Thanks @sPAIN_foru.";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#6ba9e3")

        this.tier = TIERS.C;
        this.category = CATEGORIES.SILLY;
        this.tags = [
            TAGS.MELEE,
            TAGS.DEFENSIVE,
        ];

        this.weapon_data = [
            new BallWeapon(1, "shield", [
                {pos: new Vector2(16, 64-16), radius: 16},

                {pos: new Vector2(16, 64), radius: 16},

                {pos: new Vector2(16, 64+16), radius: 16},
            ])
        ];

        this.damage = 2;

        this.speed_cur = 80;
    }

    weapon_step(board, time_delta) {
        this.rotate_weapon(0, this.speed_cur * time_delta);
    }

    hit_other(other, with_weapon_index) {
        let result = super.hit_other(other, with_weapon_index, this.damage);

        return result;
    }

    grow_chance() {
        if (this.board.random() < 0.1) {
            this.weapon_data[0].size_multiplier *= 1.1;
            this.weapon_data[0].size_multiplier = Math.min(128, this.weapon_data[0].size_multiplier);
            this.cache_hitboxes_offsets();
            this.cache_weapon_offsets();
        }
    }

    parry_weapon(with_weapon_index, other_ball, other_weapon_id) {
        super.parry_weapon(with_weapon_index, other_ball, other_weapon_id);

        this.grow_chance();
    }

    parry_projectile(with_weapon_index, projectile) {
        super.parry_projectile(with_weapon_index, projectile);

        // steal it!
        if (!(projectile instanceof ChakramProjectile)) {
            projectile.active = true;
            projectile.source = this;

            if (projectile instanceof StraightLineProjectile) {
                projectile.set_dir(projectile.direction.mul(-1));
            }

            if (projectile instanceof MagnumCoinProjectile) {
                projectile.proj_velocity.y *= -1;
            }
        }

        this.grow_chance();
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Reflects projectiles hit by the sheld.`
        )

        this.write_desc_line(
            `Damage: ${this.damage.toFixed(1)}`
        )

        this.write_desc_line(
            `Rotation speed: ${this.speed_cur.toFixed(0)} deg/s`
        )

        this.write_desc_line(
            `Size: ${(this.weapon_data[0].size_multiplier / WEAPON_SIZE_MULTIPLIER).toFixed(1)}x`
        )
    }
}


class GamblerBall extends WeaponBall {
    static ball_name = "Gambler";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "Gambler";
        this.description_brief = "gambler with gun (-1-101 damage,70-130hp,weaknes if miss 3 times,basicly chance from forsaken[T.L. i don't know what this is] but B A L L)";
        this.quote = "Thanks @sPAIN_foru.";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#b59638")

        this.tier = TIERS.S;
        this.category = CATEGORIES.SILLY;
        this.tags = [
            TAGS.RANGED,
            TAGS.OFFENSIVE,
            TAGS.PROJECTILES,
            TAGS.HITSCAN,
        ];

        this.entry_animation = "snipe";
        this.entry_animation_offset = ANIMATION_STANDARD_DATA[this.entry_animation].offset;
        this.entry_animation_keyframes = ANIMATION_STANDARD_DATA[this.entry_animation].keyframes;

        this.weapon_data = [
            new BallWeapon(0.5, "gun", [
                {pos: new Vector2(32, 64-10), radius: 16},
            ]),
        ];

        this.firing_offsets = [
            new Vector2(156, -16),
        ]

        this.proj_damage_base = [-1, 101];
        this.speed_base = 90;

        this.shot_cooldown_max = 0.5;
        this.shot_cooldown = this.shot_cooldown_max;

        this.weakness = false;
        this.dmg_mult = 1;
        this.weakness_cnt = 3;
        this.weakness_cnt_max = 3;
        this.weakness_dur_max = 5;
        this.weakness_dur = 0;

        this.max_hp = random_float(70, 130, this.board.random);
        this.hp = this.max_hp;
    }

    weapon_step(board, time_delta) {
        if (this.weakness) {
            this.weakness_dur -= time_delta;
            if (this.weakness_dur <= 0) {
                this.weakness = false;
                this.dmg_mult = !this.weakness ? 1 : 0.5;
                this.weakness_cnt = this.weakness_cnt_max;
            }
        }

        if (!this.weakness && this.weakness_cnt <= 0) {
            this.weakness = true;
            this.weakness_dur = this.weakness_dur_max;
            this.dmg_mult = !this.weakness ? 1 : 0.5;
        }

        // rotate the weapon
        this.rotate_weapon(0, this.speed_base * time_delta);
    
        this.shot_cooldown -= time_delta;

        if (this.shot_cooldown < 0) {
            this.shot_cooldown = this.shot_cooldown_max;

            // schut
            let firing_offset = this.firing_offsets[0].mul(this.weapon_data[0].size_multiplier).rotate(this.weapon_data[0].angle);
            let fire_pos = this.position.add(firing_offset);

            board.spawn_projectile(
                new GamblerProjectile(
                    this.board,
                    this, 0, fire_pos, this.dmg_mult * random_float(...this.proj_damage_base, this.board.random),
                    new Vector2(1, 0).rotate(this.weapon_data[0].angle).mul(10000).add(fire_pos), 0
                ), fire_pos
            )

            this.weakness_cnt--;

            // its too loud man
            // play_audio("gun1");
        }
    }

    hit_other(other, with_weapon_index) {
        return super.hit_other(other, with_weapon_index, 1);
    }

    hit_other_with_projectile(other, with_projectile) {
        let result = super.hit_other_with_projectile(other, with_projectile);

        if (with_projectile.source_weapon_index != 999) {
            if (!this.weakness) {
                this.weakness_cnt = this.weakness_cnt_max;
            }
        }

        return result;
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Bullet damage: ${this.proj_damage_base[0].toFixed(0)} - ${this.proj_damage_base[1].toFixed(0)}`
        )

        if (this.weakness) {
            this.write_desc_line(
                `Weakness: YES (${this.dmg_mult.toFixed(1)}x damage dealt)`
            )
            this.write_desc_line(
                `[${"<".repeat(Math.ceil(32 * this.weakness_dur / this.weakness_dur_max))}`
            )
        } else {
            this.write_desc_line(
                `Weakness: ${this.weakness_cnt.toFixed(0)} ${this.weakness_cnt == 1 ? "miss" : "misses"} remaining`
            )
        }
    }
}


class NotSoSuperDaggerBall extends WeaponBall {
    static ball_name = "not super dagger";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "not super dagger";
        this.description_brief = "Same as dagger but with 5 daggers that all function independently.";
        this.level_description = "Same as dagger.";
        this.max_level_description = "Same as dagger... shudders";
        this.quote = "Yup man just do whatever";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#c9776b") // same as dagger

        this.tier = TIERS.APLUS;
        this.category = CATEGORIES.SILLY;

        this.entry_animation = "teleport";
        this.entry_animation_offset = ANIMATION_STANDARD_DATA[this.entry_animation].offset;
        this.entry_animation_keyframes = ANIMATION_STANDARD_DATA[this.entry_animation].keyframes;

        this.weapon_data = [
            ...new Array(5).fill(0).map(_ => {return new BallWeapon(1, "dagger", [
                {pos: new Vector2(64, 64), radius: 12},
                {pos: new Vector2(48, 68), radius: 12},
                {pos: new Vector2(32, 64), radius: 12},
                {pos: new Vector2(16, 56), radius: 12},
                {pos: new Vector2(0, 48), radius: 12},
            ])})
        ];

        this.firing_offsets = [
            new Vector2(24, 0)
        ]

        this.damage_base = 1;
        this.damages = [
            ...new Array(5).fill(0).map(
                _ => this.damage_base
            )
        ]

        this.speed_range = [240, 480];
        this.speeds_base = [
            ...new Array(5).fill(0).map(
                _ => random_float(...this.speed_range, this.board.random)
            )
        ];

        this.speeds = [
            ...this.speeds_base.map(s => s)
        ];

        this.hit_decays = [
            ...new Array(5).fill(0)
        ];

        this.projectiles_cooldowns = [
            ...new Array(5).fill(0)
        ];
        
        this.projectiles_cooldowns_max = [
            ...new Array(5).fill(0.2)
        ];

        this.proj_damage_base = 1;
        this.proj_speeds = [
            ...new Array(5).fill(0)
        ];

        this.hit_decay_max = 1.5 + (0.025 * this.level);
    }

    weapon_step(board, time_delta) {
        // rotate the weapon
        for (let i=0; i<this.weapon_data.length; i++) {
            this.rotate_weapon(i, this.speeds[i] * time_delta);

            this.hit_decays[i] -= time_delta;
            if (this.hit_decays[i] < 0) {
                this.speeds[i] = lerp(this.speeds[i], this.speeds_base[i], 1 - compat_pow(0.25, time_delta));
                this.damages[i] = lerp(this.damages[i], 1, 1 - compat_pow(0.25, time_delta));
            }

            if (this.level >= AWAKEN_LEVEL) {
                this.projectiles_cooldowns_max[i] = 0.5 / (this.speeds_base[i] / 500);
                this.proj_speeds[i] = 9000 + (100 / this.projectiles_cooldowns_max[i]);

                if (this.speeds_base[i] >= 1000) {
                    this.projectiles_cooldowns[i] -= time_delta;
                    if (this.projectiles_cooldowns[i] <= 0) {
                        this.projectiles_cooldowns[i] = this.projectiles_cooldowns_max[i];

                        let firing_offset = this.firing_offsets[0].mul(this.weapon_data[i].size_multiplier).rotate(this.weapon_data[i].angle);
                        let fire_pos = this.position.add(firing_offset);

                        board.spawn_projectile(
                            new DaggerAwakenProjectile(
                                this.board,
                                this, 0, fire_pos, this.proj_damage_base, 1,
                                new Vector2(1, 0).rotate(this.weapon_data[i].angle),
                                this.proj_speeds[i], this.velocity.mul(0)
                            ), fire_pos
                        )
                    }
                }
            }
        }
    }

    hit_other(other, with_weapon_index) {
        let result = super.hit_other(other, with_weapon_index, this.damages[with_weapon_index]);

        this.speeds[with_weapon_index] *= 2;
        this.damages[with_weapon_index] *= 1.5;

        this.hit_decays[with_weapon_index] = this.hit_decay_max

        return result;
    }

    hit_other_with_projectile(other, with_projectile) {
        let result = super.hit_other_with_projectile(other, with_projectile);

        if (with_projectile.source_weapon_index != 999) {
            this.hitstop = 0;
            other.hitstop = 0;
            other.invuln_duration = 0;
        }

        return result;
    }

    get_projectile_parried(parrier, projectile) {
        parrier.invuln_duration = 0;
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Don't say I never gave you anything.`
        )

        this.write_desc_line(
            `Fastest dagger: ${Math.max(...this.speeds).toFixed(0)}deg/s`
        )
    }
}


class RailgunIfItLockedIn extends RailgunBall {
    static ball_name = "Railgun but good"

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);

        this.name = "Railgun but good"
        this.description_brief = "Same as Railgun but actually good";
        this.level_description = "Same as Railgun.";
        this.max_level_description = "Same as Railgun.";
        this.quote = "Ez";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.category = CATEGORIES.SILLY;

        this.default_colour = this.default_colour.lerp(Colour.black, 0.15);

        this.speed_base *= 5;

        this.shot_cooldown_max_base /= 25;
        this.shot_cooldown_max = this.shot_cooldown_max_base;
        this.shot_cooldown_rapidfire /= 25;
        this.shot_cooldown = this.shot_cooldown_max;
    }
}


class SwordAndShieldBall extends WeaponBall {
    static ball_name = "Sord and Sheld";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "Sord and Sheld";
        this.description_brief = "Maybe if the sword[sic] was just a little bigger it could defeat the 13 sticks? Perhaps a shield[sic] would help";
        this.quote = "Thanks @_Olar_ and @sPAIN_foru.";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#6594a3")

        this.tier = TIERS.S;
        this.category = CATEGORIES.SILLY;
        this.tags = [
            TAGS.MELEE,
            TAGS.DEFENSIVE,
        ];

        this.weapon_data = [
            new BallWeapon(1, "shield", [
                {pos: new Vector2(16, 64-16), radius: 16},

                {pos: new Vector2(16, 64), radius: 16},

                {pos: new Vector2(16, 64+16), radius: 16},
            ]),

            new BallWeapon(4, "LONGSORD", [
                {pos: new Vector2(116, 72), radius: 8},
                {pos: new Vector2(100, 72), radius: 8},
                {pos: new Vector2(80, 74), radius: 8},
                {pos: new Vector2(64, 74), radius: 8},
                {pos: new Vector2(48, 74), radius: 8},
                {pos: new Vector2(32, 72), radius: 8},
                {pos: new Vector2(16, 68), radius: 8},
            ])
        ];

        this.damage = 2;
        this.damage2 = 10;

        this.speed_cur = 80;
    
        this.explosions_num = 12;
        this.explosions_range_per_sord = [0,4];
        this.explosions_delay_max = 0.02;
        this.explosions_delay = this.explosions_delay_max;
    }

    weapon_step(board, time_delta) {
        this.rotate_weapon(0, this.speed_cur * time_delta);
        this.rotate_weapon(1, this.speed_cur * 2 * time_delta);

        this.explosions_delay -= time_delta;
        while (this.explosions_delay < 0) {
            this.explosions_delay += this.explosions_delay_max;

            for (let i=0; i<this.explosions_num; i++) {
                let wp = 1;
                let wp_offset = this.get_weapon_offset(wp);
                let hitboxes = this.get_hitboxes_offsets(wp);

                let times = random_int(...this.explosions_range_per_sord, this.board.random);
                for (let n=0; n<times; n++) {
                    let hitbox_index = random_int(0, hitboxes.length, this.board.random);

                    let maxn = this.weapon_data[wp].hitboxes[hitbox_index].radius * this.weapon_data[wp].size_multiplier;
                    let variance = random_on_circle(random_float(0, maxn, this.board.random), this.board.random);

                    let pos = this.position.add(wp_offset.add(hitboxes[hitbox_index])).add(variance);
                    this.board.spawn_particle(new Particle(
                        pos, random_float(0, Math.PI * 2, this.board.random), 0.1 * (this.weapon_data[wp].size_multiplier / WEAPON_SIZE_MULTIPLIER), entity_sprites.get("explosion"), 24, 3, false, 0, true
                    ), pos);
                }
            }
        }
    }

    hit_other(other, with_weapon_index) {
        let result = super.hit_other(other, with_weapon_index, with_weapon_index == 0 ? this.damage : this.damage2);

        return result;
    }

    grow_chance() {
        if (this.board.random() < 0.1) {
            this.weapon_data[0].size_multiplier *= 1.1;
            this.cache_hitboxes_offsets();
            this.cache_weapon_offsets();
        }
    }

    parry_weapon(with_weapon_index, other_ball, other_weapon_id) {
        super.parry_weapon(with_weapon_index, other_ball, other_weapon_id);

        this.grow_chance();
    }

    parry_projectile(with_weapon_index, projectile) {
        super.parry_projectile(with_weapon_index, projectile);

        // only sheld
        if (with_weapon_index != 0)
            return

        // steal it!
        if (!(projectile instanceof ChakramProjectile)) {
            projectile.active = true;
            projectile.source = this;

            if (projectile instanceof StraightLineProjectile) {
                projectile.set_dir(projectile.direction.mul(-1));
            }

            if (projectile instanceof MagnumCoinProjectile) {
                projectile.proj_velocity.y *= -1;
            }
        }

        this.grow_chance();
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Damage: ${this.damage.toFixed(1)}`
        )

        this.write_desc_line(
            `Rotation speed: ${this.speed_cur.toFixed(0)} deg/s`
        )

        this.write_desc_line(
            `Longswords: 1 (Long)`
        )

        this.write_desc_line(
            `Sheld size: ${(this.weapon_data[0].size_multiplier / WEAPON_SIZE_MULTIPLIER).toFixed(1)}x`
        )
    }
}


class HornetBall extends SuperNeedleBall {
    static ball_name = "Hornet Needle";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed, can_clone=true, splitcnt=0) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed, can_clone);

        this.name = "Hornet Needle";
        this.description_brief = "Same as Super Needle in every way, but also periodically releases Hornet's Thread Storm ability.";
        this.quote = "Shaaw!";
    
        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#b71c1c")

        this.splitcnt = splitcnt;
        
        this.category = CATEGORIES.SILLY;
        this.tier = TIERS.S;
        if (level >= AWAKEN_LEVEL) {
            this.tier = TIERS.SPLUS;
        }

        this.set_radius(this.radius * Math.pow(0.75, this.splitcnt));
        this.weapon_data.forEach(w => w.size_multiplier *= Math.pow(0.6, this.splitcnt));

        this.threadstorm_cooldown_max = 1.5;
        this.threadstorm_cooldown = this.threadstorm_cooldown_max;
    }

    weapon_step(board, time_delta) {
        super.weapon_step(board, time_delta);

        this.threadstorm_cooldown -= time_delta;
        if (this.threadstorm_cooldown <= 0) {
            this.threadstorm_cooldown += this.threadstorm_cooldown_max;

            let pos = this.position.add(new Vector2(8, 8).mul(2 * PROJ_SIZE_MULTIPLIER));
            let proj = new HornetThreadstormProjectile(
                this.board, this, 0, pos, 4, 2
            )

            this.board.spawn_projectile(proj, pos);

            this.apply_hitstop(0.75);
            this.apply_invuln(0.1);
            this.last_hit = 0;

            let snd = seeded_random_from_array(["gitgud", "edino", "shaw"], this.board.random);
            play_audio(`hornet_${snd}`, 0.3 * Math.pow(0.75, this.splitcnt))
        }
    }

    render_stats(canvas, ctx, x_anchor, y_anchor) {
        super.render_stats(canvas, ctx, x_anchor, y_anchor);

        this.write_desc_line(
            `Thread storm cooldown: ${this.threadstorm_cooldown.toFixed(1)}s [${"<".repeat(Math.ceil(8 * this.threadstorm_cooldown / this.threadstorm_cooldown_max))}`
        )
    }
}


class HyperParrierBall extends WeaponBall {
    static ball_name = "Hyper Parrier";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "Hyper Parrier";
        this.description_brief = "Make a ball that flashes yellow every 3 seconds for .25 second and if something hits it in that time frame, do a cool animation or smth with more peak sound effects :D";
        this.quote = "Thanks @MyronKost2.";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#3838cf")

        this.tier = TIERS.B;
        this.category = CATEGORIES.SILLY;
        this.tags = [
            TAGS.MELEE,
            TAGS.DEFENSIVE,
        ];
        
        this.entry_animation = "load";
        this.entry_animation_offset = ANIMATION_STANDARD_DATA[this.entry_animation].offset;
        this.entry_animation_keyframes = ANIMATION_STANDARD_DATA[this.entry_animation].keyframes;

        this.weapon_data = [];

        this.hyper_parry_cooldown_max = 3;
        this.hyper_parry_cooldown = this.hyper_parry_cooldown_max;
        this.hyper_parry_duration = 0;

        this.custom_parry_particle = null;
        this.custom_parry_sound = null;

        this.original_colour = this.colour;
    }

    weapon_step(board, time_delta) {
        if (this.hyper_parry_duration > 0) {
            this.hyper_parry_duration -= time_delta;
            if (this.hyper_parry_duration <= 0) {
                this.set_colour(this.original_colour);
                
                this.custom_parry_particle = null;
                this.custom_parry_sound = null;

                this.weapon_data = [];
                this.cache_weapon_offsets();
                this.cache_hitboxes_offsets();
            }
        } else {
            this.hyper_parry_cooldown -= time_delta;
            if (this.hyper_parry_cooldown <= 0) {
                this.hyper_parry_cooldown += this.hyper_parry_cooldown_max;
                this.hyper_parry_duration = 0.25;
                this.set_colour(this.original_colour.lerp(Colour.yellow, 0.75));

                this.custom_parry_particle = "yomi_parry";
                this.custom_parry_sound = "sword_schwing";

                this.weapon_data = [
                    new BallWeapon(1, "", [
                        {pos: new Vector2(64, 64), radius: 34},
                    ])
                ];
                
                this.weapon_data[0].offset = new Vector2(-80, 0);

                this.cache_weapon_offsets();
                this.cache_hitboxes_offsets();
            }
        }
    }

    parry_effect(ball) {
        this.board.balls.forEach(b => b.apply_hitstop(0.25));

        play_audio("sword_schwing");

        this.board.set_timer(new Timer(() => {
            play_audio("wall_smash");

            let expl_position = ball.position.add(new Vector2(10, -13).mul(2 * PROJ_SIZE_MULTIPLIER));
            let proj = new GrenadeExplosionProjectile(
                this.board, this, 0, expl_position, 25, 2
            )

            proj.can_hit_allied = false;
            proj.can_hit_source = false;

            this.board.spawn_projectile(proj, expl_position);
        }, 0.15));
    }

    parry_weapon(with_weapon_index, other_ball, other_weapon_id) {
        super.parry_weapon(with_weapon_index, other_ball, other_weapon_id);
        
        if (this.hyper_parry_duration > 0) {
            this.parry_effect(other_ball);
        }
    }

    parry_projectile(with_weapon_index, projectile) {
        super.parry_projectile(with_weapon_index, projectile);
        
        if (this.hyper_parry_duration > 0) {
            this.parry_effect(projectile.source);
        }
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        if (this.hyper_parry_duration > 0) {
            this.write_desc_line(
                `PARRYING  |${"<".repeat(Math.ceil(24 * this.hyper_parry_duration / 0.25))}`
            )
        } else {
            this.write_desc_line(
                `preparing |${"<".repeat(Math.ceil(24 * this.hyper_parry_cooldown / this.hyper_parry_cooldown_max))}`
            )
        }
    }

    render_reduced_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Sometimes parries with devastating effects.`
        )

        if (this.hyper_parry_duration > 0) {
            this.write_desc_line(
                `PARRYING  |${"<".repeat(Math.ceil(24 * this.hyper_parry_duration / 0.25))}`
            )
        } else {
            this.write_desc_line(
                `preparing |${"<".repeat(Math.ceil(24 * this.hyper_parry_cooldown / this.hyper_parry_cooldown_max))}`
            )
        }
    }
}


class ThwompBall extends WeaponBall {
    static ball_name = "Thwomp";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "Thwomp";
        this.description_brief = "Periodically grows spikes and slams down, dealing 50 damage to any balls in the way. Spikes deal 5 damage while not slamming and retract shortly after the slam completes.";
        this.quote = "Thanks @CasualBinaryMan.";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#bdbddb")

        this.tier = TIERS.BPLUS;
        this.category = CATEGORIES.SILLY;
        this.tags = [
            TAGS.MELEE,
        ];

        this.weapon_data = [

        ];

        this.damage = 1;

        this.speed_cur = 100;

        this.down_slam_cooldown_max = 5;
        this.down_slam_cooldown = this.down_slam_cooldown_max;

        this.skip_retract = false;

        this.slamming = false;

        this.spike_motion = 0;  // 1 - extend, 2 - retract
        this.spike_motion_amt = 0;
        this.spike_motion_per_second = 10;
    }

    weapon_step(board, time_delta) {
        this.down_slam_cooldown -= time_delta;
        if (this.down_slam_cooldown <= 0) {
            this.spike_motion = 1;

            this.down_slam_cooldown += this.down_slam_cooldown_max;
            this.slamming = true;

            let particle = new Particle(this.position, Math.PI * 0.5, 1.5 * 1.25, entity_sprites.get("hand_punch_particles"), 16, 0.4, false);
            this.board.spawn_particle(particle, this.position);
        }

        if (this.spike_motion != 0) {
            if (!this.skip_retract) {
                this.spike_motion_amt -= time_delta * this.spike_motion_per_second * Math.sign(this.spike_motion - 1.5);
                this.spike_motion_amt = Math.max(0, Math.min(1, this.spike_motion_amt))
            }

            if (this.weapon_data.length == 0 && this.spike_motion_amt > 0) {
                this.weapon_data = new Array(12).fill(0).map(() => new BallWeapon(
                    0, "spike", [{pos: new Vector2(28, 56), radius: 6}]
                ));

                this.weapon_data.forEach((w, i) => {
                    w.angle = deg2rad(360 * i / this.weapon_data.length)
                })
            }

            this.weapon_data.forEach((w, i) => {
                w.size_multiplier = (1 * WEAPON_SIZE_MULTIPLIER) * this.spike_motion_amt;
            })

            if (this.weapon_data.length != 0 && this.spike_motion_amt <= 0) {
                this.weapon_data = [];
            }

            this.cache_weapon_offsets();
            this.cache_hitboxes_offsets();
        }

        if (this.slamming) {
            this.set_velocity(new Vector2(0, 25000));
        }
    }

    collide_wall() {
        if (this.slamming) {
            this.slamming = false;

            play_audio("wallhit");

            let pos = this.position.sub(new Vector2(0, 64).mul(PARTICLE_SIZE_MULTIPLIER));
            let part = new Particle(
                pos, 0,
                2, entity_sprites.get("explosion3"), 12, 
                999
            );

            this.board.spawn_particle(part, pos);

            this.apply_hitstop(2);
            this.set_velocity(this.velocity.rotate(random_float(-Math.PI*0.5, Math.PI*0.5, this.board.random)));

            this.spike_motion = 2;
            this.spike_motion_amt = 1;
            if (this.board.random() < 0.1) {
                this.skip_retract = true;
            } else {
                this.skip_retract = false;
            }
        }
    }

    hit_other(other, with_weapon_index) {
        let result = super.hit_other(other, with_weapon_index, this.slamming ? 50 : 5);

        return result;
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Down slam cooldown: ${this.down_slam_cooldown.toFixed(1)}s [${"#".repeat(Math.ceil((this.down_slam_cooldown / this.down_slam_cooldown_max) * 12)).padEnd(12)}]`
        )
    }
}


class MachineGunBall extends WeaponBall {
    static ball_name = "Meachin gun";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "Meachin gun";
        this.description_brief = "Meachin gun was grand lancher";
        this.quote = "Thanks @אריאליותם."

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#f0dba5")

        this.tier = TIERS.S;
        this.category = CATEGORIES.SILLY;
        this.tags = [
            TAGS.RANGED,
            TAGS.OFFENSIVE,
            TAGS.PROJECTILES,
            TAGS.LEVELS_UP,
            TAGS.CAN_AWAKEN,
        ];

        this.weapon_data = [
            new BallWeapon(0.5, "gun", [
                {pos: new Vector2(32, 64-10), radius: 16},
            ]),
        ];

        this.firing_offsets = [
            new Vector2(128, -16),
        ]

        this.proj_damage_base = 6;
        this.speed_base = 80;

        this.bullet_speed = 30000;

        this.shot_cooldown_max = 1;
        this.shot_cooldown = this.shot_cooldown_max;

        this.multishots = 10000;
        this.multishots_max = 10000;
        
        this.multishot_cooldown = 0;
        this.multishot_cooldown_max = 0.02;
    }

    weapon_step(board, time_delta) {
        // rotate the weapon
        this.rotate_weapon(0, this.speed_base * time_delta);

        this.shot_cooldown -= time_delta;
        this.multishot_cooldown -= time_delta;
        let shooting = false;
        if (this.multishots > 0 && this.multishot_cooldown < 0) {
            this.multishots--;
            this.multishot_cooldown = this.multishot_cooldown_max;
            shooting = true;
        } else if (this.shot_cooldown < 0) {
            this.multishots = this.multishots_max;
            this.shot_cooldown = this.shot_cooldown_max;
        }

        if (shooting) {
            // schut
            let firing_offset = this.firing_offsets[0].mul(this.weapon_data[0].size_multiplier).rotate(this.weapon_data[0].angle);
            let fire_pos = this.position.add(firing_offset);

            let times = 2;

            for (let i=0; i<times; i++) {
                board.spawn_projectile(
                    new BulletProjectile(
                        this.board,
                        this, 0, fire_pos, this.proj_damage_base, 1,
                        new Vector2(1, 0).rotate(this.weapon_data[0].angle + (random_float(-10, 10, this.board.random) * (Math.PI / 180))),
                        this.bullet_speed * random_float(0.85, 1.15, this.board.random), this.velocity.mul(0)
                    ), fire_pos
                )
            }

            play_audio("thud");
        }
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Bullet damage: ${this.proj_damage_base.toFixed(0)}`
        )
    }
}


class ThiccNeedleBall extends NeedleBall {
    static ball_name = "THICCNEEDLE";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed, can_clone=true) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed, can_clone);
    
        this.name = "THICCNEEDLE";
        this.description_brief = "A THICCNEEDLE - A needle with 1000 hp (at level 100) which spawns normal needle balls whenever it is damaged. Also to mention it is THICKER";
        this.max_level_description = "Has 1000 hp (at level 100)... and needle's other awakening bonuses";
        this.quote = "Thanks @_Olar_.";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = this.default_colour.lerp(Colour.white, 0.3);

        this.tier = TIERS.A;
        if (level >= AWAKEN_LEVEL) {
            this.tier = TIERS.SPLUS;
        }

        this.category = CATEGORIES.SILLY;

        if (this.level >= AWAKEN_LEVEL) {
            this.hp = 1000;
            this.max_hp = 1000;
        }

        this.set_radius(this.radius * 1.5);
    }

    clone_chance() {
        let c = this.board.random();
        if (this.can_clone && c < this.split_chance) {
            let hp_proportion = Math.floor(this.hp * this.split_ratio);

            if (hp_proportion > 0) {
                let new_ball = new NeedleBall(
                    this.board,
                    this.mass, this.radius, this.colour, this.bounce_factor,
                    this.friction_factor, this.player, this.level, this.reversed,
                    true
                );

                new_ball.hp = hp_proportion * 4;
                new_ball.max_hp = new_ball.hp;
                new_ball.apply_invuln(BALL_INVULN_DURATION);

                if (christmas) {
                    let hat_particle = new Particle(new_ball.position, 0, new_ball.radius / this.radius, entity_sprites.get("festive red hat"), 0, 99999, false);
                    board.spawn_particle(hat_particle, new_ball.position);

                    new_ball.linked_hat_particle = hat_particle;
                }

                if (true) {
                    let hp_lost = hp_proportion - (hp_proportion * this.split_hp_save);

                    this.lose_hp(hp_lost, this);
                }

                new_ball.show_stats = false;

                this.board?.spawn_ball(new_ball, this.position);

                new_ball.add_impulse(random_on_circle(random_float(6000, 10000, this.board.random), this.board.random));

                this.children.push(new_ball);
                new_ball.parent = this;
            }
        }
    }

    render_stats(canvas, ctx, x_anchor, y_anchor) {
        super.render_stats(canvas, ctx, x_anchor, y_anchor);

        this.write_desc_line("Children are normal Needle balls.");
    }
}


class FourteenLongswordsBall extends ThirteenLongswordsBall {
    static ball_name = "14 Longswords";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "14 Longswords";
        this.description_brief = "Has 14 longswords that each do 2 damage and are also on fire.";
        this.level_description = "This ball has no levelup effect.";
        this.max_level_description = "This ball has no awakening effect.";
        this.quote = "This is a crime. I must not be allowed to win.";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.weapon_data = new Array(14).fill("").map(_ => new BallWeapon(1, "LONGSORD", [
            {pos: new Vector2(116, 72), radius: 8},
            {pos: new Vector2(100, 72), radius: 8},
            {pos: new Vector2(80, 74), radius: 8},
            {pos: new Vector2(64, 74), radius: 8},
            {pos: new Vector2(48, 74), radius: 8},
            {pos: new Vector2(32, 72), radius: 8},
            {pos: new Vector2(16, 68), radius: 8},
        ]))

        this.damage_base = 2;
        this.speeds_range = [80, 240];

        this.speeds = new Array(this.weapon_data.length).fill(0).map(_ => random_float(...this.speeds_range, this.board.random));
        
        for (let i=0; i<this.weapon_data.length; i++) {
            if (i % 2 == 1) {
                this.reverse_weapon(i);
            }
        }
    }
}


class ShotgunMagnumBall extends WeaponBall {
    static ball_name = "Shotgun-Magnum";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "Shotgun-Magnum";
        this.description_brief = "Fusion of Shotgun and Magnum...! Also the coins are shotted gunned";
        this.level_description = "Both Shotgun and Magnum's level-up effects.";
        this.max_level_description = "Both Shotgun and Magnum's awakening effects.";
        this.quote = "...Do you have any idea how much it cost me to eliminate you?";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#ffe0b6").lerp(Colour.from_hex("#c069c5"), 0.5) // lerp 50% between shotgun and magnum

        this.tier = TIERS.SPLUS;
        if (level >= AWAKEN_LEVEL) {
            this.tier = TIERS.X;
        }

        this.category = CATEGORIES.SILLY;
        this.tags = [
            TAGS.RANGED,
            TAGS.OFFENSIVE,
            TAGS.PROJECTILES,
            TAGS.HITSCAN,
            TAGS.LEVELS_UP,
            TAGS.CAN_AWAKEN,
        ];

        this.entry_animation = "snipe";
        this.entry_animation_offset = ANIMATION_STANDARD_DATA[this.entry_animation].offset;
        this.entry_animation_keyframes = ANIMATION_STANDARD_DATA[this.entry_animation].keyframes;

        this.weapon_data = [
            new BallWeapon(1, "shotgun-magnum", [
                {pos: new Vector2(32, 64), radius: 12},
                {pos: new Vector2(48, 64), radius: 12},
            ]),

            new BallWeapon(1.5, "coin_weapon", [

            ])
        ];

        if (this.level >= AWAKEN_LEVEL) {
            let w = new BallWeapon(1.5, "coin_weapon", [

            ]);

            this.weapon_data.push(w);
        }

        this.weapon_data[1].reverse();

        this.firing_offsets = [
            new Vector2(90, -12),
            new Vector2(32, 0)
        ]

        this.proj_damage_base = 3 + (this.level * 0.03);
        this.speed_base = 80;

        this.coin_damage_base = 1;
        this.coin_speed_base = 90;

        this.shot_cooldown_max = 0.8 + (this.level * -0.0015);
        this.shot_cooldown = this.shot_cooldown_max;

        this.num_bullets = 8;
        if (this.level >= AWAKEN_LEVEL) {
            this.num_bullets *= 2;
        }

        this.width_range = [12, 20];

        this.bullet_spread = deg2rad(22.5);

        this.coin_shot_cooldown_max = 0.5 + (this.level * -0.001);
        this.coin_shot_cooldown = this.coin_shot_cooldown_max;
    }

    recoil_movement() {
        let new_angle = this.weapon_data[0].angle;
        let diff_vec = new Vector2(-1, 0).rotate(new_angle);
        let share = 0.8;

        let diff_add = diff_vec.mul(share);

        let this_mag = this.velocity.magnitude();

        if (this_mag != 0) {
            let new_this_velocity = this.velocity.div(this_mag).mul(1 - share).add(diff_add).normalize().mul(this_mag)

            this.set_velocity(new_this_velocity);
        }
    }

    weapon_step(board, time_delta) {
        // rotate the weapon
        this.rotate_weapon(0, this.speed_base * time_delta);

        this.rotate_weapon(1, this.coin_speed_base * 2.5 * time_delta);
        this.rotate_weapon(2, this.coin_speed_base * 2.5 * 1.3 * time_delta);

        this.shot_cooldown -= time_delta;
        this.coin_shot_cooldown -= time_delta;

        if (this.shot_cooldown < 0) {
            this.shot_cooldown = this.shot_cooldown_max;

            // schut
            let firing_offset = this.firing_offsets[0].mul(this.weapon_data[0].size_multiplier).rotate(this.weapon_data[0].angle);
            let fire_pos = this.position.add(firing_offset);

            for (let i=0; i<this.num_bullets; i++) {
                let shot_angle = this.weapon_data[0].angle + random_float(
                    -this.bullet_spread, this.bullet_spread, this.board.random
                );

                let col = Colour.yellow.lerp(Colour.orange, random_float(0, 1, this.board.random));
                let width = random_float(...this.width_range, this.board.random);

                board.spawn_projectile(
                    new MagnumProjectile(
                        this.board,
                        this, 0, fire_pos, this.proj_damage_base,
                        new Vector2(1, 0).rotate(shot_angle).mul(10000).add(fire_pos), 0
                    ), fire_pos
                )

                this.recoil_movement();
            }

            let snd_rand = Math.floor(this.independent_random() * 3);
            play_audio(["shotgun", "shotgun", "shotgun3"][snd_rand], 0.2);
        }

        if (this.coin_shot_cooldown < 0) {
            this.coin_shot_cooldown = this.coin_shot_cooldown_max;

            let coin_firing_offset = this.firing_offsets[1].mul(this.weapon_data[1].size_multiplier).rotate(this.weapon_data[1].angle);
            let coin_fire_pos = this.position.add(coin_firing_offset);
            
            for (let i=0; i<this.num_bullets; i++) {
                let shot_angle = this.weapon_data[1].angle + random_float(
                    -this.bullet_spread, this.bullet_spread, this.board.random
                );

                let coin_obj = new MagnumCoinProjectile(
                    this.board,
                    this, 1, coin_fire_pos, this.coin_damage_base, 1.5,
                    new Vector2(1, 0).rotate(shot_angle), random_int(6000, 10000, this.board.random), board.gravity
                );

                board.spawn_projectile(
                    coin_obj, coin_fire_pos
                )

                if (this.level >= AWAKEN_LEVEL) {
                    let coin2_firing_offset = this.firing_offsets[1].mul(this.weapon_data[2].size_multiplier).rotate(this.weapon_data[2].angle);
                    let coin2_fire_pos = this.position.add(coin2_firing_offset);
                    
                    let shot_angle2 = this.weapon_data[2].angle + random_float(
                        -this.bullet_spread, this.bullet_spread, this.board.random
                    );

                    let coin2_obj = new MagnumCoinProjectile(
                        this.board,
                        this, 1, coin2_fire_pos, this.coin_damage_base, 1.5,
                        new Vector2(1, 0).rotate(shot_angle2), random_int(6000, 10000, this.board.random), board.gravity
                    );

                    board.spawn_projectile(
                        coin2_obj, coin2_fire_pos
                    )
                }
            }

            play_audio("coin");
        }
    }

    hit_other(other, with_weapon_index) {
        return super.hit_other(other, with_weapon_index, 1);
    }

    hit_other_with_projectile(other, with_projectile) {
        let result = super.hit_other_with_projectile(other, with_projectile);

        return result;
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Bullet damage: ${this.proj_damage_base.toFixed(2)}`
        )
        this.write_desc_line(
            `Gun rotation speed: ${this.speed_base.toFixed(0)} deg/s`
        )
        this.write_desc_line(
            `Coin damage: ${this.coin_damage_base.toFixed(2)}`
        )
        this.write_desc_line(
            `Coin rotation speed: ${(this.speed_base * 2.5).toFixed(0)} deg/s`
        )
        this.write_desc_line(
            `Significant knockback on each shot.`
        )
        this.write_desc_line(
            `Shots ricochet off coins for double damage.`, false, 10
        )
        this.write_desc_line(
            `Ricochet shots can't be parried.`, false, 10
        )

        let awakened = this.level >= AWAKEN_LEVEL
        this.write_desc_line(
            `Bullet count: ${this.num_bullets}`, awakened
        )
        if (this.level >= AWAKEN_LEVEL) {
            this.write_desc_line(
                `Has an additional coin thrower.`, true
            )
        }
    }
}


class CursedEnergyBall extends WeaponBall {
    static ball_name = "Cursed Energy";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "Cursed Energy";
        this.description_brief = "Wields cursed energy to strike foes. 25% chance on hit to produce a flash of powerful black energy. Periodically creates blue and red orbs which bounce and deal damage on hit, or combine into a hollow purple orb if they hit each other.";
        this.level_description = "This ball has no levelup effect.";
        this.max_level_description = "This ball has no awakening effect.";
        this.quote = "Throughout heaven and earth, I alone am the honoured one.";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#853ef7")

        this.tier = TIERS.SPLUS;
        this.category = CATEGORIES.SILLY;
        this.tags = [
            TAGS.MELEE,
            TAGS.OFFENSIVE,
            TAGS.PROJECTILES,
            TAGS.AUTOAIM,
        ];

        this.hitboxes = [
            {pos: new Vector2(66, 60), radius: 4},
            {pos: new Vector2(64, 72), radius: 8},
        ]

        this.weapon_data = [
            new BallWeapon(1.5, "spiritflame_c", [
                {pos: new Vector2(66, 60), radius: 8},
                {pos: new Vector2(64, 72), radius: 8},
            ]),

            new BallWeapon(1.5, "spiritflame_c", [
                {pos: new Vector2(66, 60), radius: 8},
                {pos: new Vector2(64, 72), radius: 8},
            ]),
        ];
        
        this.weapon_data[0].offset = new Vector2(-32, 0);
        this.weapon_data[1].offset = new Vector2(-32, 0);
        this.weapon_data[1].reversed = true;

        this.hitboxes_return_delay = 0;
        this.collision_return_delay = 0;

        this.weapon_framespeed = 5;
        this.weapon_framecount = 5;

        this.damage_base = 4;
        this.speed_base = 180;
        this.speed_base_2 = 260;

        this.blackflash_damage = 30;
        this.blackflash_chance = 0.4;

        this.current_ball_blue = false;
        this.ball_summon_cooldown_max = 7;
        this.ball_summon_cooldown = this.ball_summon_cooldown_max;
        this.ball_duration = 13;

        this.red_damage = 8;
        this.blue_damage = 2;
        this.purple_damage = 100;

        this.purple_enabled = false;

        this.played_music = false;

        this.START_MUSIC = "delirious";

        prepare_lazy_audio("delirious");
        prepare_lazy_audio("if_i_am_with_you");
    }

    weapon_step(board, time_delta) {
        // rotate the weapon
        this.rotate_weapon(0, this.speed_base * time_delta);
        this.rotate_weapon(1, this.speed_base_2 * time_delta);

        for (let i=0; i<2; i++) {
            this.weapon_data[i].frame = Math.floor((this.lifetime * this.weapon_framespeed) % this.weapon_framecount);
            this.weapon_data[i].sprite = "spiritflame_c" + (this.weapon_data[i].reversed ^ this.reversed ? "r" : "");
        }

        this.ball_summon_cooldown -= time_delta;
        if (this.ball_summon_cooldown <= 0) {
            this.ball_summon_cooldown = this.ball_summon_cooldown_max;
            if (false) {
                // create purple ball
                let enemies = this.board.balls.filter(
                    ball => !ball.allied_with(this)
                );

                let target = null;
                if (enemies.length > 0) {
                    target = enemies.reduce((closest, enemy) => closest ? (enemy.position.sqr_distance(this.position) < closest[0] ? [enemy.position.sqr_distance(this.position), enemy] : closest) : [enemy.position.sqr_distance(this.position), enemy], null)[1]
                }

                if (!target) {
                    target = {position: this.position.add(random_on_circle(1, this.board.random))}
                }

                let proj = new CursedEnergyPurpleProjectile(
                    this.board, this, 0,
                    this.position, this.purple_damage,
                    3,
                    target.position.sub(this.position).normalize(), 26000, Vector2.zero
                )

                this.board.spawn_projectile(proj, this.position);
            } else {
                let position = this.position.add(
                    this.get_weapon_offset(this.current_ball_blue ? 0 : 1)
                )

                if (this.purple_enabled) {
                    this.current_ball_blue = true;
                }

                let proto = this.current_ball_blue ? CursedEnergyBlueBall : CursedEnergyRedBall;
                let particle_sprite = entity_sprites.get(this.current_ball_blue ? "blue" : "red");
            
                let mass = this.current_ball_blue ? 1 : 6;
                let radius = this.radius * (this.current_ball_blue ? 0.75 : 0.1);

                let velocity = new Vector2(2500, 0).rotate(this.weapon_data[0].angle)
                let new_ball = new proto(
                    this.board,
                    mass, radius, this.colour,
                    this.bounce_factor, this.friction_factor,
                    this.player, this.level,
                    this.current_ball_blue ? this.blue_damage : this.red_damage,
                    this.ball_duration
                )

                new_ball.apply_invuln(BALL_INVULN_DURATION);
                new_ball.show_stats = false;

                new_ball.set_velocity(velocity);
                new_ball.parent = this;

                let part = new Particle(
                    new_ball.position, 0, 1, particle_sprite,
                    0, 999999
                );
                board.spawn_particle(part, new_ball.position);
                new_ball.linked_particle = part;
                part.time_locked = false;
                
                board.spawn_ball(new_ball, position);

                this.board.spawn_particle(new Particle(
                    position, 0, this.current_ball_blue ? 0.75 : 0.25, entity_sprites.get("explosion_small"), 12, 3, false
                ), position);

                this.current_ball_blue = !this.current_ball_blue;
                if (this.purple_enabled) {
                    new_ball.stop_others = false;
                    new_ball.start_transforming();
                }
            }
        }

        this.hitboxes_return_delay -= time_delta;
        this.collision_return_delay -= time_delta;
        if (this.hitboxes_return_delay <= 0) {
            this.hitboxes_return_delay = Number.POSITIVE_INFINITY;

            this.weapon_data[0].hitboxes = this.hitboxes;
            this.weapon_data[1].hitboxes = this.hitboxes;
            this.cache_hitboxes_offsets();
        }

        if (this.collision_return_delay <= 0) {
            this.collision_return_delay = Number.POSITIVE_INFINITY;

            this.collision = true;
        }
    }

    hit_other(other, with_weapon_index) {
        let dmg = this.damage_base;
        let result = super.hit_other(other, with_weapon_index, dmg);

        if (random_float(0, 1, this.board.random) <= this.blackflash_chance) {
            this.weapon_data[0].hitboxes = [];
            this.weapon_data[1].hitboxes = [];
            this.collision = false;
            this.cache_hitboxes_offsets();
            this.hitboxes_return_delay = 0.5;
            this.collision_return_delay = 0.15;

            // pick an angle. go down if CW and right side, up if CW and left side, reverse for CCW
            let ccw = (this.weapon_data[with_weapon_index].reversed ^ this.reversed)
            
            // if cw, take away some from own position; if ccw, add
            let on_right = other.position.x > (this.position.x + (-this.radius * (ccw ? 1 : -1)));

            let orientation = new Vector2(
                on_right ? 1 : -1,
                (on_right ^ (!ccw)) ? 1 : -1,
            )

            let offset = new Vector2(38, -46);

            let forces = [
                new Vector2(1, -3),
                new Vector2(-1, -3),
                new Vector2(1, 3),
                new Vector2(-1, 3)
            ]

            let force = forces[0];
            if (orientation.x == -1 && orientation.y == -1) {
                force = forces[3];
            } else if (orientation.y == -1) {
                force = forces[2];
            } else if (orientation.x == -1) {
                force = forces[1];
            }

            let pos = this.position.add(this.get_weapon_offset(with_weapon_index)).add(
                offset.pairwise_mul(orientation).mul(2 * PROJ_SIZE_MULTIPLIER)
            );

            let suffix = `${orientation.x == 1 ? "" : "h"}${orientation.y == 1 ? "" : "v"}`;
            if (suffix.length > 0) {
                suffix = "_" + suffix;
            }

            let proj = new CursedEnergyBlackFlashProjectile(
                this.board, this, 0, pos,
                this.blackflash_damage, 2, orientation,
                suffix
            );

            this.board.set_timer(new Timer(b => {
                b.spawn_projectile(proj, pos);
                play_audio("big_punch", 0.25);
            }, 0.02))

            other.apply_hitstop(BASE_HITSTOP_TIME * 1);
            other.apply_invuln(0.1, true);
            
            other.set_velocity(force.mul(7000));
            this.apply_hitstop(BASE_HITSTOP_TIME * 1.5);
        }

        return result;
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Hit damage: ${this.damage_base.toFixed(2)}`
        )

        this.write_desc_line(
            `Black flash damage: ${this.blackflash_damage.toFixed(2)}`
        )

        this.write_desc_line(
            `Black flash chance: ${(this.blackflash_chance * 100).toFixed(0)}%`
        )

        this.write_desc_line(
            `Ball damage: `
        )

        this.write_desc_line(
            `${this.red_damage.toFixed(2)}`, false, null, "#f00", true, 13 * 6
        )

        this.write_desc_line(
            `|`, false, null, null, true, (13 + 5) * 6
        )

        this.write_desc_line(
            `${this.blue_damage.toFixed(2)}`, false, null, "#0ff", true, (13 + 7) * 6
        )

        this.write_desc_line(
            `Time to summon ball: ${this.ball_summon_cooldown.toFixed(2)}s`
        )

        let total = 24;
        let hashcount = Math.ceil((this.ball_summon_cooldown / this.ball_summon_cooldown_max) * total);
        this.write_desc_line(
            `[${"<".repeat(hashcount)}${" ".repeat(total - hashcount)}]`
        )

        if (this.purple_enabled) {
            this.write_desc_line(
                `Purple ball damage: `, true
            )

            this.write_desc_line(
                `${this.purple_damage.toFixed(2)}`, false, null, "#f0f", true, (13 + 7) * 6
            )
        }
    }
}


class CursedEnergyBlueBall extends WeaponBall {
    static ball_name = "Cursed Energy Blue Ball Projectile";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, hit_damage, duration) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, false);

        this.name = "Cursed Energy Blue Ball Projectile";
        this.description_brief = "Fired from the cursed energy ball";
        this.level_description = "-";
        this.max_level_description = "-";

        this.tags = [];

        this.weapon_data = [
            new BallWeapon(1, "blue", [
                {pos: new Vector2(64, 64), radius: 26},
            ])
        ];

        this.weapon_data[0].offset = new Vector2(-72, 0);

        this.lifetime = 0;
        this.duration = duration;
        this.hit_damage = hit_damage;

        this.transforming = false;
        this.transformation_start = 0;
        this.transformation_framespeed = 2.5;
        this.transformation_max_frame = 12;
        
        this.transformation_shake_delay_max = 0.04;
        this.transformation_shake_delay = this.transformation_shake_delay_max;
        this.transformation_max_point = 5;
        this.transformation_max_shake_amt = 64;
        this.transformation_max_size = 2;
        this.transformation_shake_origin = null;
        this.transformation_initial_size = 0;

        this.transformation_sound_played = false;
        this.transformation_sound_point = 3.1;

        this.hp = 100000;
        this.max_hp = 100000;
        this.show_stats = false;

        this.parent = null;

        this.linked_particle = null;

        this.display = false;

        this.rotation_speed = 0;

        this.affected_by_gravity = false;

        this.stop_others = true;
    }

    update_particles(time_delta) {
        super.update_particles(time_delta);

        this.linked_particle.set_pos(this.position);
        this.linked_particle.rotation_angle += this.rotation_speed * (time_delta * (Math.PI / 180))
    }

    start_transforming() {
        this.transformation_start = this.lifetime + 0.5;
        this.transforming = true;
        this.transformation_shake_origin = this.position;
        this.transformation_initial_size = this.linked_particle.size;

        if (!this.parent.played_music)
            play_music("if_i_am_with_you");
    
        this.parent.played_music = true;
    }

    weapon_step(board, time_delta) {
        if (this.parent.hp <= 0) {
            this.hp = 0;
        }

        if (this.transforming) {
            if (this.stop_others) {
                this.board.balls.forEach(ball => {
                    if (ball.id != this.id) {
                        ball.skip_physics = true;
                    }
                })
            }

            this.collision = false;

            this.set_velocity(Vector2.zero);

            this.linked_particle.frame_speed = this.transformation_framespeed; 
            this.linked_particle.sprites = entity_sprites.get("purple");
            this.linked_particle.lifetime = Math.max(0, this.lifetime - this.transformation_start);
            this.linked_particle.framecount = this.linked_particle.sprites.length;

            if (!this.transformation_sound_played && this.linked_particle.lifetime >= this.transformation_sound_point) {
                play_audio("slow_motion_stop", 0.4);
                this.transformation_sound_played = true;
            }

            this.transformation_shake_delay -= time_delta;
            let factor = Math.max(0, Math.min(1, this.linked_particle.lifetime / this.transformation_max_point))
            let factor2 = Math.pow(factor, 2);
            if (this.transformation_shake_delay <= 0) {
                this.transformation_shake_delay += this.transformation_shake_delay_max;
                
                this.set_pos(this.transformation_shake_origin.add(
                    random_on_circle(this.transformation_max_shake_amt * factor, this.independent_random)
                ));
                this.linked_particle.size = this.transformation_initial_size + (this.transformation_initial_size * this.transformation_max_size * factor2);
            }

            if (this.linked_particle.cur_frame >= this.transformation_max_frame) {
                this.linked_particle.lifetime = Number.POSITIVE_INFINITY;
                this.hp = 0;

                // create purple ball
                if (this.stop_others) {
                    this.board.balls.forEach(ball => {
                        if (ball.id != this.id) {
                            ball.skip_physics = false;
                        }
                    });
                }

                let enemies = this.board.balls.filter(
                    ball => !ball.allied_with(this.parent)
                );

                let target = null;
                if (enemies.length > 0) {
                    target = enemies.reduce((closest, enemy) => closest ? (enemy.position.sqr_distance(this.position) < closest[0] ? [enemy.position.sqr_distance(this.position), enemy] : closest) : [enemy.position.sqr_distance(this.position), enemy], null)[1]
                }

                if (!target) {
                    target = {position: this.position.add(random_on_circle(1, this.board.random))}
                }

                let proj = new CursedEnergyPurpleProjectile(
                    this.board, this.parent, 0,
                    this.position, this.parent.purple_damage,
                    this.linked_particle.size / PARTICLE_SIZE_MULTIPLIER,
                    target.position.sub(this.position).normalize(), 32000, Vector2.zero
                )

                this.board.spawn_projectile(proj, this.position);

                play_audio("special_move_hit", 0.4);

                this.parent.purple_enabled = true;
            }
        } else {
            if (this.lifetime >= this.duration) {
                this.hp = 0;
            }

            // gravity to all balls that are not the parent
            this.board.balls.forEach(ball => {
                if (ball.id == this.parent.id)
                    return;

                let pointing_vector = this.position.sub(ball.position);
                let distance = pointing_vector.magnitude() + Number.EPSILON;
                let max_distance = 10000;

                let distance_prop = 1 - (distance / max_distance);

                let normalised = pointing_vector.div(distance);
                let g = 1024 * 48;

                ball.add_impulse(normalised.mul((time_delta * g) * distance_prop));
            })
        }
    }

    hit_other(other, with_weapon_index) {
        // additionally knock the other ball away
        let dmg = this.hit_damage;

        let result = super.hit_other(other, with_weapon_index, dmg);

        let diff_vec = other.position.sub(this.position).normalize();
        let share = 1;

        let other_diff_add = diff_vec.mul(share);

        let other_mag = other.velocity.magnitude();

        if (other_mag != 0) {
            let new_other_velocity = other.velocity.div(other_mag).mul(1 - share).add(other_diff_add).normalize().mul(other_mag)

            other.set_velocity(new_other_velocity);
        }

        other.apply_invuln(BALL_INVULN_DURATION * 2);

        return result;
    }

    die() {
        this.linked_particle.lifetime = Number.POSITIVE_INFINITY;

        this.board.spawn_particle(new Particle(
            this.position, 0, 0.75, entity_sprites.get("explosion_small"), 12, 3, false
        ), this.position);

        // TODO sound

        return {skip_default_explosion: true};
    }
}


class CursedEnergyRedBall extends WeaponBall {
    static ball_name = "Cursed Energy Red Ball Projectile";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, hit_damage, duration) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, false);

        this.name = "Cursed Energy Red Ball Projectile";
        this.description_brief = "Fired from the cursed energy ball";
        this.level_description = "-";
        this.max_level_description = "-";

        this.tags = [];

        this.weapon_data = [
            new BallWeapon(1, "red", [
                {pos: new Vector2(64, 64), radius: 6},
            ])
        ];

        this.weapon_data[0].offset = new Vector2(-52, 0);

        this.lifetime = 0;
        this.duration = duration;
        this.hit_damage = hit_damage;

        this.hp = 100000;
        this.max_hp = 100000;
        this.show_stats = false;

        this.parent = null;

        this.linked_particle = null;

        this.display = false;

        this.rotation_speed = 0;

        this.affected_by_gravity = false;

        this.particle_cooldown_max = 0.2;
        this.particle_cooldown = this.particle_cooldown_max;
    }

    update_particles(time_delta) {
        super.update_particles(time_delta);

        this.linked_particle.set_pos(this.position);
        this.linked_particle.rotation_angle += this.rotation_speed * (time_delta * (Math.PI / 180))
    }

    weapon_step(board, time_delta) {
        if (this.parent.hp <= 0) {
            this.hp = 0;
        }

        if (this.lifetime >= this.duration) {
            this.hp = 0;
        }
    
        this.particle_cooldown -= time_delta;
        if (this.particle_cooldown <= 0) {
            this.particle_cooldown += this.particle_cooldown_max;

            for (let i=0; i<1; i++) {
                let part = new EnergyBurstParticle(
                    this.position.add(random_on_circle(128, this.independent_random)), 0.6, entity_sprites.get(`powerup_burst_red`),
                    0, 9999, false, random_float(20000, 22000, this.independent_random), 120000,
                    this, new Colour(228, 27, 37, 255), 4, 1.25, 0, true
                );

                this.board.spawn_particle(part, this.position);
            }
        }
    }

    hit_other(other, with_weapon_index) {
        // additionally knock the other ball away
        let dmg = this.hit_damage;

        let result = super.hit_other(other, with_weapon_index, dmg);

        let diff_vec = other.position.sub(this.position).normalize();
        let share = 1;

        let other_diff_add = diff_vec.mul(share);

        let other_mag = other.velocity.magnitude();

        if (other_mag != 0) {
            let new_other_velocity = other.velocity.div(other_mag).mul(1 - share).add(other_diff_add).normalize().mul(other_mag)

            other.set_velocity(new_other_velocity);
        }

        other.apply_invuln(BALL_INVULN_DURATION * 2);

        return result;
    }

    collide_ball(other) {
        if (other instanceof CursedEnergyBlueBall && this.allied_with(other.parent)) {
            this.hp = 0;
            other.start_transforming();

            for (let i=0; i<8; i++) {
                let part = new EnergyBurstParticle(
                    this.position, 0.6, entity_sprites.get(`powerup_burst_red`),
                    0, 9999, false, random_float(20000, 30000, this.independent_random), 120000,
                    other, new Colour(228, 27, 37, 255), 4, 1.25, 0, true
                );

                this.board.spawn_particle(part, this.position);
            }
        }
    }

    die() {
        this.linked_particle.lifetime = Number.POSITIVE_INFINITY;

        this.board.spawn_particle(new Particle(
            this.position, 0, 0.25, entity_sprites.get("explosion_small"), 12, 3, false
        ), this.position);

        // TODO sound

        return {skip_default_explosion: true};
    }
}


class BiggerBall extends WeaponBall {
    static ball_name = "Bigger";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "Bigger";
        this.description_brief = "Can you    add Bigger Ball. Bigger BALL. BIGGER ball. Like Big Ball but BIGGER";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.quote = "Thanks reft.";

        this.default_colour = Colour.from_hex("#910000")

        this.tier = TIERS.DISMAL;
        this.category = CATEGORIES.SILLY;
        this.tags = [

        ];

        this.entry_animation = "load";
        this.entry_animation_offset = ANIMATION_STANDARD_DATA[this.entry_animation].offset;
        this.entry_animation_keyframes = ANIMATION_STANDARD_DATA[this.entry_animation].keyframes;

        this.weapon_data = [

        ];

        this.damage = 1;

        this.speed_cur = 100;

        this.max_hp = 1;
        this.hp = this.max_hp;

        this.set_radius(this.radius * 4);
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Bigger`
        )
    }
}


class LemonBall extends WeaponBall {
    static ball_name = "Lemon";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "Lemon";
        this.description_brief = "Lemon stuns the opponent every second for 0.5 seconds and does 10 damage per attack to opponent but does 3 damage to itself when attacking";

        this.quote = "Thanks @Bread.Consumer1.";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#FFF44F");

        this.tier = TIERS.S;
        this.category = CATEGORIES.SILLY2;

        this.weapon_data = [

        ];

        this.linked_particle = null;

        this.blast_timer = 1;
    }

    late_setup() {
        super.late_setup();

        this.linked_particle = this.board.spawn_particle(new Particle(
            this.position, 0, 0.8, entity_sprites.get("lemon"),
            0, 9999, true
        ), this.position);

        this.linked_particle.time_locked = false;

        let b = this;
        this.board.set_timer(new Timer(_ => {
            b.linked_particle.position = b.position;
            b.linked_particle.hide = !b.display;
            return true;
        }, 0.01, true))
    }

    weapon_step(board, time_delta) {
        this.blast_timer -= time_delta;
        if (this.blast_timer <= 0) {
            this.blast_timer = 1;
            this.board.balls.forEach(ball => {
                if (!ball.allied_with(this)) {
                    for (let i=0; i<8; i++) {
                        // do nothing to allies
                        let burst = `powerup_burst_gold`;
                        let col = new Colour(255, 242, 0, 255);
                        this.board.spawn_particle(new EnergyBurstParticle(
                            this.position, 0.4, entity_sprites.get(burst), 0, 16, true,
                            random_float(20000, 30000, this.independent_random), 120000, ball, col,
                            4, 2, 0, true
                        ), this.position)
                    }

                    this.board.set_timer(new Timer(_ => {
                        ball.apply_hitstop(0.5);
                        ball.lose_hp(10, this);
                    }, 0.2));
                }
            })

            this.lose_hp(3, this);

            this.board.set_timer(new Timer(_ => {
                play_audio("bottle_pop");
                play_audio("FullHealthItemA");
            }, 0.2));
        }
    }

    die() {
        this.linked_particle.duration = 0;
        
        return super.die();
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Lemon: ${this.blast_timer.toFixed(2)}s ${"<".repeat(Math.ceil(this.blast_timer * 16))}`
        )
    }
}


class ShapeshifterBall extends WeaponBall {
    static ball_name = "Shapeshifter";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "Shapeshifter";
        this.description_brief = "Whenever this ball gets hit, it is destroyed and replaced with a different STANDARD ball, with the same HP. Each time this happens, the new ball gets a 1.1x weapon speed bonus (stacks multiplicatively).";

        this.level_description = "The transformed balls retain the level of the original."
        this.max_level_description = "The transformed balls also awaken."

        this.quote = "What was I thinking...?";

        this.pronoun = PRONOUN.IT;
        this.tagline = "-";
        this.description = ""
        this.lore_description = "We might know more about this ball... one day."
        this.weapon_relationship = "..."
        this.lore_origin = "Unknown"
        this.lore_temperament = "Unknown"
        this.lore_affiliation = "Unknown"
        this.lore_alignment = "neutral"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#b80272")

        this.tier = TIERS.S;
        this.category = CATEGORIES.SILLY2;

        this.pass_hp = 0;

        this.weapon_data = [

        ];
    }

    late_setup() {
        let keyed_ball = this;
        let begun_morph = false;
        let timer = new Timer(b => {
            if (!keyed_ball.SHAPESHIFTER_APPLIED) {
                keyed_ball.SHAPESHIFTER_APPLIED = true;

                let old_get_hit = keyed_ball.get_hit;
                keyed_ball.get_hit = (source, damage, hitstop, invuln=null, round_up=true) => {
                    let r = old_get_hit.call(keyed_ball, source, damage, hitstop, invuln, round_up);

                    if (!begun_morph) {
                        begun_morph = true;
                        
                        let new_hp = keyed_ball.hp;
                        keyed_ball.hp = 0;

                        let old_die = keyed_ball.die;
                        keyed_ball.die = () => {
                            let r2 = old_die.call(keyed_ball);

                            if (new_hp <= 0) {
                                return r2;
                            }

                            r2.skip_default_explosion = true;

                            keyed_ball.board.spawn_particle(new Particle(
                                keyed_ball.position, 0, 0.75, entity_sprites.get("explosion_small"), 12, 3, false
                            ), keyed_ball.position);

                            let proto = seeded_random_from_array(selectable_balls_for_random, keyed_ball.board.random);
                            let ball = new proto(
                                keyed_ball.board,
                                keyed_ball.mass, keyed_ball.radius, keyed_ball.colour,
                                keyed_ball.bounce_factor, keyed_ball.friction_factor,
                                keyed_ball.player, keyed_ball.level, keyed_ball.reversed
                            )

                            // console.log(`transforming into ${proto.name} at ${new_hp} hp`)

                            ball.hp = new_hp;
                            ball.spawned_index = keyed_ball.spawned_index;
                            ball.apply_invuln(BALL_INVULN_DURATION * 8);

                            ball.temp_stat_modifiers.timespeed_mult = (keyed_ball.temp_stat_modifiers.timespeed_mult ?? 1) * 1.1;

                            ball.set_velocity(random_on_circle(keyed_ball.velocity.magnitude(), keyed_ball.board.random));

                            ball.name = "Shapeshifter"
                            ball.quote = "What was I thinking...?";

                            let pos = keyed_ball.position.copy();
                            keyed_ball.board.set_timer(new Timer(() => {
                                keyed_ball.board.spawn_ball(ball, pos);
                                begun_morph = false;
                                play_audio("whipcrack")
                            }, 0.001));

                            // show text particle
                            let tpos = pos.sub(new Vector2(0, keyed_ball.radius * 1.75));
                            keyed_ball.board.spawn_particle(new FadingTextParticle(
                                tpos, 1, `- ${proto.ball_name} -`, keyed_ball.get_current_col(), keyed_ball.board, 24, 1
                            ), tpos)

                            let tpos2 = tpos.add(new Vector2(0, keyed_ball.radius * 0.5));
                            keyed_ball.board.spawn_particle(new FadingTextParticle(
                                tpos2, 1, `ATK.Speed x${ball.temp_stat_modifiers.timespeed_mult.toFixed(2)}`, keyed_ball.get_current_col(), keyed_ball.board, 16, 1
                            ), tpos2);

                            keyed_ball = ball;

                            return r2;
                        }
                    }

                    return r;
                };
            }
            
            return true;
        }, 0.0001, true)

        this.board.set_timer(timer);
    }

    weapon_step(board, time_delta) {
        
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            "Soon this will become something else."
        )
    }
}

class ShotgungunBall extends WeaponBall {
    static ball_name = "Shotgungun";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "Shotgungun";
        this.description_brief = "Shoots shotguns that fire high-spread bullets which cannot be parried. Each shot knocks back the shooter.";

        this.max_level_description = "Becomes Shotgungungun.";

        this.quote = "Look out for Shotgungungun.";
        if (this.level >= AWAKEN_LEVEL) {
            this.quote = "There is no Shotgungungungun.";
        }

        this.default_colour = Colour.from_hex("#ffe0b6")

        this.tier = TIERS.S;
        if (this.level >= AWAKEN_LEVEL) {
            this.tier = TIERS.X;
        }

        this.category = CATEGORIES.SILLY2;
        this.tags = [
            TAGS.RANGED,
            TAGS.OFFENSIVE,
            TAGS.HITSCAN,
            TAGS.CAN_AWAKEN
        ];

        this.entry_animation = "snipe";
        this.entry_animation_offset = ANIMATION_STANDARD_DATA[this.entry_animation].offset;
        this.entry_animation_keyframes = ANIMATION_STANDARD_DATA[this.entry_animation].keyframes;

        this.weapon_data = [
            new BallWeapon(1, "shotgun", [
                {pos: new Vector2(32, 64), radius: 12},
                {pos: new Vector2(48, 64), radius: 12},
            ]),
        ];

        this.firing_offsets = [
            new Vector2(90, -12),
        ]

        this.proj_damage_base = 3 + (this.level * 0.03);
        this.speed_base = 80;

        this.width_range = [12, 20];

        this.shot_cooldown_max = 1.4;
        this.shot_cooldown = this.shot_cooldown_max;

        this.num_bullets = 10;
        if (this.level >= AWAKEN_LEVEL) {
            this.num_bullets = 8;
        }

        this.bullet_spread = deg2rad(25);
    }

    recoil_movement() {
        let new_angle = this.weapon_data[0].angle;
        let diff_vec = new Vector2(-1, 0).rotate(new_angle);
        let share = 0.8;

        let diff_add = diff_vec.mul(share);

        let this_mag = this.velocity.magnitude();

        if (this_mag != 0) {
            let new_this_velocity = this.velocity.div(this_mag).mul(1 - share).add(diff_add).normalize().mul(this_mag)

            this.set_velocity(new_this_velocity);
        }
    }

    weapon_step(board, time_delta) {
        if (this.level >= AWAKEN_LEVEL) {
            this.name = "Shotgungungun";
        }

        // rotate the weapon
        this.rotate_weapon(0, this.speed_base * time_delta);

        this.shot_cooldown -= time_delta;

        if (this.shot_cooldown < 0) {
            this.shot_cooldown = this.shot_cooldown_max;

            // schut
            let firing_offset = this.firing_offsets[0].mul(this.weapon_data[0].size_multiplier).rotate(this.weapon_data[0].angle);
            let fire_pos = this.position.add(firing_offset);

            for (let i=0; i<this.num_bullets; i++) {
                let shot_angle = this.weapon_data[0].angle + random_float(
                    -this.bullet_spread, this.bullet_spread, this.board.random
                );

                board.spawn_projectile(
                    new ShotgungunProjectile(
                        this.board, this, 0, fire_pos,
                        this.proj_damage_base, 1, Vector2.forward.rotate(shot_angle),
                        random_float(3000, 8000, this.board.random),
                        this.board.gravity, this.board.random() < 0.5,
                        random_float(0.3, 0.5, this.board.random),
                        this.level >= AWAKEN_LEVEL ? 2 : 1
                    ), fire_pos
                )
            }

            this.recoil_movement();
            
            let snd_rand = Math.floor(this.independent_random() * 3);
            play_audio(["shotgun", "shotgun", "shotgun3"][snd_rand], 0.2);
        }
    }

    hit_other(other, with_weapon_index) {
        return super.hit_other(other, with_weapon_index, 1);
    }

    hit_other_with_projectile(other, with_projectile) {
        let result = super.hit_other_with_projectile(other, with_projectile);

        return result;
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Significant self-knockback on each shot.`
        )
        this.write_desc_line(
            `Bullet damage: ${this.proj_damage_base.toFixed(2)}`
        )
        this.write_desc_line(
            `Gun rotation speed: ${this.speed_base.toFixed(0)} deg/s`
        )
        this.write_desc_line(
            `Bullet count: ${this.num_bullets}`
        )
    }
}


class NukeBall extends WeaponBall {
    static ball_name = "Nuke";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "Nuke";
        this.description_brief = "Explodes after 60 seconds, dealing overwhelming damage to everything. Starts on 25 HP.";
        this.level_description = "Gains more max HP per level (+25 per level)";

        this.quote = "I'm not sure how you managed this, but good work.";

        this.default_colour = Colour.from_hex("#008000");

        this.tier = TIERS.DISMAL;

        this.category = CATEGORIES.SILLY2;
        //  how tf do you even tag this
        // this.tags = [

        // ];

        this.entry_animation = "snipe";
        this.entry_animation_offset = ANIMATION_STANDARD_DATA[this.entry_animation].offset;
        this.entry_animation_keyframes = ANIMATION_STANDARD_DATA[this.entry_animation].keyframes;

        this.weapon_data = [

        ];

        this.max_hp = 25 * (1 + this.level);
        this.hp = this.max_hp;

        this.explode_delay_max = 60;
        this.explode_last_count = 0;
        this.exploding = false;
        this.explode_delay = this.explode_delay_max;
        
        this.beep_delay_max = 5;
        this.beep_delay_decay = 0.919;
        this.beep_delay = this.beep_delay_max;
    }

    weapon_step(board, time_delta) {
        if (!this.explode_last_count) {
            this.explode_last_count = this.board.duration;
        }

        this.explode_delay -= (this.board.duration - this.explode_last_count);
        this.beep_delay -= (this.board.duration - this.explode_last_count);
        this.explode_last_count = this.board.duration;

        if (this.beep_delay <= 0) {
            this.beep_delay_max *= this.beep_delay_decay;
            this.beep_delay = this.beep_delay_max;
            play_audio("bomb_beep", 0.175);
            this.board.spawn_particle(new Particle(
                this.position, 0, 2, entity_sprites.get("ult_flash"),
                12, 2
            ), this.position);
        }

        if (this.explode_delay <= 0 && !this.exploding) {
            this.exploding = true;
            this.takes_damage = false;
            this.collision = false;
            this.moves = false;

            let framespeed = 12;
            let p2 = new Particle(
                this.position, 0, 40,
                entity_sprites.get("holy_hand_grenade_whiteout"),
                framespeed, 2
            );

            this.board.spawn_particle(p2, this.position);

            this.board.set_cutscene_timer(new Timer(b => {
                play_audio("huge_explosion", 0.4);
                play_audio("flash-bang-sfx", 0.125);
                play_audio("lightningbolt4", 0.5);

                let p2 = new Particle(
                    this.position, 0, 40, 
                    entity_sprites.get("holy_hand_grenade_whiteout"),
                    0, 3.5
                );
                p2.add_component(new FrameControlParticleComponent(this.board, 5));
                p2.add_component(new FadeOutParticleComponent(this.board, 2, 1));
                this.board.spawn_particle(p2, this.position).time_locked = false;

                let hits = 0;
                let dmg = 1;
                this.board.set_timer(new Timer(_ => {
                    let hit_anyone = false;
                    this.board.balls.forEach(b => {
                        if (b.hp <= 0)
                            return;

                        play_audio("impact");
                        if (b.id == this.id) {
                            // this.hit_other(b, 0, 1);
                        } else {
                            hit_anyone = true;
                            this.hit_other(b, 0, dmg);
                        }

                        b.apply_hitstop(BASE_HITSTOP_TIME);
                    });

                    if (!hit_anyone) {
                        this.hp = 0;
                    } else {
                        this.hp = this.max_hp;
                    }

                    dmg++;
                    hits++;

                    return hits < 1000;
                }, 0.025, true));
            }, 4 / framespeed))
        }
    }

    hit_other(other, with_weapon_index, damage_override=null) {
        let result = super.hit_other(other, with_weapon_index, damage_override ?? 1);

        return result;
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        if (this.exploding) {
            this.write_desc_line(
                `It's over.`
            )
        } else {
            this.write_desc_line(
                `Explodes in ${this.explode_delay.toFixed(1)}s!`
            )

            this.write_desc_line(
                `${"#".repeat(Math.max(0, this.explode_delay) / 2)}`
            )
        }
    }
}


class NormalerBall extends WeaponBall {
    
}


class BerserkerShockwaveProjectile extends PersistentAoEProjectile {
    constructor(board, source, source_weapon_index, position, damage, size) {
        super(board, source, source_weapon_index, position, damage, size, 1, "berserker_shockwave");

        this.hitboxes_by_frame = [
            [],
            [{pos: new Vector2(0, 0), radius: 16}],
            [{pos: new Vector2(0, 0), radius: 24}],
            [{pos: new Vector2(0, 0), radius: 36}],
            [{pos: new Vector2(0, 0), radius: 36}],
            [{pos: new Vector2(0, 0), radius: 36}],
            [{pos: new Vector2(0, 0), radius: 36}],
            [{pos: new Vector2(0, 0), radius: 36}],
            [],
            [],
            [],
            [],
            [],
            []
        ]
    }

    hit_ball(ball, delta_time) {
        super.hit_ball(ball, delta_time);

        ball.apply_hitstop(2);
    }
}

class GamblerProjectile extends HitscanProjectile {
    constructor(board, source, source_weapon_index, position, damage, target_position) {
        super(board, source, source_weapon_index, position, damage, target_position);

        this.max_width = 12;
        this.sprite_colour = Colour.yellow.lerp(default_cols[8], Math.max(this.damage / 101, 0)).css();
    }
}

class HornetThreadstormProjectile extends PersistentAoEProjectile {
    constructor(board, source, source_weapon_index, position, damage, size) {
        super(board, source, source_weapon_index, position, damage, size, 0.75, "skong_thread_storm");

        this.hitboxes_by_frame = [
            [],
            [{pos: new Vector2(-8, -8), radius: 56}],
            [{pos: new Vector2(-8, -8), radius: 56}],
            [{pos: new Vector2(-8, -8), radius: 56}],
            [{pos: new Vector2(-8, -8), radius: 56}],
            [{pos: new Vector2(-8, -8), radius: 56}],
            [{pos: new Vector2(-8, -8), radius: 56}],
            [{pos: new Vector2(-8, -8), radius: 56}],
            [],
            []
        ]

        this.alternative_layer = "fg1";
    }

    hit_ball(ball, delta_time) {
        super.hit_ball(ball, delta_time);

        this.ignore_balls.clear();[]
    }
}

class BulletProjectile extends InertiaRespectingStraightLineProjectile {
    constructor(board, source, source_weapon_index, position, damage, size, direction, speed, inertia_vel) {
        super(board, source, source_weapon_index, position, damage, size, direction, speed, inertia_vel);
    
        this.sprite = "bullet";
        this.set_hitboxes([
            {pos: new Vector2(-4, 0), radius: 4},
            {pos: new Vector2(0, 0), radius: 4},
            {pos: new Vector2(4, 0), radius: 4},
        ]);
    }
}

class CursedEnergyBlackFlashProjectile extends PersistentAoEProjectile {
    constructor(board, source, source_weapon_index, position, damage, size, orientation, suffix) {
        super(board, source, source_weapon_index, position, damage, size, 1, "blackflash"+suffix);

        this.orientation = orientation;

        this.hitboxes_by_frame = [
            [],
            [{pos: new Vector2(-16, 16), radius: 24}],
            [{pos: new Vector2(-16, 16), radius: 24}],
            [{pos: new Vector2(-16, 16), radius: 36}],
            [{pos: new Vector2(-16, 16), radius: 36}],
            [{pos: new Vector2(-16, 16), radius: 48}],
            [{pos: new Vector2(-16, 16), radius: 48}],
            [{pos: new Vector2(-16, 16), radius: 48}],
            [{pos: new Vector2(-16, 16), radius: 48}],
            [{pos: new Vector2(-16, 16), radius: 48}],
            [{pos: new Vector2(-16, 16), radius: 48}],
            [],
            [],
            [],
            [],
            [],
        ]

        this.alternative_layer = "fg1";
    }

    hit_ball(ball, delta_time) {
        super.hit_ball(ball, delta_time);

        ball.set_velocity(ball.velocity.mul(0.5));

        ball.apply_hitstop(BASE_HITSTOP_TIME * 2);
    }
}

class CursedEnergyPurpleProjectile extends InertiaRespectingStraightLineProjectile {
    constructor(board, source, source_weapon_index, position, damage, size, direction, speed, inertia_vel) {
        super(board, source, source_weapon_index, position, damage, size, direction, speed, inertia_vel);
    
        this.sprite = "purple_static";
        this.set_hitboxes([
            {pos: new Vector2(0, 0), radius: 32},
        ]);

        this.trail_time_max = 0.025;
        this.trail_time = 0;

        this.parriable = false;
    }

    physics_step(time_delta) {
        super.physics_step(time_delta);

        this.trail_time -= time_delta;
        if (this.trail_time <= 0) {
            this.trail_time += this.trail_time_max;

            this.board.spawn_particle(new Particle(
                this.position, 0, this.size / PROJ_SIZE_MULTIPLIER,
                entity_sprites.get("purple_trail"), 12, 1
            ), this.position)
        }
    }

    hit_other_projectile(other_projectile) {
        super.hit_other_projectile(other_projectile);
        this.active = true;
    }

    get_parried(by) {
        super.get_parried(by);
        this.active = true;
    }

    hit_ball(ball, delta_time) {
        super.hit_ball(ball, delta_time);
        this.active = true;
    }

    collide_wall(pos) {
        super.collide_wall(pos);
        this.active = true;
    }
} 

class ShotgungunProjectile extends Projectile {
    constructor(board, source, source_weapon_index, position, damage, size, direction, speed, gravity, reversed, fire_delay, times=1) {
        super(board, source, source_weapon_index, position, damage, size, direction, speed);

        this.gravity = gravity;
        this.proj_velocity = this.direction.mul(this.speed);

        this.sprite = `shotgun_projectile`;

        this.set_hitboxes([
            // {pos: new Vector2(0, 0), radius: 16},
        ]);

        this.rotation_speed = random_float(90, 360, this.board.random);

        this.fire_delay = fire_delay;
        this.reversed = reversed;

        this.times = times;
    }

    physics_step(time_delta) {
        this.set_pos(this.position.add(this.proj_velocity.mul(time_delta)));

        this.proj_velocity = this.proj_velocity.add(this.gravity.mul(time_delta));
    
        let new_direction_angle = this.direction_angle + ((this.rotation_speed * (Math.PI / 180)) * (this.reversed ? -1 : 1) * time_delta);
        this.set_dir(new Vector2(1, 0).rotate(new_direction_angle));

        if (this.fire_delay > 0) {
            this.fire_delay -= time_delta;
            if (this.fire_delay <= 0) {
                this.shoot();
            }
        }
    }

    shoot() {
        let firing_offset = this.source.firing_offsets[0].mul(this.size * 0.25).rotate(this.direction_angle);
        let fire_pos = this.position.add(firing_offset);

        for (let i=0; i<this.source.num_bullets; i++) {
            let shot_angle = this.direction_angle + random_float(
                -this.source.bullet_spread, this.source.bullet_spread, this.board.random
            );

            let col = Colour.yellow.lerp(Colour.orange, random_float(0, 1, this.board.random));
            let width = random_float(...this.source.width_range, this.board.random);

            if (this.times <= 1) {
                this.board.spawn_projectile(
                    new ShotgunProjectile(
                        this.board,
                        this.source, 0, fire_pos, this.source.proj_damage_base,
                        new Vector2(1, 0).rotate(shot_angle).mul(20000).add(fire_pos),
                        width, col
                    ), fire_pos
                )
            } else {
                this.board.spawn_projectile(
                    new ShotgungunProjectile(
                        this.board, this.source,
                        0, fire_pos, this.source.proj_damage_base,
                        this.size / PROJ_SIZE_MULTIPLIER, Vector2.forward.rotate(shot_angle),
                        random_float(3000, 8000, this.board.random), this.board.gravity,
                        this.board.random() < 0.5,
                        random_float(0.3, 0.5, this.board.random),
                        this.times - 1
                    ), fire_pos
                );
            }
        }

        this.recoil_movement();
        
        let snd_rand = Math.floor(this.source.independent_random() * 3);
        play_audio(["shotgun", "shotgun", "shotgun3"][snd_rand], 0.2);
    }

    recoil_movement() {
        this.proj_velocity = this.proj_velocity.add(
            new Vector2(-6000, 0).rotate(this.direction_angle)
        );
    }

    hit_other_projectile(other_projectile) {
        super.hit_other_projectile(other_projectile);

        this.make_splash();
    }

    hit_ball(ball, delta_time) {
        super.hit_ball(ball, delta_time);

        this.make_splash();
    }

    get_parried(by) {
        super.get_parried(by);

        this.make_splash();
    }
}

let additional_selectable_balls = [
    ThirteenLongswordsBall, AStickBall, ThirteenSticksBall, GreatsordBall,
    ExtralongswordBall, SuperDummyBall, SuperNeedleBall, SuperDaggerBall,
    BerserkerBall, BigBall, ShieldBall, GamblerBall, NotSoSuperDaggerBall,
    RailgunIfItLockedIn, SwordAndShieldBall, HornetBall, HyperParrierBall,
    ThwompBall, MachineGunBall, ThiccNeedleBall, FourteenLongswordsBall,
    ShotgunMagnumBall, CursedEnergyBall, BiggerBall
]

let additional2_selectable_balls = [
    LemonBall, ShapeshifterBall, ShotgungunBall, NukeBall
]