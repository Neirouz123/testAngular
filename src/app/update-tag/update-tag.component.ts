import { Component } from '@angular/core';
import { Tag } from '../models/tag';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TagService } from '../services/tag.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
    selector: 'app-update-tag',
    templateUrl: './update-tag.component.html',
    styleUrl: './update-tag.component.css'
})
export class UpdateTagComponent {
    availableStatus: string[] = ['active', 'inactive', 'pending'];

    currentTag!: Tag;
    tagId!: number;
    editForm!: FormGroup;

    constructor(
        private route: ActivatedRoute,
        private navigationService: Router,
        private tagApiService: TagService
    ) { }

    ngOnInit() {
        this.tagId = +this.route.snapshot.params['id'];
        this.fetchTagData();
    }

    /**
     * Récupère les données du tag et initialise le formulaire
     */
    private fetchTagData = (): void => {
        this.tagApiService.findTagById(this.tagId).subscribe({
            next: (response) => {
                this.currentTag = response.tag;
                console.log('Tag récupéré pour édition:', this.currentTag);
                this.buildForm();
            },
            error: (err) => console.error('Erreur chargement tag', err)
        });
    }

    /**
     * Construit le formulaire avec les données du tag
     */
    private buildForm(): void {
        this.editForm = new FormGroup({
            name: new FormControl(this.currentTag.name, [Validators.required, Validators.minLength(3)]),
            description: new FormControl(this.currentTag.description, [Validators.required, Validators.minLength(10)]),
            color: new FormControl(this.currentTag.color, Validators.required),
            created_at: new FormControl((this.currentTag.created_at as string).split('T')[0]),
            status: new FormControl(this.currentTag.status, Validators.required)
        });
    }

    get descriptionControl() {
        return this.editForm.get('description');
    }

    get statusControl() {
        return this.editForm.get('status');
    }

    saveChanges = (): void => {
        console.log("Modification du tag:", this.editForm.value);
        this.tagApiService.updateTag(this.tagId, this.editForm.value).subscribe({
            next: (response: Tag) => {
                console.log("Tag modifié avec succès:", response);
                this.navigationService.navigate(['/tags']);
            },
            error: (err) => console.error('Erreur mise à jour', err)
        });
    }
}
