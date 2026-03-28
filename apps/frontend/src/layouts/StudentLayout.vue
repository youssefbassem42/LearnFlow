<template>
  <div class="min-h-screen bg-gray-50">
    <nav class="bg-white border-b px-4 py-3 flex justify-between items-center shadow-sm">
      <div class="font-bold text-xl text-blue-600">LearnFlow Student</div>
      <div class="space-x-4">
        <router-link to="/catalog" class="text-gray-600 hover:text-blue-600">Catalog</router-link>
        <router-link to="/my-learning" class="text-gray-600 hover:text-blue-600">My Learning</router-link>
      </div>
    </nav>
    <main class="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      <router-view></router-view>
    </main>
  </div>
</template>
