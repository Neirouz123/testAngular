import { Component } from '@angular/core';
import { TagService } from '../services/tag.service';
import { Tag } from '../models/tag';

@Component({
    selector: 'app-list-tag',
    templateUrl: './list-tag.component.html',
    styleUrl: './list-tag.component.css'
})
export class ListTagComponent {
    tags!: Tag[];

    constructor(private tagApiService: TagService) { }

    ngOnInit(): void {
        this.loadTags();
    }

    /**
     * Charge tous les tags depuis l'API
     */
    loadTags = (): void => {
        this.tagApiService.findAllTags().subscribe({
            next: (data) => {
                console.log('Tags récupérés:', data);
                this.tags = data as Tag[];
            },
            error: (err) => console.error('Erreur lors du chargement des tags', err)
        });
    }

    /**
     * Supprime un tag par son ID
     */
    removeTag = (tagId: number): void => {
        this.tagApiService.deleteTag(tagId).subscribe({
            next: () => {
                console.log(`Tag #${tagId} supprimé avec succès`);
                this.tags = this.tags.filter(item => item.id !== tagId);
            },
            error: (err) => console.error('Erreur lors de la suppression', err)
        });
    }

}
