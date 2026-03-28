<template>
  <div class="max-w-md mx-auto mt-12 bg-white p-8 rounded-lg shadow-sm border border-gray-100">
    <h2 class="text-2xl font-bold mb-6 text-center">Create your Workspace</h2>
    <form @submit.prevent class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700">Workspace Name</label>
        <input type="text" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2 border" placeholder="Acme Academy" />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700">Workspace Domain (Subdomain)</label>
        <div class="mt-1 flex rounded-md shadow-sm">
          <input type="text" class="block w-full rounded-none rounded-l-md border-gray-300 focus:border-blue-500 focus:ring-blue-500 px-3 py-2 border border-r-0" placeholder="acme" />
          <span class="inline-flex items-center rounded-r-md border border-gray-300 bg-gray-50 px-3 text-gray-500 sm:text-sm">.lvh.me</span>
        </div>
      </div>
      <button type="button" class="w-full mt-4 flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
        Create Workspace
      </button>
    </form>
  </div>
</template>
