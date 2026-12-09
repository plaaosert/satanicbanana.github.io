let ready_play_music = true;
let scene_time_start = 0;
let opening_anim_state = 0;
let opening_maintitle_txtmargin = 0;
let opening_animation_jumpin_prog = 0;

function opening_animation() {
    window.requestAnimationFrame(opening_animation);
    if (!fully_loaded) {
        return;
    }

    if (ready_play_music) {
        ready_play_music = false;
        scene_time_start = Date.now() + 1000;
        opening_anim_state = -1;
        
    }

    if (opening_anim_state == -1) {
        if (Date.now() > scene_time_start) {
            play_music("lg_modern_life", 0.5);
            scene_time_start = Date.now();
            opening_anim_state++;
        }

        return;
    }

    let titletext = ["- CHOOSE ", "YOUR ", "STARTING ", "BALL -", ""];
    let breaks = [100, 350, 450, 690, 810];
    if (opening_anim_state < 5) {
        if (Date.now() > scene_time_start + breaks[opening_anim_state]) {
            document.querySelector(".roguelike-screen .maintitle").textContent += titletext[opening_anim_state];
            opening_anim_state++;

            if (opening_anim_state == 5) {
                document.querySelector(".roguelike-screen .roguelike-weapon-picks").classList.remove("nodisplay");
                document.querySelectorAll(".roguelike-screen .roguelike-weapon-pick").forEach(e => e.classList.add("roguelike-pick-jumpin"));
                opening_maintitle_txtmargin = 0;
                document.querySelector(".roguelike-screen .maintitle").style.marginBottom = ``;
            }
        }
    }

    if (opening_anim_state == 4) {
        opening_maintitle_txtmargin = lerp(opening_maintitle_txtmargin, 284, 0.5);
        document.querySelector(".roguelike-screen .maintitle").style.marginBottom = `${opening_maintitle_txtmargin}px`;
    }

    if (opening_anim_state == 5) {
        opening_animation_jumpin_prog = lerp(opening_animation_jumpin_prog, 1, 0.05);
        document.querySelectorAll(".roguelike-screen .roguelike-weapon-pick").forEach((e, i) => {
            e.style.setProperty("--wmod", `${opening_animation_jumpin_prog * (16 * (i-1))}px`);
            e.style.opacity = opening_animation_jumpin_prog;
        })
    }

    if (opening_anim_state == 5) {
        if (Date.now() - scene_time_start > 2300) {
            opening_anim_state++;
            plaaospeak(150, 150, -1, true, false, ...("hi!".split(" ")));
        }
    }

    if (opening_anim_state == 6) {
        if (Date.now() - scene_time_start > 4000) {
            opening_anim_state++;
            plaaospeak(0, 150, -1, false, false, ...("This is a little event mode I wanted to give a try.".split(" ")));
        }
    }

    if (opening_anim_state == 7) {
        if (Date.now() - scene_time_start > 7000) {
            opening_anim_state++;
            plaaospeak(0, 150, -1, false, false, ...("We'll start with a C-tier ball and fight stronger and stronger opponents until we lose.".split(" ")));
        }
    }

    if (opening_anim_state == 8) {
        if (Date.now() - scene_time_start > 11000) {
            opening_anim_state++;
            plaaospeak(0, 150, -1, false, false, ...("After each fight, you'll be able to choose one of three upgrades, which might be...".split(" ")));
        }
    }

    if (opening_anim_state == 9) {
        if (Date.now() - scene_time_start > 14000) {
            opening_anim_state++;
            plaaospeak(0, 150, -1, false, false, ...("stats bonuses,".split(" ")));
        }
    }

    if (opening_anim_state == 10) {
        if (Date.now() - scene_time_start > 15500) {
            opening_anim_state++;
            plaaospeak(0, 150, -1, false, false, ...("new weapons,".split(" ")));
        }
    }

    if (opening_anim_state == 11) {
        if (Date.now() - scene_time_start > 17000) {
            opening_anim_state++;
            plaaospeak(0, 150, -1, false, false, ...("or something else!".split(" ")));
        }
    }

    if (opening_anim_state == 12) {
        if (Date.now() - scene_time_start > 19000) {
            opening_anim_state++;
            plaaospeak(0, 150, -1, false, false, ...("So your first choice is this:".split(" ")));
        }
    }

    if (opening_anim_state == 13) {
        if (Date.now() - scene_time_start > 21000) {
            opening_anim_state++;
            plaaospeak(0, 150, -1, false, false, ...("choose a weapon for your fighter... and choose a name!".split(" ")));
        }
    }

    if (opening_anim_state == 14) {
        if (Date.now() - scene_time_start > 24000) {
            opening_anim_state++;
            plaaospeak(0, 150, -1, false, false, ...("I'll choose the name with the most likes and the weapon with the most votes.".split(" ")));
        }
    }

    if (opening_anim_state == 15) {
        if (Date.now() - scene_time_start > 28500) {
            opening_anim_state++;
            plaaospeak(0, 150, 2000, false, false, ...("and yes, you can consider this a campaign mode teaser. or at least a sign that i haven't forgotten about it.".split(" ")));
        }
    }

    if (opening_anim_state == 16) {
        if (Date.now() - scene_time_start > 33000) {
            opening_anim_state++;
            plaaospeak(0, 150, 2000, false, true, ...("Good luck!".split(" ")));
        }
    }
}

function plaaospeak(delay_start, delay_per, delay_end, enterbefore, exitafter, ...textsegments) {
    if (enterbefore) {
        document.querySelector(".plaao-speak-container").classList.add("bouncein");
        document.querySelector(".plaao-speak-container").classList.remove("nodisplay");
    }

    document.querySelector(".plaao-speak-container .dialogbox").classList.add("nodisplay");

    setTimeout(() => {
        plaaospeak_vrb(delay_start, delay_per, delay_end, enterbefore, exitafter, ...textsegments);
    }, 500);
}

function plaaospeak_vrb(delay_start, delay_per, delay_end, enterbefore, exitafter, ...textsegments) {
    let elem = document.querySelector(".plaao-speak-container .dialogbox");
    elem.classList.remove("nodisplay");
    elem.innerHTML = "";
    let d = delay_start;
    textsegments.forEach((seg, i) => {
        let e = document.createElement("span");

        let tt = d + 0;
        setTimeout(() => {
            e.classList.remove("hidden");
            play_audio(`plaao_bah_${random_int(0, 3)}`, 0.125);

            document.querySelector(".plaao-speak-container .plaao").classList.remove("bounce");
            document.querySelector(".plaao-speak-container .plaao").classList.add("bounce");
        }, tt);

        setTimeout(() => {
            document.querySelector(".plaao-speak-container .plaao").classList.remove("bounce");
        }, tt + (delay_per - 25));

        d += delay_per;
        if (seg instanceof Array) {
            e.textContent = seg[0];
            d += seg[1];
        } else {
            e.textContent = seg;
        }

        if (i < textsegments.length-1)
            e.textContent += "\xa0";

        e.classList.add("hidden");

        elem.append(e);
    });

    if (exitafter) {
        if (exitafter == 2) {
            // explosion ending
            setTimeout(() => {
                play_audio("explosion");

                let e2 = document.createElement("img");
                e2.src = "img/explosion/explosion.gif";

                let bbox = document.querySelector(".plaao-speak-container .plaao").getBoundingClientRect();

                e2.style.position = "absolute";
                e2.style.top = `${bbox.top - (96 * 0.4)}px`;
                e2.style.left = `${bbox.left - (96 * -0.0)}px`;

                e2.style.width = `${96 * 2}px`;
                e2.style.height = `${96 * 2}px`;

                document.body.append(e2);

                setTimeout(() => {
                    e2.remove();
                }, 1500);

                document.querySelector(".plaao-speak-container").classList.add("bounceout");
                document.querySelector(".plaao-speak-container").classList.add("nodisplay");
                elem.classList.add("nodisplay");
            }, d + delay_end);
        } else {
            setTimeout(() => {
                document.querySelector(".plaao-speak-container").classList.remove("bouncein");
                document.querySelector(".plaao-speak-container").classList.add("bounceout");
                elem.classList.add("nodisplay");
            }, d + delay_end);

            setTimeout(() => {
                document.querySelector(".plaao-speak-container").classList.add("nodisplay");
            }, d + delay_end + 500);
        }
    } else {
        // setTimeout(() => {
        //     elem.classList.add("nodisplay");
        // }, d + delay_end);
    }
}

function get_req_xp(level) {
    return Math.round(10 + (4 * level) + (0.75 * Math.pow(level, 2)));
}

function postgame_lose_screen() {
    document.querySelector(".roguelike-postgame-loss").classList.remove("nodisplay");
    render_level_stats(document.querySelector(".roguelike-postgame-loss .ballinfo"));
    render_xp(document.querySelector(".roguelike-postgame-loss"));
    document.querySelector(".roguelike-postgame-loss .ballinfo .ballicon").src = "img/etc/mortimer_gravestone.png"

    setTimeout(() => {
        plaaospeak(
            0, 150, 2000, true, false,
            ...(`Well, it was a good run.`.split(" "))
        )
    }, 4000);

    setTimeout(() => {
        plaaospeak(
            0, 150, 2000, false, false,
            ...(`I knew you shouldn't have taken that [INSERT UPGRADE HERE] upgrade.`.split(" "))
        )
    }, 6000);

    setTimeout(() => {
        plaaospeak(
            0, 150, 2000, false, false,
            ...(`Now, I'm going to take a break for a bit and finish the balance update.`.split(" "))
        )
    }, 10000);

    setTimeout(() => {
        plaaospeak(
            0, 150, 2000, false, false,
            ...(`Then... we'll have a tournament of all 20 A-tier balls. Look forward to it.`.split(" "))
        )
    }, 14000);

    setTimeout(() => {
        plaaospeak(
            0, 150, 10000, false, true,
            ...(`Thank you for watching!`.split(" "))
        )
    }, 20000);
}

function postgame_screen() {
    play_music("mahjong_04", 0.15);
    document.querySelector(".event-roguelike-menu").classList.remove("nodisplay");
    document.querySelector(".event-roguelike-menu .roguelike-postgame").classList.remove("nodisplay");

    document.querySelectorAll(".roguelike-postgame .weapontiertext").forEach(e =>{
        let tierinfo = TIERS_INFO[e.textContent.replaceAll("\xa0", "")];
        e.style.color = tierinfo.col.css();
        e.style.backgroundColor = tierinfo.col.lerp(Colour.black, 0.6).css();
    })

    render_xp();
    render_level_stats(document.querySelector(".roguelike-postgame .ballinfo"));
    setTimeout(() => {
        window.requestAnimationFrame(postgame_animation);

        // rank up
        if (ranking_up) {
            let base = 4000;
            setTimeout(() => {
                play_audio("taf_jackpot_fx3");
                shake_text(
                    document.querySelector(".roguelike-postgame .weapontier"),
                    0, 0.015, 5000
                )

                shake_text(
                    document.querySelector(".roguelike-postgame .ballinfo"),
                    0, 0.005, 5000
                )
            }, base);

            setTimeout(() => {
                let e2 = document.createElement("img");
                e2.src = "img/explosion/explosion.gif";

                let bbox = document.querySelector(".roguelike-postgame .weapontier").getBoundingClientRect();

                e2.style.zIndex = 999;
                e2.style.position = "absolute";
                e2.style.top = `${bbox.top - (50)}px`;
                e2.style.left = `${bbox.left + (10)}px`;

                e2.style.width = `${96 * 1}px`;
                e2.style.height = `${96 * 1}px`;

                document.body.append(e2);

                setTimeout(() => {
                    e2.remove();
                }, 1500);
            }, base + 4900);

            setTimeout(() => {
                render_level_stats(document.querySelector(".roguelike-postgame .ballinfo"), false, "A");
            }, base + 4950);

            setTimeout(() => {
                play_audio("taf_win1");
            }, base + 5000);

            setTimeout(() => {
                play_audio("peggle_fireworks");
            }, base + 5000 + 1000);
        }
    }, 500);
}

function shake_text(elem, amt, inc_per, max_dur, cur_dur=0) {
    if (!cur_dur)
        cur_dur = Date.now();

    let vec = random_on_circle(amt);
    elem.style.transform = `translate(${vec.x}px, ${vec.y}px)`;

    if (Date.now() - cur_dur < max_dur) {
        window.requestAnimationFrame(() => shake_text(elem, amt + inc_per, inc_per, max_dur, cur_dur));
    } else {
        elem.style.transform = "";
    }
}

let stop_postgame1 = false;
function postgame_screen_2() {
    opening_maintitle_txtmargin = 0;
    requestAnimationFrame(postgame_screen_2_anim);
    setTimeout(() => {
        stop_postgame1 = true;

        document.querySelector(".roguelike-postgame .roguelike-weapon-picks").classList.remove("nodisplay");
        document.querySelectorAll(".roguelike-postgame .roguelike-weapon-pick").forEach(
            e => e.classList.add("roguelike-pick-jumpin")
        );

        opening_maintitle_txtmargin = 32;
        document.querySelector(".roguelike-postgame .ballinfo").style.marginBottom = `${opening_maintitle_txtmargin}px`;

        requestAnimationFrame(postgame_screen_2_anim2);
    }, 250);

    setTimeout(() => {
        plaaospeak(
            150, 150, 4000, true, false,
            ...("Ahem. Right, anyway. Here's some more upgrades.".split(" "))
        )
    }, 1000);

    setTimeout(() => {
        plaaospeak(
            150, 150, 5000, false, true,
            ...("If you all vote for the same thing again I'm putting you up against Stick.".split(" "))
        )
    }, 6000);
}

function postgame_screen_2_anim() {
    if (stop_postgame1)
        return;

    // TODO make the movement amount based on the length of the upgrades
    // bbox
    // for now hardcoded

    opening_maintitle_txtmargin = lerp(opening_maintitle_txtmargin, 208 + 32, 0.125);
    document.querySelector(".roguelike-postgame .ballinfo").style.marginBottom = `${opening_maintitle_txtmargin}px`;

    document.querySelector(".event-roguelike-aux-menu .nextdisplay")?.classList?.remove("faded");
    let e = document.querySelector(".event-roguelike-aux-menu .nextdisplay .nexttiertext");
    if (e) {
        let tierinfo = TIERS_INFO[e.textContent.replaceAll("\xa0", "")];
        e.style.color = tierinfo.col.css();
        e.style.backgroundColor = tierinfo.col.lerp(Colour.black, 0.6).css();
    }

    if (!stop_postgame1)
        requestAnimationFrame(postgame_screen_2_anim);
}

function postgame_screen_2_anim2() {
    // opening_maintitle_txtmargin = 32;
    // document.querySelector(".roguelike-postgame .ballinfo").style.marginBottom = `${opening_maintitle_txtmargin}px`;

    opening_animation_jumpin_prog = lerp(opening_animation_jumpin_prog, 1, 0.05);
    document.querySelectorAll(".roguelike-postgame .roguelike-weapon-pick").forEach((e, i) => {
        e.style.setProperty("--wmod", `${opening_animation_jumpin_prog * (16 * (i-1))}px`);
        e.style.opacity = opening_animation_jumpin_prog;
    });

    requestAnimationFrame(postgame_screen_2_anim2);
}

function render_xp(elem=null) {
    let req = get_req_xp(level_start);

    let barlen = 20;
    let fsegs = Math.floor(Math.min(1, xp_start / req) * barlen);
    let esegs = barlen - fsegs;

    let e = elem ?? document.querySelector(".event-roguelike-menu .roguelike-postgame");

    e.querySelector(".levelbar").textContent = `[${"#".repeat(fsegs)}${" ".repeat(esegs)}]`;
    e.querySelector(".weaponlevel").textContent = `${level_start + 1}`
}

function sparkle(elem, left, idx=0) {
    let sts = left ? [
        "  [",
        " < ",
        "-  ",
        "   "
    ] : [
        "]  ",
        " > ",
        "  -",
        "   "
    ];

    elem.textContent = sts[idx];
    if (idx < sts.length-1) {
        setTimeout(() => {
            sparkle(elem, left, idx+1);
        }, 250);
    }
}

function render_level_stats(parent, append_level_to_name=false, tier_override=null) {
    let keys = [
        ["dmg", "projectile_damage", 2, ""],
        ["reload", "reload_duration_max", 3, "s"],
    ];

    // let keys = [
    //     ["dmg", 6, (4 / 100), 2, ""],
    //     ["reload", 1.6, (-0.3 / 100), 3, "s"],
    // ]

    let testball_original = create_testball(RoguelikeSeason1BallMortimerBall, original_level);
    let testball = create_testball(RoguelikeSeason1BallMortimerBall, level_start);

    parent.querySelector(".ballname").textContent = testball.name;
    if (append_level_to_name) {
        parent.querySelector(".ballname").textContent += ` LV ${testball.level+1}`
    }

    parent.querySelectorAll(".weapontiertext").forEach(e =>{
        let tier = tier_override ?? testball.tier;
        let tierinfo = TIERS_INFO[tier];
        e.textContent = `\xa0${tier}\xa0`;
        e.style.color = tierinfo.col.css();
        e.style.backgroundColor = tierinfo.col.lerp(Colour.black, 0.6).css();
    })

    keys.forEach(k => {
        let elem = parent.querySelector(`.${k[0]}`);
        if (!elem)
            return;

        elem.querySelector(".tot").textContent = `${(testball[k[1]]).toFixed(k[2])}${k[3]}`.padStart(8);
        
        if (elem.querySelector(".nowcontainer")) {
            if (levelups > 0) {
                elem.querySelector(".nowcontainer").style.visibility = "";
            }

            let gain = testball[k[1]] - testball_original[k[1]];
            elem.querySelector(".now").textContent = `(${gain > 0 ? "+" : ""}${gain.toFixed(k[2])})`.padStart(8);
        }
    })
}

function postgame_animation() {
    let req = get_req_xp(level_start);

    render_xp();

    let amt = xp_gain * 0.0025;
    let ulimit = req / 150;
    if (amt > ulimit) {
        amt = ulimit;
    }

    let limit = req / 500;
    if (amt < limit) {
        amt = Math.min(limit, xp_gain);
    }
    xp_start += amt;
    xp_gain -= amt;

    if (xp_start >= req) {
        level_start++;
        levelups++;
        play_audio(`jsr_hit_${Math.min(6, levelups)}`);

        sparkle(
            document.querySelector(
                ".event-roguelike-menu .roguelike-postgame .levelcontainer .leftsparkle"
            ),
            true
        );

        sparkle(
            document.querySelector(
                ".event-roguelike-menu .roguelike-postgame .levelcontainer .rightsparkle"
            ),
            false
        );

        sparkle(
            document.querySelector(
                ".event-roguelike-menu .roguelike-postgame .leveltextcontainer .leftsparkle"
            ),
            true
        );

        sparkle(
            document.querySelector(
                ".event-roguelike-menu .roguelike-postgame .leveltextcontainer .rightsparkle"
            ),
            false
        );

        render_level_stats(document.querySelector(".roguelike-postgame .ballinfo"));

        xp_start -= req;
    }

    if (amt == 0) {
        play_audio("zol", 0.2);

        sparkle(
            document.querySelector(
                ".event-roguelike-menu .roguelike-postgame .levelcontainer .leftsparkle"
            ),
            true
        );

        sparkle(
            document.querySelector(
                ".event-roguelike-menu .roguelike-postgame .levelcontainer .rightsparkle"
            ),
            false
        );

        document.querySelector(
            ".event-roguelike-menu .roguelike-postgame .levelcontainer"
        ).classList.remove("levelling");

        setTimeout(() => {
            opening_animation_jumpin_prog = 0;
            postgame_screen_2();
        }, 500);

        return;
    }
    
    window.requestAnimationFrame(postgame_animation);
}

function pregame_votes_animation_ballselect() {
    let elem = document.querySelector(".event-roguelike-menu .roguelike-pregame")
    elem.classList.remove("nodisplay");

    /// NOT THIS ONE!!!!!
    let votes = [8, 46, 27];
    let ovotes = [...votes];
    let delay = 40;
    let num_finished = 0;

    let panels = [...elem.querySelectorAll(".roguelike-weapon-pick")];

    let afn = () => {
        let tdelay = 0;
        play_audio("thud");
        elem.querySelectorAll(".vote-screen .votecnt").forEach((e, i) => {
            if (votes[i] > 0) {
                votes[i]--;

                e.textContent += "#";

                if (votes[i] == 0) {
                    e.textContent += ` - ${ovotes[i]}`
                    e.classList.remove("counting");
                    // play appropriate sound
                    play_audio(`cirqus_0${num_finished+1}`, 0.15);
                    num_finished++;
                    tdelay = 800;

                    if (num_finished == 3) {
                        panels[i].classList.add("selected");
                        e.textContent += `\n\n"Mortimer"`;
                    }
                }
            }
        })

        delay = lerp(delay, 300, 0.05);

        if (num_finished < 3) {
            setTimeout(afn, delay + tdelay);
        }
    }

    setTimeout(afn, 4000 + delay);

    setTimeout(() => {
        plaaospeak(
            150, 150, 1000, true, false,
            ...("The votes are in!".split(" "))
        )
    }, 2000);

    setTimeout(() => {
        play_music("addams_qmb_prelaunch", 0.05);
    }, 4000)

    setTimeout(() => {
        plaaospeak(
            0, 150, 1000, false, false,
            ...(`"Mortimer" with 54 likes, huh? Thank you, @derpyyyduckk.`.split(" "))
        )
    }, 9500);

    setTimeout(() => {
        plaaospeak(
            0, 150, 1000, false, true,
            ...("Your first opponent is Shiv. Good luck!".split(" "))
        )
    }, 12000);

    setTimeout(() => {
        // THIS IS THE WRONG ONE! go to the other one
        let replay = "https://plaao.net/balls?r=eyJiIjpbIkZsaW50bG9ja0JhbGwiLCJTaGl2QmFsbCJdLCJjIjpbWzE1NiwxMDAsMjE4LDI1NV0sWzIxOCwzNyw1MCwyNTVdXSwiZCI6MzguNjExMTExMTExMTA0MzUsImYiOjE0NCwiZyI6IjI0LzA2LzIwMjYiLCJwIjpbeyJpZCI6OTk5LCJzdGF0cyI6MH0seyJpZCI6MTAwMCwic3RhdHMiOjB9XSwicyI6Ijk5Mzg5MjEwMjAxNzQxNDciLCJoIjoxMDAsInQiOjE3OTA2MjQyMjgzOTQsIngiOiJTIn0=";
        play_audio("cv_sfx_095", 0.15);
        // stop_music();
        
        setTimeout(() => {
            stop_music();
        }, 250);

        setTimeout(() => {
            play_music("addams_qmb", 0.06);
        }, 475);

        load_replay(replay);

        setTimeout(() => {
            elem.classList.add("nodisplay");
        }, 2000)
    }, 15250 - 300);
}

let level_start = 55;
let original_level = level_start;
let xp_start = 126;
let xp_gain = 8500 * (1.3);
let levelups = 0;
function pregame_votes_animation() {
    let elem = document.querySelector(".event-roguelike-menu .roguelike-pregame")
    elem.classList.remove("nodisplay");

    render_level_stats(elem.querySelector(".ballinfo"), true);

    let votes = [4, 42, 21];
    let ovotes = [...votes];
    let delay = 30;
    let num_finished = 0;

    let panels = [...elem.querySelectorAll(".roguelike-weapon-pick")];

    let afn = () => {
        let tdelay = 0;
        play_audio("thud");
        elem.querySelectorAll(".vote-screen .votecnt").forEach((e, i) => {
            if (votes[i] > 0) {
                votes[i]--;

                e.textContent += "#";

                if (votes[i] == 0) {
                    e.textContent += ` - ${ovotes[i]}`
                    e.classList.remove("counting");
                    // play appropriate sound
                    play_audio(`cirqus_0${num_finished+1}`, 0.125);
                    num_finished++;
                    tdelay = 600;

                    if (num_finished == 3) {
                        panels[i].classList.add("selected");
                        // e.textContent += `\n\n"Mortimer"`;
                    }
                }
            }
        })

        delay = lerp(delay, 40, 0.05);

        if (num_finished < 3) {
            setTimeout(afn, delay + tdelay);
        }
    }

    setTimeout(afn, 1000 + delay);

    // normal
    if (!ranking_up) {
        setTimeout(() => {
            play_music("mahjong_04_cut", 0.15);
        }, 0)

        // setTimeout(() => {
        //     plaaospeak(
        //         150, 150, 5000, true, false,
        //         ...("OKAY, I GET IT!".split(" "))
        //     )
        // }, 2000);

        // setTimeout(() => {
        //     play_audio("explosion");
        //     let e2 = document.createElement("img");
        //     e2.src = "img/explosion/explosion.gif";

        //     let bbox = document.querySelector(".roguelike-pregame .roguelike-weapon-picks").getBoundingClientRect();

        //     e2.style.position = "absolute";
        //     e2.style.top = `${bbox.top - (96 * 7.5)}px`;
        //     e2.style.left = `${bbox.left - (96 * 3)}px`;

        //     e2.style.width = `${96 * 14}px`;
        //     e2.style.height = `${96 * 14}px`;

        //     e2.style.zIndex = 9999;

        //     document.body.append(e2);

        //     setTimeout(() => {
        //         e2.remove();
        //     }, 1500);
        // }, 3650);

        // setTimeout(() => {
        //     document.querySelectorAll(".roguelike-pregame .roguelike-weapon-pick").forEach(e => {
        //         if (e.style.getPropertyValue("--idx") != "2") {
        //             e.classList.add("nodisplay");
        //         }
        //     })
        //     document.querySelector(".roguelike-pregame .vote-screen").classList.add("nodisplay");
        //     num_finished = 999;
        // }, 3750);

        setTimeout(() => {
            plaaospeak(
                150, 150, 1500, true, true,
                ...("One day you won't miss anymore. Will it be this one, against the mighty SORD?!".split(" "))
            )
        }, 6000);

        setTimeout(() => {
            let replay = cur_roguelike_replay;
            play_audio("cv_sfx_095", 0.15);
            // stop_music();
            
            setTimeout(() => {
                stop_music();
            }, 250);

            setTimeout(() => {
                // play_music("mm_3", 0.06);
            }, 475);

            load_replay(replay);

            setTimeout(() => {
                elem.classList.add("nodisplay");
            }, 2000)
        }, 10500);
    }

    // rankup 
    if (ranking_up) {
        setTimeout(() => {
            plaaospeak(
                150, 150, 5000, true, false,
                ...("Wow, what a split!".split(" "))
            )
        }, 6000);

        setTimeout(() => {
            play_music("taf_multiball", 0.1);
        }, 0)

        setTimeout(() => {
            plaaospeak(
                0, 150, 2000, true, false,
                ...(`I'm sure you hear the music. Enough of you wish to barrel towards fate, so we're going for our rank-up RIGHT NOW!`.split(" "))
            )
        }, 6000);

        // setTimeout(() => {
        //     plaaospeak(
        //         0, 150, 5000, false, false,
        //         ...("May your ".split(" "))
        //     )
        // }, 6000 + 2000);

        setTimeout(() => {
            plaaospeak(
                0, 150, 5000, false, false,
                ...("May your rank be... up...!".split(" "))
            )
        }, 6000 + 6000);

        setTimeout(() => {
            plaaospeak(
                0, 150, 1000, false, true,
                ...("...and see you in A-TIER!".split(" "))
            )
        }, 6000 + 9000);

        setTimeout(() => {
            let replay = cur_roguelike_replay;
            play_audio("cv_sfx_095", 0.15);
            // stop_music();
            
            setTimeout(() => {
                // stop_music();
            }, 250);

            setTimeout(() => {
                // play_music("mm_3", 0.06);
            }, 475);

            load_replay(replay);

            setTimeout(() => {
                elem.classList.add("nodisplay");
            }, 2000)
        }, 16000);
    }
}

// Ordinarily we would hardcode a replay here, but testing postgame right now
// so just hide event screen for the moment

let cur_roguelike_replay = "eyJiIjpbIlJvZ3VlbGlrZVNlYXNvbjFCYWxsTW9ydGltZXJCYWxsIiwiQTIiXSwiYyI6W1sxNTYsMTAwLDIxOCwyNTVdLFs3NCwyMDMsMzIsMjU1XV0sImQiOjU2Ljg2MTExMTExMTEwMDIsImYiOjE0NCwiZyI6IjI0LzA2LzIwMjYiLCJsIjpbNTUsMzldLCJwIjpbeyJpZCI6OTk5LCJzdGF0cyI6MH0seyJpZCI6MTAwMCwic3RhdHMiOjB9XSwicyI6Ijg4MjQ3NzE1NzcwOTk5MDgiLCJrIjpbIkRlZmF1bHQiLCJGYWl0aGZ1bCJdLCJoIjoxMDAsInQiOjE3OTE4MjQ4MjgxMDUsIngiOiJTVUwifQ"
let lock_roguelike_level = false;
let running_roguelike_anim = false;
let do_roguelike_postgame = false;
let skip_starting_music = false;
let ranking_up = false;
let roguelike_failed = false;
if (local && (running_roguelike_anim || do_roguelike_postgame)) {
    audios_list.push([`lg_modern_life`, `https://scrimblo.foundation/uploads/lg_modern_life.mp3`, "Modern Life", "LG Nite 230", false]);
    
    audios_list.push([`mahjong_jingle_win`, `https://scrimblo.foundation/uploads/simple_mahjong_jingle_win.mp3`]);
    audios_list.push([`mahjong_jingle_lose`, `https://scrimblo.foundation/uploads/simple_mahjong_jingle_lose.mp3`]);

    audios_list.push([`mahjong_04`, `https://scrimblo.foundation/uploads/simple_mahjong_04.mp3`, "Track 04", "Simple DS Series Vol.01: The Mahjong", false]);
    audios_list.push([`mahjong_04_cut`, `https://scrimblo.foundation/uploads/simple_mahjong_04_cut.mp3`, "Track 04", "Simple DS Series Vol.01: The Mahjong", false]);

    audios_list.push([
        `cv_sfx_095`,
        "https://scrimblo.foundation/uploads/cv_sfx_095.wav"
    ])

    audios_list.push([
        "addams_qmb_prelaunch",
        "https://scrimblo.foundation/uploads/addams_qmb_prelaunch.mp3",
        "Quick Multiball (Prelaunch)",
        "The Addams Family (Bally Pinball)",
        false
    ]);

    audios_list.push([
        "addams_qmb",
        "https://scrimblo.foundation/uploads/addams_qmb.mp3",
        "Quick Multiball",
        "The Addams Family (Bally Pinball)",
        false
    ]);

    audios_list.push([
        "taf_multiball",
        "https://scrimblo.foundation/uploads/taf_multiball_edit.mp3?v=01",
        "Multiball (Edited)",
        "The Addams Family (Bally Pinball)",
        false
    ]);

    audios_list.push([
        "taf_jackpot_collected",
        "https://scrimblo.foundation/uploads/taf_jackpot_collected.mp3",
        "Jackpot Collected",
        "The Addams Family (Bally Pinball)",
        false
    ]);

    audios_list.push([
        "upusen_daydream_drive_cut",
        "https://scrimblo.foundation/uploads/upusen_daydream_drive_cut.mp3",
        "DAYDREAM DRIVE",
        "upusen",
        false
    ]);

    audios_list.push([
        `taf_win1`,
        "https://scrimblo.foundation/uploads/taf_win1.mp3"
    ])

    audios_list.push([
        `taf_jackpot_fx3`,
        "https://scrimblo.foundation/uploads/taf_jackpot_fx3.wav"
    ])

    audios_list.push([
        `peggle_extraball`,
        "https://scrimblo.foundation/uploads/peggle_extraball.ogg"
    ])

    audios_list.push([
        `peggle_fireworks`,
        "https://scrimblo.foundation/uploads/peggle_fireworks.ogg"
    ])

    audios_list.push([
        `sp_lose1`,
        "https://scrimblo.foundation/uploads/sp_lose1.mp3"
    ])

    audios_list.push([
        `sp_lose2`,
        "https://scrimblo.foundation/uploads/sp_lose2.mp3"
    ])

    for (let i=0; i<3; i++) {
        audios_list.push([`plaao_bah_${i}`, `snd/plaao/plaao_bah_${i+1}.mp3`]);
    }

    document.addEventListener("DOMContentLoaded", e => {
        let e2 = document.querySelectorAll(".roguelike-loss-text");

        e2.forEach(el => {
            el.innerHTML = `<span>${[...el.textContent].join("</span><span>")}</span>`;
        });

        document.querySelector(".event-roguelike-menu").classList.remove("nodisplay");
        document.querySelector(".event-roguelike-aux-menu").classList.remove("nodisplay");

        document.querySelectorAll(".roguelike-weapon-pick .weapontiertext").forEach(e =>{
            let tierinfo = TIERS_INFO[e.textContent.replaceAll("\xa0", "")];
            e.style.color = tierinfo.col.css();
            e.style.backgroundColor = tierinfo.col.lerp(Colour.black, 0.6).css();
        })

        // setTimeout(() => {
        //     postgame_screen();
        // }, 2000);

        setTimeout(() => {
            pregame_votes_animation();
        }, 2000);

        if (running_roguelike_anim) {
            document.querySelector(".event-roguelike-menu .roguelike-starter").classList.remove("nodisplay");
            window.requestAnimationFrame(opening_animation);
        }
    });
}