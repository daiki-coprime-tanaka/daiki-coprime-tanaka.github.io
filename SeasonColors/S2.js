const cc =      ['#A0C8D8', '#597D72', '#F4A6C1',
                '#2D8E49', '#B5DB88', '#07F9B2',
                '#537B09', '#FA9418', '#D94515',
                '#BDB25F', '#687942', '#0B6659'];
const jbiomes = ['氷樹', '雪のタイガ', '桜の林', '花の森', 'ひまわり平原', '沼地',
                 'ジャングル', '砂漠', '荒野', 'サバンナ', '暗い森', 'タイガ'];
const ebiomes = ['Ice Spikes', 'Snowy Taiga', 'Cherry Grove', 'Flower Forest', 'Sunflower Plains', 'Swamps',
                 'Jungle', 'Desert', 'Badlands', 'Savanna', 'Dark Forest', 'Taiga'];

const root = document.querySelector(':root');

function init() {
    // calc17s(cc[0]);
    get17s();
}

function trimSharp(obj) {
    return obj.replace(/^#/, '');
}

function calcRGB(elem) {
    elem = trimSharp(elem);
    let val = parseInt(elem, 16);
    let RGB = [Math.floor(val / 65536), Math.floor(val / 256) % 256, val % 256];
    return RGB;
}

function round17s(val) {
    let q = Math.floor(val / 17), r = val - q * 17;
    if(r >= 9) {
        q += 1;
    }
    return (q * 17)
}

function digits(val) {
    let ret = 0;
    do {
        ret++;
        val /= 10;
    } while(val > 0);
    return ret;
}

function val2str(val, dig) {
    let str = '', sup = '';
    let sub = dig - digits(val);
    for(let roop = 0; roop < sub; roop++) {
        str += '0';
    }
    do{
        sup = (dig % 10 + '0') + sup;
        dig /= 10;
    } while(val > 0);
    str = str + sup;
    return str;
}

const toHex = (n) => n.toString(16).padStart(2, '0').toUpperCase();

function generateHTML(id, tcs) {
    // let ret = `<tr><td id="month-${(id + 1)}"></td><td>${(id + 1)}月</td><td class="code">${cc[id]}</td><td class="code">${tcs}</td><td><strong>${jbiomes[id]}</strong><br><span class="ename">${ebiomes[id]}</span></td></tr>`;
    let ret = `<tr><td>${(id + 1)}月</td><td class="code"><div class="Schip"style="background:${cc[id]}"></div><button class="color-code"onclick="copyColor('${cc[id]}')">${cc[id]}</button></td><td class="code"><div class="Schip"style="background:${tcs}"></div><button class="color-code"onclick="copyColor('${tcs}')">${tcs}</button></td><td><strong>${jbiomes[id]}</strong><br><span class="ename">${ebiomes[id]}</span></td></tr>`;
    root.style.setProperty(`--col-${(id + 1)}`, tcs);
    return ret;
}

async function copyColor(colorCode) {
    try {
        await navigator.clipboard.writeText(colorCode);
        alert(`${colorCode} をコピーしました`);
    } catch (err) {
        console.error(err);
        alert("コピーに失敗しました");
    }
}

function get17s() {
    let thtmls = '';
    for(let roop = 0; roop < cc.length; roop++) {
    // for(let roop = 0; roop < 1; roop++) {
        let tc = trimSharp(cc[roop]);
        let rgb = calcRGB(tc);
        let tcs = [0, 0, 0];
        let vtcs = 0;
        let strtcs = '#';
        for(let iroop = 0; iroop < 3; iroop++) {
            tcs[iroop] = round17s(rgb[iroop]);
            strtcs += toHex(tcs[iroop]);
        }
        // alert(`${cc[roop]} -> ${strtcs}`);
        thtmls += generateHTML(roop, strtcs);
    }
    document.getElementById('mct').innerHTML = thtmls;
}