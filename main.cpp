#include <iostream>
#include "utils.h"

using namespace std;

int main() {
    int choice;
    string text;

    cout << "---- Cryptography Project ----\n";
    cout << "1. Multiplication Cipher\n";
    cout << "2. Hill Cipher\n";
    cout << "Enter your choice: ";
    cin >> choice;

    if (choice == 1) {
        int key;
        cout << "Enter plaintext (lowercase letters): ";
        cin >> text;
        cout << "Enter key (coprime with 26): ";
        cin >> key;

        if (gcd(key, 26) != 1) {
            cout << "Invalid key! Key must be coprime with 26.\n";
            return 0;
        }

        string cipher = encryptMultiplication(text, key);
        cout << "Ciphertext: " << cipher << endl;
        cout << "Decrypted Text: " << decryptMultiplication(cipher, key) << endl;
    }

    else if (choice == 2) {
        int key[2][2] = {{3, 3}, {2, 5}};
        int invKey[2][2];

        cout << "Enter plaintext (lowercase letters): ";
        cin >> text;

        bool padded = (text.length() % 2 != 0);

        string cipher = encryptHill(text, key);
        cout << "Ciphertext: " << cipher << endl;

        inverseKeyMatrix(key, invKey);
        string decrypted = decryptHill(cipher, invKey);

        if (padded && !decrypted.empty() && decrypted.back() == 'x') {
            decrypted.pop_back();
        }

        cout << "Decrypted Text: " << decrypted << endl;
    }

    else {
        cout << "Invalid choice!";
    }

    return 0;
}
