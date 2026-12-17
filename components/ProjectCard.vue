<template>
    <div class="card project-card bg-transparent border-dark mb-3">
        <div class="card-body d-flex flex-column">
            <h4 class="card-title">{{ title }}</h4>
            <p class="card-text flex-grow-1">
                {{ description }}
            </p>
            <p class="card-text"><small class="text-muted">{{ project.stacks }}</small></p>
            <div class="row">
                <div class="col">
                    <a
                        v-if="hasUrl"
                        :href="project.url"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn btn-outlined-dark btn-sm"
                    >
                        <ExternalLink size="25" />
                    </a>
                </div>
                <div class="col">
                    <a
                        v-if="project.repository"
                        :href="project.repository"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn btn-outlined-dark btn-sm"
                    >
                        <Github size="25" />
                    </a>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
    import { ExternalLink, Github } from 'lucide-vue-next';

    export default {
        name: 'ProjectCard',
        components: {
            ExternalLink,
            Github,
        },
        props: {
            project: {
                type: Object,
                required: true,
            },
            language: {
                type: String,
                default: 'en',
            },
        },
        computed: {
            title() {
                return this.project.title?.[this.language] || this.project.title?.en || '';
            },
            description() {
                return this.project.description?.[this.language] || 'No description provided.';
            },
            hasUrl() {
                return Boolean(this.project.url && this.project.url !== '-');
            },
        },
    }
</script>

<style scoped>
.project-card {
    width: 100%;
    max-width: 20rem;
    height: 13.5rem;
    min-height: 13.5rem;
}

.project-card .card-title {
    font-size: 1.15rem;
    margin-bottom: 0.5rem;
}

.project-card .card-text {
    font-size: 0.9rem;
    margin-bottom: 0.35rem;
}
</style>
