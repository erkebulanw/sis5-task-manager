<script setup>
const theme = {
  token: {
    colorPrimary: '#ec4899',
    colorLink: '#db2777',
    borderRadius: 10,
  },
  components: {
    Layout: {
      headerBg: '#ec4899',
      bodyBg: '#fff0f6',
    },
  },
}
</script>

<template>
  <a-config-provider :theme="theme">
    <a-layout style="min-height: 100vh">
      <a-layout-header>
        <span class="logo">🌸 Task Manager</span>
      </a-layout-header>
      <a-layout-content class="content">
        <RouterView />
      </a-layout-content>
    </a-layout>
  </a-config-provider>
</template>

<style>
body { margin: 0; }
.logo { color: #fff; font-size: 20px; font-weight: 600; }
.content { max-width: 900px; width: 100%; margin: 24px auto; padding: 0 16px; }
</style>