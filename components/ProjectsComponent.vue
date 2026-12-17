<template>
    <br />
    <LoadingComponent v-if="isLoading" />
    <div v-else>
        <div class="d-flex flex-wrap justify-content-center">
            <div 
                class="col-12 col-md-3 col-lg-3 mt-1 mx-md-1 d-flex justify-content-center" 
                v-for="(project, index) in paginatedProjects.items" 
                :key="`${paginatedProjects.currentPage}-${index}`"
            >
                <ProjectCard
                    :project="project"
                    :language="currentLanguage"
                />
            </div>
        </div>

        <PaginationComponent
            :current-page="paginatedProjects.currentPage"
            :total-pages="paginatedProjects.totalPages"
            :has-previous="paginatedProjects.hasPrevious"
            :has-next="paginatedProjects.hasNext"
            aria-label="Projects pagination"
            @page-change="goToPage"
        />
    </div>
</template>

<script>
    import { paginate } from '@/helpers/pagination';
    import { useLanguageStore } from '@/stores/languagesStore';
    import LoadingComponent from '~/components/LoadingComponent.vue';
    import PaginationComponent from '~/components/PaginationComponent.vue';
    import ProjectCard from '~/components/ProjectCard.vue';
    export default {
        components: {
            LoadingComponent,
            PaginationComponent,
            ProjectCard,
        },
        data() {
            return {
                isLoading: true,
                languages: useLanguageStore(),
                projects: [],
                currentPage: 1,
                perPage: 6,
            }
        },
        async mounted() {
            this.isLoading = true;
            this.projects = await $fetch('/api/projects')
            this.isLoading = false;
        },
        methods: {
            goToPage(page) {
                if (page >= 1 && page <= this.paginatedProjects.totalPages) {
                    this.currentPage = page;
                }
            },
        },
        computed: {
            currentLanguage() {
                return this.languages.getCurrentLanguage;
            },
            paginatedProjects() {
                return paginate(this.projects, {
                    page: this.currentPage,
                    perPage: this.perPage,
                    reverse: true,
                });
            },
        }
    }
</script>