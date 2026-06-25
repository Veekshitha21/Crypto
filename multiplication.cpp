#include "utils.h"
#include <cctype>

// Encrypt using Multiplication Cipher
string encryptMultiplication(string text, int key) {
    string cipher = "";

    for (char c : text) {
        if (isalpha(c)) {
            c = toupper(c);
            int p = c - 'A';
            int enc = (p * key) % 26;
            cipher += char(enc + 'A');
        }
    }
    return cipher;
}

// Decrypt using Multiplication Cipher
string decryptMultiplication(string cipher, int key) {
    string text = "";
    int keyInv = modInverse(key, 26);

    for (char c : cipher) {
        if (isalpha(c)) {
            int p = c - 'A';
            int dec = (p * keyInv) % 26;
            text += char(dec + 'a');
        }
    }
    return text;
}
