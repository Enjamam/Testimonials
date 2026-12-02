<?php

use App\Models\Space;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;

test('demo account can reach dashboard without email verification', function () {
    $this->seed(DatabaseSeeder::class);
    $user = User::where('email', 'test@example.com')->firstOrFail();

    $response = $this->post(route('login.store'), [
        'email' => 'test@example.com',
        'password' => 'password',
    ]);

    $response->assertRedirect(route('dashboard', absolute: false));
    $this->assertAuthenticatedAs($user);
    $this->get(route('dashboard'))->assertOk();
    expect($user->email_verified_at)->not->toBeNull();

    $space = Space::where('slug', 'cloudscale-devops')->firstOrFail();
    expect($space->public_id)->not->toBeEmpty();
    $this->assertDatabaseCount('testimonials', 3);
});

test('seeding verifies an existing demo account', function () {
    $user = User::factory()->unverified()->create([
        'email' => 'test@example.com',
    ]);

    $this->seed(DatabaseSeeder::class);

    $user->refresh();
    $this->actingAs($user)->get(route('dashboard'))->assertOk();
    $this->assertDatabaseCount('users', 1);
});
