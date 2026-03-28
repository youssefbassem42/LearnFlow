<template>
  <div class="min-h-screen flex bg-gray-100">
    <aside class="w-64 bg-gray-900 text-white flex-shrink-0 hidden md:flex flex-col">
      <div class="p-4 text-xl font-bold border-b border-gray-800">LearnFlow Super Admin</div>
      <nav class="flex-1 p-4 space-y-2">
        <router-link to="/super/tenants" class="block py-2 px-3 rounded hover:bg-gray-800">Tenants</router-link>
        <router-link to="/super/plans" class="block py-2 px-3 rounded hover:bg-gray-800">Plans</router-link>
      </nav>
    </aside>
    <main class="flex-1 p-8 overflow-y-auto">
      <router-view></router-view>
    </main>
  </div>
</template>
