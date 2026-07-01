const databaseHangar = [
    { id: 1, kategori: "mecha", nama: "STRIKER X-9", foto: "mecha_striker.jpg", spek: "CORE: Quantum-Reactor V1 // ARMOR: Obsidian Titan // WEAPON: Dual Plasma Blade" },
    { id: 2, kategori: "mecha", nama: "AEGIS DEFENDER", foto: "mecha_aegis.jpg", spek: "CORE: Fusion Block V2 // ARMOR: Energy Shield Matrix // SPECIAL: Heavy Kinetic Shield" },
    { id: 3, kategori: "mecha", nama: "CRIMSON VANGUARD", foto: "mecha_crimson.jpg", spek: "CORE: Thermal Core X // ARMOR: Nanotech Plating // WEAPON: Inferno Railgun" },
    { id: 4, kategori: "mecha", nama: "PHANTOM STALKER", foto: "mecha_phantom.jpg", spek: "CORE: Dark Matter Cell // ARMOR: Active Camouflage // SPECIAL: Stealth Booster" },
    { id: 5, kategori: "mecha", nama: "OVERSER-G1", foto: "mecha_overseer.jpg", spek: "CORE: Plasma Battery Unit // ARMOR: Reinforced Steel // WEAPON: Long-range Laser Rocket" },
    { id: 6, kategori: "starship", nama: "VALKYRIE CRUISER", foto: "ship_valkyrie.jpg", spek: "SPEED: Warp-Factor 9 // CAPACITY: 450 Crew // WEAPON: Anti-Matter Cannon" },
    { id: 7, kategori: "starship", nama: "GHOST INTERCEPTOR", foto: "ship_ghost.jpg", spek: "SPEED: Light-Speed Stealth // CAPACITY: 1 Pilot // WEAPON: Laser Pulse Gun" },
    { id: 8, kategori: "starship", nama: "NEBULA CARRIER", foto: "ship_nebula.jpg", spek: "SPEED: Ion Drive Engine // CAPACITY: 2000 Crew // SPECIAL: Drone Launchpad" },
    { id: 9, kategori: "starship", nama: "APOLLO FREIGHTER", foto: "ship_apollo.jpg", spek: "SPEED: Hyperdrive V4 // CAPACITY: 50 Tons Cargo // ARMOR: Heavy Deflector" },
    { id: 10, kategori: "starship", nama: "SHADOW REAPER", foto: "ship_reaper.jpg", spek: "SPEED: Tachyon Drive // CAPACITY: 5 Elite Soldiers // WEAPON: EMP Blast" },
    { id: 11, kategori: "weapon", nama: "NEON RAILGUN", foto: "weapon_railgun.jpg", spek: "AMMO: Hyper-Charged Electron // RANGE: 45KM // CHARGE TIME: 1.2s" },
    { id: 12, kategori: "weapon", nama: "PLASMA RIFLE BR-8", foto: "weapon_plasma.jpg", spek: "AMMO: Superheated Plasma // RANGE: 1.5KM // FIRE RATE: 600 RPM" },
    { id: 13, kategori: "weapon", nama: "ARC LIGHTNING CANNON", foto: "weapon_arc.jpg", spek: "AMMO: Tesla Chain Charge // RANGE: 500M // SPECIAL: Multi-target Shock" },
    { id: 14, kategori: "weapon", nama: "VORTEX GRENADE LAUNCHER", foto: "weapon_vortex.jpg", spek: "AMMO: Miniature Blackhole Pod // RANGE: 800M // EFFECT: Gravity Pull" },
    { id: 15, kategori: "weapon", nama: "CYBER BLADE X2", foto: "weapon_blade.jpg", spek: "ENERGY: Laser Core Gen 3 // MATERIAL: Carbon Nanotube // EDGE: Molecule Slicer" }
];

function playCyberSound() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.08);
        gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.08);
    } catch (e) { console.log("Audio block"); }
}

const grid = document.getElementById('hangar-grid');

function tampilkanHangar(data) {
    if (!grid) return;
    grid.innerHTML = '';
    data.forEach(item => {
        const wrapper = document.createElement('div');
        wrapper.className = 'card-wrapper';
        
        wrapper.innerHTML = `
            <div class="item-card">
                <div class="img-container">
                    <img src="${item.foto}" class="main-img" onerror="this.src='https://via.placeholder.com/300x320/0a0b10/00f3ff?text=SIGNAL+LOST'">
                </div>
                <div class="item-info">
                    <span class="item-category">// TYPE: ${item.kategori.toUpperCase()}</span>
                    <h2 class="item-name">${item.nama}</h2>
                    <p class="item-specs">${item.spek}</p>
                </div>
            </div>
        `;
        
        const card = wrapper.querySelector('.item-card');
        wrapper.addEventListener('mousemove', (e) => {
            const rect = wrapper.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotasiX = ((rect.height / 2) - y) / 25;
            const rotasiY = (x - (rect.width / 2)) / 25;
            card.style.transform = `rotateX(${rotasiX}deg) rotateY(${rotasiY}deg)`;
        });
        
        wrapper.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(0deg) rotateY(0deg)';
        });

        wrapper.addEventListener('click', playCyberSound);
        grid.appendChild(wrapper);
    });
}

function filterItems(kategori) {
    playCyberSound();
    const tombols = document.querySelectorAll('.filter-btn');
    tombols.forEach(btn => btn.classList.remove('active'));
    
    if(event) {
        event.target.classList.add('active');
    }

    if (kategori === 'all') {
        tampilkanHangar(databaseHangar);
    } else {
        const dataDisaring = databaseHangar.filter(item => item.kategori === kategori);
        tampilkanHangar(dataDisaring);
    }
}

tampilkanHangar(databaseHangar);