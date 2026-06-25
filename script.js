// Tab switching functionality
document.querySelectorAll('.tab-button').forEach(button => {
    button.addEventListener('click', function() {
        const tabName = this.getAttribute('data-tab');
        
        // Remove active class from all buttons and tabs
        document.querySelectorAll('.tab-button').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });
        
        // Add active class to clicked button and corresponding tab
        this.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

// Multiplication Cipher Functions
function encryptMultiplication() {
    const plaintext = document.getElementById('mult-plaintext').value.toLowerCase();
    const key = parseInt(document.getElementById('mult-key').value);
    
    if (!plaintext) {
        alert('Please enter plaintext');
        return;
    }
    
    if (isNaN(key) || key < 1 || key > 25) {
        alert('Please enter a valid key (1-25)');
        return;
    }
    
    // Check if key is coprime with 26
    if (gcd(key, 26) !== 1) {
        alert('Invalid key! Key must be coprime with 26.\nValid keys: 1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25');
        return;
    }
    
    let cipher = '';
    for (let char of plaintext) {
        if (/[a-z]/.test(char)) {
            let p = char.charCodeAt(0) - 'a'.charCodeAt(0);
            let enc = (p * key) % 26;
            cipher += String.fromCharCode(enc + 'A'.charCodeAt(0));
        }
    }
    
    displayMultiplicationResults(cipher, plaintext, key);
}

function decryptMultiplication() {
    const ciphertext = document.getElementById('mult-plaintext').value.toUpperCase();
    const key = parseInt(document.getElementById('mult-key').value);
    
    if (!ciphertext) {
        alert('Please enter ciphertext');
        return;
    }
    
    if (isNaN(key) || key < 1 || key > 25) {
        alert('Please enter a valid key (1-25)');
        return;
    }
    
    if (gcd(key, 26) !== 1) {
        alert('Invalid key! Key must be coprime with 26.');
        return;
    }
    
    const keyInv = modInverse(key, 26);
    let plaintext = '';
    
    for (let char of ciphertext) {
        if (/[A-Z]/.test(char)) {
            let p = char.charCodeAt(0) - 'A'.charCodeAt(0);
            let dec = (p * keyInv) % 26;
            plaintext += String.fromCharCode(dec + 'a'.charCodeAt(0));
        }
    }
    
    displayMultiplicationResults(ciphertext, plaintext, key, true);
}

function displayMultiplicationResults(cipher, plaintext, key, isDecryption = false) {
    const resultSection = document.getElementById('mult-result');
    const cipherBox = document.getElementById('mult-cipher');
    const decryptedBox = document.getElementById('mult-decrypted');
    
    if (isDecryption) {
        cipherBox.textContent = cipher;
        decryptedBox.textContent = plaintext;
    } else {
        cipherBox.textContent = cipher;
        // Show the decryption too
        const keyInv = modInverse(key, 26);
        let decrypted = '';
        for (let char of cipher) {
            let p = char.charCodeAt(0) - 'A'.charCodeAt(0);
            let dec = (p * keyInv) % 26;
            decrypted += String.fromCharCode(dec + 'a'.charCodeAt(0));
        }
        decryptedBox.textContent = decrypted;
    }
    
    resultSection.style.display = 'block';
}

// Hill Cipher Functions
function encryptHill() {
    const plaintext = document.getElementById('hill-plaintext').value.toLowerCase();
    const key = getHillKeyMatrix();
    
    if (!plaintext) {
        alert('Please enter plaintext');
        return;
    }
    
    if (!key) {
        alert('Please enter valid key values');
        return;
    }
    
    let text = plaintext;
    let wasPadded = false;
    // Pad with 'x' if odd length
    if (text.length % 2 !== 0) {
        text += 'x';
        wasPadded = true;
    }
    
    let cipher = '';
    for (let i = 0; i < text.length; i += 2) {
        let p1 = text.charCodeAt(i) - 'a'.charCodeAt(0);
        let p2 = text.charCodeAt(i + 1) - 'a'.charCodeAt(0);
        
        let c1 = (key[0][0] * p1 + key[0][1] * p2) % 26;
        let c2 = (key[1][0] * p1 + key[1][1] * p2) % 26;
        
        cipher += String.fromCharCode(c1 + 'A'.charCodeAt(0));
        cipher += String.fromCharCode(c2 + 'A'.charCodeAt(0));
    }
    
    displayHillResults(cipher, plaintext, true, wasPadded);
}

function decryptHill() {
    const ciphertext = document.getElementById('hill-plaintext').value.toUpperCase();
    const key = getHillKeyMatrix();
    
    if (!ciphertext) {
        alert('Please enter ciphertext');
        return;
    }
    
    if (!key) {
        alert('Please enter valid key values');
        return;
    }
    
    // Get inverse key matrix
    const invKey = inverseKeyMatrix(key);
    if (!invKey) {
        alert('Cannot compute inverse of key matrix. The matrix may not be invertible.');
        return;
    }
    
    let plaintext = '';
    for (let i = 0; i < ciphertext.length; i += 2) {
        if (i + 1 < ciphertext.length) {
            let p1 = ciphertext.charCodeAt(i) - 'A'.charCodeAt(0);
            let p2 = ciphertext.charCodeAt(i + 1) - 'A'.charCodeAt(0);
            
            let dec1 = (invKey[0][0] * p1 + invKey[0][1] * p2) % 26;
            let dec2 = (invKey[1][0] * p1 + invKey[1][1] * p2) % 26;
            
            if (dec1 < 0) dec1 += 26;
            if (dec2 < 0) dec2 += 26;
            
            plaintext += String.fromCharCode(dec1 + 'a'.charCodeAt(0));
            plaintext += String.fromCharCode(dec2 + 'a'.charCodeAt(0));
        }
    }
    
    displayHillResults(ciphertext, plaintext, false, false);
}

function getHillKeyMatrix() {
    const key00 = parseInt(document.getElementById('key-00').value);
    const key01 = parseInt(document.getElementById('key-01').value);
    const key10 = parseInt(document.getElementById('key-10').value);
    const key11 = parseInt(document.getElementById('key-11').value);
    
    if (isNaN(key00) || isNaN(key01) || isNaN(key10) || isNaN(key11)) {
        return null;
    }
    
    return [
        [key00, key01],
        [key10, key11]
    ];
}

function inverseKeyMatrix(key) {
    let det = (key[0][0] * key[1][1] - key[0][1] * key[1][0]) % 26;
    if (det < 0) det += 26;
    
    const detInv = modInverse(det, 26);
    if (detInv === -1) {
        return null;
    }
    
    let inv = [
        [key[1][1] * detInv % 26, (-key[0][1] * detInv) % 26],
        [(-key[1][0] * detInv) % 26, key[0][0] * detInv % 26]
    ];
    
    // Ensure all values are positive
    for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 2; j++) {
            if (inv[i][j] < 0) {
                inv[i][j] += 26;
            }
        }
    }
    
    return inv;
}

function displayHillResults(cipher, plaintext, isEncryption = true, wasPadded = false) {
    const resultSection = document.getElementById('hill-result');
    const cipherBox = document.getElementById('hill-cipher');
    const decryptedBox = document.getElementById('hill-decrypted');
    
    if (isEncryption) {
        cipherBox.textContent = cipher;
        // Show decryption result
        const key = getHillKeyMatrix();
        const invKey = inverseKeyMatrix(key);
        let decrypted = '';
        for (let i = 0; i < cipher.length; i += 2) {
            if (i + 1 < cipher.length) {
                let p1 = cipher.charCodeAt(i) - 'A'.charCodeAt(0);
                let p2 = cipher.charCodeAt(i + 1) - 'A'.charCodeAt(0);
                
                let dec1 = (invKey[0][0] * p1 + invKey[0][1] * p2) % 26;
                let dec2 = (invKey[1][0] * p1 + invKey[1][1] * p2) % 26;
                
                if (dec1 < 0) dec1 += 26;
                if (dec2 < 0) dec2 += 26;
                
                decrypted += String.fromCharCode(dec1 + 'a'.charCodeAt(0));
                decrypted += String.fromCharCode(dec2 + 'a'.charCodeAt(0));
            }
        }
        // Remove the padding 'x' if it was added during encryption
        if (wasPadded && decrypted.endsWith('x')) {
            decrypted = decrypted.slice(0, -1);
        }
        decryptedBox.textContent = decrypted;
    } else {
        cipherBox.textContent = cipher;
        decryptedBox.textContent = plaintext;
    }
    
    resultSection.style.display = 'block';
}

function resetHillKey() {
    document.getElementById('key-00').value = '3';
    document.getElementById('key-01').value = '3';
    document.getElementById('key-10').value = '2';
    document.getElementById('key-11').value = '5';
}

// Utility Functions
function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function modInverse(a, m) {
    for (let x = 1; x < m; x++) {
        if ((a * x) % m === 1) {
            return x;
        }
    }
    return -1; // No inverse exists
}
