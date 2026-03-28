<template>
  <div>
    <h1 class="text-2xl font-bold mb-6">Course Catalog</h1>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden" v-for="i in 3" :key="i">
        <div class="h-40 bg-gray-200"></div>
        <div class="p-4">
          <h3 class="font-bold text-lg mb-1">Introduction to Vue {{ i }}</h3>
          <p class="text-gray-500 text-sm mb-4">Learn the basics of modern web development.</p>
          <button class="text-blue-600 font-medium hover:underline">Enroll Now &rarr;</button>
        </div>
      </div>
    </div>
  </div>
</template>
