class LeadUueBall extends WeaponBall {
    static ball_name = "Lead-Ununennium";

    constructor(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed) {
        super(board, mass, radius, colour, bounce_factor, friction_factor, player, level, reversed);
    
        this.name = "Lead-Ununennium";
        this.description_brief = "Holds a lead container that deals 5 damage. When hit, or on parry, the container is briefly opened, releasing a speck of Ununennium that applies slow, poison and burn in an area around it. After a few seconds or when destroyed, the speck will detonate, applying additional poison and burn.";
        this.level_description = "Slightly increases container rotation speed, reduces opening cooldown and increases poison intensity.";
        this.max_level_description = "Periodically causes showers of rain. If water touches Ununennium, it produces a gigantic explosion that deals huge damage and applies burn to everything (including allies and self!)";
        // this.ult_description = "Throws the container into the air, causing Ununenium specks to rain down followed by the container itself. It must be picked up again by colliding with it.";
        
        this.quote = "Thank you @Kentaurus for the design.";

        this.pronoun = PRONOUN.HE;
        this.tagline = "Lead-Ununennium fights directionlessly with world-ending power hidden away in his heavy lead container. Every so often, a few specks might leak out... invariably causing havoc.";
        this.description = ""
        this.lore_description = `Some time after the opening of the riftways, a young ball became the first to tether to an unstable sample of uranium. Given previous strides in tethering theory, this on its own was unremarkable - but the realisation that such a tether completely stopped radioactive decay was of much greater interest.

In the ensuing flurry of experimentation, "stable" forms of elements with half-lives in the nanoseconds were soon created, pushing study of these previously elusive substances to new frontiers... including, of course, for the creation of weapons.

Radioactivity itself, however, proved much more challenging for balls to harness: the conceptual grounding afforded by tethering stopped decay completely, which, as one might expect, rendered even the most previously dangerous elements completely safe. Their greatest boon was instead just their immense weight.

However, as with all conceptual study, "where there is a will, there is a way." A particularly plucky test subject experimented with a weapon that fired radioactive ammunition and, with some clever controlled detethering, was able to cause the slugs to begin decay - and subsequently detonate - while in flight.

Of course, with stable isolates of elements as heavy as Unbinilium, some more amoral scientists would aim far, far higher, aiming to supercharge the volatility of these new super-heavy, low-valence substances.

A lost, despondent ball, far beyond ideal tethering age, awoke in a plain white room, featureless and empty aside from a heavy, firmly closed box. As the conceptual deprivation closed in, the ball half-consciously, half-subconsciously, reached out in all directions... and tethered. Overwhelmed by the conceptual rush, it became incapable of higher function, shambling aimlessly until one scientist entered the room and instructed them to follow, which, wordlessly, it did.

Lead-Ununennium would be commanded through testing chambers and taught how to fight with its newly tethered container, its only two companions a disembodied voice and a second, slightly more conscious test subject named Oganesson. With the help of Oganesson, Lead-Ununennium built up conceptual tolerance and slowly regained its mind. The two became closer as they continued to be trained. Oganesson, undeterred by her friend's struggle to vocalise more than a "yes" or "no", shared her secrets, frustrations and memories, slowly building up the courage she needed to suggest her plan.

The plan was reckless, stupid and dangerous. It was also their only hope of escape. Knowing every path, and with strength far beyond what she showed the researchers, she broke out of the building, Lead-Ununennium in tow, until they were out. Free, with rain, fresh wind and real sunlight for the first time since either of them could remember, Oganesson moved to hide away from the mounting numbers of searchlights inside the compound. But Lead-Ununennium did not move. They looked up, vision focused for the first time in months. He opened his lead container wide, and

threw

it

out

into

the

rain`
        this.weapon_relationship = "..."
        this.lore_origin = "Remnath"
        this.lore_temperament = "Listless"
        this.lore_affiliation = "Independent"
        this.lore_alignment = "green"
        this.lore_birthday = "Unknown"

        this.default_colour = Colour.from_hex("#5CB750")

        this.tier = TIERS.A;
        if (level >= AWAKEN_LEVEL) {
            this.tier = TIERS.APLUS;
        }

        this.category = CATEGORIES.IRREGULAR;
        this.tags = [
            TAGS.HYBRID,
            TAGS.OFFENSIVE,
            TAGS.AILMENTS,
            TAGS.PROJECTILES,
            TAGS.LEVELS_UP,
            TAGS.CAN_AWAKEN,
        ];

        // this.ult_cost = DEFAULT_ULT_COST * 0.8;
        // this.ult_cutscene_duration = 3;
        // this.ult_line = [
        //     {
        //         text: "...No.",
        //         initial_delay: 0,
        //         delay_per_char: 0.2,
        //         mods: {
        //             shaking: true
        //         }
        //     },
        // ]

        this.speak_voice = "buh1";

        this.weapon_data = [
            new BallWeapon(0.5, "lead_uue", [
                {pos: new Vector2(32, 64), radius: 26},
            ])
        ];

        this.damage_base = 5;
        this.speed_base = 90 + (0.02 * this.level);

        this.uue_release_cooldown_max = 5 - (0.02 * this.level);
        this.uue_release_cooldown = 0;

        this.uue_proj_speed = [5000, 10000];
        this.uue_proj_duration = 3;

        this.uue_slow_mul = 0.1;
        this.uue_hit_cooldown = 0.05;
        this.uue_damage_freq = 0.01;
        this.uue_poison_duration = 0.5;
        this.uue_poison_intensity = 0.2;
        this.uue_burn_intensity = 0.05;

        this.uue_expire_effect_mul = 20;

        this.awaken_rain_cooldown_max = 15;
        this.awaken_rain_cooldown = this.awaken_rain_cooldown_max;

        this.awaken_delay_per_drop = 0.1;
        this.awaken_drop_count = 100;

        this.awaken_uue_explosion_dmg = 5;
        this.awaken_uue_explosion_burn = 0.5;
        this.awaken_uue_explosion_ally_mult = 0.5;

        this.last_hits = new Map();
    }

    weapon_step(board, time_delta) {
        // rotate the weapon
        this.rotate_weapon(0, this.speed_base * time_delta);

        this.uue_release_cooldown -= time_delta;

        if (this.level >= AWAKEN_LEVEL) {
            this.awaken_rain_cooldown -= time_delta;
            while (this.awaken_rain_cooldown <= 0) {
                this.awaken_rain_cooldown += this.awaken_rain_cooldown_max;

                let n = 0;
                let wind = random_float(-0.2, 0.2, this.board.random);
                this.board.set_timer(new Timer(_ => {
                    let pos = new Vector2(
                        random_float(0, this.board.size.x, this.board.random),
                        random_float(-256, -16, this.board.random)
                    );

                    this.board.spawn_projectile(
                        new UueRainProjectile(
                            this.board, this, 0, pos,
                            1, new Vector2(wind, 1).normalize(), 8000
                        ), pos
                    );

                    n++;
                    return n <= this.awaken_drop_count;
                }, this.awaken_delay_per_drop, true));

                play_audio("rain", 0.04);
            }
        }
    }

    try_release_uue() {
        if (this.uue_release_cooldown <= 0) {
            this.uue_release_cooldown = this.uue_release_cooldown_max;
            this.weapon_data[0].sprite = "lead_uue_open";
            this.board.set_timer(new Timer(b => {
                let pos = this.get_weapon_offset(0).add(this.position);
                this.board.spawn_projectile(new UueSpeckProjectile(
                    this.board, this, 0,
                    pos, 1, Vector2.forward.rotate(this.weapon_data[0].angle),
                    random_float(...this.uue_proj_speed, this.board.random), this.board.gravity
                ), pos);
            }, 0.1));

            this.board.set_timer(new Timer(b => {
                this.weapon_data[0].sprite = "lead_uue";
            }, 0.5));
        }
    }

    hit_other_with_projectile(other, with_projectile) {
        let result = super.hit_other_with_projectile(other, with_projectile);
        if (with_projectile instanceof UueSmallExplosionProjectile) {
            other.apply_invuln(0, true);
                
            other.hitstop = 0;
            this.hitstop = 0;

            result.mute = true;

            this.last_hits.set(other.id, this.board.duration);
        }

        return result;
    }

    parry_weapon(with_weapon_index, other_ball, other_weapon_id) {
        let result = super.parry_weapon(with_weapon_index, other_ball, other_weapon_id);

        this.try_release_uue();

        return result;
    }

    parry_projectile(with_weapon_index, projectile) {
        let result = super.parry_projectile(with_weapon_index, projectile);

        this.try_release_uue();

        return result;
    }
    
    get_hit(source, damage, hitstop, invuln=null, round_up=true) {
        let result = super.get_hit(source, damage, hitstop, invuln, round_up);

        this.try_release_uue();

        return result;
    }

    hit_other(other, with_weapon_index) {
        let dmg = this.damage_base;
        let result = super.hit_other(other, with_weapon_index, dmg);

        return result;
    }

    render_reduced_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Damage/speed: ${this.damage_base.toFixed(2)} / ${this.speed_base.toFixed(0)} deg/s`
        )
    }

    render_stats(canvas, ctx, x_anchor, y_anchor, sizedown) {
        this.start_writing_desc(ctx, x_anchor, y_anchor, sizedown);

        this.write_desc_line(
            `Damage: ${this.damage_base.toFixed(2)}`
        )
        this.write_desc_line(
            `Rotation speed: ${this.speed_base.toFixed(0)} deg/s`
        )
        if (this.uue_release_cooldown <= 0) {
            this.write_desc_line(
                `Speck ready`, true
            )
        } else {
            this.write_desc_line(
                `Speck ready in: ${this.uue_release_cooldown.toFixed(1)}s`, true
            )
        }

        if (this.level <= AWAKEN_LEVEL) {
            this.write_desc_line(
                `Time until rain: ${this.awaken_rain_cooldown.toFixed(1)}s`, true
            )
        }
    }
}

class UueSpeckProjectile extends Projectile {
    constructor(board, source, source_weapon_index, position, size, direction, speed, gravity) {
        super(board, source, source_weapon_index, position, 0, size, direction, speed);

        this.gravity = gravity;
        this.original_gravity = this.gravity;
        this.proj_velocity = this.direction.mul(this.speed);

        this.sprite = `uue`;

        this.set_hitboxes([]);

        this.rotation_speed = random_float(270, 540, this.board.random);

        this.nocollide_duration = 0.5;

        this.fuse = this.source.uue_proj_duration;

        this.small_expl_cd_max = this.source.uue_damage_freq;
        this.small_expl_cd = 0;
    }

    physics_step(time_delta) {
        this.nocollide_duration -= time_delta;
        if (this.nocollide_duration <= 0) {
            this.set_hitboxes([
                {pos: new Vector2(0, 0), radius: 16},
            ]);
            this.nocollide_duration = Number.POSITIVE_INFINITY;
        }

        this.small_expl_cd -= time_delta;
        while (this.small_expl_cd <= 0) {
            this.board.spawn_projectile(new UueSmallExplosionProjectile(
                this.board, this.source, 0,
                this.position, 2, false
            ), this.position);
            this.small_expl_cd += this.small_expl_cd_max;
        }

        this.set_pos(this.position.add(this.proj_velocity.mul(time_delta)));

        this.proj_velocity = this.proj_velocity.add(this.gravity.mul(time_delta));

        this.fuse -= time_delta;
        let fuse_factor = (this.fuse / this.source.uue_proj_duration);
        let fuse_factor2 = Math.max(0, (this.fuse / this.source.uue_proj_duration) - (2/3)) * (3/2);
        this.proj_velocity = this.proj_velocity.mul(Math.pow(0.1 * fuse_factor, time_delta));
        this.gravity = this.original_gravity.mul(fuse_factor2);
        
        if (fuse_factor <= 0) {
            this.small_blo_up();
        }

        let new_direction_angle = this.direction_angle + ((this.rotation_speed * (Math.PI / 180)) * time_delta);
        this.set_dir(new Vector2(1, 0).rotate(new_direction_angle));
    }

    small_blo_up() {
        this.board.spawn_projectile(new UueSmallExplosionProjectile(
            this.board, this.source, 0,
            this.position, 3, true
        ), this.position);

        this.active = false;
    }
    
    hit_other_projectile(other_projectile) {
        super.hit_other_projectile(other_projectile);
        this.active = true;

        // If water, blo up
        // else, blo up (small)
        this.small_blo_up();
    }

    hit_ball(ball, delta_time) {
        super.hit_ball(ball, delta_time);
        this.active = true;

        // blo up (small)
        ball.apply_invuln(0, true);
        this.small_blo_up();
    }

    get_parried(by) {
        super.get_parried(by);
        this.active = true;

        // blo up (small)
        this.small_blo_up();
    }
}

class UueSmallExplosionProjectile extends PersistentAoEProjectile {
    constructor(board, source, source_weapon_index, position, size, expiry) {
        super(board, source, source_weapon_index, position, 0, size, expiry ? 0.1 : 0.01, expiry ? "uue_glow2" : "uue_glow");

        this.hitboxes_by_frame = [
            [{pos: new Vector2(0, 0), radius: 48}],
            [{pos: new Vector2(0, 0), radius: 48}],
        ];

        this.alternative_layer = "fg1";

        this.expiry = expiry;

        this.source.last_hits.keys().forEach(k => {
            let d = this.source.last_hits.get(k);
            if (!expiry && d + this.source.uue_hit_cooldown > this.board.duration) {
                this.ignore_balls.add(k);
            }
        })

        this.hit_particles_override = "hit_fire";
    }

    hit_ball(ball, time_delta) {
        super.hit_ball(ball, time_delta);

        this.source.apply_poison(
            ball,
            this.source.uue_poison_intensity * (this.expiry ? (this.source.uue_expire_effect_mul * 0.5) : 1),
            this.source.uue_poison_duration * (this.expiry ? (this.source.uue_expire_effect_mul * 0.5) : 1),
        );

        this.source.apply_burn(
            ball, this.source.uue_burn_intensity * (this.expiry ? this.source.uue_expire_effect_mul : 1)
        );

        let times = 1 * (this.expiry ? this.source.uue_expire_effect_mul : 1);
        for (let i=0; i<times; i++) {
            let velocity_lost = ball.velocity.mul(this.source.uue_slow_mul);
            let original_angle = ball.velocity.angle();

            ball.set_velocity(ball.velocity.sub(velocity_lost));
            ball.temp_stat_modifiers.timespeed_mult *= 1 - this.source.uue_slow_mul;

            this.board.set_timer(new Timer(b => {
                let new_angle = ball.velocity.angle();
                let diff = new_angle - original_angle;
                ball.set_velocity(ball.velocity.add(velocity_lost.rotate(diff)));
                ball.temp_stat_modifiers.timespeed_mult /= 1 - this.source.uue_slow_mul;
            }, 1 + (0.05 * i)));
        }

        this.ignore_balls.add(ball.id);
    }
}

class UueRainProjectile extends InertiaRespectingStraightLineProjectile {
    constructor(board, source, source_weapon_index, position, size, direction, speed) {
        super(board, source, source_weapon_index, position, 0, size, direction, speed, Vector2.zero);

        this.sprite = "rain";
        this.collides_other_projectiles = false;
        this.can_hit_source = false;
        this.can_hit_allied = false;
        this.can_hit_enemy = false;
    }

    physics_step(time_delta) {
        super.physics_step(time_delta);

        let proj_collided = this.board.projectiles.find(pr => {
            return pr instanceof UueSpeckProjectile && pr.position.sqr_distance(this.position) <= 65536;
        });

        if (proj_collided) {
            this.active = false;
            proj_collided.active = false;

            let pos = proj_collided.position.add(new Vector2(600, -1100));
            this.board.spawn_projectile(new UueExplosionProjectile(
                this.board, this.source, this.source_weapon_index,
                pos, this.source.awaken_uue_explosion_dmg, 4, 1
            ), pos);

            play_audio("explosion", 0.1);
            play_audio("lightningbolt4", 0.3);
        }
    }
}

class UueExplosionProjectile extends PersistentAoEProjectile {
    constructor(board, source, source_weapon_index, position, damage, size, duration) {
        super(board, source, source_weapon_index, position, damage, size, duration, "explosion_bulao_3");

        this.hitboxes_by_frame = [
            [],
            [{pos: new Vector2(-8, 8), radius: 24}],
            [{pos: new Vector2(-4, 8), radius: 36}],
            [{pos: new Vector2(-4, 8), radius: 48}],
            [{pos: new Vector2(-4, 8), radius: 48}],
            [{pos: new Vector2(-4, 8), radius: 48}],
            [{pos: new Vector2(-4, 8), radius: 48}],
            [{pos: new Vector2(-4, 8), radius: 48}],
            [{pos: new Vector2(-4, 8), radius: 48}],
            [{pos: new Vector2(-4, 8), radius: 48}],
            [{pos: new Vector2(-4, 8), radius: 48}],
            [{pos: new Vector2(-4, 8), radius: 48}],
            [],
            [],
            [],
            []
        ];

        this.alternative_layer = "fg1";

        this.can_hit_allied = true;
        this.can_hit_source = true;
    }

    hit_ball(ball, time_delta) {
        let mul = 1;
        if (this.source.allied_with(ball)) {
            mul = this.source.awaken_uue_explosion_ally_mult;
            this.damage *= mul;
        }

        super.hit_ball(ball, time_delta);

        if (this.source.allied_with(ball))
            this.damage /= mul;

        this.source.apply_burn(ball, this.source.awaken_uue_explosion_burn * mul);

        ball.apply_invuln(0.05, true);
        ball.hitstop = 0.05;

        this.ignore_balls.clear();
    }
}

let irregular_selectable_balls = [
    RoguelikeSeason1BallMortimerBall, LeadUueBall
]