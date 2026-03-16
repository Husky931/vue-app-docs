<template>
  <div
    class="upload-zone rounded-lg p-8 text-center cursor-pointer"
    :class="{ dragover: isDragOver }"
    @dragover="handleDragOver"
    @dragleave="handleDragLeave"
    @drop="handleDrop"
    @click="triggerFileInput"
  >
    <i class="fas fa-cloud-upload-alt text-4xl text-gray-400 mb-3"></i>
    <p class="text-gray-600">Drop file here or click to upload</p>
    <p class="text-xs text-gray-500 mt-1">{{ fileTypes }} • Max {{ maxSize }}</p>
    <input
      ref="fileInput"
      type="file"
      class="hidden"
      :accept="accept"
      @change="handleFileSelect"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

interface Props {
  accept?: string;
  fileTypes?: string;
  maxSize?: string;
}

const props = withDefaults(defineProps<Props>(), {
  accept: '*/*',
  fileTypes: 'All files',
  maxSize: '10MB'
});

const emit = defineEmits<{
  filesSelected: [files: File[]];
}>();

const isDragOver = ref(false);
const fileInput = ref<HTMLInputElement | null>(null);

function handleDragOver(event: DragEvent) {
  event.preventDefault();
  isDragOver.value = true;
}

function handleDragLeave() {
  isDragOver.value = false;
}

function handleDrop(event: DragEvent) {
  event.preventDefault();
  isDragOver.value = false;

  if (event.dataTransfer?.files) {
    const files = Array.from(event.dataTransfer.files);
    emit('filesSelected', files);
  }
}

function handleFileSelect(event: Event) {
  const target = event.target as HTMLInputElement;
  if (target.files) {
    const files = Array.from(target.files);
    emit('filesSelected', files);
  }
}

function triggerFileInput() {
  fileInput.value?.click();
}
</script>