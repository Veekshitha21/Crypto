#ifndef UTILS_H
#define UTILS_H

#include <string>
using namespace std;

// Utility functions
int gcd(int a, int b);
int modInverse(int a, int m);

// Multiplication Cipher
string encryptMultiplication(string text, int key);
string decryptMultiplication(string cipher, int key);

// Hill Cipher
string encryptHill(string text, int key[2][2]);
string decryptHill(string cipher, int invKey[2][2]);
void inverseKeyMatrix(int key[2][2], int inv[2][2]);

#endif
