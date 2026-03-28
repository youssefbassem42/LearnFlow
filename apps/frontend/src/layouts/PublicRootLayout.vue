<template>
  <div class="min-h-screen bg-white flex flex-col">
    <header class="py-6 px-4 md:px-8 border-b">
      <div class="max-w-7xl mx-auto flex justify-between items-center">
        <div class="font-extrabold text-2xl tracking-tighter">LearnFlow</div>
        <router-link to="/create-workspace" class="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition">Get Started</router-link>
      </div>
    </header>
    <main class="flex-grow">
      <router-view></router-view>
    </main>
    <footer class="border-t py-8 text-center text-gray-500 text-sm">
      &copy; 2026 LearnFlow Inc. All rights reserved.
    </footer>
  </div>
</template>
