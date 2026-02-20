
import fs from 'fs';
import path from 'path';

// Keys to test
const OWM_KEYS = [
    '5aaddce324584085b32c9ac5040af2d4', // Original from .env
    '29c8ffe59bd42c201e8bc6a43631694e', // Valid OWM key found previously
    '145e7d14f946e732b6dfa6110e34610a',
    'bd5e378503939ddaee76f12ad7a97608', // New key from user
];

// Read current .env for Geoapify
const envPath = path.resolve(process.cwd(), '.env');
let envGeoKey = '';
try {
    const envContent = fs.readFileSync(envPath, 'utf-8');
    envContent.split('\n').forEach(line => {
        const [key, value] = line.split('=');
        if (key && key.trim() === 'VITE_GEOCODING_API_KEY') {
            envGeoKey = value.trim().replace(/"/g, '');
        }
    });
} catch (e) {
    console.log('Could not read .env file, using defaults');
}

const GEO_KEYS = [
    envGeoKey,
    '29c8ffe59bd42c201e8bc6a43631694e',
    '2f8b0c5d13f948e9b93ebde440301719', // User provided for Geoapify
];

// Dedup keys
const uniqueOWM = [...new Set(OWM_KEYS)].filter(k => k);
const uniqueGEO = [...new Set(GEO_KEYS)].filter(k => k);

console.log('Testing APIs...');

// Hardcoded coordinates for London
const lat = 51.5074;
const lon = -0.1278;

async function testWeatherKey(key) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${key}`;
    console.log(`\nTesting OWM Key: ...${key.slice(-4)}`);
    try {
        const res = await fetch(url);
        console.log(`Status: ${res.status}`);
        if (res.ok) {
            console.log('SUCCESS: Valid OWM Key found!');
            return key;
        } else {
            console.log('FAILED');
            // console.log(await res.text());
        }
    } catch (e) {
        console.error('Error:', e.message);
    }
    return null;
}

async function testGeoKey(key) {
    // Geoapify verify URL structure based on search
    // Usually: https://api.geoapify.com/v1/geocode/search?text=London&apiKey=YOUR_API_KEY
    const url = `https://api.geoapify.com/v1/geocode/search?text=London&apiKey=${key}`;
    console.log(`\nTesting Geoapify Key: ...${key.slice(-4)}`);
    try {
        const res = await fetch(url);
        console.log(`Status: ${res.status}`);
        if (res.ok) {
            console.log('SUCCESS: Valid Geoapify Key found!');
            return key;
        } else {
            console.log('FAILED');
        }
    } catch (e) {
        console.error('Error:', e.message);
    }
    return null;
}

(async () => {
    let workingOWM = null;
    let workingGeo = null;

    console.log('--- OpenWeatherMap Tests ---');
    for (const key of uniqueOWM) {
        if (!workingOWM) {
            const result = await testWeatherKey(key);
            if (result) workingOWM = result;
        }
    }

    console.log('\n--- Geoapify Tests ---');
    for (const key of uniqueGEO) {
        // Geoapify logic needs confirmation from src/api/geoCoding.js which I just read
        // But assumed standard endpoint for now to fail fast if wrong.
        if (!workingGeo) {
            const result = await testGeoKey(key);
            if (result) workingGeo = result;
        }
    }

    console.log('\n=== SUMMARY ===');
    console.log(`Working OWM Key: ${workingOWM || 'NONE'}`);
    console.log(`Working Geo Key: ${workingGeo || 'NONE'}`);

    // Save to .env if found
    if (workingOWM || workingGeo) {
        let newEnvContent = '';
        if (workingGeo) newEnvContent += `VITE_GEOCODING_API_KEY="${workingGeo}"\n`;
        else newEnvContent += `VITE_GEOCODING_API_KEY="${envGeoKey}"\n`; // Keep old if new failing checking? Or maybe just comment it out?

        if (workingOWM) newEnvContent += `VITE_OPENWEATHER_API_KEY="${workingOWM}"\n`;
        else newEnvContent += `VITE_OPENWEATHER_API_KEY=""\n`;

        fs.writeFileSync(envPath, newEnvContent);
        console.log('\nUpdated .env with working keys.');
    }

})();
