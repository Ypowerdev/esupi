<?php

namespace App\Service;

class EncryptionService
{
    public static function encrypt(string $data): string
    {
        $ivLength = openssl_cipher_iv_length($_ENV['ENCRYPTION_METHOD']);
        $iv = openssl_random_pseudo_bytes($ivLength);
        $encrypted = openssl_encrypt($data, $_ENV['ENCRYPTION_METHOD'], $_ENV['ENCRYPTION_KEY'], 0, $iv);
        return base64_encode($iv . $encrypted);
    }

    public static function decrypt(string $encryptedData): string
    {
        $data = base64_decode($encryptedData);
        $ivLength = openssl_cipher_iv_length($_ENV['ENCRYPTION_METHOD']);
        $iv = substr($data, 0, $ivLength);
        $encrypted = substr($data, $ivLength);
        return openssl_decrypt($encrypted, $_ENV['ENCRYPTION_METHOD'], $_ENV['ENCRYPTION_KEY'], 0, $iv);
    }
}