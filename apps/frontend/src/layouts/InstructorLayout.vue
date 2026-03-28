<template>
  <div class="min-h-screen bg-gray-50 flex">
    <aside class="w-64 bg-white border-r hidden md:block">
      <div class="p-4 font-bold text-lg border-b">Instructor Panel</div>
      <nav class="p-4 space-y-2">
        <router-link to="/instructor/courses" class="block py-2 px-3 rounded text-gray-700 hover:bg-gray-100">My Courses</router-link>
      </nav>
    </aside>
    <main class="flex-1 p-6 md:p-8">
      <router-view></router-view>
    </main>
  </div>
</template>
