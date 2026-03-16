import { ref } from 'vue';

export function useFileUpload() {
  const isDragOver = ref(false);
  const uploadedFiles = ref<File[]>([]);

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
      uploadedFiles.value = [...uploadedFiles.value, ...files];
    }
  }

  function handleFileSelect(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target.files) {
      const files = Array.from(target.files);
      uploadedFiles.value = [...uploadedFiles.value, ...files];
    }
  }

  function removeFile(index: number) {
    uploadedFiles.value.splice(index, 1);
  }

  function clearFiles() {
    uploadedFiles.value = [];
  }

  return {
    isDragOver,
    uploadedFiles,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleFileSelect,
    removeFile,
    clearFiles
  };
}