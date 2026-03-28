<template>
  <form @submit.prevent class="space-y-4">
    <div>
      <label class="block text-sm font-medium text-gray-700">Email address</label>
      <input type="email" autocomplete="email" class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500" placeholder="student@example.com" />
    </div>
    <div>
      <label class="block text-sm font-medium text-gray-700">Password</label>
      <input type="password" autocomplete="current-password" class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500" placeholder="••••••••" />
    </div>
    <div class="flex items-center justify-between">
      <div class="flex items-center">
        <input id="remember-me" name="remember-me" type="checkbox" class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
        <label for="remember-me" class="ml-2 block text-sm text-gray-900">Remember me</label>
      </div>
      <div class="text-sm">
        <a href="#" class="font-medium text-blue-600 hover:text-blue-500">Forgot password?</a>
      </div>
    </div>
    <button type="button" @click="$router.push('/catalog')" class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
      Sign in
    </button>
  </form>
</template>
