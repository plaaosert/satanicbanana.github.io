/*
Each subarray is a column (assume all columns have same spacing)
All distances are multiplied up by 16px
*/
let column_spacing = 3;
let gridtile_size = 16;

let wb_render_spots = [
    [
        2, 4,
        10, 12,
        14, 16,
        18, 20,
        22, 24,
        26, 28,
        30, 32
    ],
    [
        1, 3,
        5, 7,
        9, 11,
        13, 15,
        17, 19,
        21, 23,
        25, 27,
        29, 31
    ],
    [
        2, 6,
        10, 14,
        18, 22,
        26, 30
    ],
    [
        6, 10,
        22, 26
    ],
    [
        15, 17
    ],
    [],
    [],
    [
        16, 18
    ]
]

let lb_render_spots = [
    [
        38, 40,
        42, 44,
        46, 48,
        50, 52,
        54, 56,
        58, 60,
        62, 64
    ],
    [
        36, 38,
        44, 46,
        52, 54,
        60, 62
    ],
    [
        35, 37,
        43, 45,
        51, 53,
        59, 61
    ],
    [
        39, 41,
        55, 57
    ],
    [
        38, 40,
        54, 56
    ],
    [
        46, 48
    ],
    [
        45, 47
    ],
    []
]

let render_spots = [
    {n: "Wand",         x: 1, matchid: 0, side: 0, wb: true},
    {n: "Shotgun",      x: 0, matchid: 0, side: 0, wb: true},
    {n: "Translocator", x: 0, matchid: 0, side: 1, wb: true},
    {n: "Magnum",       x: 1, matchid: 1, side: 0, wb: true},
    {n: "Hand",         x: 1, matchid: 1, side: 1, wb: true},
    {n: "Needle",       x: 1, matchid: 2, side: 0, wb: true},
    {n: "Wrench",       x: 0, matchid: 1, side: 0, wb: true},
    {n: "Drill",        x: 0, matchid: 1, side: 1, wb: true},
    {n: "Frying Pan",   x: 1, matchid: 3, side: 0, wb: true},
    {n: "SORD",         x: 0, matchid: 2, side: 0, wb: true},
    {n: "Axe",          x: 0, matchid: 2, side: 1, wb: true},
    {n: "Spear",        x: 1, matchid: 4, side: 0, wb: true},
    {n: "Hammer",       x: 0, matchid: 3, side: 0, wb: true},
    {n: "Bow",          x: 0, matchid: 3, side: 1, wb: true},
    {n: "Railgun",      x: 1, matchid: 5, side: 0, wb: true},
    {n: "Rosary",       x: 0, matchid: 4, side: 0, wb: true},
    {n: "Cards",        x: 0, matchid: 4, side: 1, wb: true},
    {n: "Glass",        x: 1, matchid: 6, side: 0, wb: true},
    {n: "Fishing Rod",  x: 0, matchid: 5, side: 0, wb: true},
    {n: "Potion",       x: 0, matchid: 5, side: 1, wb: true},
    {n: "Grenade",      x: 1, matchid: 7, side: 0, wb: true},
    {n: "dagger",       x: 0, matchid: 6, side: 0, wb: true},
    {n: "Chakram",      x: 0, matchid: 6, side: 1, wb: true},
    
    // Past matches
    // {n: "cross",        x: 1, matchid: 0, side: 1, wb: true},
];

let focused_match = {
    x: 0, matchid: 0, wb: true
}

let position_to_move_winner_to = {
    x: 1, matchid: 0, side: 1, wb: true
}

let position_to_move_loser_to = {
    x: 0, matchid: 0, side: 1, wb: false
};

let spot_elems = {};

function render_tournament_icons(spots) {
    let parent = document.querySelector(".tournament-img-container");
    let template = parent.querySelector(".tournament-img-icon.template");
    let children = [
        parent.querySelector(".tournament-img"),
        template
    ];
    spot_elems = {};

    for (let x=0; x<wb_render_spots.length; x++) {
        [wb_render_spots, lb_render_spots].forEach((lis, index) => {
            for (let matchid=0; matchid<lis[x].length; matchid++) {
                for (let side=0; side<2; side++) {
                    let clone = template.cloneNode(true);
                    clone.classList.remove("template");
                    clone.src = `img/icons/unknown.png`;

                    let ex = (65 + (column_spacing * x)) * gridtile_size;
                    let ey = (32 + lis[x][(matchid * 2) + side]) * gridtile_size;

                    clone.style.left = `${ex}px`;
                    clone.style.top = `${ey}px`;

                    clone.style.width = `${gridtile_size}px`;
                    clone.style.height = `${gridtile_size}px`;

                    spot_elems[`${x}-${matchid}-${side}-${index==0}`] = clone;
                    children.push(clone);
                }
            }
        })
    }

    spots.forEach(spot => {
        let clone = spot_elems[`${spot.x}-${spot.matchid}-${spot.side}-${spot.wb}`]
        clone.src = `img/icons/${spot.n.toLowerCase()}.png`;
    });

    parent.replaceChildren(...children);
}

let tt_x = 0;
let tt_y = 0;
let tt_tx = 0;
let tt_ty = 0;
let tt_lerp_speed = 0.02;
let tt_lerp_timeout_max = 4;
let tt_lerp_timeout = 0;
let tt_last_frame = Date.now();
function focus_specific_match(x, matchid, wb) {
    let off_x = (65 + (column_spacing * x)) * gridtile_size;
    let off_y = (wb ? wb_render_spots : lb_render_spots)[x][(matchid * 2)] * gridtile_size;

    tt_x = (off_x * 4) -4626;
    tt_y = off_y * 4 - 1360;

    console.log(`Focused col ${x} matchid ${matchid} (wb: ${wb})`)
}

function imgtournament_render_loop() {
    let cur_frame = Date.now();
    tt_lerp_timeout -= cur_frame - tt_last_frame;
    tt_last_frame = cur_frame;

    while (tt_lerp_timeout <= 0) {
        tt_lerp_timeout += tt_lerp_timeout_max;

        tt_tx = lerp(tt_tx, tt_x, tt_lerp_speed);
        tt_ty = lerp(tt_ty, tt_y, tt_lerp_speed);

        let p = document.querySelector(".tournament-img-container");

        p.style.left = `${Math.round(-tt_tx)}px`;
        p.style.top = `${Math.round(-tt_ty)}px`;
    }

    window.requestAnimationFrame(imgtournament_render_loop);
}

let tournament_rendering_enabled = false;
if (local && tournament_rendering_enabled) {
    for (let i=0; i<3; i++) {
        audios_list.push([`plaao_bah_${i}`, `snd/plaao/plaao_bah_${i+1}.mp3`]);
    }

    audios_list.push([`lg_modern_life`, `https://scrimblo.foundation/uploads/lg_modern_life.mp3`, "Modern Life", "LG Nite 230", false]);

    audios_list.push([
        "upusen_daydream_drive_cut",
        "https://scrimblo.foundation/uploads/upusen_daydream_drive_cut.mp3",
        "DAYDREAM DRIVE",
        "upusen",
        false
    ]);
}

document.addEventListener("DOMContentLoaded", _ => {
    if (!local || !tournament_rendering_enabled)
        return;

    // document.querySelector(".plaao-speak-container").classList.remove("nodisplay");
    document.querySelector(".tournament-img-container").classList.remove("nodisplay");
    document.querySelector(".tournament-img-cutoff").classList.remove("nodisplay");
    document.querySelector(".tournament-img-cutoff2").classList.remove("nodisplay");
    document.querySelector(".sandbox-menu").classList.add("nodisplay");

    setTimeout(_ => {
        render_tournament_icons(render_spots);
        imgtournament_render_loop();

        let x = focused_match.x;
        let matchid = focused_match.matchid;
        let wb = focused_match.wb;
        document.addEventListener("keydown", e => {
            return;

            let lis = wb ? wb_render_spots : lb_render_spots;
            if (e.code == "KeyA") {
                while (true) {
                    x = positive_mod(x - 1, lis.length);
                    if (lis[x].length > 0) {
                        matchid = Math.max(0, Math.min((lis[x].length / 2), matchid));
                        break;
                    }
                } 
            }

            if (e.code == "KeyD") {
                while (true) {
                    x = positive_mod(x + 1, lis.length);
                    if (lis[x].length > 0) {
                        matchid = Math.max(0, Math.min((lis[x].length / 2), matchid));
                        break;
                    }
                }
            }

            if (e.code == "KeyW") {
                matchid = positive_mod(matchid - 1, (lis[x].length / 2));
            }

            if (e.code == "KeyS") {
                matchid = positive_mod(matchid + 1, (lis[x].length / 2));
            }

            if (e.code == "KeyE") {
                wb = !wb;
                lis = wb ? wb_render_spots : lb_render_spots;
                while (lis[x].length < 0) {
                    x = positive_mod(x - 1, lis.length);
                    if (lis[x].length > 0) {
                        matchid = Math.max(0, Math.min((lis[x].length / 2)-1, matchid));
                        break;
                    }
                }
            }

            focus_specific_match(x, matchid, wb);
        });

        focus_specific_match(x, matchid, wb);

        setTimeout(_ => {
            let source = null;
            play_audio("lg_modern_life", 0.3).then(e => source = e.obj.source);

            plaaospeak(0, 150, 2000, true, false, ...("Hello again!".split(" ")));

            setTimeout(_ => {
                plaaospeak(0, 150, 2000, false, false, ...("This one is probably self-explanatory. It's a tournament!".split(" ")));
            }, 2000);

            setTimeout(_ => {
                plaaospeak(0, 150, 2000, false, true, ...("No need to waste your time. May the best ball win.".split(" ")));
            }, 5000);

            setTimeout(_ => {
                fade_out_audio(source, 0.2, 1);
            }, 10000);

            let opacity = 1;
            setTimeout(_ => {
                let inter = setInterval(_ => {
                    opacity -= 0.01;

                    document.querySelector(".tournament-img-container").style.opacity = opacity;
                    // document.querySelector(".tournament-img-cutoff").style.opacity = opacity;
                    // document.querySelector(".tournament-img-cutoff2").style.opacity = opacity;

                    if (opacity <= 0) {
                        document.querySelector(".tournament-img-container").classList.add("nodisplay");
                        document.querySelector(".tournament-img-cutoff").classList.add("nodisplay");
                        document.querySelector(".tournament-img-cutoff2").classList.add("nodisplay");
                        clearInterval(inter);
                    }
                }, 10);

                document.querySelector("#skip_intro_checkbox").checked = false;
                document.querySelector("#knockout_checkbox").checked = true;
                selected_ball_info['ball1'].name = render_spots.find(e => e.x == x && e.matchid == matchid && e.wb == wb && e.side == 0).n;
                selected_ball_info['ball2'].name = render_spots.find(e => e.x == x && e.matchid == matchid && e.wb == wb && e.side == 1).n;
                document.querySelector(".sandbox-start-button").click();

                run_function_on_match_end = board => {
                    let opacity = 0;
                    document.querySelector(".tournament-img-container").classList.remove("nodisplay");
                    document.querySelector(".tournament-img-cutoff").classList.remove("nodisplay");
                    document.querySelector(".tournament-img-cutoff2").classList.remove("nodisplay");

                    let inter = setInterval(_ => {
                        opacity = Math.min(1, opacity + 0.01);

                        document.querySelector(".tournament-img-container").style.opacity = opacity;
                        // document.querySelector(".tournament-img-cutoff").style.opacity = opacity;
                        // document.querySelector(".tournament-img-cutoff2").style.opacity = opacity;

                        if (opacity >= 1) {
                            play_audio("upusen_daydream_drive_cut", 0.15);
                            clearInterval(inter);
                        }
                    }, 10);

                    setTimeout(_ => {
                        let winning_ball = board.get_all_player_balls(board.remaining_players()[0]).filter(b => b.spawned_index != -1)[0];
                        let winning_ball_name = winning_ball.constructor.ball_name;

                        let winner = render_spots.find(e => e.n == winning_ball_name);
                        let loser = render_spots.find(e => e.x == winner.x && e.matchid == winner.matchid && e.wb == winner.wb && e.n != winner.n);

                        let changed_spots = [];
                        [winner, loser].forEach(e => {
                            let new_e = structuredClone(e);
                            
                            new_e.n = "cross";
                            render_spots.push(new_e);
                            changed_spots.push(new_e);
                        })

                        winner.x = position_to_move_winner_to.x;
                        winner.matchid = position_to_move_winner_to.matchid;
                        winner.side = position_to_move_winner_to.side;
                        winner.wb = position_to_move_winner_to.wb;

                        loser.x = position_to_move_loser_to.x;
                        loser.matchid = position_to_move_loser_to.matchid;
                        loser.side = position_to_move_loser_to.side;
                        loser.wb = position_to_move_loser_to.wb;

                        changed_spots.push(winner, loser);

                        changed_spots.forEach(spot => {
                            let spot_elem = spot_elems[`${spot.x}-${spot.matchid}-${spot.side}-${spot.wb}`]

                            let e2 = document.createElement("img");
                            e2.src = "img/explosion_small/explosion_small.gif";

                            let bbox = spot_elem.getBoundingClientRect();

                            e2.style.position = "absolute";
                            let sx = bbox.left - (36 * 1);
                            let sy = bbox.top - (36 * 1);

                            e2.style.left = `${sx}px`;
                            e2.style.top = `${sy}px`;

                            e2.style.width = `${36 * 4}px`;
                            e2.style.height = `${36 * 4}px`;

                            e2.style.zIndex = 20000;

                            document.body.append(e2);

                            let rpt = true;
                            let offsetx = document.querySelector(".tournament-img-container").getBoundingClientRect().x;
                            let offsety = document.querySelector(".tournament-img-container").getBoundingClientRect().y;

                            let fn = () => {
                                let newx = document.querySelector(".tournament-img-container").getBoundingClientRect().x;
                                let newy = document.querySelector(".tournament-img-container").getBoundingClientRect().y;

                                e2.style.left = `${sx + (newx - offsetx)}px`;
                                e2.style.top = `${sy + (newy - offsety)}px`;

                                if (!rpt)
                                    return;

                                window.requestAnimationFrame(fn);
                            };

                            fn();

                            setTimeout(() => {
                                e2.remove();
                                rpt = false;
                            }, 990);
                        });

                        render_tournament_icons(render_spots);

                        spot_elems[`${winner.x}-${winner.matchid}-${winner.side}-${winner.wb}`].classList.add("win");
                        spot_elems[`${loser.x}-${loser.matchid}-${loser.side}-${loser.wb}`].classList.add("lose");

                        focus_specific_match(
                            loser.x, loser.matchid, loser.wb
                        );

                        setTimeout(_ => {
                            focus_specific_match(
                                winner.x, winner.matchid, winner.wb
                            );
                        }, 5000);

                        setTimeout(_ => {
                            plaaospeak(0, 150, 2000, true, true, ...("What, you expect me to make a quip about this? It's the first time I'm seeing this too!".split(" ")));
                        }, 6000);
                    }, 3500);

                    setTimeout(_ => {
                        tx = "render_spots = [\n";
                        render_spots.forEach(spot => {
                            tx += `    {n: "${spot.n}",${" ".repeat(16 - spot.n.length)} x: ${spot.x}, matchid: ${spot.matchid}, side: ${spot.side}, wb: ${spot.wb}}\n`;
                        });
                        tx += "];"

                        console.log(tx);

                        alert("Printed info to console. Make sure to update it for next time!");
                    }, 20000);
                }
            }, 10000);
        }, 2000);
    }, 2000);
});
