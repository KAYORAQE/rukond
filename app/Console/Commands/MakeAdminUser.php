<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

class MakeAdminUser extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'user:make-admin {email}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Grant admin rights to the specified user by email.';

    /**
     * Execute the console command.
     *
     * @return int
     */
    public function handle()
    {
        $email = $this->argument('email');

        $user = User::where('email', $email)->first();

        if (! $user) {
            $this->info("User with email {$email} was not found.");

            if (! $this->confirm('Do you want to create this user?')) {
                $this->comment('No changes were made.');
                return 1;
            }

            $name = $this->ask('Name');
            $password = $this->secret('Password');

            if (! $password) {
                $this->error('Password is required.');
                return 1;
            }

            $user = User::create([
                'name' => $name ?: 'Admin User',
                'email' => $email,
                'password' => Hash::make($password),
            ]);

            $this->info("Created new user with email {$email}.");
        }

        if ($user->is_admin) {
            $this->info("User {$email} already has admin access.");
            return 0;
        }

        $user->is_admin = true;
        $user->save();

        $this->info("Admin access granted to {$email}.");

        return 0;
    }
}
