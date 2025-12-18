import { Component } from '@angular/core';
import { Tag } from '../models/tag';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TagService } from '../services/tag.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-add-tag',
    templateUrl: './add-tag.component.html',
    styleUrls: ['./add-tag.component.css']
})
export class AddTagComponent {
    // Liste des statuts disponibles
    availableStatus: string[] = ['active', 'inactive', 'pending'];

    // Données initiales du tag
    tagData: Tag = {
        id: 0,
        name: '',
        description: '',
        color: '#000000',
        created_at: (new Date()).toISOString().split('T')[0],
        status: ''
    };

    formGroup!: FormGroup;

    constructor(
        private navigationService: Router,
        private tagApiService: TagService
    ) { }

    ngOnInit() {
        this.initializeForm();
    }

    private initializeForm(): void {
        this.formGroup = new FormGroup({
            name: new FormControl(this.tagData.name, [Validators.required, Validators.minLength(3)]),
            description: new FormControl(this.tagData.description, [Validators.required, Validators.minLength(10)]),
            color: new FormControl(this.tagData.color, Validators.required),
            created_at: new FormControl(this.tagData.created_at),
            status: new FormControl(this.tagData.status, Validators.required)
        });
    }

    get descriptionControl() {
        return this.formGroup.get('description');
    }

    get statusControl() {
        return this.formGroup.get('status');
    }

    onSubmit(): void {
        console.log("Ajout d'un nouveau tag:", this.formGroup.value);
        this.tagApiService.createTag(this.formGroup.value).subscribe(
            (response: Tag) => {
                console.log("Tag créé avec succès:", response);
                this.navigationService.navigate(['/tags']);
            }
        );
    }

}
