import { defineConfig } from 'vite';

// base './' membuat hasil build bisa dipasang di subfolder website pribadi
// (mis. https://domainmu.com/tugas/) tanpa path absolut yang rusak.
export default defineConfig({
  base: './',
});
