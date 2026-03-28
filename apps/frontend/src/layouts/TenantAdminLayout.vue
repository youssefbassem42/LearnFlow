<template>
  <div class="min-h-screen bg-gray-50 flex">
    <aside class="w-64 bg-indigo-900 text-white hidden md:block">
      <div class="p-4 font-bold text-lg border-b border-indigo-800">Workspace Admin</div>
      <nav class="p-4 space-y-2">
        <router-link to="/admin" class="block py-2 px-3 rounded hover:bg-indigo-800">Dashboard</router-link>
        <router-link to="/admin/users" class="block py-2 px-3 rounded hover:bg-indigo-800">Users</router-link>
        <router-link to="/admin/settings" class="block py-2 px-3 rounded hover:bg-indigo-800">Settings</router-link>
      </nav>
    </aside>
    <main class="flex-1 p-6 md:p-8 overflow-auto">
      <router-view></router-view>
    </main>
  </div>
</template>
