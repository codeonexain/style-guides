<?php

declare(strict_types=1);

namespace App\Http\Controllers\API\V1;

use App\Application\User\Services\UserService;
use App\Http\Controllers\Controller;
use App\Http\Requests\UserStoreRequest;
use App\Http\Resources\UserResource;

class UserController extends Controller
{
    public function __construct(private readonly UserService $service)
    {
    }

    public function store(UserStoreRequest $request): UserResource
    {
        $user = $this->service->register(
            $request->validated('name'),
            $request->validated('email'),
            $request->validated('password'),
        );

        return new UserResource($user);
    }
}
