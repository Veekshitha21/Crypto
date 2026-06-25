#include "utils.h"
#include <cctype>

// Encrypt using Hill Cipher (2x2)
string encryptHill(string text, int key[2][2]) {
    // Normalize to lowercase plaintext
    for (char &c : text) {
        c = tolower(static_cast<unsigned char>(c));
    }

    // Pad with lowercase x if length is odd
    if (text.length() % 2 != 0)
        text += 'x';

    string cipher = "";

    for (size_t i = 0; i < text.length(); i += 2) {
        int p1 = text[i] - 'a';
        int p2 = text[i + 1] - 'a';

        int c1 = (key[0][0] * p1 + key[0][1] * p2) % 26;
        int c2 = (key[1][0] * p1 + key[1][1] * p2) % 26;

        cipher += char(c1 + 'A'); // uppercase cipher
        cipher += char(c2 + 'A');
    }
    return cipher;
}

// Compute inverse key matrix
void inverseKeyMatrix(int key[2][2], int inv[2][2]) {
    int det = (key[0][0] * key[1][1] - key[0][1] * key[1][0]) % 26;
    if (det < 0) det += 26;

    int detInv = modInverse(det, 26);

    inv[0][0] =  key[1][1] * detInv % 26;
    inv[0][1] = -key[0][1] * detInv % 26;
    inv[1][0] = -key[1][0] * detInv % 26;
    inv[1][1] =  key[0][0] * detInv % 26;

    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++)
            if (inv[i][j] < 0)
                inv[i][j] += 26;
}

// Decrypt using Hill Cipher (returns lowercase, keeps padding x)
string decryptHill(string cipher, int invKey[2][2]) {
    string text = "";

    for (size_t i = 0; i < cipher.length(); i += 2) {
        int c1 = toupper(static_cast<unsigned char>(cipher[i])) - 'A';
        int c2 = toupper(static_cast<unsigned char>(cipher[i + 1])) - 'A';

        int p1 = (invKey[0][0] * c1 + invKey[0][1] * c2) % 26;
        int p2 = (invKey[1][0] * c1 + invKey[1][1] * c2) % 26;

        text += char(p1 + 'a');
        text += char(p2 + 'a');
    }
    return text;
}
