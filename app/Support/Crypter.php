<?php

declare(strict_types=1);

namespace App\Support;

use RuntimeException;

class Crypter
{
    private string $key;
    private string $cipher = 'aes-256-cbc';

    public function __construct(
        ?string $key = null
    ) {
        $key ??= $_ENV['APP_KEY'] ?? getenv('APP_KEY') ?: null;

        if (!$key) {
            throw new RuntimeException(
                'APP_KEY is not set. Run: php charis key:generate'
            );
        }

        $this->key = str_starts_with($key, 'base64:')
            ? base64_decode(substr($key, 7))
            : $key;

        if (strlen($this->key) !== 32) {
            throw new RuntimeException('APP_KEY must be 32 bytes for AES-256.');
        }
    }

    public function encrypt(
        string $value
    ): string {

        $iv = random_bytes(openssl_cipher_iv_length($this->cipher));

        $encrypted = openssl_encrypt($value, $this->cipher, $this->key, 0, $iv);

        $payload = [
            'iv'    => base64_encode($iv),
            'value' => $encrypted,
        ];

        $payload['mac'] = hash_hmac(
            'sha256',
            $payload['iv'] . $payload['value'],
            $this->key
        );

        return base64_encode(json_encode($payload));
    }

    public function decrypt(
        string $payload
    ): string {

        $data = json_decode(base64_decode($payload), true);

        if (!isset($data['iv'], $data['value'], $data['mac'])) {
            throw new RuntimeException('Invalid encrypted payload.');
        }

        $expectedMac = hash_hmac('sha256', $data['iv'] . $data['value'], $this->key);

        if (!hash_equals($expectedMac, $data['mac'])) {
            throw new RuntimeException('Encrypted payload has been tampered with.');
        }

        $decrypted = openssl_decrypt(
            $data['value'],
            $this->cipher,
            $this->key,
            0,
            base64_decode($data['iv'])
        );

        if ($decrypted === false) {
            throw new RuntimeException('Could not decrypt payload.');
        }

        return $decrypted;
    }
}