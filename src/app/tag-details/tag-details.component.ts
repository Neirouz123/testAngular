import { Component } from '@angular/core';
import { Tag } from '../models/tag';
import { ActivatedRoute } from '@angular/router';
import { TagService } from '../services/tag.service';

@Component({
    selector: 'app-tag-details',
    templateUrl: './tag-details.component.html',
    styleUrl: './tag-details.component.css'
})
export class TagDetailsComponent {
    tagDetails!: Tag;
    tagId!: number;

    constructor(
        private route: ActivatedRoute,
        private tagApiService: TagService
    ) { }

    ngOnInit(): void {
        this.tagId = +this.route.snapshot.params['id'];
        this.loadTagDetails();
    }

    /**
     * Charge les détails du tag depuis l'API
     */
    private loadTagDetails = (): void => {
        this.tagApiService.findTagById(this.tagId).subscribe({
            next: (response) => {
                this.tagDetails = response.tag;
                console.log('Détails du tag:', this.tagDetails);
            },
            error: (err) => console.error('Erreur chargement détails', err)
        });
    }

}
