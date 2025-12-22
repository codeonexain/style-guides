<?php

declare(strict_types=1);

namespace App\Domain\User\Repositories;

use App\Domain\User\Models\User;

interface UserRepository
{
    public function create(array $attributes): User;

    public function findById(int $id): ?User;
}
