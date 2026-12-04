document.addEventListener('alpine:init', () => {
    const repo = new FetchCancionRepository();
    const service = new CancionServicio(repo);

    Alpine.data('cancionData', () => cancionController(service));
});